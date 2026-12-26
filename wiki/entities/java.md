---
type: Entity
title: Java
description: Bytecode가 JVM에서 실행되는 과정부터 Stack과 Heap, GC, 컨테이너 메모리, thread-per-request와 Virtual Thread까지 서버 개발자가 알아야 할 JVM 내부.
tags: [java, jvm, backend, concurrency]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: java.lesson.json
sources:
  - id: hotspot
    resource: https://docs.oracle.com/en/java/javase/25/vm/java-hotspot-virtual-machine-performance-enhancements.html
    title: "Oracle: HotSpot VM Performance Enhancements"
  - id: jvms
    resource: https://docs.oracle.com/javase/specs/jvms/se25/html/jvms-2.html
    title: "JVM Specification SE 25, Chapter 2"
  - id: gc
    resource: https://docs.oracle.com/en/java/javase/25/gctuning/garbage-collector-implementation.html
    title: "Oracle: Garbage Collector Implementation"
  - id: g1
    resource: https://docs.oracle.com/en/java/javase/25/gctuning/garbage-first-g1-garbage-collector1.html
    title: "Oracle: Garbage-First (G1) Garbage Collector"
  - id: zgc
    resource: https://docs.oracle.com/en/java/javase/25/gctuning/z-garbage-collector1.html
    title: "Oracle: The Z Garbage Collector"
  - id: leak
    resource: https://docs.oracle.com/en/java/javase/25/troubleshoot/troubleshooting-memory-leaks.html
    title: "Oracle: Troubleshooting Memory Leaks"
  - id: nmt
    resource: https://docs.oracle.com/en/java/javase/25/troubleshoot/diagnostic-tools.html
    title: "Oracle: Diagnostic Tools (Native Memory Tracking)"
  - id: java-opt
    resource: https://docs.oracle.com/en/java/javase/27/docs/specs/man/java.html
    title: "Oracle: The java Command"
  - id: tomcat
    resource: https://tomcat.apache.org/tomcat-11.0-doc/config/http.html
    title: "Apache Tomcat 11: The HTTP Connector"
  - id: jep444
    resource: https://openjdk.org/jeps/444
    title: "JEP 444: Virtual Threads"
  - id: jep491
    resource: https://openjdk.org/jeps/491
    title: "JEP 491: Synchronize Virtual Threads without Pinning"
  - id: jep441
    resource: https://openjdk.org/jeps/441
    title: "JEP 441: Pattern Matching for switch"
  - id: jep523
    resource: https://openjdk.org/jeps/523
    title: "JEP 523: Make G1 the Default Garbage Collector in All Environments"
  - id: jep534
    resource: https://openjdk.org/jeps/534
    title: "JEP 534: Compact Object Headers by Default"
  - id: jep519
    resource: https://openjdk.org/jeps/519
    title: "JEP 519: Compact Object Headers"
  - id: jep483
    resource: https://openjdk.org/jeps/483
    title: "JEP 483: Ahead-of-Time Class Loading & Linking"
  - id: jep514
    resource: https://openjdk.org/jeps/514
    title: "JEP 514: Ahead-of-Time Command-Line Ergonomics"
  - id: boot-vt
    resource: https://docs.spring.io/spring-boot/reference/features/spring-application.html
    title: "Spring Boot: SpringApplication (Virtual threads)"
  - id: boot-req
    resource: https://docs.spring.io/spring-boot/system-requirements.html
    title: "Spring Boot: System Requirements"
  - id: scopes
    resource: https://docs.spring.io/spring-framework/reference/core/beans/factory-scopes.html
    title: "Spring Framework: Bean Scopes"
  - id: interfere
    resource: https://docs.oracle.com/javase/tutorial/essential/concurrency/interfere.html
    title: "Java Tutorials: Thread Interference"
  - id: optional
    resource: https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/Optional.html
    title: "Java SE 25 API: Optional"
  - id: roadmap
    resource: https://www.oracle.com/java/technologies/java-se-support-roadmap.html
    title: "Oracle: Java SE Support Roadmap"
  - id: jdk27
    resource: https://openjdk.org/projects/jdk/27/
    title: "OpenJDK: JDK 27"
  - id: jep512
    resource: https://openjdk.org/jeps/512
    title: "JEP 512: Compact Source Files and Instance Main Methods"
  - id: jep261
    resource: https://openjdk.org/jeps/261
    title: "JEP 261: Module System"
  - id: integer
    resource: https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/Integer.html
    title: "Java SE 25 API: Integer"
  - id: bigdec
    resource: https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/math/BigDecimal.html
    title: "Java SE 25 API: BigDecimal"
  - id: string
    resource: https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/String.html
    title: "Java SE 25 API: String"
  - id: hashmap
    resource: https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/HashMap.html
    title: "Java SE 25 API: HashMap"
  - id: generics
    resource: https://docs.oracle.com/javase/tutorial/java/generics/index.html
    title: "Java Tutorials: Generics"
  - id: jep395
    resource: https://openjdk.org/jeps/395
    title: "JEP 395: Records"
  - id: jep440
    resource: https://openjdk.org/jeps/440
    title: "JEP 440: Record Patterns"
  - id: jep456
    resource: https://openjdk.org/jeps/456
    title: "JEP 456: Unnamed Variables & Patterns"
  - id: object
    resource: https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/Object.html
    title: "Java SE 25 API: Object"
  - id: stream
    resource: https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/stream/package-summary.html
    title: "Java SE 25 API: java.util.stream"
  - id: jep485
    resource: https://openjdk.org/jeps/485
    title: "JEP 485: Stream Gatherers"
  - id: trywith
    resource: https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html
    title: "Java Tutorials: The try-with-resources Statement"
  - id: time
    resource: https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/time/package-summary.html
    title: "Java SE 25 API: java.time"
  - id: httpreq
    resource: https://docs.oracle.com/en/java/javase/25/docs/api/java.net.http/java/net/http/HttpRequest.Builder.html
    title: "Java SE 25 API: HttpRequest.Builder"
  - id: jep400
    resource: https://openjdk.org/jeps/400
    title: "JEP 400: UTF-8 by Default"
  - id: cf
    resource: https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/concurrent/CompletableFuture.html
    title: "Java SE 25 API: CompletableFuture"
  - id: vtguide
    resource: https://docs.oracle.com/en/java/javase/25/core/virtual-threads.html
    title: "Oracle: Virtual Threads (Core Libraries)"
  - id: collectors
    resource: https://docs.oracle.com/en/java/javase/25/gctuning/available-collectors.html
    title: "Oracle: Available Collectors"
  - id: junit
    resource: https://docs.junit.org/current/user-guide/
    title: "JUnit User Guide"
  - id: jcmd
    resource: https://docs.oracle.com/en/java/javase/25/docs/specs/man/jcmd.html
    title: "Oracle: The jcmd Command"
  - id: jfr
    resource: https://docs.oracle.com/en/java/javase/25/docs/specs/man/jfr.html
    title: "Oracle: The jfr Command"
  - id: secguide
    resource: https://www.oracle.com/java/technologies/javase/seccodeguide.html
    title: "Oracle: Secure Coding Guidelines for Java SE"
  - id: serfilter
    resource: https://docs.oracle.com/en/java/javase/25/core/serialization-filtering1.html
    title: "Oracle: Serialization Filtering"
  - id: jep409
    resource: https://openjdk.org/jeps/409
    title: "JEP 409: Sealed Classes"
  - id: jep506
    resource: https://openjdk.org/jeps/506
    title: "JEP 506: Scoped Values"
  - id: jep517
    resource: https://openjdk.org/jeps/517
    title: "JEP 517: HTTP/3 for the HTTP Client API"
---

# 한 줄 정의

소스를 bytecode로 컴파일해 JVM 위에서 실행하는 언어이자 플랫폼으로, 자주 실행되는 코드는 JIT Compiler가 native code로 바꾸고, 쓰지 않는 객체는 GC가 회수한다.

# 핵심 용어

- **JVM(Java Virtual Machine)**: bytecode를 실행하는 가상 머신.
- **JIT(Just-In-Time) Compilation**: 자주 불리는 method를 실행 중에 native code로 컴파일하는 것.
- **Stack과 Heap**: 스레드마다 따로인 메모리와 모든 스레드가 공유하는 객체 메모리.
- **GC(Garbage Collection)**: reference로 닿을 수 없는 객체의 메모리를 회수하는 것.
- **Stop-the-World(STW)**: GC 중에 애플리케이션 스레드가 모두 멈추는 구간.
- **Virtual Thread**: JVM이 관리하는 가벼운 스레드. blocking되면 carrier thread를 내준다.
- **Race condition**: 스레드의 실행 순서에 따라 결과가 달라지는 상태.
- **LTS(Long-Term Support)**: 오래 지원하는 버전.

# 외워둘 숫자

- 최대 Heap 크기의 기본값: 물리 메모리의 1/4 (컨테이너에서는 memory limit 기준)[^java-opt]
- G1의 pause 목표: 200ms. 보장값은 아니다[^g1]
- ZGC의 pause 목표: 1ms 이하[^zgc]
- Tomcat `maxThreads` 기본값: 200개[^tomcat]
- `HashMap`의 load factor 기본값: 0.75. 넘으면 내부 table을 늘린다[^hashmap]
- LTS: 17(2021년), 21(2023년), 25(2025년), 다음은 29(2027년 9월 예정)[^roadmap]
- Spring Boot 4의 최소 버전: Java 17[^boot-req]

# 전체 정리

## 시작하기: JDK, 실행, module

**JDK**는 컴파일러와 진단 도구가 든 개발 도구 모음이고, **JRE**는 실행에 필요한 JVM과 표준 라이브러리다. OpenJDK 소스를 여러 곳이 빌드해 배포한다. Eclipse Temurin, Amazon Corretto, Oracle JDK가 대표적이고 라이선스와 지원 기간이 서로 다르다.

파일 하나는 컴파일 없이 바로 실행할 수 있다. Java 25부터는 class 선언도 생략할 수 있다.[^jep512]

```java
void main() {
    IO.println("hello " + Runtime.version().feature());
}
```

```text
$ java Hello.java
hello 25
```

| 도구 | 하는 일 |
|---|---|
| `javac`, `java`, `jar` | 컴파일, 실행, 묶기 |
| `jshell` | 한 줄씩 실행해 보는 REPL |
| `jcmd`, `jfr` | 실행 중인 JVM 진단 |
| `jdeps`, `jlink` | 의존성 분석, 필요한 module만 담은 작은 runtime 만들기 |

실무에서는 직접 부르지 않고 [Gradle](gradle.md)이나 Maven이 컴파일, 의존성, 테스트를 맡는다.

**Module system**(`module-info.java`, Java 9)은 package 위의 단위로, 무엇을 밖에 공개할지(`exports`) 정한다.[^jep261] 일반 애플리케이션은 classpath로 충분하다. 오래된 라이브러리가 JDK 내부 API를 reflection으로 쓰면 `InaccessibleObjectException`이 난다. `--add-opens`는 임시 방편이고 라이브러리를 올리는 것이 답이다.

## 타입, String, BigDecimal

**primitive type**(`int`, `long`, `boolean` 등)은 값 자체이고, **reference type**은 객체를 가리킨다. `Integer` 같은 wrapper type은 reference라 `null`이 될 수 있다. 자동 변환(boxing) 때문에 함정이 생긴다.

```java
Integer x = 127, y = 127, p = 128, q = 128;
System.out.println((x == y) + " " + (p == q) + " " + p.equals(q));
String s1 = "book", s2 = new String("book");
System.out.println((s1 == s2) + " " + s1.equals(s2));
System.out.println(0.1 + 0.2);
System.out.println(new BigDecimal("0.1").add(new BigDecimal("0.2")));
System.out.println(Integer.MAX_VALUE + 1);
```

```text
true false true
false true
0.30000000000000004
0.3
-2147483648
```

- **객체는 `equals`로 비교한다.** `==`는 같은 객체인지 본다. `Integer`는 -128~127을 캐시하므로 작은 수로만 테스트하면 통과해 버린다.[^integer]
- **금액은 `BigDecimal`이나 `long`.** `new BigDecimal("0.1")`처럼 문자열로 만든다. `equals`는 scale까지 비교해서 1.0과 1.00을 다르다고 하므로 `compareTo`를 쓴다.[^bigdec]
- **overflow는 조용하다.** 중요한 계산은 `Math.addExact`를 쓴다. 넘치면 `ArithmeticException`이 난다.
- **String은 immutable이다.**[^string] 반복문에서 `+`로 이으면 매번 새 객체가 생기므로 `StringBuilder`를 쓴다. 여러 줄 문자열은 text block(`"""`)이 편하다.

## Collections와 Generics

| 용도 | 고를 것 | 기억할 것 |
|---|---|---|
| 순서 있는 목록 | `ArrayList` | 거의 언제나 이것. index 조회가 빠르다 |
| key로 찾기 | `HashMap` | 순서를 보장하지 않는다. 넣은 순서가 필요하면 `LinkedHashMap` |
| 정렬된 key, 범위 조회 | `TreeMap` | O(log n) |
| 중복 제거 | `HashSet` | `equals`와 `hashCode`에 의존한다 |
| stack, queue | `ArrayDeque` | `Stack`과 `LinkedList` 대신 |
| 여러 스레드가 공유 | `ConcurrentHashMap` | `merge`, `computeIfAbsent`가 atomic |
| 바뀌지 않는 목록 | `List.of`, `List.copyOf` | 고치면 `UnsupportedOperationException`. `null`을 못 담는다 |

반복하면서 원소를 지우면 `ConcurrentModificationException`이 난다. `list.removeIf(i -> i == 2)`를 쓴다.

**Generics**는 컬렉션과 method가 다룰 타입을 parameter로 받는 문법이다. 잘못된 타입을 컴파일할 때 잡는다.[^generics] wildcard는 **PECS**(Producer Extends, Consumer Super)로 외운다. 꺼내 읽는 쪽은 `extends`, 넣는 쪽은 `super`다.

```java
double sum(Collection<? extends Number> src) { ... }   // 읽는다: Integer도 Double도 된다
void fill(Collection<? super Integer> dst) { ... }      // 넣는다: List<Number>에도 된다
<T extends Comparable<T>> T max(List<T> list) { ... }
```

타입 정보는 컴파일 뒤에 지워진다(**type erasure**). `new ArrayList<String>().getClass() == new ArrayList<Integer>().getClass()`는 `true`다. 그래서 runtime에 `List<String>`인지 물을 수 없고, JSON 변환 라이브러리는 타입을 따로 받는다.

## record, sealed, equals와 hashCode

값을 담는 클래스는 `record`로 시작한다. JPA Entity처럼 기본 생성자와 변경이 필요한 곳에는 맞지 않는다.[^jep395]

```java
sealed interface Shipping permits Pickup, Parcel {}
record Pickup(String store) implements Shipping {}
record Address(String city, String zip) {}
record Parcel(Address to, int weight) implements Shipping {
    Parcel {                       // compact constructor: 검증을 넣는다
        if (weight <= 0) throw new IllegalArgumentException("weight");
    }
}

int fee(Shipping s) {
    return switch (s) {
        case Pickup _ -> 0;
        case Parcel(Address(var city, _), int w) when city.equals("제주") -> 6000 + w;
        case Parcel p -> 3000 + p.weight();
    };
}
```

제주로 가는 5kg이면 `6005`다. `case` 안에서 record를 풀어 쓰는 것이 **record pattern**(21), 안 쓰는 자리의 `_`가 **unnamed variable**(22)이다.[^jep440][^jep456]

직접 class를 쓰면 **`equals`를 고칠 때 `hashCode`도 함께 고친다**. 같은 객체는 hash code도 같아야 한다는 것이 규약이다.[^object] 어기면 이렇게 된다.

```java
new HashSet<>(List.of(new Point(1))).contains(new Point(1));  // equals만 고친 class: false
new HashSet<>(List.of(new P(1))).contains(new P(1));          // record: true
```

`HashSet`에 넣은 뒤 `hashCode`에 쓰는 field를 바꿔도 못 찾는다. 그래서 key는 immutable로 만든다.

## Stream과 Optional

**Stream**은 컬렉션을 `filter`, `map`, `collect`로 이어 처리하는 API다. 중간 연산은 lazy라서 `toList()` 같은 terminal operation이 불릴 때 실행된다.[^stream]

```java
var orders = List.of(new Order("book", 2, 9000), new Order("pen", 5, 1000), new Order("book", 1, 9000));

orders.stream().filter(o -> o.qty() >= 2).map(Order::sku).toList();
orders.stream().collect(Collectors.groupingBy(
    Order::sku, TreeMap::new, Collectors.summingInt(o -> o.qty() * o.price())));
orders.stream().max(Comparator.comparingInt(Order::price)).map(Order::sku).orElse("없음");
```

```text
[book, pen]
{book=27000, pen=5000}
book
```

- `Collectors.toMap`은 key가 겹치면 `IllegalStateException: Duplicate key book (attempted merging values 2 and 1)`을 낸다. 셋째 인자로 합치는 방법을 준다.
- `parallelStream()`은 기본으로 쓰지 않는다. 공용 pool인 `ForkJoinPool.commonPool()`을 나눠 쓰므로 blocking I/O를 넣으면 다른 작업까지 느려진다.
- lambda 안에서 바깥의 컬렉션을 고치지 않는다. 결과는 `collect`로 만든다.
- DB에서 할 수 있는 filter와 집계는 SQL로 한다.
- Java 24부터 **Gatherer**로 중간 연산을 직접 만들 수 있다. `windowFixed(100)`은 100개씩 묶는다.[^jep485]

**Optional**은 method의 반환 타입에만 쓴다. `get()` 대신 `orElse`, `orElseThrow`, `map`을 쓴다. 목록이 비었을 때는 `Optional<List>`가 아니라 빈 List를 돌려준다.

## 예외 처리와 try-with-resources

| 종류 | 예 | 어떻게 하나 |
|---|---|---|
| checked exception | `IOException` | 컴파일러가 처리를 강제한다 |
| unchecked exception | `IllegalArgumentException`, `NullPointerException` | 대개 버그나 잘못된 입력. 경계에서 한 번에 처리한다 |
| `Error` | `OutOfMemoryError` | 잡지 않는다 |

파일, 커넥션, stream은 **try-with-resources**로 연다. 예외가 나도 `close()`가 불린다.[^trywith]

```java
try (var c = new Conn()) {
    c.query();                    // 여기서 예외가 나고 close()에서도 예외가 나면
} catch (IllegalStateException e) {
    System.out.println(e.getMessage() + " / suppressed: " + e.getSuppressed()[0].getMessage());
}
```

```text
close
query / suppressed: close 실패
```

원래 예외가 살아남고, `close()`의 예외는 suppressed로 붙는다. 예전의 `finally { close(); }`는 원래 예외를 덮어썼다.

- 바꿔 던질 때는 원인을 넣는다: `throw new OrderException("결제 실패", e)`. 빼면 stack trace가 끊긴다.
- 빈 `catch`를 두지 않는다. 로그를 남기고 다시 던지기도 하지 않는다. 같은 오류가 두 번 찍힌다.
- `InterruptedException`을 잡으면 `Thread.currentThread().interrupt()`로 상태를 되살린다. 그래야 종료 신호가 사라지지 않는다.
- Spring의 `@Transactional`은 기본으로 unchecked exception에만 rollback한다. [Spring Boot](spring-boot.md)에서 이어진다.

## 표준 API: java.time, HttpClient, Files

**java.time**은 immutable이라 스레드 사이에 공유해도 된다.[^time] `Date`, `Calendar`, `SimpleDateFormat`은 새 코드에 쓰지 않는다.

| 타입 | 언제 |
|---|---|
| `Instant` | 일어난 시각. DB와 API에 저장할 때 |
| `ZonedDateTime` | 지역 시각과 timezone. 화면 표시, 예약 |
| `LocalDate` | 생일, 정산일처럼 날짜만 |
| `Duration` / `Period` | 시간의 길이 / 날짜의 길이 |

```java
Instant.parse("2026-12-24T15:30:00Z").atZone(ZoneId.of("Asia/Seoul"));  // 2026-12-25T00:30+09:00[Asia/Seoul]
LocalDate.of(2027, 1, 31).plusMonths(1);                               // 2027-02-28
```

`LocalDateTime`에는 timezone이 없다. "언제 일어났나"를 여기에 담으면 서버의 timezone이 바뀔 때 어긋난다.

**HttpClient**(Java 11)는 외부 라이브러리 없이 HTTP를 부른다. **timeout이 기본으로 없으므로** 반드시 준다.[^httpreq]

```java
var client = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(2)).build();   // 하나를 재사용한다
var req = HttpRequest.newBuilder(URI.create(base + "/products/1")).timeout(Duration.ofSeconds(1)).build();
var res = client.send(req, HttpResponse.BodyHandlers.ofString());
```

1초를 넘기면 `HttpTimeoutException: request timed out`이 난다.

파일은 `Path`와 `Files`로 다룬다. `Files.lines`는 큰 파일을 한 줄씩 읽는다. 파일을 연 채로 두므로 try-with-resources로 닫는다. Java 18부터 기본 인코딩은 OS와 상관없이 UTF-8이다.[^jep400]

## 동시성: ExecutorService, CompletableFuture, Lock

스레드를 직접 만들지 않고 `ExecutorService`에 작업을 맡긴다. 결과를 합칠 때는 `CompletableFuture`를 쓴다.

```java
try (var ex = Executors.newFixedThreadPool(2)) {
    var price = CompletableFuture.supplyAsync(() -> call("9000원", 300), ex);
    var stock = CompletableFuture.supplyAsync(() -> call("재고 3", 300), ex);
    price.thenCombine(stock, (p, s) -> p + ", " + s).get(1, TimeUnit.SECONDS);
}
```

300ms짜리 둘이 314ms에 끝났다. executor를 넘기지 않으면 `ForkJoinPool.commonPool()`에서 돈다.[^cf] blocking I/O라면 꼭 전용 executor를 준다.

공유하는 값을 지키는 방법은 넷이다. 스레드 4개가 10만 번씩 더한 결과(한 번 실행)가 차이를 보여 준다.

| 방법 | 결과 (기대 400,000) | 언제 |
|---|---|---|
| 그냥 `plain++` | 207,006 | 쓰지 않는다 |
| `volatile` | 173,842 | 값 하나를 알리는 flag. `++`는 지켜 주지 않는다 |
| `AtomicInteger` | 400,000 | 숫자 하나 |
| `synchronized`, `ReentrantLock` | - | 여러 값을 함께 바꿀 때. `tryLock`으로 timeout을 줄 수 있다 |

lock 두 개를 서로 다른 순서로 잡으면 **데드락(Deadlock)**이 생긴다. 항상 같은 순서로 잡는다.

**Virtual Thread**는 pool에 담지 않고 작업마다 새로 만든다. 1초 자는 작업 1만 개가 1,051ms에 끝났다. 동시 호출 수는 pool 크기 대신 `Semaphore`로 제한한다.[^vtguide]

```java
var limit = new Semaphore(10);
try (var ex = Executors.newVirtualThreadPerTaskExecutor()) {
    ex.submit(() -> { limit.acquire(); try { return callApi(); } finally { limit.release(); } });
}
```

## JVM 메모리와 GC 옵션

| 영역 | 담는 것 | 옵션 |
|---|---|---|
| Heap | 객체 | `-Xmx`, `-XX:MaxRAMPercentage` |
| Metaspace | 클래스 정보 | `-XX:MaxMetaspaceSize` |
| Thread Stack | method 호출과 지역 변수 | `-Xss` |
| Code Cache | JIT 결과 | `-XX:ReservedCodeCacheSize` |
| Direct Memory | NIO buffer | `-XX:MaxDirectMemorySize` |

GC는 처리량(throughput), pause, 메모리 중 무엇을 아낄지로 고른다.[^collectors]

| GC | 고르는 때 | 켜기 |
|---|---|---|
| G1 | 기본. 대부분의 서버 | `-XX:+UseG1GC` |
| ZGC | Heap이 크고 pause를 1ms 아래로 | `-XX:+UseZGC` |
| Parallel GC | batch처럼 처리량만 중요할 때 | `-XX:+UseParallelGC` |
| Serial GC | 아주 작은 Heap | `-XX:+UseSerialGC` |

컨테이너에서는 어떤 GC가 켜졌는지 확인한다. 메모리 1GB 컨테이너에서 JDK 25를 옵션 없이 띄우자 Serial GC와 Heap 256MB로 잡혔다. 2GB에서는 G1과 512MB였다.

```bash
java -XX:+PrintFlagsFinal -version | grep -E 'MaxHeapSize|Use.*GC '
java -Xlog:gc -XX:MaxRAMPercentage=60 -XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/dumps -jar app.jar
```

```text
[0.178s][info][gc] GC(0) Pause Young (Normal) (G1 Evacuation Pause) 18M->4M(34M) 3.365ms
```

(출력의 한 줄) GC 전 18MB, 뒤 4MB, 현재 Heap 34MB, pause 3.365ms라는 뜻이다. 옵션은 적게 준다. Heap 크기를 먼저 맞추고, GC log로 문제를 확인한 뒤 하나씩 바꾼다.

## 테스트: JUnit

**JUnit 6**이 현재 세대이고 실행에 Java 17 이상이 필요하다.[^junit]

```java
class PriceTest {
    @ParameterizedTest
    @CsvSource({"0, 9000", "10, 8100", "100, 0"})
    void 할인율을_적용한다(int percent, int expected) {
        assertEquals(expected, discount(9000, percent));
    }

    @Test
    void 범위를_벗어나면_거절한다() {
        assertThrows(IllegalArgumentException.class, () -> discount(9000, 101));
    }
}
```

```text
│  └─ PriceTest ✔
│     ├─ 범위를_벗어나면_거절한다() ✔
│     └─ 할인율을_적용한다(int, int) ✔
│        ├─ [1] "0", "9000" ✔
│        ├─ [2] "10", "8100" ✔
│        └─ [3] "100", "0" ✔
```

- JUnit은 기본으로 test method마다 새 instance를 만든다. field가 테스트 사이에 공유되지 않는다. `static`은 공유된다.
- 시간은 `Clock`을 주입해 고정한다. `Instant.now()`를 바로 부르면 재현할 수 없다.
- 외부 의존은 Mockito로 바꾸고, DB는 Testcontainers로 진짜를 띄운다. 모두 mock으로 바꾸면 mock을 테스트하게 된다.
- 동시성 버그는 한 번 통과했다고 믿지 않는다. 여러 스레드로 반복 실행하고, 공유 상태를 없애는 설계를 먼저 한다.

fixture, mock, assertion 라이브러리는 [JUnit과 Mockito](junit-mockito.md)에서 이어진다.

## 진단: jcmd, Thread Dump, Heap Dump, JFR

실행 중인 JVM은 `jcmd` 하나로 거의 다 볼 수 있다.[^jcmd]

| 증상 | 명령 | 무엇을 보나 |
|---|---|---|
| 응답이 없다 | `jcmd PID Thread.print` | `BLOCKED` 스레드, 같은 곳에서 기다리는 스레드들 |
| Heap이 는다 | `jcmd PID GC.class_histogram` | 어떤 class가 많은가 |
| 누가 붙잡나 | `jcmd PID GC.heap_dump /tmp/h.hprof` | Eclipse MAT로 열어 GC root까지의 경로 |
| CPU가 높다 | `jcmd PID JFR.start duration=60s filename=/tmp/a.jfr` | JDK Mission Control로 열어 hot method |
| 컨테이너가 죽는다 | `jcmd PID VM.native_memory` | Heap 밖의 사용량. `-XX:NativeMemoryTracking=summary`로 띄워야 한다 |

데드락은 thread dump가 바로 알려 준다.

```text
Found one Java-level deadlock:
=============================
"order-1":
  waiting to lock monitor 0x0000ffff280023a0 (object 0x00000000e1f17c68, a java.lang.Object),
  which is held by "order-2"
```

- thread dump는 몇 초 간격으로 3번 뜬다. 계속 같은 줄에 있는 스레드가 범인이다.
- Virtual Thread까지 보려면 `jcmd PID Thread.dump_to_file -format=json /tmp/t.json`을 쓴다.[^vtguide]
- heap dump에는 비밀번호와 개인정보가 그대로 들어 있다. 뜨는 동안 애플리케이션도 멈춘다. 접근을 제한하고 다 본 뒤 지운다.
- **JFR(JDK Flight Recorder)**은 JVM에 들어 있는 event 기록기다. 미리 켜 두면 장애 순간을 나중에 볼 수 있다.[^jfr]
- runtime 이미지가 JRE면 `jcmd`가 없을 수 있다. 진단 방법을 배포 전에 정해 둔다.

## 보안: Deserialization, Injection, 의존성

| 위험 | 안전한 방법 |
|---|---|
| `ObjectInputStream`으로 외부 데이터 읽기 | JSON처럼 데이터만 담는 형식을 쓴다. 신뢰할 수 없는 데이터의 deserialization은 그 자체로 위험하다[^secguide] |
| SQL 문자열 이어 붙이기 | `PreparedStatement`나 [JPA](jpa-hibernate.md)의 parameter binding |
| 사용자 입력으로 `Path` 만들기 | `resolve` 뒤 `normalize`하고, 허용한 폴더로 시작하는지 확인한다(path traversal) |
| XML parser의 외부 entity | DTD를 끈다(XXE) |
| `Random`으로 token 만들기 | `SecureRandom` |

```java
Path root = Path.of("/data/upload").toRealPath();
Path file = root.resolve(name).normalize();
if (!file.startsWith(root)) throw new IllegalArgumentException("path");
```

Java serialization을 없앨 수 없다면 **serialization filter**(`ObjectInputFilter`)로 허용할 class만 적는다.[^serfilter]

실제 사고는 직접 쓴 코드보다 의존성에서 많이 난다. 2021년의 Log4Shell은 로그 라이브러리의 취약점이었다. JDK와 라이브러리의 security patch를 분기마다 올리고 자동 검사를 둔다. [의존성 보안](../concepts/dependency-security.md)과 [Spring Security](spring-security.md)에서 이어진다.

## LTS와 버전별 변화

| 버전 | 나온 때 | 실무에서 달라진 것 |
|---|---|---|
| 8 LTS | 2014-03 | lambda, Stream, Optional, java.time |
| 11 LTS | 2018-09 | HttpClient, `var`(10), module system(9) |
| 17 LTS | 2021-09 | record(16)[^jep395], sealed(17)[^jep409], text block(15) |
| 21 LTS | 2023-09 | Virtual Thread[^jep444], record pattern, `switch` pattern matching |
| 25 LTS | 2025-09 | pinning 해소(24), Scoped Value[^jep506], AOT cache |
| 26, 27 | 2026-03, 2026-09 | HttpClient의 HTTP/3(26)[^jep517], G1과 compact object header 기본(27) |

날짜와 지원 기간은 Oracle의 roadmap 기준이다. 25는 2030년 9월까지 Premier Support다.[^roadmap] 다른 배포판은 기간이 다르니 쓰는 배포판의 표를 본다.

올리는 순서는 이렇다.

1. build tool, framework, bytecode를 만지는 라이브러리(Lombok, Mockito, Byte Buddy)의 지원 범위를 확인하고 먼저 올린다.
2. **runtime만** 새 버전으로 바꿔 테스트한다. 컴파일 target은 그대로 둔다.
3. `jdeprscan`과 `jdeps --jdk-internals`로 제거될 API와 내부 API 사용을 찾는다.
4. 제거된 JVM 옵션을 지운다. 모르는 옵션이 있으면 JVM이 뜨지 않는다.
5. GC와 메모리 지표를 비교한 뒤 새 문법을 쓰기 시작한다.

**preview** 기능은 다음 버전에서 바뀔 수 있다. `--enable-preview`가 필요한 것은 운영에 쓰지 않는다. Structured Concurrency는 27에서도 preview다.[^jdk27]

## 더 깊이

- **Java Memory Model**: `volatile`과 `synchronized`가 보장하는 happens-before 관계. [언어 명세 17장](https://docs.oracle.com/javase/specs/jls/se25/html/jls-17.html)
- **Reflection과 Annotation**: Spring이 class를 읽어 동작을 만드는 원리. [dev.java](https://dev.java/learn/reflection/)
- **JMH**: warm-up과 최적화를 고려한 microbenchmark 도구. [OpenJDK](https://openjdk.org/projects/code-tools/jmh/)
- **Structured Concurrency**: 여러 작업을 한 단위로 묶어 함께 취소하는 preview API. [JEP 505](https://openjdk.org/jeps/505)
- **GC tuning**: collector별 동작과 옵션. [공식 guide](https://docs.oracle.com/en/java/javase/25/gctuning/)
- **jlink**: 필요한 module만 담은 runtime image 만들기. [공식 문서](https://docs.oracle.com/en/java/javase/25/docs/specs/man/jlink.html)

# 면접 질문

## Java 애플리케이션이 메모리 문제로 죽었습니다. 어떻게 보나요?

먼저 `OutOfMemoryError`가 로그에 있는지 본다. 있으면 JVM이 스스로 알린 것이다. heap dump를 열어 어떤 객체가 가득한지, 어느 GC root가 붙잡고 있는지 본다. 제거하지 않는 `static Map`이나 크기 제한 없는 캐시가 흔하다.

없는데 프로세스가 사라졌다면 컨테이너의 memory limit을 넘어 OOM Killed됐을 가능성이 크다. `-Xmx`는 Heap만 제한한다. Heap을 limit보다 넉넉히 작게 잡고, Heap 밖의 사용량을 Native Memory Tracking(NMT)으로 확인한다.[^nmt]

Heap을 늘리는 것은 원인을 본 다음이다. memory leak이라면 늘려도 죽는 날짜만 미뤄진다.

## GC는 어떻게 동작하나요?

GC root(Stack의 변수, static field)에서 시작해 reference를 따라 닿는 객체를 살아 있다고 보고 나머지를 회수한다. 객체 대부분은 금방 버려지므로 Young Generation을 자주 회수하고, 살아남은 것만 Old Generation으로 옮긴다.[^gc]

throughput, pause, 메모리 사이의 트레이드오프다. 보통은 G1을 그대로 쓰고, pause가 문제라는 것을 **GC log로 확인한 뒤에** ZGC와 비교한다. ZGC는 pause가 짧은 대신 CPU와 메모리를 더 쓰는 편이다. (추론)

## Virtual Thread를 쓰면 빨라지나요?

요청 하나의 latency가 줄지는 않는다. **동시에 처리하는 요청 수, 즉 throughput이 늘어난다.** DB나 외부 API를 기다리는 blocking I/O가 많을 때 효과가 있고, CPU bound면 소용없다.[^jep444]

켜고 나면 병목이 옮겨 간다. 스레드 200개가 막아 주던 것이 사라져 DB 커넥션 풀이나 상대 서버로 몰린다. `Semaphore`로 동시 호출 수를 따로 제한한다. 21에서는 `synchronized` 안에서 blocking되면 carrier thread가 pinning되니 24 이상이 좋다.[^jep491]

## Spring Bean에 상태를 두면 왜 안 되나요?

Bean은 기본이 singleton이라 객체 하나를 여러 스레드가 공유한다. Spring 문서도 stateless면 singleton, stateful이면 prototype scope를 권한다.[^scopes] 요청마다 다른 값을 field에 두면 다른 사용자의 값이 섞인다.

`count++`도 읽기, 더하기, 쓰기 세 동작이라 thread-safe하지 않다. `volatile`은 visibility(최신 값이 보임)만 보장하고 atomicity는 보장하지 않는다. `AtomicInteger`나 `ConcurrentHashMap.merge`를 쓰고, 서버가 여럿이면 메모리에서 푸는 것 자체를 포기하고 DB에 맡긴다.

## Java 버전은 어떻게 고르나요?

운영은 LTS를 고른다. 새로 시작하면 25다. framework가 지원하는 범위를 먼저 확인한다. Spring Boot 4는 17 이상이면 된다.[^boot-req]

올릴 때는 테스트를 새 버전으로 먼저 돌리고, bytecode를 만지는 라이브러리부터 올린다. 코드의 새 문법은 나중에 천천히 써도 된다. runtime만 올려도 GC와 startup의 개선을 받는다.

# 최신 동향

- **Compact Object Headers가 기본**: 2026년 9월의 JDK 27부터 객체 header를 줄이는 기능이 기본으로 켜진다.[^jep534] 25에서 정식 옵션이 됐을 때 한 benchmark는 Heap을 22% 덜 썼다.[^jep519]
- **모든 환경에서 G1**: 27부터 기본 GC는 항상 G1이다.[^jep523] 그 전에는 CPU가 하나거나 메모리가 1,792MB보다 작으면 Serial GC였다. 작은 컨테이너의 메모리 사용이 달라질 수 있어 확인이 필요하다. (추론)
- **AOT cache로 startup 단축**: 2025년 3월의 24에 들어온 AOT cache는 예제 애플리케이션의 startup을 4.5초에서 2.6초로 줄였다.[^jep483] 25에서 명령이 간단해졌다.[^jep514]
- **Virtual Thread의 pinning 해소**: 24부터 `synchronized` 안에서 blocking되어도 carrier thread를 붙잡지 않는다.[^jep491] 이 변화가 든 첫 LTS가 25다. 최신 버전은 27이다.[^jdk27]

# 이어지는 레슨

## 먼저

- [요청 한 번의 여정](../concepts/request-journey.md): 서버가 요청을 받는 자리

## 다음

- [Spring Boot](spring-boot.md): Java로 웹 서버를 만드는 framework
- [JPA와 Hibernate](jpa-hibernate.md): 객체와 table을 잇는 방법
- [커넥션 풀](../concepts/connection-pool.md): 스레드를 늘리면 다음으로 막히는 곳
- [중복 저장 막기](../concepts/duplicate-save.md): 동시 요청을 DB에서 막는 방법
- [Redis](redis.md): 여러 서버가 공유할 값을 두는 곳
- [Python](python.md): 같은 I/O 대기 문제를 다르게 푸는 언어
- [Gradle](gradle.md): 의존성과 build를 관리하는 도구
- [JUnit과 Mockito](junit-mockito.md): Java 코드를 테스트하는 방법
- [Lombok과 Jackson](lombok-jackson.md): boilerplate를 줄이고 JSON을 객체로 바꾸는 방법
- [전자정부 표준프레임워크](egovframe.md): checked exception이 rollback되지 않는 실제 사례

[^gc]: Oracle: Garbage Collector Implementation
[^g1]: Oracle: Garbage-First (G1) Garbage Collector
[^zgc]: Oracle: The Z Garbage Collector
[^nmt]: Oracle: Diagnostic Tools (Native Memory Tracking)
[^java-opt]: Oracle: The java Command
[^tomcat]: Apache Tomcat 11: The HTTP Connector
[^jep444]: JEP 444: Virtual Threads
[^jep491]: JEP 491: Synchronize Virtual Threads without Pinning
[^jep523]: JEP 523: Make G1 the Default Garbage Collector in All Environments
[^jep534]: JEP 534: Compact Object Headers by Default
[^jep519]: JEP 519: Compact Object Headers
[^jep483]: JEP 483: Ahead-of-Time Class Loading & Linking
[^jep514]: JEP 514: Ahead-of-Time Command-Line Ergonomics
[^boot-req]: Spring Boot: System Requirements
[^scopes]: Spring Framework: Bean Scopes
[^roadmap]: Oracle: Java SE Support Roadmap
[^jdk27]: OpenJDK: JDK 27
[^jep512]: JEP 512: Compact Source Files and Instance Main Methods
[^jep261]: JEP 261: Module System
[^integer]: Java SE 25 API: Integer
[^bigdec]: Java SE 25 API: BigDecimal
[^string]: Java SE 25 API: String
[^hashmap]: Java SE 25 API: HashMap
[^generics]: Java Tutorials: Generics
[^jep395]: JEP 395: Records
[^jep440]: JEP 440: Record Patterns
[^jep456]: JEP 456: Unnamed Variables & Patterns
[^object]: Java SE 25 API: Object
[^stream]: Java SE 25 API: java.util.stream
[^jep485]: JEP 485: Stream Gatherers
[^trywith]: Java Tutorials: The try-with-resources Statement
[^time]: Java SE 25 API: java.time
[^httpreq]: Java SE 25 API: HttpRequest.Builder
[^jep400]: JEP 400: UTF-8 by Default
[^cf]: Java SE 25 API: CompletableFuture
[^vtguide]: Oracle: Virtual Threads (Core Libraries)
[^collectors]: Oracle: Available Collectors
[^junit]: JUnit User Guide
[^jcmd]: Oracle: The jcmd Command
[^jfr]: Oracle: The jfr Command
[^secguide]: Oracle: Secure Coding Guidelines for Java SE
[^serfilter]: Oracle: Serialization Filtering
[^jep409]: JEP 409: Sealed Classes
[^jep506]: JEP 506: Scoped Values
[^jep517]: JEP 517: HTTP/3 for the HTTP Client API
