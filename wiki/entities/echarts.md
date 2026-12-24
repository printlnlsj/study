---
type: Entity
title: Apache ECharts
description: option 객체로 차트를 선언하는 JavaScript 라이브러리. setOption의 merge, dataset과 encode, Canvas와 SVG, sampling, resize와 dispose, React에서 쓰기, ECharts 6까지.
tags: [echarts, chart, visualization, javascript, frontend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: echarts.lesson.json
sources:
  - id: api
    resource: https://echarts.apache.org/en/api.html
    title: "ECharts API"
  - id: inst
    resource: https://echarts.apache.org/en/api.html#echartsInstance.setOption
    title: "ECharts API: echartsInstance.setOption"
  - id: option
    resource: https://echarts.apache.org/en/option.html
    title: "ECharts Option 문서"
  - id: line
    resource: https://echarts.apache.org/en/option.html#series-line.sampling
    title: "ECharts Option: series-line.sampling"
  - id: dataset
    resource: https://echarts.apache.org/handbook/en/concepts/dataset/
    title: "ECharts Handbook: Dataset"
  - id: transform
    resource: https://echarts.apache.org/handbook/en/concepts/data-transform/
    title: "ECharts Handbook: Data Transform"
  - id: size
    resource: https://echarts.apache.org/handbook/en/concepts/chart-size/
    title: "ECharts Handbook: Chart Container and Size"
  - id: event
    resource: https://echarts.apache.org/handbook/en/concepts/event/
    title: "ECharts Handbook: Event and Action"
  - id: renderer
    resource: https://echarts.apache.org/handbook/en/best-practices/canvas-vs-svg/
    title: "ECharts Handbook: Canvas vs. SVG"
  - id: import
    resource: https://echarts.apache.org/handbook/en/basics/import/
    title: "ECharts Handbook: Import ECharts"
  - id: security
    resource: https://echarts.apache.org/handbook/en/best-practices/security/
    title: "ECharts Handbook: Security Guidelines"
  - id: cve
    resource: https://github.com/advisories/GHSA-fgmj-fm8m-jvvx
    title: "GitHub Advisory: CVE-2026-45249"
  - id: aria
    resource: https://echarts.apache.org/handbook/en/best-practices/aria/
    title: "ECharts Handbook: Accessibility"
  - id: ssr
    resource: https://echarts.apache.org/handbook/en/how-to/cross-platform/server/
    title: "ECharts Handbook: Server-Side Rendering"
  - id: anim
    resource: https://echarts.apache.org/handbook/en/how-to/animation/transition/
    title: "ECharts Handbook: Data Transition"
  - id: v6
    resource: https://echarts.apache.org/handbook/en/basics/release-note/v6-feature/
    title: "ECharts 6 New Features"
  - id: upgrade
    resource: https://echarts.apache.org/handbook/en/basics/release-note/v6-upgrade-guide/
    title: "ECharts 6 Upgrade Guide"
  - id: change
    resource: https://echarts.apache.org/en/changelog.html
    title: "ECharts Changelog"
  - id: efr
    resource: https://github.com/hustcc/echarts-for-react
    title: "echarts-for-react"
  - id: chartjs
    resource: https://www.chartjs.org/docs/latest/
    title: "Chart.js 문서"
  - id: d3
    resource: https://d3js.org/what-is-d3
    title: "What is D3?"
  - id: recharts
    resource: https://recharts.github.io/en-US/guide
    title: "Recharts Guide"
  - id: plotly
    resource: https://plotly.com/javascript/
    title: "Plotly JavaScript"
---

# 한 줄 정의

Apache ECharts는 축, 데이터, 모양을 적은 option 객체를 넘기면 Canvas나 SVG로 차트를 그려 주는 JavaScript 라이브러리다.

# 핵심 용어

- **option**: 차트의 모든 것을 적은 객체. `setOption()`에 넘긴다.
- **series**: 데이터 한 벌과 그것을 그리는 모양. `bar`, `line`, `pie`가 종류다.
- **component**: 축, legend, tooltip처럼 series가 아닌 부품.
- **dataset**: 여러 series가 함께 쓰는 table 모양 데이터.
- **encode**: dataset의 어느 컬럼을 x축, y축, tooltip에 쓸지 정하는 mapping.
- **replaceMerge**: 이름을 적은 종류만 교체하는 `setOption()` 옵션.
- **notMerge**: 있던 것을 모두 지우고 다시 만드는 `setOption()` 옵션.
- **sampling**: line 차트의 점을 px 수에 맞게 솎는 옵션.
- **dataZoom**: 축의 일부 구간만 확대해 보는 component.
- **dispose**: instance를 없애 메모리를 돌려주는 함수.

# 외워둘 숫자

- SVG 대신 Canvas를 권하는 기준: 데이터 1,000개 초과. 경험에서 나온 값이다[^renderer]
- `large`가 켜지는 기준(`largeThreshold`): scatter 2,000개, bar 400개[^option]
- `progressiveThreshold` 기본값: 3,000개[^option]
- `animationThreshold` 기본값: 2,000개. 넘으면 animation을 끈다[^option]
- bundle 크기: 통째로 약 379KB, 막대와 선만 약 184KB(gzip, 6.1.0을 esbuild로 묶어 잰 값)

# 전체 정리

## 시작하기: 설치와 tree-shaking import

이 레슨은 ECharts 6.1.0으로 확인했다. `npm install echarts`로 설치한다. TypeScript 타입이 함께 들어 있다.

```js
import * as echarts from "echarts/core";
import { BarChart, LineChart } from "echarts/charts";
import { GridComponent, TooltipComponent, LegendComponent } from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";

echarts.use([BarChart, LineChart, GridComponent, TooltipComponent, LegendComponent, CanvasRenderer]);

const chart = echarts.init(document.getElementById("chart"));
chart.setOption({
  tooltip: {},
  xAxis: { type: "category", data: ["1월", "2월", "3월"] },
  yAxis: {},
  series: [{ name: "주문", type: "bar", data: [120, 200, 150] }],
});
```

| import | gzip 크기 |
|---|---|
| `import * as echarts from "echarts"` | 379KB |
| 막대, 선, 부품 셋, Canvas만 | 184KB |

**renderer는 반드시 하나 넣는다.** `echarts/core`에는 들어 있지 않다.[^import] 부품을 빠뜨리면 그 부분만 안 나오고 Console에 고칠 줄이 찍힌다.

```text
[ECharts] Component tooltip is used but not imported.
import { TooltipComponent } from 'echarts/components';
echarts.use([TooltipComponent]);
```

등록하는 코드는 파일 하나에 모은다. 화면마다 `echarts.use()`를 쓰면 무엇이 들어갔는지 알기 어렵다. 첫 화면에 차트가 없으면 `import()`로 늦게 받는다. 묶는 원리는 [Vite](vite.md)에서 다룬다.

## Series 종류와 차트 고르는 기준

종류가 아니라 **질문**에서 시작한다. "무엇을 견주려는가"가 정해지면 차트는 거의 정해진다.

| 질문 | series | 조심할 것 |
|---|---|---|
| 항목끼리 크기를 견준다 | `bar` | 축은 0에서 시작한다. 이름이 길면 가로 막대 |
| 시간에 따라 어떻게 변하나 | `line` | 선은 5개 안팎까지. 넘으면 나눠 그린다 |
| 전체에서 얼마를 차지하나 | `bar` + `stack`, `pie` | `pie`는 조각 5개까지 |
| 두 값이 관계가 있나 | `scatter` | 겹치면 투명도를 준다 |
| 값이 어떻게 퍼져 있나 | `boxplot`, 구간별 `bar` | 평균만 보여주지 않는다 |
| 요일 × 시간처럼 두 축의 밀도 | `heatmap` + `visualMap` | 색은 한 색의 짙기로 |
| 무엇이 어디로 흘러가나 | `sankey`, `graph` | 노드가 많으면 읽을 수 없다 |
| 계층마다 크기 | `treemap`, `sunburst` | 깊이 2~3까지 |

자주 하는 잘못이 셋 있다.

- **y축 둘**: 단위가 다른 두 선을 겹치면 축의 범위에 따라 관계가 있어 보이기도, 없어 보이기도 한다. 위아래로 나눠 그린다.
- **잘린 막대**: 막대는 길이로 읽는다. `yAxis.min`을 9,700으로 두면 9,800과 9,900의 막대가 두 배 차이로 보인다. 작은 변화를 보이려면 `line`과 `scale: true`를 쓴다.
- **3D와 장식**: 값을 읽기 어렵게만 한다.

값이 하나면 차트가 아니라 큰 숫자가 낫다. 정확한 값을 찾아야 하면 표를 쓴다.

## 축, grid, tooltip, legend

```js
const option = {
  grid: { top: 40, right: 16, bottom: 56, left: 16 },
  legend: { bottom: 0 },
  tooltip: { trigger: "axis", valueFormatter: (v) => `${v.toLocaleString("ko-KR")}원` },
  xAxis: { type: "category", data: months },
  yAxis: { type: "value", axisLabel: { formatter: (v) => `${v / 10000}만` } },
  series: [{ name: "매출", type: "bar", data: sales }],
};
```

| 축 `type` | 언제 | 조심할 것 |
|---|---|---|
| `category` | 이름, 월 | 빠진 날짜를 건너뛰고 붙여 그린다 |
| `time` | 날짜와 시각 | 간격이 실제 시간과 맞는다. 빠진 구간이 드러난다 |
| `value` | 숫자 | 기본으로 0을 포함한다. `scale: true`면 포함하지 않는다 |
| `log` | 몇 배씩 차이 나는 값 | 0과 음수는 그릴 수 없다 |

날짜별 데이터에 `category`를 쓰면 12월 2일 다음에 12월 10일이 바로 붙는다. 기록이 끊긴 것이 보이지 않는다.

**tooltip**의 `trigger: "axis"`는 같은 x의 모든 series를 한 번에 보여준다. `"item"`은 가리킨 것 하나만 보여준다. `line`과 `bar`는 `axis`, `pie`와 `scatter`는 `item`이 맞다. tooltip이 카드 밖에서 잘리면 `confine: true`로 차트 안에 가두거나 `appendTo: "body"`를 쓴다.

**grid**는 축과 막대가 놓이는 네모다. 차트의 여백은 여기서 고친다. 6.0부터 축 이름이 화면 밖으로 나가지 않게 자동으로 맞춘다.[^upgrade]

## Formatter와 XSS

**formatter**는 값을 글자로 바꾸는 옵션이다. 문자열 template과 함수, 두 가지로 쓴다.

```js
import { format } from "echarts/core";

tooltip: {
  formatter: (p) => `<b>${format.encodeHTML(p.name)}</b><br>${p.value.toLocaleString("ko-KR")}건`,
}
```

tooltip은 Canvas가 아니라 **HTML 요소**다. 함수가 돌려준 문자열은 그대로 HTML로 들어간다. 이름이 `<img src=x>`인 상품으로 돌려 봤다.

| 쓴 것 | `<img>`가 생겼나 |
|---|---|
| 기본 tooltip | 아니다. escape된다 |
| `formatter: "{b}: {c}"` | 아니다 |
| `valueFormatter: (v) => …` | 아니다 |
| `formatter: (p) => "<b>" + p.name + "</b>"` | **생긴다. XSS다** |
| 위 함수에 `encodeHTML()` | 아니다 |

그래서 순서는 이렇다. 단위만 붙이려면 `valueFormatter`를 쓴다. 모양을 바꿔야 할 때만 함수를 쓰고, 데이터에서 온 값은 모두 `encodeHTML()`로 감싼다.[^security]

축과 label의 formatter는 Canvas에 글자로 그려져서 안전하다. 조심할 곳이 더 있다. `title.link`는 받은 URL을 그대로 쓴다. `http`와 `https`만 허용한다. 6.1.0 아래에서는 `lines` series의 **기본** tooltip에도 XSS 취약점이 있었다.[^cve]

## Data Transform, 빈 값, 숫자 형식

서버가 준 row를 그대로 두고 화면에서 거르거나 정렬할 때는 **transform**을 쓴다. dataset에서 새 dataset을 만드는 기능이다.[^transform]

```js
dataset: [
  { source: rows },
  { transform: { type: "filter", config: { dimension: "status", value: "PAID" } } },
  { transform: { type: "sort", config: { dimension: "amount", order: "desc" } } },
],
series: [{ type: "bar", datasetIndex: 1, encode: { x: "month", y: "amount" } }],
```

기본으로 들어 있는 것은 `filter`와 `sort`다. transform의 입력은 `fromDatasetIndex`로 고르고, 생략하면 첫 dataset이다. 위에서 정렬은 걸러진 것이 아니라 **원본**에 적용된다. 합계와 묶기는 서버나 JavaScript에서 한다.

| 넣은 값 | 그려지는 것 |
|---|---|
| `0` | 0에 점을 찍는다 |
| `null`, `"-"` | 비운다. `line`은 거기서 끊긴다 |
| `connectNulls: true` | 빈 곳을 건너 잇는다 |

기록이 없는 것을 0으로 바꾸면 "그날 매출이 0원"이라는 거짓말이 된다. 거꾸로 주문이 없던 날은 0이 맞다. 서버의 `GROUP BY`는 주문이 없는 날의 row를 아예 주지 않으므로 날짜를 채워 넣는다. [SQL](sql.md)에서 다룬다.

화면용으로 꾸민 문자열(`"12,000원"`)을 데이터로 넣지 않는다. 값은 숫자로 두고 formatter로 꾸민다.

## Event, action, connect

차트를 누르면 상세 화면으로 가는 기능은 `on()`으로 만든다.[^event]

```js
chart.on("click", { seriesName: "주문" }, (p) => {
  openOrders({ month: p.name });
});

chart.dispatchAction({ type: "highlight", seriesIndex: 0, dataIndex: 2 });
```

| 이름 | 하는 일 |
|---|---|
| `on("click", query, handler)` | `query`에 맞는 것만 받는다. `"series.line"`처럼 써도 된다 |
| `on("legendselectchanged")` | legend를 껐다 켰을 때. `p.selected`에 상태가 온다 |
| `on("datazoom")` | 확대 구간이 바뀔 때 |
| `on("finished")` | 다 그렸을 때. 이미지로 내보내기 좋은 때다 |
| `dispatchAction()` | 코드에서 highlight, tooltip, 확대를 일으킨다 |
| `getZr().on("click")` | 막대가 없는 빈 곳의 click |

`on()`을 다시 부르면 handler가 하나 더 붙는다. React에서 render마다 붙이지 않게 하고, 바꿀 때는 `off()`로 먼저 뗀다.

**connect**는 여러 차트의 tooltip과 확대를 함께 움직이게 한다. CPU와 메모리 차트를 위아래로 두고 같은 시각을 볼 때 쓴다.

```js
cpuChart.group = "server";
memoryChart.group = "server";
echarts.connect("server");
```

click으로만 갈 수 있는 화면은 keyboard 사용자가 갈 수 없다. 같은 링크를 표나 버튼으로도 둔다.

## 지도: geo와 map

ECharts에는 지도 데이터가 들어 있지 않다. 구역의 경계가 적힌 **GeoJSON**을 받아 등록한다.

```js
const geoJSON = await fetch("/maps/korea-sido.json").then((r) => r.json());
echarts.registerMap("korea", { geoJSON });

chart.setOption({
  visualMap: { min: 0, max: 1000, left: 0 },
  series: [{ type: "map", map: "korea", data: [{ name: "서울특별시", value: 820 }] }],
});
```

| 쓰는 것 | 언제 |
|---|---|
| `series: map` + `visualMap` | 구역마다 값을 색으로 칠한다 |
| `geo` + `scatter` | 위도와 경도에 점을 찍는다 |
| `geo` + `lines` | 출발지에서 도착지로 선을 긋는다 |
| `registerMap(…, { svg })` | 매장 평면도, 좌석처럼 SVG 그림 위에 올린다 |

잇는 열쇠는 GeoJSON의 `properties.name`이다. 데이터의 이름과 **글자까지 같아야** 한다. 지도에 `강원특별자치도`가 있는데 데이터에 `강원도`라고 쓰면 오류 없이 그 구역만 색이 없다. 이름이 바뀌는 일이 있으니 `nameProperty`로 행정구역 코드 컬럼을 골라 잇는 편이 안전하다. 그때 화면의 이름은 label의 formatter로 따로 보여준다.

- 원본 경계 파일은 수십 MB인 경우가 많다. 웹용으로 단순화한 것을 쓴다.
- 지도 데이터의 라이선스와 출처 표시를 확인한다.
- 넓은 구역이 커 보이는 착시가 있다. 인구로 나눈 값을 칠한다.
- 도로와 건물이 보여야 하면 ECharts가 아니라 지도 서비스를 쓴다.

## Theme, dark mode, 한글 글꼴

**theme**은 색과 글꼴의 기본값을 모은 객체다. 차트마다 색을 적지 않고 여기에 한 번 적는다.

```js
import langKO from "echarts/i18n/langKO-obj.js";

echarts.registerTheme("shop", {
  color: ["#4f6bed", "#1f9d8f", "#e0793d", "#8a63d2"],
  textStyle: { fontFamily: 'Pretendard, "Noto Sans KR", sans-serif' },
});
echarts.registerLocale("KO", langKO);

const chart = echarts.init(dom, "shop", { locale: "KO" });
```

| 할 일 | 방법 |
|---|---|
| dark mode로 바꾸기 | `chart.setTheme("dark")`. 6.0부터 instance를 다시 만들지 않아도 된다[^v6] |
| 시스템 설정 따르기 | `matchMedia("(prefers-color-scheme: dark)")`의 `change`에서 `setTheme()` |
| 축의 날짜를 한국어로 | `locale: "KO"`. `Dec`가 `12월`로 나온다 |

`setTheme()`에는 함정이 있다. **마지막으로 넘긴 option만 남는다.** 제목을 넣고, 따로 series를 넣은 뒤 theme을 바꾸면 제목이 사라진다. 그래서 option 전체를 `notMerge: true`로 넘기는 습관이 필요하다.[^api]

Canvas는 CSS를 물려받지 않는다. 페이지의 글꼴을 바꿔도 차트는 `sans-serif`로 남는다. `textStyle.fontFamily`에 직접 적는다. web font가 늦게 오면 이미 그린 글자는 바뀌지 않는다. `await document.fonts.ready` 뒤에 그리거나 다시 그린다.

## Animation, 실시간 갱신, 문제 찾기

`setOption()`을 다시 부르면 앞 데이터와 견줘서 바뀐 것만 움직인다. 짝은 데이터의 `name`으로 찾는다.[^anim] 처음 그릴 때는 `animationDuration`, 바뀔 때는 `animationDurationUpdate`를 쓴다. 자주 갱신하는 차트와 이미지로 뽑는 차트에서는 `animation: false`로 끈다. 사용자가 움직임을 줄이도록 설정했으면(`prefers-reduced-motion`) 따라 준다.

실시간 차트는 배열이 끝없이 자라지 않게 한다.

```js
points.push([Date.now(), value]);
if (points.length > 600) points.shift();
chart.setOption({ series: [{ id: "cpu", data: points }] }, { lazyUpdate: true });
```

`lazyUpdate`는 다음 frame에 한 번만 그리게 한다. 1초에 수십 번 들어오면 모아서 1초에 한두 번만 그린다.

| 보이는 것 | 볼 곳 |
|---|---|
| 아무것도 없다 | `<div>`의 높이가 0인가. 부품을 `use()`했나 |
| 축만 있고 막대가 없다 | `encode`의 컬럼 이름, 값이 숫자인지 |
| 옛 series가 남는다 | merge다. `replaceMerge`나 `notMerge` |
| `xAxis "0" not found` | `notMerge`에 일부만 넘겼거나 축을 빠뜨렸다 |
| 탭을 오갈수록 느려진다 | `dispose()`를 빠뜨렸다 |
| 오른쪽이 잘린다 | `resize()`를 부르지 않았다 |

test에서는 Canvas 픽셀을 보지 않는다. option을 만드는 함수를 따로 빼서 그 결과를 확인한다. [Vitest와 Testing Library](vitest-testing-library.md)에서 이어진다.

## 접근성: aria와 decal

Canvas 차트는 screen reader에게 **빈 그림**이다. `aria`를 켜면 ECharts가 설명을 만들어 붙인다. 기본은 꺼져 있고, 골라 import할 때는 `AriaComponent`가 필요하다.[^aria]

```js
aria: { enabled: true, decal: { show: true } }
```

켜면 `<div>`에 `role="img"`와 `aria-label`이 붙는다. 돌려 보면 이렇게 나온다(줄인 예시).

```text
This is a chart about "월별 주문" with type Bar chart named 주문. The data is as follows: …
```

자동 설명은 값을 줄줄이 읽는다. 점이 많으면 쓸모가 없다. `aria.label.description`에 **결론**을 직접 적는다. "2월 주문이 200건으로 가장 많다"가 값 30개보다 낫다.

| 문제 | 할 일 |
|---|---|
| 색을 구분하기 어렵다 | **decal**(빗금 같은 무늬)을 켠다. 선은 모양을 다르게 하고 이름을 선 끝에 적는다 |
| screen reader를 쓴다 | 차트 아래에 같은 데이터의 표를 둔다. 접어 두어도 된다 |
| 마우스를 쓰지 않는다 | tooltip에만 있는 정보를 두지 않는다 |
| 글자가 작거나 흐리다 | 12px 이상, 배경과의 명암비 4.5:1 이상 |

빨강과 초록으로만 좋고 나쁨을 나누지 않는다. 글자나 화살표를 함께 쓴다. 표를 함께 두는 것이 가장 확실하고, 값을 복사하려는 사람에게도 좋다.

## Server-side rendering과 이미지 내보내기

메일, PDF, 첫 화면처럼 JavaScript가 돌지 않는 곳에는 서버에서 그린다. 5.3부터 브라우저 없이 Node.js에서 SVG 문자열을 만든다.[^ssr]

```js
import * as echarts from "echarts";

const chart = echarts.init(null, null, { renderer: "svg", ssr: true, width: 400, height: 300 });
chart.setOption({ animation: false, title: { text: "월별 주문" }, /* 축과 series */ });
const svg = chart.renderToSVGString();
chart.dispose();
```

막대 3개짜리 차트가 3KB쯤 나왔다. `<div>`가 없으니 **폭과 높이를 꼭 넘긴다**. `dispose()`를 빠뜨리면 요청마다 instance가 쌓여 서버의 메모리가 샌다.

| 할 일 | 방법 |
|---|---|
| 사용자가 이미지로 저장 | `toolbox.feature.saveAsImage` |
| 코드에서 이미지 얻기 | `getDataURL({ pixelRatio: 2, backgroundColor: "#fff" })` |
| 서버에서 PNG | Canvas 구현(node-canvas)을 넘겨 그린다 |
| Excel이나 PDF에 넣기 | PNG로 만들어 넣는다 |

`getDataURL()`의 형식은 renderer를 따른다. Canvas면 PNG와 JPG, SVG면 SVG다. `finished` event 뒤에 불러야 덜 그려진 그림이 나오지 않는다. `backgroundColor`를 적지 않으면 배경이 투명해서 어두운 화면에 붙였을 때 글자가 안 보일 수 있다.

서버에 한글 글꼴이 없으면 PNG의 한글이 네모로 나온다. container image에 글꼴을 넣는다. SVG는 **보는 쪽**의 글꼴을 쓴다.

React SSR(Next.js)에서는 `echarts.init()`이 Effect 안에 있으니 서버에서 돌지 않는다. 차트 자리의 높이를 미리 잡아 두면 화면이 밀리지 않는다.

## Chart.js, D3, Recharts, Plotly와 비교

| | 그리는 방식 | 쓰는 방식 | 알맞은 곳 | 라이선스 |
|---|---|---|---|---|
| ECharts 6 | Canvas, SVG | option 객체 | 종류가 많은 dashboard, 큰 데이터 | Apache-2.0 |
| Chart.js 4 | Canvas | 설정 객체 | 기본 차트 몇 개[^chartjs] | MIT |
| Recharts 3 | SVG | React Component | React 화면의 작은 차트[^recharts] | MIT |
| D3 7 | 주로 SVG | 저수준 함수 | 세상에 없는 모양[^d3] | ISC |
| Plotly.js 4 | SVG, WebGL | data와 layout 객체 | 분석, 3D, Python과 함께[^plotly] | MIT |

고르는 질문은 넷이다.

1. **점이 몇 개인가.** 수천 개를 넘으면 Canvas나 WebGL이 필요하다.
2. **어떤 모양이 필요한가.** 기본 셋이면 작은 것, 지도와 sankey까지면 ECharts다.
3. **어떻게 쓰고 싶은가.** JSX로 조립하고 싶으면 Recharts, 서버가 설정을 만들어 주면 option 객체가 편하다.
4. **얼마나 바꿔야 하는가.** 디자인이 정해진 모양을 그대로 만들어야 하면 D3다. 만드는 시간은 가장 오래 걸린다.

내부 직원이 보는 분석 화면이라면 직접 만들지 않는 것도 답이다. [Superset](superset.md)은 SQL만으로 dashboard를 만들고, 그 안에서 ECharts로 그린다. Python으로 분석하는 사람이 만든다면 [Streamlit과 Plotly](streamlit-plotly.md)가 빠르다.

React에서 ECharts를 쓸 때는 직접 감싸거나 `echarts-for-react`를 쓴다. 이 wrapper는 3.1에서 `echarts` 6까지 받는다.[^efr] option을 깊이 견주므로 큰 데이터를 넣으면 비교 비용이 든다.

## ECharts 6 변화와 upgrade

ECharts 6.0은 2025년 7월 30일에 나왔다.[^change] API는 대부분 그대로다. 달라지는 것은 **모습**이다.

| 바뀐 것 | 되돌리는 법 |
|---|---|
| 기본 색과 여백, legend가 아래로 | `import "echarts/theme/v5"` 뒤 `init(dom, "v5")` |
| 축 이름이 밖으로 나가지 않게 자동으로 맞춘다 | `grid.outerBoundsMode: "none"` |
| 축 이름과 label이 겹치지 않게 옮긴다 | `nameMoveOverlap: false` |
| rich text가 일반 label의 글꼴을 물려받는다 | `richInheritPlainLabel: false` |

6.1.0에서 바뀐 것도 있다.[^change] `bar`가 grid 밖으로 나가지 않게 됐고(`containShape: false`로 되돌린다), `valueFormatter`의 두 번째 인자가 확대로 걸러지기 전의 번호가 됐다.

올리는 순서는 이렇다.

1. 주요 차트의 screenshot을 먼저 찍어 둔다.
2. `v5` theme을 켠 채로 6.1로 올린다. 동작 문제와 모습 문제를 나눠 보기 위해서다.
3. screenshot을 견주고, 잘린 글자와 legend 위치를 고친다.
4. 화면 하나씩 새 theme으로 바꾼다.

새로 생긴 것 중 실무에서 쓸 만한 것은 `setTheme()`, 큰 값 하나 때문에 나머지가 납작해질 때 쓰는 **broken axis**(`yAxis.breaks`), 겹친 점을 흩는 **jitter**, 표처럼 차트를 배열하는 **matrix** 좌표계다.[^v6] 축을 끊으면 막대의 길이를 더는 견줄 수 없으니 끊었다는 표시를 꼭 남긴다.

## 더 깊이

- **Option 전체 목록**: 모든 옵션과 기본값. 옆에서 바로 바꿔 볼 수 있다. [공식 문서](https://echarts.apache.org/en/option.html)
- **예제 모음**: 비슷한 것을 찾아 고치는 것이 가장 빠르다. [공식 예제](https://echarts.apache.org/examples/en/index.html)
- **Custom series**: `renderItem`으로 직접 그린다. 6.0부터 등록해서 다시 쓸 수 있다. [공식 저장소](https://github.com/apache/echarts-custom-series)
- **Rich text**: label 안에서 글자마다 다른 모양을 준다. [공식 문서](https://echarts.apache.org/handbook/en/how-to/label/rich-text/)
- **visualMap**: 값을 색과 크기로 바꾼다. [공식 문서](https://echarts.apache.org/handbook/en/concepts/visual-map/)
- **ECharts GL**: 3D와 WebGL 차트. [공식 저장소](https://github.com/ecomfe/echarts-gl)
- **Theme Builder**: 화면에서 색을 고르고 theme 파일로 받는다. [공식 도구](https://echarts.apache.org/en/theme-builder.html)

# 면접 질문

## `setOption()`을 다시 불렀는데 옛 데이터가 남는 이유는요?

`setOption()`의 기본 동작이 교체가 아니라 merge이기 때문이다. 새 option에 있는 series는 고치지만, 없는 series는 지우지 않는다. 빈 배열을 넘겨도 지워지지 않는다.[^inst]

series만 교체하려면 `replaceMerge: ["series"]`를 쓴다. 전체를 새로 만들려면 `notMerge: true`에 option 전체를 넘긴다. 앞의 것은 사용자가 확대한 구간과 끈 legend를 지켜 주고, 뒤의 것은 단순한 대신 처음으로 돌아간다.

## 10만 개가 넘는 점을 어떻게 그리나요?

먼저 줄일 수 있는지 본다. 차트의 폭이 600px이면 점 10만 개는 어차피 겹친다. 서버에서 시간 구간마다 집계해 보내고, 사용자가 확대하면 그 구간만 더 촘촘하게 다시 받는다.

받은 뒤에도 많으면 line 차트에 `sampling: "lttb"`를 켠다. 튀는 값이 중요하면 `average`는 피한다. 모든 점을 그려야 하는 scatter라면 Canvas renderer에 `large`를 켜고, 화면이 멈추면 `progressive`로 나눠 그린다.[^option]

## Canvas와 SVG는 어떻게 다르고 언제 무엇을 쓰나요?

Canvas는 픽셀을 칠하고, SVG는 점과 막대마다 DOM 요소를 만든다. 그래서 점이 많으면 Canvas가 빠르다. SVG는 확대해도 선명하고, 메모리를 적게 쓰고, 서버에서 문자열로 만들 수 있다.

ECharts 문서는 1,000개를 넘으면 Canvas를 권한다.[^renderer] 메일이나 PDF에 넣는 차트와, 한 화면에 작은 차트를 많이 띄우는 경우에는 SVG를 고른다.

## React에서 ECharts를 쓸 때 조심할 것은요?

DOM의 주인을 나눈다. React는 `<div>`만 만들고 그 안은 ECharts가 맡는다. `init()`과 `dispose()`를 한 Effect에, `setOption()`을 다른 Effect에 둔다. cleanup에서 `dispose()`를 빠뜨리면 화면을 오갈 때마다 instance가 쌓여 memory leak이 된다.

`option`은 `useMemo`로 만들어 필요할 때만 다시 그린다. 크기는 `window`의 resize가 아니라 `ResizeObserver`로 본다. 사이드바를 접는 것처럼 창은 그대로인데 `<div>`만 바뀌는 경우가 있기 때문이다.[^size]

## 차트에서도 XSS가 생길 수 있나요?

생긴다. ECharts의 tooltip은 HTML 요소라서, formatter 함수가 돌려준 문자열이 HTML로 들어간다. 상품명처럼 사용자가 쓴 값을 그대로 이어 붙이면 뚫린다.[^security]

값은 `echarts.format.encodeHTML()`로 escape하고, 단위만 붙일 때는 `valueFormatter`를 쓴다. 기본 tooltip은 escape하지만 6.1.0 아래의 `lines` series에는 빠진 곳이 있었다.[^cve] 그래서 버전도 함께 올린다.

# 최신 동향

- **ECharts 6.0(2025년 7월 30일)**: 기본 theme이 바뀌었다. 실행 중에 theme을 바꾸는 `setTheme()`, broken axis, chord 차트, matrix 좌표계가 들어왔다.[^v6]
- **ECharts 6.1(2026년 5월 19일)**: 축의 범위를 정하는 `dataMin`과 `dataMax`가 생겼고, 막대가 grid 밖으로 나가지 않게 바뀌었다.[^change]
- **CVE-2026-45249(2026년 5월)**: `lines` series의 기본 tooltip에서 이름이 escape되지 않는 XSS 취약점이다. 6.1.0에서 고쳤다.[^cve]
- **Security Guidelines**: 공식 Handbook이 어떤 옵션이 HTML과 URL을 그대로 받는지 표로 정리했다. 차트 코드를 리뷰할 때 확인 목록으로 쓰기 좋다.[^security]

# 이어지는 레슨

## 먼저

- [JavaScript](javascript.md): 객체, event, DOM

## 다음

- [React](react.md): Effect와 cleanup, `useMemo`
- [Streamlit과 Plotly](streamlit-plotly.md): Python만으로 차트 화면 만들기
- [Superset](superset.md): 코드 없이 dashboard를 만드는 도구
- [SQL](sql.md): 차트에 넣을 값을 `GROUP BY`로 집계하기

[^api]: ECharts API
[^inst]: ECharts API: echartsInstance.setOption
[^option]: ECharts Option 문서
[^line]: ECharts Option: series-line.sampling
[^dataset]: ECharts Handbook: Dataset
[^transform]: ECharts Handbook: Data Transform
[^size]: ECharts Handbook: Chart Container and Size
[^event]: ECharts Handbook: Event and Action
[^renderer]: ECharts Handbook: Canvas vs. SVG
[^import]: ECharts Handbook: Import ECharts
[^security]: ECharts Handbook: Security Guidelines
[^cve]: GitHub Advisory: CVE-2026-45249
[^aria]: ECharts Handbook: Accessibility
[^ssr]: ECharts Handbook: Server-Side Rendering
[^anim]: ECharts Handbook: Data Transition
[^v6]: ECharts 6 New Features
[^upgrade]: ECharts 6 Upgrade Guide
[^change]: ECharts Changelog
[^efr]: echarts-for-react
[^chartjs]: Chart.js 문서
[^d3]: What is D3?
[^recharts]: Recharts Guide
[^plotly]: Plotly JavaScript
