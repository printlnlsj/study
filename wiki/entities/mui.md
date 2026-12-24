---
type: Entity
title: MUI와 Material React Table
description: Material UI의 theme token과 스타일 고르기, Emotion의 비용, controlled form, 그리고 Material React Table과 MUI X Data Grid로 큰 table을 다루는 방법. v9 변화까지.
tags: [react, mui, material-ui, table, design-system, frontend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: mui.lesson.json
sources:
  - id: npm
    resource: https://registry.npmjs.org/@mui/material/latest
    title: "npm: @mui/material 최신 버전"
  - id: mrtnpm
    resource: https://registry.npmjs.org/material-react-table/latest
    title: "npm: material-react-table 최신 버전"
  - id: custom
    resource: https://mui.com/material-ui/customization/how-to-customize/
    title: "Material UI: How to customize"
  - id: theming
    resource: https://mui.com/material-ui/customization/theming/
    title: "Material UI: Theming"
  - id: components
    resource: https://mui.com/material-ui/customization/theme-components/
    title: "Material UI: Themed components"
  - id: bp
    resource: https://mui.com/material-ui/customization/breakpoints/
    title: "Material UI: Breakpoints"
  - id: spacing
    resource: https://mui.com/material-ui/customization/spacing/
    title: "Material UI: Spacing"
  - id: typo
    resource: https://mui.com/material-ui/customization/typography/
    title: "Material UI: Typography"
  - id: vars
    resource: https://mui.com/material-ui/customization/css-theme-variables/overview/
    title: "Material UI: CSS theme variables"
  - id: dark
    resource: https://mui.com/material-ui/customization/dark-mode/
    title: "Material UI: Dark mode"
  - id: layers
    resource: https://mui.com/material-ui/customization/css-layers/
    title: "Material UI: CSS Layers"
  - id: slots
    resource: https://mui.com/material-ui/customization/overriding-component-structure/
    title: "Material UI: Overriding component structure"
  - id: bundle
    resource: https://mui.com/material-ui/guides/minimizing-bundle-size/
    title: "Material UI: Minimizing bundle size"
  - id: ssr
    resource: https://mui.com/material-ui/guides/server-rendering/
    title: "Material UI: Server rendering"
  - id: next
    resource: https://mui.com/material-ui/integrations/nextjs/
    title: "Material UI: Next.js integration"
  - id: a11y
    resource: https://mui.com/material-ui/getting-started/accessibility/
    title: "Material UI: Accessibility conformance report"
  - id: testing
    resource: https://mui.com/material-ui/guides/testing/
    title: "Material UI: Testing"
  - id: l10n
    resource: https://mui.com/material-ui/guides/localization/
    title: "Material UI: Localization"
  - id: platform
    resource: https://mui.com/material-ui/getting-started/supported-platforms/
    title: "Material UI: Supported platforms"
  - id: v7
    resource: https://mui.com/material-ui/migration/upgrade-to-v7/
    title: "Material UI: Upgrade to v7"
  - id: v9
    resource: https://mui.com/material-ui/migration/upgrade-to-v9/
    title: "Material UI: Upgrade to v9"
  - id: v9blog
    resource: https://mui.com/blog/introducing-mui-v9/
    title: "MUI: Introducing Material UI and MUI X v9"
  - id: price
    resource: https://mui.com/blog/2026-mui-x-price-changes/
    title: "MUI: MUI X 가격과 라이선스 변경 2026"
  - id: license
    resource: https://mui.com/x/introduction/licensing/
    title: "MUI X: Licensing"
  - id: picker
    resource: https://mui.com/x/react-date-pickers/adapters-locale/
    title: "MUI X: Date format and localization"
  - id: gridpage
    resource: https://mui.com/x/react-data-grid/pagination/
    title: "MUI X Data Grid: Pagination"
  - id: gridsort
    resource: https://mui.com/x/react-data-grid/sorting/
    title: "MUI X Data Grid: Sorting"
  - id: gridvirt
    resource: https://mui.com/x/react-data-grid/virtualization/
    title: "MUI X Data Grid: Virtualization"
  - id: gridserver
    resource: https://mui.com/x/react-data-grid/server-side-data/
    title: "MUI X Data Grid: Server-side data"
  - id: gridfeat
    resource: https://mui.com/x/react-data-grid/features/
    title: "MUI X Data Grid: Features"
  - id: emotion
    resource: https://emotion.sh/docs/best-practices
    title: "Emotion: Best Practices"
  - id: mrt
    resource: https://www.material-react-table.com/docs/getting-started/install
    title: "Material React Table: Installation"
  - id: mrtremote
    resource: https://www.material-react-table.com/docs/examples/remote
    title: "Material React Table: Remote data example"
  - id: mrtvirt
    resource: https://www.material-react-table.com/docs/guides/row-virtualization
    title: "Material React Table: Virtualization guide"
  - id: mrtmemo
    resource: https://www.material-react-table.com/docs/guides/memoization
    title: "Material React Table: Memoization guide"
  - id: mrtissue
    resource: https://github.com/KevinVandy/material-react-table/issues/1516
    title: "Material React Table: Support MUI v9 이슈"
  - id: shadcn
    resource: https://ui.shadcn.com/docs
    title: "shadcn/ui: Introduction"
  - id: antd
    resource: https://ant.design/docs/react/introduce
    title: "Ant Design: Introduction"
  - id: antd6
    resource: https://github.com/ant-design/ant-design/blob/master/docs/react/migration-v6.en-US.md
    title: "Ant Design: From v5 to v6"
  - id: tt9
    resource: https://registry.npmjs.org/@tanstack/react-table/latest
    title: "npm: @tanstack/react-table 최신 버전"
---

# 한 줄 정의

MUI(Material UI)는 theme token으로 모양을 통일하는 React 컴포넌트 모음이고, Material React Table은 그 위에 TanStack Table의 정렬, 필터, 페이지 계산을 얹은 table이다.

# 핵심 용어

- **theme token**: `primary.main`, `spacing(2)`처럼 이름 붙은 디자인 값. 값은 theme 한 곳에 있다.
- **sx**: 컴포넌트 하나에만 스타일을 주는 prop. theme token을 바로 쓴다.
- **styled()**: 스타일을 입힌 새 컴포넌트를 만드는 함수. 컴포넌트 밖에서 부른다.
- **styleOverrides**: theme에서 어떤 컴포넌트의 기본 모양을 앱 전체에 걸쳐 바꾸는 설정.
- **slot**: 복잡한 컴포넌트의 안쪽 조각. `slotProps`로 prop을 넘기고 `slots`로 갈아 끼운다.
- **Emotion**: render할 때 CSS를 만들어 넣는 CSS-in-JS 라이브러리. MUI의 기본 스타일 엔진.
- **controlled**: React state가 값의 주인인 입력칸. `value`와 `onChange`를 짝으로 준다.
- **server-side pagination**: 서버가 정렬하고 잘라서 한 페이지만 돌려주는 방식.
- **row virtualization**: 화면에 보이는 row만 DOM에 두는 기법.

# 외워둘 숫자

- 확인한 버전: `@mui/material` 9.6.0, `material-react-table` 3.2.1 (2026년 12월)[^npm][^mrtnpm]
- `spacing(1)` = 8px[^spacing]
- 기본 breakpoints: `xs` 0, `sm` 600, `md` 900, `lg` 1200, `xl` 1536px[^bp]
- Data Grid 무료판의 한 페이지: 최대 100 row[^gridpage]
- MRT의 row virtualization이 이득인 기준: 한 번에 50 row 넘게 그릴 때[^mrtvirt]
- v9이 지원하는 브라우저: Chrome 117, Edge와 Firefox 121, Safari 17.0 이상[^platform]

# 전체 정리

## 시작하기: 설치와 ThemeProvider

```bash
npm i @mui/material @emotion/react @emotion/styled @mui/icons-material
```

`@emotion/react`와 `@emotion/styled`는 MUI의 스타일 엔진이라 함께 설치한다. 앱의 맨 위를 `ThemeProvider`로 감싸고 `CssBaseline`을 둔다. `CssBaseline`은 브라우저마다 다른 기본 여백을 없애고 theme의 배경색과 글꼴을 `body`에 입힌다.

```jsx
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Button from "@mui/material/Button";
import { koKR } from "@mui/material/locale";

const theme = createTheme({ palette: { primary: { main: "#3f51b5" } } }, koKR);

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Button variant="contained">저장</Button>
    </ThemeProvider>
  );
}
```

- `createTheme`은 컴포넌트 밖에서 한 번만 부른다. 안에서 부르면 render마다 새 theme이 되어 모든 스타일을 다시 계산한다.
- 기본 글꼴 Roboto에는 한글이 없다. 한글 글꼴을 `typography.fontFamily`에 따로 적고 웹폰트를 불러온다.[^typo]
- 이름을 구분한다. **Material UI**(`@mui/material`)는 무료 컴포넌트 모음이고, **MUI X**(`@mui/x-…`)는 Data Grid, 날짜 선택, 차트처럼 복잡한 컴포넌트다. MUI X의 일부가 유료다.[^license]

## Theme: palette, typography, spacing, components

theme은 token을 담은 객체다. 색, 글자, 간격, 화면 폭, 컴포넌트 기본값이 들어간다.[^theming]

| 갈래 | 예 | 쓰는 법 |
|---|---|---|
| `palette` | `primary`, `error`, `text.secondary` | `sx={{ color: "error.main" }}` |
| `typography` | `h1`~`h6`, `body1`, `body2` | `<Typography variant="h5">` |
| `spacing` | 8px의 배수 | `sx={{ p: 2 }}`는 16px |
| `breakpoints` | `sm`, `md` | `sx={{ width: { xs: 1, md: 400 } }}` |
| `shape` | `borderRadius` | `sx={{ borderRadius: 1 }}` |
| `components` | `MuiButton` | 앱 전체의 기본 모양 |

`components` 아래에 세 가지를 적는다.[^components] `defaultProps`는 기본 prop, `styleOverrides`는 기본 스타일, `variants`는 prop에 따라 달라지는 스타일이다.

```js
const theme = createTheme({
  components: {
    MuiButton: {
      defaultProps: { size: "small", disableElevation: true },
      styleOverrides: {
        root: ({ theme }) => ({ textTransform: "none", borderRadius: theme.spacing(1) }),
      },
      variants: [{ props: { color: "error" }, style: { fontWeight: 800 } }],
    },
  },
});
```

`textTransform: "none"`은 거의 모든 프로젝트가 넣는다. 기본 Button은 영어를 모두 대문자로 바꾼다.

breakpoint 값은 "이 폭 **이상**"이다. `{ xs: 1, md: 400 }`은 899px까지 100%, 900px부터 400px이다. 좁은 화면부터 적는 mobile first 방식이다. 숫자 `1` 이하의 `width`는 비율로 해석된다.

## CSS variables와 Dark mode

`cssVariables: true`를 주면 token이 CSS 변수로도 나온다. DevTools에서 `#3f51b5` 대신 `var(--mui-palette-primary-main)`이 보이고, MUI가 아닌 CSS 파일에서도 같은 값을 쓴다.[^vars]

```jsx
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { primary: { main: "#3f51b5" } } },
    dark: true,
  },
});

const Card = styled("div")(({ theme }) => ({
  backgroundColor: theme.vars.palette.grey[100],
  ...theme.applyStyles("dark", { backgroundColor: theme.vars.palette.grey[900] }),
}));
```

`colorSchemes`에 `dark: true`를 주면 운영체제 설정을 따라 바뀌고, 탭끼리 맞춰진다. 직접 고르게 하려면 `useColorScheme()`의 `setMode`를 쓴다.[^dark]

- 옛 글의 `palette: { mode: "dark" }`는 **늘** dark인 theme이다. `palette`와 `colorSchemes`를 함께 주면 `palette`가 이긴다.
- `theme.palette.mode === "dark" ? … : …`로 나누지 않는다. CSS 변수 방식에서는 render 때 값이 정해지지 않으므로 `theme.applyStyles("dark", …)`를 쓴다.
- SSR에서는 첫 화면이 밝게 나왔다가 어두워지는 깜빡임이 생긴다. CSS 변수와 `InitColorSchemeScript`를 함께 써야 막힌다.
- 한계도 있다. light와 dark의 변수가 모두 나가므로 HTML이 커진다.

## Layout: Box, Stack, Grid

| 컴포넌트 | 하는 일 | 쓰는 때 |
|---|---|---|
| `Box` | `sx`를 쓸 수 있는 `div` | 감싸는 상자 하나 |
| `Stack` | 한 방향으로 늘어놓고 간격을 준다 | 버튼 줄, 폼의 세로 배치 |
| `Grid` | 12컬럼으로 나눈다 | 화면 폭에 따라 칸 수가 바뀌는 카드 목록 |
| `Container` | 최대 폭을 정하고 가운데에 둔다 | 본문 영역 |

```jsx
<Stack spacing={2}>
  <Stack direction={{ xs: "column", sm: "row" }} spacing={1} sx={{ alignItems: "center" }}>
    <TextField label="검색어" size="small" />
    <Button variant="contained">검색</Button>
  </Stack>
  <Grid container spacing={2}>
    {products.map((p) => (
      <Grid key={p.id} size={{ xs: 12, sm: 6, md: 4 }}>
        <ProductCard product={p} />
      </Grid>
    ))}
  </Grid>
</Stack>
```

**Grid는 이름과 API가 두 번 바뀌어서** 검색한 코드가 자주 안 맞는다. v5의 `<Grid item xs={12}>`는 v7에서 `GridLegacy`로 밀려났고 v9에서 없어졌다. 지금은 `item` 없이 `size`를 쓴다. `direction="column"`도 v9에서 빠졌다. 세로로 쌓는 것은 `Stack`이다.[^v9]

v9은 `Box`, `Stack`, `Typography` 등에 스타일을 바로 적는 **system props**도 없앴다. `<Box mt={2}>`는 이제 여백이 생기지 않고 `mt="2"`라는 HTML 속성만 남는다. 오류가 없어서 화면을 봐야 안다. `sx={{ mt: 2 }}`로 옮긴다.

CSS Grid나 flex를 직접 쓰는 것도 좋다. `Box`에 `display: "grid"`를 주면 의존할 API가 줄어든다.

## 스타일과 구조 바꾸기: sx, styled, slotProps

단계에서 본 대로 범위에 따라 고른다. `sx` → `styled()` → theme 순서로 넓어진다.[^custom]

```jsx
// 상태 class: 선택된 메뉴만
<MenuItem sx={{ "&.Mui-selected": { fontWeight: 700 } }} />

// 여러 화면에서 쓸 딱지
const StatusChip = styled(Chip)(({ theme }) => ({
  fontWeight: 700,
  borderRadius: theme.shape.borderRadius,
}));
```

`Mui-selected`, `Mui-disabled`, `Mui-focused` 같은 상태 class는 모든 컴포넌트가 함께 쓴다. `.Mui-disabled { … }`처럼 혼자 쓰면 앱 전체가 바뀐다. 반드시 컴포넌트와 묶는다.

안쪽 조각에 prop을 넘기는 방법은 **`slotProps`** 하나로 통일됐다. 조각 자체를 바꾸려면 `slots`다.[^slots]

| v9에서 없어진 것 | 지금 |
|---|---|
| `InputProps` | `slotProps.input` |
| `inputProps` | `slotProps.htmlInput` |
| `InputLabelProps` | `slotProps.inputLabel` |
| `SelectProps` | `slotProps.select` |

```jsx
<TextField
  label="가격"
  slotProps={{
    input: { endAdornment: <InputAdornment position="end">원</InputAdornment> },
    htmlInput: { inputMode: "numeric", maxLength: 9 },
  }}
/>
```

Tailwind CSS와 함께 쓰면 어느 쪽이 이길지가 문제다. MUI의 스타일을 `@layer mui`에 넣는 **CSS Layers** 설정을 켜면 `!important` 없이 Tailwind class가 이긴다.[^layers]

## Form: TextField, Select, Autocomplete와 React Hook Form

| 컴포넌트 | 쓰는 때 | 조심할 것 |
|---|---|---|
| `TextField` | 글자 입력 | `label`, `helperText`, `error`를 한 번에 잇는다 |
| `Select` | 고를 것이 10개 안팎 | `value`가 목록에 없으면 빈칸이 된다 |
| `Autocomplete` | 고를 것이 많거나 검색이 필요하다 | 객체를 쓰면 `isOptionEqualToValue`를 준다 |
| `Checkbox`, `Switch` | 켜고 끄기 | `value`가 아니라 `checked`다 |
| `NumberField` | 숫자 | v9에서 새로 생겼다 |

칸이 많은 폼은 React Hook Form으로 묶는다. 글자마다 폼 전체가 re-render되지 않는다. MUI 컴포넌트는 `Controller`로 잇는다.

```jsx
const { control, handleSubmit } = useForm({ defaultValues: { name: "" } });

<form onSubmit={handleSubmit(save)}>
  <Controller
    name="name"
    control={control}
    rules={{ required: "상품명을 입력한다" }}
    render={({ field, fieldState }) => (
      <TextField
        {...field}
        label="상품명"
        error={!!fieldState.error}
        helperText={fieldState.error?.message ?? " "}
      />
    )}
  />
  <Button type="submit">저장</Button>
</form>;
```

- `defaultValues`를 빼면 `undefined`로 시작해 uncontrolled 경고가 나온다.
- `helperText`는 입력칸과 `aria-describedby`로 이어지고, `error`는 `aria-invalid`를 켠다. 오류를 따로 `<p>`로 적으면 screen reader가 어느 칸의 오류인지 모른다.
- 화면의 검사는 편의다. 서버에서 반드시 다시 검사한다.

## 날짜 선택과 한글 locale

한글로 바꿀 곳이 **네 군데**다. 하나만 하면 영어가 섞인다.

| 대상 | 넣는 곳 |
|---|---|
| Material UI의 문구 (`TablePagination` 등) | `createTheme({…}, koKR)`, `@mui/material/locale`[^l10n] |
| Data Grid, 날짜 선택의 문구 | theme에 `@mui/x-data-grid/locales`, `@mui/x-date-pickers/locales`의 `koKR` |
| 날짜의 모양 | `LocalizationProvider`의 `adapterLocale="ko"`와 `dayjs/locale/ko`[^picker] |
| Material React Table의 문구 | `localization={MRT_Localization_KO}`, `material-react-table/locales/ko` |

```jsx
import dayjs from "dayjs";
import "dayjs/locale/ko";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

<LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="ko">
  <DatePicker
    label="주문일"
    value={date}
    onChange={setDate}
    maxDate={dayjs()}
  />
</LocalizationProvider>;
```

이렇게 하면 `2026-12-24`가 `2026.12.24.`로 보인다. 모양을 정하려면 `format="YYYY-MM-DD"`를 준다. `koKR`을 넣은 `TablePagination`은 `페이지 당 행:`으로 나오고, v9부터 숫자에 쉼표가 붙어 `1–10 / 12,345`가 된다.

- `value`는 문자열이 아니라 `dayjs` 객체다. API로 보낼 때 `date.format("YYYY-MM-DD")`로 바꾼다.
- `date.toISOString()`은 UTC로 바꾼다. 한국의 0시는 **전날**이 된다. 날짜만 필요하면 쓰지 않는다.
- 기간 선택(`DateRangePicker`)은 Pro 플랜이다. 무료로는 `DatePicker` 두 개를 두고 `minDate`로 묶는다.[^license]

## Material React Table: 설정과 server-side 연결

MRT는 TanStack Table을 안에 품고 있다. 따로 설치하지 않는다.[^mrt] 함께 필요한 것이 많다. 아래는 정렬, 필터, 페이지를 서버에 맡기는 구성이다.[^mrtremote]

```bash
npm i material-react-table @mui/material @mui/x-date-pickers @mui/icons-material @emotion/react @emotion/styled
```

```jsx
const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
const [sorting, setSorting] = useState([]);

const { data, isPending, isFetching } = useQuery({
  queryKey: ["products", { pagination, sorting }],
  queryFn: () => fetchProducts({ pagination, sorting }),
  placeholderData: keepPreviousData,
});

const table = useMaterialReactTable({
  columns, // 컴포넌트 밖 상수이거나 useMemo
  data: data?.items ?? EMPTY,
  rowCount: data?.total ?? 0,
  manualPagination: true,
  manualSorting: true,
  manualFiltering: true,
  onPaginationChange: setPagination,
  onSortingChange: setSorting,
  state: { pagination, sorting, isLoading: isPending, showProgressBars: isFetching },
  localization: MRT_Localization_KO,
});

return <MaterialReactTable table={table} />;
```

비슷한 코드에 상품 237개를 넣고 가격 머리글과 다음 페이지를 누르면 API 호출이 이렇게 간다.

```text
{"page":0,"size":10,"sort":[]}
{"page":0,"size":10,"sort":[{"id":"price","desc":true}]}
{"page":1,"size":10,"sort":[{"id":"price","desc":true}]}
```

- **`data`의 참조를 지킨다.** `data={items.filter(…)}`처럼 render마다 새 배열을 주면 무한 re-render에 빠진다. 공식 문서가 유일한 필수 조건으로 꼽는다.[^mrtmemo] 위의 `EMPTY`도 밖에 둔 상수 `[]`다.
- 글자를 칠 때마다 API를 부르지 않게 필터에는 debounce를 건다.
- row를 고르는 화면이면 `getRowId: (row) => row.id`를 준다. 안 주면 index로 기억해서, 페이지를 넘기면 다른 row가 골라져 있다.
- server-side에서 "전체 선택"은 지금 페이지만 고른다. 전체를 지우는 기능은 서버에 조건을 보내는 API로 따로 만든다.

## MUI X Data Grid: 기능과 라이선스

무료판은 `@mui/x-data-grid`, 유료판은 `-pro`와 `-premium`이 붙은 다른 패키지다.[^license][^gridfeat]

| 기능 | Community | Pro | Premium |
|---|---|---|---|
| pagination, sorting, filter, cell 편집 | 된다 | 된다 | 된다 |
| 컬럼 virtualization | 된다 | 된다 | 된다 |
| 100 row를 넘는 페이지, row virtualization[^gridvirt] | – | 된다 | 된다 |
| 여러 컬럼 정렬, 컬럼 고정, tree data | – | 된다 | 된다 |
| row grouping, aggregation, Excel, pivot | – | – | 된다 |

무료판에 `pageSize: 101`을 주면 개발 중에 바로 오류가 난다.

```text
MUI X: `pageSize` cannot exceed 100 in the MIT version of the DataGrid.
You need to upgrade to DataGridPro or DataGridPremium component to unlock this feature.
```

server-side는 두 가지 방법이 있다.[^gridserver]

```jsx
<DataGrid
  columns={columns}
  rows={data?.items ?? EMPTY}
  rowCount={data?.total ?? 0}
  loading={isFetching}
  paginationMode="server"
  sortingMode="server"
  filterMode="server"
  paginationModel={paginationModel}
  onPaginationModelChange={setPaginationModel}
  onSortModelChange={setSortModel}
/>
```

하나는 위처럼 state를 직접 잇는 것이고, 다른 하나는 `getRows`를 가진 `dataSource` 객체를 넘겨 캐시까지 Data Grid에 맡기는 것이다. 이미 TanStack Query를 쓴다면 앞의 것이 캐시가 한 곳에 모여 단순하다.

2026년 4월부터 Pro와 Premium의 가격과 라이선스 단위가 바뀌었다. 앱 단위 라이선스가 생겼다.[^price] 유료 기능을 쓰기 전에 몇 명이 몇 개의 앱에서 쓰는지부터 센다. 유료 컴포넌트는 개발 모드에서 telemetry가 기본으로 켜져 있다.[^v9blog]

## 성능과 SSR: import, Emotion, Next.js

**import 경로.** production build는 tree shaking으로 안 쓰는 코드를 뺀다. 문제는 **개발 중**이다. `import { Delete } from "@mui/icons-material"`은 아이콘 수천 개의 목록을 읽어서 최대 6배 느리다.[^bundle]

```js
import Button from "@mui/material/Button";          // 권장
import Delete from "@mui/icons-material/Delete";    // 권장
import { Delete } from "@mui/icons-material";       // 개발 서버가 느려진다
```

**느린 table**은 이 순서로 본다.

1. 한 번에 그리는 cell 수를 줄인다. 페이지를 나누거나 virtualization을 켠다.
2. cell 안의 `sx`를 없앤다. 부모에 한 번만 `"& td": { … }`로 준다.
3. `columns`와 `data`의 참조를 고정한다.
4. cell마다 `Tooltip`이나 `Menu`를 만들지 않는다. table에 하나만 두고 위치를 옮긴다.

**SSR.** Emotion은 render하면서 CSS를 만들기 때문에, 서버가 그 CSS를 모아 HTML에 함께 넣어야 한다. 빠뜨리면 스타일 없는 화면이 먼저 보인다(FOUC). 서버에서는 Emotion cache를 요청마다 새로 만든다.[^ssr] Next.js App Router에서는 `AppRouterCacheProvider`가 이 일을 한다.[^next]

```jsx
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter"; // Next.js 버전에 맞춘다

<body>
  <AppRouterCacheProvider>
    <Providers>{children}</Providers>
  </AppRouterCacheProvider>
</body>
```

MUI 컴포넌트는 Client Component에서 쓴다. `sx`에 함수를 넘기거나 `onClick`을 다는 파일에는 `"use client"`가 필요하다.

## 접근성과 Test

MUI가 키보드 조작과 ARIA 속성을 대부분 넣어 준다. 나머지는 쓰는 사람의 몫이다.

| 자리 | 할 일 |
|---|---|
| `IconButton` | 글자가 없으므로 `aria-label="삭제"`를 준다 |
| `Dialog` | `aria-labelledby`로 제목과 잇는다 |
| `TextField` | `label`을 뺀 채 `placeholder`만 쓰지 않는다 |
| 색을 바꾼 theme | 글자와 배경의 대비를 다시 잰다 |
| `onClick`을 단 `Box` | `Button`이나 `component="button"`으로 바꾼다 |

MUI가 스스로 공개한 WCAG 2.2 보고서는 2026년 12월 기준 컴포넌트 13개만 다루고, 외부 감사를 받지 않은 초안이다.[^a11y] "MUI를 썼으니 접근성은 끝났다"고 말하지 않는다.

테스트는 MUI의 class가 아니라 **역할과 이름**으로 찾는다.[^testing] 그러면 v9으로 올려도 테스트가 산다. `Select`는 진짜 `<select>`가 아니라서 `selectOptions`가 통하지 않는다.

```jsx
const user = userEvent.setup();

await user.click(screen.getByRole("combobox", { name: "카테고리" }));
await user.click(screen.getByRole("option", { name: "배송" }));
expect(screen.getByRole("combobox")).toHaveTextContent("배송");
```

jsdom에는 화면 크기가 없다. row virtualization을 켠 MRT에 500 row를 넣고 그려 보면 DOM의 row가 0개다. 보이는 영역이 0이기 때문이다. 내용은 virtualization을 끄고 테스트하거나 실제 브라우저에서 테스트한다. 도구는 [Vitest와 Testing Library](vitest-testing-library.md) 레슨에 있다.

## 버전: v5에서 v9까지

| 버전 | 날짜 | 핵심 변화 |
|---|---|---|
| v5 | 2021년 9월 | 패키지 이름이 `@mui/*`로, 스타일 엔진이 Emotion으로 |
| v6 | 2024년 8월 | CSS 변수, `colorSchemes`, `slots`와 `slotProps`로 통일 시작 |
| v7 | 2025년 3월 | 패키지의 `exports` 정리, 깊은 import 차단, 새 `Grid`[^v7] |
| v8 | 없다 | MUI X v8과 번호를 맞추려고 건너뛰었다[^v9blog] |
| v9 | 2026년 4월 | deprecated API 삭제, system props 삭제, MUI X와 번호를 맞춘다[^v9] |

올리는 순서는 이렇다.

1. 지금 버전에서 deprecated 경고를 먼저 없앤다. 대부분 codemod가 고친다.
2. MUI에 기대는 라이브러리의 지원 여부를 확인한다.
3. major를 하나씩 올리고, 화면을 눈으로 본다. `<Box mt={2}>`처럼 **오류 없이 모양만 깨지는** 변화가 있다.

```bash
npx @mui/codemod@latest v9.0.0/system-props src
npx @mui/codemod@latest deprecations/text-field-props src
```

MRT 3.2.1은 v9에서 설치되지만 안에서 쓰는 `InputProps`가 무시된다. v9 지원을 묻는 이슈는 2026년 4월에 열려 12월에도 열려 있다.[^mrtissue] 그때까지는 MUI 7에 머물거나, Data Grid로 옮기거나, TanStack Table로 직접 만든다.

## 대안 비교: shadcn/ui, Ant Design, TanStack Table

| | MUI | Ant Design | shadcn/ui |
|---|---|---|---|
| 받는 방식 | npm 패키지 | npm 패키지 | 소스 코드를 프로젝트에 복사[^shadcn] |
| 스타일 | Emotion | design token, CSS 변수(v6 기본)[^antd6] | Tailwind CSS |
| 강한 곳 | 컴포넌트가 많고 자료가 많다 | 관리자 화면, table과 form이 기본으로 강하다[^antd] | 모양을 마음대로 바꾼다 |
| 약한 곳 | Material 느낌을 지우기 어렵다 | 디자인이 굳어 있다 | 고치고 올리는 책임이 내게 있다 |
| table | MRT, Data Grid | 내장 `Table` | TanStack Table로 직접 만든다 |

고르는 기준은 **디자인이 누구 것인가**다. 내부 관리 화면이라 빨리 만드는 것이 중요하면 MUI나 Ant Design이 낫다. 디자이너가 만든 고유한 모양이 있으면, 덮어쓰는 것보다 shadcn/ui처럼 처음부터 내 것인 편이 덜 고생한다.

**TanStack Table**은 화면이 없는 headless table이다. 정렬과 페이지 계산만 하고 `<table>`은 내가 그린다. MRT가 막히는 곳에서 갈아탈 자리다. 컬럼 정의가 비슷해서 옮기기 쉽다. 다만 MRT 3.2.1은 TanStack Table 8을 품고 있고, 따로 설치하면 지금은 9다.[^tt9]

스프레드시트처럼 cell을 직접 편집하는 화면이면 table 라이브러리가 아니라 [Univer](univer.md) 같은 도구를 본다.

## 더 깊이

- **Theme scoping, 여러 theme**: 한 화면에 theme을 두 개 쓰는 방법. [공식 문서](https://mui.com/material-ui/integrations/theme-scoping/)
- **Native color**: CSS의 `color-mix()`로 색을 계산해 외부 CSS 변수를 token으로 쓴다. [공식 문서](https://mui.com/material-ui/customization/css-theme-variables/native-color/)
- **Content Security Policy**: Emotion이 넣는 `<style>`에 nonce를 붙이는 방법. [공식 문서](https://mui.com/material-ui/guides/content-security-policy/)
- **TypeScript로 theme 넓히기**: 내가 만든 색과 variant에 타입을 붙인다. [공식 문서](https://mui.com/material-ui/guides/typescript/)
- **MRT의 편집, 확장 row, 트리**: 같은 table에 붙일 수 있는 기능들. [공식 문서](https://www.material-react-table.com/docs/guides/editing)
- **MUI X Charts, Tree View**: 차트와 트리. [공식 문서](https://mui.com/x/introduction/)

# 면접 질문

## MUI를 쓰면서 디자인을 어떻게 통일했나요?

색, 글자, 간격을 theme token으로 모으고 화면에서는 `primary.main`이나 `spacing`만 쓴다. 버튼 모서리처럼 앱 전체에 걸친 것은 `components.MuiButton.styleOverrides`에 둔다.

한 화면의 예외는 `sx`, 여러 화면에서 되풀이되면 `styled()`나 `variants`로 올린다.[^custom] 색 코드를 직접 적은 곳은 dark mode에서 바로 드러난다고 덧붙인다.

## CSS-in-JS의 단점은 무엇이고, 어떻게 줄였나요?

Emotion은 render할 때 스타일을 직렬화하고 `<style>`에 넣는다. 그만큼 JavaScript가 돌고 bundle에 엔진이 들어간다. SSR에서는 CSS를 모아 HTML에 싣는 설정이 필요하고, Server Component에서 바로 쓰기 어렵다.

줄이는 방법은 바뀌는 값을 `style`이나 CSS 변수로 빼고, `styled()`를 컴포넌트 밖에 두고, 반복되는 cell에서 `sx`를 없애는 것이다.[^emotion] 대신 얻는 것은 theme과 prop을 스타일에서 바로 쓰는 편리함이다.

## 10만 건짜리 table을 어떻게 보여주나요?

브라우저로 10만 건을 보내지 않는다. **server-side pagination**으로 한 페이지만 받고, 정렬과 필터도 함께 서버로 옮긴다. 하나만 옮기면 받은 페이지 안에서만 정렬되어 틀린 결과가 나온다.

서버에서는 정렬 컬럼에 인덱스를 두고, 뒤쪽 페이지가 느리면 cursor 방식으로 바꾼다. row virtualization은 DOM을 줄이는 기법이다. 받는 양과 DB 부하는 줄이지 못한다고 구분해서 말한다.

## Material React Table과 MUI X Data Grid 중 무엇을 고르나요?

필요한 기능과 라이선스를 먼저 본다. 컬럼 고정, grouping, 여러 컬럼 정렬이 필요한데 예산이 없으면 MRT다. 전부 MIT다. server-side pagination과 간단한 편집이면 Data Grid 무료판으로 충분하다. 한 페이지 100 row 제한이 있다.[^gridpage]

그 다음은 유지보수다. Data Grid는 MUI와 번호를 맞춰 함께 나온다. MRT는 2025년 3월 뒤로 정식 배포가 없어서 MUI v9으로 올릴 때 걸린다.

## TextField에 글자를 칠 때마다 focus를 잃습니다. 원인은요?

컴포넌트가 re-render마다 **새로 정의**되고 있다. render 안에서 `styled(TextField)`를 부르거나, 컴포넌트 안에 또 다른 컴포넌트를 정의한 경우다. React는 참조가 다르면 다른 컴포넌트로 보고 input을 버리고 새로 만든다.

정의를 파일 맨 위로 빼면 끝난다. `key`에 `Math.random()`처럼 매번 바뀌는 값을 준 경우도 증상이 같다.

# 최신 동향

- **v9 (2026-04-07)**: v8을 건너뛰고 MUI X와 번호를 맞췄다. 오래 deprecated였던 `InputProps`, system props, `GridLegacy`가 실제로 없어졌다.[^v9][^v9blog]
- **MUI X의 가격과 라이선스 변경 (2026-04-08)**: 앱 단위 라이선스가 생기고 가격이 바뀌었다. 기존 v8 라이선스를 갱신하면 옛 조건을 유지한다.[^price]
- **Emotion에서 벗어나려는 방향**: MUI는 다음 major에서 Emotion 의존을 없애고 Tailwind CSS와 잘 맞추는 방안을 살피겠다고 밝혔다. 아직 계획이다.[^v9blog]
- **Material React Table은 멈춰 있다**: 3.2.1(2025년 3월) 뒤로 정식 배포가 없다. 그사이 TanStack Table은 2026년 8월에 9가 나왔다.[^mrtnpm][^tt9] 새로 시작한다면 이 점을 알고 고른다.

# 이어지는 레슨

## 먼저

- [React](react.md): 컴포넌트의 참조가 왜 중요한지, controlled와 uncontrolled

## 다음

- [TanStack Query와 Zustand](tanstack-query-zustand.md): server-side table의 상태를 queryKey에 잇는 방법
- [Vite](vite.md): barrel import가 개발 서버를 느리게 하는 이유
- [Vitest와 Testing Library](vitest-testing-library.md): 역할과 이름으로 화면을 테스트하는 방법
- [jQuery와 Tabulator](jquery-tabulator.md): React 없이 큰 table을 만드는 방법

[^npm]: npm: @mui/material 최신 버전
[^mrtnpm]: npm: material-react-table 최신 버전
[^custom]: Material UI: How to customize
[^theming]: Material UI: Theming
[^components]: Material UI: Themed components
[^bp]: Material UI: Breakpoints
[^spacing]: Material UI: Spacing
[^typo]: Material UI: Typography
[^vars]: Material UI: CSS theme variables
[^dark]: Material UI: Dark mode
[^layers]: Material UI: CSS Layers
[^slots]: Material UI: Overriding component structure
[^bundle]: Material UI: Minimizing bundle size
[^ssr]: Material UI: Server rendering
[^next]: Material UI: Next.js integration
[^a11y]: Material UI: Accessibility conformance report
[^testing]: Material UI: Testing
[^l10n]: Material UI: Localization
[^platform]: Material UI: Supported platforms
[^v7]: Material UI: Upgrade to v7
[^v9]: Material UI: Upgrade to v9
[^v9blog]: MUI: Introducing Material UI and MUI X v9
[^price]: MUI: MUI X 가격과 라이선스 변경 2026
[^license]: MUI X: Licensing
[^picker]: MUI X: Date format and localization
[^gridpage]: MUI X Data Grid: Pagination
[^gridsort]: MUI X Data Grid: Sorting
[^gridvirt]: MUI X Data Grid: Virtualization
[^gridserver]: MUI X Data Grid: Server-side data
[^gridfeat]: MUI X Data Grid: Features
[^emotion]: Emotion: Best Practices
[^mrt]: Material React Table: Installation
[^mrtremote]: Material React Table: Remote data example
[^mrtvirt]: Material React Table: Virtualization guide
[^mrtmemo]: Material React Table: Memoization guide
[^mrtissue]: Material React Table: Support MUI v9 이슈
[^shadcn]: shadcn/ui: Introduction
[^antd]: Ant Design: Introduction
[^antd6]: Ant Design: From v5 to v6
[^tt9]: npm: @tanstack/react-table 최신 버전
