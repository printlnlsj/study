---
type: Entity
title: Spring Boot
description: Auto-configuration과 DI, proxy로 동작하는 @Transactional의 함정, 요청 처리 순서부터 설정, 테스트, 배포, 업그레이드까지 정리한 Spring Boot 전체.
tags: [spring, java, backend, framework]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: spring-boot.lesson.json
sources:
  - id: sysreq
    resource: https://docs.spring.io/spring-boot/system-requirements.html
    title: "Spring Boot: System Requirements"
  - id: support
    resource: https://spring.io/projects/spring-boot
    title: "Spring Boot: 지원 기간과 버전"
  - id: autoconfig
    resource: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
    title: "Spring Boot: Auto-configuration"
  - id: config
    resource: https://docs.spring.io/spring-boot/reference/features/external-config.html
    title: "Spring Boot: Externalized Configuration"
  - id: props
    resource: https://docs.spring.io/spring-boot/appendix/application-properties/index.html
    title: "Spring Boot: Common Application Properties"
  - id: vt
    resource: https://docs.spring.io/spring-boot/reference/features/spring-application.html
    title: "Spring Boot: SpringApplication (Virtual threads)"
  - id: task
    resource: https://docs.spring.io/spring-boot/reference/features/task-execution-and-scheduling.html
    title: "Spring Boot: Task Execution and Scheduling"
  - id: logging
    resource: https://docs.spring.io/spring-boot/reference/features/logging.html
    title: "Spring Boot: Logging"
  - id: sql
    resource: https://docs.spring.io/spring-boot/reference/data/sql.html
    title: "Spring Boot: SQL Databases"
  - id: actuator
    resource: https://docs.spring.io/spring-boot/reference/actuator/endpoints.html
    title: "Spring Boot: Actuator Endpoints"
  - id: testcontainers
    resource: https://docs.spring.io/spring-boot/reference/testing/testcontainers.html
    title: "Spring Boot: Testcontainers"
  - id: shutdown
    resource: https://docs.spring.io/spring-boot/reference/web/graceful-shutdown.html
    title: "Spring Boot: Graceful Shutdown"
  - id: dockerfile
    resource: https://docs.spring.io/spring-boot/reference/packaging/container-images/dockerfiles.html
    title: "Spring Boot: Dockerfiles"
  - id: aotcache
    resource: https://docs.spring.io/spring-boot/reference/packaging/aot-cache.html
    title: "Spring Boot: AOT Cache"
  - id: mvcsrc
    resource: https://github.com/spring-projects/spring-boot/blob/v4.2.1/module/spring-boot-webmvc/src/main/java/org/springframework/boot/webmvc/autoconfigure/WebMvcAutoConfiguration.java
    title: "Spring Boot 4.2.1: WebMvcAutoConfiguration 소스"
  - id: di
    resource: https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-collaborators.html
    title: "Spring Framework: Dependency Injection"
  - id: scopes
    resource: https://docs.spring.io/spring-framework/reference/core/beans/factory-scopes.html
    title: "Spring Framework: Bean Scopes"
  - id: lifecycle
    resource: https://docs.spring.io/spring-framework/reference/core/beans/factory-nature.html
    title: "Spring Framework: Customizing the Nature of a Bean"
  - id: proxying
    resource: https://docs.spring.io/spring-framework/reference/core/aop/proxying.html
    title: "Spring Framework: Proxying Mechanisms"
  - id: resilience
    resource: https://docs.spring.io/spring-framework/reference/core/resilience.html
    title: "Spring Framework: Resilience Features"
  - id: txann
    resource: https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html
    title: "Spring Framework: Using @Transactional"
  - id: rollback
    resource: https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/rolling-back.html
    title: "Spring Framework: Rolling Back a Declarative Transaction"
  - id: txprop
    resource: https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/tx-propagation.html
    title: "Spring Framework: Transaction Propagation"
  - id: txevent
    resource: https://docs.spring.io/spring-framework/reference/data-access/transaction/event.html
    title: "Spring Framework: Transaction-bound Events"
  - id: problem
    resource: https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-ann-rest-exceptions.html
    title: "Spring Framework: Error Responses"
  - id: hikari
    resource: https://github.com/brettwooldridge/HikariCP
    title: "HikariCP: README"
  - id: poolsize
    resource: https://github.com/brettwooldridge/HikariCP/wiki/About-Pool-Sizing
    title: "HikariCP: About Pool Sizing"
  - id: mig30
    resource: https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.0-Migration-Guide
    title: "Spring Boot 3.0 Migration Guide"
  - id: mig40
    resource: https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide
    title: "Spring Boot 4.0 Migration Guide"
  - id: rn40
    resource: https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Release-Notes
    title: "Spring Boot 4.0 Release Notes"
  - id: rn41
    resource: https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.1-Release-Notes
    title: "Spring Boot 4.1 Release Notes"
  - id: rn42
    resource: https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.2-Release-Notes
    title: "Spring Boot 4.2 Release Notes"
  - id: fw71
    resource: https://github.com/spring-projects/spring-framework/wiki/Spring-Framework-7.1-Release-Notes
    title: "Spring Framework 7.1 Release Notes"
---

# 한 줄 정의

Spring Framework 위에 starter와 Auto-configuration, embedded 서버를 얹어, 설정을 거의 쓰지 않고도 `java -jar`로 실행되는 서버를 만드는 Java 프레임워크다.

# 핵심 용어

- **Bean**: Spring이 만들고 관리하는 객체.
- **ApplicationContext**: Bean을 만들어 담고 서로 이어 주는 컨테이너.
- **의존성 주입(Dependency Injection, DI)**: 필요한 객체를 `new` 하지 않고 밖에서 받는 것. constructor injection이 기본이다.
- **Auto-configuration**: classpath와 이미 있는 Bean을 보고 조건이 맞을 때만 Bean을 등록하는 기능.
- **Starter**: 한 기능에 필요한 라이브러리를 맞는 버전으로 묶은 dependency.
- **AOP(Aspect-Oriented Programming)**: 트랜잭션, 로깅처럼 여러 곳에 걸친 코드를 method 호출 앞뒤에 끼워 넣는 방식.
- **Proxy**: 실제 Bean 대신 주입되어 호출을 가로채는 객체. `@Transactional`, `@Async`, `@Cacheable`이 이것으로 동작한다.
- **Self-invocation**: 같은 객체 안에서 자기 method를 부르는 것. proxy를 지나지 않아 annotation이 걸리지 않는다.
- **Propagation**: 이미 트랜잭션이 있을 때 합류할지 새로 열지 정하는 규칙.
- **Actuator**: health, metrics 같은 운영용 endpoint를 여는 모듈.

# 외워둘 숫자

- 지원 Java: 17 이상, 27까지. Tomcat 11, Servlet 6.1[^sysreq]
- Tomcat worker 스레드 `server.tomcat.threads.max`: 200[^props]
- HikariCP `maximumPoolSize`: 10, `connectionTimeout`: 30초, `maxLifetime`: 30분[^hikari]
- `@Async` 기본 풀: core 8개, queue 길이 제한 없음. `@Scheduled` 스레드: 1개[^task]
- Graceful Shutdown: 기본으로 켜짐, 최대 30초 기다림[^props]
- 업로드 한도: 파일 1MB, 요청 10MB[^props]
- `@Transactional` 기본값: `REQUIRED`, `RuntimeException`과 `Error`에서만 rollback[^txann]
- Actuator가 HTTP로 여는 기본 endpoint: `health` 하나[^actuator]
- OSS 지원 종료: 3.5는 2026-06-30에 끝났다. 4.0은 2026-12-31, 4.1은 2027-07-31, 4.2는 2027-12-31[^support]

# 전체 정리

## 프로젝트 만들기와 구조

[start.spring.io](https://start.spring.io)에서 빌드 도구, 버전, dependency를 고르면 바로 도는 프로젝트를 준다. 명령줄로도 받는다.

```bash
curl https://start.spring.io/starter.zip -d type=gradle-project \
  -d javaVersion=21 -d dependencies=web,validation,data-jpa,h2,actuator -o shop.zip
unzip shop.zip -d shop && cd shop
./gradlew bootRun
```

4.x에서 받은 `build.gradle`에는 `spring-boot-starter-webmvc`처럼 기술마다 starter가 있고, `spring-boot-starter-webmvc-test`처럼 테스트 starter가 짝으로 붙는다. 3.x의 `spring-boot-starter-web`은 아직 되지만 deprecated다.[^mig40]

- **package 위치가 중요하다.** `@SpringBootApplication`이 붙은 클래스의 package부터 아래로만 component scan을 한다. 다른 package에 둔 `@Service`는 Bean이 되지 않는다.
- **버전을 직접 적지 않는다.** starter가 서로 맞는 버전을 정한다. 보안 때문에 하나만 올릴 때는 `ext['jackson-bom.version']`처럼 관리되는 property를 바꾼다.
- 계층은 Controller(HTTP), Service(비즈니스 로직과 트랜잭션), Repository(DB)로 나누는 것이 보통이다. 규모가 커지면 `order`, `member`처럼 기능별 package로 먼저 나눈다.

빌드 도구 쪽은 [Gradle](gradle.md) 레슨에서 다룬다.

## 설정: application.yml, Profile, 환경 변수

같은 jar를 개발과 운영에서 그대로 쓰려면 달라지는 값을 코드 밖에 둔다. 뒤에 있는 것이 앞의 것을 덮는다.[^config]

| 순서 | 어디 | 쓰임 |
|---|---|---|
| 1 | jar 안의 `application.yml` | 기본값 |
| 2 | jar 안의 `application-{profile}.yml` | 환경별 기본값 |
| 3 | jar 밖의 `application.yml`, 그 profile 파일 | 서버에 둔 설정 |
| 4 | OS 환경 변수 | 컨테이너, secret |
| 5 | Java system property(`-D`) | 한 번만 바꿀 때 |
| 6 | command line(`--server.port=9000`) | 한 번만 바꿀 때 |

환경 변수 이름은 점을 `_`로, `-`는 없애고, 대문자로 바꾼다. `shop.free-shipping-from`은 `SHOP_FREESHIPPINGFROM`이다. 하이픈을 `_`로 바꾸는 실수가 잦다.

값은 `@Value`로 흩어 쓰지 말고 **`@ConfigurationProperties`**로 묶는다. 타입이 생기고 시작할 때 검사할 수 있다. `@ConfigurationPropertiesScan`을 켜면 Bean으로 등록된다.

```java
@Validated
@ConfigurationProperties("shop")
public record ShopProperties(
    @Min(0) int freeShippingFrom,
    @NotNull @DefaultValue("3s") Duration payTimeout) {}
```

`SHOP_FREESHIPPINGFROM=-1`로 켜면 요청을 받기 전에 멈춘다.

```text
Binding to target com.example.shop.ShopProperties failed:

    Property: shop.freeShippingFrom
    Value: "-1"
    Origin: System Environment Property "SHOP_FREESHIPPINGFROM"
    Reason: must be greater than or equal to 0
```

**Profile**은 `spring.profiles.active=prod`처럼 고르는 설정 묶음이다. 비밀번호는 yml에 적지 않고 환경 변수나 secret 파일로 넣는다.

## Bean의 생성, scope, lifecycle

Bean은 두 가지로 등록한다. 내가 쓴 클래스는 `@Component` 계열을 붙이고, 고칠 수 없는 라이브러리 클래스는 `@Configuration` 안의 `@Bean` method로 돌려준다.

같은 타입의 Bean이 둘이면 주입할 때 실패한다. 기본으로 쓸 것에 `@Primary`를 붙이거나, 받는 쪽에서 `@Qualifier("이름")`로 고른다.

| Scope | 객체 수 | 쓰는 곳 |
|---|---|---|
| `singleton` (기본) | ApplicationContext마다 1개 | Service, Repository 대부분 |
| `prototype` | 달라고 할 때마다 새로 | 상태를 가진 짧은 작업 |
| `request` / `session` | HTTP 요청 / session마다 1개 | 요청 정보, 장바구니 |
| `application` / `websocket` | ServletContext / WebSocket마다 1개 | 드물다 |

singleton이 `prototype` Bean을 주입받으면 처음 받은 하나를 계속 쓴다. 매번 새것이 필요하면 `ObjectProvider<T>`를 받아 `getObject()`를 부른다.[^scopes]

lifecycle은 constructor → 주입 → `@PostConstruct` → 사용 → `@PreDestroy` 순서다.[^lifecycle] `@PostConstruct`에서는 짧은 초기화만 한다. DB를 읽는 준비 작업은 모든 Bean이 준비된 뒤 도는 `ApplicationRunner`가 맞다.

**Circular dependency**(A가 B를, B가 A를 받음)는 기본으로 금지되어 시작이 실패한다.[^props] `spring.main.allow-circular-references`로 덮지 말고, 둘이 함께 쓰는 부분을 세 번째 Bean으로 뺀다.

## Web MVC: Controller, 검증, exception 처리

요청과 응답은 entity가 아니라 전용 record로 받는다. entity를 그대로 내보내면 컬럼을 고칠 때 API가 같이 깨진다.

```java
record NewOrder(@NotBlank String product, @Min(1) @Max(99) int qty) {}

@PostMapping("/orders")
ResponseEntity<Void> create(@Valid @RequestBody NewOrder o) {
  Long id = service.ok(o.product(), o.qty());
  return ResponseEntity.created(URI.create("/orders/" + id)).build();
}
```

exception은 `@RestControllerAdvice` 한 곳에서 response로 바꾼다. 형식은 RFC 9457의 **ProblemDetail**을 쓰면 팀마다 새로 정할 필요가 없다.[^problem]

```java
@Order(-1)
@RestControllerAdvice
class Errors {
  @ExceptionHandler(OrderNotFound.class)
  ProblemDetail notFound(OrderNotFound e) {
    return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, e.getMessage());
  }
  @ExceptionHandler(MethodArgumentNotValidException.class)
  ProblemDetail invalid(MethodArgumentNotValidException e) {
    ProblemDetail p = e.getBody();
    p.setProperty("errors", e.getFieldErrors().stream()
        .map(f -> Map.of("field", f.getField(), "message", f.getDefaultMessage())).toList());
    return p;
  }
}
```

```text
{"detail":"Invalid request content.","status":400,"title":"Bad Request",
 "errors":[{"field":"qty","message":"must be greater than or equal to 1"},
           {"field":"product","message":"must not be blank"}]}
```

`@Order(-1)`이 있는 이유가 있다. `spring.mvc.problemdetails.enabled=true`를 켜면 Spring Boot가 기본 처리기를 `@Order(0)`으로 등록한다.[^mvcsrc] 순서를 안 적은 내 advice는 그 뒤라서 `MethodArgumentNotValidException`이 오지 않고 `errors`가 빠진다.

- `@Valid`를 빼먹으면 검증 annotation은 아무 일도 하지 않는다.
- 문서화는 [OpenAPI와 Swagger](openapi-swagger.md), JSON 변환은 [Lombok과 Jackson](lombok-jackson.md), 화면은 [Thymeleaf](thymeleaf.md)로 이어진다.

## Filter, Interceptor, AOP 고르기

셋 다 "앞뒤에 끼어들기"지만 볼 수 있는 것이 다르다. 예시 앱에서 `POST /orders`가 찍은 로그다.

```text
filter in
interceptor preHandle
controller
aop before
service end
aop after
interceptor postHandle
interceptor afterCompletion
filter out 201
```

| | Filter | Interceptor | AOP |
|---|---|---|---|
| 자리 | Servlet 컨테이너 | DispatcherServlet 안 | Bean의 method 호출 |
| 볼 수 있는 것 | request, response 전체 | 어떤 Controller method인지까지 | method의 파라미터와 반환값 |
| exception을 `@RestControllerAdvice`가 받나 | 못 받는다 | 받는다 | Controller를 거쳐 나가면 받는다 |
| 맞는 일 | 인증, CORS, 요청 ID, 압축 | Controller별 권한 확인, 화면 공통 값 | 트랜잭션, 실행 시간 측정 |

Controller가 exception을 던지면 `postHandle`은 불리지 않는다. 꼭 해야 하는 정리는 `afterCompletion`이나 Filter의 `finally`에 둔다.

직접 `@Aspect`를 쓰려면 `spring-boot-starter-aspectj`가 필요하다. 3.x까지의 이름은 `spring-boot-starter-aop`였다.[^mig40] 인증 Filter를 직접 만들기 전에 [Spring Security](spring-security.md)를 먼저 본다.

## 트랜잭션: propagation과 rollback

proxy, self-invocation, checked exception은 단계에서 다뤘다. 남은 것은 트랜잭션이 겹칠 때다.

| Propagation | 이미 트랜잭션이 있으면 | 쓰는 곳 |
|---|---|---|
| `REQUIRED` (기본) | 합류한다 | 대부분 |
| `REQUIRES_NEW` | 새 커넥션으로 따로 연다 | 실패해도 남겨야 하는 이력 |
| `NESTED` | savepoint를 만든다 | 일부만 rollback |

`REQUIRED`로 합류한 안쪽에서 exception이 나면 전체가 **rollback-only**로 표시된다. 바깥에서 `catch`해도 commit할 수 없다.[^txprop]

```text
UnexpectedRollbackException: Transaction silently rolled back
because it has been marked as rollback-only
```

`REQUIRES_NEW`는 바깥 커넥션을 쥔 채 하나를 더 빌린다. 동시 요청이 풀 크기만큼 오면 모두가 두 번째 커넥션을 기다리는 데드락(Deadlock)이 된다. 공식 문서는 풀이 동시 스레드 수보다 최소 1개는 커야 한다고 적는다.[^txprop]

- 조회에는 `@Transactional(readOnly = true)`를 붙인다.
- 주문이 commit된 **뒤에** 메일을 보내려면 `@TransactionalEventListener`를 쓴다. rollback되면 불리지 않는다. 다만 프로세스가 그 사이에 죽으면 메일도 사라진다.[^txevent]
- 같은 요청이 두 번 오는 문제는 트랜잭션만으로 못 막는다. [중복 저장 막기](../concepts/duplicate-save.md)를 본다.

## 데이터 접근과 커넥션 풀

| 방법 | 맞는 곳 | 레슨 |
|---|---|---|
| Spring Data JPA | 객체 중심의 저장과 수정 | [JPA와 Hibernate](jpa-hibernate.md) |
| MyBatis | SQL을 직접 다듬는 복잡한 조회 | [MyBatis](mybatis.md) |
| `JdbcClient` | 작은 앱, 가벼운 SQL | 공식 문서 |

셋 다 아래에서는 같은 `DataSource`, 곧 HikariCP의 커넥션을 쓴다.[^sql] 풀이 바닥나면 `connectionTimeout`만큼 기다린 뒤 이렇게 실패한다. 풀 2개, 1초로 줄여서 낸 로그다.

```text
SQLTransientConnectionException: HikariPool-1 - Connection is not available,
request timed out after 1004ms (total=2, active=2, idle=0, waiting=0)
```

`active`가 `total`과 같으면 누군가 오래 쥐고 있는 것이다.

```yaml
spring:
  datasource:
    hikari:
      maximum-pool-size: 10
      connection-timeout: 3000        # 30초를 기다리게 하지 않는다
      leak-detection-threshold: 10000 # 10초 넘게 쥔 곳을 로그로 남긴다
  jpa:
    open-in-view: false
    hibernate:
      ddl-auto: validate
```

- `spring.jpa.open-in-view`는 기본이 `true`라서 응답을 만들 때까지 영속성 컨텍스트가 열려 있다. 켜 두면 시작할 때 WARN이 나온다.
- 운영에서 `ddl-auto`로 table을 고치지 않는다. schema 변경은 [Flyway](flyway.md)에 맡긴다.
- 풀 크기의 출발점으로 HikariCP 문서는 `core 수 × 2 + 디스크 수`(DB 서버 기준)를 소개한다.[^poolsize] `서버 대수 × 풀 크기`가 DB의 커넥션 한도를 넘지 않는지도 본다.

## 비동기, 이벤트, 스케줄

| 도구 | 하는 일 | 조심할 것 |
|---|---|---|
| `@Async` | 다른 스레드에서 실행 | proxy라 self-invocation이면 그냥 동기로 돈다 |
| `ApplicationEventPublisher` | Bean끼리 느슨하게 알림 | 기본은 **같은 스레드에서 동기** 실행 |
| `@Scheduled` | 정해진 시각이나 간격에 실행 | 서버가 3대면 3번 돈다 |
| `@Retryable` | 실패하면 다시 시도 | 멱등성(Idempotency)이 없으면 두 번 처리된다 |

`@Async`에는 `@EnableAsync`, `@Scheduled`에는 `@EnableScheduling`이 필요하다. 기본 실행기는 core 8개에 queue 길이 제한이 없다. 일이 밀려도 거절하지 않고 메모리에 쌓이므로 한도를 정한다.[^task]

```yaml
spring:
  task:
    execution:
      pool: { core-size: 8, max-size: 16, queue-capacity: 100 }
    scheduling:
      pool: { size: 2 }   # 기본 1개. 긴 작업 하나가 나머지를 늦춘다
```

7.0부터 Spring Framework에 `@Retryable`과 `@ConcurrencyLimit`이 들어왔다. `@EnableResilientMethods`로 켠다. 기본은 1초 간격으로 최대 3번 더 시도한다.[^resilience]

```java
@Retryable(includes = TransientDataAccessException.class, maxRetries = 2, delay = 100)
public void updateStock(Long id) { ... }
```

여러 서버에서 한 번만 돌아야 하는 스케줄은 DB나 Redis의 lock을 쓰거나 밖의 스케줄러에 맡긴다. 많은 양을 나눠 처리하는 일은 [Spring Batch](spring-batch.md)로 간다.

## 로깅과 Actuator

**로깅**의 기본은 Logback이고 console에만, INFO 이상만 찍는다. 파일은 `logging.file.name`을 줄 때만 생기고 10MB마다 rotate한다.[^logging]

```java
private static final Logger log = LoggerFactory.getLogger(OrderService.class);

log.info("주문 저장 orderId={} qty={}", id, qty);   // 문자열을 + 로 잇지 않는다
log.error("결제 실패 orderId={}", id, e);            // exception은 마지막 인자로
```

```yaml
logging:
  level:
    com.example.shop: DEBUG
    org.hibernate.SQL: DEBUG     # 실행되는 SQL
  structured:
    format:
      console: ecs               # JSON 한 줄. gelf, logstash도 된다
```

- 컨테이너에서는 파일 대신 console로 내보내고 수집기가 가져가게 한다.
- 요청 ID를 Filter에서 **MDC**에 넣으면 그 스레드의 모든 로그에 붙는다. 스레드가 바뀌는 `@Async`에는 저절로 넘어가지 않으므로 `TaskDecorator`로 넘긴다.
- 비밀번호와 token은 찍지 않는다. 요청 body를 통째로 찍는 Filter를 조심한다.

**Actuator**는 운영용 endpoint를 여는 모듈이다. `spring-boot-starter-actuator`를 넣으면 `/actuator/health`가 생긴다. 나머지는 직접 열어야 한다.

```yaml
management:
  server:
    port: 9001                  # 밖에서 닿지 않는 포트로 나눈다
  endpoints:
    web:
      exposure:
        include: "health,metrics,prometheus"
```

| Endpoint | 보여 주는 것 | 주의 |
|---|---|---|
| `health` | 살아 있는지, DB 연결 상태 | 자세한 내용은 기본으로 숨긴다 |
| `metrics`, `prometheus` | 요청 수, 응답 시간, 커넥션 풀 | `prometheus`는 registry dependency가 필요하다 |
| `loggers` | 로그 level을 켠 채로 바꾸기 | 쓰기가 가능하다 |
| `env`, `configprops`, `heapdump` | 설정과 메모리 전체 | 공개하지 않는다 |

Kubernetes용으로 `/actuator/health/liveness`와 `/readiness`가 기본으로 열린다. **liveness에 DB 확인을 넣지 않는다.** DB가 잠깐 끊기면 모든 서버가 재시작된다.[^actuator]

커넥션 풀은 `hikaricp.connections.active`와 `pending`을 본다. trace까지 잇는 것은 [OpenTelemetry](opentelemetry.md) 레슨에서 다룬다.

## 테스트: slice와 전체

테스트하려는 만큼만 ApplicationContext를 띄운다. 작을수록 빠르고, 실패했을 때 원인이 좁다.

| 방법 | 띄우는 것 | 확인하는 것 |
|---|---|---|
| 순수 JUnit | 없음 | 비즈니스 로직, 계산 |
| `@WebMvcTest` | Controller, Filter, JSON, 검증 | 상태 코드, 응답 모양 |
| `@DataJpaTest` | JPA, Repository | 쿼리, mapping. 끝나면 rollback |
| `@SpringBootTest` | 전부 | 이어 붙인 동작, 트랜잭션 |

```java
@WebMvcTest
class OrderControllerTest {
  @Autowired MockMvcTester mvc;
  @MockitoBean OrderService service;

  @Test void 수량이_0이면_400() {
    assertThat(mvc.post().uri("/orders").contentType(MediaType.APPLICATION_JSON)
        .content("{\"product\":\"keyboard\",\"qty\":0}")).hasStatus(400);
  }
}
```

- 4.0에서 `@MockBean`이 사라졌다. `@MockitoBean`을 쓴다.[^mig40]
- 테스트 method에 `@Transactional`을 붙이면 전체가 한 트랜잭션이 된다. self-invocation이나 `AFTER_COMMIT` 문제가 가려진다. rollback은 **테스트 쪽 트랜잭션 없이** row 수를 세어 확인한다.
- H2에서 되는 SQL이 운영 DB에서 안 될 수 있다. Testcontainers와 `@ServiceConnection`으로 같은 DB를 띄운다.[^testcontainers]

자세한 것은 [JUnit과 Mockito](junit-mockito.md)에 있다.

## 패키징, 컨테이너 이미지, Graceful Shutdown

`./gradlew bootJar`가 만드는 executable jar는 `java -jar`로 돈다. 컨테이너에서는 jar를 layer로 풀어 넣는다. 라이브러리는 거의 안 바뀌므로 코드만 고쳤을 때 작은 layer 하나만 다시 받는다.[^dockerfile]

```dockerfile
FROM eclipse-temurin:21-jdk AS builder
WORKDIR /builder
COPY build/libs/shop-0.0.1-SNAPSHOT.jar application.jar
RUN java -Djarmode=tools -jar application.jar extract --layers --destination extracted

FROM eclipse-temurin:21-jre
WORKDIR /application
COPY --from=builder /builder/extracted/dependencies/ ./
COPY --from=builder /builder/extracted/spring-boot-loader/ ./
COPY --from=builder /builder/extracted/snapshot-dependencies/ ./
COPY --from=builder /builder/extracted/application/ ./
ENTRYPOINT ["java", "-jar", "application.jar"]
```

Dockerfile 없이 `./gradlew bootBuildImage`로 만드는 길도 있다.

**Graceful Shutdown**은 종료 신호를 받으면 새 요청을 막고 하던 요청을 끝내는 동작이다. 3.4부터 기본으로 켜져 있고 30초까지 기다린다.[^shutdown]

- `ENTRYPOINT`는 위처럼 배열로 쓴다. `sh -c`로 감싸면 `SIGTERM`이 java에 닿지 않을 수 있다.
- 컨테이너의 종료 대기 시간을 `spring.lifecycle.timeout-per-shutdown-phase`보다 길게 둔다. 짧으면 요청이 끝나기 전에 강제로 꺼진다.

이미지와 신호는 [Docker](docker.md) 레슨에서 자세히 본다.

## 성능: Virtual Thread와 시작 시간

요청이 느린 것과 시작이 느린 것은 다른 문제다. 요청이 느릴 때는 SQL 수와 실행 시간, 커넥션 `pending`, 외부 API, GC 순서로 본다. 반복 조회는 [Spring Cache](spring-cache.md)로 줄인다.

**Virtual Thread**는 I/O bound 요청이 많아 스레드 200개가 다 기다리는 중일 때 켠다. Java 21부터 되고, 공식 문서는 24 이상을 강하게 권한다.[^vt] 원리는 [Java](java.md) 레슨에 있다.

```yaml
spring:
  threads:
    virtual:
      enabled: true
  main:
    keep-alive: true   # virtual thread는 daemon thread라 JVM이 먼저 끝날 수 있다
```

켜면 `server.tomcat.threads.max`와 `spring.task.execution.pool.*`이 무시된다. 200이라는 숫자가 막아 주던 부하가 커넥션 풀과 상대 서버로 그대로 간다. 동시 호출 수는 `@ConcurrencyLimit(10)` 같은 것으로 따로 막는다. CPU bound 작업은 빨라지지 않는다.

시작 시간을 줄이는 방법은 네 가지다.

| 방법 | 얻는 것 | 치르는 것 |
|---|---|---|
| jar extract | 시작이 조금 빨라진다 | 배포 단계가 하나 는다 |
| CDS(Java 24 이하), AOT cache(25 이상) | 시작 시간과 메모리 | training run이 필요하고 Java 버전이 바뀌면 다시 만든다 |
| Spring AOT | Bean 정의를 build 때 계산 | profile과 조건부 Bean이 build 때 굳는다 |
| GraalVM native image | 훨씬 빠른 시작, 작은 메모리 | build가 길고 reflection 설정이 필요하다 |

예시 앱을 Java 21 컨테이너에서 세 번씩 켠 결과다. executable jar는 2.3~2.9초, CDS를 켜면 1.0~1.5초였다.

```bash
java -Djarmode=tools -jar shop.jar extract --destination app && cd app
java -XX:ArchiveClassesAtExit=app.jsa -Dspring.context.exit=onRefresh -jar shop.jar
java -XX:SharedArchiveFile=app.jsa -jar shop.jar
```

25 이상이면 `-XX:AOTCacheOutput=app.aot`로 만들고 `-XX:AOTCache=app.aot`로 켠다.[^aotcache]

## 버전과 업그레이드

지원이 끝난 버전은 보안 수정이 나오지 않는다. minor는 6개월마다 나온다. 한 번에 뛰지 말고 `2.7 → 3.5 → 4.x`처럼 각 줄의 마지막 버전을 거친다. deprecated 경고를 거기서 없애면 다음이 쉽다.

| 넘어갈 때 | 꼭 바뀌는 것 |
|---|---|
| 2.x → 3.x | Java 17 이상, `javax.*` → `jakarta.*`(servlet, persistence, validation), URL 끝 `/`를 다르게 취급[^mig30] |
| 3.x → 4.x | Spring Framework 7, Servlet 6.1, starter 이름과 package, Jackson 3(`tools.jackson`), `@MockBean` 제거, Undertow 제거[^mig40] |
| 4.1 → 4.2 | `RestTemplate` deprecated, `server.forward-headers-strategy` 이름 변경[^rn42] |

`javax.sql`과 `javax.crypto`는 JDK의 것이라 바꾸지 않는다. 전체 치환을 하면 여기서 깨진다.

- 3.x → 4.x가 한꺼번에 버거우면 `spring-boot-starter-classic`을 넣어 예전처럼 모든 모듈을 가져온 뒤, 하나씩 새 starter로 바꾼다.
- `spring-boot-properties-migrator`를 잠깐 넣으면 이름이 바뀐 property를 시작할 때 알려 준다. 끝나면 뺀다.
- 라이브러리 취약점 대응은 [의존성 보안](../concepts/dependency-security.md)에 있다.

## 더 깊이

- **Auto-configuration 직접 만들기**: 사내 공통 기능을 starter로 나눈다. [공식 문서](https://docs.spring.io/spring-boot/reference/features/developing-auto-configuration.html)
- **메시징**: Kafka, RabbitMQ, JMS 연결. [공식 문서](https://docs.spring.io/spring-boot/reference/messaging/index.html)
- **Development-time Services**: 개발할 때 Docker Compose나 Testcontainers로 DB를 같이 띄운다. [공식 문서](https://docs.spring.io/spring-boot/reference/features/dev-services.html)
- **Native Image**: GraalVM으로 실행 파일을 만든다. [공식 문서](https://docs.spring.io/spring-boot/reference/packaging/native-image/index.html)
- **Spring Modulith**: 한 앱 안에서 모듈 경계를 지키게 돕는다. [공식 문서](https://docs.spring.io/spring-modulith/reference/)
- **전체 property 목록**: 기본값이 전부 적혀 있다. [공식 문서](https://docs.spring.io/spring-boot/appendix/application-properties/index.html)

# 면접 질문

## Spring과 Spring Boot의 차이는 무엇인가요?

Spring Framework는 DI, 트랜잭션, 웹 MVC 같은 기능을 준다. Spring Boot는 그것을 쓰기 위한 설정을 대신한다. starter로 버전을 맞추고, Auto-configuration으로 Bean을 만들고, Tomcat을 넣은 jar 하나로 실행하게 한다.

Auto-configuration은 마법이 아니라 조건문이다. classpath에 클래스가 있고, 내가 등록한 같은 타입의 Bean이 없을 때 기본 Bean을 만든다. 무엇이 켜졌는지는 `--debug`의 conditions report로 확인한다.[^autoconfig]

## @Transactional이 안 걸리는 경우를 말해 보세요.

`@Transactional`은 proxy가 처리하므로 proxy를 지나지 않으면 걸리지 않는다. 대표가 self-invocation이다. 같은 클래스의 method를 부르면 실제 객체 안에서 바로 불린다. `private`, `final` method도 proxy가 override할 수 없다.[^proxying] 다른 Bean으로 옮기거나 `TransactionTemplate`을 쓴다.

걸렸는데 rollback이 안 되는 경우도 있다. checked exception은 기본이 commit이고, exception을 안에서 삼키면 proxy는 성공으로 안다.[^rollback]

## constructor injection을 권하는 이유는 무엇인가요?

필요한 것이 빠지면 객체를 만들 수 없으니 시작할 때 바로 드러난다. 필드를 `final`로 둘 수 있고, 테스트에서 Spring 없이 `new`로 만들 수 있다. 공식 문서도 같은 이유로 권한다.[^di]

파라미터가 너무 많아지면 클래스가 일을 많이 한다는 신호다. circular dependency도 시작할 때 실패로 드러난다. field injection은 이런 신호를 숨긴다.

## Filter와 Interceptor와 AOP는 언제 무엇을 쓰나요?

Filter는 DispatcherServlet 바깥이라 모든 요청을 가장 먼저 본다. 인증, CORS, 요청 ID에 쓴다. Interceptor는 어떤 Controller method가 불릴지 안다. Controller별 확인에 쓴다. AOP는 웹과 상관없이 Bean의 method에 끼어든다. 트랜잭션과 실행 시간 측정에 쓴다.

exception 처리도 다르다. Filter에서 난 exception은 `@RestControllerAdvice`가 받지 못하므로 Filter 안에서 직접 response를 써야 한다.

## 운영에서 커넥션 풀이 고갈되면 어떻게 하나요?

증상은 `Connection is not available, request timed out`이다. 먼저 풀을 키우지 않고 누가 오래 쥐고 있는지 본다. `hikaricp.connections.active`와 `pending`, `leak-detection-threshold` 로그, DB의 느린 쿼리를 확인한다.

흔한 원인은 트랜잭션 안에서 외부 API를 부르는 것, `REQUIRES_NEW`로 커넥션을 둘 쓰는 것, 느린 쿼리다. 외부 호출을 트랜잭션 밖으로 빼고 시간 제한을 건다. 그래도 모자라면 DB가 감당하는 범위에서 풀을 늘린다.

## 2.x에서 4.x로 올려야 한다면 어떤 순서로 하나요?

2.7로 올려 deprecated를 없애고, Java를 17 이상으로 올린다. 3.x로 가면서 `javax`를 `jakarta`로 바꾼다. servlet, persistence, validation이 대상이고 `javax.sql`은 그대로다. 이 단계에서 지원하지 않는 라이브러리가 드러난다.

3.5에서 다시 경고를 없앤 뒤 4.x로 간다. starter가 잘게 나뉘고 Jackson 3로 바뀌므로 `spring-boot-starter-classic`으로 먼저 띄우고 하나씩 옮긴다.[^mig40] 단계마다 테스트와 배포를 끝내고 다음으로 간다.

# 최신 동향

- **Spring Boot 4.0**: 2025년 11월에 나왔다. 큰 jar 몇 개를 기술별 모듈로 나눴고 Jackson 3가 기본이 됐다.[^mig40] HTTP Service Client와 API versioning의 Auto-configuration이 들어왔다.[^rn40]
- **Spring Framework 7의 resilience 기능**: `@Retryable`과 `@ConcurrencyLimit`이 Framework 본체에 들어왔다.[^resilience] Spring Boot는 Spring Retry의 버전 관리를 그만뒀다.[^mig40]
- **4.1의 lazy connection**: 2026년 6월의 4.1부터 `spring.datasource.connection-fetch=lazy`를 켜면 실제 SQL을 보낼 때 커넥션을 빌린다. 트랜잭션을 열어 놓고 다른 일을 먼저 하는 코드의 점유 시간이 준다.[^rn41]
- **4.2와 RestTemplate deprecated**: 2026년 11월의 4.2는 Spring Framework 7.1 위에 있다. 7.1이 `RestTemplate`을 deprecated로 바꿨고 8.0에서 지울 예정이다.[^fw71] 대안은 [WebClient와 WebFlux](webclient.md)에서 견준다. 2026년 12월 기준 최신은 4.2.1이다.[^support]

# 이어지는 레슨

## 먼저

- [Java](java.md): 스레드, singleton 객체의 필드, virtual thread의 원리
- [요청 한 번의 여정](../concepts/request-journey.md): 서버가 요청을 받기까지

## 다음

- [Spring Security](spring-security.md): Filter 자리에서 인증과 인가를 처리하는 방법
- [JPA와 Hibernate](jpa-hibernate.md): 트랜잭션과 영속성 컨텍스트가 만나는 곳
- [WebClient와 WebFlux](webclient.md): 다른 서버를 부르는 방법
- [중복 저장 막기](../concepts/duplicate-save.md): 트랜잭션만으로 막지 못하는 것
- [Spring Cache](spring-cache.md): `@Cacheable`로 조회 결과를 캐시하는 방법
- [Thymeleaf](thymeleaf.md): 서버에서 HTML을 만드는 template engine
- [전자정부 표준프레임워크](egovframe.md): Spring 위에 얹은 공공 표준과 pointcut 트랜잭션

[^sysreq]: Spring Boot: System Requirements
[^support]: Spring Boot: 지원 기간과 버전
[^autoconfig]: Spring Boot: Auto-configuration
[^config]: Spring Boot: Externalized Configuration
[^props]: Spring Boot: Common Application Properties
[^vt]: Spring Boot: SpringApplication (Virtual threads)
[^task]: Spring Boot: Task Execution and Scheduling
[^logging]: Spring Boot: Logging
[^sql]: Spring Boot: SQL Databases
[^actuator]: Spring Boot: Actuator Endpoints
[^testcontainers]: Spring Boot: Testcontainers
[^shutdown]: Spring Boot: Graceful Shutdown
[^dockerfile]: Spring Boot: Dockerfiles
[^aotcache]: Spring Boot: AOT Cache
[^mvcsrc]: Spring Boot 4.2.1: WebMvcAutoConfiguration 소스
[^di]: Spring Framework: Dependency Injection
[^scopes]: Spring Framework: Bean Scopes
[^lifecycle]: Spring Framework: Customizing the Nature of a Bean
[^proxying]: Spring Framework: Proxying Mechanisms
[^resilience]: Spring Framework: Resilience Features
[^txann]: Spring Framework: Using @Transactional
[^rollback]: Spring Framework: Rolling Back a Declarative Transaction
[^txprop]: Spring Framework: Transaction Propagation
[^txevent]: Spring Framework: Transaction-bound Events
[^problem]: Spring Framework: Error Responses
[^hikari]: HikariCP: README
[^poolsize]: HikariCP: About Pool Sizing
[^mig30]: Spring Boot 3.0 Migration Guide
[^mig40]: Spring Boot 4.0 Migration Guide
[^rn40]: Spring Boot 4.0 Release Notes
[^rn41]: Spring Boot 4.1 Release Notes
[^rn42]: Spring Boot 4.2 Release Notes
[^fw71]: Spring Framework 7.1 Release Notes
