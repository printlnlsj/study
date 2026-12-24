---
type: Entity
title: Thymeleaf
description: 서버에서 HTML을 만드는 Java template engine. Server-Side Rendering 흐름, auto escape와 XSS, fragment, form binding과 CSRF, SSTI, SPA와의 선택 기준을 다룬다.
tags: [thymeleaf, spring, ssr, template-engine, xss, csrf]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: thymeleaf.lesson.json
sources:
  - id: using
    resource: https://www.thymeleaf.org/doc/tutorials/3.1/usingthymeleaf.html
    title: "Tutorial: Using Thymeleaf 3.1"
  - id: spring
    resource: https://www.thymeleaf.org/doc/tutorials/3.1/thymeleafspring.html
    title: "Tutorial: Thymeleaf + Spring"
  - id: layouts
    resource: https://www.thymeleaf.org/doc/articles/layouts.html
    title: "Thymeleaf Page Layouts"
  - id: mail
    resource: https://www.thymeleaf.org/doc/articles/springmail.html
    title: "Sending email in Spring with Thymeleaf"
  - id: relnotes
    resource: https://www.thymeleaf.org/releasenotes.html
    title: "Thymeleaf Release Notes"
  - id: rel318
    resource: https://github.com/thymeleaf/thymeleaf/releases/tag/thymeleaf-3.1.8.RELEASE
    title: "Thymeleaf 3.1.8 Release"
  - id: adv
    resource: https://github.com/thymeleaf/thymeleaf/security/advisories
    title: "Thymeleaf Security Advisories"
  - id: adv136410
    resource: https://github.com/thymeleaf/thymeleaf/security/advisories/GHSA-2wmw-5fmc-m25v
    title: "GHSA-2wmw-5fmc-m25v (CVE-2026-136410)"
  - id: bootprops
    resource: https://docs.spring.io/spring-boot/appendix/application-properties/index.html
    title: "Spring Boot: Common Application Properties"
  - id: bootweb
    resource: https://docs.spring.io/spring-boot/reference/web/servlet.html
    title: "Spring Boot: Servlet Web Applications"
  - id: devtools
    resource: https://docs.spring.io/spring-boot/reference/using/devtools.html
    title: "Spring Boot: Developer Tools"
  - id: csrf
    resource: https://docs.spring.io/spring-security/reference/servlet/exploits/csrf.html
    title: "Spring Security: CSRF"
  - id: htmx
    resource: https://htmx.org/docs/
    title: "htmx Documentation"
---

# 한 줄 정의

Thymeleaf는 서버에서 HTML template에 데이터를 채워 완성된 화면을 만드는 Java template engine이다. 출력을 기본으로 escape하고, Spring의 form binding·검증·CSRF 방어와 바로 이어진다.

# 핵심 용어

- **Server-Side Rendering(SSR)**: 서버가 완성된 HTML을 만들어 보내는 방식.
- **SPA(Single Page Application)**: 브라우저가 JavaScript로 화면을 만들고 API에서 데이터만 받는 방식.
- **Template engine**: template 파일과 데이터를 합쳐 결과 문서를 만드는 도구.
- **Model**: Controller가 template에 넘기는 이름과 값의 묶음.
- **Natural template**: 서버 없이 브라우저로 열어도 화면이 보이는 template.
- **Fragment**: 이름을 붙여 다른 template에서 불러 쓰는 HTML 조각.
- **Auto escape**: 값을 출력할 때 `<` 같은 문자를 자동으로 바꾸는 동작. `th:text`의 기본이다.
- **XSS(Cross-Site Scripting)**: 다른 사용자의 브라우저에서 공격자의 script가 실행되는 공격.
- **SSTI(Server-Side Template Injection)**: 입력이 template 코드로 해석되어 서버에서 실행되는 공격.
- **Form binding**: form 입력과 Java 객체의 field를 잇는 기능. `th:object`와 `th:field`를 쓴다.
- **CSRF token**: 다른 사이트에서 보낸 요청을 구분하려고 form에 넣는 임의의 값.
- **Preprocessing**: `__${...}__`를 먼저 계산해 표현식 자체를 만드는 문법.
- **HTMX**: HTML attribute로 요청을 보내고 받은 HTML 조각을 끼워 넣는 JavaScript 라이브러리.

# 외워둘 숫자

- template 위치: `classpath:/templates/`, 확장자 `.html`.[^bootprops]
- template cache: 기본으로 켜짐(`spring.thymeleaf.cache=true`)[^bootprops], 최대 200개.[^using]
- message 파일: `messages.properties`, encoding은 UTF-8.[^bootprops]
- CSRF token이 없을 때: 403.
- `th:each`의 `stat.index`는 0부터, `stat.count`는 1부터.[^using]
- 최신 버전: 3.1.8 (2026-12-22).[^relnotes] Spring Boot 4.2.1이 정한 버전은 3.1.7이다.

# 전체 정리

## 시작하기: starter와 첫 template

[Spring Boot](spring-boot.md)에서는 starter 하나로 끝난다. template 위치와 engine 설정을 Boot가 맡는다.[^bootweb]

```kotlin
implementation("org.springframework.boot:spring-boot-starter-thymeleaf")
```

```java
@Controller
class OrderController {
    @GetMapping("/orders")
    String list(Model model) {
        model.addAttribute("orders", orderService.findAll());
        return "orders/list";   // templates/orders/list.html
    }
}
```

| 돌려주는 값 | 결과 |
|---|---|
| `"orders/list"` | template 전체 |
| `"orders/list :: rows"` | `rows` fragment만 |
| `"redirect:/orders"` | 302 응답 |

자주 하는 실수는 세 가지다.

- `@RestController`를 쓰면 template 이름이 글자 그대로 본문에 나간다. `@Controller`를 쓴다.
- 이름 앞에 `/`를 붙이지 않는다. 경로가 `templates//orders/...`가 되어 IDE에서는 되고 jar에서는 실패할 수 있다.
- `static/`의 HTML은 Thymeleaf를 거치지 않는다. template은 반드시 `templates/`에 둔다.

HTML 문법이 조금 어긋나도 처리한다. 3.x의 HTML mode는 XML처럼 엄격하지 않다.

## Expression 다섯 가지

표현식은 기호로 구분한다.[^using] Spring과 함께 쓰면 `${}` 안의 언어는 **SpEL(Spring Expression Language)**이다.[^spring]

| 문법 | 이름 | 예 |
|---|---|---|
| `${...}` | Variable | `${order.item}` |
| `*{...}` | Selection | `th:object`로 고른 객체의 `*{item}` |
| `#{...}` | Message | `#{order.title}` |
| `@{...}` | Link URL | `@{/orders/{id}(id=${order.id})}` |
| `~{...}` | Fragment | `~{fragments/layout :: nav}` |

아래는 실제로 돌린 결과다.

```html
<p th:text="|${order.item}: ${order.price}원|"></p>
<p th:text="${missing?.item} ?: '이름 없음'"></p>
<p class="price" th:classappend="${order.price > 5000} ? 'high'"></p>
```

```html
<p>keyboard: 9000원</p>
<p>이름 없음</p>
<p class="price high"></p>
```

- `|...|`는 문자열을 이어 붙인다. `?:`는 값이 없을 때 쓸 값이다. `?.`는 `null`이면 거기서 멈춘다.
- `#temporals`, `#numbers`, `#strings`, `#lists`는 형식을 바꾸는 utility 객체다.
- `null`의 property를 읽으면 `EL1007E`, 없는 property 이름을 쓰면 `EL1008E` 오류가 난다. 둘 다 화면을 열어야 드러난다. template에도 test가 필요한 이유다.
- 계산은 Controller나 service에서 끝낸다. template에서 repository를 부르거나 긴 조건식을 쓰면 test하기 어렵다.

## 반복과 조건

```html
<li th:each="s : ${statuses}" th:switch="${s}">
  <span th:case="'PAID'">결제 완료</span>
  <span th:case="'CANCELED'">취소</span>
  <span th:case="*">접수</span>
</li>
<p th:if="${#lists.isEmpty(orders)}">주문이 없다</p>
```

`th:case="*"`는 나머지 전부다. 조건이 거짓인 태그는 CSS로 숨기는 것이 아니라 **결과 HTML에서 빠진다**.

| 하고 싶은 것 | 쓰는 것 |
|---|---|
| 순번 | `th:each="o, stat : ${orders}"`와 `stat.count` |
| 짝수 row 색 | `stat.even`, `stat.odd` |
| 처음과 마지막 | `stat.first`, `stat.last` |
| 반대 조건 | `th:unless` |
| 태그 없이 묶기 | `<th:block th:each="...">` |
| 지역 변수 | `th:with="total=${order.price * order.qty}"` |
| 숫자 범위 | `${#numbers.sequence(1, 3)}` |

`th:if`는 `null`, `false`, 0, `"false"`, `"off"`, `"no"`를 거짓으로 본다.[^using] 빈 문자열과 빈 list는 거짓이 아니다. `#strings.isEmpty`와 `#lists.isEmpty`로 묻는다.

`th:each`와 `th:if`를 한 태그에 함께 쓰면 `th:each`가 먼저 돈다. attribute를 적은 순서가 아니라 정해진 우선순위를 따른다.[^using]

권한에 따라 버튼을 숨길 때도 `th:if`를 쓴다. 숨기는 것은 편의일 뿐이다. 서버의 권한 검사는 따로 한다.

## Fragment와 layout

공통 부분을 나누는 방법은 두 가지다.

| | Fragment 인자 방식 | Layout Dialect |
|---|---|---|
| 추가 의존성 | 없음 | `thymeleaf-layout-dialect` |
| 문법 | `th:replace="~{layout :: page(title, ~{::main})}"` | `layout:decorate`, `layout:fragment` |
| 읽는 느낌 | 함수 호출 | 부모 layout을 상속 |
| 고를 때 | 새 프로젝트의 기본 | 이미 쓰고 있거나 layout이 여러 단계일 때 |

단계에서 본 `page(title, content)`처럼 인자를 받는 fragment면 대부분 충분하다.

```html
<!-- 하나로 바꾼다 -->
<nav th:replace="~{fragments/nav :: main(active='orders')}"></nav>

<!-- 조건에 따라 아무것도 넣지 않는다 -->
<div th:replace="${admin} ? ~{fragments/admin :: bar} : ~{}"></div>
```

- `th:replace`는 태그를 바꾸고 `th:insert`는 태그 안에 넣는다. `<main>` 안에 `<main>`이 두 번 나오면 둘을 섞어 쓴 것이다.
- `~{}`는 빈 fragment다. 태그까지 사라진다.
- fragment가 쓰는 값은 인자로 넘긴다. Model의 이름에 몰래 기대면 다른 화면에서 재사용할 때 깨진다.
- 모든 화면에 필요한 값(로그인 사용자, 메뉴)은 `@ControllerAdvice`의 `@ModelAttribute`로 한 곳에서 넣는다.
- fragment 이름에 사용자 입력을 쓰지 않는다.

## Form과 validation 오류

단계에서 본 `th:object`, `th:field`, `th:errors`가 기본이다. 여러 입력 요소에서 `th:field`가 하는 일은 조금씩 다르다.[^spring]

| 요소 | 쓰는 법 |
|---|---|
| text, number | `<input type="number" th:field="*{qty}">` |
| checkbox 하나 | `th:field="*{gift}"`. 체크하지 않은 것을 알리는 hidden input이 함께 나온다 |
| radio, checkbox 여러 개 | `th:field="*{type}" th:value="${t}"` |
| select | `<select th:field="*{type}">` 안의 `<option th:value>`. selected는 자동 |
| 객체 list | `th:field="*{rows[__${stat.index}__].name}"` |
| 전체 오류 | `th:errors="*{global}"` |

type이 맞지 않으면 영어로 된 긴 변환 오류가 화면에 나온다. message 파일에 문구를 넣으면 바뀐다.

```properties
typeMismatch.qty=숫자만 입력할 수 있습니다
```

```html
<input type="number" id="qty" name="qty" value="1" class="error">
<p>숫자만 입력할 수 있습니다</p>
```

`abc`를 보냈는데 `value`가 1로 돌아온 것도 보인다. `type="number"`에 `th:errorclass`를 쓴 이 테스트에서는 잘못된 입력이 남지 않았다.

- 처음 여는 GET에서도 빈 form 객체를 Model에 넣는다. 없으면 `th:object`에서 오류가 난다.
- form 객체에는 entity를 쓰지 않는다. 화면에 없는 field까지 요청으로 바꿀 수 있다. 화면 전용 class를 만든다.
- 브라우저의 `required`는 도움말이다. 검증은 서버의 `@Valid`가 한다.

## Inline: JavaScript와 이메일 template

**Inlining**은 태그 attribute가 아니라 본문에 값을 쓰는 문법이다. `[[...]]`는 escape하고 `[(...)]`는 하지 않는다.[^using]

```html
<script th:inline="javascript">
  const name = [[${name}]];
  const order = [[${order}]];
</script>
```

`th:inline="javascript"`를 켜면 문자열에 따옴표를 붙이고, 객체는 JSON으로 바꾼다. 이 attribute를 빼면 HTML escape만 적용되어 JavaScript가 깨진다. 큰 데이터는 page에 넣지 말고 API로 받는다. entity를 통째로 넣으면 화면에 필요 없는 field까지 브라우저에 보인다.

이메일도 같은 engine으로 만든다. Controller 없이 `process`를 직접 부른다.[^mail]

```java
var ctx = new Context(Locale.KOREAN);
ctx.setVariable("name", "Kim & Lee");
ctx.setVariable("items", List.of("keyboard", "mouse"));
String body = templateEngine.process("mail/order", ctx);
```

글자만 보내는 메일은 **TEXT mode**를 쓴다. 태그가 없으므로 `[# th:each]`로 반복한다.

```text
안녕하세요 [(${name})]님
[# th:each="o : ${items}"]
- [(${o})][/]
```

- 이메일에는 요청이 없다. `@{/orders}` 같은 상대 URL은 만들 수 없으므로 전체 주소를 변수로 넘긴다.
- 메일 client는 외부 CSS를 잘 지원하지 않는다. style을 태그에 직접 쓰고 실제 client에서 확인한다.
- 보내기는 요청 밖에서 비동기로 한다. 메일 서버가 느려도 주문은 끝나야 한다.

## Static resource와 cache busting

CSS와 JavaScript는 `static/`에 두고 `@{/css/app.css}`로 가리킨다. `@{}`는 context path를 앞에 붙여 준다.

브라우저가 옛 파일을 cache해서 배포 뒤에도 화면이 깨지는 일이 흔하다. **Cache busting**은 내용이 바뀌면 파일 이름도 바꿔 새로 받게 하는 방법이다. Spring Boot에서는 설정 두 줄이다.[^bootweb]

```properties
spring.web.resources.chain.strategy.content.enabled=true
spring.web.resources.chain.strategy.content.paths=/**
```

```html
<link rel="stylesheet" href="/css/app-376910db364488fa6f48c7c47133b3fb.css">
```

이름의 긴 문자열은 파일 내용의 hash다. template은 고치지 않았다. `@{}`로 만든 URL만 바뀌므로 `href="/css/app.css"`로 직접 쓴 곳은 그대로 남는다.

| 대상 | `Cache-Control` |
|---|---|
| hash가 붙은 파일 | 길게. 예: `max-age=31536000` |
| Thymeleaf가 만든 HTML | `no-store` 또는 `no-cache` |

HTML에는 사용자 정보와 CSRF token이 들어 있다. CDN이나 proxy가 HTML을 cache하면 다른 사람의 화면이 보일 수 있다. JavaScript 파일이 많고 bundling이 필요하면 Vite 같은 빌드 도구의 결과물을 `static/`에 넣는다.

## i18n: message와 Locale

문구를 `messages.properties`에 모으고 `#{...}`로 꺼낸다.

```properties
# messages.properties
order.count=주문 {0}건
# messages_en.properties
order.count={0} orders
```

```html
<p th:text="#{order.count(${#lists.size(orders)})}">주문 3건</p>
```

**주의할 기본값이 있다.** 위처럼 한국어를 기본 파일에 두고 영어 OS에서 서버를 띄우니, 한국어를 요청해도 영어가 나왔다. `messages_ko`가 없으면 기본 파일보다 **서버 OS의 locale을 먼저** 찾기 때문이다. `spring.messages.fallback-to-system-locale`의 기본값이 `true`다.[^bootprops]

| 요청 언어 | 기본값 `true` | `false` |
|---|---|---|
| 한국어 | `Orders` | `주문 목록` |
| 영어 | `Orders` | `Orders` |

내 노트북에서는 되고 컨테이너에서는 안 되는 전형적인 원인이다. `false`로 바꾸거나 `messages_ko.properties`를 만든다.

- 요청의 언어는 기본으로 `Accept-Language` header에서 읽는다. 사용자가 고르게 하려면 `LocaleResolver`를 cookie나 session 방식으로 바꾼다.
- 검증 문구도 같은 파일에서 바꿀 수 있다.
- 날짜와 숫자는 `#temporals.format`, `#numbers`로 형식을 정한다. time zone은 Controller에서 변환해 넘긴다.
- 없는 key는 `??order.titel_ko??`처럼 화면에 나온다. 오타를 찾는 단서다.

## Cache와 개발 설정

Thymeleaf는 parsing한 template을 cache한다. 결과 HTML이 아니라 **template 구조**를 cache하므로 데이터는 늘 새 값이다. 기본으로 켜져 있고 최대 200개이며, 따로 정하지 않으면 TTL이 없다.[^using]

| 환경 | 설정 |
|---|---|
| 운영 | 기본값. cache 켜짐 |
| 개발 | `spring.thymeleaf.cache=false` 또는 DevTools |

`spring-boot-devtools`를 넣으면 개발할 때 cache가 자동으로 꺼진다. template을 저장하면 재시작 없이 반영된다.[^devtools] IDE에서 바뀌지 않으면 파일이 `build/resources`로 복사되지 않은 것이다.

성능에서 볼 곳은 순서가 있다.

1. **DB 조회**: template에서 `order.member.name`을 읽는 순간 lazy loading이 일어나 N+1이 되기 쉽다. 필요한 값만 담은 DTO를 넘기고 `spring.jpa.open-in-view`를 끈다.
2. **결과 크기**: 수천 row를 한 page에 그리지 않는다. pagination을 쓴다.
3. **반복 안의 fragment**: 수백 번 부르는 fragment는 줄인다.

오류가 나면 log에서 `(template: "orders/list" - line 7, col 15)` 부분을 먼저 본다. 중간까지 출력된 화면이 보이면 rendering 도중에 터진 것이다. `spring.thymeleaf.servlet.produce-partial-output-while-processing=false`로 바꾸면 끝까지 만든 뒤 보낸다.[^bootprops]

## 보안: XSS, SSTI, 3.1의 제한

3.1은 표현식에 두 단계의 제한을 둔다.[^using]

| 단계 | 적용되는 곳 | 막는 것 |
|---|---|---|
| General | 모든 표현식 | Java·Spring class의 static 접근과 생성 |
| Restricted mode | `th:utext`, `th:on*`, preprocessing, fragment 이름, URL의 앞부분, TEXT mode | `${param.*}`, `new`, `T(...)`, `@bean` |

3.1에서 `${#request}`, `${#session}`도 기본으로 사라졌다. 필요한 값은 Model에 담는다. 올린 뒤 만나는 오류는 이렇다.

```text
Access is forbidden for type 'java.lang.Runtime' in this expression context.
Instantiation of new objects and access to static classes or parameters is forbidden in this context
```

오류를 피해 가지 말고 값을 Controller에서 만들어 넘긴다. 문서도 이 제한을 추가 방어일 뿐이라고 못 박는다.

실제로 2026년에 제한을 우회하는 취약점이 이어졌다. **CVE-2026-40477, CVE-2026-40478**은 3.1.4에서, **CVE-2026-136410**은 3.1.6에서 고쳤다.[^adv136410] 3.1.8은 보안 권고 7건을 더 고쳤다.[^rel318] Spring Boot가 정한 버전이 늦으면 직접 올린다. `io.spring.dependency-management` plugin을 쓸 때의 설정이다.

```kotlin
extra["thymeleaf.version"] = "3.1.8.RELEASE"
```

확인할 목록이다.

- 입력을 template 문자열, view 이름, `__${...}__`에 이어 붙이지 않는다. `return "pages/" + name`은 사용자가 template을 고르게 만든다. 허용 목록에서 고른다.
- `th:utext`와 `[(...)]`를 검색해 출처를 확인한다.
- **CSP(Content-Security-Policy)** header로 inline script를 막아 XSS의 피해를 줄인다.
- form은 `th:action`으로 [CSRF](spring-security.md) token을 넣는다.

## HTMX로 일부만 갱신하기

HTMX는 받은 HTML을 지정한 위치에 넣는다. JSON API와 JavaScript 화면 코드 없이 검색이나 목록 추가를 만든다.[^htmx]

```html
<input type="search" name="q"
       hx-get="/orders/rows" hx-trigger="input changed delay:300ms" hx-target="#rows">
<table>
  <tbody id="rows" th:fragment="rows">...</tbody>
</table>
```

```java
@GetMapping("/orders/rows")
String rows(@RequestParam(defaultValue = "") String q, Model model) {
    model.addAttribute("orders", orderService.search(q));
    return "orders/list :: rows";
}
```

확인해 보니 이 응답에는 `<tbody>`만 있고 layout은 없다. 전체 page와 부분 갱신이 **같은 fragment**를 쓰므로 두 화면이 어긋나지 않는다.

| 조심할 것 | 방법 |
|---|---|
| `hx-target`에 fragment 전체가 들어가 태그가 겹침 | `hx-swap="outerHTML"`로 태그째 바꾼다 |
| form 없는 `hx-post`에서 403 | `hx-headers`로 CSRF token을 보낸다[^htmx] |
| 로그인이 끊기면 목록 자리에 로그인 화면이 들어감 | HTMX 요청(`HX-Request` header)에는 401과 `HX-Redirect`를 준다 |
| 뒤로 가기 | `hx-push-url="true"` |

화면 상태가 늘어 `hx-` attribute끼리 얽히기 시작하면 [React](react.md) 같은 SPA를 검토할 때다.

## Test

template 오류는 compile할 때 드러나지 않는다. MockMvc로 실제 rendering까지 돌린다.

```java
@WebMvcTest(OrderController.class)
class OrderControllerTest {
    @Autowired MockMvc mvc;

    @Test
    void invalid_form_shows_error() throws Exception {
        mvc.perform(post("/orders").with(csrf())
                .param("item", "").param("qty", "0"))
            .andExpect(status().isOk())
            .andExpect(view().name("orders/form"))
            .andExpect(model().attributeHasFieldErrors("orderForm", "item", "qty"))
            .andExpect(content().string(containsString("class=\"error\"")));
    }
}
```

`csrf()`를 빼면 403이다. 이것도 test로 하나 남긴다.

| 확인할 것 | 방법 |
|---|---|
| 모든 화면이 열리는가 | 화면마다 GET 한 번. 오타와 `null`을 잡는다 |
| escape | 이름에 `<img src=x>`를 넣고 본문에 `&lt;img`가 있는지 |
| message key 누락 | 본문에 `??`가 없는지 |
| HTML 구조 | jsoup으로 parse해서 selector로 확인 |
| 화면 동작 | 핵심 흐름만 브라우저 test |

MockMvc의 `xpath()`는 일반 HTML에서 실패한다. `<link>`처럼 닫지 않는 태그를 XML parser가 읽지 못하기 때문이다. HTML 전체를 문자열로 비교하는 test도 피한다. 공백 하나에 깨진다.

Boot 4에서는 `@WebMvcTest`의 package가 `org.springframework.boot.webmvc.test.autoconfigure`로 바뀌었다.

## 다른 template engine과 버전

| Engine | 특징 | 고를 때 |
|---|---|---|
| Thymeleaf | natural template, Spring form 연동, HTML을 이해하는 escape | Spring의 server-rendered 화면 |
| FreeMarker | 어떤 text든 만든다. 문법이 간결하다 | 코드·설정 파일 생성, 메일 |
| Mustache | 로직을 거의 못 넣는다 | 아주 단순한 화면 |
| JSP | 오래된 표준. 실행 가능한 jar에서 제약이 있다[^bootweb] | 기존 시스템 유지 |

Boot 문서는 embedded container에서 JSP를 피하라고 한다.[^bootweb]

버전은 세 가지를 맞춘다.

- **module 이름**: Spring 6용은 `thymeleaf-spring6`이다. Spring 7을 쓰는 Boot 4.2도 이 module을 쓴다. 따로 고르지 말고 starter에 맡긴다.
- **Spring Security 문법**: `sec:authorize`를 쓰려면 `thymeleaf-extras-springsecurity6`을 추가한다.
- **3.0에서 3.1로**: `#request` 계열 객체 제거, 제한 강화가 가장 큰 차이다. `th:include`는 deprecated이므로 `th:insert`로 바꾼다.

현재 자기 버전은 이렇게 확인한다.

```bash
./gradlew dependencyInsight --dependency thymeleaf --configuration runtimeClasspath
```

## 더 깊이

- [Decoupled Template Logic](https://www.thymeleaf.org/doc/tutorials/3.1/usingthymeleaf.html#decoupled-template-logic): `th:`를 HTML 밖의 XML 파일로 분리
- [Template Resolver](https://www.thymeleaf.org/doc/tutorials/3.1/usingthymeleaf.html#template-resolvers): DB나 다른 위치에서 template 읽기
- [Extending Thymeleaf](https://www.thymeleaf.org/doc/tutorials/3.1/extendingthymeleaf.html): 직접 만드는 dialect와 processor
- [Conversion Service](https://www.thymeleaf.org/doc/tutorials/3.1/thymeleafspring.html): `${{...}}`로 Spring formatter 적용
- [WebFlux와 함께](https://www.thymeleaf.org/doc/tutorials/3.1/thymeleafspring.html): reactive rendering과 chunk 전송
- [Layout Dialect](https://ultraq.github.io/thymeleaf-layout-dialect/): `layout:decorate` 문법 전체

# 면접 질문

## SSR과 SPA의 차이와 고르는 기준은?

SSR은 서버가 완성된 HTML을 보내고, SPA는 브라우저가 JavaScript로 화면을 만들며 API에서 데이터만 받습니다. SSR은 요청 한 번에 내용이 보이고 앱이 하나라 단순합니다. SPA는 화면 상태가 많고 일부만 자주 바뀔 때 유리하지만 API와 빌드, 인증을 따로 관리해야 합니다. 조회와 form 위주인 관리자 화면이면 Thymeleaf, 복잡한 편집 화면이면 SPA를 고릅니다. 일부 갱신만 필요하면 HTMX도 중간 선택지입니다.

## Thymeleaf를 쓰면 XSS에서 안전한가?

`th:text`와 `[[...]]`는 기본으로 escape하므로 HTML 본문은 안전합니다. 하지만 `th:utext`는 그대로 출력하고, `th:href`에 사용자가 넣은 `javascript:` 주소도 막지 않습니다. 그래서 URL은 저장할 때 scheme을 검사하고, HTML을 허용해야 하면 sanitizer를 거칩니다. CSP header로 피해를 한 번 더 줄입니다.

## Form을 보냈는데 403이 납니다. 어디를 보나?

CSRF token이 빠졌는지 먼저 봅니다. `th:action`이 아니라 `action`만 쓰면 hidden input이 들어가지 않습니다. 개발자 도구에서 요청 본문에 `_csrf`가 있는지 확인합니다. JavaScript로 보낸 요청이면 header에 token을 넣었는지 봅니다. token이 있는데도 403이면 session 만료나 권한 설정을 확인합니다. CSRF 기능을 끄는 것은 해결이 아닙니다.

## SSTI가 무엇이고 어떻게 막나?

사용자 입력이 데이터가 아니라 template 코드로 해석되어 서버에서 실행되는 공격입니다. template을 문자열로 조립하거나 view 이름에 입력을 이어 붙일 때 생깁니다. 입력은 항상 변수로 넘기고, view 이름은 허용 목록에서 고릅니다. Thymeleaf 3.1의 제한은 2026년에도 우회 취약점이 나왔으므로 보조 방어로만 보고, 버전을 최신으로 유지합니다.

## 검증 실패 때는 template을, 성공 때는 redirect를 돌려주는 이유는?

실패하면 같은 요청 안에서 다시 그려야 입력값과 오류가 담긴 `BindingResult`를 쓸 수 있습니다. 성공하면 redirect해서 마지막 요청을 GET으로 바꿉니다. 그러지 않으면 새로고침할 때 POST가 다시 가서 주문이 두 번 생길 수 있습니다. 이 방식을 Post/Redirect/Get이라고 부릅니다. 다만 동시에 두 번 누르는 것까지 막지는 못하므로 서버의 중복 방지도 필요합니다.

# 최신 동향

- **3.1.8 보안 릴리스 (2026-12-22)**: 보안 권고 7건을 고쳤다. 내부 객체와 static method 접근을 더 좁게 막는다.[^rel318] 확인해 보니 Spring Boot 4.2.1은 아직 3.1.7을 받는다.
- **SSTI 제한 우회의 반복 (2026)**: 4월에 3.1.4와 3.1.5, 11월에 3.1.6이 연달아 나왔다.[^relnotes] 3.1.5 이하에는 critical 등급인 CVE-2026-136410이 있다.[^adv136410]
- **HTMX 4 (2026-08-28)**: npm에 4.0.0이 올라왔다. 다만 npm의 `latest`는 아직 2.x이고 4.x는 `next`다. 공식 문서의 예제가 어느 버전인지 확인하고 쓴다.[^htmx]
- **Boot 4와 Spring 7**: Thymeleaf에 Spring 7 전용 module은 아직 없고 `thymeleaf-spring6`을 그대로 쓴다. Boot 4.2.1로 확인했다.

# 이어지는 레슨

## 먼저

- [Spring Boot](spring-boot.md): Controller와 자동 설정
- [요청 한 번의 여정](../concepts/request-journey.md): 브라우저가 HTML을 받아 그리기까지

## 다음

- [Spring Security](spring-security.md): CSRF token과 session을 만드는 쪽
- [React](react.md): 브라우저가 화면을 만드는 방식
- [중복 저장 막기](../concepts/duplicate-save.md): redirect로 막지 못하는 두 번 클릭
- [jQuery와 Tabulator](jquery-tabulator.md): 서버가 그린 화면을 움직이는 코드

[^using]: Tutorial: Using Thymeleaf 3.1
[^spring]: Tutorial: Thymeleaf + Spring
[^layouts]: Thymeleaf Page Layouts
[^mail]: Sending email in Spring with Thymeleaf
[^relnotes]: Thymeleaf Release Notes
[^rel318]: Thymeleaf 3.1.8 Release
[^adv]: Thymeleaf Security Advisories
[^adv136410]: GHSA-2wmw-5fmc-m25v (CVE-2026-136410)
[^bootprops]: Spring Boot: Common Application Properties
[^bootweb]: Spring Boot: Servlet Web Applications
[^devtools]: Spring Boot: Developer Tools
[^csrf]: Spring Security: CSRF
[^htmx]: htmx Documentation
