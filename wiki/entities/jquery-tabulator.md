---
type: Entity
title: jQuery와 Tabulator
description: 서버가 그린 업무 화면을 유지하고 옮기는 데 필요한 것. event delegation, .html()과 XSS, jQuery 4, Tabulator의 virtual DOM과 remote pagination, React로 점진적 이전까지.
tags: [jquery, tabulator, javascript, legacy, frontend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: jquery-tabulator.lesson.json
sources:
  - id: v4
    resource: https://blog.jquery.com/2026/01/17/jquery-4-0-0/
    title: "jQuery 4.0.0 발표"
  - id: v41
    resource: https://blog.jquery.com/2026/11/17/jquery-4-1-0-and-3-8-0-released-passing-the-torch/
    title: "jQuery 4.1.0과 3.8.0 발표"
  - id: support
    resource: https://jquery.com/support/
    title: "jQuery: Supported versions"
  - id: upgrade
    resource: https://jquery.com/upgrade-guide/4.0/
    title: "jQuery Core 4.0 Upgrade Guide"
  - id: on
    resource: https://api.jquery.com/on/
    title: "jQuery API: .on()"
  - id: html
    resource: https://api.jquery.com/html/
    title: "jQuery API: .html()"
  - id: data
    resource: https://api.jquery.com/data/
    title: "jQuery API: .data()"
  - id: ajax
    resource: https://api.jquery.com/jQuery.ajax/
    title: "jQuery API: jQuery.ajax()"
  - id: ajaxsetup
    resource: https://api.jquery.com/jQuery.ajaxSetup/
    title: "jQuery API: jQuery.ajaxSetup()"
  - id: noconflict
    resource: https://api.jquery.com/jQuery.noConflict/
    title: "jQuery API: jQuery.noConflict()"
  - id: plugin
    resource: https://learn.jquery.com/plugins/basic-plugin-creation/
    title: "jQuery Learning Center: How to Create a Basic Plugin"
  - id: cve
    resource: https://github.com/advisories/GHSA-gxr4-xjj5-5px2
    title: "GitHub Advisory: CVE-2020-11022"
  - id: cve2
    resource: https://github.com/advisories/GHSA-jpcq-cgw6-v4j6
    title: "GitHub Advisory: CVE-2020-11023"
  - id: csrf
    resource: https://docs.spring.io/spring-security/reference/servlet/exploits/csrf.html
    title: "Spring Security: CSRF"
  - id: purify
    resource: https://github.com/cure53/DOMPurify
    title: "DOMPurify"
  - id: vdom
    resource: https://tabulator.info/docs/6.x/virtual-dom
    title: "Tabulator: Virtual DOM Rendering"
  - id: layout
    resource: https://tabulator.info/docs/6.x/layout
    title: "Tabulator: Table Layout"
  - id: page
    resource: https://tabulator.info/docs/6.x/page
    title: "Tabulator: Pagination"
  - id: tdata
    resource: https://tabulator.info/docs/6.x/data
    title: "Tabulator: Loading Data"
  - id: format
    resource: https://tabulator.info/docs/6.x/format
    title: "Tabulator: Formatting"
  - id: edit
    resource: https://tabulator.info/docs/6.x/edit
    title: "Tabulator: Editing Data"
  - id: events
    resource: https://tabulator.info/docs/6.x/events
    title: "Tabulator: Events"
  - id: download
    resource: https://tabulator.info/docs/6.x/download
    title: "Tabulator: Download Data"
  - id: deps
    resource: https://tabulator.info/docs/6.x/dependencies
    title: "Tabulator: Dependencies"
  - id: trel
    resource: https://tabulator.info/docs/6.x/release
    title: "Tabulator: Release Notes"
  - id: csvinj
    resource: https://owasp.org/www-community/attacks/CSV_Injection
    title: "OWASP: CSV Injection"
  - id: xlsx
    resource: https://github.com/advisories/GHSA-4r6h-8v6p-xvw6
    title: "GitHub Advisory: SheetJS CVE-2023-30533"
  - id: aggrid
    resource: https://www.ag-grid.com/javascript-data-grid/community-vs-enterprise/
    title: "AG Grid: Community vs. Enterprise"
  - id: dt3
    resource: https://datatables.net/blog/2026/datatables-3
    title: "DataTables 3 발표"
  - id: addreact
    resource: https://react.dev/learn/add-react-to-an-existing-project
    title: "React: Add React to an Existing Project"
  - id: createroot
    resource: https://react.dev/reference/react-dom/client/createRoot
    title: "React: createRoot"
  - id: strangler
    resource: https://martinfowler.com/bliki/StranglerFigApplication.html
    title: "Martin Fowler: Strangler Fig"
---

# 한 줄 정의

jQuery는 DOM 조작, event, Ajax를 `$()` 하나로 다루는 라이브러리이고, Tabulator는 jQuery 없이도 도는 data grid로 많은 row를 virtual DOM과 remote pagination으로 다룬다.

# 핵심 용어

- **jQuery object**: `$()`가 돌려주는 요소 묶음. 비어 있어도 오류 없이 메서드를 부를 수 있다.
- **event delegation**: 부모에 handler를 하나 두고 자식에서 올라온 event를 처리하는 방식.
- **jqXHR**: jQuery Ajax 함수가 돌려주는 객체. Promise처럼 쓰고 `abort()`로 취소한다.
- **Deferred**: jQuery가 Promise 표준 이전부터 쓰던 비동기 객체.
- **jQuery Migrate**: 없어진 API를 되살리고 어디서 쓰였는지 Console에 알려주는 이전용 plugin.
- **virtual DOM(Tabulator)**: 보이는 row와 buffer만 DOM에 만드는 기법. virtualization이라고도 한다.
- **remote pagination**: page 하나 분량만 서버에서 받는 방식.
- **formatter**: cell의 값을 화면 모양으로 바꾸는 함수.
- **Strangler Fig**: 새것을 옆에 세우고 기능을 하나씩 넘겨 옛것을 없애는 이전 방식.

# 외워둘 숫자

- 안전한 최소 버전: 3.5.0. 그 아래는 XSS 취약점 CVE-2020-11022, CVE-2020-11023의 영향을 받는다[^cve][^cve2]
- jQuery 최신: 4.1.0과 3.8.0(2026년 11월 17일)[^v41]
- jQuery 4가 지원하는 IE: 11만. 5.0에서 뺄 예정이다[^v4]
- Tabulator의 virtual DOM buffer: 위아래로 각각 table 높이 1배[^vdom]
- Tabulator pagination 버튼 수 기본값: 5개[^page]

# 전체 정리

## 시작하기: 버전 확인과 불러오기

이 레슨은 jQuery 4.1.0, jQuery Migrate 4.0.2, Tabulator 6.7.1로 확인했다. 레거시 화면을 맡으면 버전부터 본다. 브라우저 Console에서 확인한다.

```js
jQuery.fn.jquery                     // "3.4.1" 같은 버전 문자열
document.querySelectorAll('script[src*="jquery"]')   // 두 번 불러오지 않는지
```

```html
<link rel="stylesheet" href="/lib/tabulator/tabulator.min.css">
<script src="/lib/jquery-4.1.0.min.js"></script>
<script src="/lib/tabulator/tabulator.min.js"></script>
<script>
  $(function () {
    // DOM이 다 만들어진 뒤에 돈다
  });
</script>
```

| 상황 | 할 일 |
|---|---|
| jQuery 1.x, 2.x | 지원이 끝났다. 1.x나 2.x의 최신 → 3.x → 4.x 순서로 올린다[^support][^upgrade] |
| jQuery 3.x | 중요한 보안 문제와 버그만 고친다. 3.8.0으로 올리고 4.x를 준비한다[^support] |
| 페이지에 jQuery가 둘 | 나중 것이 `$`를 덮어서 앞에 붙은 plugin이 사라진다. 하나로 합친다 |
| CDN을 쓴다 | `integrity`와 `crossorigin`을 붙여 파일이 바뀌면 실행되지 않게 한다 |

**slim build**에는 Ajax와 effects가 없다. 4.0부터는 Deferred도 빠졌다. `$.ajax is not a function`이 나오면 slim을 불러왔는지 본다.[^v4]

## Selector, Traversal, DOM 조작

`$()`는 CSS selector로 요소를 찾아 **jQuery object**로 감싼다. 찾은 것이 없어도 오류가 나지 않는다. 편하지만, 오타가 나도 조용히 지나간다. 안 먹으면 `.length`부터 찍는다.

| 할 일 | 메서드 |
|---|---|
| 아래에서 찾기 | `$row.find(".price")` |
| 위로 올라가며 찾기 | `$(this).closest("tr")` |
| 형제, 자식, 부모 | `.siblings()`, `.children()`, `.parent()` |
| 고르기 | `.filter(".active")`, `.eq(0)`, `.first()` |
| 넣기 | `.append()`, `.prepend()`, `.before()`, `.after()` |
| 없애기 | `.remove()`, `.empty()`, `.detach()` |
| 글자와 값 | `.text()`, `.val()`, `.html()` |

헷갈리는 짝이 셋 있다.

- **`.attr()`과 `.prop()`**: attribute는 HTML에 적힌 처음 값이고 property는 지금 값이다. 사용자가 체크한 checkbox는 `.attr("checked")`가 `undefined`이고 `.prop("checked")`가 `true`다. 체크, 선택, 비활성은 `.prop()`을 쓴다.
- **`.data()`와 `.attr("data-…")`**: `.data("n")`은 처음 읽을 때 값을 저장해 둔다. 그 뒤 `.attr("data-n", "99")`로 고쳐도 옛 값 12가 나온다. 하나만 골라 쓴다. `"12"`는 숫자로 바뀌고 `"007"`은 문자열로 남는다.[^data]
- **`.remove()`와 `.detach()`**: `.remove()`는 handler까지 지운다. 잠깐 뺐다가 다시 넣을 것이면 `.detach()`를 쓴다.

같은 요소를 여러 번 찾지 않는다. `const $list = $("#list");`처럼 변수에 담는다. 반복문 안에서 한 번씩 `.append()`하지 말고 배열로 모아 한 번에 넣는다.

## Event: on, off, namespace

event delegation은 3단계에서 봤다. 나머지 규칙이다.

```js
$("#list")
  .off(".cart")                               // 내가 붙인 것만 뗀다
  .on("click.cart", ".del", handleDelete)     // .cart는 namespace
  .on("change.cart", ".qty", handleQty);
```

**namespace**는 event 이름 뒤에 붙이는 꼬리표다. 다시 초기화하는 화면에서 `.off("click")`을 부르면 남이 붙인 handler까지 떨어진다. namespace를 쓰면 내 것만 뗀다. `init()`이 두 번 불려 handler가 두 번 도는 버그도 이렇게 막는다.

| 쓰는 것 | 하는 일 |
|---|---|
| `event.preventDefault()` | 링크 이동, form 제출 같은 기본 동작을 막는다 |
| `event.stopPropagation()` | 부모로 올라가지 않게 한다 |
| `return false` | jQuery handler에서는 **둘 다** 한다 |

`return false`는 뜻하지 않게 부모의 delegation까지 막는다. 필요한 것만 이름대로 부른다.

handler 안의 `this`는 delegation에서도 selector에 맞은 요소다. arrow function을 쓰면 `this`가 달라진다. 그때는 `event.currentTarget`을 쓴다. 자세한 것은 [JavaScript](javascript.md) 레슨에 있다. delegation은 `document`가 아니라 가까운 부모에 둔다. `document`에 많이 붙이면 click마다 모든 selector를 견준다.[^on]

## Ajax, Promise, CSRF header

```js
$.ajax({
  url: "/api/orders",
  method: "POST",
  contentType: "application/json",
  data: JSON.stringify({ productId: 7, qty: 2 }),
  timeout: 5000,
})
  .done((order) => showOrder(order))
  .fail((xhr, status) => {
    if (status !== "abort") showError(xhr.responseJSON?.message);
  })
  .always(() => $("#save").prop("disabled", false));
```

- `data`에 객체를 그대로 주면 JSON이 아니라 **form 형식**으로 간다. `{ id: 1, tags: ["a", "b"] }`는 `id=1&tags[]=a&tags[]=b`가 된다. JSON을 받는 API에는 `contentType`과 `JSON.stringify`를 함께 쓴다.
- jqXHR은 `await`할 수 있다. `const order = await $.ajax(…)`와 `try`/`catch`로 쓰면 `.done()` 안에 `.done()`이 겹치지 않는다.
- **500을 받으면 `$.ajax`는 reject되고 `fetch`는 resolve된다.** `fetch`로 옮길 때 `if (!res.ok) throw …`를 빼먹으면 오류가 성공으로 처리된다.
- 저장 버튼은 요청 중에 `disabled`로 막는다. 화면에서 막아도 두 번 올 수 있으니 서버에서도 막는다. [중복 저장 막기](../concepts/duplicate-save.md)에서 다룬다.

session cookie로 로그인하는 화면은 **CSRF token**을 header에 실어야 한다. 다른 사이트가 사용자의 cookie로 요청을 보내는 공격을 막는 값이다. 한곳에서 붙인다.[^csrf]

```js
$(document).ajaxSend((event, xhr, settings) => {
  if (!/^(GET|HEAD|OPTIONS)$/i.test(settings.type) && !settings.crossDomain) {
    xhr.setRequestHeader(
      $('meta[name="_csrf_header"]').attr("content"),
      $('meta[name="_csrf"]').attr("content"));
  }
});
```

`crossDomain`을 확인하지 않으면 token이 남의 서버로 샌다. 기본값을 바꾸는 `$.ajaxSetup()`은 다른 plugin의 요청까지 바꿔서 공식 문서도 권하지 않는다.[^ajaxsetup] 서버 쪽 설정은 [Spring Security](spring-security.md)에 있다.

## Plugin 구조와 $ 충돌

jQuery plugin은 `$.fn`에 함수를 더한 것이다. `$.fn`이 모든 jQuery object의 prototype이라 `$(…).내함수()`로 부를 수 있다.[^plugin]

```js
(function ($) {
  $.fn.quantity = function (options) {
    const settings = $.extend({ min: 1, max: 99 }, options);
    return this.each(function () {
      const $input = $(this);
      $input.on("change.quantity", () => {
        const n = Number($input.val()) || settings.min;
        $input.val(Math.min(settings.max, Math.max(settings.min, n)));
      });
    });
  };
})(jQuery);

$(".qty").quantity({ max: 10 });
```

| 관례 | 이유 |
|---|---|
| `(function ($) {…})(jQuery)`로 감싼다 | 바깥에서 `$`가 다른 것이어도 안에서는 jQuery다 |
| `this.each(…)`를 `return`한다 | 여러 요소에 적용되고 chaining이 이어진다 |
| `$.extend({}, defaults, options)` | 기본값을 바꾸지 않고 옵션을 합친다 |
| event에 namespace를 붙인다 | `destroy`에서 내 handler만 뗀다 |

다른 라이브러리가 `$`를 쓰면 `const jq = jQuery.noConflict();`로 `$`를 돌려준다.[^noconflict] `$(…).datepicker is not a function`은 대개 셋 중 하나다. plugin 파일이 jQuery보다 먼저 불렸거나, jQuery가 두 번 불렸거나, 파일이 404다.

`$.extend(true, {}, input)`으로 사용자가 보낸 JSON을 깊게 합치는 코드는 버전을 확인한다. 3.4.0 아래에는 prototype pollution 취약점이 있다.

## jQuery 4와 Migrate

jQuery 4.0은 2026년 1월에 나온 거의 10년 만의 major 버전이다.[^v4] 옛 브라우저 코드와 오래전에 deprecated된 함수를 뺐다.

| 없어진 것 | 바꿀 것 |
|---|---|
| `$.trim(s)` | `s.trim()`. `null`이면 오류이니 `(s ?? "").trim()` |
| `$.isArray(x)` | `Array.isArray(x)` |
| `$.parseJSON(s)` | `JSON.parse(s)` |
| `$.now()` | `Date.now()` |
| `$.isFunction(f)` | `typeof f === "function"` |
| `$.isNumeric(x)` | `Number.isFinite(Number(x))`에 빈 문자열 확인 |
| `$.type(x)` | `typeof`, `Array.isArray`, `instanceof` |

동작이 바뀐 것도 있다.[^upgrade] `dataType: "json"`이 callback이 있을 때 저절로 JSONP가 되던 것이 없어졌다. 같은 domain의 script도 `dataType: "script"`를 적어야 실행된다. `.css("…", 10)`에 `px`를 붙여 주는 속성이 줄었다. focus 관련 event의 순서는 W3C 표준을 따른다.

옮기는 순서는 이렇다.

1. 3.x의 최신으로 올리고 **jQuery Migrate 3.x**를 붙여 경고를 없앤다.
2. 4.x로 올리고 **Migrate 4.x의 압축하지 않은 파일**을 붙인다. 압축한 파일은 경고를 보여주지 않는다.
3. 화면을 돌며 Console의 경고를 고친다.
4. 쓰는 plugin이 4를 지원하는지 확인한다. jQuery UI는 1.13.3 이상이 필요하다.
5. Migrate를 뺀다. 남겨 두면 옛 코드가 계속 들어온다.

```text
JQMIGRATE: jQuery.trim() is removed; use String.prototype.trim
```

## Native API 대응표

새 코드는 native API로 쓰고, 옛 코드는 고칠 일이 생겼을 때 바꾼다. 도는 코드를 일부러 모두 바꿀 필요는 없다.

| jQuery | native |
|---|---|
| `$(".item")` | `document.querySelectorAll(".item")` |
| `$el.find(".a")`, `$el.closest("tr")` | `el.querySelector(".a")`, `el.closest("tr")` |
| `$el.addClass("on")`, `.toggleClass("on", yes)` | `el.classList.add("on")`, `.toggle("on", yes)` |
| `$el.text(s)`, `$el.val()` | `el.textContent = s`, `el.value` |
| `$el.append(node)`, `$el.remove()`, `$el.empty()` | `el.append(node)`, `el.remove()`, `el.replaceChildren()` |
| `$el.attr("data-id")` | `el.dataset.id` |
| `$form.serialize()` | `new URLSearchParams(new FormData(form))` |
| `$.getJSON(url)` | `fetch(url).then((r) => r.json())` |
| `$(fn)` | `<script type="module">`이나 `DOMContentLoaded` |
| `$el.fadeIn()` | CSS `transition` |

그대로 옮기면 틀리는 곳이 셋이다.

```js
// 1. querySelector는 없으면 null이다. jQuery처럼 조용히 넘어가지 않는다
document.querySelector("#none")?.classList.add("on");

// 2. 여러 개면 직접 돈다
document.querySelectorAll(".item").forEach((el) => el.classList.add("on"));

// 3. delegation은 closest로 만든다
list.addEventListener("click", (e) => {
  const btn = e.target.closest(".del");
  if (!btn || !list.contains(btn)) return;
  removeItem(btn.closest("li").dataset.id);
});
```

## 보안: XSS와 알려진 취약점

`.html()`이 `<script>`를 실행한다는 것은 5단계에서 봤다. `.append()`, `.after()`, `$("<div>" + input + "</div>")`도 문자열을 HTML로 읽는다.

| 넣을 것 | 방법 |
|---|---|
| 글자 | `.text(value)` |
| attribute | `.attr("title", value)`. 문자열로 이어 붙이지 않는다 |
| 요소 | `$("<li>", { text: value })` |
| 링크 | URL의 protocol이 `http:`나 `https:`인지 확인한다 |
| 꼭 필요한 HTML | `DOMPurify.sanitize(html)` 뒤 `.html()`[^purify] |

3.5.0 아래의 jQuery는 **정화한 HTML을 넣어도** script가 실행될 수 있다(CVE-2020-11022).[^cve] `<option>`이 든 HTML에도 같은 문제가 있다(CVE-2020-11023).[^cve2] 그래서 DOMPurify를 쓰는 것과 버전을 올리는 것은 둘 다 해야 한다.

- CSP(Content Security Policy)로 inline script를 막으면 XSS가 뚫려도 피해가 준다. 옛 화면의 `onclick="…"`부터 `.on()`으로 옮겨야 켤 수 있다.
- jQuery 4는 Trusted Types를 지원한다.[^v4]
- jQuery 파일을 직접 저장소에 넣어 둔 경우 취약점 검사 도구가 놓치기 쉽다. 버전 목록을 따로 관리한다. [의존성 보안](../concepts/dependency-security.md)에서 이어진다.

## Tabulator: column, formatter, editor

```js
const table = new Tabulator("#orders", {
  height: 480,
  layout: "fitColumns",
  index: "id",
  columns: [
    { title: "주문 번호", field: "id", width: 110 },
    { title: "상품명", field: "name", headerFilter: "input" },
    { title: "금액", field: "price", hozAlign: "right", sorter: "number",
      formatter: "money", formatterParams: { precision: 0 } },
    { title: "수량", field: "qty", editor: "number",
      validator: ["required", "integer", "min:1"] },
  ],
});
```

| column 옵션 | 하는 일 |
|---|---|
| `field` | row 객체의 키. `"member.name"`처럼 중첩도 된다 |
| `formatter` | 화면 모양. 원본 값은 그대로다 |
| `mutator` | 들어오는 데이터 자체를 바꾼다 |
| `accessor` | 내보내거나 꺼낼 때 바꾼다 |
| `sorter`, `headerFilter` | 정렬 방법, 머리글의 필터 |
| `editor`, `validator` | 눌러서 고치기, 값 검사 |

금액에 쉼표를 붙이려고 데이터를 문자열로 바꾸면 정렬이 틀어진다. 값은 숫자로 두고 `formatter`로만 꾸민다.

기본 formatter 중 글자를 보여주는 것은 escape한다. `html`과 직접 만든 formatter는 하지 않는다.[^format] cell 안에 버튼을 두려면 `cellClick`이나 `formatter`가 만든 요소에 handler를 붙인다. row가 스크롤에 따라 만들어지고 빠지므로 **table 밖에서 `$(".btn").on(…)`으로 붙이면 안 된다**.

`validator`는 사용자를 돕는 것이다. 서버에서 같은 규칙으로 다시 검사한다.

## Tabulator: Ajax, pagination, 저장

```js
const table = new Tabulator("#orders", {
  height: 480,
  ajaxURL: "/api/orders",
  ajaxConfig: { headers: { "X-CSRF-TOKEN": token } },
  pagination: true, paginationMode: "remote", paginationSize: 50,
  sortMode: "remote", filterMode: "remote",
  dataReceiveParams: { last_page: "totalPages", data: "content" },
  columns,
});
```

돌려 보면 요청은 이렇게 나간다(읽기 쉽게 decode했다).

```text
/api/orders?filter[0][field]=status&filter[0][type]==&filter[0][value]=PAID&page=1&size=50&sort[0][field]=name&sort[0][dir]=desc
```

- `page`는 1부터 시작한다. Spring Data의 `Pageable`은 0부터라 한 page씩 밀린다. 서버에서 맞추거나 `ajaxURLGenerator`로 주소를 직접 만든다.
- 서버의 응답 이름이 `last_page`, `data`와 다르면 `dataReceiveParams`로 맞춘다.[^page]
- 정렬에는 겹치지 않는 컬럼(`id`)을 마지막에 더한다. 값이 같은 row의 순서가 흔들리면 page를 넘길 때 빠지거나 두 번 나온다.
- Ajax 실패는 `dataLoadError` event로 받아 알려준다.[^tdata]

고친 값은 `cellEdited`에서 저장하고, 실패하면 되돌린다.

```js
table.on("cellEdited", async (cell) => {
  const { id } = cell.getRow().getData();
  const res = await fetch(`/api/orders/${id}`, {
    method: "PATCH", headers, body: JSON.stringify({ [cell.getField()]: cell.getValue() }),
  });
  if (!res.ok) cell.restoreOldValue();
});
```

여러 cell을 고치고 한 번에 저장하는 화면은 `table.getEditedCells()`로 모아 보내고, 성공하면 `table.clearCellEdited()`를 부른다.[^edit] 다른 사람이 먼저 고친 값을 덮지 않으려면 version 컬럼을 함께 보낸다.

## Tabulator: event, export, destroy

만든 직후에는 아직 준비되지 않았다. `new Tabulator(…)` 바로 다음 줄에서 `setData()`를 부르면 경고가 나오고 오류로 이어진다. **`tableBuilt` event 뒤에** 부른다.[^events] 첫 데이터는 `data` 옵션으로 준다.

```js
table.on("tableBuilt", () => table.setData("/api/orders"));
table.on("rowClick", (e, row) => openDetail(row.getData().id));
```

| 바꿀 때 | 쓰는 함수 |
|---|---|
| 통째로 새로 | `setData()`. 스크롤과 선택이 처음으로 돌아간다 |
| 스크롤 위치를 유지하며 새로 | `replaceData()` |
| 일부 row만 | `updateData()`, `addData()`, `deleteRow()` |
| 없으면 넣고 있으면 고치기 | `updateOrAddData()` |

**export**는 `table.download("csv", "orders.csv", { bom: true })`로 한다. `bom`이 없으면 Excel에서 한글이 깨질 수 있다. 기본으로는 필터를 통과한 row만 나간다.[^download] remote pagination이면 **받아 온 page만** 들어 있다. 전체를 내려야 하면 서버에서 만든다. [Apache POI](apache-poi.md)가 그 일을 한다.

- 값이 `=`, `+`, `-`, `@`로 시작하면 Excel이 수식으로 읽는다. 사용자가 쓴 값을 내보낼 때는 CSV Injection을 막는다.[^csvinj]
- XLSX는 SheetJS가 필요하다.[^deps] npm의 `xlsx`는 0.18.5에 멈춰 있고 알려진 취약점이 있다. 고친 버전은 npm이 아닌 SheetJS의 저장소에서 받는다.[^xlsx]

모달이나 탭처럼 table이 사라지는 화면에서는 `table.destroy()`를 부르고 변수도 비운다. 요소만 지우면 table 객체와 데이터가 참조로 남아 **memory leak**이 된다.

## Data grid 비교

| | 특징 | 알맞은 곳 |
|---|---|---|
| Tabulator | MIT, 의존성 없음. 편집, 그룹, 트리, export까지 들어 있다 | 업무 화면의 목록과 간단한 편집 |
| DataTables | 이미 있는 `<table>`에 붙인다. 3.0부터 jQuery가 필요 없다[^dt3] | 서버가 그린 table에 검색과 정렬 더하기 |
| AG Grid Community | MIT. 많은 데이터와 cell 편집에 강하다 | React, Angular의 큰 grid |
| AG Grid Enterprise | 유료. pivot, Excel export, server-side row model[^aggrid] | 분석용 grid |
| Handsontable | Excel처럼 입력한다. 상업적 사용은 유료 | 대량 입력 화면 |
| TanStack Table | 화면이 없는 headless 라이브러리 | 디자인이 정해진 React 화면 |

고르는 순서는 이렇다.

1. 100건 안팎이고 읽기만 하면 `<table>`로 충분하다. 접근성도 가장 좋다.
2. 목록과 page가 필요하면 Tabulator나 DataTables를 쓴다.
3. pivot과 Excel 수준의 조작이 요구 사항이면 유료 grid의 값을 개발 비용과 견준다.
4. 수식과 여러 sheet가 필요하면 grid가 아니라 spreadsheet다. [Univer](univer.md) 레슨에서 다룬다.

라이선스는 처음에 확인한다. 화면을 다 만든 뒤 유료 기능이 필요해지면 되돌리기 어렵다. 직접 만드는 것은 마지막이다. virtual scroll, 키보드 이동, 복사와 붙여넣기까지 만들면 그것이 하나의 제품이 된다.

## 테스트와 점진적 이전

테스트가 없는 화면을 옮길 때는 순서가 있다.

1. **지금 동작을 E2E test로 고정한다.** 옛 화면과 새 화면에 **같은 테스트**를 돌린다. role과 글자로 찾으면 jQuery에서 React로 바뀌어도 테스트가 그대로 쓰인다.
2. 계산 로직을 `$` 없는 순수 함수로 뺀다. 그러면 unit test를 쓸 수 있고 새 화면에서도 그대로 쓴다.
3. 서버가 HTML 조각 대신 JSON을 주는 API를 만든다.
4. 화면이나 조각 하나를 옮기고, 문제가 없으면 옛 코드를 지운다.

React 조각을 옛 화면에 심는 코드다.[^addreact]

```jsx
const root = createRoot(document.getElementById("order-summary"));
root.render(<OrderSummary orderId={orderId} />);

// 옛 코드가 알린다
document.dispatchEvent(new CustomEvent("order:changed", { detail: { orderId } }));
```

React 안에서 Tabulator를 쓰는 코드다.

```jsx
function OrderGrid({ url }) {
  const box = useRef(null);
  useEffect(() => {
    const table = new Tabulator(box.current, { ajaxURL: url, height: 480, columns });
    return () => table.destroy();
  }, [url]);
  return <div ref={box} />;
}
```

`columns`는 Component 밖에 둔다. 안에서 만들어 dependency에 넣으면 render마다 table을 새로 만든다.

| 자주 하는 실수 | 결과 |
|---|---|
| 새 화면만 만들고 옛 화면을 지우지 않는다 | 두 벌을 계속 고친다 |
| jQuery 화면을 모양 그대로 옮긴다 | `ref`로 DOM을 고치는 React 코드가 된다 |
| 옮기면서 기능도 바꾼다 | 문제가 생겼을 때 원인을 가를 수 없다 |

도구는 [Vitest와 Testing Library](vitest-testing-library.md)에서 이어진다.

## 더 깊이

- **jQuery API 전체**: 메서드마다 추가되고 없어진 버전이 적혀 있다. [공식 문서](https://api.jquery.com/)
- **Effects와 queue**: `.animate()`, `.stop()`. 새로 쓸 때는 CSS transition이 낫다. [공식 문서](https://api.jquery.com/category/effects/)
- **jQuery UI**: datepicker, dialog 같은 widget 모음. 오래된 화면에서 자주 만난다. [공식 문서](https://api.jqueryui.com/)
- **Tabulator Modules**: 필요한 기능만 골라 묶어 크기를 줄인다. [공식 문서](https://tabulator.info/docs/6.x/modules)
- **Tabulator Grouping과 Tree**: 묶어 보기와 펼쳐 보기. [공식 문서](https://tabulator.info/docs/6.x/group)
- **Tabulator Range Selection과 Spreadsheet**: 여러 cell을 골라 복사하고 채운다. [공식 문서](https://tabulator.info/docs/6.x/range)
- **Tabulator Localization**: 버튼과 안내 문구를 한국어로 바꾼다. [공식 문서](https://tabulator.info/docs/6.x/localize)

# 면접 질문

## 동적으로 추가한 요소에 event가 안 먹는 이유와 해결 방법은요?

`.on()`은 부른 순간에 있던 요소에만 handler를 붙이기 때문이다. 나중에 만든 요소에는 handler가 없다. event delegation으로 푼다. 처음부터 있는 부모에 handler를 하나 두고, 올라온 event가 어떤 자식에서 왔는지 보고 처리한다.[^on]

handler가 하나라 메모리도 덜 쓴다. 조심할 것은 초기화 함수가 두 번 불려 handler가 겹치는 경우다. namespace를 붙여 떼고 다시 붙인다.

## jQuery 코드에서 XSS를 어떻게 막나요?

사용자 값은 `.text()`나 `.attr()`로 넣는다. `.html()`과 `.append()`에 문자열을 이어 붙이지 않는다. jQuery는 HTML 안의 `<script>`를 꺼내 실행하기 때문에 native `innerHTML`보다 위험하다.

HTML이 꼭 필요하면 DOMPurify로 정화한다. 다만 3.5.0 아래 버전은 정화한 HTML에서도 뚫리는 취약점이 있어 버전도 함께 올린다.[^cve] 마지막으로 CSP를 둬서 하나가 뚫려도 피해를 줄인다.

## 1만 건이 넘는 목록이 느리면 어떻게 하나요?

먼저 어디가 느린지 나눈다. 그리는 것이 느리면 virtualization으로 보이는 row만 만든다. 받아 오는 것이 느리면 서버에서 page로 나눠 준다. Tabulator는 높이를 정하면 virtual DOM이 켜지고, `paginationMode: "remote"`로 page만 받는다.[^vdom][^page]

remote로 바꾸면 정렬과 필터도 서버로 넘겨야 한다. 그대로 두면 지금 page 안에서만 정렬된다. 서버에서는 정렬 컬럼을 허용 목록으로 확인하고, 깊은 page가 느리면 cursor 방식을 검토한다.

## 레거시 jQuery 화면을 React로 옮긴다면 어떻게 하나요?

한 번에 다시 쓰지 않고 Strangler Fig 방식으로 옮긴다.[^strangler] 취약한 버전을 먼저 올린다. 지금 동작을 E2E test로 고정한다. JSON API를 만들고, 자주 바뀌는 화면부터 URL 단위로 넘긴다. 문제가 생기면 routing만 되돌린다.

한 화면에 둘이 있어야 하면 DOM의 주인을 나눈다. React가 그린 곳은 jQuery가 건드리지 않고, 둘은 API와 CustomEvent로만 이야기한다. 단점은 옮기는 동안 두 기술을 함께 유지해야 한다는 것이다. 그래서 끝낼 날짜와 지울 목록을 정해 둔다.

## jQuery와 React의 차이를 설명해 주세요.

jQuery는 DOM을 **어떻게** 고칠지 명령한다. React는 state에 따라 화면이 **어떤 모습이어야** 하는지 선언하고, DOM을 고치는 일은 React가 한다. jQuery에서는 state가 DOM에 흩어져서 화면이 커질수록 서로 어긋나기 쉽다.

대신 jQuery는 빌드 없이 script 한 줄로 쓸 수 있다. 서버가 그린 화면에 작은 동작을 더하는 데는 지금도 간단하다. 그 정도라면 요즘은 native API로도 충분하다.

# 최신 동향

- **jQuery 4.0(2026년 1월 17일)**: 거의 10년 만의 major 버전이다. IE 10 이하 지원과 `$.trim` 같은 함수를 빼고 Trusted Types를 지원한다. 소스는 ES modules로 바뀌었다.[^v4]
- **jQuery 4.1과 3.8(2026년 11월 17일)**: selector의 ReDoS를 고쳤다. 3.x는 이제 중요한 보안 문제와 버그만 고친다.[^v41]
- **DataTables 3(2026년 7월)**: 대표적인 jQuery plugin이 jQuery 의존성을 뺐다.[^dt3] 오래된 grid를 올릴 때 jQuery를 함께 걷어낼 기회다.
- **Tabulator 6.5와 6.6(2026년)**: spreadsheet처럼 값을 끌어 채우는 fill handle(`selectableRangeFill`)과 범위에 값을 넣는 API가 들어왔다.[^trel]

# 이어지는 레슨

## 먼저

- [JavaScript](javascript.md): event, 클로저, Promise. `$` 없이도 필요한 바탕

## 다음

- [React](react.md): state에서 화면을 만드는 방식
- [Thymeleaf](thymeleaf.md): 이런 화면의 HTML을 서버에서 그리는 도구
- [Spring Security](spring-security.md): CSRF token과 session
- [Univer](univer.md): grid를 넘어 spreadsheet가 필요할 때
- [Vitest와 Testing Library](vitest-testing-library.md): 옮기기 전에 동작을 고정하는 방법

[^v4]: jQuery 4.0.0 발표
[^v41]: jQuery 4.1.0과 3.8.0 발표
[^support]: jQuery: Supported versions
[^upgrade]: jQuery Core 4.0 Upgrade Guide
[^on]: jQuery API: .on()
[^html]: jQuery API: .html()
[^data]: jQuery API: .data()
[^ajax]: jQuery API: jQuery.ajax()
[^ajaxsetup]: jQuery API: jQuery.ajaxSetup()
[^noconflict]: jQuery API: jQuery.noConflict()
[^plugin]: jQuery Learning Center: How to Create a Basic Plugin
[^cve]: GitHub Advisory: CVE-2020-11022
[^cve2]: GitHub Advisory: CVE-2020-11023
[^csrf]: Spring Security: CSRF
[^purify]: DOMPurify
[^vdom]: Tabulator: Virtual DOM Rendering
[^layout]: Tabulator: Table Layout
[^page]: Tabulator: Pagination
[^tdata]: Tabulator: Loading Data
[^format]: Tabulator: Formatting
[^edit]: Tabulator: Editing Data
[^events]: Tabulator: Events
[^download]: Tabulator: Download Data
[^deps]: Tabulator: Dependencies
[^trel]: Tabulator: Release Notes
[^csvinj]: OWASP: CSV Injection
[^xlsx]: GitHub Advisory: SheetJS CVE-2023-30533
[^aggrid]: AG Grid: Community vs. Enterprise
[^dt3]: DataTables 3 발표
[^addreact]: React: Add React to an Existing Project
[^createroot]: React: createRoot
[^strangler]: Martin Fowler: Strangler Fig
