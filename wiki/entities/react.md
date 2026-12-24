---
type: Entity
title: React
description: State가 바뀌면 Component를 다시 부르는 React의 원리와 key, Effect, Memoization, 그리고 Hooks, Form, Router, 성능, 보안, 19.x의 변화까지.
tags: [react, frontend, javascript, ui]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: react.lesson.json
sources:
  - id: npm
    resource: https://registry.npmjs.org/react/latest
    title: "npm: react 최신 버전"
  - id: r193
    resource: https://react.dev/blog/2026/09/09/react-19-3
    title: "React 19.3"
  - id: strict
    resource: https://react.dev/reference/react/StrictMode
    title: "React: StrictMode"
  - id: compiler
    resource: https://react.dev/blog/2025/10/07/react-compiler-1
    title: "React Compiler v1.0"
  - id: rr-cl
    resource: https://github.com/remix-run/react-router/blob/main/CHANGELOG.md
    title: "React Router: CHANGELOG"
  - id: cra
    resource: https://react.dev/blog/2025/02/14/sunsetting-create-react-app
    title: "React: Sunsetting Create React App"
  - id: preserve
    resource: https://react.dev/learn/preserving-and-resetting-state
    title: "React: Preserving and Resetting State"
  - id: rules
    resource: https://react.dev/reference/rules/rules-of-hooks
    title: "React: Rules of Hooks"
  - id: hooks
    resource: https://react.dev/reference/react/hooks
    title: "React: Built-in React Hooks"
  - id: uas
    resource: https://react.dev/reference/react/useActionState
    title: "React: useActionState"
  - id: form
    resource: https://react.dev/reference/react-dom/components/form
    title: "React DOM: form"
  - id: optimistic
    resource: https://react.dev/reference/react/useOptimistic
    title: "React: useOptimistic"
  - id: context
    resource: https://react.dev/reference/react/useContext
    title: "React: useContext"
  - id: fwd
    resource: https://react.dev/reference/react/forwardRef
    title: "React: forwardRef"
  - id: suspense
    resource: https://react.dev/reference/react/Suspense
    title: "React: Suspense"
  - id: boundary
    resource: https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary
    title: "React: Catching rendering errors with an Error Boundary"
  - id: rr-modes
    resource: https://reactrouter.com/start/modes
    title: "React Router: Picking a Mode"
  - id: rr-mw
    resource: https://reactrouter.com/how-to/middleware
    title: "React Router: Middleware"
  - id: rr-load
    resource: https://reactrouter.com/start/data/data-loading
    title: "React Router: Data Loading"
  - id: ax-int
    resource: https://axios-http.com/docs/interceptors
    title: "Axios: Interceptors"
  - id: ax-cancel
    resource: https://axios-http.com/docs/cancellation
    title: "Axios: Cancellation"
  - id: rc-install
    resource: https://react.dev/learn/react-compiler/installation
    title: "React Compiler: Installation"
  - id: rc-debug
    resource: https://react.dev/learn/react-compiler/debugging
    title: "React Compiler: Debugging and Troubleshooting"
  - id: memo
    resource: https://react.dev/reference/react/memo
    title: "React: memo"
  - id: virtual
    resource: https://tanstack.com/virtual/latest/docs/introduction
    title: "TanStack Virtual: Introduction"
  - id: apg
    resource: https://www.w3.org/WAI/ARIA/apg/
    title: "W3C: ARIA Authoring Practices Guide"
  - id: rtl
    resource: https://testing-library.com/docs/queries/about
    title: "Testing Library: About Queries"
  - id: rsc
    resource: https://react.dev/reference/rsc/server-components
    title: "React: Server Components"
  - id: html
    resource: https://react.dev/reference/react-dom/components/common#dangerously-setting-the-inner-html
    title: "React DOM: dangerouslySetInnerHTML"
  - id: useserver
    resource: https://react.dev/reference/rsc/use-server
    title: "React: use server"
  - id: cve
    resource: https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components
    title: "React: Critical Security Vulnerability in React Server Components"
  - id: r19
    resource: https://react.dev/blog/2024/12/05/react-19
    title: "React v19"
  - id: r192
    resource: https://react.dev/blog/2025/10/01/react-19-2
    title: "React 19.2"
  - id: activity
    resource: https://react.dev/reference/react/Activity
    title: "React: Activity"
  - id: r19up
    resource: https://react.dev/blog/2024/04/25/react-19-upgrade-guide
    title: "React 19 Upgrade Guide"
  - id: snapshot
    resource: https://react.dev/learn/state-as-a-snapshot
    title: "React: State as a Snapshot"
  - id: lists
    resource: https://react.dev/learn/rendering-lists
    title: "React: Rendering Lists"
  - id: noeffect
    resource: https://react.dev/learn/you-might-not-need-an-effect
    title: "React: You Might Not Need an Effect"
  - id: foundation
    resource: https://react.dev/blog/2026/02/24/the-react-foundation
    title: "React: The React Foundation"
  - id: queue
    resource: https://react.dev/learn/queueing-a-series-of-state-updates
    title: "React: Queueing a Series of State Updates"
  - id: usestate
    resource: https://react.dev/reference/react/useState
    title: "React: useState"
  - id: effect
    resource: https://react.dev/learn/synchronizing-with-effects
    title: "React: Synchronizing with Effects"
---

# 한 줄 정의

화면을 State의 함수로 선언하면, State가 바뀔 때 Component를 다시 부르고 달라진 DOM만 고쳐 주는 UI 라이브러리다.

# 핵심 용어

- **Component**: Props를 받아 화면 조각을 돌려주는 함수.
- **Props / State**: 부모가 넘겨준 읽기 전용 값 / Component가 기억하는 값.
- **Render / Commit**: Component 함수를 부르는 단계 / 달라진 곳을 DOM에 반영하는 단계.
- **Reconciliation**: 이전 결과와 새 결과를 비교해 무엇을 바꿀지 정하는 과정. `key`로 항목을 짝짓는다.
- **Hook**: `use`로 시작하는 함수. State나 Effect 같은 React 기능에 연결한다.
- **Effect**: Render 뒤에 React 바깥(서버, 타이머, DOM)과 맞추는 코드.
- **Stale Closure**: 함수가 옛 Render의 값을 계속 보는 버그.
- **Memoization**: 입력이 그대로면 지난 결과를 다시 쓰는 것. React Compiler가 자동으로 넣는다.

# 외워둘 숫자

- 최신: React 19.3.1. 19.3은 2026-09-09에 나왔다[^npm][^r193]
- Strict Mode: 개발 환경에서 Component를 2번 부르고, Effect는 실행 → Cleanup → 실행을 한 번 더 한다[^strict]
- React Compiler 1.0: 2025-10-07[^compiler]
- React Router 8: 2026-06-17. Node.js 22.22 이상, React 19.2.7 이상[^rr-cl]
- Axios의 `timeout` 기본값: 0, 제한 없음

# 전체 정리

## 시작하기: Component, JSX, Props

브라우저에서만 도는 앱(SPA)은 Vite로, 서버 렌더링까지 필요하면 Next.js나 React Router의 Framework Mode로 시작한다. Create React App은 2025년 2월에 deprecated됐다. 새 앱에는 쓰지 않는다.[^cra]

```bash
npm create vite@latest shop -- --template react-ts
cd shop && npm install && npm run dev
```

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

function ProductCard({ product, onAdd, children }) {
  return (
    <article>
      <h2>{product.name}</h2>
      {product.stock > 0 ? <button onClick={() => onAdd(product.id)}>담기</button> : <p>품절</p>}
      {children}
    </article>
  );
}
createRoot(document.getElementById("root")).render(<StrictMode><App /></StrictMode>);
```

**JSX**는 JavaScript 안에 HTML처럼 적는 문법이고, 빌드할 때 함수 호출로 바뀐다.

| HTML | JSX |
|---|---|
| `class`, `for` | `className`, `htmlFor` |
| `<br>` | `<br />` (모든 태그를 닫는다) |
| `onclick="add()"` | `onClick={add}` (함수를 넘긴다) |
| 여러 태그 나란히 | `<>...</>`(Fragment)로 감싼다 |

- Component 이름은 **대문자**로 시작한다. 소문자면 HTML 태그로 본다.
- `onClick={add()}`는 Render하면서 바로 불러 버린다.
- `{items.length && <List />}`는 비었을 때 화면에 `0`을 찍는다. `items.length > 0 &&`로 적는다.
- Props는 읽기만 한다. 바꾸려면 부모가 바꾸는 함수를 Props로 넘긴다. 데이터가 위에서 아래로만 흐르는 이 성질이 **One-way Data Flow**다.

## State 설계: Lifting State Up, Derived Value, Reducer

State는 적을수록 좋다. 순서대로 묻는다.

1. 다른 값으로 계산되나? 그러면 State가 아니다. 8단계에서 다뤘다.
2. 함께 바뀌는 값인가? 객체 하나로 묶는다.
3. 동시에 참일 수 없는 값인가? `isLoading`, `isError` 대신 `status` 하나로 둔다.
4. 같은 것을 두 번 두었나? 고른 상품 전체 대신 `selectedId`만 둔다.

형제끼리 나눠 써야 하면 가장 가까운 공통 부모로 올린다(**Lifting State Up**).

바꾸는 방법이 여러 가지면 `useReducer`로 모은다. 순수 함수라 테스트하기 쉽다.

```jsx
function cartReducer(items, action) {
  switch (action.type) {
    case "added":   return [...items, { ...action.product, qty: 1 }];
    case "removed": return items.filter((item) => item.id !== action.id);
    default: throw new Error(`모르는 action: ${action.type}`);
  }
}
const [items, dispatch] = useReducer(cartReducer, []);
dispatch({ type: "removed", id: 7 });
```

| | `useState` | `useReducer` |
|---|---|---|
| 좋은 때 | 값이 단순하다 | 바꾸는 규칙이 여럿이다 |
| 바꾸는 규칙 | 핸들러마다 흩어진다 | 한 함수에 모인다 |

State는 **트리의 자리**에 붙어 있다. 같은 자리에 같은 Component가 있으면 이어지고, 사라지면 지워진다.[^preserve] 다른 회원을 골랐는데 입력칸이 그대로면 `<EditForm key={member.id} />`로 자리를 새로 만든다. Effect로 비우는 것보다 낫다.

## Hooks 전체

Hook은 **Component나 다른 Hook의 맨 위에서만** 부른다. `if`나 반복문, 이른 `return` 뒤에서 부르면 안 된다. React가 부르는 순서로 State를 구분하기 때문이다.[^rules] 예외는 `use`다.

| Hook | 하는 일 | 쓰는 때 |
|---|---|---|
| `useState` | 값을 기억하고 바뀌면 Re-render | 가장 자주 |
| `useReducer` | 바꾸는 규칙을 한곳에 | 규칙이 여럿일 때 |
| `useContext` | 위에서 내려 준 값 읽기 | 테마, 로그인 사용자 |
| `useRef` | Re-render 없이 기억, DOM 붙잡기 | 타이머 ID, focus |
| `useEffect` | 바깥과 맞추기 | 구독, 연결 |
| `useLayoutEffect` | 화면을 그리기 직전에 실행 | 크기를 재서 위치를 정할 때 |
| `useEffectEvent` | Effect 안에서 최신 값을 읽는 함수 | 연결을 다시 하지 않고 최신 테마 읽기 |
| `useMemo` / `useCallback` | 계산 결과 / 함수를 기억 | Compiler로 모자랄 때 |
| `useTransition` | 급하지 않은 변경으로 표시 | 탭 전환, 무거운 화면 |
| `useDeferredValue` | 늦게 따라오는 값 | 검색 결과 목록 |
| `useActionState` | Action의 결과와 진행 상태 | 폼 저장 |
| `useOptimistic` | 답이 오기 전 미리 보여 주기 | 좋아요 |
| `useFormStatus` | 부모 폼의 진행 상태 | 저장 버튼 |
| `useId` | 서버와 브라우저에서 같은 고유 ID | `label` 연결 |
| `useSyncExternalStore` | 바깥 Store 구독 | 상태 관리 라이브러리 |
| `useImperativeHandle` | 부모에게 내줄 함수를 정한다 | 드물게 |
| `use` | Promise나 Context 읽기. `if` 안에서도 된다 | Suspense와 함께 |

전체 목록은 공식 문서에 있다.[^hooks]

되풀이되는 로직은 **Custom Hook**으로 뺀다.

```jsx
function useOnlineStatus() {
  return useSyncExternalStore(
    (notify) => {
      window.addEventListener("online", notify);
      window.addEventListener("offline", notify);
      return () => {
        window.removeEventListener("online", notify);
        window.removeEventListener("offline", notify);
      };
    },
    () => navigator.onLine,
  );
}
```

Custom Hook이 나누는 것은 **로직이지 State가 아니다**. 두 Component에서 부르면 State도 두 개다.

## Event와 Form: Controlled, Uncontrolled, Actions

입력값을 누가 갖고 있느냐로 둘로 나뉜다.

| | Controlled | Uncontrolled |
|---|---|---|
| 값의 주인 | State | DOM |
| 적는 법 | `value` + `onChange` | `defaultValue` + `name` |
| 좋은 때 | 입력하는 동안 검사하거나 다른 곳에 보여 줄 때 | 저장할 때만 값이 필요할 때 |
| 글자마다 Re-render | 한다 | 안 한다 |

`value`만 주고 `onChange`를 빼면 글자가 안 쳐진다. `value`가 `undefined`였다가 문자열로 바뀌면 경고가 난다. 빈 문자열로 시작한다.

React 19부터는 `<form action={함수}>`를 쓸 수 있다. 저장 중 표시, 오류, 입력칸 비우기를 React가 맡는다. 이렇게 넘긴 비동기 함수를 **Action**이라고 한다.[^uas]

```jsx
async function addMemo(previous, formData) {
  const text = formData.get("memo");
  if (!text) return { error: "메모를 입력한다" };
  await saveMemo(text);
  return { saved: text };
}
function MemoForm() {
  const [state, formAction, isPending] = useActionState(addMemo, {});
  return (
    <form action={formAction}>
      <label>메모 <input name="memo" /></label>
      <button disabled={isPending}>{isPending ? "저장 중" : "저장"}</button>
      {state.error && <p role="alert">{state.error}</p>}
    </form>
  );
}
```

- Action이 성공으로 끝나면 Uncontrolled 입력칸이 **저절로 비워진다**.[^form] 위 코드에서는 오류를 `return`해도 비워진다. 남기려면 돌려준 값을 `defaultValue`로 다시 넣는다.
- `useOptimistic`은 답이 오기 전에 결과를 먼저 보여 주고, 실패하면 원래 값으로 돌아온다.[^optimistic] 좋아요 10에서 11로 먼저 바뀌었다가 실패하면 10이 된다.
- 핸들러에서 직접 처리할 때는 `event.preventDefault()`를 부른다. 안 하면 페이지가 새로고침된다.
- 저장 버튼을 막아도 요청은 두 번 갈 수 있다. 서버에서도 막는다: [중복 저장 막기](../concepts/duplicate-save.md).

## Context와 Ref

**Context**는 중간 Component를 거치지 않고 아래로 값을 내려 준다. Props를 몇 단계씩 전달만 하는 **Prop Drilling**을 없앤다.

```jsx
const ThemeContext = createContext("light");

function App() {
  const [theme, setTheme] = useState("light");
  return <ThemeContext value={theme}><Page /></ThemeContext>;
}
function Button() {
  const theme = useContext(ThemeContext);   // 가장 가까운 위쪽 값
  return <button className={theme}>저장</button>;
}
```

값이 바뀌면 읽는 Component가 **모두** Re-render된다. 중간에 `memo`가 있어도 지나쳐서 전달된다.[^context] 그래서 자주 바뀌는 값과 드문 값은 Context를 나눈다. Context는 전달 방법이지 저장소가 아니다. 넓게 자주 바뀌면 [TanStack Query와 Zustand](tanstack-query-zustand.md)를 본다.

**Ref**는 바뀌어도 Re-render되지 않는 상자다.

| | State | Ref |
|---|---|---|
| 바뀌면 Re-render | 한다 | 안 한다 |
| 바꾸는 법 | `setX(새 값)` | `ref.current = 새 값` |
| Render 중에 읽기 | 된다 | 하지 않는다 |
| 쓰는 곳 | 화면에 보이는 값 | 타이머 ID, DOM, 외부 라이브러리 객체 |

```jsx
function SearchBox() {
  const inputRef = useRef(null);
  return (<>
    <input ref={inputRef} />
    <button onClick={() => inputRef.current.focus()}>검색창으로</button>
  </>);
}
```

React 19부터 함수 Component는 `ref`를 그냥 Props로 받는다. `forwardRef`는 더 필요 없다.[^fwd] 차트 같은 외부 라이브러리는 Ref로 DOM을 넘겨주고 Effect의 Cleanup에서 해제한다: [ECharts](echarts.md).

모달이나 툴팁은 `createPortal`로 `body` 아래에 그린다. 부모의 `overflow: hidden`에 잘리지 않는다.

## Suspense, lazy, Error Boundary

**Suspense**는 자식이 아직 준비되지 않았을 때 대신 보여 줄 화면을 정한다. **Error Boundary**는 자식이 Render하다 실패했을 때 대신 보여 줄 화면을 정한다. 둘을 겹쳐 쓴다.

```jsx
const ReportPage = lazy(() => import("./ReportPage"));

<ErrorBoundary fallback={<p>문제가 생겼다</p>}>
  <Suspense fallback={<p>불러오는 중</p>}>
    <ReportPage />
  </Suspense>
</ErrorBoundary>
```

`lazy`는 그 화면에 들어갈 때 코드를 내려받는다(**Code Splitting**). 차트나 편집기처럼 무거운 화면에 쓴다. `lazy` 선언은 Component **밖**에 둔다. 안에 두면 Render마다 State가 지워진다.

| Suspense가 켜지는 것 | 켜지지 않는 것 |
|---|---|
| `lazy`로 불러온 Component | `useEffect` 안의 `fetch` |
| `use(promise)` | 핸들러 안의 `fetch` |
| Suspense를 지원하는 Router나 Query 도구 | |

오른쪽은 React가 기다리는 줄 모른다.[^suspense] `use`에 넘기는 Promise는 Render 중에 만들지 않는다. 매번 새로 만들어져 끝나지 않는다. 부모나 캐시에서 만들어 넘긴다.

Error Boundary는 아직 **class로만** 만들 수 있어서 대개 `react-error-boundary` 패키지를 쓴다. 다음은 잡지 못한다.[^boundary]

- Event Handler의 오류 → 그 안에서 `try`로 잡는다.
- `setTimeout` 같은 비동기 콜백의 오류. `startTransition`에 넘긴 함수의 오류는 예외로 잡는다.
- Error Boundary 자신의 오류.

앱 전체에 하나, 그리고 따로 죽어도 되는 구역마다 하나를 둔다. 없으면 Component 하나의 오류로 **화면 전체가 하얘진다**.

## React Router: Nested Route, Protected Route, loader

주소와 화면을 잇는 라이브러리다. 쓰는 방식이 셋이고 뒤로 갈수록 해 주는 일이 많다.[^rr-modes]

| Mode | 시작점 | 더해지는 것 |
|---|---|---|
| Declarative | `<BrowserRouter>` | 주소 맞추기, `<Link>` |
| Data | `createBrowserRouter` | `loader`, `action`, 오류 화면 |
| Framework | Vite 플러그인 | 서버 렌더링, 타입이 붙은 경로 |

```jsx
import { createBrowserRouter, Outlet, redirect, useLoaderData } from "react-router";
import { RouterProvider } from "react-router/dom";

async function requireUser({ request }) {
  if (!getUser()) {
    const { pathname } = new URL(request.url);
    throw redirect("/login?next=" + encodeURIComponent(pathname));
  }
}
const router = createBrowserRouter([
  { path: "/login", element: <LoginPage /> },
  {
    path: "/",
    element: <><Menu /><Outlet /></>,           // Nested Route: Layout은 남는다
    middleware: [requireUser],                  // Protected Route: 자식 전체에 걸린다
    children: [
      { index: true, element: <HomePage /> },
      { path: "orders/:id", loader: loadOrder,
        element: <OrderPage />, errorElement: <NotFound /> },
    ],
  },
]);
// <RouterProvider router={router} />
```

**Middleware**는 `loader`보다 먼저 돌고, 부모에 걸면 자식 경로에도 적용된다.[^rr-mw] 같은 구조로 돌려 보면 로그인하지 않은 채 `/orders/7`에 가면 `/login?next=%2Forders%2F7`로 간다. 로그인했으면 메뉴 안에 주문이 뜨고, 없는 주문이면 메뉴는 남고 그 자리만 오류 화면이 된다.

- **loader**는 화면을 그리기 **전에** 데이터를 가져온다. Component가 뜬 뒤 `useEffect`로 가져오는 것보다 한 박자 빠르다.[^rr-load]
- 검색어와 페이지 번호는 `useSearchParams`로 주소에 둔다.
- `next`로 돌아갈 때 **우리 사이트의 경로인지 확인**한다. 그대로 쓰면 Open Redirect가 된다.
- 화면에서 막는 것은 안내일 뿐이다. 권한은 API가 확인한다: [RBAC](../concepts/rbac.md).
- 서버는 모르는 경로에 `index.html`을 돌려줘야 한다. 안 그러면 새로고침에서 404가 난다: [Nginx](nginx.md).

8부터 `react-router-dom` 패키지가 없어졌다. `react-router`와 `react-router/dom`에서 가져온다.[^rr-cl]

## 서버 통신: Axios Interceptor와 Cancellation

`fetch`로도 되지만, 공통 처리를 한곳에 모으려고 Axios를 쓴다.

| | `fetch` | Axios |
|---|---|---|
| 404, 500 | 성공으로 친다. `ok`를 확인한다 | reject된다 |
| JSON | `res.json()`을 부른다 | `res.data`에 들어 있다 |
| 공통 처리 | 직접 감싼다 | Interceptor |
| Timeout | `AbortSignal.timeout` | `timeout` (기본은 제한 없음) |

**Interceptor**는 모든 요청과 응답이 지나가는 함수다.[^ax-int] 토큰 붙이기와 401 뒤 재발급이 대표적이다.

```js
const api = axios.create({ baseURL: "/api", timeout: 5000 });
api.interceptors.request.use((config) => {
  config.headers.Authorization = `Bearer ${token}`;
  return config;
});

let refreshing = null;
api.interceptors.response.use((res) => res, async (error) => {
  const config = error.config;
  if (error.response?.status !== 401 || config.retried) throw error;
  config.retried = true;
  refreshing ??= axios.post("/refresh").finally(() => { refreshing = null; });
  token = (await refreshing).data.token;
  return api(config);
});
```

요청 셋이 함께 401을 받아도 재발급은 **한 번만** 나간다. 돌려 보면 `/refresh` 호출 횟수가 1이다. `refreshing`을 나눠 쓰지 않으면 세 번 나가고, 재발급 토큰이 일회용이면 로그아웃된다. `config.retried`가 없으면 끝없이 되풀이된다. 재발급은 `api`가 아니라 **Interceptor가 없는** `axios`로 보낸다.

**Cancellation**은 `signal`로 한다: `api.get(url, { signal })`.[^ax-cancel] 취소하면 `axios.isCancel(error)`가 `true`고 `code`는 `ERR_CANCELED`다. 오류 알림에서 이 경우는 뺀다.

캐시, 재시도, 다시 받기까지 필요하면 직접 만들지 않는다. [TanStack Query와 Zustand](tanstack-query-zustand.md)에서 다룬다.

## 성능: Profiler, Memoization, List Virtualization

고치기 전에 잰다. React DevTools의 **Profiler**로 기록하고, 오래 걸린 Component와 "왜 Render됐는지"를 본다. 숫자는 배포용 빌드에서 본다. 개발용은 훨씬 느리다.

효과가 큰 순서대로 한다.

| 순서 | 할 일 | 푸는 문제 |
|---|---|---|
| 1 | State를 쓰는 곳 가까이로 내린다 | 넓은 Re-render |
| 2 | React Compiler를 켠다 | 참조가 바뀌어 생기는 Re-render |
| 3 | `useDeferredValue`, `startTransition` | 무거운 화면이 입력을 막는다 |
| 4 | **List Virtualization** | 수천 개 Row의 DOM |
| 5 | `lazy`로 Code Splitting | 첫 화면의 JavaScript 크기 |

React Compiler는 Vite에서 이렇게 켠다.[^rc-install]

```js
import { defineConfig } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";

export default defineConfig({
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
});
```

문제가 의심되는 Component는 맨 위에 `"use no memo"`를 적어 빼고 견줘 본다.[^rc-debug]

직접 쓰는 `memo`는 Props를 얕게 비교한다.[^memo] Props에 새 객체나 새 함수가 하나라도 있으면 소용이 없다.

**List Virtualization**은 보이는 Row만 DOM에 만든다. TanStack Virtual이 스크롤 위치로 어느 Row를 그릴지 계산해 준다.[^virtual] 대신 브라우저의 찾기(Ctrl+F)로 안 보이는 Row를 못 찾는다. 수백 개라면 Pagination이 먼저다.

## Accessibility와 Test

**Accessibility**(접근성)는 키보드와 스크린 리더로도 쓸 수 있게 하는 것이다. 맞는 HTML 태그를 쓰면 대부분 해결된다.

| 하지 않는다 | 한다 |
|---|---|
| `<div onClick>` | `<button>`. 키보드와 focus가 따라온다 |
| `placeholder`만 | `<label>`로 이름을 붙인다 |
| 색으로만 오류 표시 | 글과 `role="alert"` |
| 직접 만든 모달 | `<dialog>`, 또는 검증된 라이브러리 |
| 그림에 설명 없음 | `alt`. 장식이면 `alt=""` |

탭, 콤보박스처럼 태그가 없는 것은 W3C의 패턴 문서를 따른다.[^apg]

Accessibility가 좋은 화면은 테스트하기도 쉽다. **Testing Library**는 사용자가 찾는 방법으로 요소를 찾게 한다. `getByRole`과 `getByLabelText`가 먼저고 `getByTestId`는 마지막이다.[^rtl]

```jsx
test("재고보다 많으면 알려 준다", async () => {
  render(<Quantity max={5} />);
  const input = screen.getByLabelText("수량");
  await userEvent.clear(input);
  await userEvent.type(input, "9");
  expect(screen.getByRole("alert")).toHaveTextContent("최대 5개");
});
// ✓ 재고보다 많으면 알려 준다
```

- State 값이나 내부 함수를 확인하지 않는다. **화면에 보이는 결과**를 확인한다. 안을 고쳐도 테스트가 깨지지 않는다.
- 비동기로 나타나는 것은 `findBy...`로 기다린다. `setTimeout`으로 기다리지 않는다.
- 서버는 함수를 mock하지 말고 네트워크 계층에서 mock한다(MSW).

자세한 설정은 [Vitest와 Testing Library](vitest-testing-library.md)에 있다.

## Server Components와 SSR

화면을 어디에서 만드느냐로 이름이 갈린다.

| | 어디서 Render하나 | 브라우저로 가는 JavaScript |
|---|---|---|
| CSR (SPA) | 브라우저 | 전부 |
| SSR | 요청마다 서버, 그다음 브라우저에서 한 번 더 | 전부 |
| SSG | 빌드할 때 | 전부 |
| **Server Components(RSC)** | 서버나 빌드에서만 | 그 Component의 코드는 안 간다 |

SSR은 서버가 만든 HTML을 먼저 보여 주고, 브라우저가 Event Handler를 붙인다. 이 붙이는 과정이 **Hydration**이다. 서버와 브라우저의 결과가 다르면 Hydration Mismatch 오류가 난다. `Date.now()`, `window`, 사용자 시간대가 흔한 원인이다.

RSC는 서버에서만 돌아서 DB를 바로 읽을 수 있고 `useState`나 `onClick`은 못 쓴다.[^rsc]

```jsx
// OrdersPage.jsx — Server Component (기본값)
export default async function OrdersPage() {
  const orders = await db.orders.findMany();
  return <OrderTable orders={orders} />;
}

// OrderTable.jsx
"use client";                       // 여기부터 브라우저에서도 돈다
export function OrderTable({ orders }) { /* useState, onClick */ }
```

- 넘기는 Props는 직렬화할 수 있어야 한다. 일반 함수는 못 넘긴다.
- Client Component에 넘긴 값은 **브라우저에서 다 보인다**. 주문 객체를 통째로 넘기지 않는다.
- RSC는 Next.js처럼 지원하는 Framework가 있어야 쓴다.

로그인 뒤에 쓰는 관리 화면이면 CSR로 충분하다. 검색에 걸려야 하거나 첫 화면 속도가 매출에 닿으면 SSR과 RSC를 검토한다.

## 보안

React는 `{값}`을 자동으로 Escape한다. `{"<img src=x onerror=alert(1)>"}`를 그려도 태그가 되지 않고 텍스트로 보인다. 그래서 XSS는 이 보호를 **빠져나가는 자리**에서 생긴다.

| 자리 | 위험 | 막는 법 |
|---|---|---|
| `dangerouslySetInnerHTML` | HTML로 해석된다[^html] | DOMPurify로 거른다. 꼭 필요한지 먼저 본다 |
| `ref.current.innerHTML` | 같다 | 쓰지 않는다 |
| `href={사용자 입력}` | `javascript:` 주소 | React 19가 막지만 `https:`인지 직접 확인한다 |
| 마크다운 라이브러리 | HTML 허용 옵션 | 옵션을 끄거나 거른다 |

```jsx
import DOMPurify from "dompurify";
<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(post.html) }} />
```

- **비밀을 넣지 않는다.** 빌드에 들어간 환경 변수(`VITE_...`)는 누구나 읽는다.
- 로그인 토큰은 `localStorage`보다 `HttpOnly` 쿠키가 안전하다. 쿠키를 쓰면 CSRF 방어를 함께 둔다.
- 버튼을 숨기는 것은 권한 검사가 아니다. 서버가 막아야 한다.
- Server Function은 공개된 API와 같다. 인자를 믿지 말고, 함수 안에서 로그인과 권한을 확인한다.[^useserver]
- 버전을 올린다. 2025년 12월 RSC에서 로그인 없이 서버 코드를 실행할 수 있는 취약점(CVE-2025-55182, CVSS 10.0)이 나왔다. 서버를 쓰지 않는 앱은 영향이 없었다.[^cve]

패키지를 고르고 올리는 방법은 [의존성 보안](../concepts/dependency-security.md)에 있다.

## React 19.x의 변화

| 버전 | 들어온 것 | 바뀌는 코드 |
|---|---|---|
| 19.0 (2024-12)[^r19] | Actions, `useActionState`, `useOptimistic`, `use`, `ref`를 Props로, `<title>`을 어디서나 | 저장 중 State를 직접 만들지 않는다 |
| 19.2 (2025-10)[^r192] | `<Activity>`, `useEffectEvent`, `cacheSignal` | 숨긴 탭의 State를 지킨다 |
| 19.3 (2026-09)[^r193] | `<ViewTransition>`, Fragment Refs, `browser()`, Trusted Types | 화면 전환 효과를 라이브러리 없이 |

`<Activity>`는 숨기면서 State를 지키는 방법이다. 조건부 Render는 사라질 때 State를 지우지만, Activity는 `display: none`으로 감추고 Effect만 해제한다.[^activity]

```jsx
<Activity mode={tab === "memo" ? "visible" : "hidden"}>
  <MemoEditor />   {/* 탭을 옮겼다 와도 쓰던 글이 남는다 */}
</Activity>
```

18에서 올릴 때는 순서가 있다.[^r19up]

1. 18.3으로 올려 없어질 기능의 경고를 모두 고친다.
2. 새 JSX Transform을 켠다. 19에 필요하다.
3. `ReactDOM.render` → `createRoot`, 문자열 Ref, 함수 Component의 `defaultProps`를 정리한다.
4. 쓰는 라이브러리의 Peer Dependency가 19를 허용하는지 본다. 대개 여기서 막힌다.

19.3부터는 Transition끼리 서로 기다리지 않는다. 느린 화면 전환 하나가 상관없는 다른 전환을 붙잡던 문제가 줄었다.[^r193]

## 더 깊이

- **Rules of React**: 순수해야 하는 것과 부르면 안 되는 자리의 전체 목록. [공식 문서](https://react.dev/reference/rules)
- **Effect 깊이 보기**: Effect의 생명주기와 Dependency 줄이기. [공식 문서](https://react.dev/learn/lifecycle-of-reactive-effects)
- **`eslint-plugin-react-hooks`**: Compiler 기준의 린트 규칙 전체. [공식 문서](https://react.dev/reference/eslint-plugin-react-hooks)
- **Performance Tracks**: Chrome DevTools에서 React의 일을 시간순으로 본다. [공식 문서](https://react.dev/reference/dev-tools/react-performance-tracks)
- **정적 렌더링 API**: `prerender`와 `resume`. Framework를 만들 때 본다. [공식 문서](https://react.dev/reference/react-dom/static)
- **React Native**: 같은 방식으로 모바일 앱을 만든다. [공식 문서](https://reactnative.dev/)

# 면접 질문

## State가 바뀌면 화면이 바뀌기까지 무슨 일이 일어나나요?

`setState`가 다음 Render를 예약한다. React가 Component 함수를 다시 부르고(Render), 새 결과를 이전 결과와 비교하고(Reconciliation), 달라진 곳만 DOM에 반영한다(Commit). 그 뒤 Effect가 돈다.

함수가 다시 불렸다고 DOM이 모두 바뀌는 것은 아니다. 그래서 Re-render 자체보다 **무거운 Re-render**가 문제다.

## setCount(count + 1)을 세 번 불렀는데 왜 1만 늘어나나요?

State는 그 Render의 Snapshot이라 핸들러 안에서 `count`가 바뀌지 않는다. 셋 다 "0 + 1로 바꿔라"가 된다.[^snapshot]

이전 값에 이어 계산하려면 `setCount((c) => c + 1)`로 Updater Function을 넘긴다. 같은 이유로 `setInterval` 안에서 옛 값을 계속 보는 Stale Closure도 이것으로 풀린다.

## key는 왜 필요하고, index를 쓰면 왜 안 되나요?

이전 목록과 새 목록에서 어느 항목이 같은 것인지 짝짓는 데 쓴다. index를 쓰면 앞의 항목을 지웠을 때 뒤 항목들의 `key`가 하나씩 당겨진다. React는 State를 `key`에 붙여 두므로 입력값과 체크가 **다른 항목에 붙는다**.[^lists]

데이터의 `id`를 쓴다. 거꾸로 `key`를 일부러 바꾸면 State를 초기화할 수 있다.[^preserve]

## useEffect는 언제 쓰고, 언제 쓰지 말아야 하나요?

React 바깥과 맞출 때 쓴다. WebSocket 연결, 외부 라이브러리, 타이머가 그렇다. 반드시 Cleanup을 짝으로 둔다.

다른 State로 계산되는 값과, 버튼을 눌러 생긴 일에는 쓰지 않는다. 앞의 것은 Render 중에 계산하고 뒤의 것은 핸들러에 둔다.[^noeffect] 서버 데이터는 Query 도구나 Router의 `loader`에 맡긴다.

## 개발 중에 useEffect가 두 번 실행되는 이유는요? 어떻게 막나요?

Strict Mode가 개발 환경에서만 실행 → Cleanup → 실행을 한 번 더 해서 빠진 Cleanup을 찾아 준다.[^strict] 배포한 앱에서는 한 번이다.

막는 것이 아니라 두 번 돌아도 괜찮게 만든다. 연결은 해제하고, 요청은 `AbortController`로 취소한다. Strict Mode를 끄면 문제가 배포 뒤로 미뤄질 뿐이다.

## useMemo와 useCallback은 언제 쓰나요? React Compiler가 있으면 필요 없나요?

무거운 계산을 건너뛰거나, `memo`를 붙인 자식에게 같은 참조를 넘길 때 쓴다. 모든 곳에 붙이면 코드만 어려워진다.

React Compiler를 켜면 대부분 자동으로 들어간다. Effect의 Dependency로 쓰는 값처럼 정밀하게 조절해야 할 때는 여전히 직접 쓴다.[^compiler] 어느 쪽이든 먼저 Profiler로 재고 시작한다.

# 최신 동향

- **React Compiler 1.0 (2025-10-07)**: 자동 Memoization이 정식판이 됐다. 린트 규칙은 `eslint-plugin-react-hooks`로 합쳐졌다.[^compiler]
- **RSC 보안 사고 (2025-12-03)**: 로그인 없이 원격 코드 실행이 되는 CVE-2025-55182가 공개됐고 19.0.1, 19.1.2, 19.2.1에서 고쳤다. 그 뒤로도 서비스 거부 취약점이 이어 나왔다.[^cve] RSC를 쓰면 패치를 바로 따라간다.
- **React Foundation (2026-02-24)**: React의 소유권이 Meta에서 Linux Foundation 아래의 독립 재단으로 옮겨졌다.[^foundation]
- **React 19.3 (2026-09-09)**: `<ViewTransition>`이 정식 기능이 됐고, Trusted Types를 지원한다.[^r193]
- **React Router 8 (2026-06-17)**: `react-router-dom` 패키지가 없어졌고 Middleware가 기본으로 켜졌다. 앞으로 해마다 큰 버전이 나온다.[^rr-cl]

# 이어지는 레슨

## 먼저

- [JavaScript](javascript.md): 클로저와 참조 비교. Stale Closure와 Immutability의 뿌리

## 다음

- [TanStack Query와 Zustand](tanstack-query-zustand.md): 서버 데이터와 전역 State를 나눠 맡기는 방법
- [TypeScript](typescript.md): Props와 State에 타입 붙이기
- [Vitest와 Testing Library](vitest-testing-library.md): 화면을 사용자처럼 테스트하는 방법
- [MUI](mui.md): 만들어진 Component를 가져다 쓰는 방법
- [Vite](vite.md): 개발 서버와 빌드
- [ECharts](echarts.md): 데이터를 chart로 그리는 라이브러리
- [Univer](univer.md): 브라우저 안의 스프레드시트

[^npm]: npm: react 최신 버전
[^r193]: React 19.3
[^strict]: React: StrictMode
[^compiler]: React Compiler v1.0
[^rr-cl]: React Router: CHANGELOG
[^cra]: React: Sunsetting Create React App
[^preserve]: React: Preserving and Resetting State
[^rules]: React: Rules of Hooks
[^hooks]: React: Built-in React Hooks
[^uas]: React: useActionState
[^form]: React DOM: form
[^optimistic]: React: useOptimistic
[^context]: React: useContext
[^fwd]: React: forwardRef
[^suspense]: React: Suspense
[^boundary]: React: Catching rendering errors with an Error Boundary
[^rr-modes]: React Router: Picking a Mode
[^rr-mw]: React Router: Middleware
[^rr-load]: React Router: Data Loading
[^ax-int]: Axios: Interceptors
[^ax-cancel]: Axios: Cancellation
[^rc-install]: React Compiler: Installation
[^rc-debug]: React Compiler: Debugging and Troubleshooting
[^memo]: React: memo
[^virtual]: TanStack Virtual: Introduction
[^apg]: W3C: ARIA Authoring Practices Guide
[^rtl]: Testing Library: About Queries
[^rsc]: React: Server Components
[^html]: React DOM: dangerouslySetInnerHTML
[^useserver]: React: use server
[^cve]: React: Critical Security Vulnerability in React Server Components
[^r19]: React v19
[^r192]: React 19.2
[^activity]: React: Activity
[^r19up]: React 19 Upgrade Guide
[^snapshot]: React: State as a Snapshot
[^lists]: React: Rendering Lists
[^noeffect]: React: You Might Not Need an Effect
[^foundation]: React: The React Foundation
[^queue]: React: Queueing a Series of State Updates
[^usestate]: React: useState
[^effect]: React: Synchronizing with Effects
