---
type: Concept
title: 요청 한 번의 여정
description: 브라우저가 보낸 요청이 Reverse Proxy, 인증 Filter, Service, 캐시, 커넥션 풀을 지나 DB에 닿고 돌아오는 전체 경로와 DNS, TLS, HTTP, CORS, CDN, 장애 구간 좁히기.
tags: [web, http, architecture, backend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: request-journey.lesson.json
sources:
  - id: mdn-browser
    resource: https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work
    title: "MDN: Populating the page: how browsers work"
  - id: rfc9110
    resource: https://www.rfc-editor.org/rfc/rfc9110.html#name-status-codes
    title: "RFC 9110: HTTP Semantics, status codes"
  - id: nginx-proxy
    resource: https://nginx.org/en/docs/http/ngx_http_proxy_module.html#proxy_read_timeout
    title: "nginx: ngx_http_proxy_module, proxy_read_timeout"
  - id: spring-arch
    resource: https://docs.spring.io/spring-security/reference/servlet/architecture.html
    title: "Spring Security: Servlet architecture"
  - id: hikari
    resource: https://github.com/brettwooldridge/HikariCP/blob/dev/README.md
    title: "HikariCP README: maximumPoolSize"
  - id: hikari-sizing
    resource: https://github.com/brettwooldridge/HikariCP/wiki/About-Pool-Sizing
    title: "HikariCP wiki: About Pool Sizing"
  - id: tomcat
    resource: https://tomcat.apache.org/tomcat-11.0-doc/config/http.html
    title: "Apache Tomcat 11: HTTP connector, maxThreads"
  - id: nginx-changes
    resource: https://nginx.org/en/CHANGES-1.30
    title: "nginx 1.30 변경 내역"
  - id: nginx-http3
    resource: https://nginx.org/en/docs/http/ngx_http_v3_module.html
    title: "nginx: ngx_http_v3_module"
  - id: w3techs-http3
    resource: https://w3techs.com/technologies/details/ce-http3
    title: "W3Techs: HTTP/3 사용 현황"
  - id: boot32
    resource: https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.2-Release-Notes
    title: "Spring Boot 3.2 Release Notes"
  - id: jep491
    resource: https://openjdk.org/jeps/491
    title: "JEP 491: Synchronize Virtual Threads without Pinning"
  - id: url
    resource: https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL
    title: "MDN: What is a URL?"
  - id: rfc1034
    resource: https://www.rfc-editor.org/rfc/rfc1034.html
    title: "RFC 1034: Domain Names, Concepts and Facilities"
  - id: rfc9846
    resource: https://www.rfc-editor.org/rfc/rfc9846.html
    title: "RFC 9846: TLS 1.3 (2026년 7월, RFC 8446을 대체)"
  - id: rfc9112
    resource: https://www.rfc-editor.org/rfc/rfc9112.html
    title: "RFC 9112: HTTP/1.1"
  - id: rfc9113
    resource: https://www.rfc-editor.org/rfc/rfc9113.html
    title: "RFC 9113: HTTP/2"
  - id: rfc9114
    resource: https://www.rfc-editor.org/rfc/rfc9114.html
    title: "RFC 9114: HTTP/3"
  - id: rfc9000
    resource: https://www.rfc-editor.org/rfc/rfc9000.html
    title: "RFC 9000: QUIC"
  - id: rfc9111
    resource: https://www.rfc-editor.org/rfc/rfc9111.html
    title: "RFC 9111: HTTP Caching"
  - id: idem
    resource: https://www.rfc-editor.org/rfc/rfc9110.html#name-idempotent-methods
    title: "RFC 9110: Idempotent Methods"
  - id: setcookie
    resource: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie
    title: "MDN: Set-Cookie"
  - id: cookies
    resource: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies
    title: "MDN: Using HTTP cookies"
  - id: jwt
    resource: https://www.rfc-editor.org/rfc/rfc7519.html
    title: "RFC 7519: JSON Web Token"
  - id: cors
    resource: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS
    title: "MDN: CORS"
  - id: mdn-cache
    resource: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching
    title: "MDN: HTTP caching"
  - id: nginx-lb
    resource: https://nginx.org/en/docs/http/load_balancing.html
    title: "nginx: Using nginx as HTTP load balancer"
  - id: nlb
    resource: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/introduction.html
    title: "AWS: What is a Network Load Balancer?"
  - id: alb
    resource: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html
    title: "AWS: What is an Application Load Balancer?"
  - id: next-upstream
    resource: https://nginx.org/en/docs/http/ngx_http_proxy_module.html#proxy_next_upstream
    title: "nginx: proxy_next_upstream"
  - id: vitals
    resource: https://web.dev/articles/vitals
    title: "web.dev: Web Vitals"
  - id: critical
    resource: https://web.dev/learn/performance/understanding-the-critical-path
    title: "web.dev: Understand the critical path"
  - id: curl
    resource: https://curl.se/docs/manpage.html
    title: "curl: man page, --write-out"
  - id: devtools
    resource: https://developer.chrome.com/docs/devtools/network/reference
    title: "Chrome DevTools: Network features reference"
  - id: trace
    resource: https://www.w3.org/TR/trace-context/
    title: "W3C: Trace Context"
  - id: otel
    resource: https://opentelemetry.io/docs/concepts/context-propagation/
    title: "OpenTelemetry: Context propagation"
  - id: sre-cascade
    resource: https://sre.google/sre-book/addressing-cascading-failures/
    title: "Google SRE Book: Addressing Cascading Failures"
---

# 한 줄 정의

브라우저의 요청은 Reverse Proxy → 인증·인가 Filter → Controller·Service → 캐시 → 커넥션 풀 → 데이터베이스 순서로 지나가고, 응답은 같은 경로를 거꾸로 돌아온다.

# 핵심 용어

- **Reverse Proxy**: 클라이언트를 대신해 뒤쪽 서버(upstream)에 요청을 넘기는 서버. TLS termination과 정적 파일 제공도 맡는다.
- **인증(Authentication)**: 요청을 보낸 사람이 누구인지 확인한다. 실패하면 401.
- **인가(Authorization)**: 그 사람이 이 일을 해도 되는지 확인한다. 실패하면 403.
- **Controller**: URL과 method로 실행할 코드를 정하고 입력값을 validation한다.
- **Service**: business logic을 실행하고 트랜잭션 범위를 정한다.
- **캐시(Cache)**: 자주 읽는 데이터를 메모리에 둔다. 원본이 바뀌면 지워야 한다(cache invalidation).
- **커넥션 풀(Connection Pool)**: DB 커넥션을 미리 만들어 두고 빌려 쓴다.
- **병목(Bottleneck)**: 가장 먼저 한계에 닿아 전체 속도를 정하는 자리.
- **TTFB(Time To First Byte)**: 요청을 보내고 응답의 첫 byte를 받기까지 걸린 시간.

# 외워둘 숫자

- `401` 인증 실패 · `403` 권한 없음 · `500` 서버 코드 오류 · `502` proxy가 upstream에서 잘못된 응답을 받음 · `504` proxy가 upstream 응답을 제때 못 받음[^rfc9110]
- nginx `proxy_read_timeout` 기본값: 60초[^nginx-proxy]
- Tomcat `maxThreads` 기본값: 200 (동시에 처리하는 요청 스레드 수)[^tomcat]
- HikariCP `maximumPoolSize` 기본값: 10, `connectionTimeout` 기본값: 30초[^hikari]
- 새 연결의 handshake: TCP + TLS 1.3은 2 RTT, TLS 1.2는 3 RTT[^mdn-browser]
- Core Web Vitals 목표: LCP 2.5초, INP 200ms, CLS 0.1 이하[^vitals]
- HTTP 포트 80, HTTPS 포트 443

# 전체 정리

## URL, DNS, TCP, TLS handshake

브라우저는 먼저 URL을 나눠 읽는다.[^url]

| 부분 | `https://shop.example.com:8443/orders/7?sort=date#items` |
|---|---|
| origin (scheme + host + port) | `https://shop.example.com:8443` |
| path | `/orders/7` |
| query string | `?sort=date` |
| fragment | `#items` (서버로 보내지 않는다) |

그다음 연결을 만든다.

1. **DNS(Domain Name System)**가 host 이름을 IP 주소로 바꾼다. 결과는 record의 **TTL** 동안 캐시된다.[^rfc1034] 서버를 옮길 때 옛 주소로 오는 요청이 남는 이유다. 옮기기 전에 TTL을 미리 줄여 둔다.
2. **TCP 3-way handshake**(SYN → SYN-ACK → ACK)로 연결을 맺는다.
3. **TLS handshake**에서 서버가 인증서로 자기를 증명하고, 양쪽이 암호화 key를 정한다. 인증서의 이름이 host와 다르거나 기간이 지났으면 여기서 끊긴다.

새 연결은 TCP와 TLS 1.3을 합쳐 2 RTT, TLS 1.2면 3 RTT를 쓴 뒤에야 요청을 보낸다.[^mdn-browser] RTT가 100ms면 요청 전에 0.2초가 간다. 그래서 **커넥션을 재사용**한다.

TLS 1.3에는 다시 접속할 때 첫 packet에 요청을 싣는 **0-RTT**가 있다. 공격자가 그 packet을 복사해 다시 보내는 replay를 프로토콜이 막아 주지 않는다.[^rfc9846] 주문처럼 상태를 바꾸는 요청에는 쓰지 않는다.

## HTTP/1.1, HTTP/2, HTTP/3

method, status code, header의 뜻은 셋이 같다. 다른 것은 **나르는 방법**이다.

| | HTTP/1.1 | HTTP/2 | HTTP/3 |
|---|---|---|---|
| transport | TCP | TCP | QUIC (UDP 위) |
| 형식 | 글자 | binary frame | binary frame |
| 한 커넥션에서 동시 요청 | 사실상 하나씩 | stream으로 multiplexing | stream으로 multiplexing |
| packet 하나가 유실되면 | 그 커넥션이 멈춘다 | **모든 stream**이 멈춘다 | 그 stream만 멈춘다 |
| 근거 | [^rfc9112] | [^rfc9113] | [^rfc9114] |

앞의 것이 막혀 뒤가 못 가는 현상이 **Head-of-Line Blocking**이다. HTTP/2는 HTTP 층의 것은 풀었지만 TCP 층의 것은 남았다.[^rfc9113] HTTP/3는 stream을 따로 다루는 **QUIC**으로 이것까지 푼다. QUIC은 transport와 TLS 협상을 한 번에 하고, connection ID로 커넥션을 구분해서 Wi-Fi에서 LTE로 바뀌어도 이어 갈 수 있다.[^rfc9000]

브라우저는 HTTP/3를 바로 알지 못한다. 서버가 `Alt-Svc: h3=":443"` header로 알려 주면 다음부터 쓴다.[^rfc9114] 사내망처럼 UDP를 막은 곳에서는 HTTP/2로 돌아간다.

보통은 **브라우저와 proxy 사이**만 HTTP/2나 HTTP/3이고, proxy와 upstream 사이는 HTTP/1.1이다. proxy가 바꿔 주므로 애플리케이션을 고칠 일은 거의 없다.

```bash
curl -sSI https://example.com/ | grep -iE '^HTTP|alt-svc'
```

```text
HTTP/2 200 
alt-svc: h3=":443"; ma=86400
```

## Method, Status Code, Header

**safe**는 서버의 상태를 바꾸지 않는다는 뜻, **idempotent**는 여러 번 보내도 결과가 한 번과 같다는 뜻이다.[^idem]

| Method | 용도 | safe | idempotent |
|---|---|---|---|
| GET, HEAD, OPTIONS | 조회 | O | O |
| PUT | 통째로 덮어쓰기 | X | O |
| DELETE | 삭제 | X | O |
| POST | 생성, 실행 | X | X |
| PATCH | 일부 수정 | X | X |

idempotent한 요청은 연결이 끊겼을 때 클라이언트나 proxy가 자동으로 다시 보내도 된다. 그래서 GET으로 삭제를 만들면 안 된다. POST를 안전하게 재시도하는 방법은 [중복 저장 막기](duplicate-save.md)에 있다.

status code는 첫 자리로 누구 탓인지를 말한다.[^rfc9110]

| 코드 | 뜻 | 헷갈리는 것 |
|---|---|---|
| 201, 204 | 생성됨, 본문 없음 | 204에는 본문을 싣지 않는다 |
| 301, 308 / 302, 307 | 영구 이동 / 임시 이동 | 307과 308은 method를 유지한다 |
| 304 | 캐시한 것을 그대로 쓴다 | 본문이 없다 |
| 400, 422 | 형식이 틀림, 형식은 맞지만 처리할 수 없음 | 팀에서 하나로 정한다 |
| 409, 429 | 현재 상태와 충돌, 요청이 너무 많음 | 429는 `Retry-After`를 함께 줄 수 있다 |
| 502, 503, 504 | upstream 응답 이상, 일시적으로 처리 불가, upstream timeout | 셋 다 애플리케이션 로그에 없을 수 있다 |

자주 보는 header는 `Host`(어느 사이트인가), `Content-Type`(본문의 형식), `Accept`(받고 싶은 형식), `Authorization`(인증 정보), `Cache-Control`이다.

## Cookie, Session, Token, CORS

HTTP는 앞의 요청을 기억하지 않는다(**stateless**). 로그인 상태는 요청마다 다시 실어 보낸다.

| | Session | Token (JWT) |
|---|---|---|
| 서버가 두는 것 | session 저장소 (메모리, Redis) | 없음. 서명만 확인한다[^jwt] |
| 클라이언트가 보내는 것 | session ID가 든 cookie | cookie나 `Authorization: Bearer` |
| 강제 로그아웃 | session을 지우면 끝 | expire 전에는 어렵다. 짧은 만료 + refresh token |
| 서버를 늘릴 때 | 공용 저장소가 필요하다 | 서명 key만 나누면 된다 |

```text
Set-Cookie: sid=abc; Path=/; HttpOnly; Secure; SameSite=Lax
```

- `HttpOnly`: JavaScript가 읽지 못한다. XSS로 훔쳐 가는 것을 막는다.
- `Secure`: HTTPS에서만 보낸다.
- `SameSite`: 다른 site에서 시작된 요청에 cookie를 실을지 정한다. `None`이면 `Secure`가 필요하다.[^setcookie]
- 로그인하면 session ID를 **새로 발급**한다. 그대로 두면 session fixation 공격에 뚫린다.[^cookies]

**CORS(Cross-Origin Resource Sharing)**는 다른 origin의 JavaScript가 응답을 읽어도 되는지 서버가 브라우저에 알려 주는 규칙이다. `application/json` POST처럼 단순하지 않은 요청은 브라우저가 먼저 `OPTIONS`로 물어본다. 이것이 **preflight**다. cookie를 함께 보내려면 `Access-Control-Allow-Origin`에 `*`를 쓸 수 없고 origin을 정확히 적어야 한다.[^cors]

CORS는 브라우저만 지킨다. `curl`은 막지 못하니 인증을 대신하지 않는다. 설정 방법은 [FastAPI](../entities/fastapi.md)와 [Spring Security](../entities/spring-security.md)에 있다.

## HTTP Cache와 CDN

캐시는 여러 층에 있다. 브라우저(private cache) → **CDN(Content Delivery Network)**이나 proxy(shared cache) → 애플리케이션 캐시(Redis) → DB의 메모리 순서로, 앞에서 답할수록 빠르다.

| `Cache-Control` | 뜻 | 쓰는 곳 |
|---|---|---|
| `max-age=31536000, immutable` | 1년 동안 묻지 않고 쓴다 | hash가 붙은 JS, CSS |
| `no-cache` | 저장하되 **쓸 때마다 확인**한다 | `index.html` |
| `no-store` | 저장하지 않는다 | 개인 정보, 결제 화면 |
| `private` | 브라우저만 저장한다 | 로그인한 사용자의 응답 |
| `s-maxage=60` | shared cache에만 적용하는 시간 | CDN에 두는 공개 목록 |

`no-cache`는 이름과 달리 캐시 금지가 아니다.[^rfc9111] 확인은 **ETag**로 한다. 브라우저가 지난번 ETag를 보내고, 그대로면 서버는 본문 없이 304를 준다.

```bash
curl -si -H 'If-None-Match: "v1"' http://127.0.0.1:39471/orders/7
```

```text
HTTP/1.1 304 Not Modified
ETag: "v1"
```

(줄인 예시)

**CDN**은 정적 파일을 사용자와 가까운 곳에 복사해 둔다. 조심할 것은 두 가지다.

- 로그인한 사용자의 응답이 shared cache에 들어가면 **다른 사람에게 보인다**. cookie가 있다고 자동으로 private이 되지 않으므로 `private`을 직접 적는다.[^mdn-cache]
- 배포 뒤에 옛 화면이 보이면 `index.html`이 오래 캐시된 것이다. HTML은 `no-cache`, hash가 붙은 파일은 길게가 기본 조합이다.

## Load Balancer, Reverse Proxy, Web Server와 WAS

넷은 제품 이름이 아니라 **역할**이다. nginx 하나가 앞의 셋을 다 맡기도 한다.

| 역할 | 하는 일 | 예 |
|---|---|---|
| L4 Load Balancer | IP와 port만 보고 TCP·UDP 연결을 나눈다 | AWS NLB[^nlb] |
| L7 Load Balancer | HTTP의 path, host, header를 보고 나눈다 | AWS ALB[^alb], nginx |
| Reverse Proxy | upstream을 대신해 받는다. TLS, 압축, 제한 | nginx, Envoy |
| Web Server | 정적 파일을 준다 | nginx, Apache httpd |
| WAS(Web Application Server) | 코드를 실행한다 | Tomcat, Uvicorn |

WAS는 한국에서 주로 쓰는 말이고 영어 문서에는 application server로 나온다.

나누는 방법은 nginx 기준으로 순서대로 도는 **round-robin**(기본), 연결이 적은 쪽으로 보내는 **least-connected**, 같은 IP를 같은 서버로 보내는 **ip-hash**가 있다.[^nginx-lb] 요청마다 걸리는 시간이 들쭉날쭉하면 least-connected가 맞다.

- **Sticky session**은 같은 사용자를 늘 같은 서버로 보낸다. 서버가 죽으면 로그인이 풀린다. session을 Redis에 두어 서버를 stateless로 만드는 편이 낫다.
- **Health check**가 실패한 서버는 빼고 보낸다. health check가 DB까지 확인하면 DB가 잠깐 느려질 때 모든 서버가 한꺼번에 빠질 수 있다.
- 애플리케이션이 보는 접속 IP는 proxy의 IP다. 진짜 주소는 `X-Forwarded-For`에 있지만 **클라이언트가 꾸며 넣을 수 있다**. 내가 둔 proxy가 붙인 값만 믿는다.

설정은 [nginx](../entities/nginx.md)에서 다룬다.

## Middleware, DB 커넥션, Timeout

Application Server 안에서도 순서가 있다. Spring은 Filter → DispatcherServlet → Interceptor → Controller, FastAPI는 middleware → dependency → 함수다. 로그, 요청 ID, 인증처럼 **모든 요청에 똑같이 하는 일**을 앞에 둔다. 자세한 것은 [Spring Boot](../entities/spring-boot.md)와 [FastAPI](../entities/fastapi.md)에 있다.

요청은 세 종류의 한정된 자원을 차례로 잡는다.

| 자원 | 기본값의 예 | 다 쓰면 |
|---|---|---|
| 요청 스레드 | Tomcat `maxThreads` 200[^tomcat] | 새 요청이 줄 선다 |
| DB 커넥션 | HikariCP 10[^hikari] | 최대 30초 기다리다 오류 |
| DB의 lock | — | 앞 트랜잭션이 끝날 때까지 대기 |

그래서 **트랜잭션 안에서 외부 API를 부르지 않는다**. 상대가 3초 걸리면 커넥션도 3초 묶인다.

**timeout은 바깥이 길고 안쪽이 짧게** 둔다. 안쪽이 더 길면 바깥은 이미 504를 돌려줬는데 서버는 아무도 받지 않을 일을 계속한다.

```text
브라우저 30초 > proxy 20초 > 애플리케이션 10초 > DB query 5초   (예시)
```

nginx의 `proxy_read_timeout`은 응답 전체가 아니라 **읽기와 읽기 사이의 간격**이다.[^nginx-proxy] SSE처럼 조금씩 오는 응답은 60초를 넘어도 끊기지 않는다.

재시도에도 규칙이 있다. nginx는 upstream이 실패하면 다음 서버로 다시 보내지만, 이미 보낸 POST 같은 non-idempotent 요청은 기본으로 다시 보내지 않는다.[^next-upstream] 층마다 3번씩 재시도하면 맨 뒤의 DB는 9번, 27번을 받는다(**retry storm**). 재시도는 한 층에서만 한다.[^sre-cascade]

## Response와 Rendering

HTML이 도착하면 브라우저가 그린다.[^mdn-browser]

1. HTML을 읽어 **DOM**, CSS를 읽어 **CSSOM**을 만든다.
2. 둘을 합쳐 **render tree**를 만든다.
3. **Layout**에서 위치와 크기를 계산하고 **Paint**로 칠한다.
4. JavaScript가 실행되고 화면이 입력에 반응한다.

`<head>`의 CSS는 기본이 **render-blocking**이다. 다 받을 때까지 화면이 비어 있다. `defer`가 없는 `<script>`는 HTML 읽기도 멈춘다.[^critical]

```html
<link rel="stylesheet" href="/app.3f9a1c.css">
<script src="/app.3f9a1c.js" defer></script>
```

| 방식 | 첫 화면 | 맞는 곳 |
|---|---|---|
| CSR(Client-Side Rendering) | JS를 받아 실행한 뒤 | 로그인 뒤의 업무 화면 |
| SSR(Server-Side Rendering) | 서버가 만든 HTML이 바로 | 검색 노출이 중요한 상품 화면 |
| SSG(Static Site Generation) | build 때 만든 파일 | 문서, 블로그 |

체감 속도는 **Core Web Vitals**로 잰다. 가장 큰 요소가 뜨는 **LCP** 2.5초, 입력에 반응하는 **INP** 200ms, 화면이 밀리는 정도 **CLS** 0.1 이하가 목표다. 평균이 아니라 방문의 75번째 백분위로 본다.[^vitals]

SPA에서 API가 빠른데 화면이 느리면 JS 크기와 rendering을 본다. [React](../entities/react.md)의 성능 갈래로 이어진다.

## 장애 구간 좁히기: DevTools, curl, trace

순서는 "**어디까지 갔나** → 어느 구간이 느린가 → 그 구간의 로그"다.

`curl`의 `-w`는 구간별 시각을 보여준다. 값은 모두 시작부터 누적한 초다.[^curl]

```bash
curl -sS -o /dev/null https://example.com/ \
  -w 'dns %{time_namelookup}\ntcp %{time_connect}\ntls %{time_appconnect}\nttfb %{time_starttransfer}\ntotal %{time_total}\n'
```

```text
dns 0.010381
tcp 0.025061
tls 0.107665
ttfb 0.165610
total 0.165793
```

`ttfb - tls`가 서버가 답을 만드는 시간에 RTT 한 번을 더한 값이다. 위에서는 약 58ms다. Chrome DevTools의 Timing 탭도 같은 구간을 `DNS Lookup`, `Initial connection`, `Waiting for server response (TTFB)`로 나눠 보여준다.[^devtools]

| 보이는 것 | 의심할 구간 | 다음에 볼 것 |
|---|---|---|
| 이름을 찾지 못함 | DNS | `dig`, TTL |
| connection refused | port, 프로세스가 죽음 | 서버에서 직접 `curl localhost` |
| connection timeout | 방화벽, security group | 다른 네트워크에서 시도 |
| 인증서 오류 | TLS | 만료일, 이름 |
| 502 | proxy ↔ upstream | proxy의 error log, 애플리케이션 재시작 여부 |
| 504 | 느린 upstream | slow query, 외부 API |
| Console에 CORS 오류 | 진짜 원인은 500일 수 있다 | 서버 로그부터 |
| TTFB는 짧은데 느림 | 본문 크기, rendering | 응답 크기, Performance 탭 |

서버가 여럿이면 로그를 이어야 한다. W3C **Trace Context**는 `traceparent` header로 trace ID를 다음 서버에 넘기는 표준이다.[^trace] OpenTelemetry가 이 header로 요청 하나가 지나간 span을 이어 보여준다.[^otel] 처음에는 proxy가 만든 요청 ID를 모든 로그에 찍는 것부터 해도 된다.

## 더 깊이

- **HSTS**: 다음부터는 처음부터 HTTPS로만 접속하라고 브라우저에 알리는 header. [RFC 6797](https://www.rfc-editor.org/rfc/rfc6797.html)
- **WebSocket**: HTTP로 시작해 양방향 연결로 바꾼다. [RFC 6455](https://www.rfc-editor.org/rfc/rfc6455.html)
- **Problem Details**: 오류 응답을 `application/problem+json`으로 맞추는 형식. [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457.html)
- **stale-while-revalidate**: 옛 응답을 먼저 주고 뒤에서 새로 받는 캐시 지시어. [RFC 5861](https://www.rfc-editor.org/rfc/rfc5861.html)
- **HTTPS DNS record**: DNS 답에 HTTP/3 지원 여부를 함께 싣는다. [RFC 9460](https://www.rfc-editor.org/rfc/rfc9460.html)
- **Encrypted Client Hello(ECH)**: TLS handshake에서 접속하는 host 이름까지 암호화한다. [RFC 9849](https://www.rfc-editor.org/rfc/rfc9849.html)
- **Forwarded header**: `X-Forwarded-*`를 표준으로 만든 것. [RFC 7239](https://www.rfc-editor.org/rfc/rfc7239.html)

# 면접 질문

## 브라우저 주소창에 URL을 입력하면 어떤 일이 일어나나요?

1. 브라우저가 DNS로 도메인의 IP 주소를 찾는다.
2. 그 서버와 TCP 연결을 맺고, HTTPS면 TLS handshake로 암호화 연결을 만든다.
3. HTTP 요청을 보낸다. 요청은 보통 Reverse Proxy에 먼저 닿는다.
4. Reverse Proxy가 정적 파일이면 바로 주고, API 요청이면 upstream인 Application Server로 넘긴다.
5. Application Server는 인증과 인가를 거친 뒤 business logic을 실행하고, 필요하면 캐시나 데이터베이스에서 데이터를 읽는다.
6. 응답이 같은 경로를 거꾸로 돌아오고, 브라우저가 HTML을 해석해 화면을 그린다(rendering).[^mdn-browser]

답할 때는 "네트워크 연결 → Reverse Proxy → 애플리케이션 → 데이터 → rendering"의 다섯 덩어리로 말하면 빠뜨리지 않는다. 단계 그림은 3번부터 5번까지, 나머지는 전체 정리에서 다룬다.

## 401과 403의 차이는 무엇인가요?

401 Unauthorized는 요청에 유효한 인증 정보가 없다는 뜻이다. 누구인지 확인하지 못했으므로 다시 로그인하거나 token을 갱신하면 풀릴 수 있다.

403 Forbidden은 서버가 요청을 이해했지만 수행을 거부한다는 뜻이다. 누구인지는 알지만 권한이 부족하므로 다시 로그인해도 결과가 같다.[^rfc9110]

이름은 Unauthorized지만 401은 인증(Authentication) 문제이고, 인가(Authorization) 문제는 403이라는 점을 함께 말하면 좋다.

## Reverse Proxy를 앞에 두는 이유는 무엇인가요?

- TLS termination, 압축, 요청 크기 제한을 한곳에서 한다.
- 정적 파일을 Application Server를 거치지 않고 바로 준다.
- upstream의 주소와 대수를 숨긴다. 서버를 늘리거나 교체해도 클라이언트는 모른다.
- 여러 서버로 요청을 나누는 load balancing의 출발점이 된다.

단점도 말한다. hop이 하나 늘어서 Reverse Proxy가 죽으면 전체가 죽는다(single point of failure). 502·504 같은 proxy 구간의 오류도 새로 생긴다.

## 캐시를 쓰면 어떤 문제가 생기나요?

가장 큰 문제는 원본과 캐시가 달라지는 것이다. 데이터를 수정했는데 캐시를 지우지 않으면 사용자는 stale data를 본다. 그래서 수정할 때 캐시를 지우거나(cache invalidation), TTL을 짧게 둔다.

그 밖에 메모리를 쓰고, 서버가 여러 대일 때 서버마다 캐시 내용이 달라질 수 있다. 이때는 Redis 같은 공용 캐시를 쓴다.

자주 바뀌는 데이터나 틀리면 안 되는 데이터(잔액, 재고)는 캐시하지 않는 것이 기본이다.

## 커넥션 풀은 크게 잡을수록 좋은가요?

아니다. 데이터베이스가 동시에 처리할 수 있는 양은 CPU 코어와 디스크로 정해져 있다. 커넥션이 그보다 많으면 서로 자원을 다투느라 오히려 느려진다.

HikariCP 문서는 작은 풀을 권하고, 출발점으로 PostgreSQL 쪽에서 나온 공식 `connections = (core 수 × 2) + effective spindle 수`를 소개한다.[^hikari-sizing] 기본값도 10으로 작다.[^hikari]

풀이 부족해 보일 때는 크기를 늘리기 전에 커넥션을 오래 잡는 slow query와 긴 트랜잭션부터 찾는다.

# 최신 동향

- **nginx 기본값 변경 (2026년)**: nginx 1.30부터 upstream과의 커넥션을 재사용하는 `keepalive`가 기본으로 켜지고 `proxy_http_version`의 기본값이 1.1이 됐다.[^nginx-changes] 그 전에는 이 두 가지를 설정 파일에 직접 적어야 했다. 옛 설정 예시를 볼 때 감안한다.
- **TLS 1.3 표준 개정 (2026년 7월)**: RFC 9846이 나와 TLS 1.3의 옛 문서 RFC 8446과 TLS 1.2의 RFC 5246을 함께 대체했다.[^rfc9846] 프로토콜 번호는 그대로 1.3이다.
- **Virtual Thread**: Spring Boot 3.2부터 Java 21에서 `spring.threads.virtual.enabled=true`를 켜면 Tomcat이 요청을 Virtual Thread로 처리한다.[^boot32] JDK 24는 `synchronized` 안에서 Virtual Thread가 묶이던 pinning 문제를 거의 없앴다.[^jep491] 요청 스레드 수 제한이 느슨해지면 다음 병목은 커넥션 풀이 된다. 이 마지막 문장은 출처에 있는 말이 아니라 이 레슨의 추론이다.
- **HTTP/3**: W3Techs 집계로 2026년 12월 24일 기준 웹사이트의 42.2%가 쓴다.[^w3techs-http3] 이 숫자는 사이트 수 기준이고 traffic 비중이 아니다. nginx의 HTTP/3 모듈은 아직 experimental로 표시돼 있다.[^nginx-http3]

# 이어지는 레슨

## 먼저

- 없다. 이 레슨이 출발점이다.

## 다음

이 경로의 hop마다 레슨이 하나씩 이어진다.

- [nginx](../entities/nginx.md): Reverse Proxy가 하는 일과 설정
- [JWT 인증과 토큰 갱신](jwt-auth.md): 인증 Filter가 검사하는 token의 구조와 갱신
- [리버스 프록시](reverse-proxy.md): Reverse Proxy를 개념으로 정리
- [RBAC](rbac.md): Role로 권한을 나누는 방법
- [캐싱](caching.md): 무엇을 언제 캐시하고 언제 지우는가
- [커넥션 풀](connection-pool.md): 풀 크기와 대기

그림에는 없지만 이 경로 위에서 생기는 문제를 다룬 레슨도 있다.

- [중복 저장 막기](duplicate-save.md): 저장 요청 두 개가 동시에 올 때
- [SSO와 SAML](saml-sso.md): 로그인을 다른 서버에 맡길 때
- [의존성 취약점 관리](dependency-security.md): 서버 안에서 도는 외부 라이브러리
- [데이터 이관](data-migration.md): 데이터베이스를 통째로 새것으로 바꿀 때
- [문서가 AI 답변이 되기까지](rag-pipeline.md): 요청을 받은 서버가 LLM에게 물어 답할 때
- [배치 처리](batch-processing.md): 요청 없이 정한 시각에 도는 작업

이 경로에 쓰이는 기술을 하나씩 파고든 레슨이다.

- [Java](../entities/java.md): 요청을 받는 서버가 안에서 도는 방법
- [Spring Boot](../entities/spring-boot.md): Filter부터 Service까지의 처리 순서
- [JPA와 Hibernate](../entities/jpa-hibernate.md): Service가 DB에 보내는 SQL과 N+1
- [Redis](../entities/redis.md): 8단계에 나온 캐시의 속
- [React](../entities/react.md): 응답을 받아 화면을 그리는 쪽
- [Elasticsearch](../entities/elasticsearch.md): 검색 요청이 데이터베이스 대신 가는 곳
- [OpenTelemetry](../entities/opentelemetry.md): 요청 하나의 경로를 trace로 따라가는 방법

[^mdn-browser]: MDN, Populating the page: how browsers work
[^rfc9110]: RFC 9110, HTTP Semantics
[^nginx-proxy]: nginx, ngx_http_proxy_module
[^spring-arch]: Spring Security, Servlet architecture
[^hikari]: HikariCP README
[^hikari-sizing]: HikariCP wiki, About Pool Sizing
[^tomcat]: Apache Tomcat 11 configuration reference
[^nginx-changes]: nginx 1.30 CHANGES
[^nginx-http3]: nginx, ngx_http_v3_module
[^w3techs-http3]: W3Techs, Usage statistics of HTTP/3
[^boot32]: Spring Boot 3.2 Release Notes
[^jep491]: JEP 491
[^url]: MDN: What is a URL?
[^rfc1034]: RFC 1034: Domain Names, Concepts and Facilities
[^rfc9846]: RFC 9846: TLS 1.3 (2026년 7월, RFC 8446을 대체)
[^rfc9112]: RFC 9112: HTTP/1.1
[^rfc9113]: RFC 9113: HTTP/2
[^rfc9114]: RFC 9114: HTTP/3
[^rfc9000]: RFC 9000: QUIC
[^rfc9111]: RFC 9111: HTTP Caching
[^idem]: RFC 9110: Idempotent Methods
[^setcookie]: MDN: Set-Cookie
[^cookies]: MDN: Using HTTP cookies
[^jwt]: RFC 7519: JSON Web Token
[^cors]: MDN: CORS
[^mdn-cache]: MDN: HTTP caching
[^nginx-lb]: nginx: Using nginx as HTTP load balancer
[^nlb]: AWS: What is a Network Load Balancer?
[^alb]: AWS: What is an Application Load Balancer?
[^next-upstream]: nginx: proxy_next_upstream
[^vitals]: web.dev: Web Vitals
[^critical]: web.dev: Understand the critical path
[^curl]: curl: man page, --write-out
[^devtools]: Chrome DevTools: Network features reference
[^trace]: W3C: Trace Context
[^otel]: OpenTelemetry: Context propagation
[^sre-cascade]: Google SRE Book: Addressing Cascading Failures
