---
type: Entity
title: Spring Cache와 Caffeine
description: annotation으로 메서드 결과를 캐시하는 Spring의 cache abstraction과 Local Cache 라이브러리 Caffeine. Proxy와 self-invocation, Cache Key, Cache Stampede, evict 시점, Redis 연결까지.
tags: [spring-cache, caffeine, spring, cache, java, backend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: spring-cache.lesson.json
sources:
  - id: anno
    resource: https://docs.spring.io/spring-framework/reference/integration/cache/annotations.html
    title: "Spring Framework: Declarative Annotation-based Caching"
  - id: boot
    resource: https://docs.spring.io/spring-boot/reference/io/caching.html
    title: "Spring Boot: Caching"
  - id: metrics
    resource: https://docs.spring.io/spring-boot/reference/actuator/metrics.html
    title: "Spring Boot: Metrics"
  - id: evict
    resource: https://github.com/ben-manes/caffeine/wiki/Eviction
    title: "Caffeine: Eviction"
  - id: refresh
    resource: https://github.com/ben-manes/caffeine/wiki/Refresh
    title: "Caffeine: Refresh"
  - id: eff
    resource: https://github.com/ben-manes/caffeine/wiki/Efficiency
    title: "Caffeine: Efficiency"
  - id: stats
    resource: https://github.com/ben-manes/caffeine/wiki/Statistics
    title: "Caffeine: Statistics"
  - id: crel
    resource: https://github.com/ben-manes/caffeine/releases
    title: "Caffeine: GitHub releases"
  - id: rcache
    resource: https://docs.spring.io/spring-data/redis/reference/redis/redis-cache.html
    title: "Spring Data Redis: Redis Cache"
  - id: rup
    resource: https://docs.spring.io/spring-data/redis/reference/upgrading.html
    title: "Spring Data Redis: Upgrading"
  - id: aspect
    resource: https://raw.githubusercontent.com/spring-projects/spring-framework/v7.1.1/spring-context/src/main/java/org/springframework/cache/interceptor/CacheAspectSupport.java
    title: "Spring Framework 7.1.1 CacheAspectSupport.java"
  - id: b42
    resource: https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.2-Release-Notes
    title: "Spring Boot 4.2 Release Notes"
  - id: res
    resource: https://docs.spring.io/spring-framework/reference/core/resilience.html
    title: "Spring Framework: Resilience Features"
---

# 한 줄 정의

메서드에 annotation을 붙여 결과를 캐시하게 해 주는 Spring의 cache abstraction이고, Caffeine은 그 뒤에 붙는 대표적인 Java Local Cache 라이브러리다.

# 핵심 용어

- **Cache abstraction**: 캐시를 쓰는 코드와 실제 저장소를 나누는 Spring의 인터페이스. `Cache`와 `CacheManager`가 중심이다.
- **Proxy**: 원래 Bean을 감싸 호출을 먼저 받는 객체. `@Cacheable`은 여기서 동작한다.
- **self-invocation**: 같은 객체의 메서드를 `this`로 부르는 것. Proxy를 지나지 않아 캐시가 동작하지 않는다.
- **Cache Key**: 캐시에서 값을 찾는 이름. 기본은 메서드 argument로 만든다.
- **Local Cache**: 애플리케이션 프로세스 메모리에 두는 캐시. 서버마다 따로 있다.
- **Cache Stampede**: key가 expire된 순간 많은 요청이 한꺼번에 원본으로 몰리는 현상.
- **Eviction과 Expiration**: Eviction은 자리가 모자라 지우는 것, Expiration은 시간이 지나 지우는 것.
- **W-TinyLFU**: Caffeine의 Eviction 정책. 최근에 썼는지와 자주 썼는지를 함께 본다.

# 외워둘 숫자

- 확인한 버전: Spring Framework 7.1.1, Spring Boot 4.2.1, Caffeine 3.3.1[^crel]
- `null` 캐싱 기본값: 캐시한다. `unless = "#result == null"`로 끈다[^anno]
- Redis 캐시의 기본 TTL: 없음. 저절로 지워지지 않는다[^rcache]
- Redis key 형식: `캐시이름::key`[^rcache]
- `@CacheEvict` 실행 시점: 메서드가 성공한 뒤. exception이 나면 지우지 않는다[^anno]
- `sync`의 범위: 서버 한 대. 서버가 10대면 최대 10번 실행된다

# 전체 정리

## 시작하기: starter와 @EnableCaching

`spring-boot-starter-cache`와 Caffeine을 넣고 `@EnableCaching`을 켠다.

```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-cache</artifactId>
</dependency>
<dependency>
  <groupId>com.github.ben-manes.caffeine</groupId>
  <artifactId>caffeine</artifactId>
</dependency>
```

```java
@Configuration
@EnableCaching
class CacheConfig {}
```

```properties
spring.cache.type=caffeine
spring.cache.cache-names=products,categories
spring.cache.caffeine.spec=maximumSize=10000,expireAfterWrite=10m,recordStats
```

- `@EnableCaching`은 main 클래스가 아니라 별도 `@Configuration`에 둔다. main에 두면 캐시가 필요 없는 slice test에서도 캐시가 켜진다.[^boot]
- `@EnableCaching`을 빠뜨리면 `@Cacheable`은 **아무 일도 하지 않는다**. 오류도 없다. 캐시가 안 되면 여기부터 본다.
- `cache-names`를 적어 두면 켜질 때 캐시를 만든다. Caffeine에서는 적지 않은 이름을 쓰면 `Cannot find cache named 'typo'`로 실패하므로 오타를 바로 잡는다.
- provider 라이브러리가 없으면 `ConcurrentHashMap`을 쓰는 Simple provider가 선택된다. 크기 한도도 TTL도 없어 운영에는 맞지 않는다.[^boot]

## Annotation 전체

| annotation | 메서드 실행 | 캐시 | 쓰는 곳 |
|---|---|---|---|
| `@Cacheable` | miss일 때만 | 결과를 넣는다 | 조회 |
| `@CachePut` | 항상 | 결과로 덮어쓴다 | 변경하고 새 값을 돌려줄 때 |
| `@CacheEvict` | 항상 | 지운다 | 변경, 삭제 |
| `@Caching` | - | 여러 개를 묶는다 | 캐시 여러 개를 함께 지울 때 |
| `@CacheConfig` | - | 클래스의 공통 설정 | 캐시 이름을 한 번만 적을 때 |

```java
@Caching(evict = {
    @CacheEvict(cacheNames = "products", key = "#id"),
    @CacheEvict(cacheNames = "search", allEntries = true)
})
public void changePrice(long id, int price) { … }
```

상품 하나가 바뀌면 상세뿐 아니라 그 상품이 들어간 **목록 캐시**도 틀린다. 어느 목록에 있는지 모르면 `allEntries = true`로 전부 지운다.

- 변경에는 `@CachePut`보다 `@CacheEvict`가 안전하다. 동시에 바꾼 두 요청의 순서가 뒤바뀌면 `@CachePut`은 옛 값을 남길 수 있다. 지우면 다음 조회가 DB에서 다시 읽는다.
- `@Cacheable`과 `@CachePut`을 한 메서드에 함께 붙이지 않는다. 하나는 실행을 건너뛰려 하고 하나는 항상 실행하려 한다.[^anno]
- 메서드에서 exception이 나면 `@CacheEvict`는 지우지 않는다. 결과와 상관없이 지우려면 `beforeInvocation = true`를 준다.[^anno]

## Key와 SpEL: key, condition, unless

key 표현식은 **SpEL**(Spring Expression Language)로 쓴다.

| 속성 | 언제 계산하나 | 뜻 |
|---|---|---|
| `key` | 실행 전 | key로 쓸 값 |
| `condition` | 실행 전 | `false`면 캐시를 아예 쓰지 않는다 |
| `unless` | 실행 후 | `true`면 결과를 넣지 않는다. `#result`를 쓸 수 있다 |

```java
@Cacheable(cacheNames = "search", key = "{#category, #page}",
    condition = "#page == 0", unless = "#result.isEmpty()")
public List<String> search(String category, int page) { … }
```

두 번씩 불러 메서드가 몇 번 실행됐는지 셌다.

| 호출 | 실행 횟수 | 이유 |
|---|---|---|
| `search("book", 0)` | 1번 | 두 번째는 hit |
| `search("book", 1)` | 2번 | `condition`이 `false` |
| `search("none", 0)` | 2번 | 빈 목록이라 `unless`에 걸린다 |

- 객체를 key로 쓰면 `equals()`와 `hashCode()`가 맞아야 한다. `record`는 저절로 된다. 배열은 내용이 같아도 다른 key다.
- 여러 곳에서 같은 규칙이 필요하면 `KeyGenerator` Bean을 만들고 `keyGenerator`로 지정한다. `key`와 함께 쓸 수는 없다.[^anno]
- `#id`를 못 찾는다는 오류가 나면 컴파일에 `-parameters` 옵션이 있는지 본다. `spring-boot-starter-parent`나 Spring Boot Gradle 플러그인을 쓰면 켜져 있다. `#p0`으로 순서를 써도 된다.

## null 캐싱과 가변 객체

**`null`도 캐시된다.** 없는 상품 `find(99)`를 두 번 부르니 메서드는 한 번만 실행됐다. 없는 번호로 DB를 계속 두드리는 요청을 막아 주므로 대개 이득이다.

문제는 "아직 없다"가 곧 "있다"로 바뀌는 데이터다. 방금 등록한 상품이 TTL 동안 없다고 나온다.

| 상황 | 할 일 |
|---|---|
| 없는 key 조회가 많다 | `null`을 캐시한다. TTL은 짧게 |
| 곧 생길 수 있다 | `unless = "#result == null"`, 또는 등록할 때 evict |
| 반환 타입이 `Optional` | 안의 값을 캐시한다. `#result`는 `Optional`이 아니라 안의 값이다[^anno] |

두 번째 함정은 **가변 객체**다. Caffeine은 넣은 객체의 참조를 그대로 돌려준다. 받은 쪽에서 고치면 캐시가 바뀐다.

```java
service.mutable(1).tags.add("오염");
System.out.println(service.mutable(1).tags);
```

```text
[a, 오염]
```

캐시에는 `record`나 `List.copyOf()`처럼 **바꿀 수 없는 객체**를 넣는다. JPA entity도 넣지 않는다. 영속성 컨텍스트가 닫힌 뒤 lazy loading이 실패하고, 연결된 객체까지 메모리에 남는다. DTO로 바꿔 넣는다. 이유는 [JPA와 Hibernate](jpa-hibernate.md)에 있다.

## CacheManager와 provider

`CacheManager`는 이름으로 `Cache`를 찾아 주는 객체다. Spring Boot는 classpath를 보고 정해진 순서로 provider를 고른다. **Redis가 Caffeine보다 앞이다.**[^boot] 둘 다 넣었다면 `spring.cache.type`을 적는다. 적지 않으면 세션용으로 Redis를 추가한 날 캐시가 Redis로 옮겨 간다.

`spring.cache.caffeine.spec`은 모든 캐시에 똑같이 적용된다. 캐시마다 다르게 하려면 직접 만든다.

```java
@Bean
CacheManager cacheManager() {
  var manager = new CaffeineCacheManager();
  manager.registerCustomCache("products",
      Caffeine.newBuilder().maximumSize(10_000).expireAfterWrite(Duration.ofMinutes(10)).recordStats().build());
  manager.registerCustomCache("categories",
      Caffeine.newBuilder().maximumSize(100).expireAfterWrite(Duration.ofHours(1)).recordStats().build());
  return manager;
}
```

이 설정에서 등록하지 않은 이름 `search`를 써 보니 **오류 없이 새 캐시가 만들어졌다**. 그 캐시에는 크기 한도도 TTL도 없다. 이름을 잘못 적으면 메모리가 계속 는다. 이름은 상수로 모아 두고, 모르는 이름을 막으려면 `new CaffeineCacheManager("products", "categories")`처럼 이름을 고정한다.

`CacheManager`가 둘 이상이면 하나에 `@Primary`를 붙이고, 나머지는 `@Cacheable(cacheManager = "…")`로 고른다.

## Caffeine: 크기와 Expiration

Local Cache에서 가장 먼저 정할 것은 **크기 한도**다. 없으면 캐시가 곧 memory leak이다.

| 설정 | 지우는 기준 | 맞는 경우 |
|---|---|---|
| `maximumSize` | 개수 | 기본 선택 |
| `maximumWeight` + `weigher` | 무게의 합 | 값의 크기가 제각각 |
| `expireAfterWrite` | 넣은 뒤 지난 시간 | stale 시간을 제한한다 |
| `expireAfterAccess` | 마지막으로 읽은 뒤 지난 시간 | 세션처럼 쓰는 동안 살린다 |
| `expireAfter(Expiry)` | 항목마다 다르게 | 토큰의 만료 시각에 맞춘다 |
| `weakKeys`, `softValues` | GC | 거의 쓰지 않는다 |

`expireAfterAccess`만 걸면 **자주 읽는 값은 영영 expire되지 않는다**. stale을 막는 용도로는 `expireAfterWrite`를 쓴다.

Eviction은 **W-TinyLFU**로 정한다. 새로 들어온 값을 작은 window에 두었다가, 본 영역에서 밀려날 값과 사용 빈도를 견줘 이긴 쪽만 남긴다.[^eff] LRU의 약점은 한 번 훑고 지나가는 scan이다. 크기 100인 캐시에서 80개를 자주 쓰다가 새 key 1,000개를 한 번씩 읽어 봤다.

```text
scan 뒤 남은 hot key: Caffeine 80/80, LRU 0/80
```

만료된 항목은 바로 지워지지 않고 다음 쓰기나 가끔의 읽기 때 정리된다. 제때 지워야 하면 `scheduler(Scheduler.systemScheduler())`를 준다.[^evict]

## refreshAfterWrite

**`refreshAfterWrite`**는 시간이 지난 값을 읽으면 **옛 값을 바로 돌려주고** 뒤에서 새 값을 읽어 오는 설정이다. 만료 순간에 요청이 기다리는 일이 없어진다.[^refresh]

```java
LoadingCache<String, String> cache = Caffeine.newBuilder()
    .refreshAfterWrite(Duration.ofMinutes(1))
    .expireAfterWrite(Duration.ofMinutes(5))
    .build(key -> load(key));
```

시계를 돌려 가며 읽은 결과다.

| 시각 | 돌려준 값 | 이유 |
|---|---|---|
| 0분 | `v1` | miss. 읽을 때까지 기다린다 |
| 2분 | `v1` | 1분이 지났다. 옛 값을 주고 뒤에서 읽는다 |
| 2분, 다시 | `v2` | 새 값이 들어왔다 |
| 10분 | `v3` | 5분이 지나 expire됐다. 다시 기다린다 |

- 두 설정을 함께 쓴다. refresh는 **읽을 때만** 시작되므로, `expireAfterWrite`가 없으면 오래 아무도 안 읽은 값이 그대로 나간다.
- 새 값을 읽다가 exception이 나면 옛 값을 유지하고 log를 남긴다.[^refresh]
- `CacheLoader`가 있는 `LoadingCache`에서만 된다. `@Cacheable` 메서드는 loader가 아니다. `CaffeineCacheManager.setCacheLoader()`로 따로 넣거나 `LoadingCache`를 직접 쓴다.

## Redis 연결: 직렬화와 TTL

`spring-boot-starter-data-redis`를 넣으면 `RedisCacheManager`가 만들어진다. 기본값 두 가지를 반드시 바꾼다.

| 항목 | 기본값 | 문제 |
|---|---|---|
| TTL | 없음 | 지우지 않은 key가 계속 쌓인다 |
| value serializer | JDK 직렬화 | `Serializable`이 아니면 실패한다. 사람이 읽을 수 없다 |

기본값으로 `record`를 넣으니 이렇게 실패했다.

```text
IllegalStateException: Cannot serialize value of type demo.App$Product without a serializer
```

캐시마다 타입을 정해 JSON으로 저장하는 설정이다.

```java
@Bean
RedisCacheManagerBuilderCustomizer productsCache() {
  return builder -> builder.withCacheConfiguration("products",
      RedisCacheConfiguration.defaultCacheConfig()
          .entryTtl(Duration.ofMinutes(10))
          .serializeValuesWith(SerializationPair.fromSerializer(
              new JacksonJsonRedisSerializer<>(Product.class))));
}
```

```text
$ redis-cli get products::1
{"id":1,"name":"keyboard","price":8000}
```

- 타입을 모르는 범용 serializer는 JSON 안에 클래스 이름(`@class`)을 적는다. 패키지를 옮기면 옛 값을 읽지 못하고, 아무 클래스나 만들게 두면 보안 문제가 된다. 타입을 정하는 쪽을 먼저 고른다.
- 필드를 바꿔 배포하면 옛 JSON이 남아 있다. 캐시 이름에 version을 붙이거나(`products-v2`) 배포할 때 비운다.
- `@CacheEvict(allEntries = true)`는 기본으로 `KEYS` 명령을 쓴다. key가 많으면 Redis 전체가 멈춘다. `BatchStrategies.scan(1000)`으로 바꾼다.[^rcache]

## Two-level Cache

**Two-level Cache**는 Local Cache(L1)를 먼저 보고, 없으면 Redis(L2), 그래도 없으면 DB를 보는 구성이다. Redis RTT도 아까울 만큼 자주 읽는 데이터에 쓴다.

`@Cacheable({"productsLocal", "products"})`처럼 이름 두 개를 적고 `CompositeCacheManager`로 묶으면 될 것 같다. 서버 두 대로 돌려 보니 두 곳이 비었다.

| 상황 | 결과 |
|---|---|
| 서버 1이 처음 조회 | L1, L2 모두 채워진다 |
| 서버 2가 조회 | L2에서 hit. 하지만 **서버 2의 L1은 채워지지 않는다** |
| 서버 1이 evict | L2와 서버 1의 L1만 지워진다. **서버 2의 L1은 그대로다** |

Spring은 어느 캐시에서든 hit가 나면 다른 캐시에 넣지 않는다.[^aspect] 그래서 제대로 하려면 두 가지가 더 필요하다.

1. L2에서 찾으면 L1에도 넣는 `Cache` 구현.
2. 한 서버가 지우면 다른 서버의 L1도 지우는 알림. 보통 Redis Pub/Sub을 쓴다. 메시지는 유실될 수 있으므로 L1의 TTL을 짧게(몇 초) 둔다.

직접 만들기 전에 L1만 짧은 TTL로 쓰거나 Redis만 쓰는 것으로 충분한지 먼저 잰다. 필요하면 Redis의 client-side caching을 지원하는 클라이언트도 후보다.

## 트랜잭션과 evict 시점

`@Transactional` 안에서 evict하면 commit 전에 지워져 옛 값이 다시 들어온다. 단계에서 본 문제다. 고치는 방법을 견준다.

| 방법 | 장점 | 조심할 것 |
|---|---|---|
| `TransactionAwareCacheManagerProxy` | 설정 한 번으로 모든 캐시에 적용 | `CacheManager`를 직접 Bean으로 만들어야 한다 |
| `RedisCacheManager…transactionAware()` | 같다 | Redis 전용[^rcache] |
| `@TransactionalEventListener`에서 evict | 어떤 캐시든 된다. 의도가 드러난다 | event 클래스가 늘어난다 |
| 트랜잭션 바깥 메서드에 `@CacheEvict` | 추가 설정이 없다 | 누가 안에서 다시 부르면 깨진다 |

```java
@TransactionalEventListener  // 기본 phase는 AFTER_COMMIT
void on(ProductChanged event) {
  cacheManager.getCache("products").evict(event.id());
}
```

한 메서드에 `@Transactional`과 `@CacheEvict`를 함께 붙였을 때는, 돌려 보니 commit 뒤에 evict했다. 하지만 두 annotation의 기본 순서 값이 같아서 이 순서에 기대지 않는다.

Spring Data Redis 4에서는 한 가지를 더 본다. Lettuce를 쓰면 `put`과 `evict`가 **기본으로 비동기**다.[^rup] evict를 부른 직후의 조회가 옛 값을 볼 수 있다. 바로 반영돼야 하면 `RedisCacheWriter` 설정에서 `immediateWrites()`를 켠다.

## Redis 장애와 CacheErrorHandler

캐시는 없어도 되는 것이어야 한다. 그런데 기본 설정에서는 Redis가 죽으면 **조회 API도 실패한다**. 기본 `CacheErrorHandler`가 exception을 그대로 던지기 때문이다. timeout을 1초로 두고 Redis를 껐더니 1초 뒤 이렇게 실패했다.

```text
QueryTimeoutException: Redis command timed out
```

`LoggingCacheErrorHandler`로 바꾸면 log를 남기고 원래 메서드를 실행한다.

```java
@Configuration
@EnableCaching
class CacheConfig implements CachingConfigurer {
  @Override
  public CacheErrorHandler errorHandler() {
    return new LoggingCacheErrorHandler();
  }
}
```

```text
WARN Cache 'products' failed to get entry with key '1' (줄인 예시)
```

- **timeout을 짧게** 준다(`spring.data.redis.timeout`). 길면 모든 조회가 그만큼 기다렸다가 DB로 간다.
- Redis가 죽으면 요청이 한꺼번에 DB로 간다. DB가 그 부하를 견디는지 미리 재고, 못 견디면 rate limit이나 circuit breaker를 둔다.
- **evict 실패는 조회 실패와 다르다.** Lettuce의 비동기 쓰기 실패는 `CacheErrorHandler`로만 알 수 있다.[^rcache] 무시하면 옛 값이 TTL까지 남는다. log에 그치지 말고 지표로 세고 알린다.
- 캐시에는 개인정보나 권한 결과를 되도록 넣지 않는다. 넣는다면 key에 회원 번호를 넣고 TTL을 짧게 둔다.

## Metrics

캐시는 켠 뒤가 시작이다. hit ratio를 모르면 도움이 되는지 알 수 없다. Actuator가 있으면 `cache.`로 시작하는 metric이 나온다.[^metrics]

| metric | 보는 것 |
|---|---|
| `cache.gets{result=hit}`, `cache.gets{result=miss}` | hit ratio |
| `cache.evictions` | 크기 한도 때문에 밀려난 수 |
| `cache.size` | 지금 들어 있는 수 |
| `cache.puts` | 새로 넣은 수 |

숫자가 안 나오면 두 가지를 확인한다.

1. Caffeine은 `recordStats()`를 켜야 센다.[^stats] Redis는 `spring.cache.redis.enable-statistics=true`가 필요하다.
2. Actuator는 **켜질 때 있던 캐시만** 등록한다.[^metrics] 처음 부를 때 만들어지는 캐시는 빠진다. `spring.cache.cache-names`에 이름을 적으니 나왔다.

| 보이는 것 | 뜻 | 할 일 |
|---|---|---|
| hit ratio가 낮고 eviction이 많다 | 크기가 작다 | `maximumSize`를 늘린다 |
| hit ratio가 낮고 eviction이 없다 | TTL이 짧거나 key가 너무 잘다 | key에 필요 없는 값이 있는지 본다 |
| hit ratio가 높은데 느리다 | 병목이 다른 곳이다 | 캐시를 빼도 되는지 본다 |

전체 지표를 모으고 보는 방법은 [OpenTelemetry](opentelemetry.md)로 이어진다.

## Test

대부분의 test에서는 캐시를 **끈다**. 앞 test가 넣은 값이 다음 test에 나오면 원인을 찾기 어렵다. `@AutoConfigureCache`를 붙이면 아무것도 저장하지 않는 `NoOpCacheManager`가 들어간다. `spring.cache.type=none`도 같다.[^boot]

캐시가 실제로 동작하는지는 따로 한두 개만 확인한다. annotation은 Proxy가 있어야 동작하므로 `new ProductService()`로 만든 unit test로는 확인할 수 없다.

```java
@SpringBootTest(properties = {"spring.cache.type=caffeine", "spring.cache.cache-names=products"})
class ProductCacheTest {
  @Autowired ProductService service;
  @Autowired CacheManager cacheManager;
  @MockitoBean ProductRepository repository;

  @BeforeEach
  void clear() {
    cacheManager.getCache("products").clear();
  }

  @Test
  void secondCallHitsCache() {
    service.find(1);
    service.find(1);
    verify(repository, times(1)).findById(1L);
  }
}
```

확인할 것은 세 가지다. 두 번째 조회가 원본에 가지 않는가, 변경한 뒤에는 새 값이 나오는가, key에 들어가야 할 값이 다르면 결과도 다른가.

만료 시간은 `Thread.sleep()`으로 기다리지 않는다. Caffeine의 `ticker`에 가짜 시계를 넣는다. Redis의 직렬화는 실제 Redis를 컨테이너로 띄워 확인한다. mock은 [JUnit과 Mockito](junit-mockito.md)에서 다룬다.

## 더 깊이

- **비동기와 reactive 반환 타입**: `CompletableFuture`, `Mono`, `Flux`도 캐시한다. Caffeine은 async cache mode가 필요하다. [공식 문서](https://docs.spring.io/spring-framework/reference/integration/cache/annotations.html)
- **JSR-107(JCache)**: 표준 annotation과 Ehcache 3 연결. Spring annotation과 섞어 쓰지 않는다. [공식 문서](https://docs.spring.io/spring-framework/reference/integration/cache/jsr-107.html)
- **직접 `Cache` 구현하기**: 지원하지 않는 저장소를 붙이는 방법. [공식 문서](https://docs.spring.io/spring-framework/reference/integration/cache/plug.html)
- **Caffeine의 Population**: `LoadingCache`, `AsyncCache`, 여러 key를 한 번에 읽는 `getAll`. [공식 문서](https://github.com/ben-manes/caffeine/wiki/Population)
- **W-TinyLFU**: 빈도를 적은 메모리로 세는 방법과 다른 정책과의 비교. [공식 문서](https://github.com/ben-manes/caffeine/wiki/Efficiency)

# 면접 질문

## @Cacheable은 어떻게 동작하나요? 안 될 때는 언제인가요?

Spring이 Bean을 Proxy로 감싸고, Proxy가 메서드보다 먼저 캐시를 본다. hit면 메서드를 실행하지 않고, miss면 실행한 결과를 넣는다.

그래서 Proxy를 지나지 않으면 동작하지 않는다. 같은 클래스 안에서 `this`로 부르는 self-invocation이 대표적이다. `@PostConstruct` 안에서 부르거나 `new`로 만든 객체도 같다.[^anno] 캐시할 메서드를 다른 Bean으로 옮겨 해결한다.

## Local Cache와 Redis 중 무엇을 고르나요?

먼저 "몇 초 동안 틀려도 되는가"를 묻는다. 틀려도 되고 자주 읽는 작은 데이터면 Local Cache다. 네트워크가 없어 가장 빠르다. 서버끼리 값이 같아야 하거나 회원별로 key가 많으면 Redis다.

둘을 겹쳐 쓰는 Two-level Cache는 서버 사이의 L1을 지우는 알림까지 필요하다. 하나로 부족하다는 숫자가 나온 뒤에 고른다.

## 상품 가격을 바꿨는데 옛 가격이 계속 보입니다. 어디를 보나요?

세 가지를 차례로 본다. 첫째, evict하는 key가 넣을 때의 key와 같은가. 둘째, 서버가 여러 대인데 Local Cache를 쓰고 있지 않은가. 셋째, evict가 commit 전에 실행되지 않는가.

셋째가 찾기 어렵다. commit 전에 지우면 그 틈의 조회가 옛 값을 다시 넣는다. `TransactionAwareCacheManagerProxy`로 commit 뒤에 지우게 하고, 그래도 남는 틈은 TTL로 제한한다.

## Cache Stampede는 어떻게 막나요?

인기 key가 expire된 순간 동시 요청이 모두 DB로 가는 것이다. 서버 안에서는 `@Cacheable(sync = true)`로 한 스레드만 읽게 한다. 동시 100개로 재 보면 100번이 1번으로 준다.

옛 값을 잠깐 줘도 되면 `refreshAfterWrite`가 더 낫다. 아무도 기다리지 않는다.[^refresh] 여러 key가 한꺼번에 expire되는 문제는 TTL에 jitter를 더해 흩는다.

## 캐시의 key는 어떻게 정하나요?

**결과를 바꾸는 값은 전부, 바꾸지 않는 값은 하나도** 넣지 않는다. 회원, 언어, 권한에 따라 결과가 다르면 key에 넣는다. 빠지면 다른 회원의 데이터가 나간다. 이것은 성능 문제가 아니라 보안 사고다.

반대로 traceId나 현재 시각이 들어가면 매번 miss다. 그리고 기본 key에는 메서드 이름이 들어가지 않으므로 캐시 이름을 용도별로 나눈다.[^anno]

# 최신 동향

- **Spring Boot 4.2의 Caffeine async mode 설정**: `spring.cache.caffeine.cache-mode=async` 한 줄로 켠다.[^b42] `CompletableFuture`나 `Mono`를 돌려주는 메서드를 캐시할 때 필요하다.
- **Spring Data Redis 4의 비동기 쓰기**: Lettuce에서 캐시의 `put`, `evict`, `clear`가 기본으로 비동기가 됐다.[^rup] JSON serializer도 Jackson 3용으로 새로 나왔다. 올린 뒤 evict 직후의 조회를 test한다.
- **Caffeine 3.3**: 2026년 9월에 나왔다. 작은 캐시에서 window 크기를 조절하는 방식을 고쳤다. 최신은 10월의 3.3.1이다.[^crel]
- **Spring Framework 7의 `@Retryable`**: retry가 core에 들어왔다.[^res] `@Cacheable`과 함께 쓰면 retry가 바깥이라, 실패할 때마다 캐시부터 다시 본다.[^anno]

# 이어지는 레슨

## 먼저

- [Spring Boot](spring-boot.md): Bean, Proxy, 자동 설정
- [Redis](redis.md): TTL, Eviction, Cache-Aside

## 다음

- [JPA와 Hibernate](jpa-hibernate.md): entity를 캐시에 넣으면 안 되는 이유, 2차 캐시
- [TanStack Query와 Zustand](tanstack-query-zustand.md): 브라우저 쪽 캐시와 invalidation
- [JUnit과 Mockito](junit-mockito.md): 캐시를 끄고 켜며 test하기

[^anno]: Spring Framework: Declarative Annotation-based Caching
[^boot]: Spring Boot: Caching
[^metrics]: Spring Boot: Metrics
[^evict]: Caffeine: Eviction
[^refresh]: Caffeine: Refresh
[^eff]: Caffeine: Efficiency
[^stats]: Caffeine: Statistics
[^crel]: Caffeine: GitHub releases
[^rcache]: Spring Data Redis: Redis Cache
[^rup]: Spring Data Redis: Upgrading
[^aspect]: Spring Framework 7.1.1 CacheAspectSupport.java
[^b42]: Spring Boot 4.2 Release Notes
[^res]: Spring Framework: Resilience Features
