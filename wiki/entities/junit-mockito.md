---
type: Entity
title: JUnit과 Mockito
description: Java 테스트를 쓰고 실행하는 도구. Unit·Integration·E2E test 나누기, test lifecycle, Test Double과 over-mocking, flaky test, Testcontainers, coverage와 mutation testing까지.
tags: [junit, mockito, testing, java, backend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: junit-mockito.lesson.json
sources:
  - id: overview
    resource: https://docs.junit.org/current/overview.html
    title: "JUnit User Guide: Overview"
  - id: lifecycle
    resource: https://docs.junit.org/current/writing-tests/test-instance-lifecycle.html
    title: "JUnit User Guide: Test Instance Lifecycle"
  - id: annot
    resource: https://docs.junit.org/current/writing-tests/annotations.html
    title: "JUnit User Guide: Annotations"
  - id: order
    resource: https://docs.junit.org/current/writing-tests/test-execution-order.html
    title: "JUnit User Guide: Test Execution Order"
  - id: param
    resource: https://docs.junit.org/current/writing-tests/parameterized-classes-and-tests.html
    title: "JUnit User Guide: Parameterized Classes and Tests"
  - id: nested
    resource: https://docs.junit.org/current/writing-tests/nested-tests.html
    title: "JUnit User Guide: Nested Tests"
  - id: assertions
    resource: https://docs.junit.org/current/writing-tests/assertions.html
    title: "JUnit User Guide: Assertions"
  - id: parallel
    resource: https://docs.junit.org/current/writing-tests/parallel-execution.html
    title: "JUnit User Guide: Parallel Execution"
  - id: timeouts
    resource: https://docs.junit.org/current/writing-tests/timeouts.html
    title: "JUnit User Guide: Timeouts"
  - id: ext
    resource: https://docs.junit.org/current/extensions/registering-extensions.html
    title: "JUnit User Guide: Registering Extensions"
  - id: store
    resource: https://docs.junit.org/current/extensions/keeping-state-in-extensions.html
    title: "JUnit User Guide: Keeping State in Extensions"
  - id: build
    resource: https://docs.junit.org/current/running-tests/build-support.html
    title: "JUnit User Guide: Build Support"
  - id: mig4
    resource: https://docs.junit.org/current/migrating-from-junit4.html
    title: "JUnit User Guide: Migrating from JUnit 4"
  - id: rel60
    resource: https://docs.junit.org/6.0.0/release-notes.html
    title: "JUnit 6.0.0 Release Notes"
  - id: rel61
    resource: https://docs.junit.org/current/release-notes.html
    title: "JUnit 6.1 Release Notes"
  - id: mockito
    resource: https://javadoc.io/static/org.mockito/mockito-core/5.25.0/org.mockito/org/mockito/Mockito.html
    title: "Mockito 5.25.0: Mockito API"
  - id: strict
    resource: https://javadoc.io/static/org.mockito/mockito-core/5.25.0/org.mockito/org/mockito/quality/Strictness.html
    title: "Mockito 5.25.0: Strictness"
  - id: bdd
    resource: https://javadoc.io/static/org.mockito/mockito-core/5.25.0/org.mockito/org/mockito/BDDMockito.html
    title: "Mockito 5.25.0: BDDMockito"
  - id: goodtests
    resource: https://github.com/mockito/mockito/wiki/How-to-write-good-tests
    title: "Mockito Wiki: How to write good tests"
  - id: mrel
    resource: https://github.com/mockito/mockito/releases
    title: "Mockito: GitHub releases"
  - id: mk5
    resource: https://github.com/mockito/mockito/releases/tag/v5.0.0
    title: "Mockito 5.0.0 Release Notes"
  - id: jep451
    resource: https://openjdk.org/jeps/451
    title: "JEP 451: Prepare to Disallow the Dynamic Loading of Agents"
  - id: pyramid
    resource: https://martinfowler.com/bliki/TestPyramid.html
    title: "Martin Fowler: Test Pyramid"
  - id: double
    resource: https://martinfowler.com/bliki/TestDouble.html
    title: "Martin Fowler: Test Double"
  - id: flaky
    resource: https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html
    title: "Google Testing Blog: Flaky Tests at Google"
  - id: clock
    resource: https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/time/Clock.html
    title: "Java SE 25 API: Clock"
  - id: await
    resource: https://github.com/awaitility/awaitility/wiki/Usage
    title: "Awaitility: Usage"
  - id: assertj
    resource: https://assertj.github.io/doc/
    title: "AssertJ: Documentation"
  - id: tcjupiter
    resource: https://java.testcontainers.org/test_framework_integration/junit_5/
    title: "Testcontainers: JUnit 5 integration"
  - id: tcpg
    resource: https://java.testcontainers.org/modules/databases/postgres/
    title: "Testcontainers: Postgres Module"
  - id: tcsingle
    resource: https://java.testcontainers.org/test_framework_integration/manual_lifecycle_control/
    title: "Testcontainers: Manual container lifecycle control"
  - id: tcreuse
    resource: https://java.testcontainers.org/features/reuse/
    title: "Testcontainers: Reusable Containers"
  - id: tc2
    resource: https://github.com/testcontainers/testcontainers-java/releases/tag/2.0.0
    title: "Testcontainers 2.0.0 Release Notes"
  - id: arch
    resource: https://www.archunit.org/userguide/html/000_Index.html
    title: "ArchUnit User Guide"
  - id: jacoco
    resource: https://www.jacoco.org/jacoco/trunk/doc/counters.html
    title: "JaCoCo: Coverage Counters"
  - id: jacocorel
    resource: https://www.jacoco.org/jacoco/trunk/doc/changes.html
    title: "JaCoCo: Change History"
  - id: pit
    resource: https://pitest.org/
    title: "PIT: Mutation Testing"
  - id: gtest
    resource: https://docs.gradle.org/current/userguide/java_testing.html
    title: "Gradle: Testing in Java & JVM projects"
---

# 한 줄 정의

JUnit은 Java 테스트를 찾아 실행하고 결과를 알려 주는 테스트 프레임워크이고, Mockito는 DB나 메일 서버처럼 함께 돌리기 어려운 상대를 대신할 mock 객체를 만들어 주는 라이브러리다.

# 핵심 용어

- **Unit test**: 메모리 안에서 class 몇 개만 돌리는 테스트. 빠르고 원인을 찾기 쉽다.
- **Integration test**: 내 코드와 진짜 DB, HTTP 서버를 함께 돌리는 테스트.
- **E2E(End-to-End) test**: 화면이나 API부터 DB까지 전체를 도는 테스트.
- **Test Lifecycle**: 테스트 인스턴스를 만들고 `@BeforeEach`, `@Test`, `@AfterEach`를 부르는 순서.
- **Test Double**: 테스트에서 진짜 대신 쓰는 객체를 모두 부르는 말. stub, mock, fake, spy, dummy가 있다.
- **Stub**: 정해 둔 값을 돌려주는 Test Double. 값을 정하는 일을 stubbing이라 한다.
- **Mock**: 어떻게 불려야 하는지를 확인하는 Test Double.
- **Flaky Test**: 코드가 같은데 통과하기도 하고 실패하기도 하는 테스트.
- **Fixture**: 테스트에 필요한 데이터와 객체를 준비해 둔 것.
- **Mutation Testing**: 코드를 일부러 조금씩 망가뜨리고 테스트가 잡아내는지 보는 방법.

# 외워둘 숫자

- JUnit 6의 최소 Java 버전: 17[^rel60]
- 기본 test instance lifecycle: `PER_METHOD`(method마다 새 인스턴스)[^lifecycle]
- JUnit의 parallel execution: 기본은 꺼짐. 스레드 하나로 차례로 실행[^parallel]
- Gradle `maxParallelForks`: 기본 1, `forkEvery`: 기본 0(process를 새로 띄우지 않음)[^gtest]
- 최신 버전: JUnit 6.1.3, Mockito 5.25.0 (2026년 12월 기준)[^rel61][^mrel]
- Google의 flaky 비율: 전체 테스트 실행의 약 1.5%(2016년 글)[^flaky]

# 전체 정리

## 시작하기: 의존성과 첫 테스트

테스트 코드는 `src/test/java`에 둔다. 운영 jar에는 들어가지 않는다.

```kotlin
dependencies {
    testImplementation(platform("org.junit:junit-bom:6.1.3"))
    testImplementation("org.junit.jupiter:junit-jupiter")
    testRuntimeOnly("org.junit.platform:junit-platform-launcher")
    testImplementation("org.mockito:mockito-junit-jupiter:5.25.0")
    testImplementation("org.assertj:assertj-core:3.27.7")
}

tasks.test { useJUnitPlatform() }
```

BOM을 쓰면 JUnit module의 버전을 하나로 맞춘다.[^build] Spring Boot라면 `spring-boot-starter-test`가 JUnit, Mockito, AssertJ를 모두 가져오므로 버전을 적지 않는다.

```java
class CouponTest {
    @Test void 만원_이상이면_천원을_깎는다() {
        var coupon = new Coupon(LocalDate.MAX);        // given: 준비
        int price = coupon.discount(20_000);           // when: 실행
        assertThat(price).isEqualTo(19_000);           // then: 확인
    }
}
```

준비, 실행, 확인의 세 토막으로 나누는 방식을 **Given-When-Then**이라고 한다(Arrange-Act-Assert도 같은 뜻이다). `when`이 여러 번 나오면 테스트를 나눈다.

실행은 `./gradlew test --tests 'CouponTest'`다. 실패하면 `build/reports/tests/test/index.html`에 결과가 남는다.

## JUnit의 구조: Platform, Jupiter, Vintage

JUnit은 세 부분으로 되어 있다.[^overview]

| 부분 | 맡은 일 |
|---|---|
| **Platform** | 테스트를 찾고 실행하는 바탕. Gradle과 IDE가 여기에 연결된다 |
| **Jupiter** | `@Test`, `@BeforeEach` 같은 문법과 그것을 실행하는 engine |
| **Vintage** | JUnit 3, 4 테스트를 돌리는 engine. deprecated다[^mig4] |

나뉘어 있어서 다른 도구도 같은 Platform 위에서 돈다. ArchUnit과 Cucumber가 자기 engine을 갖고 있다.

| JUnit 4 | Jupiter (5, 6) |
|---|---|
| `@Before`, `@After` | `@BeforeEach`, `@AfterEach` |
| `@BeforeClass`, `@AfterClass` | `@BeforeAll`, `@AfterAll` |
| `@Ignore` | `@Disabled` |
| `@RunWith`, `@Rule` | `@ExtendWith` |
| `@Test(expected = ...)` | `assertThrows(...)` |
| `org.junit.Test` | `org.junit.jupiter.api.Test` |

`org.junit.Test`를 잘못 import하면 Jupiter는 그 method를 테스트로 보지 않는다. 오류 없이 **실행되지 않으므로** 옮길 때 꼭 확인한다.

5에서 6으로 가는 일은 훨씬 작다. Java 17 이상이 필요하고, 오래 deprecated였던 API가 빠졌다. Platform, Jupiter, Vintage의 버전 번호가 하나로 합쳐졌다.[^rel60]

## Lifecycle과 자주 쓰는 annotation

method마다 새 인스턴스를 만드는 원리는 앞 단계에서 봤다. 자주 쓰는 annotation은 이렇다.[^annot]

| Annotation | 하는 일 |
|---|---|
| `@BeforeEach`, `@AfterEach` | 테스트마다 앞뒤로 실행 |
| `@BeforeAll`, `@AfterAll` | class에서 한 번. `static` method |
| `@DisplayName` | 결과에 보일 이름 |
| `@Tag("slow")` | 골라 실행하기 위한 꼬리표 |
| `@Disabled("이유")` | 잠시 끈다. 이유와 이슈 번호를 적는다 |
| `@EnabledOnOs`, `@EnabledIfEnvironmentVariable` | 조건이 맞을 때만 실행 |
| `@Timeout(5)` | 5초를 넘기면 실패 |
| `@TempDir` | 테스트용 임시 폴더. 끝나면 지운다 |

```java
@Test void csv를_저장한다(@TempDir Path dir) throws IOException {
    Files.writeString(dir.resolve("a.csv"), "id");
    assertThat(dir.resolve("a.csv")).hasContent("id");
}
```

- `@TestInstance(PER_CLASS)`를 붙이면 인스턴스 하나를 함께 쓴다. `@BeforeAll`을 `static` 없이 쓸 수 있는 대신, 필드의 값을 직접 되돌려야 한다.[^lifecycle]
- 실행 순서는 정해져 있지만 **일부러 알아보기 어렵게** 되어 있다.[^order] 순서에 기대지 말라는 뜻이다. `@TestMethodOrder`는 단계가 이어지는 Integration test에만 쓴다.
- `@BeforeEach`에 너무 많이 넣으면 테스트 하나를 읽을 때 위로 올라가야 한다. 그 테스트에 중요한 값은 테스트 안에 적는다.

## Assertion: JUnit과 AssertJ

확인은 실패했을 때의 **메시지**가 얼마나 도움이 되는지로 고른다. JUnit에도 `assertEquals`가 있지만 많은 프로젝트가 **AssertJ**를 쓴다.[^assertj] Spring Boot도 함께 넣어 준다.

```java
assertThat(orders).extracting(Order::member)
        .containsExactlyInAnyOrder("kim", "park");
```

```text
Expecting actual:
  ["kim", "lee"]
to contain exactly in any order:
  ["kim", "park"]
elements not found:
  ["park"]
and elements not expected:
  ["lee"]
(줄인 출력)
```

같은 것을 `assertEquals`로 하면 `expected: <[kim, park]> but was: <[kim, lee]>`만 나온다. 목록이 길면 차이를 눈으로 찾아야 한다.

| 확인할 것 | AssertJ |
|---|---|
| exception | `assertThatThrownBy(() -> ...).isInstanceOf(...).hasMessageContaining(...)` |
| field별 비교 | `assertThat(a).usingRecursiveComparison().ignoringFields("id").isEqualTo(b)` |
| 여러 개를 한 번에 | `assertSoftly(s -> { s.assertThat(...); ... })` |
| `BigDecimal` | `isEqualByComparingTo("1000")` |

- 보통은 첫 확인에서 멈춘다. `assertSoftly`나 JUnit의 `assertAll`은 끝까지 확인하고 실패를 모아 보여 준다.[^assertions]
- `assertTrue(list.contains(x))`는 실패해도 `expected: <true> but was: <false>`뿐이라 피한다.
- `BigDecimal`의 `equals`는 `1.0`과 `1.00`을 다르다고 본다. `isEqualByComparingTo`를 쓴다.

## @ParameterizedTest와 @Nested

입력만 다른 테스트를 복사하지 않는다. **@ParameterizedTest**는 한 method를 값마다 한 번씩 실행한다.[^param]

```java
@DisplayName("배송비")
class DeliveryFeeTest {
    @ParameterizedTest(name = "{0}원 → {1}원")
    @CsvSource({ "0, 3000", "29999, 32999", "30000, 30000" })
    void 배송비(int price, int expected) {
        var service = new OrderService(new MemoryRepository(), (to, text) -> {});
        assertThat(service.place(1, "kim", price).price()).isEqualTo(expected);
    }
}
```

29,999원과 30,000원처럼 결과가 갈리는 **경곗값**을 넣는 것이 핵심이다. 버그는 대개 `>`와 `>=` 사이에 있다.

| Source | 쓰임 |
|---|---|
| `@ValueSource` | 값 하나짜리 |
| `@CsvSource` | 입력과 기댓값의 짝 |
| `@EnumSource` | enum 값 전부 |
| `@MethodSource` | 객체를 넘길 때. `Stream`을 돌려주는 static method |
| `@NullAndEmptySource` | `null`과 빈 문자열 |

**@Nested**는 inner class로 상황을 묶는다. 결과가 "배송비 > 같은 주문을 두 번 넣으면 > 마지막 값이 남는다"처럼 문장으로 읽힌다. 바깥 class의 `@BeforeEach`가 먼저 실행된다. inner class여야 하므로 `static`을 붙이지 않는다.[^nested]

한 method 안에서 `if`로 갈라야 할 만큼 경우가 다르면 parameter로 묶지 말고 테스트를 나눈다.

## Mockito 기본: stubbing과 verify

Test Double의 종류와 over-mocking은 앞 단계에서 봤다. 코드로는 이렇게 쓴다.[^mockito]

```java
@ExtendWith(MockitoExtension.class)
class OrderServiceTest {
    @Mock OrderRepository repository;
    @Mock Mailer mailer;
    @InjectMocks OrderService service;
}
```

| 하고 싶은 것 | 코드 |
|---|---|
| 값을 돌려준다 | `when(repository.findById(1)).thenReturn(Optional.of(order))` |
| exception을 던진다 | `when(...).thenThrow(new IllegalStateException())` |
| `void` method가 던진다 | `doThrow(new IllegalStateException()).when(mailer).send(any(), any())` |
| 부를 때마다 다르게 | `when(...).thenReturn(a, b)` |
| 불렸는지 확인 | `verify(mailer).send("kim", "...")` |
| 불리지 않았는지 확인 | `verify(mailer, never()).send(any(), any())` |

**Spy**에는 함정이 있다. `when(spy.get(0))`은 괄호 안의 진짜 method를 먼저 실행한다. 빈 list라면 `IndexOutOfBoundsException`이 난다. `doReturn("x").when(spy).get(0)`으로 쓴다.[^mockito]

- `@InjectMocks`는 생성자로 넣지 못하면 조용히 넘어가 필드가 `null`인 채 남을 수 있다. 생성자가 하나면 `new OrderService(repository, mailer)`로 직접 만드는 편이 분명하다.
- `List`, `Order` 같은 값 객체는 mock하지 않는다. 진짜를 만드는 것이 더 쉽다.[^goodtests]
- mock이 mock을 돌려주게 해야 한다면 설계가 너무 깊이 얽혀 있다는 신호다.

## Mockito 더 쓰기: strict stubs, ArgumentCaptor, BDDMockito

**strict stubs**는 정해 놓고 쓰지 않은 stub이 있으면 테스트를 실패시키는 설정이다. `MockitoExtension`의 기본값이다.[^strict]

```text
UnnecessaryStubbingException:
Unnecessary stubbings detected.
Clean & maintainable test code requires zero unnecessary code.
Following stubbings are unnecessary (click to navigate to relevant line of code):
  1. -> at shop.OrderServiceTest.unusedStub(OrderServiceTest.java:25)
(줄인 출력)
```

귀찮다고 class 전체를 `LENIENT`로 바꾸지 않는다. 복사해 온 stub이나, 코드가 바뀌어 더는 부르지 않는 stub을 알려 주는 고마운 오류다. 공통 준비 코드의 하나만 `lenient().when(...)`으로 푼다.

**ArgumentCaptor**는 넘어간 객체를 붙잡아 자세히 본다.

```java
@Captor ArgumentCaptor<Order> saved;

verify(repository).save(saved.capture());
assertThat(saved.getValue().price()).isEqualTo(23_000);
```

**BDDMockito**는 같은 기능을 `given`, `willReturn`, `then`이라는 이름으로 쓴다. `when`이라는 말이 "실행" 토막과 헷갈리지 않는다.[^bdd]

```java
given(repository.findById(1)).willReturn(Optional.of(order));
then(mailer).should().send(any(), any());
```

**static mock**은 `try (var mocked = mockStatic(LocalDate.class))`처럼 block 안에서만 쓴다. 그 스레드에서만 바뀐다.[^mockito] 레거시를 고치기 전의 임시방편으로만 쓴다. 새 코드라면 `Clock`처럼 주입하는 쪽이 낫다.

**agent 설정**: Mockito 5는 inline mock maker가 기본이라 `final` class도 mock할 수 있다.[^mk5] 이 방식은 실행 중인 JVM에 Java agent를 붙인다. JDK 21부터 경고가 나오고 앞으로 막힐 예정이다.[^jep451] `mockito-core`를 `-javaagent`로 미리 지정하면 없어진다.

```kotlin
val mockitoAgent = configurations.create("mockitoAgent")
dependencies { mockitoAgent("org.mockito:mockito-core:5.25.0") { isTransitive = false } }
tasks.test { jvmArgs("-javaagent:${mockitoAgent.asPath}") }
```

## Extension

여러 테스트에 되풀이되는 준비와 정리를 **Extension**으로 빼낸다. `MockitoExtension`과 Spring의 `SpringExtension`이 모두 Extension이다. 상속과 달리 여러 개를 함께 쓸 수 있다.

```java
public class SlowTestExtension implements BeforeTestExecutionCallback, AfterTestExecutionCallback {
    private static final Namespace NS = Namespace.create(SlowTestExtension.class);

    @Override public void beforeTestExecution(ExtensionContext context) {
        context.getStore(NS).put("start", System.nanoTime());
    }

    @Override public void afterTestExecution(ExtensionContext context) {
        long ms = (System.nanoTime() - context.getStore(NS).remove("start", long.class)) / 1_000_000;
        if (ms > 100) System.out.println("느린 테스트: " + context.getDisplayName() + " " + ms + "ms");
    }
}
```

`@ExtendWith(SlowTestExtension.class)`를 붙이고 돌리면 이렇게 나온다.

```text
느린 테스트: slow() 153ms
느린 테스트: async() 350ms
```

| Interface | 끼어드는 곳 |
|---|---|
| `BeforeEachCallback`, `AfterEachCallback` | 테스트마다 앞뒤 |
| `ParameterResolver` | 테스트 method의 parameter에 값을 넣는다 |
| `ExecutionCondition` | 실행할지 말지 정한다 |
| `TestWatcher` | 통과, 실패 뒤에 알린다 |

- 값은 필드가 아니라 `ExtensionContext.Store`에 둔다. Extension 인스턴스는 여러 테스트가 함께 쓴다.[^store]
- 설정값이 필요하면 `@ExtendWith` 대신 `@RegisterExtension` 필드로 객체를 만들어 넘긴다.[^ext]

## 병렬 실행, 격리, timeout

JUnit은 기본으로 하나씩 실행한다. 테스트가 서로 독립적이면 함께 돌려 시간을 줄인다.[^parallel]

```properties
# src/test/resources/junit-platform.properties
junit.jupiter.execution.parallel.enabled = true
junit.jupiter.execution.parallel.mode.default = concurrent
```

1초씩 자는 테스트 4개가 4.07초에서 1.10초로 줄었다(11코어 컨테이너에서 잰 값).

| 방법 | 나누는 단위 | 특징 |
|---|---|---|
| JUnit parallel | 같은 JVM 안의 스레드 | 가볍다. `static` 필드와 system property를 함께 쓴다 |
| Gradle `maxParallelForks` | test class를 여러 process에 | `static`은 나뉜다. 포트, DB, 파일은 여전히 함께 쓴다 |

켜자마자 깨지는 테스트는 원래 격리가 안 된 테스트다.

- 공유 자원을 쓰는 테스트에는 `@ResourceLock("orders-table")`을 붙인다. 같은 이름끼리는 동시에 돌지 않는다.
- 바꾸기 어려운 class는 `@Execution(SAME_THREAD)`로 뺀다.
- 포트는 고정하지 않는다. 빈 포트를 받는다.
- 비동기는 `Thread.sleep` 대신 Awaitility로 조건을 기다린다.[^await]

```java
await().atMost(Duration.ofSeconds(2))
       .untilAsserted(() -> assertThat(outbox).containsExactly("mail"));
```

- 멈춘 테스트가 CI를 붙잡지 않게 `junit.jupiter.execution.timeout.default = 1 m`으로 전체 제한을 둔다.[^timeouts]

## Integration test: Testcontainers와 Spring

```java
@Testcontainers
class OrderRepositoryTest {
    @Container
    static final PostgreSQLContainer postgres = new PostgreSQLContainer("postgres:17");

    @Test void 같은_주문번호는_두_번_저장되지_않는다() throws SQLException {
        try (var conn = DriverManager.getConnection(
                postgres.getJdbcUrl(), postgres.getUsername(), postgres.getPassword());
             var st = conn.createStatement()) {
            st.execute("CREATE TABLE orders (order_no text UNIQUE)");
            st.execute("INSERT INTO orders VALUES ('A-1')");
            assertThatThrownBy(() -> st.execute("INSERT INTO orders VALUES ('A-1')"))
                    .hasMessageContaining("duplicate key");
        }
    }
}
```

`testcontainers-postgresql`과 `testcontainers-junit-jupiter`, 그리고 JDBC driver가 필요하다.[^tcpg]

| 띄우는 범위 | 방법 | 속도 |
|---|---|---|
| 테스트마다 | 인스턴스 필드 + `@Container` | 가장 느리고 가장 깨끗하다 |
| class마다 | `static` 필드 + `@Container` | 중간 |
| 전체에서 한 번 | 부모 class의 `static { container.start(); }`[^tcsingle] | 가장 빠르다. 데이터 정리가 필요하다 |

- image의 버전을 운영 DB와 맞춘다. `latest`를 쓰면 어느 날 갑자기 깨진다.
- CI에도 Docker가 있어야 한다.
- 컨테이너를 끄지 않고 다음 실행에서 다시 쓰는 `withReuse(true)`는 실험 기능이고 CI용이 아니다.[^tcreuse]
- Testcontainers의 JUnit Extension은 병렬 실행을 지원하지 않는다.[^tcjupiter]

Spring의 `@WebMvcTest`, `@DataJpaTest`, `@SpringBootTest`는 [Spring Boot](spring-boot.md)의 테스트 갈래에 있다. 여기서는 하나만 기억한다. `@MockitoBean`을 class마다 다르게 쓰면 ApplicationContext를 매번 새로 띄워 느려진다. 조합을 맞춰 context를 다시 쓰게 한다.

## Coverage와 mutation testing

**Coverage**는 테스트가 지나간 코드의 비율이다. **JaCoCo**가 line과 branch를 잰다.[^jacoco] Gradle에서는 `jacoco` plugin을 넣고 `./gradlew test jacocoTestReport`를 실행한다.

coverage는 **지나갔는지**만 본다. 확인했는지는 모른다. 아래 테스트는 아무것도 확인하지 않지만 `discount`를 100% 덮는다.

```java
@Test void discountRuns() {
    new Coupon(LocalDate.MAX).discount(20_000);
    new Coupon(LocalDate.MAX).discount(5_000);
}
```

**Mutation testing**은 이 구멍을 찾는다. **PIT**는 `>=`를 `>`로, `-`를 `+`로 바꾼 코드(**mutant**)를 만들어 테스트를 돌린다. 테스트가 실패하면 mutant가 죽은 것(KILLED)이고, 통과하면 살아남은 것(SURVIVED)이다.[^pit] 위 코드에 돌린 결과다.

```text
discount : changed conditional boundary → SURVIVED
discount : negated conditional → SURVIVED
discount : Replaced integer subtraction with addition → SURVIVED
discount : replaced int return with 0 for shop/Coupon::discount → SURVIVED
```

| | Coverage | Mutation testing |
|---|---|---|
| 알려 주는 것 | 테스트가 **지나가지 않은** 곳 | 테스트가 **확인하지 않은** 곳 |
| 비용 | 거의 없다 | mutant마다 테스트를 돌려 느리다 |
| 쓰는 법 | 전체에 늘 켠다 | 금액 계산처럼 중요한 package만 |

coverage 숫자를 목표로 걸면 확인 없는 테스트가 늘어난다. 새로 고친 코드가 비어 있는지 보는 용도로 쓴다.

## ArchUnit으로 구조 지키기

"domain은 web을 몰라야 한다" 같은 약속은 문서에만 있으면 깨진다. **ArchUnit**은 그 약속을 테스트로 적는다.[^arch]

```java
@AnalyzeClasses(packages = "shop", importOptions = ImportOption.DoNotIncludeTests.class)
class ArchitectureTest {
    @ArchTest
    static final ArchRule domain은_web을_모른다 = noClasses()
            .that().resideInAPackage("..domain..")
            .should().dependOnClassesThat().resideInAPackage("..web..");
}
```

compile된 class 파일을 읽어 누가 누구를 쓰는지 확인한다. JUnit 6이면 `archunit-junit6`, 5면 `archunit-junit5`를 넣는다.

쓰기 좋은 규칙은 이런 것이다.

| 규칙 | 막는 것 |
|---|---|
| Controller는 Repository를 바로 쓰지 않는다 | 계층 건너뛰기 |
| package 사이에 순환이 없다 (`slices().should().beFreeOfCycles()`) | 떼어 낼 수 없는 구조 |
| `@Autowired` 필드를 쓰지 않는다 | 테스트하기 어려운 class |

- 이미 어긴 곳이 많으면 `FreezingArchRule.freeze(rule)`로 지금 상태를 기록해 두고 **새로 어기는 것만** 막는다.
- 모듈로 나누면 compiler가 같은 일을 더 확실히 한다. 한 모듈 안의 규칙에 ArchUnit을 쓴다.

## 이름, fixture, 좋은 테스트의 조건

실패한 테스트 이름만 보고 무엇이 깨졌는지 알 수 있어야 한다.

| 나쁜 이름 | 좋은 이름 |
|---|---|
| `test1` | `재고가_모자라면_주문이_거절된다` |
| `placeOrder` | `placeOrder_withoutStock_throwsOutOfStock` |

Java의 method 이름에는 한글을 쓸 수 있다. 팀이 한 가지 방식만 쓰는 것이 더 중요하다.

**Fixture**는 필요한 값만 드러나게 만든다. 생성자에 값 열 개를 적으면 무엇이 중요한지 보이지 않는다.

```java
static Order order(int price) { return new Order(1, "kim", price); }   // 나머지는 기본값

@Test void 무료_배송() { assertThat(fee(order(30_000))).isZero(); }    // 금액만 보인다
```

좋은 테스트의 조건을 묻는 면접 질문에는 이렇게 답한다.

1. **빠르다**. 자주 돌릴 수 있어야 쓰인다.
2. **혼자서도 돈다**. 순서와 다른 테스트에 기대지 않는다.
3. **언제 어디서 돌려도 같다**. 시각, 시간대, 랜덤, 외부 서버를 통제한다.
4. **하나의 이유로만 실패한다**.
5. **내부를 바꿔도 깨지지 않는다**. 동작이 바뀌었을 때만 깨진다.

버그를 고칠 때는 **먼저 그 버그로 실패하는 테스트**를 쓴다. 고친 뒤 통과하면 고쳤다는 증거가 되고, 다시 생기면 바로 드러난다.

## 더 깊이

- **Dynamic Test**: 실행 중에 테스트를 만든다. 파일 하나마다 테스트 하나를 만들 때 쓴다. [공식 문서](https://docs.junit.org/current/writing-tests/dynamic-tests.html)
- **WireMock**: 외부 HTTP API를 흉내 내는 서버다. [공식 문서](https://wiremock.org/docs/)
- **Consumer-Driven Contract Testing**: 서로 다른 서비스의 API 약속을 양쪽에서 확인한다. [Pact 문서](https://docs.pact.io/)
- **Property-based Testing**: 값 대신 성질을 적고 입력을 자동으로 만든다. [jqwik 문서](https://jqwik.net/docs/current/user-guide.html)
- **JUnit Platform Suite**: 여러 class를 묶어 실행한다. [공식 문서](https://docs.junit.org/current/advanced-topics/junit-platform-suite-engine.html)
- **AssertJ 전체 기능**: DB, JSON, 파일용 확장도 있다. [공식 문서](https://assertj.github.io/doc/)
- **화면 테스트**: 브라우저 쪽은 [Vitest와 Testing Library](vitest-testing-library.md)에서 다룬다.

# 면접 질문

## Unit test와 Integration test를 어떻게 나누나요?

함께 도는 범위로 나눈다. Unit test는 DB와 네트워크 없이 class 몇 개를 메모리에서 돌린다. Integration test는 진짜 DB나 HTTP와 함께 돌린다.

나눌 때는 **그 버그를 잡을 수 있는 가장 좁은 범위**를 고른다. 배송비 계산은 Unit test로 충분하다. `UNIQUE` 제약이나 JPA mapping은 진짜 DB가 있어야 드러나므로 Testcontainers로 테스트한다. E2E test는 주문부터 결제까지처럼 핵심 흐름 몇 개만 둔다.

## mock과 stub은 무엇이 다른가요?

stub은 정해 둔 값을 **돌려준다**. mock은 내가 기대한 대로 **불렸는지 확인한다**.[^double] Mockito에서는 같은 객체로 둘 다 한다. `when`만 쓰면 stub, `verify`를 쓰면 mock으로 쓴 것이다.

값을 돌려주는 상대에는 stub이나 fake를 쓰고 결과를 확인한다. 메일 발송처럼 돌아오는 값이 없고 밖에 영향을 주는 호출에만 `verify`를 쓴다.

## mock을 많이 쓰면 무엇이 문제인가요?

테스트가 결과가 아니라 **구현 방법**에 묶인다. 동작을 그대로 두고 내부만 바꿔도 테스트가 깨진다. 그러면 테스트가 리팩터링을 돕는 대신 막는다.

반대 문제도 있다. mock은 내가 정한 대로만 대답한다. 상대의 진짜 동작이 바뀌어도 테스트는 통과한다. 그래서 내가 만든 얇은 interface만 mock하고, 외부 라이브러리와 DB는 Integration test로 확인한다.[^goodtests]

## flaky test를 만나면 어떻게 하나요?

원인부터 나눈다. **혼자 돌려도** 실패하는지, 순서를 바꾸면 실패하는지, 특정 시각이나 CI에서만 실패하는지 본다. 흔한 원인은 `static` 상태나 DB 데이터를 함께 쓰는 것, `LocalDate.now()`, `Thread.sleep`, 고정 포트다.

시각은 `Clock`으로 주입하고, 비동기는 조건을 기다리고, 데이터는 테스트가 직접 만든다. 바로 못 고치면 `@Tag`로 떼어 내 나머지 빌드를 믿을 수 있게 하고 기한을 정한다. 재시도만 걸어 두면 진짜 경쟁 조건 버그를 숨길 수 있다.

## coverage 목표는 몇 %가 좋은가요?

숫자 하나로 답하지 않는다. coverage는 지나갔는지만 알려 주고, 확인이 없는 테스트도 숫자를 올린다. 낮은 곳은 분명히 비어 있지만, 높다고 안전한 것은 아니다.

그래서 이번에 바뀐 코드에서 빠진 분기가 있는지를 본다. 금액 계산처럼 틀리면 안 되는 곳은 PIT로 mutant를 만들어 테스트가 정말 잡아내는지 확인한다.

## private method는 어떻게 테스트하나요?

직접 부르지 않는다. 그것을 쓰는 public method를 통해 테스트한다. private은 바꿔도 되는 내부라서, 직접 테스트하면 구현에 묶인다.

public으로는 도저히 테스트하기 어려울 만큼 복잡하다면 class 하나에 일이 너무 많은 것이다. 그 부분을 별도 class로 떼어 내면 그 class의 public method가 된다.

# 최신 동향

- **JUnit 6**: 2025년 9월 30일에 나왔다. Java 17 이상이 필요하고, Platform, Jupiter, Vintage의 버전 번호가 하나로 맞춰졌다. JSpecify로 `null`이 될 수 있는 곳을 표시한다.[^rel60]
- **JUnit 6.1**: 2026년 5월에 나왔다. system property와 기본 시간대, locale을 바꿨다가 되돌리는 Extension이 들어왔다. 시간대에 기대는 flaky test를 막는 데 쓸 수 있다.[^rel61]
- **Testcontainers 2.0**: 2025년 10월에 나왔다. JUnit 4 지원이 빠졌다. module 이름에 `testcontainers-`가 붙고 `PostgreSQLContainer` 같은 class의 package가 옮겨졌다.[^tc2] 예전 예제를 복사하면 import가 틀린다.
- **Mockito와 Java agent**: JDK 21부터 실행 중에 agent를 붙이면 경고가 나온다. 기본으로 막는 것이 다음 단계다.[^jep451] 지금 `-javaagent`를 적어 두면 JDK를 올릴 때 깨지지 않는다. 최신은 2026년 11월의 5.25.0이다.[^mrel]
- **JaCoCo 0.8.16**: 2026년 10월에 나왔고 Java 27을 지원한다.[^jacocorel] JDK를 올리면 class 파일을 읽는 도구인 JaCoCo도 함께 올려야 한다.

# 이어지는 레슨

## 먼저

- [Java](java.md): `static` 필드와 객체가 메모리에 놓이는 자리
- [Gradle](gradle.md): `test` task와 `testImplementation`

## 다음

- [Spring Boot](spring-boot.md): `@WebMvcTest`, `@DataJpaTest`로 필요한 만큼만 띄우는 방법
- [Docker](docker.md): Testcontainers가 DB를 띄우는 바탕
- [GitHub Actions](github-actions.md): PR마다 테스트를 돌리는 방법

[^overview]: JUnit User Guide: Overview
[^lifecycle]: JUnit User Guide: Test Instance Lifecycle
[^annot]: JUnit User Guide: Annotations
[^order]: JUnit User Guide: Test Execution Order
[^param]: JUnit User Guide: Parameterized Classes and Tests
[^nested]: JUnit User Guide: Nested Tests
[^assertions]: JUnit User Guide: Assertions
[^parallel]: JUnit User Guide: Parallel Execution
[^timeouts]: JUnit User Guide: Timeouts
[^ext]: JUnit User Guide: Registering Extensions
[^store]: JUnit User Guide: Keeping State in Extensions
[^build]: JUnit User Guide: Build Support
[^mig4]: JUnit User Guide: Migrating from JUnit 4
[^rel60]: JUnit 6.0.0 Release Notes
[^rel61]: JUnit 6.1 Release Notes
[^mockito]: Mockito 5.25.0: Mockito API
[^strict]: Mockito 5.25.0: Strictness
[^bdd]: Mockito 5.25.0: BDDMockito
[^goodtests]: Mockito Wiki: How to write good tests
[^mrel]: Mockito: GitHub releases
[^mk5]: Mockito 5.0.0 Release Notes
[^jep451]: JEP 451: Prepare to Disallow the Dynamic Loading of Agents
[^pyramid]: Martin Fowler: Test Pyramid
[^double]: Martin Fowler: Test Double
[^flaky]: Google Testing Blog: Flaky Tests at Google
[^clock]: Java SE 25 API: Clock
[^await]: Awaitility: Usage
[^assertj]: AssertJ: Documentation
[^tcjupiter]: Testcontainers: JUnit 5 integration
[^tcpg]: Testcontainers: Postgres Module
[^tcsingle]: Testcontainers: Manual container lifecycle control
[^tcreuse]: Testcontainers: Reusable Containers
[^tc2]: Testcontainers 2.0.0 Release Notes
[^arch]: ArchUnit User Guide
[^jacoco]: JaCoCo: Coverage Counters
[^jacocorel]: JaCoCo: Change History
[^pit]: PIT: Mutation Testing
[^gtest]: Gradle: Testing in Java & JVM projects
