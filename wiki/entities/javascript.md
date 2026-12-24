---
type: Entity
title: JavaScript
description: Event Loop와 비동기, 클로저, 참조와 this로 이해하고 Browser API, Node.js, 보안, 최신 ECMAScript까지 정리한 JavaScript.
tags: [javascript, frontend, nodejs, async]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: javascript.lesson.json
sources:
  - id: num
    resource: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number
    title: "MDN: Number"
  - id: quota
    resource: https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria
    title: "MDN: Storage quotas and eviction criteria"
  - id: node-rel
    resource: https://github.com/nodejs/Release
    title: "Node.js: Release schedule"
  - id: es2026
    resource: https://tc39.es/ecma262/2026/
    title: "ECMAScript 2026 Language Specification"
  - id: cli
    resource: https://nodejs.org/api/cli.html
    title: "Node.js: Command-line API"
  - id: script
    resource: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script
    title: "MDN: The Script element"
  - id: strict
    resource: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode
    title: "MDN: Strict mode"
  - id: let
    resource: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let
    title: "MDN: let"
  - id: types
    resource: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures
    title: "MDN: JavaScript data types and data structures"
  - id: eq
    resource: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness
    title: "MDN: Equality comparisons and sameness"
  - id: sort
    resource: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
    title: "MDN: Array.prototype.sort()"
  - id: array
    resource: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array
    title: "MDN: Array"
  - id: proto
    resource: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain
    title: "MDN: Inheritance and the prototype chain"
  - id: timeout
    resource: https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/timeout_static
    title: "MDN: AbortSignal.timeout()"
  - id: fetch
    resource: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
    title: "MDN: Using the Fetch API"
  - id: modules
    resource: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules
    title: "MDN: JavaScript modules"
  - id: esm
    resource: https://nodejs.org/api/esm.html
    title: "Node.js: ECMAScript modules"
  - id: cjs
    resource: https://nodejs.org/api/modules.html
    title: "Node.js: CommonJS modules"
  - id: bubble
    resource: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling
    title: "MDN: Event bubbling"
  - id: cookie
    resource: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies
    title: "MDN: Using HTTP cookies"
  - id: temporal
    resource: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal
    title: "MDN: Temporal"
  - id: finished
    resource: https://github.com/tc39/proposals/blob/HEAD/finished-proposals.md
    title: "TC39: Finished Proposals"
  - id: bcd-temporal
    resource: https://github.com/mdn/browser-compat-data/blob/main/javascript/builtins/Temporal.json
    title: "MDN browser-compat-data: Temporal"
  - id: node-loop
    resource: https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick
    title: "Node.js: The Node.js Event Loop"
  - id: node-worker
    resource: https://nodejs.org/api/worker_threads.html
    title: "Node.js: Worker threads"
  - id: node-test
    resource: https://nodejs.org/api/test.html
    title: "Node.js: Test runner"
  - id: node-ts
    resource: https://nodejs.org/api/typescript.html
    title: "Node.js: Modules: TypeScript"
  - id: gc
    resource: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management
    title: "MDN: Memory management"
  - id: listener
    resource: https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener
    title: "MDN: addEventListener()"
  - id: xss
    resource: https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS
    title: "MDN: Cross-site scripting (XSS)"
  - id: sethtml
    resource: https://developer.mozilla.org/en-US/docs/Web/API/Element/setHTML
    title: "MDN: Element.setHTML()"
  - id: bcd-element
    resource: https://github.com/mdn/browser-compat-data/blob/main/api/Element.json
    title: "MDN browser-compat-data: Element"
  - id: using
    resource: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/using
    title: "MDN: using"
  - id: micro
    resource: https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide
    title: "MDN: Using microtasks in JavaScript"
  - id: closure
    resource: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures
    title: "MDN: Closures"
  - id: all
    resource: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all
    title: "MDN: Promise.all()"
  - id: this
    resource: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this
    title: "MDN: this"
  - id: node26
    resource: https://nodejs.org/en/blog/release/v26.0.0
    title: "Node.js: 26.0.0 release notes"
  - id: loop
    resource: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model
    title: "MDN: JavaScript execution model"
  - id: spread
    resource: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax
    title: "MDN: Spread syntax"
  - id: clone
    resource: https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone
    title: "MDN: structuredClone()"
  - id: worker
    resource: https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers
    title: "MDN: Using Web Workers"
---

# 한 줄 정의

브라우저와 Node.js에서 도는 동적 타입 언어로, 내 코드는 스레드 하나에서 돌고 I/O는 Event Loop로 Non-blocking하게 처리한다.

# 핵심 용어

- **Event Loop**: Call Stack이 비면 Queue에서 다음 함수를 꺼내 실행하는 반복.
- **Task / Microtask**: `setTimeout`과 클릭은 Task, `Promise.then`과 `await` 뒤는 Microtask. Microtask Queue를 먼저 전부 비운다.
- **run-to-completion**: 실행 중인 함수는 끝날 때까지 다른 JavaScript 코드에 끊기지 않는다.
- **클로저(Closure)**: 함수가 만들어진 곳의 변수를 계속 쓸 수 있는 성질. 값이 아니라 변수를 기억한다.
- **Shallow Copy**: 첫 단계만 복사하고 안쪽 객체는 참조를 함께 쓰는 복사. Spread가 여기에 속한다.
- **Hoisting**: 선언이 Scope의 맨 위로 올라간 것처럼 동작하는 성질.
- **Prototype**: 객체에 없는 속성을 찾으러 가는 다음 객체. `class`도 이 위에서 돈다.
- **ESM / CommonJS**: 표준 모듈(`import`)과 Node.js의 옛 모듈(`require`).

# 외워둘 숫자

- 정확히 표현되는 가장 큰 정수: 2^53 − 1 = 9,007,199,254,740,991 (`Number.MAX_SAFE_INTEGER`)[^num]
- `localStorage` 한도: origin마다 5 MiB, `sessionStorage`도 5 MiB[^quota]
- Node.js Active LTS: 26 (2026-10-28부터, 지원 종료 2029-04-30). 24는 Maintenance LTS[^node-rel]
- 최신 표준: ECMAScript 2026 (17판)[^es2026]
- 처리하지 않은 Promise rejection: Node.js 15부터 프로세스가 종료된다[^cli]

# 전체 정리

## 시작하기: 브라우저와 Node.js

같은 언어지만 곁에 있는 API가 다르다. 브라우저에는 `document`가 있고, Node.js에는 파일과 프로세스가 있다.

| | 브라우저 | Node.js |
|---|---|---|
| 실행 | `<script type="module" src="app.js">` | `node app.js` |
| 전역 객체 | `window` (`globalThis`) | `global` (`globalThis`) |
| 고유 API | DOM, `localStorage` | `node:fs`, `node:http` |
| 같이 쓰는 API | `fetch`, `URL`, `AbortController`, `setTimeout` | 왼쪽과 같음 |

`<script>`를 그냥 넣으면 내려받아 실행하는 동안 HTML 파싱이 멈춘다. `defer`를 붙이면 파싱이 끝난 뒤 적힌 순서대로 돈다. `type="module"`은 기본이 `defer`다.[^script]

**strict mode**는 조용히 넘어가던 실수를 오류로 바꾼다. 모듈과 `class` 안은 자동으로 strict mode다.[^strict] 일반 스크립트에만 파일 맨 위에 `"use strict"`를 적는다.

문자열은 Template Literal과 정규식이 기본이다.

```js
console.log(`주문 ${1 + 1}건`);                                // 주문 2건
console.log("a-b-c".replaceAll("-", "/"));                    // a/b/c
console.log("주문-0042".match(/주문-(?<no>\d+)/).groups.no);  // 0042
console.log("한글👍".length, [..."한글👍"].length);             // 4 3
```

마지막 줄처럼 `length`는 글자 수가 아니라 UTF-16 단위 수다. 이모지가 들어가는 입력의 길이 제한에서 어긋난다.

## 변수, Scope, 자료형, Type Coercion

기본은 `const`, 재할당해야 하면 `let`, `var`는 새 코드에서 쓰지 않는다.

| | Scope | 선언 전에 읽으면 | 재할당 |
|---|---|---|---|
| `var` | 함수 | `undefined` | 된다 |
| `let` | 블록 | `ReferenceError` | 된다 |
| `const` | 블록 | `ReferenceError` | 안 된다 |

**Hoisting**은 선언이 Scope 맨 위로 올라간 것처럼 보이는 동작이다. `let`과 `const`는 선언 줄에 닿기 전까지 읽을 수 없고, 이 구간을 **TDZ(Temporal Dead Zone)**라고 한다.[^let]

```js
console.log(typeof x, x); var x = 1;   // undefined undefined
console.log(y); let y = 1;             // ReferenceError: Cannot access 'y' before initialization

const list = [1];
list.push(2);                          // 된다. [ 1, 2 ]
list = [];                             // TypeError: Assignment to constant variable.
```

`const`는 **변수를 다른 값으로 바꾸지 못하게** 할 뿐, 객체 안쪽은 막지 않는다.

함수가 바깥 변수를 붙잡는 클로저는 8단계에서 다뤘다. 변수를 찾을 때는 함수가 **적힌 자리**에서 바깥으로 나가며 찾는다(Lexical Scope). 부른 자리가 아니다.

값은 Primitive와 Object로 나뉜다. Primitive는 `string`, `number`, `bigint`, `boolean`, `undefined`, `symbol`, `null` 일곱 가지고, 바꿀 수 없다.[^types] 나머지는 배열과 함수까지 모두 Object다.

`==`는 비교 전에 타입을 맞추는 **Type Coercion**을 한다. 규칙이 직관과 달라서 `===`를 쓴다.[^eq]

| 식 | 결과 |
|---|---|
| `0 == ''` | `true` |
| `'' == '0'` | `false` |
| `null == undefined` | `true` |
| `[] == false` | `true` |
| `NaN === NaN` | `false` |
| `{a:1} === {a:1}` | `false` (참조 비교) |
| `typeof null` | `'object'` (오래된 버그) |
| `1 + '2'` | `'12'` |
| `'3' * '4'` | `12` |

`x == null`만은 예외로 자주 쓴다. `null`과 `undefined`를 한 번에 거른다.

조건문에서 거짓으로 치는 값(**Falsy**)은 `false`, `0`, `-0`, `0n`, `''`, `null`, `undefined`, `NaN`이다. `'0'`과 `[]`는 참이다. 그래서 기본값을 줄 때 `||`는 위험하다.

```js
const qty = 0;
console.log(qty || 10, qty ?? 10);       // 10 0
const user = { addr: null };
console.log(user.addr?.city ?? "없음");  // 없음
```

**Nullish Coalescing**(`??`)은 `null`과 `undefined`일 때만 오른쪽을 쓴다. **Optional Chaining**(`?.`)은 왼쪽이 없으면 멈추고 `undefined`를 준다. 있어야 정상인 값에까지 `?.`를 붙이면 버그가 조용히 숨는다.

## Object와 Array: 메서드, Destructuring, Spread

반복문 대신 메서드를 이어 쓰면 "무엇을 하는지"가 바로 읽힌다.

| 하려는 일 | 메서드 |
|---|---|
| 고르기 / 바꾸기 | `filter` / `map` |
| 하나 찾기 / 있는지 보기 | `find` / `some`, `every`, `includes` |
| 하나로 모으기 | `reduce` |
| 묶기 | `Object.groupBy` |
| 원본을 두고 정렬 | `toSorted` |
| 객체를 돌기 | `Object.entries`, `Object.fromEntries` |

```js
const items = [
  { name: "키보드", price: 30000, kind: "입력" },
  { name: "모니터", price: 200000, kind: "화면" },
  { name: "마우스", price: 15000, kind: "입력" },
];
items.filter((i) => i.price < 100000).map((i) => i.name); // [ '키보드', '마우스' ]
items.reduce((sum, i) => sum + i.price, 0);               // 245000
Object.keys(Object.groupBy(items, (i) => i.kind));        // [ '입력', '화면' ]

const { name, price: won, stock = 0, ...rest } = items[0]; // Destructuring
console.log(name, won, stock, rest);                       // 키보드 30000 0 { kind: '입력' }
const sale = { ...items[0], price: 25000 };                // Spread로 일부만 바꾼 새 객체
```

- `sort`는 **원본을 바꾸고**, 비교 함수가 없으면 문자열로 비교한다.[^sort] `[10, 9, 1].sort()`는 `[ 1, 10, 9 ]`다. 숫자는 `(a, b) => a - b`를 넘긴다.
- `push`, `splice`, `reverse`도 원본을 바꾼다. 바꾸지 않는 짝은 `toSpliced`, `toReversed`, `with`다.[^array]
- `Array(3).fill([])`은 같은 배열 하나를 세 번 넣는다. `Array.from({ length: 3 }, () => [])`로 따로 만든다.
- 배열은 `for...of`로 돈다. `for...in`은 키를 문자열로 준다.

키가 문자열이 아니거나 자주 넣고 빼면 객체 대신 `Map`, 중복을 없앨 때는 `Set`이다. `Set`에는 `union`, `intersection`이 있다.

## 함수, Prototype, Class

함수는 값이다. 변수에 넣고, 인자로 넘기고, 돌려준다.

| | `function` 선언 | Arrow Function |
|---|---|---|
| 선언보다 먼저 부르기 | 된다 (Hoisting) | 안 된다 |
| `this` | 부르는 방식이 정한다 | 바깥 것을 그대로 쓴다 |
| `new`로 부르기 | 된다 | 안 된다 |
| 쓰는 곳 | 이름 있는 함수, 메서드 | 콜백 |

인자는 기본값과 Rest Parameter를 받는다: `function add(a, b = 1, ...more)`. 인자가 모자라도 오류가 나지 않고 `undefined`가 들어온다.

객체에서 속성을 찾다가 없으면 **Prototype**으로 가서 찾는다. 끝까지 없으면 `undefined`다. `class`는 이 Prototype Chain을 만드는 편한 문법이다.[^proto]

```js
class Item {
  #cost = 100;            // Private Field. 밖에서 읽으면 SyntaxError
  static count = 0;
  constructor(name) { this.name = name; Item.count++; }
  get cost() { return this.#cost; }
  label() { return `[${this.name}]`; }
}
class Book extends Item {
  label() { return super.label() + " 책"; }
}
const b = new Book("JS");
console.log(b.label(), b.cost, Item.count);             // [JS] 책 100 1
console.log(Object.hasOwn(b, "label"), "label" in b);   // false true
console.log(typeof Item);                               // function
```

메서드는 객체마다 복사되지 않고 Prototype에 하나만 있다. 위에서 `label`이 `b` 자신의 것이 아닌 이유다. 상태 없이 묶기만 하려고 `class`를 만들 필요는 없다. 모듈에서 함수를 `export`하면 된다.

## 비동기: Promise, Cancellation, Concurrency

`Promise`는 나중에 정해질 결과를 담는 객체다. 상태는 `pending`에서 `fulfilled`나 `rejected`로 **한 번만** 바뀐다. `async` 함수는 언제나 `Promise`를 돌려준다.

| 함수 | 끝나는 때 | 쓰는 곳 |
|---|---|---|
| `Promise.all` | 전부 성공, 또는 첫 실패 | 전부 있어야 뜻이 있다 |
| `Promise.allSettled` | 전부 끝남 | 일부 실패를 허용한다 |
| `Promise.race` | 첫 결과(실패 포함) | 먼저 온 것만 쓴다 |
| `Promise.any` | 첫 성공 | 여러 곳 중 하나만 되면 된다 |

`Promise` 자체는 취소할 수 없다. 취소는 **AbortController**가 만든 `signal`을 넘겨서 한다.

```js
const signal = AbortSignal.timeout(3000);          // Timeout
await fetch("/api/orders", { signal });            // 넘으면 TimeoutError

const controller = new AbortController();          // 직접 취소
fetch("/api/search?q=키", { signal: controller.signal });
controller.abort();                                // AbortError
```

둘 다 걸려면 `AbortSignal.any([a, b])`로 합친다. 취소는 화면이 기다리기를 멈추는 것이다. 서버가 이미 시작한 일은 멈추지 않을 수 있다.[^timeout]

Concurrency 상한은 worker 몇 개가 같은 Queue에서 꺼내 가게 하면 된다.

```js
async function mapLimit(items, limit, fn) {
  const out = [], queue = items.entries();
  const worker = async () => {
    for (const [i, item] of queue) out[i] = await fn(item);
  };
  await Promise.all(Array.from({ length: limit }, worker));
  return out;
}
```

숫자 다섯 개를 `limit` 2로 돌리면 결과 순서는 그대로고, 동시에 도는 것은 최대 2개였다.

스레드가 하나여도 race condition은 생긴다. 재고를 확인하고 `await` 뒤에 빼면, 그 사이 다른 호출이 같은 재고를 확인한다. 재고 1개에 둘이 사서 -1이 된다. 확인과 변경 사이에 `await`를 두지 않거나, DB에서 한 번에 처리한다.

## Error Handling

오류는 `Error` 객체를 던진다. 문자열을 던지면 Stack Trace가 없다. 원인을 잃지 않으려면 `cause`를 붙인다.

```js
class NotFound extends Error {
  constructor(id, options) {
    super(`주문 ${id} 없음`, options);
    this.name = "NotFound";
  }
}
async function find(id) {
  try { JSON.parse("{잘못"); }
  catch (cause) { throw new NotFound(id, { cause }); }
}
try { await find(7); }
catch (e) { console.log(e.name, e.message, "/ 원인:", e.cause.name); }
// NotFound 주문 7 없음 / 원인: SyntaxError
```

- **기다리지 않은 Promise는 `try`가 못 잡는다.** `save();`처럼 `await` 없이 부르면 오류는 밖으로 샌다. Node.js에서는 프로세스가 종료 코드 1로 끝난다.[^cli]
- `setTimeout` 안에서 던진 오류도 바깥 `try`가 못 잡는다. 콜백 **안에** `try`를 둔다.
- `fetch`는 404와 500을 오류로 치지 않는다. 네트워크가 끊겼을 때만 reject된다. `response.ok`를 확인한다.[^fetch]

| 잡는 곳 | 하는 일 |
|---|---|
| 부르는 자리 | 복구할 수 있을 때만 `catch` |
| 요청의 가장 바깥 | 로그를 남기고 사용자에게 보여 줄 답을 만든다 |
| `window`의 `error`, `unhandledrejection` | 놓친 오류를 모아 보낸다 |
| Node.js의 `uncaughtException` | 기록하고 프로세스를 끝낸다. 이어서 쓰지 않는다 |

빈 `catch {}`는 원인을 지운다. 정말 무시해도 되면 이유를 주석으로 적는다.

## Module: ESM과 CommonJS

파일 하나가 모듈 하나다. 밖으로 `export`한 것만 보인다.

| | ESM | CommonJS |
|---|---|---|
| 문법 | `import` / `export` | `require` / `module.exports` |
| 읽는 때 | 실행 전에 연결을 정한다 | 실행하다가 만나면 읽는다 |
| Top-level `await` | 된다 | 안 된다 |
| Node.js가 고르는 기준 | `.mjs`, 또는 `"type": "module"` | `.cjs`, 또는 `"type": "commonjs"` |
| 파일 경로 | `import.meta.filename` | `__filename` |

새 코드는 ESM으로 쓴다. 브라우저가 바로 읽고, 쓰지 않는 코드를 빌드 도구가 덜어 내기(Tree Shaking) 쉽다.

```js
// price.mjs
export let count = 0;
export const add = () => { count++; };
export default (n) => n.toLocaleString("ko-KR") + "원";

// main.mjs
import format, { count, add } from "./price.mjs";
add();
console.log(format(9000), count);   // 9,000원 1
```

`count`가 1로 보이는 것은 복사본이 아니라 원래 변수를 비추기 때문이다(Live Binding). 가져온 쪽에서 재할당할 수는 없다.[^modules]

- Node.js의 ESM에서는 상대 경로에 확장자를 적는다: `./price.mjs`.[^esm]
- 요즘 Node.js는 `require()`로 ESM도 읽는다. 단, Top-level `await`가 있으면 `ERR_REQUIRE_ASYNC_MODULE`이 난다.[^cjs]
- `await import("./chart.js")`는 필요할 때 읽는다. 첫 화면을 가볍게 할 때 쓴다.
- 서로 `import`하는 순환 참조(Circular Dependency)는 아직 초기화되지 않은 값을 읽게 만든다. 함께 쓰는 부분을 제3의 파일로 뺀다.

빌드와 묶기는 [Vite](vite.md) 레슨에서 다룬다.

## Browser API: DOM, Event, fetch, Storage

**DOM**은 HTML을 객체 트리로 나타낸 것이다. `querySelector`로 찾고 `textContent`로 글자를 바꾼다.

클릭은 누른 요소에서 부모로 올라간다(**Event Bubbling**). 이를 이용해 목록의 부모 하나에만 Listener를 다는 것이 **Event Delegation**이다.[^bubble]

```js
document.querySelector("#orders").addEventListener("click", (e) => {
  const button = e.target.closest("button[data-id]");
  if (button) cancelOrder(button.dataset.id);
});
```

항목이 나중에 추가되어도 Listener를 다시 달 필요가 없다. 서버가 그린 화면과 jQuery에서 "새로 추가한 버튼이 안 눌린다"의 답이 이것이다. [jQuery와 Tabulator](jquery-tabulator.md)에서도 쓴다.

서버에 보낼 때는 `fetch`다.

```js
const res = await fetch("/api/orders", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ sku: "K-1", qty: 2 }),
});
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const order = await res.json();
```

| 저장할 곳 | 용량과 유지 기간 | 넣을 것 |
|---|---|---|
| `localStorage` | 5 MiB, 지울 때까지[^quota] | 화면 설정 |
| `sessionStorage` | 5 MiB, 탭을 닫을 때까지 | 작성 중인 글 |
| IndexedDB | 크다, 비동기 | 오프라인 데이터 |
| `HttpOnly` 쿠키 | JavaScript가 못 읽는다[^cookie] | 로그인 세션 |

`localStorage`는 문자열만 저장하고, 읽고 쓰는 동안 Main Thread를 막는다. XSS가 나면 그대로 읽히므로 로그인 토큰을 두기에 좋은 곳이 아니다.

입력마다 요청을 보내지 않으려면 **Debounce**(멈춘 뒤 한 번)나 **Throttle**(일정 간격에 한 번)을 건다.

## Number와 Date, Temporal

숫자는 하나의 타입, 64비트 부동소수점(Floating Point)이다.[^num]

```js
console.log(0.1 + 0.2);                              // 0.30000000000000004
console.log(JSON.parse('{"id": 9007199254740993}')); // { id: 9007199254740992 }
console.log((1.005).toFixed(2));                     // 1.00
console.log(Number("12px"), parseInt("12px", 10));   // NaN 12
```

- 돈은 가장 작은 단위의 **정수**로 계산한다. 원화는 원 단위 정수면 된다.
- 둘째 줄이 서버 개발자에게 중요하다. Java의 `Long` ID가 2^53을 넘으면 브라우저에서 **조용히 다른 번호**가 된다. JSON에는 문자열로 보낸다.
- 정수만 다룬다면 `BigInt`(`10n ** 20n`)가 있다. `number`와 섞어 계산할 수 없다.
- 보여 줄 때는 `Intl`을 쓴다: `new Intl.NumberFormat("ko-KR", { style: "currency", currency: "KRW" }).format(1234567)`은 `₩1,234,567`이다.

`Date`는 함정이 많다. 월은 0부터 세고, 값을 바꾸는 메서드가 원본을 고친다. 날짜만 적으면 UTC, 시각까지 적으면 현지 시각으로 읽는다.

```js
const d = new Date(2026, 0, 31);        // 1월 31일
d.setMonth(1);
console.log(d.getMonth() + 1, d.getDate()); // 3 3  (2월 31일이 없어 넘어갔다)

const day = Temporal.PlainDate.from("2026-01-31");
console.log(day.add({ months: 1 }).toString(), day.toString()); // 2026-02-28 2026-01-31
```

**Temporal**은 `Date`를 대신하는 새 표준 API다. 날짜만(`PlainDate`), 시간대까지(`ZonedDateTime`), 시점만(`Instant`)을 타입으로 나누고 원본을 고치지 않는다.[^temporal] ES2027에 들어가기로 확정됐다.[^finished] Chrome 144, Firefox 139, Safari 27.3, Node.js 26부터 켜져 있다.[^bcd-temporal] Safari는 2026년 12월에야 들어왔으니, 옛 브라우저를 지원하면 Polyfill을 함께 쓴다.

## Node.js: Event Loop, Worker, 내장 도구

Node.js는 브라우저 밖에서 JavaScript를 돌리는 런타임이다. API 서버, 빌드 도구, 명령줄 도구에 쓴다.

Event Loop에 단계(phase)가 있다. `timers` → I/O를 기다리는 `poll` → `setImmediate`를 부르는 `check` 순으로 돈다. `process.nextTick`은 단계 사이마다 가장 먼저 처리된다.[^node-loop]

```js
setTimeout(() => console.log("timeout"), 0);
setImmediate(() => console.log("immediate"));
queueMicrotask(() => console.log("microtask"));
process.nextTick(() => console.log("nextTick"));
console.log("sync");
// sync → nextTick → microtask → timeout → immediate
```

CommonJS 파일에서 돌린 결과다. 끝의 둘은 I/O 콜백 밖에서는 순서가 바뀔 수 있다.

| 하려는 일 | 방법 |
|---|---|
| 큰 파일 읽기 | `fs.createReadStream`으로 조금씩. 통째로 메모리에 올리지 않는다 |
| CPU bound 작업 | `worker_threads`[^node-worker] |
| 코어 여러 개 쓰기 | 프로세스나 컨테이너를 여러 개 띄운다 |
| 테스트 | `node --test`[^node-test] |
| 고치면 다시 실행 | `node --watch app.js` |
| 환경 변수 파일 | `node --env-file=.env app.js` |
| TypeScript 실행 | `node app.ts`. 타입을 지우고 돌릴 뿐 **검사하지 않는다**[^node-ts] |

서버에서 `readFileSync` 같은 `Sync` 함수를 요청 처리 중에 부르면 모든 사용자가 함께 멈춘다. 켜질 때 한 번 읽는 용도로만 쓴다. 패키지 설치는 CI에서 `npm ci`를 써서 `package-lock.json` 그대로 받는다. 이유는 [의존성 보안](../concepts/dependency-security.md)에 있다.

## Memory Leak과 Garbage Collection

**Garbage Collection**은 전역 객체에서 참조를 따라가 닿지 않는 것을 지운다(mark-and-sweep). 서로를 가리키는 순환 참조도 밖에서 닿지 않으면 지워진다.[^gc] 그래서 Memory Leak은 "지우기를 잊은 것"이 아니라 **"나도 모르게 붙잡고 있는 것"**이다.

| 붙잡는 것 | 고치는 법 |
|---|---|
| 해제하지 않은 Event Listener | `removeEventListener`, 또는 `signal`로 한꺼번에 |
| 멈추지 않은 `setInterval` | `clearInterval` |
| 끝없이 커지는 전역 `Map` 캐시 | 크기나 TTL을 둔다 |
| 화면에서 뗐지만 변수에 남은 DOM | 변수를 비운다 |
| 큰 객체를 붙잡은 클로저 | 필요한 값만 꺼내 쓴다 |

```js
const controller = new AbortController();
window.addEventListener("resize", onResize, { signal: controller.signal });
window.addEventListener("scroll", onScroll, { signal: controller.signal });
controller.abort(); // 화면을 떠날 때 둘 다 해제된다
```

`addEventListener`의 `signal` 옵션이다.[^listener] 객체에 딸린 메모를 둘 때는 `WeakMap`을 쓴다. 키인 객체가 사라지면 메모도 함께 지워질 수 있다.

찾는 법: Chrome DevTools의 Memory 탭에서 같은 동작을 여러 번 하기 전과 후의 Heap Snapshot을 비교한다. 계속 늘어난 객체를 고르고, 무엇이 붙잡고 있는지(Retainers)를 본다. Node.js는 `node --inspect`로 같은 도구에 연결한다.

## 보안: XSS

**XSS(Cross-Site Scripting)**는 공격자가 넣은 글이 다른 사용자의 브라우저에서 코드로 도는 사고다. 게시글 제목에 `<img src=x onerror="...">`를 넣고, 화면이 그것을 `innerHTML`로 붙이면 실행된다.[^xss] 그러면 그 사용자로 할 수 있는 일은 모두 할 수 있다.

```js
title.innerHTML = post.title;     // 위험하다. HTML로 해석한다
title.textContent = post.title;   // 안전하다. 텍스트로만 넣는다
```

| 방어 | 막는 것 |
|---|---|
| `textContent`, 프레임워크의 자동 Escape | 입력이 HTML이 되는 것 |
| Sanitizer (DOMPurify) | 서식 있는 글을 꼭 HTML로 보여 줄 때 위험한 태그 |
| **CSP(Content Security Policy)** 헤더 | 그래도 들어온 스크립트의 실행 |
| `HttpOnly` 쿠키 | 세션 쿠키를 훔쳐 가는 것 |
| Trusted Types | `innerHTML`에 검사 안 된 문자열이 들어가는 것 |

- `eval`, `new Function`, 문자열을 넘긴 `setTimeout`에 사용자 입력을 넣지 않는다.
- 링크 주소도 확인한다. `javascript:`로 시작하는 주소는 클릭하면 실행된다.
- 화면에서 한 검사는 사용성을 위한 것이다. **서버에서 다시 검사한다.**
- 브라우저 코드는 누구나 읽는다. API 키를 넣지 않는다.
- 외부 JSON을 객체에 깊게 합칠 때 `__proto__` 키로 모든 객체를 오염시키는 **Prototype Pollution**이 있다. 허용한 키만 옮긴다.

브라우저에 내장된 `setHTML()`은 위험한 태그를 빼고 넣는다.[^sethtml] Chrome 146과 Firefox 148부터 되고 Safari는 아직이라[^bcd-element] 당분간 DOMPurify가 필요하다.

## 최신 ECMAScript

표준은 해마다 한 번 나온다. 새 문법은 **쓰려는 브라우저와 Node.js 버전이 지원하는지** 확인하고 쓴다.

| 판 | 자주 쓰게 될 것 |
|---|---|
| ES2023 | `toSorted`, `with`, `findLast` |
| ES2024 | `Object.groupBy`, `Promise.withResolvers` |
| ES2025 | `Set`의 `union` 등, Iterator Helpers, `Promise.try`, `RegExp.escape`, JSON Modules |
| ES2026 | `Map.getOrInsert`, `Array.fromAsync`, `Error.isError`, `Math.sumPrecise`, `Uint8Array`의 Base64 |
| ES2027 예정 | Temporal, `using`(Explicit Resource Management) |

연도는 TC39의 완료 목록 기준이다.[^finished] 아래는 Node.js 26에서 돌린 결과다.

```js
const byUser = new Map();
byUser.getOrInsert("a", []).push(1);          // 없으면 넣고 꺼낸다
console.log(byUser);                          // Map(1) { 'a' => [ 1 ] }

function* ids() { let n = 1; while (true) yield n++; }   // Generator
console.log(ids().filter((n) => n % 2).map((n) => n * 10).take(3).toArray());
// [ 10, 30, 50 ]

class Conn { [Symbol.dispose]() { console.log("닫힘"); } }
{ using c = new Conn(); console.log("사용 중"); }
// 사용 중
// 닫힘
```

**Generator**는 값을 하나씩 내주다 멈출 수 있는 함수다. Iterator Helpers는 필요한 만큼만 계산하므로 끝없는 목록에도 `map`을 걸 수 있다.

`using`은 블록을 벗어날 때 자동으로 정리한다. Java의 try-with-resources와 같은 자리다.[^using] 표준에 들어가도 바로 다 되는 것은 아니다. 같은 Node.js 26.15에서 ES2026의 `Math.sumPrecise`는 아직 없었다.

## 더 깊이

- **Proxy와 Reflect**: 객체의 읽기와 쓰기를 가로챈다. 상태 관리 라이브러리의 속에 있다. [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Meta_programming)
- **Regular Expression**: 그룹, Lookahead, `u`·`v` 플래그. [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions)
- **Intl**: 날짜, 숫자, 정렬을 언어에 맞게. [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Internationalization)
- **TypedArray와 ArrayBuffer**: 이미지나 파일의 바이트를 직접 다룬다. [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Typed_arrays)
- **Service Worker**: 오프라인 동작과 요청 가로채기. [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- **Node.js Stream**: 큰 데이터를 backpressure를 지키며 흘려보낸다. [Node.js](https://nodejs.org/api/stream.html)
- **V8**: JavaScript를 기계어로 바꾸는 엔진의 속사정. [V8 블로그](https://v8.dev/blog)

# 면접 질문

## JavaScript는 Single Thread인데 어떻게 요청 여러 개를 동시에 처리하나요?

내 코드가 도는 스레드는 하나지만, I/O는 브라우저나 Node.js가 맡는다. 끝나면 콜백이 Queue에 들어가고, Event Loop가 Call Stack이 빌 때 꺼내 실행한다.

그래서 I/O bound에는 강하고 CPU bound에는 약하다. 긴 계산은 뒤의 모두를 막으므로 나누거나 Worker로 보낸다.

## setTimeout 0과 Promise.then 중 무엇이 먼저 실행되나요?

`Promise.then`이 먼저다. `then`은 Microtask Queue, `setTimeout`은 Task Queue에 들어간다. Event Loop는 지금 도는 코드가 끝나면 Microtask를 **빌 때까지** 처리하고 나서 Task를 하나 꺼낸다.[^micro]

실무에서는 두 가지로 이어진다. 0ms는 "즉시"가 아니고, Microtask를 끝없이 만들면 화면이 그려지지 않는다.

## 클로저를 설명하고, 쓰는 곳과 조심할 점을 말해 주세요.

함수가 자기가 만들어진 Scope의 변수를 계속 쓸 수 있는 성질이다.[^closure] 바깥에서 고칠 수 없는 상태를 만들거나, Event Handler가 그때의 문맥을 기억하게 할 때 쓴다.

값이 아니라 변수를 기억하므로 `var` 반복문에서는 모두 마지막 값을 본다. 붙잡은 변수는 Garbage Collection이 되지 않아서, 해제하지 않은 Listener가 Memory Leak을 만든다.

## Promise.all에서 하나가 실패하면 나머지는 어떻게 되나요?

`Promise.all`은 바로 reject되지만 나머지는 **계속 진행된다**. 결과만 버려진다.[^all] 멈추고 싶으면 같은 `AbortSignal`을 넘겨 두고 실패했을 때 `abort()`한다.

일부가 실패해도 보여 줄 수 있는 화면이면 `Promise.allSettled`를 쓴다. 개수가 많으면 Concurrency 상한을 함께 둔다.

## this는 어떻게 정해지나요?

부르는 방식이 정한다. `obj.fn()`이면 `obj`, 그냥 `fn()`이면 strict mode에서 `undefined`, `new`면 새 객체, `call`·`bind`면 넘긴 값이다.[^this] Arrow Function은 자기 `this`가 없어서 바깥 것을 쓴다.

메서드를 콜백으로 넘길 때 `this`를 잃는 것이 가장 흔한 버그다. Arrow Function으로 감싸거나 `bind`한다.

## ==와 ===의 차이는요? 객체는 어떻게 비교하나요?

`==`는 비교 전에 Type Coercion을 하고 `===`는 하지 않는다. 기본은 `===`이고, `null`과 `undefined`를 함께 거를 때만 `x == null`을 쓴다.[^eq]

객체는 둘 다 참조를 비교한다. 내용이 같아도 따로 만든 객체면 `false`다. React가 참조로 변화를 판단하는 것도 같은 성질이다.

# 최신 동향

- **Temporal이 표준으로 확정됐다**: 2026년에 완료 단계(Stage 4)에 올라 ES2027에 들어간다.[^finished] 2026년 5월의 Node.js 26부터 기본으로 켜졌고[^node26], 12월의 Safari 27.3을 끝으로 주요 브라우저가 모두 지원한다.[^bcd-temporal]
- **ECMAScript 2026**: 17판이 나왔다.[^es2026] `Map.getOrInsert`, `Error.isError`, `Array.fromAsync`가 들어갔다.[^finished]
- **Node.js의 출시 주기가 바뀐다**: 27부터는 해마다 한 번만 큰 버전이 나오고, 모든 버전이 LTS가 된다. 홀수 버전은 LTS가 안 된다는 옛 규칙이 없어진다.[^node-rel]
- **Node.js가 TypeScript 파일을 바로 돌린다**: 타입을 지우고 실행하는 Type Stripping이 24.12와 25.2에서 안정 단계가 됐다.[^node-ts] 검사는 여전히 [TypeScript](typescript.md) 컴파일러의 일이다.

# 이어지는 레슨

## 먼저

- [요청 한 번의 여정](../concepts/request-journey.md): 브라우저가 보낸 요청이 어디를 거쳐 돌아오는지

## 다음

- [TypeScript](typescript.md): 실행 전에 타입 실수를 잡는 방법
- [React](react.md): 클로저와 참조 비교가 화면 라이브러리에서 어떻게 쓰이는지
- [Vite](vite.md): 모듈을 묶어 브라우저에 보내는 방법
- [Python](python.md): 같은 Event Loop를 asyncio에서는 어떻게 쓰는지
- [jQuery와 Tabulator](jquery-tabulator.md): React 없이 화면을 다루는 방법

[^num]: MDN: Number
[^quota]: MDN: Storage quotas and eviction criteria
[^node-rel]: Node.js: Release schedule
[^es2026]: ECMAScript 2026 Language Specification
[^cli]: Node.js: Command-line API
[^script]: MDN: The Script element
[^strict]: MDN: Strict mode
[^let]: MDN: let
[^types]: MDN: JavaScript data types and data structures
[^eq]: MDN: Equality comparisons and sameness
[^sort]: MDN: Array.prototype.sort()
[^array]: MDN: Array
[^proto]: MDN: Inheritance and the prototype chain
[^timeout]: MDN: AbortSignal.timeout()
[^fetch]: MDN: Using the Fetch API
[^modules]: MDN: JavaScript modules
[^esm]: Node.js: ECMAScript modules
[^cjs]: Node.js: CommonJS modules
[^bubble]: MDN: Event bubbling
[^cookie]: MDN: Using HTTP cookies
[^temporal]: MDN: Temporal
[^finished]: TC39: Finished Proposals
[^bcd-temporal]: MDN browser-compat-data: Temporal
[^node-loop]: Node.js: The Node.js Event Loop
[^node-worker]: Node.js: Worker threads
[^node-test]: Node.js: Test runner
[^node-ts]: Node.js: Modules: TypeScript
[^gc]: MDN: Memory management
[^listener]: MDN: addEventListener()
[^xss]: MDN: Cross-site scripting (XSS)
[^sethtml]: MDN: Element.setHTML()
[^bcd-element]: MDN browser-compat-data: Element
[^using]: MDN: using
[^micro]: MDN: Using microtasks in JavaScript
[^closure]: MDN: Closures
[^all]: MDN: Promise.all()
[^this]: MDN: this
[^node26]: Node.js: 26.0.0 release notes
[^loop]: MDN: JavaScript execution model
[^spread]: MDN: Spread syntax
[^clone]: MDN: structuredClone()
[^worker]: MDN: Using Web Workers
