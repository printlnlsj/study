---
type: Entity
title: OpenAPI와 Swagger
description: HTTP API를 기계가 읽는 문서로 적는 표준과 그 도구들. springdoc으로 문서 만들기, required와 null의 함정, TypeScript client 생성, breaking change 검사, 운영 노출 막기까지.
tags: [openapi, swagger, springdoc, api, backend, frontend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: openapi-swagger.lesson.json
sources:
  - id: oas31
    resource: https://spec.openapis.org/oas/v3.1.2.html
    title: "OpenAPI Specification v3.1.2"
  - id: oas32
    resource: https://spec.openapis.org/oas/v3.2.1.html
    title: "OpenAPI Specification v3.2.1"
  - id: oas32blog
    resource: https://www.openapis.org/blog/2025/09/23/announcing-openapi-v3-2
    title: "OpenAPI Initiative: Announcing OpenAPI v3.2"
  - id: oasrel
    resource: https://github.com/OAI/OpenAPI-Specification/releases
    title: "OpenAPI Specification: GitHub releases"
  - id: sdprop
    resource: https://springdoc.org/core-properties.html
    title: "springdoc-openapi: Core properties"
  - id: sdui
    resource: https://springdoc.org/properties.html
    title: "springdoc-openapi: Properties"
  - id: sdfaq
    resource: https://springdoc.org/faq.html
    title: "springdoc-openapi: FAQ"
  - id: sdplug
    resource: https://springdoc.org/plugins.html
    title: "springdoc-openapi: Maven and Gradle plugins"
  - id: sdmcp
    resource: https://springdoc.org/mcp.html
    title: "springdoc-openapi: MCP support"
  - id: sdcl
    resource: https://raw.githubusercontent.com/springdoc/springdoc-openapi/main/CHANGELOG.md
    title: "springdoc-openapi: CHANGELOG"
  - id: hey
    resource: https://heyapi.dev/
    title: "Hey API: openapi-ts"
  - id: ots
    resource: https://openapi-ts.dev/introduction
    title: "openapi-typescript: Introduction"
  - id: orval
    resource: https://orval.dev/
    title: "orval"
  - id: gen
    resource: https://openapi-generator.tech/docs/generators
    title: "OpenAPI Generator: Generators List"
  - id: oasdiff
    resource: https://github.com/oasdiff/oasdiff/blob/main/docs/BREAKING-CHANGES.md
    title: "oasdiff: Breaking changes"
  - id: redocly
    resource: https://redocly.com/docs/cli/commands/lint
    title: "Redocly CLI: lint"
  - id: spectral
    resource: https://github.com/stoplightio/spectral
    title: "Spectral"
  - id: prism
    resource: https://github.com/stoplightio/prism
    title: "Prism"
  - id: pact
    resource: https://docs.pact.io/
    title: "Pact: Introduction"
  - id: mvcver
    resource: https://docs.spring.io/spring-framework/reference/web/webmvc-versioning.html
    title: "Spring Framework: API Versioning"
---

# 한 줄 정의

OpenAPI는 HTTP API의 경로, 요청, 응답을 기계가 읽을 수 있게 JSON이나 YAML로 적는 표준 형식이고, Swagger는 그 문서로 화면과 코드를 만드는 도구들의 이름이다.

# 핵심 용어

- **OpenAPI Description**: OpenAPI 형식으로 적은 문서. 흔히 `openapi.json`이나 `openapi.yaml`이다.
- **Operation**: 경로 하나와 HTTP method 하나의 조합. `operationId`가 고유한 이름이다.
- **Schema**: 데이터의 모양. JSON Schema 문법으로 적는다.
- **$ref**: 다른 곳에 적은 부품을 가리키는 참조.
- **springdoc-openapi**: Spring 코드에서 OpenAPI 문서를 만드는 라이브러리.
- **Code-first와 Design-first**: 코드에서 문서를 뽑는 방식과, 문서를 먼저 합의하고 코드를 쓰는 방식.
- **Breaking change**: 이미 돌고 있는 client를 깨뜨리는 변경.
- **Contract test**: 서버와 client가 같은 계약을 지키는지 확인하는 test.

# 외워둘 숫자

- 최신 OpenAPI: 3.2.1. 3.2.0은 2025년 9월에 나왔다[^oas32][^oasrel]
- 확인한 springdoc: 3.3.1. Spring Boot 4는 3.x, Spring Boot 3은 2.x를 쓴다[^sdfaq]
- springdoc이 만드는 문서의 기본 형식: OpenAPI 3.1[^sdprop]
- 문서 주소: `/v3/api-docs`, `/v3/api-docs.yaml`. 화면 주소: `/swagger-ui.html`[^sdui]
- `springdoc.api-docs.enabled`, `springdoc.swagger-ui.enabled` 기본값: 둘 다 `true`[^sdui]
- `required` 기본값: 비어 있음. 적지 않은 필드는 "없을 수도 있다"는 뜻이다[^oas31]

# 전체 정리

## 시작하기: springdoc과 Swagger UI

Spring MVC라면 dependency 하나로 시작한다. 설정은 없어도 된다.

```xml
<dependency>
  <groupId>org.springdoc</groupId>
  <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
  <version>3.3.1</version>
</dependency>
```

| 주소 | 나오는 것 |
|---|---|
| `/v3/api-docs` | OpenAPI 문서(JSON) |
| `/v3/api-docs.yaml` | OpenAPI 문서(YAML) |
| `/swagger-ui.html` | `/swagger-ui/index.html`로 redirect되는 화면 |

화면이 필요 없으면 이름에서 `-ui`를 뺀 `springdoc-openapi-starter-webmvc-api`를 넣는다. WebFlux는 `webmvc`를 `webflux`로 바꾼다.

- **version을 맞춘다.** Spring Boot 4는 springdoc 3.x, Spring Boot 3은 2.x다.[^sdfaq] 공식 FAQ에 Spring Boot version마다 맞는 springdoc version 표가 있다. Spring Boot를 올릴 때 함께 올린다.
- 문서는 첫 요청 때 만든다. 첫 화면이 느리면 `springdoc.pre-loading-enabled=true`로 켜질 때 만들어 둔다.
- Spring Security를 쓰면 위 경로를 허용해야 화면이 뜬다. 개발 환경에만 허용한다.
- Python의 FastAPI는 같은 기능이 내장돼 있다. [FastAPI](fastapi.md)에서 다룬다.

## 문서 구조: paths, components, $ref

맨 위에 오는 항목은 다음과 같다.

| 항목 | 담는 것 |
|---|---|
| `openapi` | 문서 **형식**의 version |
| `info` | API 이름, 설명, API의 version |
| `servers` | 기본 주소. 환경마다 하나씩 |
| `paths` | 경로와 Operation |
| `components` | schema, parameter, response, securityScheme 부품 |
| `security` | 모든 Operation에 적용할 인증 |
| `tags` | Operation 묶음. 화면의 목차가 된다 |
| `webhooks` | 우리가 상대에게 보내는 요청(3.1부터) |

같은 모양을 두 번 적지 않으려면 `components`에 두고 `$ref`로 가리킨다.

```yaml
paths:
  /products/{id}:
    get:
      operationId: getProduct
      parameters:
        - $ref: '#/components/parameters/ProductId'
      responses:
        '200':
          description: 상품 하나
          content:
            application/json:
              schema: { $ref: '#/components/schemas/Product' }
        '404':
          $ref: '#/components/responses/NotFound'
```

- `operationId`는 문서 전체에서 겹치면 안 되고 대소문자를 구분한다.[^oas32] client의 함수 이름이 되므로 바꾸면 client 코드도 바뀐다.
- 경로의 `{}` 이름만 다른 `/products/{id}`와 `/products/{no}`는 같은 경로라서 함께 둘 수 없다.[^oas32]
- 문서가 길어지면 파일을 나눠 `$ref: './product.yaml'`로 잇는다. 도구가 여러 파일을 못 읽으면 `redocly bundle`로 하나로 합친다.

## Schema: required, null, enum, oneOf

client 코드의 품질은 여기서 정해진다. 가장 자주 틀리는 것은 **필드가 없음**과 **값이 `null`**의 구분이다.

| schema | TypeScript | 뜻 |
|---|---|---|
| `required`에 있음 | `memo: string` | 언제나 값이 있다 |
| `required`에 없음 | `memo?: string` | 필드가 없을 수 있다 |
| `required` + `type: [string, 'null']` | `memo: string \| null` | 필드는 있고 값이 `null`일 수 있다 |
| 둘 다 아님 | `memo?: string \| null` | 둘 다 가능 |

- 오류를 줄이려면 응답의 필드는 되도록 모두 `required`로 두고, 없을 수 있는 값만 `null`을 허용한다.
- `format: int64`는 Java의 `long`이다. JavaScript의 `number`는 2의 53제곱보다 큰 정수를 정확히 담지 못한다. 큰 번호는 문자열로 보낸다. 이유는 [JavaScript](javascript.md)에 있다.
- 금액이나 시각은 `description`에 단위와 시간대를 적는다. 시각은 `format: date-time`을 쓴다.

모양이 여러 가지인 응답은 `oneOf`와 `discriminator`로 적는다.

```yaml
Payment:
  oneOf:
    - $ref: '#/components/schemas/CardPayment'
    - $ref: '#/components/schemas/TransferPayment'
  discriminator:
    propertyName: method
```

`discriminator`는 어느 schema인지 알려 주는 **힌트**일 뿐이고, 검증 결과를 바꾸지 않는다.[^oas32] 도구마다 지원이 다르니 생성된 코드를 직접 확인한다.

## OpenAPI 3.0, 3.1, 3.2

도구가 어느 version까지 읽는지가 가장 중요하다. 최신이라고 바로 올리지 않는다.

| | 3.0 | 3.1 | 3.2 |
|---|---|---|---|
| schema 문법 | JSON Schema와 비슷하지만 다름 | JSON Schema 2020-12 | 같다 |
| `null` 표현 | `nullable: true` | `type: [string, 'null']` | 같다 |
| `webhooks` | 없다 | 있다 | 있다 |
| 새 method | - | - | `query`, `additionalOperations` |
| streaming 응답 | 표현 못 한다 | 표현 못 한다 | `itemSchema`(SSE, JSON Lines) |
| `tags` | 한 단계 | 한 단계 | `parent`로 계층을 만든다 |

셋째 자리 숫자는 설명만 고친 것이라 기능이 같다.[^oas32] 문서에는 `3.1.0`처럼 적어도 된다.

springdoc은 기본이 3.1이다. 3.0만 읽는 도구를 쓰면 바꾼다.

```properties
springdoc.api-docs.version=openapi_3_0
```

이렇게 하니 문서의 첫 줄이 `3.0.1`이 됐다. 확인한 springdoc 3.3.1에는 3.2로 만드는 설정이 없었다. 3.2가 필요하면 문서를 직접 쓰는 Design-first로 간다.

3.0에서 3.1로 올릴 때는 `nullable`과 `exclusiveMinimum`부터 본다. 3.0에서 `exclusiveMinimum`은 `true`였지만 3.1에서는 숫자를 직접 적는다.

## springdoc annotation

타입에서 나오지 않는 것만 annotation으로 채운다. 전부 다 적으면 코드보다 annotation이 길어진다.

| annotation | 적는 것 |
|---|---|
| `@Tag` | Controller의 묶음 이름 |
| `@Operation` | `summary`, `description`, `operationId` |
| `@Schema` | 필드 설명, 예시, `requiredMode`, `types` |
| `@Parameter` | parameter 설명 |
| `@ApiResponse` | 상태 코드마다의 응답 |
| `@Hidden` | 문서에서 뺀다 |

```java
@Tag(name = "상품")
@RestController
@RequestMapping(path = "/products", produces = MediaType.APPLICATION_JSON_VALUE)
class ProductController {
  @Operation(operationId = "getProduct", summary = "상품 하나 조회")
  @ApiResponse(responseCode = "200", description = "상품")
  @ApiResponse(responseCode = "404", description = "없는 상품",
      content = @Content(schema = @Schema(implementation = ProblemDetail.class)))
  @GetMapping("/{id}")
  Product get(@PathVariable long id) { … }
}
```

돌려 보며 발견한 것들이다.

- **`operationId`를 적지 않으면 메서드 이름이 된다.** 두 Controller에 `get`이 있으니 하나가 `get_1`이 됐다. 어느 쪽에 숫자가 붙는지는 순서에 달려 있다. Controller를 하나 추가했는데 client 함수 이름이 바뀔 수 있다. 직접 적는다.
- `@RestControllerAdvice`의 404 처리기가 **모든 Operation에** 404 응답으로 붙었다. 상품 목록처럼 404가 없는 곳에도 붙는다. `springdoc.override-with-generic-response=false`로 끄고 필요한 곳에 적는다.
- validation 실패의 400은 저절로 적히지 않았다.
- 반환 타입이 `Map<String, Object>`면 문서에는 아무 정보가 없다. DTO를 만든다.

## springdoc 설정과 GroupedOpenApi

| 설정 | 하는 일 |
|---|---|
| `springdoc.paths-to-match` | 문서에 넣을 경로 |
| `springdoc.packages-to-scan` | 읽을 패키지 |
| `springdoc.api-docs.path` | 문서 주소 |
| `springdoc.writer-with-order-by-keys` | key 순서를 고정한다. 기본 `false` |
| `springdoc.show-actuator` | Actuator endpoint도 넣는다. 기본 `false` |

사용자용과 관리자용을 나눌 때는 **`GroupedOpenApi`**를 쓴다.

```java
@Bean
GroupedOpenApi publicApi() {
  return GroupedOpenApi.builder().group("public").pathsToMatch("/products/**").build();
}

@Bean
GroupedOpenApi adminApi() {
  return GroupedOpenApi.builder().group("admin").pathsToMatch("/admin/**").build();
}
```

문서가 `/v3/api-docs/public`과 `/v3/api-docs/admin`으로 나뉘고, 화면 오른쪽 위에서 고를 수 있다. client도 그룹마다 따로 만들면 관리자 API의 타입이 사용자 화면 코드에 섞이지 않는다.

- 그룹은 **보여 주는 범위**를 나눌 뿐 접근을 막지 않는다. 전체 문서인 `/v3/api-docs`도 그대로 남아 있다.
- `openapi.json`을 Git에 넣고 비교한다면 `writer-with-order-by-keys=true`를 켠다. 순서만 바뀐 diff가 사라진다.
- 서버 주소는 요청이 들어온 주소로 채워진다. proxy 뒤에서 `http://`로 잘못 나오면 `server.forward-headers-strategy`를 확인한다. [nginx](nginx.md)의 `X-Forwarded-Proto`가 필요하다.

## 인증: securitySchemes

인증 방법을 `components.securitySchemes`에 적고, `security`로 어디에 쓸지 정한다.

| 방식 | `type` | 추가로 적는 것 |
|---|---|---|
| Bearer token, JWT | `http` | `scheme: bearer`, `bearerFormat: JWT` |
| API key | `apiKey` | `in: header`, `name: X-API-Key` |
| 세션 쿠키 | `apiKey` | `in: cookie`, `name: JSESSIONID` |
| OAuth 2.0 | `oauth2` | `flows`, `scopes` |
| OpenID Connect | `openIdConnect` | `openIdConnectUrl` |

```java
@Configuration
@OpenAPIDefinition(
    info = @Info(title = "상품 API", version = "1.0.0"),
    security = @SecurityRequirement(name = "bearer"))
@SecurityScheme(name = "bearer", type = SecuritySchemeType.HTTP, scheme = "bearer", bearerFormat = "JWT")
class ApiDocs {}
```

Swagger UI에 Authorize 버튼이 생기고, 넣은 token이 요청의 `Authorization` 헤더에 붙는다.

- **이것은 표시일 뿐 인증을 하지 않는다.** 실제로 막는 것은 [Spring Security](spring-security.md)다. 둘이 어긋날 수 있으니, 인증 없이 부르면 401이 나는지 test로 확인한다.
- 로그인 API처럼 인증이 필요 없는 곳은 `security: []`로 전체 설정을 비운다.[^oas32] springdoc에서는 메서드에 빈 `@SecurityRequirements`를 붙이니 이렇게 나왔다. `@Operation(security = {})`로는 바뀌지 않았다.
- `persistAuthorization`은 token을 브라우저에 남긴다. 기본 `false`를 유지한다.

## Code generator

무엇을 만들 것인지에 따라 고른다.

| 도구 | 만드는 것 | 맞는 경우 |
|---|---|---|
| Hey API `openapi-ts` | TypeScript 타입과 호출 함수 | 새 프런트엔드 프로젝트[^hey] |
| orval | 함수와 TanStack Query hook, mock | 서버 상태를 [TanStack Query](tanstack-query-zustand.md)로 관리한다[^orval] |
| openapi-typescript | 타입만 | 이미 쓰고 있을 때. 새 기능은 더 나오지 않는다[^ots] |
| openapi-generator | Java, Kotlin, Python, Go 등의 client와 server | 여러 언어가 필요하다[^gen] |

```bash
npx @hey-api/openapi-ts -i openapi.json -o src/client
npx tsc --noEmit
```

- 생성한 코드는 **손으로 고치지 않는다**. 다음 생성 때 사라진다. 공통 헤더나 오류 처리는 generator가 주는 설정이나 감싸는 함수에 둔다.
- 생성기 version을 `package.json`에 고정한다. version이 바뀌면 만들어진 코드도 통째로 바뀐다.
- 생성한 코드를 Git에 넣을지 정한다. 넣으면 PR에서 변경이 보이고 서버 없이 빌드된다. 넣지 않으면 저장소가 깨끗하지만 빌드마다 문서가 필요하다. 넣는다면 CI에서 다시 생성해 diff가 없는지 확인한다.
- **타입은 실행할 때 검사하지 않는다.** 서버가 문서와 다른 값을 보내면 그대로 통과한다. 중요한 응답은 Zod 같은 도구로 실행 중에 검증한다.
- Java 서버끼리 부를 때는 호출하는 쪽에서 [WebClient](webclient.md)를 감싼 client를 만들 수 있다.

## CI: 문서 파일과 breaking change

문서를 비교하려면 먼저 **파일로 뽑아야** 한다. 서버를 띄우지 않고 test 하나로 만들 수 있다.

```java
@SpringBootTest(properties = "springdoc.writer-with-order-by-keys=true")
@AutoConfigureMockMvc
class OpenApiFileTest {
  @Autowired MockMvcTester mvc;

  @Test
  void writesOpenApiFile() throws Exception {
    var result = mvc.get().uri("/v3/api-docs").exchange();
    assertThat(result).hasStatusOk();
    Files.writeString(Path.of("target/openapi.json"), result.getResponse().getContentAsString());
  }
}
```

Maven과 Gradle plugin도 있다. 애플리케이션을 잠깐 띄워 문서를 받는다.[^sdplug]

PR마다 도는 순서는 이렇다.

1. 서버를 빌드하며 `openapi.json`을 만든다.
2. main의 문서와 `oasdiff breaking --fail-on ERR`로 비교한다.
3. client를 다시 생성하고 `tsc`를 돌린다.

| 변경 | 요청 | 응답 |
|---|---|---|
| 선택 필드 추가 | 안전 | 안전 |
| 필수 필드 추가 | **breaking** | 안전 |
| 필드 삭제 | 대개 안전 | **breaking** |
| enum 값 추가 | 안전 | **breaking** |
| enum 값 삭제, 범위 축소 | **breaking** | 안전 |

오른쪽과 왼쪽이 거의 반대다. 요청은 client가 보내고 응답은 client가 받기 때문이다. 요청에서 필드를 지울 때는 서버가 모르는 필드를 거절하지 않는지 확인한다. 의도한 변경은 oasdiff의 ignore 파일이나 PR 승인으로 통과시킨다.[^oasdiff] pipeline 구성은 [GitHub Actions](github-actions.md)에 있다.

## Lint, Mock, Contract test

**Lint**는 문서가 형식과 팀의 규칙을 지키는지 본다. Redocly CLI와 Spectral이 대표적이다.[^redocly][^spectral] springdoc이 만든 문서를 그대로 넣어 보니 Redocly는 오류 3개와 경고 2개를 냈다. `summary`가 없는 Operation, `localhost`로 적힌 server 같은 것이다.

**Mock**은 문서만으로 가짜 서버를 띄우는 것이다. 서버가 나오기 전에 화면을 만들 수 있다. Prism은 요청도 검증한다.[^prism]

```bash
npx @stoplight/prism-cli mock openapi.json
```

필수 필드가 빠지고 가격이 음수인 요청을 보내니 422와 함께 이렇게 답했다.

```text
Request body must have required property 'name'
price must be >= 0
```

`example`이 없는 필드는 `"string"`처럼 채워진다. `@Schema(example = "9000")`을 적어 두면 mock도 쓸 만해진다.

**Contract test**는 실제 동작이 계약과 같은지 본다. 두 방향이 있다.

| 방식 | 기준 | 맞는 경우 |
|---|---|---|
| 문서 기준 | 서버 응답이 OpenAPI 문서와 맞나 | Design-first, 공개 API |
| consumer-driven (Pact) | client가 쓰는 부분만 서버가 지키나 | client가 누군지 아는 내부 API[^pact] |

Code-first에서는 문서가 코드에서 나오므로 타입은 맞는다. 하지만 "404를 준다고 적었는데 500이 난다" 같은 것은 test로만 알 수 있다.

## API versioning과 Deprecation

breaking change를 피할 수 없을 때 version을 나눈다. 먼저 **version 없이 할 수 있는지** 본다. 새 필드를 추가하고, client가 옮긴 뒤 옛 필드를 지우면 된다.

| 방식 | 예 | 특징 |
|---|---|---|
| 경로 | `/v2/products` | 눈에 보인다. 문서와 로그에서 나누기 쉽다 |
| 헤더 | `X-API-Version: 2` | 주소가 그대로다. 브라우저로 테스트하기 어렵다 |
| media type | `Accept: application/json;version=2` | 같은 자원의 다른 표현이라는 뜻에 맞다 |

Spring Framework 7은 `@GetMapping(version = "2")`로 version을 나눈다.[^mvcver] springdoc으로 문서를 만들어 보니 **두 version이 Operation 하나로 합쳐졌다**. 응답은 `oneOf`로 묶이고 헤더에는 `enum: ['2', '1']`이 적힌다. client 타입이 두 모양의 union이 되어 쓰기 불편하다. version마다 문서를 나누고 싶으면 경로 방식과 `GroupedOpenApi`가 단순하다.

없앨 API는 세 단계로 알린다.

1. 문서에 `deprecated: true`를 적는다. Java의 `@Deprecated`나 `@Operation(deprecated = true)`를 쓴다. 생성된 TypeScript 함수에 취소선이 보인다.
2. 응답에 `Deprecation`과 `Sunset` 헤더를 보낸다. Spring의 `StandardApiVersionDeprecationHandler`가 해 준다.[^mvcver]
3. 접근 로그로 **실제 호출이 0인지 확인하고** 지운다.

## 운영 노출과 보안

단계에서 봤듯 화면만 끄면 문서가 남는다. 설정마다 상태 코드를 확인했다.

| 설정 | `/swagger-ui.html` | `/v3/api-docs` |
|---|---|---|
| 기본값 | 열림 | 200 |
| `springdoc.swagger-ui.enabled=false` | 404 | **200** |
| `springdoc.api-docs.enabled=false` | 404 | 404 |

```yaml
# application-prod.yml
springdoc:
  api-docs:
    enabled: false
```

기본이 열림이므로 **운영 profile에서 끄는 것을 잊기 쉽다**. 반대로 기본 설정에서 끄고 개발 profile에서만 켜는 편이 안전하다. 배포 뒤 확인 목록에 `/v3/api-docs`가 404인지 넣는다.

- 운영에서도 봐야 하면 VPN 안쪽이나 management port로만 연다. `springdoc.use-management-port=true`를 쓴다.[^sdprop]
- Swagger UI의 Try it out은 **실제 요청**을 보낸다. 운영에 연결된 화면에서 삭제 API를 누르면 정말 지워진다. `springdoc.swagger-ui.supportedSubmitMethods`를 비우면 버튼이 사라진다.[^sdui]
- `description`과 `example`에 내부 주소, 실제 token, 실제 회원 정보를 적지 않는다. 문서는 생각보다 멀리 간다.
- Swagger UI도 의존성이다. springdoc 3.2.1은 화면에 들어 있는 라이브러리의 취약점을 고친 release다.[^sdcl] [의존성 보안](../concepts/dependency-security.md) 점검 대상에 넣는다.

## 더 깊이

- **Arazzo**: 로그인하고, 주문하고, 결제하는 식의 여러 API 호출 순서를 적는 표준. [공식 문서](https://spec.openapis.org/arazzo/latest.html)
- **Overlay**: 원본 문서를 고치지 않고 설명이나 예시를 덧씌우는 표준. [공식 문서](https://spec.openapis.org/overlay/latest.html)
- **3.0에서 3.1로 올리기**: 바뀐 문법을 하나씩 짚는다. [공식 문서](https://learn.openapis.org/upgrading/v3.0-to-v3.1.html)
- **springdoc 모듈**: WebFlux, Spring Security, Spring Data와의 연결, Scalar 화면. [공식 문서](https://springdoc.org/modules.html)
- **springdoc의 MCP 지원**: 문서화된 API를 AI agent의 tool로 내보낸다. 기본은 꺼져 있다. [공식 문서](https://springdoc.org/mcp.html)

# 면접 질문

## OpenAPI와 Swagger는 무엇이 다른가요?

OpenAPI는 HTTP API를 적는 **표준 형식**이고 Swagger는 그 형식을 쓰는 **도구들의 이름**이다. 원래 형식의 이름도 Swagger였다. 2015년에 Swagger 2.0이 OpenAPI Initiative에 기증되면서 OpenAPI가 됐다.[^oas32]

그래서 "OpenAPI 문서를 springdoc으로 만들고 Swagger UI로 본다"고 말하면 정확하다. 문서는 화면을 위한 것만이 아니다. client 생성, mock, breaking change 검사가 모두 같은 문서에서 나온다.

## API 문서가 실제 코드와 다르지 않게 하려면요?

손으로 쓰지 않고 한쪽에서 다른 쪽을 만든다. Code-first라면 springdoc이 Controller에서 문서를 만들고, 그 문서에서 프런트엔드의 타입을 만든다. 서버가 필드를 바꾸면 프런트엔드 컴파일이 깨져 바로 안다.

그래도 저절로 되지 않는 것이 있다. 오류 응답, 단위, 필수 여부다. 특히 응답 필드의 `required`는 직접 적어야 한다. 빠지면 모든 필드가 `undefined`일 수 있는 타입이 된다.

## 어떤 변경이 breaking change인가요?

요청과 응답을 나눠 본다. 요청은 조건이 **까다로워지면** 깨진다. 필수 필드를 추가하거나 최댓값을 줄이는 경우다. 응답은 약속이 **약해지면** 깨진다. 필드를 지우거나, client가 모르는 enum 값을 새로 보내는 경우다.

사람이 매번 판단하면 놓치므로 CI에서 `oasdiff`로 main의 문서와 비교한다.[^oasdiff] 꼭 바꿔야 하면 새 필드를 추가하고, client가 옮긴 뒤 옛 필드를 지운다.

## Code-first와 Design-first 중 무엇을 고르나요?

한 팀이 서버와 화면을 함께 배포하면 Code-first다. 빠르고 문서가 코드에서 어긋나지 않는다. 대신 코드를 무심코 바꾸면 계약도 바뀌므로 breaking change 검사를 꼭 둔다.

여러 팀이나 외부 회사가 쓰는 API면 Design-first다. 문서를 먼저 합의하면 서버가 나오기 전에 mock으로 화면을 만들 수 있다. 이때는 서버가 문서를 지키는지 contract test로 확인한다.

## 운영에서 Swagger UI를 어떻게 관리하나요?

기본 설정에서 끄고 개발 환경에서만 켠다. 이때 화면만 끄면 `/v3/api-docs`가 남는다. `springdoc.api-docs.enabled=false`로 문서까지 닫고, 배포 뒤 404인지 확인한다.

문서를 감추는 것이 보안의 전부는 아니다. 주소를 몰라도 추측할 수 있다. API마다 인증과 권한 검사가 있어야 하고, 문서를 닫는 것은 정보를 덜 주는 보조 수단이다.

# 최신 동향

- **OpenAPI 3.2**: 2025년 9월에 나왔다. streaming 응답의 항목을 적는 `itemSchema`, `QUERY` method, 계층형 tag가 들어왔다.[^oas32blog] LLM API처럼 SSE로 답하는 API를 이제 문서로 적을 수 있다. 2026년 9월에 3.2.1이 나왔다.[^oasrel]
- **springdoc 3.x**: Spring Boot 4를 지원한다. 2026년 11월의 3.2.1부터 Jackson 3을 쓰고 swagger annotation의 artifact 이름도 바뀌었다. 직접 적어 둔 dependency가 있으면 함께 고친다.[^sdcl]
- **openapi-typescript의 유지보수 모드**: 새 기능이 더 나오지 않는다고 공식 사이트가 밝혔다.[^ots] 새 프로젝트는 Hey API나 orval을 먼저 본다.
- **API 문서를 AI agent의 tool로**: springdoc이 문서화된 endpoint를 MCP tool로 내보내는 모듈을 냈다. 기본은 꺼져 있다.[^sdmcp] 켜면 agent가 부를 수 있는 API가 되므로 범위와 권한을 먼저 정한다. MCP는 [MCP 레슨](mcp.md)에서 다룬다.

# 이어지는 레슨

## 먼저

- [Spring Boot](spring-boot.md): Controller, validation, profile
- [TypeScript](typescript.md): 생성한 타입이 컴파일에서 하는 일

## 다음

- [FastAPI](fastapi.md): 문서 생성이 framework에 내장된 경우
- [TanStack Query와 Zustand](tanstack-query-zustand.md): 생성한 client를 화면에서 쓰기
- [Spring Security](spring-security.md): 문서에 적은 인증을 실제로 막기

[^oas31]: OpenAPI Specification v3.1.2
[^oas32]: OpenAPI Specification v3.2.1
[^oas32blog]: OpenAPI Initiative: Announcing OpenAPI v3.2
[^oasrel]: OpenAPI Specification: GitHub releases
[^sdprop]: springdoc-openapi: Core properties
[^sdui]: springdoc-openapi: Properties
[^sdfaq]: springdoc-openapi: FAQ
[^sdplug]: springdoc-openapi: Maven and Gradle plugins
[^sdmcp]: springdoc-openapi: MCP support
[^sdcl]: springdoc-openapi: CHANGELOG
[^hey]: Hey API: openapi-ts
[^ots]: openapi-typescript: Introduction
[^orval]: orval
[^gen]: OpenAPI Generator: Generators List
[^oasdiff]: oasdiff: Breaking changes
[^redocly]: Redocly CLI: lint
[^spectral]: Spectral
[^prism]: Prism
[^pact]: Pact: Introduction
[^mvcver]: Spring Framework: API Versioning
