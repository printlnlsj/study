---
type: Concept
title: 요청 한 번의 여정
description: 브라우저에서 보낸 요청이 프록시, 인증, 서비스, 캐시를 지나 데이터베이스에 닿고 돌아오는 전체 길.
tags: [web, http, architecture, backend]
status: draft
generated:
  by: claude-code/claude-fable-5-2
  at: "2026-12-10T00:00:00+09:00"
stale_after: "2027-06-10"
x-study-lesson: request-journey.lesson.json
sources:
  - id: mdn-http
    resource: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview
    title: "MDN: Overview of HTTP"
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
  - id: redis-license
    resource: https://redis.io/blog/redis-adopts-dual-source-available-licensing/
    title: "Redis: dual source-available licensing"
  - id: valkey
    resource: https://www.linuxfoundation.org/press/linux-foundation-launches-open-source-valkey-community
    title: "Linux Foundation: Valkey 출범"
  - id: redis-agpl
    resource: https://redis.io/blog/agplv3/
    title: "Redis: AGPLv3 추가"
---

# 한 줄 정의

브라우저의 요청은 리버스 프록시 → 인증·인가 필터 → 컨트롤러·서비스 → 캐시 → 커넥션 풀 → 데이터베이스 순서로 지나가고, 응답은 같은 길을 거꾸로 돌아온다.

# 핵심 용어

- **리버스 프록시(Reverse Proxy)**: 클라이언트를 대신해 뒤쪽 서버에 요청을 넘기는 서버. HTTPS 처리와 정적 파일 제공도 맡는다.
- **인증(Authentication)**: 요청을 보낸 사람이 누구인지 확인한다. 실패하면 401.
- **인가(Authorization)**: 그 사람이 이 일을 해도 되는지 확인한다. 실패하면 403.
- **컨트롤러(Controller)**: URL과 메서드로 실행할 코드를 정하고 입력값을 검증한다.
- **서비스(Service)**: 업무 규칙을 실행하고 트랜잭션 범위를 정한다.
- **캐시(Cache)**: 자주 읽는 데이터를 메모리에 둔다. 원본이 바뀌면 비워야 한다(무효화).
- **커넥션 풀(Connection Pool)**: DB 연결을 미리 만들어 두고 빌려 쓴다.

# 외워둘 숫자

- `401` 인증 실패 · `403` 권한 없음 · `500` 서버 코드 오류 · `502` 프록시가 뒤쪽에서 잘못된 응답을 받음 · `504` 프록시가 뒤쪽 응답을 제때 못 받음[^rfc9110]
- nginx `proxy_read_timeout` 기본값: 60초[^nginx-proxy]
- Tomcat `maxThreads` 기본값: 200 (동시에 처리하는 요청 스레드 수)[^tomcat]
- HikariCP `maximumPoolSize` 기본값: 10[^hikari]
- HTTP 포트 80, HTTPS 포트 443

# 면접 질문

## 브라우저 주소창에 URL을 입력하면 어떤 일이 일어나나요?

1. 브라우저가 DNS로 도메인의 IP 주소를 찾는다.
2. 그 서버와 TCP 연결을 맺고, HTTPS면 TLS로 암호화 연결을 만든다.
3. HTTP 요청을 보낸다. 요청은 보통 리버스 프록시에 먼저 닿는다.
4. 프록시가 정적 파일이면 바로 주고, API 요청이면 애플리케이션 서버로 넘긴다.
5. 애플리케이션 서버는 인증과 인가를 거친 뒤 업무 코드를 실행하고, 필요하면 캐시나 데이터베이스에서 데이터를 읽는다.
6. 응답이 같은 길을 거꾸로 돌아오고, 브라우저가 HTML을 해석해 화면을 그린다.[^mdn-browser]

답할 때는 "네트워크 연결 → 프록시 → 애플리케이션 → 데이터 → 렌더링"의 다섯 덩어리로 말하면 빠뜨리지 않는다. 이 레슨의 그림은 3번부터 5번까지를 다룬다.

## 401과 403의 차이는 무엇인가요?

401 Unauthorized는 요청에 유효한 인증 정보가 없다는 뜻이다. 누구인지 확인하지 못했으므로 다시 로그인하거나 토큰을 갱신하면 풀릴 수 있다.

403 Forbidden은 서버가 요청을 이해했지만 수행을 거부한다는 뜻이다. 누구인지는 알지만 권한이 부족하므로 다시 로그인해도 결과가 같다.[^rfc9110]

이름은 Unauthorized지만 401은 인증(Authentication) 문제이고, 인가(Authorization) 문제는 403이라는 점을 함께 말하면 좋다.

## 리버스 프록시를 앞에 두는 이유는 무엇인가요?

- HTTPS(TLS) 처리, 압축, 요청 크기 제한을 한곳에서 한다.
- 정적 파일을 애플리케이션 서버를 거치지 않고 바로 준다.
- 뒤쪽 서버의 주소와 대수를 숨긴다. 서버를 늘리거나 교체해도 클라이언트는 모른다.
- 여러 서버로 요청을 나누는 로드 밸런싱의 출발점이 된다.

단점도 말한다. 지점이 하나 늘어서 프록시가 죽으면 전체가 죽고, 502·504 같은 프록시 구간의 오류가 새로 생긴다.

## 캐시를 쓰면 어떤 문제가 생기나요?

가장 큰 문제는 원본과 캐시가 달라지는 것이다. 데이터를 수정했는데 캐시를 비우지 않으면 사용자는 옛 값을 본다. 그래서 수정할 때 캐시를 비우거나(무효화), 유효 시간(TTL)을 짧게 둔다.

그 밖에 메모리를 쓰고, 서버가 여러 대일 때 서버마다 캐시 내용이 달라질 수 있다. 이때는 서버 밖의 공용 캐시를 쓴다.

자주 바뀌는 데이터나 틀리면 안 되는 데이터(잔액, 재고)는 캐시하지 않는 것이 기본이다.

## 커넥션 풀은 크게 잡을수록 좋은가요?

아니다. 데이터베이스가 동시에 일할 수 있는 양은 CPU 코어와 디스크로 정해져 있다. 연결이 그보다 많으면 서로 자원을 다투느라 오히려 느려진다.

HikariCP 문서는 작은 풀을 권하고, 출발점으로 PostgreSQL 쪽에서 나온 공식 `연결 수 = (코어 수 × 2) + 유효 디스크 수`를 소개한다.[^hikari-sizing] 기본값도 10으로 작다.[^hikari]

풀이 부족해 보일 때는 크기를 늘리기 전에 연결을 오래 잡는 느린 쿼리와 긴 트랜잭션부터 찾는다.

# 최신 동향

- **nginx 기본값 변경 (2026년)**: nginx 1.30부터 뒤쪽 서버와의 연결 재사용(upstream keepalive)이 기본으로 켜지고 `proxy_http_version`의 기본값이 1.1이 됐다.[^nginx-changes] 그 전에는 이 두 가지를 설정 파일에 직접 적어야 했다. 옛 설정 예시를 볼 때 감안한다.
- **가상 스레드(Virtual Threads)**: Spring Boot 3.2부터 Java 21에서 `spring.threads.virtual.enabled=true`를 켜면 Tomcat이 요청을 가상 스레드로 처리한다.[^boot32] JDK 24는 `synchronized` 안에서 가상 스레드가 묶이던 문제(pinning)를 거의 없앴다.[^jep491] 요청 스레드 수 제한이 느슨해지면 다음 병목은 커넥션 풀이 된다. 이 마지막 문장은 출처에 있는 말이 아니라 이 레슨의 추론이다.
- **Redis 라이선스와 Valkey**: 캐시로 많이 쓰는 Redis가 2024년 3월 오픈소스가 아닌 라이선스로 바뀌었고[^redis-license], 같은 달 Linux Foundation이 Redis 7.2.4를 포크한 Valkey를 시작했다.[^valkey] Redis는 2025년 5월 Redis 8에서 AGPLv3를 선택지로 다시 추가했다.[^redis-agpl] "캐시로 무엇을 쓰나요"라는 질문에 Valkey가 함께 나오는 이유다.
- **HTTP/3**: 브라우저와 프록시 사이 구간에서 TCP 대신 QUIC을 쓰는 HTTP/3가 늘고 있다. W3Techs 집계로 2026년 12월 기준 웹사이트의 41.2%가 쓴다.[^w3techs-http3] 이 숫자는 사이트 수 기준이고 트래픽 비중이 아니다. nginx의 HTTP/3 모듈은 아직 실험 단계로 표시돼 있다.[^nginx-http3]

# 이어지는 레슨

## 먼저

- 없다. 이 레슨이 출발점이다.

## 다음

이 길의 지점마다 레슨이 하나씩 이어진다.

- [JWT 인증과 토큰 갱신](jwt-auth.md): 인증 필터가 검사하는 토큰의 구조와 갱신
- [리버스 프록시](reverse-proxy.md): 프록시가 하는 일과 설정
- [RBAC](rbac.md): 역할로 권한을 나누는 방법
- [캐싱](caching.md): 무엇을 언제 캐시하고 언제 비우는가
- [커넥션 풀](connection-pool.md): 풀 크기와 대기

그림에는 없지만 이 길 위에서 생기는 문제를 다룬 레슨도 있다.

- [중복 저장 막기](duplicate-save.md): 저장 요청 두 개가 동시에 올 때
- [SSO와 SAML](saml-sso.md): 로그인을 다른 서버에 맡길 때
- [의존성 취약점 관리](dependency-security.md): 서버 안에서 도는 남의 코드
- [데이터 이관](data-migration.md): 데이터베이스를 통째로 새것으로 바꿀 때
- [문서가 AI 답변이 되기까지](rag-pipeline.md): 요청을 받은 서버가 LLM에게 물어 답할 때
- [배치 처리](batch-processing.md): 요청 없이 정한 시각에 도는 일

이 길에 쓰이는 기술을 하나씩 파고든 레슨이다.

- [Java](../entities/java.md): 요청을 받는 서버가 안에서 도는 방법
- [Redis](../entities/redis.md): 8단계에 나온 캐시의 속
- [Elasticsearch](../entities/elasticsearch.md): 검색 요청이 데이터베이스 대신 가는 곳

[^mdn-http]: MDN, Overview of HTTP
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
[^redis-license]: Redis blog, 2024-03-20
[^valkey]: Linux Foundation press release, 2024-03-28
[^redis-agpl]: Redis blog, 2025-05-01
