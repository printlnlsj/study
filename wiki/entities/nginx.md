---
type: Entity
title: nginx
description: app 앞에서 요청을 받아 나눠 주는 nginx의 event-driven 구조, location 규칙과 proxy_pass, 502/504와 proxy buffering, 운영 설정 전부.
tags: [nginx, reverse-proxy, infra, devops]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: nginx.lesson.json
sources:
  - id: beginners
    resource: https://nginx.org/en/docs/beginners_guide.html
    title: "nginx: Beginner's Guide"
  - id: events
    resource: https://nginx.org/en/docs/events.html
    title: "nginx: Connection processing methods"
  - id: corem
    resource: https://nginx.org/en/docs/ngx_core_module.html
    title: "nginx: Core functionality"
  - id: core
    resource: https://nginx.org/en/docs/http/ngx_http_core_module.html
    title: "nginx: ngx_http_core_module"
  - id: proxy
    resource: https://nginx.org/en/docs/http/ngx_http_proxy_module.html
    title: "nginx: ngx_http_proxy_module"
  - id: upstream
    resource: https://nginx.org/en/docs/http/ngx_http_upstream_module.html
    title: "nginx: ngx_http_upstream_module"
  - id: reqproc
    resource: https://nginx.org/en/docs/http/request_processing.html
    title: "nginx: How nginx processes a request"
  - id: control
    resource: https://nginx.org/en/docs/control.html
    title: "nginx: Controlling nginx"
  - id: switches
    resource: https://nginx.org/en/docs/switches.html
    title: "nginx: Command-line parameters"
  - id: headers
    resource: https://nginx.org/en/docs/http/ngx_http_headers_module.html
    title: "nginx: ngx_http_headers_module"
  - id: rewrite
    resource: https://nginx.org/en/docs/http/ngx_http_rewrite_module.html
    title: "nginx: ngx_http_rewrite_module"
  - id: realip
    resource: https://nginx.org/en/docs/http/ngx_http_realip_module.html
    title: "nginx: ngx_http_realip_module"
  - id: ssl
    resource: https://nginx.org/en/docs/http/ngx_http_ssl_module.html
    title: "nginx: ngx_http_ssl_module"
  - id: v2
    resource: https://nginx.org/en/docs/http/ngx_http_v2_module.html
    title: "nginx: ngx_http_v2_module"
  - id: v3
    resource: https://nginx.org/en/docs/http/ngx_http_v3_module.html
    title: "nginx: ngx_http_v3_module"
  - id: gzip
    resource: https://nginx.org/en/docs/http/ngx_http_gzip_module.html
    title: "nginx: ngx_http_gzip_module"
  - id: limitreq
    resource: https://nginx.org/en/docs/http/ngx_http_limit_req_module.html
    title: "nginx: ngx_http_limit_req_module"
  - id: ws
    resource: https://nginx.org/en/docs/http/websocket.html
    title: "nginx: WebSocket proxying"
  - id: logm
    resource: https://nginx.org/en/docs/http/ngx_http_log_module.html
    title: "nginx: ngx_http_log_module"
  - id: status
    resource: https://nginx.org/en/docs/http/ngx_http_stub_status_module.html
    title: "nginx: ngx_http_stub_status_module"
  - id: docker
    resource: https://hub.docker.com/_/nginx/
    title: "Docker Hub: nginx Official Image"
  - id: changes
    resource: https://nginx.org/en/CHANGES
    title: "nginx: CHANGES (mainline)"
  - id: download
    resource: https://nginx.org/en/download.html
    title: "nginx: Download"
  - id: ingress
    resource: https://kubernetes.io/blog/2025/11/11/ingress-nginx-retirement/
    title: "Kubernetes: Ingress NGINX Retirement"
---

# 한 줄 정의

client와 app 사이에서 요청을 대신 받아 TLS, 정적 파일, Load Balancing, buffering을 처리하는 event-driven web server이자 Reverse Proxy다.

# 핵심 용어

- **리버스 프록시(Reverse Proxy)**: 서버 편에서 요청을 대신 받아 뒤의 서버에 넘기는 서버.
- **upstream**: nginx가 요청을 넘기는 뒤쪽 서버, 또는 그 서버들의 묶음.
- **event-driven**: 스레드 하나가 준비된 연결만 골라 처리하는 방식. 연결마다 스레드를 두지 않는다.
- **worker process**: 요청을 실제로 처리하는 프로세스. master process가 관리한다.
- **location**: URI에 따라 설정을 나누는 block.
- **proxy buffering**: upstream의 응답을 buffer에 받아 client 속도에 맞춰 보내는 동작.
- **graceful reload**: 새 worker를 띄우고 옛 worker는 하던 요청을 마친 뒤 끝내는 설정 교체.

# 외워둘 숫자

- `worker_connections` 기본값: 512, `worker_processes` 기본값: 1[^corem]
- `client_max_body_size` 기본값: 1m, 넘으면 `413`[^core]
- `proxy_connect_timeout`, `proxy_send_timeout`, `proxy_read_timeout`: 모두 60초[^proxy]
- `keepalive_timeout` 기본값: 75초[^core]
- upstream 서버 제외: 10초 안에 1번 실패하면 10초 동안(`max_fails=1 fail_timeout=10s`)[^upstream]
- `limit_req`에 걸린 요청의 기본 상태 코드: `503`[^limitreq]
- 버전: 2026년 12월 기준 mainline 1.31.11, stable 1.30.9[^download]

# 전체 정리

## 시작하기: 설치, nginx -t, reload

Ubuntu는 `apt install nginx`, Mac은 `brew install nginx`로 깐다. 배포판에 든 버전은 오래된 경우가 많아, 서버에서는 nginx.org의 패키지 저장소나 공식 Docker Image를 쓴다.

```bash
docker run -d --name web -p 127.0.0.1:8080:80 \
  -v ./default.conf:/etc/nginx/conf.d/default.conf:ro nginx:alpine
```

| 명령 | 하는 일 |
|---|---|
| `nginx -t` | 설정 문법과 파일을 검사한다. 적용은 하지 않는다 |
| `nginx -T` | 검사하고 `include`까지 합친 전체 설정을 출력한다 |
| `nginx -s reload` | 새 설정을 적용한다(graceful reload) |
| `nginx -s quit` | 처리 중인 요청을 마치고 끝낸다 |
| `nginx -s stop` | 바로 끝낸다 |
| `nginx -V` | 버전과 들어 있는 module을 보여 준다[^switches] |

설정을 고치면 **항상 `nginx -t && nginx -s reload`** 순서로 한다. reload는 연결을 끊지 않는다. master가 새 설정으로 worker를 띄우고, 옛 worker는 새 연결을 받지 않으면서 하던 요청만 마친다.[^control] 설정이 틀리면 reload를 거부하고 옛 설정으로 계속 돈다.

```text
$ nginx -t
nginx: [emerg] unexpected "}" in /etc/nginx/conf.d/x.conf:1
nginx: configuration file /etc/nginx/nginx.conf test failed
```

`systemctl restart nginx`는 프로세스를 껐다 켠다. 설정이 틀렸다면 꺼진 채로 남는다. 설정 변경에는 reload를 쓴다.

## 설정 구조: context, server, location

설정은 **directive**(한 줄 설정)와 **context**(중괄호 block)로 이뤄진다. 바깥에 적은 값은 안쪽이 물려받는다.

```nginx
worker_processes auto;                 # main context
events { worker_connections 1024; }
http {
    include /etc/nginx/mime.types;
    server {                           # virtual host 하나
        listen 80;
        server_name shop.example.com;
        location /api/ { proxy_pass http://app; }
    }
}
```

요청이 오면 먼저 `server`를 고른다. `listen` 포트가 맞는 것 중에서 `Host` header와 `server_name`을 견준다. 맞는 것이 없으면 그 포트의 **default server**, 따로 정하지 않았다면 **처음 적은 server**가 받는다.[^reqproc] 모르는 domain으로 온 요청이 엉뚱한 사이트를 보여 주지 않게 하려면 막는 server를 둔다.

```nginx
server { listen 80 default_server; server_name _; return 444; }   # 응답 없이 연결을 끊는다
```

그다음 `location`을 고른다. 규칙은 단계에서 다뤘다.

| 표기 | 뜻 | 우선순위 |
|---|---|---|
| `= /health` | 정확히 같을 때 | 1 |
| `^~ /static/` | 가장 긴 prefix면 regex를 보지 않음 | 2 |
| `~`, `~*` | regex. `~*`는 대소문자 무시 | 3 (적힌 순서) |
| `/api/` | 일반 prefix | 4 (가장 긴 것) |

주소를 바꿀 때는 `rewrite`보다 `return 301 https://$host$request_uri;`가 읽기 쉽고 빠르다. `location` 안의 `if`는 `return`과 `rewrite`가 아니면 예상과 다르게 동작하기 쉬우므로, 조건은 `map`으로 변수를 만들어 푼다.[^rewrite]

## 정적 파일과 SPA: root, alias, try_files

| | `root /site;` | `alias /site/assets/;` |
|---|---|---|
| `location /img/`에 `/img/app.js`가 오면 | `/site/img/app.js` | `/site/assets/app.js` |
| 규칙 | 경로를 **그대로 붙인다** | location 부분을 **바꾼다** |
| 조심할 점 | 폴더 이름이 URL과 같아야 한다 | 양쪽 끝 slash를 맞춘다 |

React 같은 **SPA**는 `/orders/7`이라는 파일이 없다. 새로고침하면 404가 난다. `try_files`로 파일이 없을 때 `index.html`을 돌려준다.

```nginx
server {
    listen 80;
    root /site;

    location / {
        try_files $uri $uri/ /index.html;
    }
    location = /index.html {
        add_header Cache-Control "no-cache";
    }
    location /assets/ {
        try_files $uri =404;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }
}
```

- build 도구가 이름에 hash를 붙인 파일(`app.3f2a.js`)은 1년 cache해도 된다. 내용이 바뀌면 이름도 바뀐다.
- `index.html`은 `no-cache`로 매번 확인하게 한다. 여기에 cache가 걸리면 배포해도 옛 화면이 나온다.
- `/assets/`에는 `=404`를 쓴다. 없는 JS 파일에 `index.html`을 돌려주면 browser에 `Unexpected token '<'` 오류가 나서 원인을 찾기 어렵다.
- `sendfile on`은 파일을 kernel 안에서 바로 socket으로 보낸다. 기본값은 `off`지만 배포되는 설정 파일에는 켜져 있다.

## Reverse Proxy와 header 전달

기본값으로 넘기면 app은 자기가 어떤 주소로 불렸는지 모른다. 돌려 보면 차이가 보인다.

```nginx
location /api/ {
    proxy_pass http://app:8000;
    proxy_set_header Host              $host;
    proxy_set_header X-Real-IP         $remote_addr;
    proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

```text
(설정 전) Host: app:8000
(설정 후) Host: shop.example.com
         X-Real-IP: 127.0.0.1
         X-Forwarded-For: 1.2.3.4, 127.0.0.1
         X-Forwarded-Proto: http
```

| header | 없으면 생기는 일 |
|---|---|
| `Host` | redirect 주소와 절대 URL이 `http://app:8000/…`으로 나간다 |
| `X-Forwarded-For` | 모든 요청의 IP가 nginx 주소로 기록된다 |
| `X-Forwarded-Proto` | app이 HTTP로 알고 `https`로 계속 redirect하거나, Secure cookie를 안 만든다 |

**`X-Forwarded-For`의 앞쪽 값은 믿을 수 없다.** 위의 `1.2.3.4`는 client가 직접 넣은 값이다. nginx는 뒤에 이어 붙일 뿐이다. IP로 접근을 막는다면 `$remote_addr`를 쓰거나, 맨 바깥 proxy에서 값을 새로 쓴다. 앞에 Load Balancer가 있으면 `set_real_ip_from`에 그 주소만 적어 진짜 IP를 되살린다.[^realip]

app도 이 header를 믿도록 설정해야 한다. Spring Boot의 `server.forward-headers-strategy`, Uvicorn의 `--forwarded-allow-ips`가 그것이다.

`proxy_set_header`는 안쪽 level에 하나라도 적으면 **바깥에 적은 것이 전부 사라진다**.[^proxy] 공통 묶음을 파일로 만들어 `include`한다.

## upstream과 Load Balancing

```nginx
upstream app {
    zone app 64k;
    least_conn;
    server app1:8000 max_fails=3 fail_timeout=10s;
    server app2:8000;
    server app3:8000 backup;
    keepalive 32;
}
server { location / { proxy_pass http://app; } }
```

| 방식 | 고르는 기준 | 맞는 곳 |
|---|---|---|
| Round Robin(기본) | 차례로. `weight`로 비율 조정 | 요청이 비슷비슷할 때 |
| `least_conn` | 열린 연결이 가장 적은 곳 | 요청마다 걸리는 시간이 다를 때 |
| `ip_hash` | client IP | 같은 서버로 보내야 할 때. NAT 뒤의 사용자가 한곳에 몰린다 |
| `hash $request_uri consistent` | 정한 값 | upstream이 cache일 때 |
| `sticky cookie` | cookie | session affinity. 1.29.6부터 무료 버전에도 있다[^upstream] |

- **passive health check**만 한다. 실제 요청이 실패해야 그 서버를 잠시 뺀다. 미리 찔러 보는 active health check(`health_check`)는 상용 NGINX Plus의 기능이다.
- **`proxy_next_upstream`**: 연결 실패나 timeout이면 다음 서버로 다시 보낸다(기본 `error timeout`). `POST`처럼 두 번 하면 안 되는 요청은 upstream에 이미 보냈다면 다시 보내지 않는다. `non_idempotent`를 켜면 주문이 두 번 들어갈 수 있다.[^proxy] [중복 저장 막기](../concepts/duplicate-save.md)를 함께 본다.
- **upstream keepalive**: 연결을 다시 쓴다. 1.29.7부터 기본으로 켜져 있고 upstream과 HTTP/1.1로 말한다. 그 전 버전은 `proxy_http_version 1.1;`과 `proxy_set_header Connection "";`을 직접 적어야 한다.[^upstream]
- **DNS**: `proxy_pass`의 이름은 시작할 때 한 번만 찾는다. Container를 다시 만들어 IP가 바뀌면 502가 난다. `upstream`의 `server app:8000 resolve;`와 `resolver`를 쓰면 바뀐 IP를 따라간다(1.27.3부터 무료 버전에도 있다).

## HTTPS, HTTP/2, HTTP/3

아래는 self-signed 인증서로 돌려 본 설정이다.

```nginx
server {
    listen 80;
    server_name shop.example.com;
    return 301 https://$host$request_uri;
}
server {
    listen 443 ssl;
    listen 443 quic;
    http2 on;
    server_name shop.example.com;
    ssl_certificate     /tls/c.pem;      # 인증서 + 중간 인증서
    ssl_certificate_key /tls/k.pem;
    ssl_session_cache   shared:SSL:10m;
    add_header Strict-Transport-Security "max-age=31536000" always;
    add_header Alt-Svc 'h3=":443"; ma=86400';
}
```

```text
$ curl -sI http://shop.example.com/x
HTTP/1.1 301 Moved Permanently
Location: https://shop.example.com/x
$ curl -skI https://shop.example.com/
HTTP/2 200
strict-transport-security: max-age=31536000
alt-svc: h3=":443"; ma=86400
```

- `ssl_protocols` 기본값은 `TLSv1.2 TLSv1.3`이다. 1.27.3부터 TLS 1.0과 1.1은 기본으로 꺼져 있다.[^ssl][^changes]
- **HTTP/2**는 연결 하나에 여러 요청을 섞어 보낸다. `listen … http2` 표기는 deprecated이고 `http2 on;`을 쓴다.[^v2]
- **HTTP/3**는 TCP 대신 UDP 위의 QUIC을 쓴다. firewall에서 UDP 443을 열고, `Alt-Svc`로 쓸 수 있다고 알려야 한다. 공식 문서는 아직 experimental로 적는다.[^v3]
- 인증서는 Certbot으로 Let's Encrypt에서 받는다. 갱신한 뒤 **reload해야** 새 인증서를 읽는다. 갱신은 됐는데 만료 오류가 나면 이것이 원인이다.
- 중간 인증서를 빼먹으면 browser는 되는데 `curl`이나 휴대폰 app만 실패한다. `fullchain.pem`을 쓴다.

HSTS(`Strict-Transport-Security`)는 되돌리기 어렵다. 모든 하위 domain이 HTTPS일 때만 `includeSubDomains`를 붙인다.

## Proxy Cache와 gzip

**Proxy Cache**는 app의 응답을 디스크에 두고 다시 쓴다. 누구에게나 같은 `GET` 응답에 맞는다.

```nginx
proxy_cache_path /var/cache/nginx levels=1:2 keys_zone=products:10m max_size=1g inactive=60m;
server {
    location /products {
        proxy_pass http://app:8000;
        proxy_cache products;
        proxy_cache_valid 200 10s;
        proxy_cache_lock on;
        proxy_cache_use_stale error timeout updating;
        add_header X-Cache-Status $upstream_cache_status;
    }
}
```

```text
첫 요청               X-Cache-Status: MISS
두 번째 요청           X-Cache-Status: HIT
app을 끄고 10초 뒤     HTTP/1.1 200 OK, X-Cache-Status: STALE
```

- `proxy_cache_lock`: 같은 것을 동시에 여러 명이 찾으면 하나만 app에 보낸다. **Cache Stampede**를 막는다.
- `proxy_cache_use_stale`: app이 죽으면 만료된 응답이라도 준다.
- 로그인한 사용자의 응답은 cache하지 않는다. 남의 주문이 보이는 사고가 난다. nginx는 응답에 `Set-Cookie`가 있으면 저장하지 않지만, 요청의 `Authorization`이나 cookie는 직접 `proxy_cache_bypass`와 `proxy_no_cache`로 걸러야 한다.

**gzip**은 기본이 `off`다. 켜도 `text/html`만 압축하므로 `gzip_types`를 적어야 한다.[^gzip]

```nginx
gzip on;
gzip_types text/css application/javascript application/json image/svg+xml;
gzip_min_length 1000;
```

반복이 많은 JS 파일로 재 보니 117,001 byte가 765 byte가 됐다. 실제 코드는 보통 이보다 덜 줄어든다. JPEG, PNG, zip은 이미 압축되어 있어 CPU만 쓴다.

## 요청 제한: body 크기, timeout, rate limiting

| directive | 기본값 | 걸리면 |
|---|---|---|
| `client_max_body_size` | 1m | `413 Request Entity Too Large` |
| `client_header_timeout` | 60초 | `408` |
| `client_body_timeout` | 60초 (읽기 사이) | `408` |
| `proxy_connect_timeout` | 60초 | `504` |
| `proxy_read_timeout` | 60초 (읽기 사이) | `504` |
| `large_client_header_buffers` | 4개 × 8k | `400`, `414` |

업로드가 안 되면 app보다 nginx를 먼저 의심한다. 기본 1MB를 넘는 파일은 app에 닿지도 않는다. `error.log`에는 이렇게 남는다.

```text
[error] client intended to send too large body: 2000000 bytes   (줄인 예시)
```

업로드 location에만 `client_max_body_size 50m;`을 주고, app의 제한도 같은 값으로 맞춘다. nginx는 기본으로 **request body를 다 받은 뒤** app에 넘긴다(`proxy_request_buffering on`). 큰 파일을 받으며 바로 처리하려면 `off`로 한다.[^proxy]

**Rate limiting**은 leaky bucket 방식이다.[^limitreq]

```nginx
limit_req_zone $binary_remote_addr zone=login:10m rate=1r/s;
location /login {
    limit_req zone=login burst=2 nodelay;
    limit_req_status 429;
    proxy_pass http://app:8000;
}
```

```text
연달아 다섯 번 요청 → 200 200 200 429 429
```

`burst`는 한도를 넘어도 받아 주는 수, `nodelay`는 그 요청을 늦추지 않고 바로 처리하라는 뜻이다. 회사처럼 IP 하나를 여럿이 쓰면 함께 막히므로, 로그인한 뒤에는 app에서 회원별로 제한한다. nginx의 수는 서버마다 따로 센다. 여러 대에서 합쳐 세려면 [Redis](redis.md)를 쓴다.

## WebSocket과 SSE

WebSocket은 HTTP 요청으로 시작해 `Upgrade` header로 protocol을 바꾼다. 이 header는 hop-by-hop이라 nginx가 저절로 넘겨주지 않는다. 직접 적는다.[^ws]

```nginx
map $http_upgrade $connection_upgrade {
    default upgrade;
    ''      close;
}
server {
    location /ws/ {
        proxy_pass http://app:8000;
        proxy_http_version 1.1;              # 1.29.7부터는 기본값
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection $connection_upgrade;
        proxy_read_timeout 300s;
    }
}
```

| | WebSocket | SSE |
|---|---|---|
| 방향 | 양쪽 | 서버 → client |
| nginx에서 할 일 | `Upgrade`, `Connection` 전달 | `proxy_buffering off` 또는 `X-Accel-Buffering: no` |
| 공통 | `proxy_read_timeout` 60초에 걸린다. app이 주기적으로 ping을 보낸다 | 같음 |
| 맞는 곳 | 채팅, 공동 편집 | LLM 답변, 알림 |

- 연결이 정확히 60초마다 끊기면 `proxy_read_timeout`이다.
- 연결 하나가 client와 upstream 양쪽 연결을 오래 차지한다. `worker_connections`를 다시 계산한다.
- reload해도 옛 worker는 WebSocket이 끝날 때까지 남는다. 배포를 자주 하면 옛 worker가 쌓이므로 `worker_shutdown_timeout`으로 한도를 둔다.

답을 조금씩 보내는 이유는 [LLM 응답 속도](../concepts/llm-latency.md)에서 이어진다.

## 보안

```nginx
server_tokens off;
add_header X-Content-Type-Options nosniff always;
add_header X-Frame-Options DENY always;
add_header Content-Security-Policy "default-src 'self'" always;

location ~ /\.(?!well-known) { deny all; }
location /admin/ { allow 10.0.0.0/8; deny all; proxy_pass http://app:8000; }
```

- **`add_header`의 상속**: 안쪽 location에 `add_header`를 하나라도 적으면 바깥 것이 모두 사라진다. 보안 header가 일부 경로에서만 빠지는 이유다. 아래처럼 확인했다. 1.29.3부터 `add_header_inherit merge;`로 합칠 수 있다.[^headers]

```text
server의 add_header X-Frame-Options DENY;
  + location의 add_header Cache-Control …            → Cache-Control만 나온다
  + location에 add_header_inherit merge;까지 추가    → 둘 다 나온다
```

- `always`가 없으면 404, 500 같은 오류 응답에는 header가 붙지 않는다.
- **alias traversal**: `location /img { alias /site/images/; }`처럼 location에만 slash가 없으면 `/img../`로 윗 폴더의 파일을 읽을 수 있다. 양쪽에 slash를 붙인다.
- upstream이 HTTPS여도 `proxy_ssl_verify` 기본값은 `off`다. 인증서를 검사하지 않는다. 외부로 나가는 연결이면 켠다.[^proxy]
- **버전을 올린다.** 2026년에는 거의 모든 배포에 보안 수정이 들어갔다.[^changes] 배포판 패키지를 쓴다면 보안 patch가 오는지 확인한다.

`auth_request`는 요청마다 인증 서버에 먼저 물어보는 기능이다. 여러 app에 같은 로그인을 씌울 때 쓴다.

## Log와 장애 디버깅

기본 `combined` format에는 시간이 없다. 어디서 느린지 보려면 직접 넣는다.[^logm]

```nginx
log_format timed '$remote_addr "$request" $status rt=$request_time '
                 'uct=$upstream_connect_time urt=$upstream_response_time '
                 'ua=$upstream_addr id=$request_id';
access_log /var/log/nginx/access.log timed;
```

| 보이는 값 | 뜻 |
|---|---|
| `rt`와 `urt`가 둘 다 크다 | app이 느리다 |
| `rt`만 크다 | client가 느리게 받거나 올린다 |
| `urt`가 `-` | app까지 가지 않았다. cache거나 nginx가 거절했다 |

| `error.log` 문구 | 상태 | 볼 곳 |
|---|---|---|
| `connect() failed (111: Connection refused)` | 502 | app이 죽었나, 포트가 맞나 |
| `upstream prematurely closed connection` | 502 | app의 crash, app 쪽 keepalive timeout이 더 짧은지 |
| `upstream sent too big header` | 502 | 큰 cookie. `proxy_buffer_size`(4k 또는 8k)를 올린다 |
| `upstream timed out (110…) while reading` | 504 | 느린 query, `proxy_read_timeout` |
| `no live upstreams` | 502 | 모든 서버가 `max_fails`에 걸렸다 |
| `host not found in upstream` | 시작 실패 | 이름이 틀렸거나 app Container가 아직 없다 |

`499`는 nginx만 쓰는 코드로, **client가 먼저 끊었다**는 뜻이다. 많아졌다면 app이 느려서 사용자가 포기한 것이다.

지금 열린 연결 수는 `stub_status`로 본다.[^status] `$request_id`를 `proxy_set_header X-Request-ID`로 넘기면 nginx와 app의 로그를 이을 수 있다. 여러 서비스를 거치면 [OpenTelemetry](opentelemetry.md)로 간다.

## 성능 설정과 Container에서 쓰기

먼저 재고 나서 바꾼다. 기본값으로 충분한 경우가 많다.

| directive | 권하는 출발점 | 이유 |
|---|---|---|
| `worker_processes` | `auto` | CPU 코어 수만큼 |
| `worker_connections` | 1024~4096 | proxy면 요청당 2개를 쓴다 |
| `worker_rlimit_nofile` | `worker_connections`의 2배 이상 | file descriptor가 모자라면 연결을 못 받는다 |
| `keepalive_timeout` | 기본값부터 | 길면 노는 연결이 자리를 차지한다 |
| `access_log … buffer=64k flush=5s` | 요청이 많을 때 | 디스크 쓰기를 모은다 |

공식 Docker Image는 몇 가지가 미리 되어 있다.[^docker]

- `access.log`와 `error.log`가 stdout, stderr로 이어져 있다. `docker logs`로 본다.
- `nginx -g 'daemon off;'`로 foreground에서 돈다. `CMD`를 바꿀 때 빠뜨리면 바로 꺼진다.
- `/etc/nginx/templates/*.template`의 `${변수}`를 시작할 때 환경 변수로 채운다.

```text
$ cat templates/default.conf.template
server { listen 80; location / { return 200 "to ${APP_HOST} from $host\n"; } }
$ docker run -e APP_HOST=app:8000 -v ./templates:/etc/nginx/templates:ro nginx:alpine
$ curl localhost            (Container 안에서)
to app:8000 from localhost
```

`$host`는 환경 변수에 없으니 그대로 남는다. 반대로 `HOST_NAME` 같은 환경 변수를 만들 때 nginx 변수와 이름이 겹치지 않게 한다. CPU 한도를 건 Container에서는 `auto`가 Host의 코어 수만큼 worker를 띄울 수 있으니 숫자로 적는다. app Container보다 nginx가 먼저 뜨면 `host not found in upstream`으로 죽는다. [Docker](docker.md)의 `depends_on`과 `resolve`로 푼다.

## 버전, 생태계, 자주 하는 설정 실수

버전은 두 갈래다. 가운데 숫자가 홀수면 **mainline**(새 기능과 모든 수정), 짝수면 **stable**(중요한 수정만)이다. Docker의 `nginx:alpine`은 mainline, `nginx:stable-alpine`은 stable이다.

| 이름 | 무엇인가 |
|---|---|
| nginx (open source) | 이 레슨에서 다룬 것. F5가 관리한다 |
| NGINX Plus | 상용판. active health check, dashboard |
| njs | nginx 안에서 도는 JavaScript. 간단한 header 계산에 쓴다 |
| OpenResty | nginx에 Lua를 넣은 배포판 |
| Caddy, Traefik, Envoy | 대안. 차례로 자동 HTTPS, Container 자동 인식, service mesh에 강하다 |
| Ingress NGINX | Kubernetes 커뮤니티의 controller. 2026년 3월에 유지 보수가 끝났다[^ingress] |

자주 하는 실수를 모으면 이렇다.

1. `proxy_pass` 끝의 slash를 맞추지 않아 app에서 404가 난다.
2. 안쪽 location에 `add_header`, `proxy_set_header`를 하나 적어 바깥 것이 모두 사라진다.
3. `client_max_body_size`를 안 바꿔 업로드가 413으로 막힌다.
4. SPA에 `try_files`가 없어 새로고침하면 404가 난다.
5. 인증서를 갱신하고 reload하지 않는다.
6. `X-Forwarded-For`의 첫 값을 진짜 IP로 믿는다.
7. app의 keepalive timeout이 nginx보다 짧아 가끔 502가 난다. app 쪽을 더 길게 둔다.

## 더 깊이

- **stream module**: HTTP가 아닌 TCP, UDP를 proxy한다. DB나 MQTT 앞에 쓴다. [공식 문서](https://nginx.org/en/docs/stream/ngx_stream_core_module.html)
- **map**: 변수에 따라 다른 값을 만든다. `if`를 대신한다. [공식 문서](https://nginx.org/en/docs/http/ngx_http_map_module.html)
- **auth_request**: 요청마다 인증 서버에 묻는다. [공식 문서](https://nginx.org/en/docs/http/ngx_http_auth_request_module.html)
- **gRPC proxy**: `grpc_pass`로 gRPC를 넘긴다. [공식 문서](https://nginx.org/en/docs/http/ngx_http_grpc_module.html)
- **server_name 규칙**: wildcard와 regex의 우선순위. [공식 문서](https://nginx.org/en/docs/http/server_names.html)
- **debug log**: 요청 하나가 어떤 location을 골랐는지까지 본다. [공식 문서](https://nginx.org/en/docs/debugging_log.html)
- **njs**: JavaScript로 요청을 다룬다. [공식 문서](https://nginx.org/en/docs/njs/)
- **보안 공지**: 버전마다 어떤 취약점이 있는지. [공식 문서](https://nginx.org/en/security_advisories.html)

# 면접 질문

## nginx는 왜 적은 자원으로 많은 연결을 처리하나요?

연결마다 스레드를 만들지 않고, worker process의 스레드 하나가 event loop를 돈다. `epoll`로 준비된 연결만 받아 처리하고, 기다리는 연결에는 스레드를 쓰지 않는다. 그래서 context switching과 메모리가 적게 든다.

대신 worker를 오래 붙잡는 일이 있으면 그 worker의 다른 연결도 늦어진다. nginx 안에서 무거운 계산을 하지 않고 app에 넘기는 이유다.

## app 앞에 nginx를 두는 이유는 무엇인가요?

TLS termination, 정적 파일 전송, Load Balancing을 한곳에서 한다. app을 한 대씩 빼고 배포할 수도 있다.

잘 알려지지 않은 이유가 **느린 client로부터 app을 보호**하는 것이다. nginx가 요청을 다 받아서 넘기고 응답도 buffer에 받아 둔다. app의 worker는 짧게 일하고 풀려난다. cloud Load Balancer가 이미 같은 일을 한다면 nginx를 빼는 선택도 있다.

## 502와 504가 나면 어떻게 좁혀 가나요?

`error.log`의 문구부터 본다. 502면 연결 거부인지, 중간에 끊겼는지, header가 너무 큰지를 나눈다. app 프로세스와 포트, 재시작 기록을 확인한다.

504면 `$upstream_response_time`으로 어떤 URL이 느린지 찾는다. `proxy_read_timeout`을 늘리는 것은 원인을 고치는 것이 아니다. 오래 걸리는 일은 queue로 넘기고 바로 응답하는 구조로 바꾼다.

## location과 proxy_pass를 쓸 때 주의할 점은요?

location은 적힌 순서가 아니라 규칙으로 고른다. `=`가 먼저, 다음이 가장 긴 prefix, 그리고 regex가 맞으면 regex가 이긴다. `^~`가 붙은 prefix는 regex를 건너뛴다.[^core]

`proxy_pass`에 `/`를 포함한 URI를 적으면 location과 맞은 부분이 그 URI로 바뀐다. 적지 않으면 그대로 넘어간다.[^proxy]

## LLM 답변 streaming이 한꺼번에 도착하면 어디를 보나요?

app에 직접 요청해 조금씩 오는지 먼저 확인한다. 직접은 되는데 nginx를 거치면 모인다면 proxy buffering과 gzip이다. 그 경로에만 `proxy_buffering off`를 주거나 app이 `X-Accel-Buffering: no`를 보낸다.

그래도 안 되면 앞의 CDN이나 Load Balancer를 본다. 60초쯤에 끊긴다면 `proxy_read_timeout`이고, heartbeat를 보낸다.

# 최신 동향

- **upstream 기본값이 바뀌었다**: 2026년 3월의 1.29.7부터 upstream과 HTTP/1.1로 말하고 keepalive가 기본으로 켜진다.[^changes] 오래된 글의 `proxy_http_version 1.1;` 설정은 이제 없어도 된다. stable 1.30에도 들어 있다.
- **상용 기능이 open source로 내려왔다**: 1.29.6(2026년 3월)의 `sticky`(session affinity), 1.31.0(2026년 5월)의 `least_time`, 1.31.5(2026년 9월)의 control API가 그렇다.[^changes]
- **upstream까지 HTTP/2**: 2025년 12월의 1.29.4부터 `proxy_http_version 2`를 쓸 수 있다.[^changes]
- **보안 수정이 잦다**: 2026년 12월 9일의 1.31.11 한 번에만 6건이 들어갔다.[^changes] Kubernetes의 Ingress NGINX는 2026년 3월에 유지 보수가 끝났고, Gateway API로 옮기라고 안내한다.[^ingress]

# 이어지는 레슨

## 먼저

- [요청 한 번의 여정](../concepts/request-journey.md): nginx가 요청 길의 어디에 있는지

## 다음

- [Docker](docker.md): nginx와 app을 Container로 함께 띄우는 방법
- [Git과 GitHub Actions](github-actions.md): 설정을 저장소에 두고 저절로 배포하는 방법
- [LLM 응답 속도](../concepts/llm-latency.md): streaming으로 첫 글자를 앞당기는 이유
- [OpenTelemetry](opentelemetry.md): nginx 뒤 여러 서비스의 시간을 잇는 방법
- [Vite](vite.md): build 결과를 배포할 때 cache header와 `try_files`가 필요한 이유

[^beginners]: nginx: Beginner's Guide
[^events]: nginx: Connection processing methods
[^corem]: nginx: Core functionality
[^core]: nginx: ngx_http_core_module
[^proxy]: nginx: ngx_http_proxy_module
[^upstream]: nginx: ngx_http_upstream_module
[^reqproc]: nginx: How nginx processes a request
[^control]: nginx: Controlling nginx
[^switches]: nginx: Command-line parameters
[^headers]: nginx: ngx_http_headers_module
[^rewrite]: nginx: ngx_http_rewrite_module
[^realip]: nginx: ngx_http_realip_module
[^ssl]: nginx: ngx_http_ssl_module
[^v2]: nginx: ngx_http_v2_module
[^v3]: nginx: ngx_http_v3_module
[^gzip]: nginx: ngx_http_gzip_module
[^limitreq]: nginx: ngx_http_limit_req_module
[^ws]: nginx: WebSocket proxying
[^logm]: nginx: ngx_http_log_module
[^status]: nginx: ngx_http_stub_status_module
[^docker]: Docker Hub: nginx Official Image
[^changes]: nginx: CHANGES (mainline)
[^download]: nginx: Download
[^ingress]: Kubernetes: Ingress NGINX Retirement
