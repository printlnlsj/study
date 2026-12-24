---
type: Entity
title: TanStack Query와 Zustand
description: server state는 TanStack Query로 캐시하고 client state는 Zustand에 두는 방법. queryKey, staleTime과 gcTime, invalidateQueries, Optimistic Update, selector, SSR, v5 변화까지.
tags: [react, tanstack-query, zustand, state-management, frontend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: tanstack-query-zustand.lesson.json
sources:
  - id: overview
    resource: https://tanstack.com/query/latest/docs/framework/react/overview
    title: "TanStack Query: Overview"
  - id: install
    resource: https://tanstack.com/query/latest/docs/framework/react/installation
    title: "TanStack Query: Installation"
  - id: defaults
    resource: https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults
    title: "TanStack Query: Important Defaults"
  - id: queries
    resource: https://tanstack.com/query/latest/docs/framework/react/guides/queries
    title: "TanStack Query: Queries"
  - id: keys
    resource: https://tanstack.com/query/latest/docs/framework/react/guides/query-keys
    title: "TanStack Query: Query Keys"
  - id: cancel
    resource: https://tanstack.com/query/latest/docs/framework/react/guides/query-cancellation
    title: "TanStack Query: Query Cancellation"
  - id: disable
    resource: https://tanstack.com/query/latest/docs/framework/react/guides/disabling-queries
    title: "TanStack Query: Disabling/Pausing Queries"
  - id: retry
    resource: https://tanstack.com/query/latest/docs/framework/react/guides/query-retries
    title: "TanStack Query: Query Retries"
  - id: network
    resource: https://tanstack.com/query/latest/docs/framework/react/guides/network-mode
    title: "TanStack Query: Network Mode"
  - id: render
    resource: https://tanstack.com/query/latest/docs/framework/react/guides/render-optimizations
    title: "TanStack Query: Render Optimizations"
  - id: infinite
    resource: https://tanstack.com/query/latest/docs/framework/react/guides/infinite-queries
    title: "TanStack Query: Infinite Queries"
  - id: placeholder
    resource: https://tanstack.com/query/latest/docs/framework/react/guides/placeholder-query-data
    title: "TanStack Query: Placeholder Query Data"
  - id: mutation
    resource: https://tanstack.com/query/latest/docs/framework/react/guides/mutations
    title: "TanStack Query: Mutations"
  - id: invalid
    resource: https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation
    title: "TanStack Query: Query Invalidation"
  - id: optimistic
    resource: https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates
    title: "TanStack Query: Optimistic Updates"
  - id: prefetch
    resource: https://tanstack.com/query/latest/docs/framework/react/guides/prefetching
    title: "TanStack Query: Prefetching & Router Integration"
  - id: ssr
    resource: https://tanstack.com/query/latest/docs/framework/react/guides/ssr
    title: "TanStack Query: Server Rendering & Hydration"
  - id: suspense
    resource: https://tanstack.com/query/latest/docs/framework/react/guides/suspense
    title: "TanStack Query: Suspense"
  - id: testing
    resource: https://tanstack.com/query/latest/docs/framework/react/guides/testing
    title: "TanStack Query: Testing"
  - id: devtools
    resource: https://tanstack.com/query/latest/docs/framework/react/devtools
    title: "TanStack Query: Devtools"
  - id: compare
    resource: https://tanstack.com/query/latest/docs/framework/react/comparison
    title: "TanStack Query: Comparison"
  - id: v5
    resource: https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5
    title: "TanStack Query: Migrating to v5"
  - id: client
    resource: https://tanstack.com/query/latest/docs/framework/react/guides/does-this-replace-client-state
    title: "TanStack Query: Does this replace client state?"
  - id: qcl
    resource: https://github.com/TanStack/query/blob/main/packages/query-core/CHANGELOG.md
    title: "TanStack Query: query-core CHANGELOG"
  - id: qnpm
    resource: https://registry.npmjs.org/@tanstack/react-query/latest
    title: "npm: @tanstack/react-query 최신 버전"
  - id: zreadme
    resource: https://github.com/pmndrs/zustand/blob/main/README.md
    title: "Zustand: README"
  - id: zshallow
    resource: https://zustand.docs.pmnd.rs/learn/guides/prevent-rerenders-with-use-shallow
    title: "Zustand: Prevent re-renders with useShallow"
  - id: zv5
    resource: https://zustand.docs.pmnd.rs/reference/migrations/migrating-to-v5
    title: "Zustand: How to migrate to v5"
  - id: zslice
    resource: https://zustand.docs.pmnd.rs/learn/guides/slices-pattern
    title: "Zustand: Slices pattern"
  - id: zpersist
    resource: https://zustand.docs.pmnd.rs/reference/integrations/persisting-store-data
    title: "Zustand: Persisting store data"
  - id: znext
    resource: https://zustand.docs.pmnd.rs/learn/guides/nextjs
    title: "Zustand: Setup with Next.js"
  - id: ztest
    resource: https://zustand.docs.pmnd.rs/learn/guides/testing
    title: "Zustand: Testing"
  - id: zcompare
    resource: https://zustand.docs.pmnd.rs/learn/getting-started/comparison
    title: "Zustand: Comparison"
  - id: zrel
    resource: https://github.com/pmndrs/zustand/releases
    title: "Zustand: GitHub releases"
  - id: ctx
    resource: https://react.dev/reference/react/useContext
    title: "React: useContext"
  - id: redux
    resource: https://redux.js.org/faq/general
    title: "Redux FAQ: When should I use Redux?"
  - id: nuqs
    resource: https://nuqs.dev/docs/basic-usage
    title: "nuqs: Basic usage"
---

# 한 줄 정의

TanStack Query는 원본이 서버에 있는 server state를 캐시하고 다시 받는 라이브러리고, Zustand는 브라우저가 주인인 client state를 담는 작은 전역 store다.

# 핵심 용어

- **server state**: 원본이 서버에 있고 화면은 사본만 가진 값. 남이 바꿀 수 있어서 낡는다.
- **client state**: 이 브라우저가 주인인 값. 사이드바 열림, 선택한 항목의 id.
- **queryKey**: 캐시를 찾는 이름. 배열이고, queryFn이 쓰는 변수를 모두 넣는다.
- **staleTime**: 받은 데이터를 fresh로 보는 시간. 지나면 stale이 되어 다음 계기에 다시 받는다.
- **gcTime**: 쓰는 컴포넌트가 없어진 캐시를 메모리에서 지우기까지의 시간.
- **stale-while-revalidate**: 낡은 캐시를 먼저 보여주고 뒤에서 새로 받아 바꾸는 방식.
- **invalidation**: 캐시를 stale로 표시해 다시 받게 하는 것. `invalidateQueries`로 한다.
- **Optimistic Update**: 서버 응답 전에 화면을 먼저 바꾸고, 실패하면 rollback하는 방식.
- **selector**: store에서 필요한 값만 고르는 함수. 고른 값이 바뀔 때만 re-render된다.

# 외워둘 숫자

- `staleTime` 기본값: 0. 받자마자 stale이다[^defaults]
- `gcTime` 기본값: 5분. 서버에서는 `Infinity`[^defaults][^ssr]
- query의 `retry` 기본값: 3번(처음까지 모두 4번 시도), mutation은 0번[^retry][^mutation]
- `retryDelay` 기본값: 1초에서 시작해 두 배씩, 최대 30초[^retry]
- 필요한 React 버전: TanStack Query v5와 Zustand v5 모두 18 이상[^v5][^zv5]
- 확인한 버전: `@tanstack/react-query` 5.108.9, `zustand` 5.1.1 (2026년 12월)[^qnpm][^zrel]

# 전체 정리

## 시작하기: QueryClient와 useQuery

캐시를 들고 있는 `QueryClient`를 앱에 하나 만들고 맨 위에서 `QueryClientProvider`로 감싼다.[^install]

```bash
npm i @tanstack/react-query zustand
npm i -D @tanstack/react-query-devtools @tanstack/eslint-plugin-query
```

```jsx
const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000 },
  },
});

createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={queryClient}>
    <App />
  </QueryClientProvider>,
);

function ProductList() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });
  if (isPending) return <p>불러오는 중</p>;
  if (isError) return <p>{error.message}</p>;
  return <ul>{data.map((p) => <li key={p.id}>{p.name}</li>)}</ul>;
}
```

조심할 것은 두 가지다.

- `new QueryClient()`를 컴포넌트 안에서 부르지 않는다. re-render마다 캐시가 새로 만들어진다. 파일의 맨 위나 `useState(() => new QueryClient())`에 둔다.
- **`fetch`는 404와 500에서 reject하지 않는다.** queryFn이 직접 `throw`해야 query가 `error`가 된다. Axios는 알아서 throw한다.

```js
async function fetchProducts() {
  const res = await fetch("/api/products");
  if (!res.ok) throw Object.assign(new Error(`HTTP ${res.status}`), { status: res.status });
  return res.json();
}
```

## queryKey와 queryOptions

queryKey는 배열이고, 직렬화한 값으로 비교한다. 객체 안의 키 순서는 상관없고 배열의 순서는 상관있다.[^keys] 큰 범위에서 작은 범위로 적으면 나중에 앞부분만으로 한꺼번에 invalidate할 수 있다.

| queryKey | 가리키는 것 |
|---|---|
| `["products"]` | 상품과 관련된 모든 캐시의 앞부분 |
| `["products", "list", { page: 1, sort: "new" }]` | 목록 한 페이지 |
| `["products", "detail", 7]` | 상품 하나 |

queryKey와 queryFn을 여러 파일에 흩어 놓으면 오타 하나로 다른 캐시가 된다. `queryOptions`로 묶어 한곳에 두고 `useQuery`, prefetch, invalidation에서 함께 쓴다. TypeScript에서는 `getQueryData`의 타입까지 이어진다.

```js
export const productQueries = {
  all: () => ["products"],
  list: (params) => queryOptions({
    queryKey: [...productQueries.all(), "list", params],
    queryFn: ({ signal }) => fetchProducts(params, { signal }),
  }),
  detail: (id) => queryOptions({
    queryKey: [...productQueries.all(), "detail", id],
    queryFn: () => fetchProduct(id),
  }),
};

useQuery(productQueries.list({ page: 1 }));
queryClient.invalidateQueries({ queryKey: productQueries.all() });
```

queryFn이 받는 `signal`을 `fetch`에 넘기면, 검색어가 바뀌거나 화면을 떠날 때 요청이 실제로 취소된다. 넘기지 않으면 요청은 끝까지 가고 결과가 캐시에 남는다.[^cancel] 회원마다 다른 데이터라면 로그아웃할 때 `queryClient.clear()`로 캐시를 비운다. 그러지 않으면 다음 사람이 앞사람의 데이터를 본다.

## query 상태와 re-render: status, fetchStatus, select

상태가 두 개다. **`status`**는 데이터가 있는지, **`fetchStatus`**는 queryFn이 돌고 있는지를 말한다.[^queries]

| 상황 | `status` | `fetchStatus` | 화면 |
|---|---|---|---|
| 처음 받는 중 | `pending` | `fetching` | skeleton |
| 받았다 | `success` | `idle` | 데이터 |
| 뒤에서 다시 받는 중 | `success` | `fetching` | 데이터 + 작은 표시 |
| `enabled: false`이고 캐시가 없다 | `pending` | `idle` | 안내 문구 |
| 오프라인이라 멈췄다 | `pending` | `paused` | 오프라인 안내 |

그래서 `isPending`만 보고 spinner를 띄우면, 꺼 둔 query에서 spinner가 영원히 돈다. 처음 받는 중인지는 `isLoading`(`isPending && isFetching`)으로 본다.[^disable]

re-render는 세 가지로 줄인다.[^render]

- **tracked properties**: 결과 객체에서 실제로 읽은 속성이 바뀔 때만 re-render한다. `const { data, ...rest } = useQuery()`처럼 rest로 펼치면 전부 읽은 것이 되어 이 최적화가 꺼진다.
- **structural sharing**: 다시 받은 데이터가 같으면 이전 참조를 그대로 준다. 일부만 바뀌면 바뀐 부분만 새 객체다.
- **select**: 필요한 모양으로 바꿔서 구독한다. 아래 컴포넌트는 상품 이름이 바뀌어도 re-render되지 않는다.

```js
const { data: count } = useQuery({
  ...productQueries.list({ page: 1 }),
  select: (products) => products.length,
});
```

## refetch 조건과 캐시 설정

stale이 된 query는 **계기가 있을 때** 다시 받는다. 계기는 새로운 mount, 창의 focus, 네트워크 재연결이다.[^defaults] "가만히 있는데 왜 요청이 나가지?"의 답은 대개 focus다. v5는 `focus` 이벤트가 아니라 `visibilitychange`만 듣는다.[^v5]

| 데이터 | 권하는 설정 | 이유 |
|---|---|---|
| 일반 목록, 상세 | `staleTime: 30_000` 안팎 | 짧은 재방문을 캐시로 끝낸다 |
| 재고, 좌석 | `staleTime: 0`, 필요하면 `refetchInterval` | 낡으면 틀린 결정을 한다 |
| 코드표, 카테고리 | `staleTime: Infinity` | 바꿨을 때만 invalidate한다 |
| 켜질 때 한 번 받는 설정 | `staleTime: "static"` | invalidate해도 다시 받지 않는다 |

- `refetchOnWindowFocus: false`부터 끄는 것은 증상만 가린다. 먼저 `staleTime`을 정한다. 공식 문서도 그쪽을 권한다.
- `gcTime`을 `staleTime`보다 짧게 두면, 화면을 나간 뒤 아직 fresh인 캐시가 먼저 지워져서 다시 받는다.
- 데이터를 폼의 초깃값으로 쓸 때는 다시 받은 값이 입력 중인 내용을 덮지 않는지 본다. 폼을 열 때 한 번만 복사하고 그 뒤로는 폼이 주인이 된다.

`staleTime: 60_000`으로 두고 화면을 나갔다 1분 안에 돌아오면 요청이 없다. 0이면 캐시를 먼저 보여주고 한 번 더 받는다. 실제로 찍은 상태는 이렇다.

```text
staleTime 0:     pending/fetching → success/idle → (나갔다 옴) → success/fetching → success/idle
staleTime 60000: pending/fetching → success/idle → (나갔다 옴) → success/idle
```

## enabled, dependent query, retry

앞의 결과가 있어야 부를 수 있는 query가 **dependent query**다. `enabled`로 기다리게 한다.

```js
const { data: user } = useQuery({ queryKey: ["me"], queryFn: fetchMe });
const { data: orders } = useQuery({
  queryKey: ["orders", user?.id],
  queryFn: () => fetchOrders(user.id),
  enabled: !!user,
});
```

두 번째 query는 `pending/idle`로 기다리다가 `user`가 오면 `pending/fetching`이 된다. 이렇게 요청이 차례로 이어지는 것이 **request waterfall**이다. RTT가 그만큼 쌓이므로, 자주 쓰는 화면이면 API 하나로 합치는 편이 낫다. 서로 상관없는 query는 나란히 부르면 저절로 동시에 나간다. 개수가 변하면 `useQueries`를 쓴다.

TypeScript에서는 `enabled` 대신 queryFn 자리에 `skipToken`을 넘기면 타입이 깨끗하다. 단, `refetch()`는 쓸 수 없다.[^disable]

**retry**는 query가 실패하면 세 번 더 한다. 그래서 404 화면이 뜨기까지 몇 초가 걸린다. 다시 해도 같은 4xx는 빼 준다.

```js
new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => toast(`${query.queryKey[0]}: ${error.message}`),
  }),
  defaultOptions: {
    queries: { retry: (count, error) => error.status >= 500 && count < 3 },
  },
});
```

이 설정으로 돌리면 404는 1번, 503은 4번 시도한다. 공통 오류 알림은 `QueryCache`의 `onError` 한 곳에 둔다. query마다 한 번만 불린다. v5에서 `useQuery`의 `onSuccess`와 `onError`는 없어졌다.[^v5]

네트워크가 끊기면 query는 실패하지 않고 `paused`로 기다린다. 사내망처럼 브라우저가 오프라인으로 판단해도 서버에는 닿는 환경이면 `networkMode: "always"`를 본다.[^network]

## Pagination과 Infinite Query

페이지 번호를 queryKey에 넣으면 페이지마다 캐시가 생긴다. 그대로 두면 넘길 때마다 빈 화면이 깜빡인다. `keepPreviousData`를 주면 새 페이지가 올 때까지 앞 페이지를 보여준다.

```js
import { keepPreviousData, useQuery } from "@tanstack/react-query";

const { data, isPlaceholderData } = useQuery({
  queryKey: ["products", "list", { page }],
  queryFn: () => fetchProducts({ page }),
  placeholderData: keepPreviousData,
});
```

```text
없을 때: 빈 화면 → page1 → 빈 화면 → page2
있을 때: 빈 화면 → page1 → page2
```

`isPlaceholderData`가 `true`인 동안 "다음" 버튼을 막는다. `placeholderData`는 캐시에 저장되지 않고, `initialData`는 저장된다. 불완전한 데이터를 `initialData`로 주지 않는다.[^placeholder]

"더 보기"와 무한 스크롤은 `useInfiniteQuery`를 쓴다. 결과가 `data.pages` 배열로 쌓인다.

```js
const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
  queryKey: ["products", "feed"],
  queryFn: ({ pageParam }) => fetchFeed({ cursor: pageParam }),
  initialPageParam: 0,
  getNextPageParam: (lastPage) => lastPage.nextCursor, // null이면 끝
});
```

stale이 되면 쌓인 페이지를 **첫 페이지부터 차례로 모두** 다시 받는다. 50페이지를 내려간 사용자는 요청 50번을 보낸다. `maxPages`로 남길 페이지 수를 제한한다.[^infinite] 서버는 OFFSET보다 cursor 방식이 맞다. 사이에 새 글이 끼면 OFFSET은 항목이 겹치거나 빠진다. 이유는 [SQL](sql.md) 레슨에 있다.

## Mutation: invalidateQueries, setQueryData, Optimistic Update

단계에서 본 것처럼 `invalidateQueries`가 기본이다. 응답에 고친 객체가 통째로 오면 `setQueryData`로 바로 넣어 요청 하나를 아낀다.

```js
const updateProduct = useMutation({
  mutationFn: (product) => api.put(`/products/${product.id}`, product),
  onSuccess: (saved, _variables, _result, { client }) => {
    client.setQueryData(["products", "detail", saved.id], saved);
    return client.invalidateQueries({ queryKey: ["products", "list"] });
  },
});

<button disabled={updateProduct.isPending} onClick={() => updateProduct.mutate(product)}>저장</button>
```

- **callback이 두 군데다.** `useMutation`에 준 것은 늘 불린다. `mutate(값, { onSuccess })`에 준 것은 그 전에 컴포넌트가 unmount되면 불리지 않는다.[^mutation] 캐시 갱신은 앞에, 화면 이동과 토스트는 뒤에 둔다.
- **`mutateAsync`는 실패하면 throw한다.** `try/catch`가 없으면 unhandled rejection이다. 특별한 이유가 없으면 `mutate`를 쓴다.
- **mutation은 기본으로 재시도하지 않는다.** `POST`를 두 번 보내면 두 번 저장되기 때문이다. `retry`를 켜려면 서버가 멱등성(Idempotency)을 보장해야 한다. [중복 저장 막기](../concepts/duplicate-save.md) 레슨과 같은 이야기다.
- **같은 mutation을 여러 번 부르면 나란히 나간다.** 순서가 중요하면 `scope: { id: "cart" }`로 하나씩 보내게 한다.
- `setQueryData`에서 옛 객체를 고치지 않는다. 새 객체를 돌려준다.

Optimistic Update는 두 가지가 있다. 보여줄 곳이 한 군데면 캐시를 건드리지 말고 `mutation.variables`로 임시 항목을 그린다. rollback이 필요 없다. 여러 곳에 보이면 `onMutate`로 캐시를 고친다.[^optimistic]

## Prefetch, SSR Hydration, Suspense

**prefetch**는 필요해지기 전에 캐시를 채워 두는 것이다. 링크에 마우스를 올릴 때나 Router의 loader에서 한다. 2026년 8월의 5.102부터 `prefetchQuery`, `fetchQuery`, `ensureQueryData`가 deprecated되고 `queryClient.query` 하나로 합쳐졌다.[^qcl][^prefetch]

```jsx
import { noop } from "@tanstack/react-query";

<Link
  to={`/products/${id}`}
  onMouseEnter={() => {
    void queryClient.query({ ...productQueries.detail(id), staleTime: 60_000 }).catch(noop);
  }}
/>
```

`staleTime`을 주지 않으면 0이라 올릴 때마다 요청이 나간다.

**SSR**에서는 서버가 받은 캐시를 `dehydrate`로 직렬화해 HTML에 싣고, 브라우저가 `HydrationBoundary`로 되살린다. 지킬 것은 세 가지다.[^ssr]

1. `QueryClient`를 **요청마다** 새로 만든다. 모듈 맨 위에 두면 모든 사용자가 캐시를 함께 쓴다. 남의 주문이 보이는 사고다.
2. `staleTime`을 0보다 크게 둔다. 0이면 브라우저가 켜지자마자 똑같은 것을 다시 받는다.
3. `gcTime`을 `defaultOptions`에 넣으면 서버의 기본값 `Infinity`도 바뀐다. 타이머가 요청 객체를 붙들어 서버 메모리가 늘어난다.

**Suspense**를 쓰려면 `useSuspenseQuery`를 부른다. `data`가 늘 있으므로 `isPending` 분기가 사라지고, 기다림은 `<Suspense>`가, 오류는 Error Boundary가 맡는다. 한 컴포넌트에서 두 번 부르면 **차례로** 받는다는 점을 조심한다.[^suspense] 나란히 받으려면 `useSuspenseQueries`나 prefetch를 쓴다. 이미 데이터가 있으면 다시 받기에 실패해도 Error Boundary로 던지지 않는다.

## Zustand store: action, selector, slice

상태와 그것을 바꾸는 함수(action)를 한 store에 둔다. `set`은 넘긴 객체를 **한 단계만** 합친다. 중첩 객체는 직접 펼쳐야 한다.[^zreadme]

```js
import { create } from "zustand";

export const useCartStore = create((set, get) => ({
  items: {},
  sidebarOpen: false,
  add: (id) => set((s) => ({ items: { ...s.items, [id]: (s.items[id] ?? 0) + 1 } })),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  count: () => Object.values(get().items).reduce((a, b) => a + b, 0),
}));

const add = useCartStore((s) => s.add);
const qty = useCartStore((s) => s.items["kb"] ?? 0);
```

- action은 참조가 바뀌지 않는다. 골라 써도 re-render를 일으키지 않는다.
- 계산되는 값은 저장하지 않는다. selector에서 계산한다.
- selector가 배열이나 객체를 새로 만들면 `useShallow`로 감싼다.[^zshallow] `s.items ?? []`처럼 fallback을 그 자리에서 만드는 것도 같은 오류를 낸다. 상수로 빼 둔다.
- React 밖(Axios interceptor 등)에서는 `useCartStore.getState()`와 `setState()`를 쓴다. 컴포넌트가 render되는 동안 `getState()`로 읽으면 값이 바뀌어도 화면이 그대로다.

store가 커지면 **slice**로 나눠 하나로 합친다. slice는 state와 action의 묶음을 만드는 함수다. middleware는 slice마다 붙이지 않고 합친 store에 한 번만 붙인다.[^zslice]

```js
const createCartSlice = (set) => ({
  cart: [],
  add: (id) => set((s) => ({ cart: [...s.cart, id] })),
});
const createUiSlice = (set) => ({
  sidebar: true,
  toggleSidebar: () => set((s) => ({ sidebar: !s.sidebar })),
});

export const useAppStore = create((...a) => ({
  ...createCartSlice(...a),
  ...createUiSlice(...a),
}));
```

서로 상관없는 상태라면 store를 따로 만드는 것이 더 단순하다. 공식 문서는 전역 상태를 store 하나에 두고 slice로 나누기를 권한다.

## Zustand middleware와 SSR: persist, immer, devtools

| middleware | 하는 일 | 조심할 것 |
|---|---|---|
| `persist` | store를 `localStorage` 등에 저장하고 되살린다 | 저장할 필드를 `partialize`로 고른다 |
| `immer` | `s.items[id] = 1`처럼 고치는 문법을 쓴다 | `immer` 패키지를 따로 설치한다 |
| `devtools` | Redux DevTools에 변경 기록을 보여준다 | `set`의 셋째 인자로 action 이름을 준다 |
| `subscribeWithSelector` | React 밖에서 일부 값만 구독한다 | 구독 해제를 잊지 않는다 |

```js
create(
  devtools(
    persist(
      immer((set) => ({
        items: {},
        token: "secret",
        add: (id) => set((s) => { s.items[id] = (s.items[id] ?? 0) + 1; }, undefined, "cart/add"),
      })),
      { name: "cart", version: 1, partialize: (s) => ({ items: s.items }) },
    ),
  ),
);
```

두 번 담은 뒤 `localStorage`에 남은 것은 이렇다. `token`은 빠졌다.

```json
{"state":{"items":{"kb":2}},"version":1}
```

- **access token을 `persist`하지 않는다.** `localStorage`는 XSS 한 번이면 읽힌다.
- 저장된 모양을 바꾸면 `version`을 올리고 `migrate`로 옛 값을 바꿔 준다. 빠뜨리면 배포한 뒤 기존 사용자만 화면이 깨진다.
- SSR에서 `persist`를 쓰면 서버의 초깃값과 브라우저에 저장된 값이 달라 hydration 오류가 난다. `skipHydration: true`로 두고 mount된 뒤 `rehydrate()`를 부른다.[^zpersist]
- 서버에서 모듈 맨 위의 store에 값을 쓰면 **다음 사용자의 요청이 그 값을 본다**. Next.js에서는 `createStore`로 요청마다 만들고 Context로 내려 준다. Server Component는 store를 읽지 않는다.[^znext]

## Devtools와 Test

`<ReactQueryDevtools />`를 `QueryClientProvider` 안에 두면 캐시마다 fresh, stale, inactive와 데이터를 볼 수 있다. `NODE_ENV`가 `development`일 때만 bundle에 들어간다.[^devtools] "왜 다시 받지?"는 여기서 queryKey와 staleTime을 보면 대부분 풀린다.

테스트에서는 두 가지를 바꾼다. **`QueryClient`를 테스트마다 새로** 만들고, `retry`를 끈다. 켜 두면 실패하는 경우를 테스트할 때 재시도를 기다리다 timeout이 난다.[^testing]

```jsx
function createWrapper() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return ({ children }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
}

test("상품 목록을 받는다", async () => {
  const { result } = renderHook(() => useProducts(), { wrapper: createWrapper() });
  await waitFor(() => expect(result.current.isSuccess).toBe(true));
  expect(result.current.data).toHaveLength(2);
});
```

hook을 mock하지 않는다. 네트워크를 MSW(Mock Service Worker)로 바꿔치기하면 queryKey와 오류 처리까지 함께 테스트된다. Zustand store는 모듈에 하나라서 앞 테스트의 값이 남는다. `beforeEach`에서 되돌린다.[^ztest]

```js
beforeEach(() => useCartStore.setState(useCartStore.getInitialState(), true));
```

도구 자체는 [Vitest와 Testing Library](vitest-testing-library.md) 레슨에서 다룬다.

## 대안 비교: Redux Toolkit, Jotai, SWR, Context, URL State

먼저 server state를 빼낸다. 그러면 전역 client state는 대개 아주 작게 남는다.[^client] 그 다음에 고른다.

| 도구 | 맡는 것 | 고르는 때 | 단점 |
|---|---|---|---|
| Context | client state | 테마, 로그인 사용자처럼 드물게 바뀌는 값 | 값이 바뀌면 읽는 컴포넌트가 모두 re-render된다[^ctx] |
| Zustand | client state | 여러 화면이 함께 쓰고 자주 바뀌는 값 | 규칙이 느슨해서 팀이 정해야 한다 |
| Redux Toolkit | client state | 큰 팀, 복잡한 갱신, 변경 기록이 중요할 때[^redux] | Provider와 action, reducer로 코드가 많다 |
| Jotai | client state | 값이 atom으로 잘게 나뉘고 서로 계산될 때[^zcompare] | atom이 흩어지면 전체가 안 보인다 |
| SWR | server state | 읽기 위주의 작은 앱 | staleTime 개념과 자동 garbage collection이 없다[^compare] |
| RTK Query | server state | 이미 Redux를 쓴다 | Redux store가 필요하다 |

**URL State**는 자주 잊는 선택지다. 검색어, 페이지, 정렬, 탭은 주소에 둔다. 새로고침해도 남고, 링크로 나눌 수 있고, 뒤로 가기가 통한다. React Router의 `useSearchParams`나 `nuqs`의 `useQueryState`를 쓴다.[^nuqs] 그 값을 그대로 queryKey에 넣으면 주소, 캐시, 화면이 저절로 맞는다.

```js
const [params, setParams] = useSearchParams();
const page = Number(params.get("page") ?? 1);
const { data } = useQuery(productQueries.list({ page }));
```

폼의 입력값은 전역 store가 아니라 그 폼에 둔다. 글자마다 전역이 바뀔 이유가 없다.

## 버전: v4에서 v5로

두 라이브러리 모두 v5가 현재 버전이다. 오래된 글의 코드가 안 도는 이유는 대개 아래에 있다.

| TanStack Query v4 | v5 |
|---|---|
| `useQuery(key, fn, options)` | `useQuery({ queryKey, queryFn, ...options })` 하나만 |
| `cacheTime` | `gcTime` |
| `status: "loading"`, `isLoading` | `status: "pending"`, `isPending` |
| `keepPreviousData: true` | `placeholderData: keepPreviousData` |
| `useErrorBoundary` | `throwOnError` |
| `useQuery`의 `onSuccess`, `onError`, `onSettled` | 없어졌다. mutation에는 남아 있다 |
| `suspense: true` | `useSuspenseQuery` |

`isLoading`은 이름이 같고 뜻이 바뀌어서 가장 헷갈린다. v5의 `isLoading`은 v4의 `isInitialLoading`이다.[^v5]

| Zustand v4 | v5 |
|---|---|
| `import create from "zustand"` | `import { create } from "zustand"` |
| `useStore(selector, shallow)` | `useStore(useShallow(selector))` |
| 새 객체를 주는 selector가 돌아갔다 | `Maximum update depth exceeded` 오류 |
| `setState({}, true)` | TypeScript에서 전체 state가 필요하다 |

둘 다 React 18의 `useSyncExternalStore`를 쓰면서 최소 버전이 18로 올랐다.[^zv5]

## 더 깊이

- **persistQueryClient**: 캐시를 `localStorage`나 IndexedDB에 저장해 새로고침 뒤에도 쓴다. [공식 문서](https://tanstack.com/query/latest/docs/framework/react/plugins/persistQueryClient)
- **Streaming SSR**: 기다리지 않은 query까지 dehydrate해서 Server Component와 함께 흘려보낸다. [공식 문서](https://tanstack.com/query/latest/docs/framework/react/guides/advanced-ssr)
- **request waterfall**: 요청이 차례로 이어지는 곳을 찾아 줄이는 방법. [공식 문서](https://tanstack.com/query/latest/docs/framework/react/guides/request-waterfalls)
- **Offline mutation**: 끊긴 동안의 mutation을 멈췄다가 이어서 보낸다. [공식 문서](https://tanstack.com/query/latest/docs/framework/react/guides/mutations)
- **Zustand와 TypeScript**: `create<State>()(...)`처럼 괄호가 두 번인 이유와 middleware의 타입. [공식 문서](https://zustand.docs.pmnd.rs/learn/guides/advanced-typescript)

# 면접 질문

## TanStack Query를 왜 썼나요? useEffect로 fetch하면 안 되나요?

서버 데이터는 원본이 서버에 있는 server state라서, 받는 것보다 **관리**가 어렵다. `useEffect`로 하면 race condition, 중복 요청, 재시도, 다시 받는 시점, 캐시를 화면마다 직접 만들어야 한다.

TanStack Query는 이것을 queryKey 하나로 푼다. 같은 queryKey면 요청을 하나로 합치고, 캐시를 먼저 보여주고 뒤에서 다시 받는다. 덕분에 전역 store에는 진짜 client state만 남았다고 말한다.

## staleTime과 gcTime은 무엇이 다른가요?

staleTime은 **언제 다시 받을지**, gcTime은 **언제 메모리에서 지울지**를 정한다. 기본값은 0과 5분이다.[^defaults]

staleTime은 데이터를 받은 순간부터 재고, gcTime은 쓰는 컴포넌트가 하나도 없게 된 순간부터 잰다. 요청이 너무 많으면 staleTime을 늘린다. gcTime을 늘려도 요청은 줄지 않는다. 돌아왔을 때 빈 화면 대신 옛 데이터가 보일 뿐이다.

## 데이터를 저장한 뒤 목록이 갱신되지 않습니다. 어디를 보나요?

mutation은 캐시를 저절로 바꾸지 않는다. `onSuccess`에서 `invalidateQueries`를 부르는지, 그 queryKey가 목록 queryKey의 **앞부분과 같은지** 본다. `["product"]`와 `["products"]`처럼 한 글자가 다른 경우가 흔하다.

그 다음은 `staleTime: "static"`이나 `enabled: false`인지 본다. 둘 다 invalidate해도 다시 받지 않는다.[^defaults][^disable] Devtools에서 queryKey를 눈으로 확인하는 것이 가장 빠르다.

## Optimistic Update는 어떻게 구현하고, 언제 쓰지 말아야 하나요?

`onMutate`에서 진행 중인 refetch를 취소하고, 옛 값을 snapshot으로 남기고, 캐시를 고친다. `onError`에서 snapshot으로 rollback하고, `onSettled`에서 다시 받아 서버 값에 맞춘다.[^optimistic]

취소를 빠뜨리면 늦게 온 응답이 고친 값을 덮는다. 결제나 재고처럼 실패했을 때 피해가 큰 일에는 쓰지 않는다. 성공으로 보였다가 돌아가는 것이 기다리는 것보다 나쁘다.

## Zustand를 쓰는데 화면이 느립니다. 무엇을 보나요?

selector 없이 `useStore()`를 부르는 곳을 찾는다. store의 무엇이 바뀌어도 re-render된다. 필요한 값만 고르고, 객체나 배열로 묶을 때는 `useShallow`를 쓴다.

그 다음은 store에 들어 있는 것이 맞는지 본다. 서버 데이터를 복사해 뒀으면 TanStack Query로 옮기고, 폼 입력값은 그 컴포넌트로 내린다. 고치기 전에 React DevTools의 Profiler로 무엇이 re-render되는지 잰다.

## Redux 대신 Zustand를 고른 기준은 무엇인가요?

둘 다 immutable한 store를 selector로 구독하는 구조라 원리는 비슷하다. Zustand는 Provider가 없고 코드가 적다.[^zcompare]

server state를 TanStack Query로 빼낸 뒤 남은 client state가 작다면 Zustand로 충분하다. 여러 팀이 같은 store를 고치고, 누가 언제 무엇을 바꿨는지 추적해야 하면 action과 reducer로 규칙이 정해진 Redux Toolkit이 낫다.

# 최신 동향

- **`queryClient.query`로 통합 (2026-08-22)**: 5.102에서 `query`와 `infiniteQuery`가 생기고 `fetchQuery`, `prefetchQuery`, `ensureQueryData`가 deprecated됐다. v6에서 없어질 예정이다.[^qcl][^v5]
- **Zustand 5.1 (2026-11-06)**: `persist`가 Promise와 비슷한 저장소 결과를 받고, `rehydrate()`가 진짜 Promise를 돌려준다. 되살리기가 끝날 때까지 `await`할 수 있다.[^zrel]
- **SSR용 실험 기능**: 2025년 11월의 Zustand 5.0.9에 `unstable_ssrSafe` middleware가 들어왔다. Next.js에서 전역 store를 안전하게 쓰려는 시도이고 아직 실험 단계다.[^zrel]
- **Router와 Server Component로 나뉘는 역할**: Next.js와 React Router가 데이터 받기를 맡으면서 첫 화면은 서버가, 그 뒤의 갱신과 캐시는 TanStack Query가 맡는 구성이 늘고 있다. 이것은 문서의 방향을 보고 한 추론이다.

# 이어지는 레슨

## 먼저

- [React](react.md): State, Effect의 cleanup, re-render가 전파되는 방식

## 다음

- [Vitest와 Testing Library](vitest-testing-library.md): query를 쓰는 화면을 MSW로 테스트하는 방법
- [MUI와 Material React Table](mui.md): server-side pagination을 table에 붙이는 방법
- [중복 저장 막기](../concepts/duplicate-save.md): mutation을 재시도해도 한 번만 저장되게 하는 방법
- [요청 한 번의 여정](../concepts/request-journey.md): HTTP 캐시와 서버 캐시는 어디에 있는지

[^overview]: TanStack Query: Overview
[^install]: TanStack Query: Installation
[^defaults]: TanStack Query: Important Defaults
[^queries]: TanStack Query: Queries
[^keys]: TanStack Query: Query Keys
[^cancel]: TanStack Query: Query Cancellation
[^disable]: TanStack Query: Disabling/Pausing Queries
[^retry]: TanStack Query: Query Retries
[^network]: TanStack Query: Network Mode
[^render]: TanStack Query: Render Optimizations
[^infinite]: TanStack Query: Infinite Queries
[^placeholder]: TanStack Query: Placeholder Query Data
[^mutation]: TanStack Query: Mutations
[^invalid]: TanStack Query: Query Invalidation
[^optimistic]: TanStack Query: Optimistic Updates
[^prefetch]: TanStack Query: Prefetching & Router Integration
[^ssr]: TanStack Query: Server Rendering & Hydration
[^suspense]: TanStack Query: Suspense
[^testing]: TanStack Query: Testing
[^devtools]: TanStack Query: Devtools
[^compare]: TanStack Query: Comparison
[^v5]: TanStack Query: Migrating to v5
[^client]: TanStack Query: Does this replace client state?
[^qcl]: TanStack Query: query-core CHANGELOG
[^qnpm]: npm: @tanstack/react-query 최신 버전
[^zreadme]: Zustand: README
[^zshallow]: Zustand: Prevent re-renders with useShallow
[^zv5]: Zustand: How to migrate to v5
[^zslice]: Zustand: Slices pattern
[^zpersist]: Zustand: Persisting store data
[^znext]: Zustand: Setup with Next.js
[^ztest]: Zustand: Testing
[^zcompare]: Zustand: Comparison
[^zrel]: Zustand: GitHub releases
[^ctx]: React: useContext
[^redux]: Redux FAQ: When should I use Redux?
[^nuqs]: nuqs: Basic usage
