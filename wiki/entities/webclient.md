---
type: Entity
title: WebClient와 WebFlux
description: RestClient와 WebClient 고르기, subscribe와 event loop, timeout·retry·커넥션 풀 사고, SSE 받기, WebFlux 서버와 Virtual Thread 시대의 선택 기준까지 정리한 전체.
tags: [webclient, webflux, reactor, http, spring, java]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: webclient.lesson.json
sources:
  - id: clients
    resource: https://docs.spring.io/spring-framework/reference/integration/rest-clients.html
    title: "Spring Framework: REST Clients"
  - id: httpstate
    resource: https://spring.io/blog/2025/09/30/the-state-of-http-clients-in-spring
    title: "Spring Blog: The state of HTTP clients in Spring"
  - id: boot-http
    resource: https://docs.spring.io/spring-boot/reference/io/rest-client.html
    title: "Spring Boot: Calling REST Services"
  - id: webflux
    resource: https://docs.spring.io/spring-framework/reference/web/webflux/new-framework.html
    title: "Spring Framework: WebFlux Overview"
  - id: builder
    resource: https://docs.spring.io/spring-framework/reference/web/webflux-webclient/client-builder.html
    title: "Spring Framework: WebClient Configuration"
  - id: retrieve
    resource: https://docs.spring.io/spring-framework/reference/web/webflux-webclient/client-retrieve.html
    title: "Spring Framework: WebClient retrieve()"
  - id: wc-test
    resource: https://docs.spring.io/spring-framework/reference/web/webflux-webclient/client-testing.html
    title: "Spring Framework: WebClient Testing"
  - id: mvc-async
    resource: https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-ann-async.html
    title: "Spring Framework: MVC Asynchronous Requests"
  - id: fn
    resource: https://docs.spring.io/spring-framework/reference/web/webflux-functional.html
    title: "Spring Framework: WebFlux Functional Endpoints"
  - id: flux-config
    resource: https://docs.spring.io/spring-framework/reference/web/webflux/config.html
    title: "Spring Framework: WebFlux Config"
  - id: boot-flux
    resource: https://docs.spring.io/spring-boot/reference/web/reactive.html
    title: "Spring Boot: Reactive Web Applications"
  - id: reactor-intro
    resource: https://projectreactor.io/docs/core/release/reference/reactiveProgramming.html
    title: "Reactor: Introduction to Reactive Programming"
  - id: sched
    resource: https://projectreactor.io/docs/core/release/reference/coreFeatures/schedulers.html
    title: "Reactor: Threading and Schedulers"
  - id: bp
    resource: https://projectreactor.io/docs/core/release/reference/subscribe-backpressure.html
    title: "Reactor: On Backpressure"
  - id: faq
    resource: https://projectreactor.io/docs/core/release/reference/faq.html
    title: "Reactor: FAQ"
  - id: retry-src
    resource: https://github.com/reactor/reactor-core/blob/v3.9.1/reactor-core/src/main/java/reactor/util/retry/Retry.java
    title: "Reactor Core 3.9.1: Retry.java"
  - id: ctxprop
    resource: https://projectreactor.io/docs/core/release/reference/advanced-contextPropagation.html
    title: "Reactor: Context-Propagation Support"
  - id: boot-ctx
    resource: https://docs.spring.io/spring-boot/reference/actuator/observability.html
    title: "Spring Boot: Observability"
  - id: rtest
    resource: https://projectreactor.io/docs/core/release/reference/testing.html
    title: "Reactor: Testing"
  - id: rdebug
    resource: https://projectreactor.io/docs/core/release/reference/debugging.html
    title: "Reactor: Debugging"
  - id: netty
    resource: https://projectreactor.io/docs/netty/release/reference/http-client.html
    title: "Reactor Netty: HTTP Client"
  - id: netty-api
    resource: https://projectreactor.io/docs/netty/release/api/reactor/netty/http/client/HttpClient.html
    title: "Reactor Netty API: HttpClient"
  - id: spring-pool
    resource: https://github.com/spring-projects/spring-framework/blob/v7.1.1/spring-web/src/main/java/org/springframework/http/client/ReactorResourceFactory.java
    title: "Spring Framework 7.1.1: ReactorResourceFactory.java"
  - id: loop-src
    resource: https://github.com/reactor/reactor-netty/blob/main/reactor-netty-core/src/main/java/reactor/netty/resources/LoopResources.java
    title: "Reactor Netty: LoopResources.java"
  - id: blockhound
    resource: https://github.com/reactor/BlockHound
    title: "BlockHound"
  - id: sse
    resource: https://html.spec.whatwg.org/multipage/server-sent-events.html
    title: "WHATWG HTML: Server-sent events"
  - id: netty-faq
    resource: https://projectreactor.io/docs/netty/release/reference/faq.html
    title: "Reactor Netty: FAQ"
  - id: rfc9110
    resource: https://www.rfc-editor.org/rfc/rfc9110.html
    title: "RFC 9110: HTTP Semantics"
  - id: jep444
    resource: https://openjdk.org/jeps/444
    title: "JEP 444: Virtual Threads"
  - id: jep491
    resource: https://openjdk.org/jeps/491
    title: "JEP 491: Synchronize Virtual Threads without Pinning"
  - id: boot-app
    resource: https://docs.spring.io/spring-boot/reference/features/spring-application.html
    title: "Spring Boot: SpringApplication"
  - id: resilience
    resource: https://docs.spring.io/spring-framework/reference/core/resilience.html
    title: "Spring Framework: Resilience Features"
  - id: boot40
    resource: https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Release-Notes
    title: "Spring Boot 4.0 Release Notes"
  - id: boot41
    resource: https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.1-Release-Notes
    title: "Spring Boot 4.1 Release Notes"
  - id: boot42
    resource: https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.2-Release-Notes
    title: "Spring Boot 4.2 Release Notes"
  - id: fw71
    resource: https://github.com/spring-projects/spring-framework/wiki/Spring-Framework-7.1-Release-Notes
    title: "Spring Framework 7.1 Release Notes"
  - id: queues
    resource: https://github.com/reactor/reactor-core/blob/v3.9.1/reactor-core/src/main/java/reactor/util/concurrent/Queues.java
    title: "Reactor Core 3.9.1: Queues.java"
---

# 한 줄 정의

WebClient는 응답을 기다리는 동안 스레드를 붙잡지 않는 Spring의 non-blocking HTTP client이고, WebFlux는 같은 방식으로 요청을 받는 웹 프레임워크다.

# 핵심 용어

- **RestClient**: 응답이 올 때까지 기다리는 blocking HTTP client. Spring MVC 앱의 기본 선택.
- **WebClient**: 결과를 `Mono`나 `Flux`로 돌려주는 non-blocking HTTP client.
- **HTTP Service Client**: `@HttpExchange`를 붙인 interface만 적으면 Spring이 구현을 만들어 주는 방식.
- **Reactor**: `Mono`와 `Flux`를 제공하는 라이브러리. WebFlux와 WebClient의 바탕이다.
- **Mono / Flux**: 앞으로 올 값 0~1개 / 0~N개를 다루는 계획. subscribe해야 움직인다.
- **subscribe**: 계획을 실제로 시작시키는 일. WebFlux에서는 Spring이 대신 한다.
- **Event Loop**: 도착한 일을 계속 꺼내 처리하는 소수의 스레드. block하면 안 된다.
- **Scheduler**: 어느 스레드에서 돌릴지 정하는 것. blocking 코드는 `boundedElastic`으로 보낸다.
- **backpressure**: 받는 쪽이 감당할 만큼만 달라고 요청해 보내는 속도를 조절하는 것.
- **SSE(Server-Sent Events)**: 응답 하나를 열어 둔 채 이벤트를 계속 흘려보내는 형식.

# 외워둘 숫자

- 응답 timeout: **기본값 없음**. 연결 timeout: 30초[^netty]
- 커넥션 풀: Spring의 WebClient는 상대마다 최대 500개[^spring-pool], 대기 45초[^netty]
- event loop 스레드: CPU 코어 수, 적어도 4개[^loop-src]
- 메모리에 모으는 응답 크기: 256KB. 넘으면 `DataBufferLimitException`[^builder]
- `boundedElastic`: 스레드 최대 CPU 코어 × 10개, 그 뒤로 작업 100,000개까지 대기[^sched]
- `Retry.backoff`: 간격 2배씩, jitter 50%[^retry-src]
- HTTP client가 TCP 수준에서 끊긴 요청을 스스로 다시 보내는 횟수: 1번[^netty]
- 확인한 버전: Spring Boot 4.2.1, Spring Framework 7.1.1, Reactor Core 3.9.1

# 전체 정리

## 시작하기와 요청 만들기

starter를 고른다. RestClient는 `spring-boot-starter-restclient`, WebClient는 `spring-boot-starter-webclient`다. 서버까지 WebFlux로 만들 때만 `spring-boot-starter-webflux`를 넣는다. `starter-web`과 `starter-webflux`가 함께 있으면 Spring MVC로 뜬다.[^boot-flux]

`WebClient.create()` 대신 **`WebClient.Builder`를 주입**받는다. 그래야 `spring.http.clients.*` 설정과 metrics가 적용된다.[^boot-http] builder는 상태가 있으므로 여러 client를 만들 때는 `clone()`한다.

```java
@Bean WebClient stockClient(WebClient.Builder builder) {
  return builder.baseUrl("https://stock.example.com")
      .defaultHeader("X-Client", "shop").build();
}

Mono<ResponseEntity<Order>> res = webClient.post()
    .uri(u -> u.path("/orders").queryParam("dryRun", true).build())
    .contentType(MediaType.APPLICATION_JSON)
    .bodyValue(new OrderRequest(1, 2))
    .retrieve()
    .toEntity(Order.class);     // status와 header까지 필요할 때
```

- 주소에 값을 이어 붙이지 않는다. `uri("/products/{id}", id)`로 넣어야 encoding이 된다.
- client는 한 번 만들어 계속 쓴다. 요청마다 만들면 설정이 흩어진다.
- 모든 요청에 token을 붙이는 일은 `filter(ExchangeFilterFunction)`에 둔다.
- 객체 변환은 Jackson이 한다. 자세한 것은 [Lombok과 Jackson](lombok-jackson.md)에서 다룬다.

## 오류 처리

`retrieve()`는 4xx와 5xx를 exception으로 바꾼다.[^retrieve] 연결이 안 되거나 timeout이 나면 종류가 다르다. 둘을 나눠 다룬다.

| exception | 뜻 | 할 일 |
|---|---|---|
| `WebClientResponseException` | 상대가 4xx, 5xx로 답했다 | status로 나눈다 |
| `WebClientRequestException` | 연결 실패나 읽기 timeout으로 답을 못 받았다 | 조회면 retry, 저장이면 결과부터 확인 |
| `TimeoutException` | `.timeout()`에 걸렸다 | 결과를 모르는 상태로 다룬다 |

```java
webClient.get().uri("/products/{id}", id).retrieve()
    .onStatus(s -> s.value() == 404,
        r -> Mono.error(new ProductNotFoundException(id)))
    .bodyToMono(Product.class)
    .onErrorReturn(WebClientResponseException.ServiceUnavailable.class, Product.EMPTY);
```

- **`onErrorResume`**은 오류를 다른 `Mono`로, **`onErrorReturn`**은 값으로, **`onErrorMap`**은 다른 exception으로 바꾼다.
- 모든 오류를 빈 값으로 덮지 않는다. 장애가 "상품 없음"으로 보인다. 404만 골라 덮는다.
- 상대의 오류 본문은 `e.getResponseBodyAsString()`에 있다. 로그에는 남기되 사용자에게 그대로 보여주지 않는다.
- status에 따라 본문을 다르게 읽어야 하면 `exchangeToMono`를 쓴다.
- RestClient는 `HttpClientErrorException`, `HttpServerErrorException`, `ResourceAccessException`을 던진다.

## timeout과 retry 설정

공통값은 설정 파일에 두고, 상대마다 다른 값은 client를 나눠 정한다.

```yaml
spring:
  http:
    clients:
      connect-timeout: 1s
      read-timeout: 3s
```

이 두 줄은 Auto-configuration이 만든 RestClient와 WebClient에 함께 걸린다. 2초 걸리는 API를 `read-timeout` 300ms로 부르자 둘 다 약 310ms에 실패했고, `WebClient.create()`로 만든 것은 2초를 다 기다렸다.

- **`read-timeout`**은 읽기 사이의 간격이다.[^netty-api] 200ms마다 오는 SSE는 300ms로 걸어도 끊기지 않았다. 전체 시간은 `.timeout()`으로 따로 묶는다.
- 값은 화면이 기다릴 수 있는 시간에서 거꾸로 정한다. 화면이 3초면 retry를 합쳐 3초 안에 끝나야 한다.
- retry는 여러 층에서 곱해진다. 세 서버가 각각 3번씩 다시 부르면 맨 끝 서버는 원래의 최대 64배를 받는다(처음 1번 + 3번, 세 번 곱함). 한 층에서만 한다.
- Spring Framework 7의 **`@Retryable`**은 `Mono`, `Flux`를 돌려주는 method에도 걸린다.[^resilience] 코드에 섞고 싶지 않을 때 쓴다. RestClient에도 같은 방법을 쓴다.
- 계속 실패하는 상대를 잠시 아예 부르지 않는 **Circuit Breaker**는 Resilience4j 같은 라이브러리를 더해야 한다.

## 커넥션 풀 설정과 진단

기본 500개는 넉넉해 보이지만 상대가 느려지면 금방 찬다. 필요한 수는 `초당 요청 × 응답 시간(초)`이다. 초당 100건에 0.2초면 20개다.

```java
ConnectionProvider pool = ConnectionProvider.builder("stock")
    .maxConnections(50)
    .pendingAcquireTimeout(Duration.ofSeconds(1))
    .maxIdleTime(Duration.ofSeconds(20))
    .build();
HttpClient http = HttpClient.create(pool)
    .option(ChannelOption.CONNECT_TIMEOUT_MILLIS, 1000)
    .responseTimeout(Duration.ofSeconds(2));
WebClient client = WebClient.builder()
    .clientConnector(new ReactorClientHttpConnector(http)).build();
```

| 로그 | 뜻 | 먼저 볼 것 |
|---|---|---|
| `Pool#acquire(Duration) has been pending for more than the configured timeout` | 커넥션이 제때 안 났다 | 상대 응답 시간, `read-timeout` |
| `Pending acquire queue has reached its maximum size` | 대기 줄도 찼다 | 요청 폭증, 느린 상대 |
| `Connection prematurely closed BEFORE response` | 상대가 먼저 끊었다 | 상대와 load balancer의 idle timeout |

세 번째는 쉬고 있던 커넥션을 상대가 닫은 직후에 쓸 때 자주 난다.[^netty-faq] **`maxIdleTime`을 상대의 idle timeout보다 짧게** 두면 줄어든다.[^netty] 중요한 상대는 풀을 따로 두어 한쪽이 느려도 다른 쪽이 살게 한다.

## HTTP Service Client

부르는 API가 여러 개면 주소 문자열이 코드에 흩어진다. interface 하나에 모으고 구현은 Spring에 맡긴다.

```java
public interface ProductApi {
  @GetExchange("/products/{id}")  Product find(@PathVariable long id);
  @PostExchange("/products")      Product create(@RequestBody Product p);
}

@ImportHttpServices(group = "product", types = ProductApi.class)
@SpringBootApplication
public class ShopApplication { }
```

```yaml
spring.http.serviceclient.product:
  base-url: https://product.example.com
  connect-timeout: 1s
  read-timeout: 3s
```

이제 `ProductApi`를 constructor로 주입받아 `api.find(1)`로 부른다. **group**은 같은 상대를 부르는 interface 묶음이고, 주소와 timeout, header를 group마다 정한다.[^boot-http]

- 돌려주는 타입이 `Mono`나 `Flux`면 WebClient 위에서 돌아야 한다. 보통 값이면 RestClient로 충분하다.[^clients]
- interface와 주고받는 record는 `public`으로 둔다. package-private record를 돌려주게 했더니 JDK proxy가 `IllegalAccessError`를 냈다.
- 같은 interface를 서버의 Controller가 구현할 수도 있다. 서버와 client가 한 저장소에 있을 때만 권한다. 떨어져 있으면 함께 배포해야 하는 사이가 된다 (추론).
- 상대가 OpenAPI 문서를 주면 거기서 코드를 만드는 방법도 있다. [OpenAPI와 Swagger](openapi-swagger.md)에서 다룬다.

## Reactor operator 고르기

operator는 `Mono`와 `Flux`를 잇는 method다. 수백 개 가운데 자주 쓰는 것은 열 개 남짓이다.

| 하고 싶은 것 | operator |
|---|---|
| 값을 바꾼다 | `map` |
| 값으로 다른 비동기 호출을 한다 | `flatMap` |
| 순서를 지키며 하나씩 호출한다 | `concatMap` |
| 서로 상관없는 호출을 동시에 | `Mono.zip` |
| 비었을 때 대신할 것 | `switchIfEmpty`, `defaultIfEmpty` |
| 로그만 남긴다 | `doOnNext`, `doOnError` |

300ms짜리 호출 3개를 재 보니 `concatMap`은 925ms, `Mono.zip`은 314ms였다. `flatMap(call, 2)`로 6개를 보내면 932ms다. 두 번째 숫자가 동시에 보낼 개수다. 적지 않으면 256개까지 한꺼번에 나가 상대를 누른다.[^queues]

- **이어지지 않은 `Mono`는 실행되지 않는다.** `doOnNext(x -> client.post()...)`로 쓰면 주문이 0건, `flatMap`으로 바꾸면 1건이다.
- operator는 원본을 바꾸지 않고 새 객체를 돌려준다. `flux.map(...)`의 결과를 버리면 아무 일도 없다.[^faq]
- `Mono.zip`은 하나가 실패하면 모두 실패하고, 하나가 비면 결과도 빈다. 없어도 되는 쪽에 `onErrorReturn`이나 `defaultIfEmpty`를 붙인다.
- `Mono`에는 `null`을 넣을 수 없다. 없음은 `Mono.empty()`다.

## Scheduler와 blocking 코드

Reactor는 스레드를 저절로 나누지 않는다. 따로 정하지 않으면 앞 단계가 돌던 스레드에서 이어진다.[^sched]

| Scheduler | 쓰는 곳 |
|---|---|
| `Schedulers.parallel()` | CPU bound. 코어 수만큼. block 금지 |
| `Schedulers.boundedElastic()` | I/O bound blocking 코드(JDBC, 파일) |
| `Schedulers.single()` | 스레드 하나를 같이 쓴다. block 금지 |

```java
Mono<Order> order = Mono.fromCallable(() -> orderRepository.findOne(id)) // JDBC
    .subscribeOn(Schedulers.boundedElastic());
```

- **`subscribeOn`**은 시작하는 곳을 정한다. 어디에 적어도 맨 위부터 걸린다. **`publishOn`**은 그 아래 단계의 스레드를 바꾼다.
- `Mono.just(jdbc조회())`는 소용없다. 괄호 안이 먼저, 지금 스레드에서 실행된다. `fromCallable`로 감싼다.
- 숨은 blocking을 찾을 때는 테스트에 **BlockHound**를 붙인다. `Thread.sleep`이나 socket 읽기를 만나면 그 위치를 알려 준다. JDK 13부터는 JVM 옵션을 더해야 한다.[^blockhound]
- WebFlux Controller가 blocking method라면 `configureBlockingExecution`으로 Virtual Thread executor에 보낼 수 있다.[^flux-config]

## backpressure와 큰 응답

보내는 쪽이 더 빠르면 받는 쪽 메모리에 쌓인다. Reactor에서는 받는 쪽이 `request(n)`으로 n개만 달라고 한다. 이것이 backpressure다. `subscribe()`와 `block()`은 끝없이 달라고 하므로 사실상 꺼진 것이다.[^bp]

`Flux.range(1, 100).limitRate(10)`에서 25개만 가져오며 요청량을 찍으면 이렇게 나온다. 처음 10개, 그 뒤로 8개씩 미리 채운다.

```text
request = 10
request = 8
request = 8
request = 8
```

- **256KB 제한**: `bodyToMono(String.class)`는 응답을 메모리에 모은다. 300KB를 받자 `Exceeded limit on max bytes to buffer : 262144`로 실패했다. 필요한 만큼만 `spring.http.codecs.max-in-memory-size`로 올린다. 제한을 없애면 큰 응답 하나가 메모리를 다 쓴다.
- 파일은 `bodyToFlux(DataBuffer.class)`를 `DataBufferUtils.write`로 디스크에 흘려 쓴다.
- 빠른 원천을 조절할 수 없으면 `onBackpressureBuffer(n)`, `onBackpressureDrop()`, `onBackpressureLatest()` 가운데 무엇을 잃을지 고른다.

## SSE와 streaming

SSE는 텍스트 형식이다. `event:`, `id:`, `data:` 줄을 적고 빈 줄로 이벤트 하나를 끝낸다.[^sse] 서버에서 브라우저로만 흐른다. 양쪽으로 주고받아야 하면 WebSocket을 쓴다.

```java
// 받기: 다른 서버의 stream
Flux<ServerSentEvent<String>> tokens = webClient.get().uri("/events")
    .accept(MediaType.TEXT_EVENT_STREAM)
    .retrieve()
    .bodyToFlux(new ParameterizedTypeReference<>() {});

// 내보내기: 화면까지 그대로 흘린다. Spring MVC Controller에서도 된다
@GetMapping(value = "/answers", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
Flux<String> answer() { return tokens.mapNotNull(ServerSentEvent::data); }
```

- 중간의 proxy가 모아 두면 한꺼번에 나온다. [Nginx](nginx.md)는 응답 buffering이 기본으로 켜져 있어 그 경로에서 꺼야 한다.
- 시작한 뒤에는 status를 바꿀 수 없다. 도중의 오류는 `event: error` 같은 이벤트로 알린다.
- 브라우저가 떠나면 `Flux`가 cancel된다. 비싼 작업이면 `doOnCancel`로 상대 호출도 멈추는지 본다.
- 오래 조용한 구간이 있으면 주석 줄(`: ping`)을 보내 중간 장비가 끊지 않게 한다.

LLM 답변을 흘려보내는 이유는 [LLM 응답 속도](../concepts/llm-latency.md)에서 다룬다.

## WebFlux 서버

Spring MVC와 annotation은 같다. `@RestController`가 `Mono`나 `Flux`를 돌려주고, Spring이 subscribe한다. 기본 서버는 Tomcat이 아니라 Netty다.

```java
@GetMapping("/products/{id}/page")
Mono<ProductPage> page(@PathVariable long id) {
  return Mono.zip(products.find(id), stocks.find(id).onErrorReturn(Stock.UNKNOWN))
      .map(t -> new ProductPage(t.getT1(), t.getT2()));
}
```

| Spring MVC | WebFlux |
|---|---|
| `Filter` | `WebFilter` |
| `HttpServletRequest` | `ServerWebExchange` |
| `SecurityFilterChain` | `SecurityWebFilterChain` |
| JDBC, JPA | R2DBC |

- 주소를 코드로 정하는 **functional endpoint**(`RouterFunction`)도 있다.[^fn]
- exception은 똑같이 `@ExceptionHandler`와 `@RestControllerAdvice`로 처리한다.
- **요청 경로 전체가 non-blocking이어야** 뜻이 있다. DB가 JDBC면 `boundedElastic` 스레드에서 다시 줄을 선다.
- 이미 잘 도는 Spring MVC 앱을 옮길 필요는 없다. 공식 문서가 먼저 그렇게 말한다.[^webflux]

## Context 전달과 로깅

WebFlux는 요청 하나가 여러 스레드를 옮겨 다닌다. `ThreadLocal`에 둔 값은 따라오지 않는다. 로그의 request ID(MDC)와 로그인 정보가 사라지는 이유다.

예시 앱에서 `ThreadLocal`에 `req-1`을 넣고 WebClient를 부르니 응답을 처리하는 `reactor-http-nio-3`에서는 `null`이었다. 방법은 두 가지다.

```java
// 1. Reactor Context: 값을 계획에 실어 보낸다
Mono.deferContextual(ctx -> call(ctx.get("requestId")))
    .contextWrite(c -> c.put("requestId", "req-1"));
```

```yaml
# 2. ThreadLocal을 자동으로 이어 준다
spring.reactor.context-propagation: auto
```

두 번째는 classpath에 `io.micrometer:context-propagation`이 있어야 하고, 값마다 `ThreadLocalAccessor`를 등록해야 한다.[^ctxprop] 켜고 나니 같은 코드에서 `req-1`이 보였다. 기본값은 `limited`라 저절로 이어지지 않는다.[^boot-ctx]

- `contextWrite`는 **아래에 적은 것이 위에 걸린다.** 맨 끝에 둔다.
- stack trace에는 내 코드가 잘 나오지 않는다. 의심 가는 호출 뒤에 `.checkpoint("재고 조회")`를 달면 오류에 그 이름이 붙는다.[^rdebug]
- 요청이 여러 서버를 지나는 모습은 [OpenTelemetry](opentelemetry.md)로 본다.

## 테스트

client를 mock으로 바꾸면 주소, JSON 변환, timeout이 테스트되지 않는다. 진짜 HTTP를 받는 가짜 서버를 띄운다. 공식 문서는 **MockWebServer**와 WireMock을 권한다.[^wc-test]

```java
// testImplementation 'com.squareup.okhttp3:mockwebserver3:5.5.1'
server.enqueue(new MockResponse.Builder().code(503).build());
server.enqueue(new MockResponse.Builder().code(200).body("ok").build());

Mono<String> call = client.get().uri("/stock").retrieve().bodyToMono(String.class)
    .retryWhen(Retry.backoff(2, Duration.ofMillis(10)));

StepVerifier.create(call).expectNext("ok").verifyComplete();
assertThat(server.getRequestCount()).isEqualTo(2);
```

- **`StepVerifier`**는 `Mono`, `Flux`를 subscribe해 값과 끝을 순서대로 확인한다. 마지막에 `verify...`를 부르지 않으면 아무것도 검사하지 않는다.
- 한 시간짜리 delay는 `StepVerifier.withVirtualTime`으로 바로 넘긴다.[^rtest] `Mono`를 그 supplier 안에서 만들어야 한다.
- 느린 서버는 `headersDelay(2, TimeUnit.SECONDS)`로 흉내 낸다. timeout이 정말 걸리는지 꼭 한 번 테스트한다.
- WebFlux Controller는 `@WebFluxTest`와 `WebTestClient`로 본다. RestClient는 `@RestClientTest`를 쓴다.

기본 도구는 [JUnit과 Mockito](junit-mockito.md)에서 다룬다.

## 선택 기준과 RestTemplate 이전

| 상황 | 선택 |
|---|---|
| Spring MVC, 보통의 API 호출 | RestClient |
| 한 상대에 API가 여러 개 | HTTP Service Client |
| SSE, 큰 stream, 여러 비동기 흐름의 조합 | WebClient |
| 동시에 아주 많이 기다린다 | RestClient + Virtual Thread, 또는 WebClient |
| 모든 경로가 non-blocking, 연결을 오래 유지 | WebFlux 서버 |

`spring.threads.virtual.enabled=true`는 Java 21부터 요청을 Virtual Thread로 처리한다.[^boot-app] Java 21~23에서는 `synchronized` 안에서 기다리면 OS 스레드까지 묶이고, Java 24에서 거의 해결됐다.[^jep491] 스레드가 공짜가 되면 다음 한계는 DB 커넥션 풀과 상대 서버다. 동시 호출 수를 따로 제한한다.

**RestTemplate에서 옮기기**는 두 단계다.[^clients]

1. `RestClient.create(restTemplate)`으로 감싼다. timeout과 interceptor를 그대로 물려받는다. 부르는 코드부터 `get().uri().retrieve().body()`로 바꾼다.
2. 다 바꾸면 `RestClient.Builder`로 직접 만들고 RestTemplate을 지운다.

한 번에 다 바꾸지 않아도 된다. 다만 7.1부터 컴파일 경고가 나오고 다음 major에서 지워질 예정이다.[^fw71]

## 더 깊이

- **SSRF 막기**: 사용자가 준 주소를 서버가 부르면 내부망이 노출된다. Boot 4.1의 `InetAddressFilter`로 부를 수 있는 주소를 제한한다. [공식 문서](https://docs.spring.io/spring-boot/reference/io/rest-client.html)
- **HTTP/2, HTTP/3**: 커넥션 하나로 여러 요청을 보낸다. [Reactor Netty](https://projectreactor.io/docs/netty/release/reference/http-client.html)
- **RSocket**: backpressure가 네트워크까지 이어지는 protocol. [공식 문서](https://docs.spring.io/spring-framework/reference/rsocket.html)
- **R2DBC**: non-blocking DB 접근. [공식 문서](https://docs.spring.io/spring-framework/reference/data-access/r2dbc.html)
- **Sinks, hot과 cold**: 이벤트를 직접 내보내고 여러 구독자가 나눠 받기. [Reactor](https://projectreactor.io/docs/core/release/reference/coreFeatures/sinks.html)
- **operator 고르기 표**: 하고 싶은 일로 찾는다. [Reactor](https://projectreactor.io/docs/core/release/reference/apdx-operatorChoice.html)

# 면접 질문

## RestTemplate, RestClient, WebClient의 차이를 설명해 주세요.

RestTemplate과 RestClient는 blocking이고 WebClient는 non-blocking이다. RestTemplate은 Spring Framework 7.1에서 deprecated가 되었고, RestClient가 같은 바탕 위에 새 API를 얹어 대신한다.[^clients]

Spring MVC에서 보통의 호출은 RestClient를 쓴다. 응답을 흘려받거나 여러 비동기 호출을 조합하면 WebClient를 쓴다. API가 많으면 그 위에 HTTP Service Client를 얹는다고 답한다.

## WebClient로 POST를 보냈는데 상대 서버에 요청이 없습니다. 왜일까요?

subscribe되지 않았을 가능성이 크다. `Mono`는 계획이고 subscribe해야 요청이 나간다.[^reactor-intro] Controller가 그 `Mono`를 `return`했는지, 중간에 `flatMap` 대신 `doOnNext`나 `map` 안에서 만들고 버리지 않았는지 본다.

고칠 때 `subscribe()`를 직접 부르기보다 흐름에 잇는다. 직접 부르면 오류가 호출한 쪽에 전해지지 않고, 요청이 먼저 끝나 버린다.

## event loop에서 block()을 부르면 왜 안 되나요?

event loop 스레드는 코어 수만큼뿐이고 하나가 많은 요청을 맡는다. 거기서 기다리면 그 스레드의 다른 요청이 모두 멈춘다. Reactor는 `block()`을 알아채고 `IllegalStateException`을 던지지만, JDBC나 `Thread.sleep`은 막지 못해 더 위험하다.

피할 수 없으면 `Mono.fromCallable(...).subscribeOn(Schedulers.boundedElastic())`으로 다른 스레드에 보낸다.[^faq] 대부분이 blocking이라면 WebFlux가 아니라 Spring MVC를 고르는 것이 맞다.

## 외부 API가 느려져 우리 서비스까지 멈췄습니다. 어떻게 막나요?

먼저 timeout을 확인한다. Reactor Netty의 응답 timeout은 기본값이 없어서[^netty] 끝없이 기다리다 커넥션과 스레드가 묶인다. connect, read, 전체 timeout을 화면이 기다릴 수 있는 시간에 맞춰 건다.

그다음 상대마다 풀을 나누고, 없어도 되는 값은 기본값으로 답한다. retry는 idempotent한 요청에만 backoff와 횟수 제한을 두고 건다. 계속 실패하면 Circuit Breaker로 잠시 부르지 않는다.

## timeout이 난 결제 요청을 retry해도 되나요?

그냥은 안 된다. timeout은 실패가 아니라 결과를 모르는 상태다. 상대가 이미 처리했을 수 있어 다시 보내면 두 번 결제된다.

상대가 `Idempotency-Key`를 지원하면 같은 key로 retry한다. 아니면 상태를 조회하는 API로 결과를 확인한 뒤 정한다. 자세한 방법은 [중복 저장 막기](../concepts/duplicate-save.md)에 있다.

## Virtual Thread가 나왔는데 WebFlux가 여전히 필요한가요?

많이 기다리는 문제만이라면 Virtual Thread와 blocking 코드로 충분할 때가 많다. 코드와 stack trace가 읽기 쉽고 JDBC도 그대로 쓴다.

streaming, backpressure, 복잡한 비동기 조합이 중심이면 WebFlux가 여전히 맞는다. 이미 WebFlux로 잘 도는 서비스를 되돌릴 이유도 없다. 새로 시작하는 보통의 CRUD 서버라면 Spring MVC를 고른다고 답한다.

# 최신 동향

- **RestTemplate deprecated**: 2025년 9월에 계획을 알렸고[^httpstate] Framework 7.1에서 `@Deprecated`가 붙었다. 삭제는 8.0 예정이고 날짜는 없다.[^fw71] Boot 4.2는 `RestTemplateBuilder`와 `TestRestTemplate`도 deprecated로 바꿨다.[^boot42]
- **HTTP Service Client의 Auto-configuration**: 2025년 11월 Boot 4.0부터 `@ImportHttpServices`와 `spring.http.serviceclient.*`만으로 쓴다. RestClient, WebClient starter도 따로 나뉘었다.[^boot40]
- **SSRF 방어**: Boot 4.1이 `InetAddressFilter`를 넣어 HTTP client가 부를 수 있는 주소를 제한한다.[^boot41]
- **timeout 0의 뜻 통일**: Framework 7.1부터 0은 모든 client에서 "timeout 없음"이다. WebClient는 JVM의 proxy system property도 따른다.[^fw71] 올릴 때 의도치 않은 proxy가 걸리지 않는지 본다.

# 이어지는 레슨

## 먼저

- [Spring Boot](spring-boot.md): Bean, 설정, 요청 처리 순서
- [Java](java.md): 스레드 풀과 Virtual Thread

## 다음

- [중복 저장 막기](../concepts/duplicate-save.md): retry해도 한 번만 저장되게 하기
- [LLM 응답 속도](../concepts/llm-latency.md): 답변을 흘려보내는 이유
- [OpenTelemetry](opentelemetry.md): 여러 서버를 지나는 요청 따라가기

[^clients]: Spring Framework: REST Clients
[^httpstate]: Spring Blog: The state of HTTP clients in Spring
[^boot-http]: Spring Boot: Calling REST Services
[^webflux]: Spring Framework: WebFlux Overview
[^builder]: Spring Framework: WebClient Configuration
[^retrieve]: Spring Framework: WebClient retrieve()
[^wc-test]: Spring Framework: WebClient Testing
[^mvc-async]: Spring Framework: MVC Asynchronous Requests
[^fn]: Spring Framework: WebFlux Functional Endpoints
[^flux-config]: Spring Framework: WebFlux Config
[^boot-flux]: Spring Boot: Reactive Web Applications
[^reactor-intro]: Reactor: Introduction to Reactive Programming
[^sched]: Reactor: Threading and Schedulers
[^bp]: Reactor: On Backpressure
[^faq]: Reactor: FAQ
[^retry-src]: Reactor Core 3.9.1: Retry.java
[^ctxprop]: Reactor: Context-Propagation Support
[^boot-ctx]: Spring Boot: Observability
[^rtest]: Reactor: Testing
[^rdebug]: Reactor: Debugging
[^netty]: Reactor Netty: HTTP Client
[^netty-api]: Reactor Netty API: HttpClient
[^spring-pool]: Spring Framework 7.1.1: ReactorResourceFactory.java
[^loop-src]: Reactor Netty: LoopResources.java
[^blockhound]: BlockHound
[^sse]: WHATWG HTML: Server-sent events
[^netty-faq]: Reactor Netty: FAQ
[^rfc9110]: RFC 9110: HTTP Semantics
[^jep444]: JEP 444: Virtual Threads
[^jep491]: JEP 491: Synchronize Virtual Threads without Pinning
[^boot-app]: Spring Boot: SpringApplication
[^resilience]: Spring Framework: Resilience Features
[^boot40]: Spring Boot 4.0 Release Notes
[^boot41]: Spring Boot 4.1 Release Notes
[^boot42]: Spring Boot 4.2 Release Notes
[^fw71]: Spring Framework 7.1 Release Notes
[^queues]: Reactor Core 3.9.1: Queues.java
