---
type: Entity
title: Vitest와 Testing Library
description: 화면을 사용자처럼 테스트하는 도구 묶음. getByRole과 user-event, findBy와 act 경고, MSW, vi.mock hoisting, jsdom과 Browser Mode, E2E 나누기까지.
tags: [test, vitest, testing-library, react, frontend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: vitest-testing-library.lesson.json
sources:
  - id: queries
    resource: https://testing-library.com/docs/queries/about
    title: "Testing Library: About Queries"
  - id: principle
    resource: https://testing-library.com/docs/guiding-principles
    title: "Testing Library: Guiding Principles"
  - id: async
    resource: https://testing-library.com/docs/dom-testing-library/api-async
    title: "Testing Library: Async Methods"
  - id: userevent
    resource: https://testing-library.com/docs/user-event/intro
    title: "Testing Library: user-event"
  - id: ueopt
    resource: https://testing-library.com/docs/user-event/options
    title: "Testing Library: user-event options"
  - id: rtlapi
    resource: https://testing-library.com/docs/react-testing-library/api
    title: "React Testing Library: API"
  - id: rtlsetup
    resource: https://testing-library.com/docs/react-testing-library/setup
    title: "React Testing Library: Setup"
  - id: act
    resource: https://react.dev/reference/react/act
    title: "React: act"
  - id: why
    resource: https://vitest.dev/guide/browser/why
    title: "Vitest: Why Browser Mode"
  - id: browser
    resource: https://vitest.dev/guide/browser/
    title: "Vitest: Browser Mode"
  - id: css
    resource: https://vitest.dev/config/css
    title: "Vitest: css"
  - id: env
    resource: https://vitest.dev/config/environment
    title: "Vitest: environment"
  - id: globals
    resource: https://vitest.dev/config/globals
    title: "Vitest: globals"
  - id: pool
    resource: https://vitest.dev/config/pool
    title: "Vitest: pool"
  - id: timeout
    resource: https://vitest.dev/config/testtimeout
    title: "Vitest: testTimeout"
  - id: hooktimeout
    resource: https://vitest.dev/config/hooktimeout
    title: "Vitest: hookTimeout"
  - id: clear
    resource: https://vitest.dev/config/clearmocks
    title: "Vitest: clearMocks"
  - id: vi
    resource: https://vitest.dev/api/vi
    title: "Vitest: vi API"
  - id: faketimers
    resource: https://vitest.dev/config/faketimers
    title: "Vitest: fakeTimers"
  - id: snapshot
    resource: https://vitest.dev/guide/snapshot
    title: "Vitest: Snapshot"
  - id: coverage
    resource: https://vitest.dev/config/coverage
    title: "Vitest: coverage"
  - id: perf
    resource: https://vitest.dev/guide/improving-performance
    title: "Vitest: Improving Performance"
  - id: parallel
    resource: https://vitest.dev/guide/parallelism
    title: "Vitest: Parallelism"
  - id: flaky
    resource: https://vitest.dev/config/repeats
    title: "Vitest: repeats"
  - id: projects
    resource: https://vitest.dev/guide/projects
    title: "Vitest: Test Projects"
  - id: jestmig
    resource: https://vitest.dev/guide/migration/jest
    title: "Vitest: Migrating from Jest"
  - id: mig5
    resource: https://vitest.dev/guide/migration/
    title: "Vitest: Migrating to Vitest 5.0"
  - id: v4
    resource: https://vitest.dev/blog/vitest-4
    title: "Vitest 4.0 발표"
  - id: v5
    resource: https://vitest.dev/blog/vitest-5
    title: "Vitest 5.0 발표"
  - id: v51
    resource: https://vitest.dev/blog/vitest-5-1
    title: "Vitest 5.1 발표"
  - id: mswreq
    resource: https://vitest.dev/guide/mocking/requests
    title: "Vitest: Mocking Requests"
  - id: mswlisten
    resource: https://mswjs.io/api/setup-server/listen
    title: "MSW: server.listen()"
  - id: mswassert
    resource: https://mswjs.io/guides/best-practices/avoid-request-assertions
    title: "MSW: Avoid request assertions"
  - id: msw3
    resource: https://mswjs.io/docs/migrations/2.x-to-3.x
    title: "MSW: 2.x → 3.x"
  - id: jsdom
    resource: https://github.com/jsdom/jsdom#unimplemented-parts-of-the-web-platform
    title: "jsdom: Unimplemented parts of the web platform"
  - id: tq
    resource: https://tanstack.com/query/latest/docs/framework/react/guides/testing
    title: "TanStack Query: Testing"
  - id: jestaxe
    resource: https://github.com/nickcolley/jest-axe
    title: "jest-axe"
  - id: storybook
    resource: https://storybook.js.org/docs/writing-tests/integrations/vitest-addon
    title: "Storybook: Vitest addon"
  - id: jestdom8
    resource: https://github.com/testing-library/jest-dom/releases/tag/v8.0.0
    title: "jest-dom 8.0.0 릴리스 노트"
---

# 한 줄 정의

Vitest는 Vite 설정을 그대로 쓰는 test runner이고, Testing Library는 컴포넌트를 DOM에 그린 뒤 사용자가 찾고 누르는 방식으로 검사하게 해 주는 도구다.

# 핵심 용어

- **query**: 화면에서 요소를 찾는 함수. `getBy`는 없으면 오류, `queryBy`는 `null`, `findBy`는 기다린다.
- **accessible name**: 버튼의 글자, `<label>`, `aria-label`에서 계산되는 이름. `getByRole`의 `name`이 이것이다.
- **user-event**: 클릭이나 입력 하나에 브라우저가 내는 event 전부를 순서대로 만드는 라이브러리.
- **act**: 밀린 React 업데이트를 DOM에 반영시키는 테스트용 함수.
- **MSW**: network 경계에서 요청을 가로채 응답을 만들어 주는 라이브러리.
- **hoisting(`vi.mock`)**: 어디에 적든 파일 맨 위로 옮겨져 모든 import보다 먼저 실행되는 동작.
- **jsdom**: Node.js 안에서 DOM을 흉내 내는 라이브러리. layout은 계산하지 않는다.
- **flaky test**: 코드가 그대로인데 어떤 때는 통과하고 어떤 때는 실패하는 테스트.

# 외워둘 숫자

- 테스트 하나의 제한 시간 `testTimeout`: 5초, Browser Mode는 15초[^timeout]
- `beforeEach` 같은 hook의 제한 시간 `hookTimeout`: 10초[^hooktimeout]
- `findBy`, `waitFor` 기본값: 50ms마다 다시 확인, 1000ms에 실패[^async]
- `environment` 기본값: `node`. DOM이 없다[^env]
- `pool` 기본값: `forks`. 테스트 파일마다 따로 격리된 child process[^pool]
- Vitest 5의 요구 사항: Vite 6.4 이상, Node.js 22.12 이상[^mig5]

# 전체 정리

## 시작하기: 설치와 첫 테스트

이 레슨은 Vitest 5.1.2, React Testing Library 16.3.3, user-event 14.6.15, jest-dom 8.0.0, MSW 3.0.13, jsdom 31.3.0으로 확인했다.

```bash
npm install -D vitest jsdom msw \
  @testing-library/react @testing-library/dom \
  @testing-library/user-event @testing-library/jest-dom
```

```js
// vitest.config.js
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/setup.js"],
  },
});
```

```js
// src/setup.js
import "@testing-library/jest-dom/vitest";
```

```bash
npx vitest        # watch mode. 고친 파일과 관련된 테스트만 다시 돈다
npx vitest run    # 한 번 돌고 끝난다. CI에서 쓴다
npx vitest run src/cart.test.jsx -t "담기"   # 파일과 이름으로 거른다
```

테스트 파일은 `*.test.*`나 `*.spec.*`이면 저절로 찾는다. 테스트 하나는 **준비(Arrange), 실행(Act), 확인(Assert)** 순서로 적고, 이름은 "무엇을 하면 무엇이 된다"로 짓는다.

## Vitest 설정

Vitest는 `vite.config`의 `plugins`와 `alias`를 함께 쓴다. 그래서 [Vite](vite.md) 앱에서는 변환 설정을 두 벌 관리하지 않는다.

| 설정 | 기본값 | 하는 일 |
|---|---|---|
| `environment` | `node` | 화면 테스트는 `jsdom`이나 `happy-dom`으로 바꾼다[^env] |
| `globals` | `false` | `test`, `expect`를 import 없이 쓴다[^globals] |
| `setupFiles` | 없음 | 테스트 파일마다 먼저 실행할 코드 |
| `css` | 처리 안 함 | `.css` 내용을 빈 문자열로 바꾼다[^css] |
| `pool` | `forks` | 파일을 돌릴 worker 종류[^pool] |
| `projects` | 없음 | 설정이 다른 테스트 묶음을 한 번에 돌린다[^projects] |

**`globals: false`이면 자동 cleanup이 되지 않는다.** React Testing Library는 전역 `afterEach`가 있을 때만 정리를 등록하기 때문이다.[^globals] 끄고 돌려 보면 앞 테스트의 버튼이 남아 두 번째 테스트에서 버튼이 2개 나온다. act 경고를 켜는 코드도 전역 `beforeAll`을 보고 등록되어 함께 꺼진다. `globals: true`로 두는 것이 가장 간단하다. 끈 채로 쓰려면 setup 파일에서 `afterEach(cleanup)`을 직접 부른다.

`happy-dom`은 jsdom의 대안이고 구현한 범위가 서로 다르다. 파일 하나만 바꾸려면 맨 위에 `// @vitest-environment happy-dom`을 적는다.

서버 코드와 화면 코드가 섞여 있으면 `projects`로 나눈다. 순수 함수 테스트까지 jsdom을 띄울 필요는 없다.

## Query와 matcher

query 이름은 **앞부분(없을 때의 동작) + 뒷부분(찾는 단서)**이다. 우선순위는 3단계에서 봤다.

| 앞부분 | 0개 | 1개 | 2개 이상 | 기다리나 |
|---|---|---|---|---|
| `getBy` | 오류 | 요소 | 오류 | 아니다 |
| `queryBy` | `null` | 요소 | 오류 | 아니다 |
| `findBy` | 오류 | 요소 | 오류 | 기다린다 |
| `getAllBy` | 오류 | 배열 | 배열 | 아니다 |
| `queryAllBy` | `[]` | 배열 | 배열 | 아니다 |
| `findAllBy` | 오류 | 배열 | 배열 | 기다린다 |

같은 "삭제" 버튼이 row마다 있으면 `getByRole`은 `Found multiple elements`로 실패한다. **within**으로 범위를 좁힌다.

```jsx
// <table>의 row는 cell의 글자가 accessible name이 된다
const row = screen.getByRole("row", { name: /마우스/ });
await user.click(within(row).getByRole("button", { name: "삭제" }));
```

matcher는 **jest-dom**의 것을 쓴다. 실패했을 때 무엇이 다른지 읽기 쉽게 보여준다.

| 확인할 것 | matcher |
|---|---|
| 있다, 없다 | `toBeInTheDocument()`, `not.toBeInTheDocument()` |
| 글자 | `toHaveTextContent("1개")` |
| 입력값, 체크 | `toHaveValue("3")`, `toBeChecked()` |
| 누를 수 있나 | `toBeEnabled()`, `toBeDisabled()` |
| 보이나 | `toBeVisible()`(jsdom에서는 `.css`를 모른다) |
| 접근성 이름 | `toHaveAccessibleName("닫기")` |

`listitem`은 글자가 이름이 되지 않아서 `getAllByRole("listitem")`으로 모두 찾은 뒤 고른다. query에 문자열을 주면 전체가 같아야 하고, 정규식을 주면 일부만 맞아도 된다. `eslint-plugin-testing-library`를 켜면 `await` 빠뜨림과 `container.querySelector`를 잡아 준다.

## Mock과 Spy, vi.mock hoisting

| 도구 | 하는 일 | 쓰는 곳 |
|---|---|---|
| `vi.fn()` | 호출을 기록하는 가짜 함수 | `onChange` 같은 callback prop |
| `vi.spyOn(obj, "f")` | 있는 메서드를 감싼다. 원래 동작은 유지 | `console.error`, `Date.now` |
| `vi.mock("./x.js")` | 모듈 전체를 바꾼다 | 결제 SDK처럼 테스트에서 못 도는 모듈 |
| `vi.stubEnv`, `vi.stubGlobal` | 환경 변수, 전역 값을 바꾼다 | `import.meta.env`, `ResizeObserver` |

**`vi.mock`은 hoisting된다.** 어디에 적든 파일 맨 위로 옮겨져 import보다 먼저 실행된다. 그래서 바깥 변수를 factory에서 바로 쓰면 아직 만들어지지 않은 변수를 읽는다.[^vi]

```js
const getCoupon = vi.fn(() => ({ rate: 0.5 }));
vi.mock("./api.js", () => ({ getCoupon }));
```

```text
Error: [vitest] There was an error when mocking a module. …
Caused by: ReferenceError: Cannot access 'getCoupon' before initialization
```

함께 끌어올릴 변수는 **`vi.hoisted`** 안에서 만든다.

```js
const mocks = vi.hoisted(() => ({ getCoupon: vi.fn(() => ({ rate: 0.5 })) }));
vi.mock("./api.js", () => ({ getCoupon: mocks.getCoupon }));
```

- Vitest 5부터 `vi.mock`을 `describe`나 `test` 안에 적으면 오류다. 테스트마다 다르게 하려면 hoisting되지 않는 `vi.doMock`과 `await import()`를 쓴다.[^mig5]
- `vi.mock`은 **같은 모듈 안의 호출은 바꾸지 못한다**. `api.js`의 `price()`가 같은 파일의 `getCoupon()`을 부르면 원래 함수가 불린다. 돌려 보면 할인되지 않은 1000이 나온다.
- Vitest 5는 테스트마다 호출 기록을 지운다(`clearMocks: true`).[^clear] `mockReturnValue`로 바꾼 **구현은 남아서** 다음 테스트로 샌다. 원래 구현으로 되돌리려면 `mockReset: true`를 켠다.

내부 컴포넌트까지 mock하기 시작하면 테스트가 확인하는 것이 줄어든다. mock은 network, 시간, 외부 SDK 같은 경계에만 둔다.

## Fake Timer와 날짜

3초 뒤 사라지는 알림, debounce, 만료 시각 계산을 실제 시간으로 기다리지 않게 한다. `vi.useFakeTimers()`는 `setTimeout`, `setInterval`, `Date` 등을 가짜로 바꾼다.[^faketimers]

```jsx
afterEach(() => vi.useRealTimers());

test("알림은 3초 뒤 사라진다", async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
  render(<AddButton />);
  await user.click(screen.getByRole("button", { name: "담기" }));
  expect(screen.getByRole("status")).toHaveTextContent("담았다");
  act(() => vi.advanceTimersByTime(3000));
  expect(screen.queryByRole("status")).not.toBeInTheDocument();
});
```

두 옵션이 모두 필요한 이유가 있다. user-event는 입력 사이에 `setTimeout`으로 쉰다. 시간이 멈춰 있으면 영영 기다린다. 그래서 `advanceTimers`를 준다.[^ueopt] 그런데 React Testing Library 16.3은 user-event 뒤에 `setTimeout(0)`을 한 번 더 기다리고, Jest의 fake timer일 때만 스스로 시간을 넘긴다. Vitest에서는 `advanceTimers`만으로는 **제한 시간까지 멈춘다**. `shouldAdvanceTime: true`를 함께 주면 통과한다.

날짜만 고정하려면 시간을 멈추지 않고 `vi.setSystemTime(new Date("2026-12-24T00:00:00Z"))`를 쓴다. timezone에 따라 날짜가 달라지는 화면은 CI의 `TZ`도 고정한다. 끝나면 반드시 `vi.useRealTimers()`로 돌려놓는다. 빼먹으면 다음 테스트가 멈춘다.

## Snapshot

**Snapshot**은 결과를 파일로 저장해 두고 다음 실행 때 달라졌는지 견준다. 처음 돌 때 만들어지고, 그 뒤로 다르면 실패한다.[^snapshot]

| 종류 | 저장 위치 | 알맞은 곳 |
|---|---|---|
| `toMatchInlineSnapshot()` | 테스트 코드 안 | 몇 줄짜리 결과. 읽기 쉽다 |
| `toMatchSnapshot()` | `__snapshots__/*.snap` | 오류 메시지, 직렬화 결과 |
| `toMatchFileSnapshot("x.html")` | 지정한 파일 | 생성된 HTML, SQL |
| `toMatchScreenshot()` | 이미지 | 화면 모양. Browser Mode에서만 |

```jsx
expect(screen.getByText("1,000원")).toMatchInlineSnapshot(`
  <p
    class="price"
  >
    1,000원
  </p>
`);
```

달라진 것이 맞으면 `vitest -u`로 갱신한다. Vitest는 CI에서는 snapshot을 쓰지 않는다. 다르거나, 빠졌거나, 더는 쓰이지 않는 snapshot이 있으면 실패한다.[^snapshot]

**화면 전체를 snapshot으로 찍지 않는다.** class 하나만 바뀌어도 수백 줄이 달라지고, 아무도 읽지 않은 채 `-u`를 누르게 된다. 그 순간 snapshot은 아무것도 지키지 못한다. 확인하고 싶은 것이 정해져 있으면 `expect`로 콕 집어 적는다. 시각이나 id처럼 매번 바뀌는 값은 고정하거나 빼고 저장한다.

## Custom Render: Context, Router, TanStack Query, Hook

실제 컴포넌트는 Provider 안에서 돈다. 테스트마다 감싸지 않도록 **Custom Render**를 하나 만든다.[^rtlsetup]

```jsx
// src/test-utils.jsx
export function renderApp(ui, { route = "/" } = {}) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return {
    user: userEvent.setup(),
    ...render(
      <QueryClientProvider client={client}>
        <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
      </QueryClientProvider>,
    ),
  };
}
```

- **Router**: `MemoryRouter`로 시작 주소를 정하고, 링크를 누른 뒤 **도착한 화면의 heading**을 확인한다. `useNavigate`가 불렸는지는 확인하지 않는다.
- **TanStack Query**: `QueryClient`를 **테스트마다 새로** 만든다. 함께 쓰면 캐시가 다음 테스트로 샌다. 기본값이 재시도 3번이라 오류 화면 테스트가 제한 시간을 넘긴다. `retry: false`로 끈다.[^tq] 켠 채로 돌려 보면 `findByRole("alert")`가 1초 안에 찾지 못한다. [TanStack Query와 Zustand](tanstack-query-zustand.md) 레슨에서 이어진다.
- **Context**: 기본값만 다르면 Provider에 값을 넣어 감싼다. Context 자체를 mock하지 않는다.
- **Hook**: 여러 곳에서 쓰는 hook만 `renderHook`으로 따로 테스트한다. 한 컴포넌트만 쓰는 hook은 그 컴포넌트로 확인한다.[^rtlapi]

```jsx
const { result } = renderHook(() => useCounter(3));
act(() => result.current.inc());
expect(result.current.n).toBe(4);
```

`act` 없이 부르면 값이 3 그대로이고 act 경고가 나온다. `const { n } = result.current`처럼 미리 꺼내 두면 옛 값이 남으니 늘 `result.current`로 읽는다.

## MSW handler 관리

```js
// src/mocks/server.js
import { setupServer } from "msw/node";
import { http, HttpResponse } from "msw/http";

export const server = setupServer(
  http.get("https://shop.test/api/products", ({ request }) => {
    const q = new URL(request.url).searchParams.get("q") ?? "";
    return HttpResponse.json(products.filter((p) => p.name.includes(q)));
  }),
);

// src/setup.js
beforeAll(() => server.listen({ onUnhandledFrame: "error" }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
```

| 상황 | 방법 |
|---|---|
| 평소의 정상 응답 | `setupServer`에 넘긴 handler |
| 이 테스트만 500 | `server.use(http.get(url, () => new HttpResponse(null, { status: 500 })))` |
| 네트워크가 끊김 | `HttpResponse.error()` |
| 로딩 화면 확인 | handler에서 `await delay("infinite")` |
| 모르는 요청 | `onUnhandledFrame: "error"`로 실패시킨다[^mswlisten] |

MSW 3에서 import 위치와 옵션 이름이 바뀌었다. `msw`에서 가져오던 `http`는 `msw/http`로, `onUnhandledRequest`는 `onUnhandledFrame`으로 옮긴다.[^msw3] 인터넷의 예시는 아직 2.x인 것이 많다.

조심할 것은 **mock이 실제 API와 어긋나는 일**이다. 서버가 필드 이름을 바꿔도 handler는 옛 모양으로 답하고 테스트는 통과한다. OpenAPI 문서에서 만든 타입을 handler에 붙이거나, 핵심 흐름을 E2E로 한 번 더 확인한다.

## 접근성 검사

`getByRole`을 쓰는 것만으로 role과 이름은 확인된다. 그보다 넓은 규칙은 **axe**로 검사한다. `jest-axe`는 Vitest에서도 돈다.[^jestaxe]

```jsx
import { axe, toHaveNoViolations } from "jest-axe";
expect.extend(toHaveNoViolations);

const { container } = render(
  <form><input type="text" /><button><img src="x.png" /></button></form>,
);
expect(await axe(container)).toHaveNoViolations();
```

이 form에서 찾아낸 문제는 세 가지다.

```text
button-name: Buttons must have discernible text
image-alt: Images must have alternative text
label: Form elements must have labels
```

| 확인할 것 | 방법 |
|---|---|
| 이름 없는 버튼, 라벨 없는 입력 | axe |
| Tab 순서, focus 이동 | `await user.tab()` 뒤 `toHaveFocus()` |
| 모달이 열리면 focus가 안으로 | `expect(dialog).toContainElement(document.activeElement)` |
| 색 대비 | 실제 브라우저가 필요하다. Browser Mode나 E2E에서 axe를 돌린다 |

axe가 통과했다고 접근성이 끝난 것은 아니다. 이름이 있는지는 알아도 그 이름이 **맞는 말인지**는 모른다. 중요한 화면은 키보드와 스크린 리더로 직접 써 본다.

## Browser Mode, Playwright, Storybook

jsdom이 layout을 계산하지 않는다는 것은 11단계에서 봤다.[^jsdom] 돌려 보면 `IntersectionObserver`, `ResizeObserver`, `scrollIntoView`도 없다. 가짜를 채워 넣는 코드가 늘어나면 **Browser Mode**로 옮길 때다. Vitest 4부터 stable이다.[^v4]

```js
import { playwright } from "@vitest/browser-playwright";

export default defineConfig({
  test: {
    projects: [
      { test: { name: "unit", environment: "jsdom", include: ["**/*.test.jsx"] } },
      { test: { name: "browser", include: ["**/*.browser.jsx"],
                browser: { enabled: true, provider: playwright(),
                           instances: [{ browser: "chromium" }] } } },
    ],
  },
});
```

`vitest init browser`가 필요한 패키지와 설정을 만들어 준다.[^browser] Browser Mode에서는 `page.getByRole()`로 찾고 `await expect.element(…)`로 확인한다. matcher가 맞을 때까지 다시 시도하므로 `findBy`가 필요 없다.

**Playwright**는 배포된 앱을 바깥에서 움직이는 E2E 도구다. 로그인, 결제처럼 여러 화면과 서버를 지나는 흐름에 쓴다. 느리고 데이터 준비가 필요하니 수를 적게 유지한다.

**Storybook**을 이미 쓰면 Vitest addon으로 story 하나하나를 테스트로 돌릴 수 있다.[^storybook]

## Coverage

**coverage**는 테스트가 지나간 코드의 비율이다. `@vitest/coverage-v8`을 설치하고 `vitest run --coverage`로 잰다. 기본 provider는 `v8`이다.[^coverage]

배송비 함수를 "5만 원 이상 무료"와 "기본 배송비" 두 가지로만 테스트한 결과다.

```text
File         | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
 shipping.js |      80 |       75 |     100 |     100 | 3
ERROR: Coverage for branches (75%) does not meet global threshold (90%)
```

**line은 100%인데 branch는 75%다.** `if (isIsland) return 6000;`은 한 줄이라 조건만 확인해도 지나간 것으로 센다. 섬 지역 배송비는 한 번도 확인하지 않았다. 그래서 하나만 본다면 branch를 본다.

- 기본으로는 테스트가 **import한 파일만** 센다. 테스트가 아예 없는 파일은 보이지도 않는다. `coverage.include: ["src/**/*.{js,jsx}"]`를 적는다.[^coverage]
- `coverage.thresholds`에 못 미치면 명령이 실패한다. 처음부터 90%를 걸지 말고 지금 값에서 시작해 내려가지 않게 한다.
- coverage는 "실행했다"이지 "확인했다"가 아니다. `expect`가 하나도 없어도 숫자는 오른다. 목표가 아니라 빠진 곳을 찾는 지도로 쓴다.

## CI, 실행 속도, flaky test

Vitest는 테스트 파일을 여러 worker에서 동시에 돌리고, 파일 안의 테스트는 순서대로 돌린다.[^parallel] 파일이 많아지면 **sharding**으로 여러 machine에 나눈다. 나누는 단위는 테스트가 아니라 파일이다.[^perf]

```bash
vitest run --reporter=blob --shard=1/3   # 1번 machine
vitest run --reporter=blob --shard=2/3   # 2번 machine
vitest run --reporter=blob --shard=3/3   # 3번 machine
vitest run --merge-reports               # .vitest/blob을 모아 합친다
```

나누는 방법은 [GitHub Actions](github-actions.md)의 matrix로 만든다. 느리면 마지막 줄의 `Duration`에서 environment, import, tests 중 어디가 큰지 먼저 본다.

| flaky test의 원인 | 고치는 방법 |
|---|---|
| 고정 시간 대기 | `findBy`, `waitFor`로 결과를 기다린다 |
| 앞 테스트가 남긴 state(전역 변수, `localStorage`, `QueryClient`) | 테스트마다 새로 만들거나 `beforeEach`에서 비운다 |
| `await` 빠뜨림 | lint 규칙. Vitest 5는 `await` 없는 `resolves`를 실패시킨다[^mig5] |
| 현재 시각, 난수, 정렬되지 않은 목록 | 시각을 고정하고 순서를 정한다 |
| 실제 network | MSW와 `onUnhandledFrame: "error"` |

의심되는 테스트는 `vitest run --repeats 9`로 10번 돌려 본다.[^flaky] `retry`는 통과할 때까지 다시 돌리는 설정이라 원인을 숨긴다. 급할 때만 잠깐 쓴다.

## Jest와 비교, 이전

| | Jest | Vitest |
|---|---|---|
| 변환 | Babel 등을 따로 설정 | Vite 설정을 함께 쓴다 |
| 전역 함수 | 기본으로 켜짐 | `globals: true`로 켠다 |
| ESM, TypeScript | 추가 설정이 필요하다 | 그대로 돈다 |
| API | `jest.fn`, `jest.mock` | `vi.fn`, `vi.mock` |
| 실제 브라우저 | 없음 | Browser Mode |

API가 거의 같아서 대부분 `jest`를 `vi`로 바꾸면 돈다. 다른 점만 확인한다.[^jestmig]

1. `vi.mock`의 factory는 **모듈 모양 그대로** 돌려줘야 한다. default export는 `{ default: … }`로 감싼다.
2. `jest.requireActual`은 `await vi.importActual`이 된다.
3. `mockReset`은 빈 함수가 아니라 **처음 준 구현**으로 되돌린다.
4. `__mocks__` 폴더의 파일은 `vi.mock()`을 불러야 쓰인다.
5. `done` callback은 없다. `async`/`await`으로 바꾼다.
6. `beforeEach(() => setup())`처럼 값을 돌려주면 그 값을 teardown 함수로 본다. 중괄호로 감싼다.

새 Vite 프로젝트면 Vitest를 고른다. Webpack 기반이고 Jest가 문제없이 돌고 있으면 옮길 이유가 약하다. React Native처럼 Jest preset이 표준인 곳도 그대로 둔다.

## 더 깊이

- **Test Context와 `test.extend`**: fixture를 만들어 테스트에 인자로 넘긴다. [공식 문서](https://vitest.dev/guide/test-context)
- **Trace View**: Browser Mode에서 실패한 테스트를 단계별로 다시 본다. [공식 문서](https://vitest.dev/guide/browser/trace-view)
- **Visual Regression Testing**: screenshot을 견줘 모양이 바뀐 것을 찾는다. [공식 문서](https://vitest.dev/guide/browser/visual-regression-testing)
- **Testing Types**: TypeScript 타입 자체를 테스트한다. [공식 문서](https://vitest.dev/guide/testing-types)
- **Benchmarking**: 함수의 속도를 잰다. [공식 문서](https://vitest.dev/guide/benchmarking)
- **WebSocket과 GraphQL mock**: MSW로 HTTP 말고 다른 것도 가로챈다. [공식 문서](https://mswjs.io/docs/)
- **Playwright Best Practices**: E2E를 덜 깨지게 쓰는 방법. [공식 문서](https://playwright.dev/docs/best-practices)

# 면접 질문

## 프런트엔드 테스트에서 무엇을 테스트하나요?

구현이 아니라 사용자가 보는 결과를 테스트한다. role과 이름으로 요소를 찾고, 사용자처럼 누르고, 화면에 나타난 변화를 확인한다. class 이름이나 state 값은 보지 않는다. 그래야 리팩터링해도 테스트가 깨지지 않고, 동작이 고장 났을 때만 깨진다.

단점도 있다. 실패했을 때 어느 함수가 원인인지 바로 보이지 않는다. 계산이 복잡한 로직은 순수 함수로 빼서 unit test를 따로 쓴다.

## getBy, queryBy, findBy는 어떻게 다른가요?

`getBy`는 바로 찾고 없으면 오류를 낸다. 이미 있어야 하는 요소에 쓴다. `queryBy`는 없으면 `null`을 돌려줘서 "없다"를 확인할 때 쓴다. `findBy`는 Promise를 돌려주고 기본 1초 동안 다시 찾는다.[^async] 데이터를 받은 뒤 나타나는 요소에 쓴다.

조심할 것은 `queryBy`로 없음을 확인하는 시점이다. 화면이 다 그려지기 전에 확인하면 늘 통과한다. 먼저 `findBy`로 끝난 것을 확인한 뒤 검사한다.

## act 경고는 왜 나오고 어떻게 고치나요?

테스트가 기다리지 않은 state 업데이트가 뒤늦게 일어났다는 뜻이다. 보통 컴포넌트가 데이터를 받아 다시 그려지기 전에 테스트가 끝난 경우다.

`act`로 감싸서 경고만 없애지 않는다. 그 업데이트로 화면에 나타날 것을 `findBy`로 기다린다. `render`와 user-event는 안에서 이미 `act`를 처리한다. 직접 쓸 때는 `renderHook`이 준 함수를 부르거나 fake timer를 넘길 때다.

## API 호출이 있는 컴포넌트는 어떻게 테스트하나요?

MSW로 network 경계에서 가로챈다. `fetch`를 직접 mock하면 URL이 틀려도 통과하고, HTTP 라이브러리를 바꾸면 테스트가 모두 깨진다. MSW는 앱의 요청 코드를 그대로 지나가므로 두 문제가 없다.

정상 응답은 공통 handler로 두고, 오류 화면은 테스트 안에서 덮어쓴다. handler가 없는 요청은 실패시키도록 설정한다. 남는 위험은 mock이 실제 API와 달라지는 것이다. 핵심 흐름은 E2E로 확인한다.

## Unit, Component, E2E 테스트의 비율을 어떻게 정하나요?

빠르고 원인을 찾기 쉬운 것을 많이, 느리고 넓은 것을 적게 둔다. 대부분은 jsdom에서 도는 component test다. CSS, layout, scroll이 걸린 것은 실제 브라우저에서 도는 Browser Mode로 옮긴다. 로그인과 주문처럼 깨지면 바로 손해인 흐름만 E2E로 둔다.

비율 숫자보다 "이 테스트가 실패하면 무엇이 고장 난 것인지 알 수 있는가"를 기준으로 삼는다.

## vi.mock을 쓸 때 조심할 점은요?

`vi.mock`은 파일 맨 위로 hoisting되어 import보다 먼저 실행된다.[^vi] 그래서 factory 안에서 바깥 변수를 쓰면 초기화 전 접근 오류가 난다. 필요한 변수는 `vi.hoisted`로 만든다.

같은 모듈 안에서 서로 부르는 함수는 바뀌지 않는다는 점도 있다. 무엇보다 내부 모듈을 많이 mock할수록 테스트가 실제와 멀어진다. 시간, network, 외부 SDK 같은 경계에만 쓴다.

# 최신 동향

- **Vitest 5.0(2026년 9월 3일)**: `clearMocks`가 기본으로 켜졌다. `await`을 빠뜨린 비동기 assertion은 경고가 아니라 실패가 됐다. `describe` 안의 `vi.mock`은 오류다.[^v5][^mig5] 인자마다 다른 답을 주는 `vi.when`이 들어왔다.
- **Vitest 5.1(2026년 11월 2일)**: 마지막 실행 뒤 고친 파일과 관련된 테스트만 돌리는 `--since-last-run`과 실패한 것만 다시 돌리는 `--last-failed`가 들어왔다. 앞의 것은 아직 experimental이다.[^v51]
- **MSW 3.0(2026년 9월)**: import가 `msw/http`, `msw/graphql`처럼 나뉘었고 `onUnhandledRequest`가 `onUnhandledFrame`이 됐다. Node.js 22 이상이 필요하다.[^msw3]
- **jest-dom 8.0(2026년 11월 19일)**: Vitest 5를 지원하고 그 아래 버전 지원을 뺐다.[^jestdom8] Vitest 4에 머물면 jest-dom 7을 쓴다.
- **Browser Mode가 stable이 됐다(2025년 10월, Vitest 4.0)**: component test를 실제 브라우저에서 돌리는 것을 공식 문서가 권한다.[^v4]

# 이어지는 레슨

## 먼저

- [React](react.md): render, state, Effect. 이 레슨이 테스트하는 대상
- [JavaScript](javascript.md): Promise와 `await`. `findBy`와 act 경고의 뿌리

## 다음

- [TanStack Query와 Zustand](tanstack-query-zustand.md): server state가 있는 화면과 `QueryClient` 테스트
- [Vite](vite.md): Vitest가 함께 쓰는 변환 설정
- [GitHub Actions](github-actions.md): 테스트를 matrix로 나눠 돌리기
- [JUnit과 Mockito](junit-mockito.md): 서버 쪽에서 같은 고민을 푸는 방법

[^queries]: Testing Library: About Queries
[^principle]: Testing Library: Guiding Principles
[^async]: Testing Library: Async Methods
[^userevent]: Testing Library: user-event
[^ueopt]: Testing Library: user-event options
[^rtlapi]: React Testing Library: API
[^rtlsetup]: React Testing Library: Setup
[^act]: React: act
[^why]: Vitest: Why Browser Mode
[^browser]: Vitest: Browser Mode
[^css]: Vitest: css
[^env]: Vitest: environment
[^globals]: Vitest: globals
[^pool]: Vitest: pool
[^timeout]: Vitest: testTimeout
[^hooktimeout]: Vitest: hookTimeout
[^clear]: Vitest: clearMocks
[^vi]: Vitest: vi API
[^faketimers]: Vitest: fakeTimers
[^snapshot]: Vitest: Snapshot
[^coverage]: Vitest: coverage
[^perf]: Vitest: Improving Performance
[^parallel]: Vitest: Parallelism
[^flaky]: Vitest: repeats
[^projects]: Vitest: Test Projects
[^jestmig]: Vitest: Migrating from Jest
[^mig5]: Vitest: Migrating to Vitest 5.0
[^v4]: Vitest 4.0 발표
[^v5]: Vitest 5.0 발표
[^v51]: Vitest 5.1 발표
[^mswreq]: Vitest: Mocking Requests
[^mswlisten]: MSW: server.listen()
[^mswassert]: MSW: Avoid request assertions
[^msw3]: MSW: 2.x → 3.x
[^jsdom]: jsdom: Unimplemented parts of the web platform
[^tq]: TanStack Query: Testing
[^jestaxe]: jest-axe
[^storybook]: Storybook: Vitest addon
[^jestdom8]: jest-dom 8.0.0 릴리스 노트
