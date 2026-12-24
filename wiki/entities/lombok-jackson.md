---
type: Entity
title: Lombok과 Jackson
description: compile할 때 getter와 생성자를 만드는 Lombok, JSON과 객체를 바꾸는 Jackson. annotation processing, @Data와 JPA Entity, 객체를 만드는 방법, null·날짜, 무한 재귀와 DTO, Jackson 3까지.
tags: [lombok, jackson, json, java, backend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: lombok-jackson.lesson.json
sources:
  - id: losetup
    resource: https://projectlombok.org/setup/gradle
    title: "Lombok: Gradle setup"
  - id: lombokexec
    resource: https://projectlombok.org/contributing/lombok-execution-path
    title: "Lombok: Execution path"
  - id: filer
    resource: https://docs.oracle.com/en/java/javase/25/docs/api/java.compiler/javax/annotation/processing/Filer.html
    title: "Java SE 25 API: Filer"
  - id: jdk23
    resource: https://www.oracle.com/java/technologies/javase/23-relnote-issues.html
    title: "JDK 23 Release Notes"
  - id: data
    resource: https://projectlombok.org/features/Data
    title: "Lombok: @Data"
  - id: loctor
    resource: https://projectlombok.org/features/constructor
    title: "Lombok: @NoArgsConstructor, @RequiredArgsConstructor, @AllArgsConstructor"
  - id: builder
    resource: https://projectlombok.org/features/Builder
    title: "Lombok: @Builder"
  - id: lonn
    resource: https://projectlombok.org/features/NonNull
    title: "Lombok: @NonNull"
  - id: loconf
    resource: https://projectlombok.org/features/configuration
    title: "Lombok: Configuration system"
  - id: delombok
    resource: https://projectlombok.org/features/delombok
    title: "Lombok: delombok"
  - id: jacksonized
    resource: https://projectlombok.org/features/experimental/Jacksonized
    title: "Lombok: @Jacksonized"
  - id: lochange
    resource: https://projectlombok.org/changelog
    title: "Lombok Changelog"
  - id: jep395
    resource: https://openjdk.org/jeps/395
    title: "JEP 395: Records"
  - id: databind
    resource: https://github.com/FasterXML/jackson-databind
    title: "jackson-databind"
  - id: annotations
    resource: https://github.com/FasterXML/jackson-annotations
    title: "jackson-annotations"
  - id: core
    resource: https://github.com/FasterXML/jackson-core
    title: "jackson-core"
  - id: rels
    resource: https://github.com/FasterXML/jackson/wiki/Jackson-Releases
    title: "Jackson Releases"
  - id: rel30
    resource: https://github.com/FasterXML/jackson/wiki/Jackson-Release-3.0
    title: "Jackson Release 3.0"
  - id: rel31
    resource: https://github.com/FasterXML/jackson/wiki/Jackson-Release-3.1
    title: "Jackson Release 3.1"
  - id: rel33
    resource: https://github.com/FasterXML/jackson/wiki/Jackson-Release-3.3
    title: "Jackson Release 3.3"
  - id: jstep2
    resource: https://github.com/FasterXML/jackson-future-ideas/wiki/JSTEP-2
    title: "JSTEP-2: Jackson 3 default settings"
  - id: mig3
    resource: https://github.com/FasterXML/jackson/blob/main/jackson3/MIGRATING_TO_JACKSON_3.md
    title: "Migrating from Jackson 2 to Jackson 3"
  - id: poly
    resource: https://github.com/FasterXML/jackson-docs/wiki/JacksonPolymorphicDeserialization
    title: "Jackson: Polymorphic Deserialization"
  - id: owasp
    resource: https://cheatsheetseries.owasp.org/cheatsheets/Deserialization_Cheat_Sheet.html
    title: "OWASP: Deserialization Cheat Sheet"
  - id: bootjson
    resource: https://docs.spring.io/spring-boot/reference/features/json.html
    title: "Spring Boot: JSON"
  - id: boot35
    resource: https://docs.spring.io/spring-boot/3.5/how-to/spring-mvc.html
    title: "Spring Boot 3.5: Customize the Jackson ObjectMapper"
  - id: bootplugin
    resource: https://docs.spring.io/spring-boot/gradle-plugin/reacting.html
    title: "Spring Boot Gradle Plugin: Reacting to Other Plugins"
  - id: mig40
    resource: https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide
    title: "Spring Boot 4.0 Migration Guide"
  - id: mapstruct
    resource: https://mapstruct.org/documentation/stable/reference/html/
    title: "MapStruct Reference Guide"
  - id: jspecify
    resource: https://jspecify.dev/docs/user-guide/
    title: "JSpecify: Nullness User Guide"
---

# 한 줄 정의

Lombok은 annotation을 보고 getter, 생성자, builder를 compile할 때 만들어 주는 도구이고, Jackson은 Java 객체와 JSON을 서로 바꿔 주는 라이브러리다.

# 핵심 용어

- **Annotation Processor**: `javac`가 compile하는 도중에 부르는 프로그램. Lombok과 MapStruct가 이 자리에 끼어든다.
- **AST(Abstract Syntax Tree)**: 소스 코드를 compiler가 다루기 좋게 바꾼 나무 모양 구조. Lombok은 이것을 고친다.
- **delombok**: Lombok annotation을 실제 Java 코드로 풀어 쓰는 도구.
- **serialization / deserialization**: 객체를 JSON으로 쓰는 일 / JSON을 읽어 객체로 만드는 일.
- **ObjectMapper / JsonMapper**: Jackson의 입구가 되는 객체. JSON에는 `JsonMapper`를 쓴다.
- **DTO(Data Transfer Object)**: 주고받을 값만 담는 객체. Java에서는 record로 만든다.
- **Creator**: Jackson이 객체를 만들 때 부르는 생성자나 static method. `@JsonCreator`로 지정한다.
- **Polymorphic Type**: interface 하나에 구현이 여럿인 타입. JSON에 어느 구현인지 적어야 되살릴 수 있다.
- **Deserialization Gadget**: 만들어지기만 해도 위험한 일을 하는 class. 공격자가 JSON으로 이름을 적어 보낸다.

# 외워둘 숫자

- 최신 버전: Lombok 1.18.48, Jackson 3.3.1과 2.23.1 (2026년 12월 기준)[^lochange][^rels]
- Jackson 3의 최소 Java 버전: 17[^rel30]
- Jackson 3가 읽고 쓰는 JSON의 최대 깊이: 500 (2.x는 1,000)[^jstep2]
- LTS 버전: Jackson 3.1과 2.21[^rels]
- JDK별 Lombok 최소 버전: JDK 25는 1.18.40, 26은 1.18.46, 27은 1.18.48[^lochange]
- JavaScript가 정확히 다루는 가장 큰 정수: 2^53 - 1 (9,007,199,254,740,991)

# 전체 정리

## 시작하기: 의존성 넣기

```kotlin
dependencies {
    compileOnly("org.projectlombok:lombok:1.18.48")
    annotationProcessor("org.projectlombok:lombok:1.18.48")
    testCompileOnly("org.projectlombok:lombok:1.18.48")
    testAnnotationProcessor("org.projectlombok:lombok:1.18.48")

    implementation("tools.jackson.core:jackson-databind:3.3.1")
}
```

Lombok은 compile할 때만 필요하므로 `compileOnly`다. `annotationProcessor`에도 넣어야 실제로 동작한다.[^losetup] configuration의 뜻은 [Gradle](gradle.md)에 있다. Spring Boot는 버전을 관리해 주고, `spring-boot-starter-json`에 Jackson이 들어 있다.[^bootjson]

| 증상 | 원인 |
|---|---|
| `cannot find symbol: method getId()` | `annotationProcessor`에 없다 |
| JDK를 올렸더니 compile이 깨진다 | Lombok이 그 JDK를 아직 모른다. 버전을 올린다 |
| IDE에서만 빨간 줄 | annotation processing이 꺼져 있다 |

JDK 23부터 `javac`는 classpath에 있는 annotation processor를 **알아서 실행하지 않는다**. processor path를 적거나 `-proc:full`을 줘야 한다.[^jdk23] Gradle은 `annotationProcessor`로 path를 넘기므로 그대로 된다. Maven에서 의존성만 넣어 쓰던 프로젝트는 `annotationProcessorPaths`를 적는다.

## Lombok annotation 고르기

| Annotation | 만드는 것 | 주의 |
|---|---|---|
| `@Getter`, `@Setter` | 접근 method | `@Setter`는 필드 단위로만 |
| `@ToString` | `toString` | 비밀번호와 연관 객체는 뺀다 |
| `@EqualsAndHashCode` | `equals`, `hashCode` | 바뀌는 필드를 넣지 않는다 |
| `@Data` | 위의 모두 + 생성자 | Entity에 쓰지 않는다 |
| `@Value` | 바뀌지 않는 class | 대개 record로 충분하다 |
| `@Slf4j` | `log` 필드 | |
| `@With` | 한 값만 바꾼 복사본을 만드는 method | record에도 붙는다 |
| `@SneakyThrows` | checked exception을 선언 없이 던짐 | 부르는 쪽이 모르게 된다 |

`@Data`와 JPA Entity의 문제는 앞 단계에서 봤다. 꼭 넣을 필드만 고르려면 이렇게 쓴다.

```java
@Getter
@ToString(onlyExplicitlyIncluded = true)
class Post {
    @ToString.Include Long id;
    List<Comment> comments = new ArrayList<>();   // 로그에 나오지 않는다
}
```

`@ToString.Exclude`로 뺄 것을 적는 방법도 있다. 다만 나중에 추가한 필드가 저절로 들어가므로, 넣을 것을 적는 쪽이 안전하다.

상속도 조심한다. 부모가 있는 class에 `@Data`를 붙이면 `equals`가 **부모의 필드를 보지 않는다**. `id`가 부모에 있으면 `id`가 다른 두 객체가 같다고 나온다. 필요하면 `@EqualsAndHashCode(callSuper = true)`를 쓴다.

## 생성자와 의존성 주입

Spring에서 가장 많이 쓰는 모양이다. 생성자가 하나면 Spring이 그것으로 의존성을 넣는다.

```java
@Slf4j
@Service
@RequiredArgsConstructor
public class OrderService {
    private final OrderRepository repository;
    private final Mailer mailer;
}
```

| Annotation | 생성자가 받는 것 |
|---|---|
| `@NoArgsConstructor` | 없음 |
| `@RequiredArgsConstructor` | 초기값 없는 `final` 필드와 `@NonNull` 필드 |
| `@AllArgsConstructor` | 모든 필드 |

**`@Qualifier` 함정**: 같은 타입의 Bean이 둘이면 필드에 `@Qualifier("read")`를 붙인다. 그런데 Lombok은 이것을 생성자 parameter로 **옮기지 않는다**. 만들어진 생성자를 열어 보면 annotation이 비어 있다. `lombok.config`에 옮길 이름을 적는다.[^loctor]

```properties
lombok.copyableAnnotations += org.springframework.beans.factory.annotation.Qualifier
```

**필드 순서 함정**: `@AllArgsConstructor`의 parameter 순서는 필드를 적은 순서다. `String from`과 `String to`의 자리를 바꾸면 부르는 코드는 그대로 compile되고 값만 뒤바뀐다. 같은 타입이 나란히 있으면 builder를 쓰거나 생성자를 직접 쓴다.

**`@NonNull`**은 `null`이 들어오면 `NullPointerException: name is marked non-null but is null`을 던진다.[^lonn] 이름이 비슷한 validation의 `@NotNull`과 다르다. 그쪽은 `@Valid`로 검사할 때만 움직인다.

## @Builder와 @Value

parameter가 많고 선택 값이 섞이면 **@Builder**가 읽기 좋다.

```java
@Builder
record SearchCondition(String keyword, Integer minPrice, Integer maxPrice,
                       @Singular List<String> tags) {}

SearchCondition.builder().keyword("keyboard").maxPrice(50_000).tag("new").build();
```

```text
SearchCondition[keyword=keyboard, minPrice=null, maxPrice=50000, tags=[new]]
```

조심할 것이 셋이다.

- **필드의 초기값을 무시한다.** `@Builder` class에 `List<String> tags = new ArrayList<>()`라고 써도 builder로 만들면 `null`이다. compile 경고가 나온다. `@Builder.Default`를 붙인다.[^builder]
- **필수 값을 빠뜨려도 compile된다.** 생성자는 빠지면 compile이 안 되지만 builder는 `null`인 채로 지나간다. `@NonNull`을 붙이거나 필수 값은 생성자로 받는다.
- **Jackson이 builder를 저절로 쓰지는 않는다.** `@Jacksonized`를 함께 붙인다.[^jacksonized] Jackson 3에서는 `lombok.config`에 버전을 적지 않으면 Jackson 2의 annotation을 만들어 compile이 깨진다.

```properties
lombok.jacksonized.jacksonVersion += 3
```

| 상황 | 고를 것 |
|---|---|
| 값이 두세 개 | 생성자, record |
| 선택 값이 많음 | `@Builder` |
| 부모 class의 필드까지 | `@SuperBuilder` |
| 만든 뒤 하나만 바꾸기 | `toBuilder = true` 또는 `@With` |

## lombok.config와 delombok

`lombok.config`는 폴더에 두는 설정 파일이다. 아래 폴더 전체에 적용되고, 더 안쪽 파일이 덮어쓴다.[^loconf] 프로젝트 맨 위에 하나 둔다.

```properties
config.stopBubbling = true
lombok.data.flagUsage = error
lombok.copyableAnnotations += org.springframework.beans.factory.annotation.Qualifier
```

| Key | 하는 일 |
|---|---|
| `config.stopBubbling` | 더 위 폴더의 설정을 찾지 않는다 |
| `lombok.<기능>.flagUsage` | `warning`이나 `error`로 그 기능을 막는다 |
| `lombok.copyableAnnotations` | 생성자, getter, setter로 옮길 annotation |
| `lombok.jacksonized.jacksonVersion` | `@Jacksonized`가 맞출 Jackson 버전 |

`flagUsage = error`면 `@Data`를 쓴 곳에서 `error: Use of @Data is flagged according to lombok configuration.`이 나온다. 팀 약속을 문서 대신 compiler로 지킨다.

**Gradle 함정**: Gradle은 `lombok.config`를 `compileJava`의 input으로 보지 않는다. 직접 돌려 보니 파일을 고쳐도 `UP-TO-DATE`로 넘어가 옛 결과가 남았다. input으로 알려 준다.

```kotlin
tasks.withType<JavaCompile>().configureEach {
    inputs.file(rootProject.file("lombok.config"))
}
```

**delombok**은 소스를 풀어 준다. 만들어진 코드가 궁금할 때, Javadoc을 만들 때, Lombok을 걷어낼 때 쓴다.[^delombok]

```bash
java -jar lombok.jar delombok src/main/java -d build/delombok
```

Lombok은 만든 method에 `@lombok.Generated`를 붙인다. JaCoCo가 이것을 보고 coverage에서 뺀다. 자세한 것은 [JUnit과 Mockito](junit-mockito.md)에 있다.

## Lombok과 record

**record**는 Java 16에 정식으로 들어온 문법이다.[^jep395] 도구 없이 언어가 만들어 준다.

| | record | Lombok class |
|---|---|---|
| 필드 | 모두 `final` | 고를 수 있다 |
| 상속 | class를 상속하지 못한다. interface는 된다 | 된다 |
| 값 읽기 | `order.price()` | `order.getPrice()` |
| 검증 | compact constructor | 생성자를 직접 쓴다 |
| 필요한 것 | JDK만 | JDK에 맞는 Lombok 버전 |
| JPA Entity | 안 된다 | 된다 |

```java
record Tags(List<String> tags) {
    Tags {
        tags = tags == null ? List.of() : List.copyOf(tags);
    }
}
```

compact constructor는 Jackson이 만들 때도 실행된다. JSON이 `{}`여도 `tags`는 `null`이 아니라 빈 list다. `List.copyOf`가 필요한 이유는 record가 **얕게** 불변이기 때문이다. 밖에서 받은 list를 그대로 두면 누군가 내용을 바꿀 수 있다.

- 요청·응답 DTO, 설정 값, 여러 값을 돌려줄 때는 record를 쓴다.
- `toString`에 모든 값이 나온다. 비밀번호를 담는 record는 `toString`을 다시 쓴다.
- 필드가 열 개를 넘으면 record도 생성자 순서를 틀리기 쉽다. 묶어서 작은 record로 나눈다.

## Jackson의 구조와 mapper 설정

Jackson은 세 층이다. 아래가 위를 모른다.

| Module | 하는 일 |
|---|---|
| `jackson-core` | JSON을 한 조각씩 읽고 쓴다(streaming)[^core] |
| `jackson-annotations` | `@JsonProperty` 같은 annotation[^annotations] |
| `jackson-databind` | 객체와 JSON을 잇는다. `JsonMapper`[^databind] |

```java
var mapper = JsonMapper.builder()
        .enable(SerializationFeature.INDENT_OUTPUT)
        .propertyNamingStrategy(PropertyNamingStrategies.SNAKE_CASE)
        .build();

OrderRequest one = mapper.readValue(json, OrderRequest.class);
List<OrderRequest> many = mapper.readValue(json, new TypeReference<>() {});
```

`List<OrderRequest>`는 실행 중에 타입 정보가 지워진다. `TypeReference`로 알려 주지 않으면 안에 `LinkedHashMap`이 들어 있다가 꺼낼 때 `ClassCastException`이 난다.

- **mapper는 한 번 만들어 계속 쓴다.** class를 분석한 결과를 안에 기억해 두기 때문이다. 작은 record를 쓰는 데 다시 쓰면 1µs 아래, 매번 새로 만들면 20µs 넘게 걸렸다(간단히 잰 값). 여러 스레드가 함께 써도 된다.
- Jackson 3의 mapper는 만든 뒤 바꿀 수 없다. `mapper.rebuild()`로 설정이 다른 것을 새로 만든다.
- **Spring에서는 주입받는다.** `new JsonMapper()`로 만들면 `application.yml`의 설정이 빠져서, 같은 객체가 API 응답과 다른 JSON이 된다.

```yaml
spring:
  jackson:
    default-property-inclusion: non_null
```

코드로 바꿀 때는 `JsonMapperBuilderCustomizer` Bean을 만든다.[^mig40]

## Jackson annotation

```java
record OrderResponse(
    @JsonProperty("order_no") String orderNo,
    Status status,
    @JsonFormat(shape = JsonFormat.Shape.STRING) long id,
    @JsonInclude(JsonInclude.Include.NON_NULL) String memo
) {}
```

```json
{"order_no":"A-1","status":"paid","id":"9007199254740993"}
```

| Annotation | 하는 일 |
|---|---|
| `@JsonProperty("order_no")` | JSON 이름을 정한다 |
| `@JsonAlias({"quantity", "count"})` | 읽을 때 다른 이름도 받는다 |
| `@JsonIgnore` | 읽지도 쓰지도 않는다 |
| `@JsonProperty(access = WRITE_ONLY)` | 받기만 하고 내보내지 않는다. 비밀번호 |
| `@JsonInclude(NON_NULL)` | `null`이면 뺀다 |
| `@JsonFormat` | 날짜와 숫자의 모양 |
| `@JsonCreator` | 객체를 만들 생성자나 static method |
| `@JsonValue` | 객체 전체를 이 값 하나로 쓴다 |
| `@JsonUnwrapped` | 안쪽 객체를 펼친다 |

`status`가 `"paid"`로 나온 것은 enum의 `code()`에 `@JsonValue`를 붙였기 때문이다. 읽을 때도 같은 값으로 찾는다. enum 상수의 이름을 바꿔도 API가 깨지지 않는다.

이름 규칙이 만드는 함정도 있다. `boolean isActive`에 Lombok `@Getter`를 붙이면 `isActive()`가 생기고, JSON 이름은 `active`가 된다. `Boolean isPaid`는 `getIsPaid()`라서 `isPaid`가 된다. 필드 이름에 `is`를 붙이지 않는 것이 가장 간단하다.

모든 응답을 `snake_case`로 할 때는 필드마다 적지 않고 naming strategy를 쓴다. API 문서에 이 이름이 나타나는 방식은 [OpenAPI와 Swagger](openapi-swagger.md)에서 다룬다.

## null, 날짜, 숫자, enum

**null**: 안 온 것과 `null`로 온 것은 record의 `Optional`로도 구분되지 않는다. 둘 다 `Optional.empty`다. "안 보낸 필드는 그대로 두고, `null`은 지운다"가 필요한 `PATCH`에서는 `JsonNode`로 받아 `has("memo")`를 확인한다.

| 원하는 것 | 방법 |
|---|---|
| 응답에서 `null`을 뺀다 | `@JsonInclude(NON_NULL)` |
| 빠진 list를 빈 list로 | compact constructor, `@JsonSetter(nulls = Nulls.AS_EMPTY)` |
| 빠진 숫자를 잡는다 | `Integer` + `@NotNull` |

**날짜**: 타입에 따라 의미가 다르다.

| 타입 | JSON | 쓸 곳 |
|---|---|---|
| `Instant` | `"2026-12-24T00:30:00Z"` | 만든 시각, 로그 |
| `OffsetDateTime` | `"2026-12-24T09:30:00+09:00"` | 외부 API |
| `LocalDate` | `"2026-12-24"` | 생일, 만료일 |
| `LocalDateTime` | `"2026-12-24T09:30:00"` | 시간대가 정해져 있을 때만 |

Jackson은 읽을 때 `OffsetDateTime`을 UTC로 바꾼다. 같은 시점이지만 `+09:00`은 사라진다. 그대로 두려면 `DateTimeFeature.ADJUST_DATES_TO_CONTEXT_TIME_ZONE`을 끈다.

**숫자**: ID가 2^53을 넘으면 브라우저에서 끝자리가 바뀐다. 문자열로 보낸다. 금액을 `Map`으로 읽으면 `0.1`이 `Double`이 된다. `BigDecimal` 필드가 있는 class로 받는다.

**enum**: 모르는 값이 오면 exception이 난다. 상대가 상태를 늘릴 수 있으면 `@JsonEnumDefaultValue`로 받을 자리를 만들고 `EnumFeature.READ_UNKNOWN_ENUM_VALUES_USING_DEFAULT_VALUE`를 켠다.

## Custom serializer와 module

annotation으로 안 되면 직접 쓴다. 그 전에 `@JsonValue`와 `@JsonCreator`로 되는지 먼저 본다.

```java
public class MoneySerializer extends StdSerializer<Money> {
    public MoneySerializer() { super(Money.class); }

    @Override
    public void serialize(Money value, JsonGenerator gen, SerializationContext ctx) {
        gen.writeString(value.won() + "원");
    }
}
```

```java
var module = new SimpleModule().addSerializer(new MoneySerializer());
var mapper = JsonMapper.builder().addModule(module).build();
mapper.writeValueAsString(Map.of("price", new Money(9000)));
```

```json
{"price":"9000원"}
```

| 등록 방법 | 범위 |
|---|---|
| 필드에 `@JsonSerialize(using = ...)` | 그 필드만 |
| `SimpleModule` | 그 mapper 전체 |
| Spring의 `@JacksonComponent` | Spring이 만든 mapper 전체[^bootjson] |

**Module**은 serializer와 설정을 묶은 꾸러미다. Jackson 2에서는 날짜용 `jackson-datatype-jsr310`, `Optional`용 `jackson-datatype-jdk8`을 따로 넣었다. Jackson 3에는 들어 있다.[^mig3]

- 화면에 보일 `"9000원"` 같은 모양은 되도록 화면에서 만든다. API가 문자열을 주면 다른 화면이 계산에 쓰지 못한다.
- Jackson 2의 `JsonSerializer`와 `SerializerProvider`는 3에서 `ValueSerializer`와 `SerializationContext`가 됐다.[^mig3]

## Polymorphic type과 보안

결제 수단처럼 구현이 여럿이면 JSON에 종류를 적는다.

```java
@JsonTypeInfo(use = JsonTypeInfo.Id.NAME, property = "type")
@JsonSubTypes({
    @JsonSubTypes.Type(value = Card.class, name = "card"),
    @JsonSubTypes.Type(value = Transfer.class, name = "transfer")
})
sealed interface Payment permits Card, Transfer {}
```

`{"type":"card","number":"1234"}`를 읽으면 `Card`가 된다. 목록에 없는 이름은 막힌다.

```text
InvalidTypeIdException: Could not resolve type id 'evil.Gadget' as a subtype of `shop.C$Payment`: known type ids = [card, transfer]
(줄인 출력)
```

위험한 것은 **JSON이 class 이름을 고르게 하는 설정**이다. `@JsonTypeInfo(use = Id.CLASS)`나 default typing을 켜면 공격자가 classpath에 있는 아무 class나 적을 수 있다. 만들어지면서 명령을 실행하는 class가 걸리면 서버를 빼앗긴다.[^poly] 이런 class가 **deserialization gadget**이다.

| 설정 | 안전한가 |
|---|---|
| 기본값 | 안전하다. class 이름을 적어 보내도 평범한 값으로 읽는다 |
| `Id.NAME` + 정해 둔 목록 | 안전하다 |
| `Id.CLASS`, default typing | 밖에서 온 JSON에는 쓰지 않는다 |

- 꼭 필요하면 `BasicPolymorphicTypeValidator`로 허용할 package를 적는다.[^poly]
- Java 자체의 `ObjectInputStream`은 더 위험하다. 밖에서 받은 데이터에 쓰지 않는다.[^owasp]
- 보안 패치가 자주 나오는 라이브러리다. 버전을 살피는 방법은 [의존성 보안](../concepts/dependency-security.md)에 있다.
- 다형성 list를 그대로 쓰면 `type`이 빠질 수 있다. `writeValueAsString(List.of(new Card("1")))`은 `[{"number":"1"}]`이 된다. 응답 record의 필드로 감싸거나 `writerFor`로 타입을 알려 준다.

## 큰 JSON과 성능

100MB짜리 JSON을 `readValue`로 읽으면 객체가 한꺼번에 메모리에 올라간다. 크기에 따라 읽는 방법을 바꾼다.

| 방법 | 메모리 | 쓸 곳 |
|---|---|---|
| `readValue(..., Order.class)` | 전부 | 대부분 |
| `readTree` → `JsonNode` | 전부 | 모양이 정해지지 않은 JSON에서 몇 개만 |
| `readerFor(...).readValues` | 하나씩 | 큰 배열 |
| `JsonParser`, `JsonGenerator` | 조각 | 가장 빠르고 가장 번거롭다 |

```java
try (var orders = mapper.readerFor(OrderRequest.class).<OrderRequest>readValues(inputStream)) {
    while (orders.hasNext()) save(orders.next());
}
```

쓸 때도 하나씩 내보낸다.

```java
try (JsonGenerator gen = mapper.createGenerator(outputStream)) {
    gen.writeStartArray();
    for (Order order : orders) gen.writePOJO(order);
    gen.writeEndArray();
}
```

`JsonNode`에서 깊은 값은 `node.at("/order/items/1/sku").asString()`으로 꺼낸다. 길이 없어도 exception 대신 `MissingNode`가 나온다.

- 느리다면 Jackson보다 **보내는 양**을 먼저 의심한다. 화면에 필요 없는 필드가 실려 있거나, getter가 Lazy Loading을 건드려 SQL이 나가는 일이 더 흔하다.
- 깊이, 문자열 길이, 숫자 길이에는 기본 제한이 있다(`StreamReadConstraints`). 악의적인 JSON이 서버를 멈추지 못하게 하는 장치이므로 무턱대고 늘리지 않는다.

## Jackson 2에서 3으로 옮기기, 문제 찾기

3.0은 2025년 10월에 나왔다. 가장 큰 변화는 이름이다.[^rel30]

| | Jackson 2 | Jackson 3 |
|---|---|---|
| package | `com.fasterxml.jackson.databind` | `tools.jackson.databind` |
| annotation | `com.fasterxml.jackson.annotation` | **그대로** |
| exception | checked `JsonProcessingException` | unchecked `JacksonException` |
| mapper | 만든 뒤 바꿀 수 있다 | builder로만 만든다 |
| 날짜, `Optional` | module 추가 | 들어 있다 |

순서는 이렇다.

1. Jackson 2를 쓰는 지금, 대표 응답 JSON을 테스트에 저장해 둔다.
2. 이름을 바꾼다. `@JsonSerialize`와 `@JsonDeserialize`는 databind 쪽이라 package가 바뀐다. 옛 것을 그대로 두면 Jackson 3가 **조용히 무시한다**.[^mig3]
3. `catch (IOException e)`를 확인한다. `JacksonException`은 `IOException`이 아니라서 잡히지 않는다.
4. JSON을 비교한다. 다르면 `JsonMapper.builderWithJackson2Defaults()`나 Spring의 `spring.jackson.use-jackson2-defaults`로 옛 기본값을 먼저 맞추고, 하나씩 옮긴다.

이름이 달라서 2와 3은 한 프로젝트에 함께 있을 수 있다. 라이브러리가 2를 쓰고 있어도 괜찮다.

오류가 나면 **경로**부터 본다. 어느 필드인지 적혀 있다.

```text
InvalidFormatException / shop.D$Wrap["order"]->shop.D$OrderReq["qty"]
Cannot deserialize value of type `int` from String "many": not a valid `int` value
(줄인 출력)
```

| 메시지 | 볼 곳 |
|---|---|
| `no Creators, like default constructor, exist` | 생성자가 없거나 `-parameters`가 빠졌다. Spring Boot Gradle plugin은 켜 준다[^bootplugin] |
| `Unrecognized field` | 이름이 다르거나 엄격한 설정이다 |
| `Document nesting depth (501) exceeds` | 양방향 참조 |
| 오류 없이 값이 비어 있다 | 이름이 다르다. getter 이름과 JSON 이름을 비교한다 |

## 더 깊이

- **MapStruct**: Entity와 DTO를 옮기는 코드를 compile할 때 만든다. Lombok과 함께 쓰면 `lombok-mapstruct-binding`이 필요하다.[^mapstruct] [공식 문서](https://mapstruct.org/documentation/stable/reference/html/)
- **JSpecify**: `@NullMarked`를 붙이면 `null`이 될 수 있는 곳만 `@Nullable`로 적는다. IDE와 검사 도구가 읽는다.[^jspecify] [공식 문서](https://jspecify.dev/docs/user-guide/)
- **@SuperBuilder**: 상속 관계에서 builder를 만든다. [공식 문서](https://projectlombok.org/features/SuperBuilder)
- **@JsonView와 Mix-in**: class를 고치지 않고 상황마다 다른 필드를 내보낸다. [jackson-docs](https://github.com/FasterXML/jackson-docs)
- **XML, YAML, CSV**: 같은 databind에 형식만 바꿔 끼운다. [jackson-dataformats-text](https://github.com/FasterXML/jackson-dataformats-text)
- **Kotlin module**: 기본값과 null 여부를 이해한다. [jackson-module-kotlin](https://github.com/FasterXML/jackson-module-kotlin)

# 면접 질문

## Lombok은 어떻게 동작하나요?

compile할 때 annotation processor로 `javac`에 끼어든다. `javac`가 소스를 AST로 만들면 Lombok이 annotation을 보고 그 AST에 method를 넣는다. 그래서 `.class`에는 직접 쓴 것과 같은 method가 있고, 실행할 때는 Lombok이 필요 없다.

표준 annotation processing API는 새 파일을 만드는 것까지만 허용한다. Lombok은 `javac` 내부를 직접 고친다. 그래서 JDK 버전에 민감하고, JDK를 올릴 때 Lombok도 함께 올려야 한다.

## JPA Entity에 @Data를 쓰면 왜 안 되나요?

세 가지 문제가 있다. 첫째, `hashCode`가 모든 필드로 계산되어 저장하면서 `id`가 채워지면 값이 바뀐다. `HashSet`에 넣은 Entity를 다시 찾지 못한다. 둘째, 양방향 연관이면 `toString`과 `hashCode`가 서로를 불러 `StackOverflowError`가 난다. Lazy Loading인 필드를 건드려 SQL이 나가기도 한다. 셋째, 모든 필드에 setter가 열려 어디서나 상태를 바꿀 수 있다.

`@Getter`와 `protected` 기본 생성자만 붙이고, `equals`는 `id`로 직접 쓴다. 상태는 `cancel()` 같은 method로 바꾼다.

## Entity를 API 응답으로 바로 내보내면 무엇이 문제인가요?

양방향 참조에서 무한 재귀가 나고, Lazy Loading 필드를 읽으며 예상하지 못한 SQL이 나간다. 비밀번호 hash 같은 내부 필드가 새어 나갈 수 있다. 컬럼 이름을 바꾸면 API도 함께 바뀐다.

그래서 응답용 record를 따로 만들어 필요한 값만 옮긴다. class가 늘어나는 대신 DB와 API를 따로 바꿀 수 있다.

## Jackson은 JSON을 어떻게 객체로 만드나요?

class를 살펴 만드는 방법을 정한다. record나 생성자가 하나인 class는 값을 모아 생성자를 한 번 부른다. 기본 생성자가 있으면 빈 객체를 만든 뒤 setter를 부른다. 분석한 결과는 mapper에 저장해 다시 쓰므로 mapper는 하나를 만들어 계속 쓴다.

생성자 방식은 parameter 이름이 필요하다. `-parameters`로 compile하거나 `@JsonProperty`로 적는다. 요청 DTO에는 불변이고 검증을 한곳에 둘 수 있는 record를 쓴다.

## 요청에 필드가 빠졌는데 0으로 저장됐습니다. 왜 그럴까요?

DTO의 필드가 `int`이기 때문이다. Jackson은 오지 않은 값에 타입의 기본값을 넣는다. `int`는 0, `boolean`은 `false`다. 필드 이름에 오타가 있어도 모르는 필드를 넘어가는 설정이라 같은 일이 생긴다.

`Integer`로 바꾸면 `null`로 남고, `@NotNull`과 `@Valid`로 400을 돌려줄 수 있다. 서버끼리라면 `FAIL_ON_MISSING_CREATOR_PROPERTIES`로 바로 실패하게 할 수도 있다.

## JSON을 읽는 것이 왜 보안 문제가 되나요?

JSON이 만들 class를 고를 수 있게 하면 문제가 된다. default typing이나 `Id.CLASS`를 켜면 공격자가 class 이름을 적어 보낸다. classpath에 만들어지면서 위험한 일을 하는 class가 있으면 원격 코드 실행으로 이어진다.

기본 설정에서는 꺼져 있다. 여러 타입이 필요하면 `Id.NAME`으로 이름을 정하고 허용할 class만 적는다. 버전도 최신 패치로 유지한다.

# 최신 동향

- **Jackson 3**: 3.0이 2025년 10월에 나왔다. package가 `tools.jackson`으로 바뀌고 날짜, 모르는 필드, enum의 기본값이 달라졌다.[^rel30][^jstep2] LTS는 2026년 2월의 3.1이고, 최신은 2026년 11월에 나온 3.3이다.[^rel31][^rel33]
- **Spring Boot 4의 기본이 Jackson 3**: Jackson 2 지원은 옮기는 동안만 쓰라고 남겨 두었고, 앞으로 4.x에서 없어진다.[^bootjson] `@JsonComponent`는 `@JacksonComponent`가 됐다.[^mig40]
- **Lombok 1.18.40의 동작 변화**: 2025년 9월부터 필드의 `@JsonProperty`를 getter와 setter로 복사하지 않는다. 옛 동작이 필요하면 `lombok.copyJacksonAnnotationsToAccessors`를 켠다. JDK 25 지원도 여기서 들어왔다.[^lochange]
- **Lombok과 Jackson 3**: 2026년 3월의 1.18.44부터 `@Jacksonized`가 두 버전을 모두 지원한다. 어느 쪽인지 적지 않으면 경고가 나온다. 2026년 9월의 1.18.48은 JDK 27을 지원하고 `@SuperBuilder`를 정식 package로 옮겼다.[^lochange]

# 이어지는 레슨

## 먼저

- [Java](java.md): record, `equals`와 `hashCode`, annotation
- [Gradle](gradle.md): `compileOnly`와 `annotationProcessor`

## 다음

- [Spring Boot](spring-boot.md): `@RequestBody`, `@Valid`, 오류 응답
- [JPA와 Hibernate](jpa-hibernate.md): Entity, Lazy Loading, 연관 관계
- [OpenAPI와 Swagger](openapi-swagger.md): DTO로 API 문서를 만드는 방법

[^losetup]: Lombok: Gradle setup
[^lombokexec]: Lombok: Execution path
[^filer]: Java SE 25 API: Filer
[^jdk23]: JDK 23 Release Notes
[^data]: Lombok: @Data
[^loctor]: Lombok: @NoArgsConstructor, @RequiredArgsConstructor, @AllArgsConstructor
[^builder]: Lombok: @Builder
[^lonn]: Lombok: @NonNull
[^loconf]: Lombok: Configuration system
[^delombok]: Lombok: delombok
[^jacksonized]: Lombok: @Jacksonized
[^lochange]: Lombok Changelog
[^jep395]: JEP 395: Records
[^databind]: jackson-databind
[^annotations]: jackson-annotations
[^core]: jackson-core
[^rels]: Jackson Releases
[^rel30]: Jackson Release 3.0
[^rel31]: Jackson Release 3.1
[^rel33]: Jackson Release 3.3
[^jstep2]: JSTEP-2: Jackson 3 default settings
[^mig3]: Migrating from Jackson 2 to Jackson 3
[^poly]: Jackson: Polymorphic Deserialization
[^owasp]: OWASP: Deserialization Cheat Sheet
[^bootjson]: Spring Boot: JSON
[^boot35]: Spring Boot 3.5: Customize the Jackson ObjectMapper
[^bootplugin]: Spring Boot Gradle Plugin: Reacting to Other Plugins
[^mig40]: Spring Boot 4.0 Migration Guide
[^mapstruct]: MapStruct Reference Guide
[^jspecify]: JSpecify: Nullness User Guide
