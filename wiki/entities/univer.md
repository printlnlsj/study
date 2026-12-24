---
type: Entity
title: 웹 스프레드시트 (Univer, ExcelJS)
description: 브라우저에서 Excel처럼 편집하게 만드는 방법. Canvas rendering, snapshot과 Mutation, Formula engine, xlsx 변환과 손실, 저장과 동시 편집, 라이선스 경계까지.
tags: [univer, exceljs, spreadsheet, frontend, react]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: univer.lesson.json
sources:
  - id: quick
    resource: https://docs.univer.ai/guides/sheets/getting-started/quickstart
    title: "Univer 문서: Quick start"
  - id: react
    resource: https://docs.univer.ai/guides/sheets/getting-started/integrations/react
    title: "Univer 문서: React"
  - id: worker
    resource: https://docs.univer.ai/guides/sheets/getting-started/worker
    title: "Univer 문서: Web Workers"
  - id: node
    resource: https://docs.univer.ai/guides/sheets/getting-started/node
    title: "Univer 문서: Node.js"
  - id: wbdata
    resource: https://docs.univer.ai/guides/sheets/model/workbook-data
    title: "Univer 문서: Workbook data"
  - id: cell
    resource: https://docs.univer.ai/guides/sheets/model/cell-data
    title: "Univer 문서: Cell data"
  - id: formula
    resource: https://docs.univer.ai/guides/sheets/features/core/formula
    title: "Univer 문서: Formula"
  - id: perm
    resource: https://docs.univer.ai/guides/sheets/features/core/permission
    title: "Univer 문서: Permission"
  - id: api
    resource: https://docs.univer.ai/guides/sheets/features/core/general-api
    title: "Univer 문서: General API"
  - id: dv
    resource: https://docs.univer.ai/guides/sheets/features/data-validation
    title: "Univer 문서: Data validation"
  - id: imex
    resource: https://docs.univer.ai/guides/sheets/features/import-export
    title: "Univer 문서: Import and export"
  - id: exch
    resource: https://docs.univer.ai/server/import-export
    title: "Univer 문서: Server import and export"
  - id: collab
    resource: https://docs.univer.ai/server/collaboration/modules
    title: "Univer 문서: Collaboration modules"
  - id: lic
    resource: https://docs.univer.ai/server/license
    title: "Univer 문서: License"
  - id: price
    resource: https://univer.ai/pricing
    title: "Univer: Pricing"
  - id: arch
    resource: https://docs.univer.ai/blog/univer
    title: "Univer 블로그: Architecture"
  - id: ot
    resource: https://docs.univer.ai/blog/ot
    title: "Univer 블로그: OT"
  - id: render
    resource: https://docs.univer.ai/blog/rendering
    title: "Univer 블로그: Rendering"
  - id: feng
    resource: https://docs.univer.ai/blog/formula
    title: "Univer 블로그: Formula engine"
  - id: v1
    resource: https://docs.univer.ai/blog/univer-1-0
    title: "Univer 블로그: Univer 1.0"
  - id: rel
    resource: https://github.com/dream-num/univer/releases/tag/v1.7.0
    title: "Univer v1.7.0 릴리스 노트"
  - id: exceljs
    resource: https://github.com/exceljs/exceljs
    title: "ExcelJS README"
  - id: exceljsbug
    resource: https://github.com/exceljs/exceljs/issues/2591
    title: "ExcelJS issue 2591"
  - id: inj
    resource: https://owasp.org/www-community/attacks/CSV_Injection
    title: "OWASP: CSV Injection"
  - id: hot
    resource: https://handsontable.com/docs/javascript-data-grid/software-license/
    title: "Handsontable: Software license"
  - id: ag
    resource: https://www.ag-grid.com/javascript-data-grid/community-vs-enterprise/
    title: "AG Grid: Community vs Enterprise"
  - id: sheetjs
    resource: https://docs.sheetjs.com/docs/getting-started/installation/nodejs
    title: "SheetJS 문서: Node.js 설치"
  - id: sheetpro
    resource: https://sheetjs.com/pro/
    title: "SheetJS Pro"
  - id: lucky
    resource: https://github.com/dream-num/Luckysheet
    title: "Luckysheet 저장소"
  - id: limits
    resource: https://support.microsoft.com/en-us/office/excel-specifications-and-limits-1672b34d-7043-467e-8e27-269d656771c3
    title: "Microsoft: Excel specifications and limits"
  - id: yjs
    resource: https://github.com/yjs/yjs
    title: "Yjs README"
---

# 한 줄 정의

웹 스프레드시트는 workbook 데이터(snapshot), Formula engine, Canvas rendering을 합쳐 브라우저에서 Excel처럼 편집하게 하는 화면이고, Univer는 이것을 만드는 오픈 소스 SDK, ExcelJS는 xlsx 파일을 읽고 쓰는 라이브러리다.

# 핵심 용어

- **Snapshot**: workbook 전체를 담은 JSON. 저장하고 불러오는 단위다.
- **Command**: 사용자의 동작. 권한을 확인하고 Mutation을 만든다.
- **Mutation**: snapshot을 바꾸는 가장 작은 단위. 저장과 동시 편집의 재료다.
- **Facade API**: 앱 코드가 쓰는 바깥쪽 API. `univerAPI`로 부른다.
- **Plugin과 Preset**: plugin은 기능 하나, preset은 plugin 여러 개를 설정까지 묶은 것.
- **Formula Engine**: 수식을 parsing하고 cell 사이의 의존 관계를 따라 계산하는 부분.
- **Canvas Rendering**: `<canvas>`에 보이는 cell만 직접 그리는 방식.
- **OT(Operational Transformation)**: 이미 적용된 편집에 맞춰 늦게 온 편집을 변환하는 동시 편집 방법.
- **Formula Injection**: `=`로 시작하는 입력이 Excel에서 수식으로 실행되게 하는 공격.

# 외워둘 숫자

- 확인한 버전: Univer 1.7.0(2026-12-23)[^rel], ExcelJS 4.4.0(2023-10-19)[^exceljs]
- cell type `t`: 1 문자열, 2 숫자, 3 boolean, 4 강제 텍스트[^cell]
- 새 시트의 기본 크기: 1,000 row × 20 컬럼[^wbdata]
- Excel 시트의 최대 크기: 1,048,576 row × 16,384 컬럼[^limits]
- 직접 잰 값: 20만 cell(숫자) snapshot 4.5MB, cell 1개의 Mutation 155 byte
- Univer Pro 무료 범위: 동시 편집 커넥션 3개, 워터마크 없는 export 월 10회(개발과 테스트용)[^price]

# 전체 정리

## 시작하기: Preset과 첫 화면

```bash
npm install @univerjs/presets @univerjs/preset-sheets-core
```

```ts
import { UniverSheetsCorePreset } from '@univerjs/preset-sheets-core'
import enUS from '@univerjs/preset-sheets-core/locales/en-US'
import { createUniver, LocaleType, mergeLocales } from '@univerjs/presets'
import '@univerjs/preset-sheets-core/lib/index.css'

const { univer, univerAPI } = createUniver({
  locale: LocaleType.EN_US,
  locales: { [LocaleType.EN_US]: mergeLocales(enUS) },
  presets: [UniverSheetsCorePreset({ container: 'app' })],
})
univerAPI.createWorkbook({ name: '주문' })
```

`container`는 element의 id나 element다. **높이를 CSS로 정해야** 화면이 나온다. 빈 화면이면 이것부터 본다.

`@univerjs/`로 시작하는 패키지는 버전을 모두 같게 맞춘다.[^quick] 버전이 섞이거나 같은 plugin을 두 번 등록하면 기능이 깨질 수 있다. `package.json`에 `^` 없이 고정하고 한꺼번에 올린다.

서버나 test에서는 화면 없이 Node.js로도 돈다. 이때는 UI plugin을 빼고 core, formula, sheets plugin만 등록한다.[^node] 이 레슨의 실행 결과는 모두 이 방법으로 얻었다. ExcelJS는 `npm install exceljs`로 따로 설치한다.

## Univer 구조: Plugin, Service, Lifecycle

Univer는 작은 core 위에 plugin을 얹는 구조다. 문서 하나를 **unit**이라고 부르고, 화면 하나에 workbook unit을 여러 개 열 수 있다.

| 층 | 맡는 일 |
|---|---|
| View | Canvas와 React UI |
| Controller | 화면 이벤트를 Command로 바꾼다 |
| Command | 동작을 실행한다. Mutation을 만든다 |
| Service | 선택 영역, 권한, 수식처럼 여러 곳이 쓰는 기능 |
| Model | snapshot 데이터 |

Command에는 세 종류가 있다.[^arch] type 0 `COMMAND`는 비즈니스 로직이고 비동기도 된다. type 1 `OPERATION`은 스크롤, 선택처럼 저장하지 않는 상태다. type 2 `MUTATION`은 snapshot을 바꾸고 동기로 실행된다. **저장할 것은 type 2뿐이다.**

plugin은 Starting → Ready → Rendered → Steady 순서의 lifecycle을 거친다. 화면이 그려진 뒤 실행할 코드는 Rendered 이후에 둔다.

preset으로 시작하고, bundle 크기를 줄이거나 기능을 빼야 할 때 plugin을 하나씩 등록하는 방식으로 바꾼다. 처음부터 plugin mode로 가면 등록 순서와 locale을 모두 직접 챙겨야 한다.

## React에 붙이기와 dispose

공식 문서가 권하는 방법은 effect마다 자식 `div`를 새로 만들고, 정리를 `queueMicrotask`로 미루는 것이다.[^react]

```tsx
useEffect(() => {
  const container = document.createElement('div')
  container.style.height = '100%'
  hostRef.current!.append(container)
  const { univer, univerAPI } = createUniver({ /* 위와 같다 */ presets: [UniverSheetsCorePreset({ container })] })
  univerAPI.createWorkbook(snapshot)
  return () => queueMicrotask(() => { univer.dispose(); container.remove() })
}, [])
```

- **StrictMode**는 개발 중에 effect를 두 번 실행한다. `div`를 새로 만들지 않으면 앞의 정리가 뒤의 화면을 지운다.
- Univer 안에도 React root가 있다. 바깥 React가 unmount하는 도중에 `dispose()`를 바로 부르면 경고가 난다.
- `dispose()`를 빼먹으면 Canvas, 이벤트 listener, Worker가 남아 화면을 옮길 때마다 메모리가 는다.
- 문서만 바꿀 때는 전체를 지우지 않고 `univerAPI.disposeUnit(id)`로 workbook만 닫는다.

snapshot을 React state에 넣고 변경마다 다시 만들면 안 된다. 편집 중인 데이터의 주인은 Univer다. React는 저장 상태, 권한 같은 바깥 정보만 갖는다. effect와 cleanup의 원리는 [React](react.md)에서 다룬다.

## Snapshot 구조와 cell

`wb.save()`가 돌려주는 JSON의 주요 field다.[^wbdata]

| field | 내용 |
|---|---|
| `id`, `name`, `appVersion` | 문서 정보. `appVersion`은 migration 판단에 쓴다 |
| `sheetOrder` | 시트 순서 |
| `sheets[id].cellData` | `{ row: { 컬럼: { v, f, t, s } } }`, 0부터 시작 |
| `sheets[id].mergeData` | 합쳐진 영역 목록 |
| `styles` | style id → 내용. cell은 id만 갖는다 |
| `resources` | data validation 같은 plugin 데이터 |

cell은 `v`(값), `f`(수식), `t`(type), `s`(style)를 갖는다. 문자열을 넣을 때 앞의 0이 사라지고 날짜로 바뀌는 문제는 단계에서 봤다. 코드로 넣을 때는 `t`를 지정한다.

`save()`가 돌려준 객체를 고쳐도 화면은 바뀌지 않는다. 직접 확인했을 때 A1의 값이 그대로였다. 바꾸려면 Facade API나 Command를 쓴다.

서버가 snapshot을 읽어 합계를 쓸 때는 수식 cell의 `v`가 최신인지 확신할 수 없다. 금액처럼 중요한 값은 **원본 값으로 서버에서 다시 계산**한다. 브라우저가 보낸 JSON은 사용자가 바꿀 수 있는 입력이다.

## 수식과 Custom Function

Formula engine은 수식을 token으로 나누고(Lexer), AST로 만들고(Parser), 계산한다(Interpreter). 어떤 cell이 어떤 cell을 쓰는지 의존 관계를 만들어 두고 **바뀐 것에 영향받는 cell만** 다시 계산한다.[^feng]

| `CalculationMode` | 문서를 열 때 |
|---|---|
| `WHEN_EMPTY` (기본값) | `v`가 없는 수식만 계산 |
| `FORCED` | 모두 다시 계산 |
| `NO_CALCULATION` | 계산하지 않음 |

기본값은 큰 파일을 빨리 여는 대신 저장된 값을 믿는다. 서버가 데이터를 바꿨으면 수식의 `v`를 지우거나 `FORCED`를 쓴다.

업무용 함수는 직접 등록한다.[^formula]

```js
univerAPI.getFormula().registerFunction('VAT', x => Math.round(x * 1.1), '부가세 포함')
sheet.getRange('F1').setFormula('=VAT(1000)')   // 계산 후 1100
```

등록한 함수는 **그 앱 안에서만** 존재한다. xlsx로 내보내 Excel에서 열면 모르는 함수다. export할 문서라면 결과를 값으로 바꾸거나 기본 함수로 쓴다.

계산은 비동기다. `setValue()` 바로 다음 줄에서 수식 결과를 읽으면 옛 값이 나올 수 있다. 수식이 많으면 `workerURL`을 줘서 Web Worker에서 계산하고 화면이 멈추지 않게 한다.[^worker]

## 서식, Merge, Data Validation

| 할 일 | Facade API |
|---|---|
| 숫자 형식 | `range.setNumberFormat('#,##0')` |
| 굵게, 배경 | `range.setFontWeight('bold')`, `range.setBackground('#ffff00')` |
| 합치기 | `sheet.getRange('A3:C3').merge()` |
| 화면에 보이는 글자 | `range.getDisplayValue()` |

값과 표시는 다르다. 1234567에 `#,##0` 서식을 주면 화면에는 `1,234,567`이 보이지만 `v`는 숫자 그대로다. 계산과 저장에는 값을 쓴다.

**Data Validation**은 cell에 들어갈 수 있는 값을 제한하는 규칙이다. 별도 preset인 `@univerjs/preset-sheets-data-validation`을 추가한다. 숫자 범위, 글자 수, 날짜, checkbox, dropdown, 직접 만든 수식을 쓸 수 있다.[^dv]

- 규칙은 화면의 도움말이다. 붙여넣기나 API로 규칙에 맞지 않는 값이 들어올 수 있으므로 서버에서 다시 검사한다.
- merge는 데이터 처리에 불리하다. 값은 왼쪽 위 cell에만 있고 나머지는 비어 있다. 입력용 시트에서는 쓰지 않는 편이 낫다.
- 같은 서식을 cell마다 객체로 넣으면 snapshot이 커진다. `styles`에 한 번 두고 id로 가리킨다.

## 이벤트, 권한, 읽기 전용

편집을 감시하거나 막을 때는 이벤트를 쓴다.[^api]

```js
const sub = univerAPI.addEvent(univerAPI.Event.BeforeCommandExecute, (e) => {
  if (locked && e.id === 'sheet.command.set-range-values') e.cancel = true
})
sub.dispose()   // 화면을 닫을 때 해제한다
```

`e.cancel = true`를 주면 편집이 적용되지 않는다. 실행된 뒤에 알고 싶으면 `CommandExecuted`를 쓴다. Command id로 막으면 붙여넣기, 채우기처럼 **다른 Command로 들어오는 편집**은 지나간다. 전체를 막으려면 권한을 쓴다.

| 범위 | 방법 |
|---|---|
| workbook 전체 읽기 전용 | `wb.getWorkbookPermission().setReadOnly()` |
| 시트 하나 | worksheet permission의 `protect()` |
| 특정 영역 (header, 합계) | range protection |

읽기 전용으로 바꾼 뒤 `setValue(42)`를 부르면 값이 바뀌지 않는 것을 확인했다. 하지만 이것은 **브라우저 안의 검사**다. 저장 API를 직접 부르면 막지 못한다. 서버가 사용자의 권한을 확인하고, 잠긴 영역이 바뀌었는지도 저장 시점에 비교해야 한다.[^perm] 역할 설계는 [RBAC](../concepts/rbac.md)에서 다룬다.

## 저장 전략: Snapshot과 Mutation

| 방식 | 장점 | 단점 | 맞는 곳 |
|---|---|---|---|
| snapshot 전체 저장 | 단순하다 | 크다, Lost Update | 혼자 편집, 저장 버튼 |
| snapshot + version 확인 | 충돌을 알 수 있다 | 진 쪽이 다시 해야 한다 | 가끔 겹치는 팀 |
| Mutation log + 주기적 snapshot | 작다, 이력이 남는다 | 순서와 재실행을 책임져야 한다 | 자동 저장, 큰 시트 |
| OT 서버 | 동시에 편집한다 | 서버가 필요하다 (Pro) | 여럿이 함께 편집 |

Mutation을 기록해 다른 인스턴스에서 다시 실행하면 같은 결과가 된다.

```js
api.addEvent(api.Event.CommandExecuted, e => {
  if (e.type === 2 && e.id.startsWith('sheet.mutation.')) log.push({ id: e.id, params: e.params })
})
// 불러올 때: 마지막 snapshot을 연 뒤 순서대로 실행
for (const m of log) other.syncExecuteCommand(m.id, m.params)
```

B1을 3으로 바꾸고 맨 위에 row를 넣은 기록 두 개를 다른 인스턴스에서 실행하니 `A2:B2`가 `[['키보드', 3]]`이 됐다.

자동 저장은 1~2초 debounce를 걸고, 요청에 고유 번호를 붙여 재시도해도 한 번만 적용되게 한다. log가 끝없이 길어지지 않게 주기적으로 snapshot을 새로 만든다. Univer의 동시 편집 서버도 snapshot에 Changeset을 다시 적용하는 구조다.[^collab] 중복 요청을 막는 방법은 [중복 저장 막기](../concepts/duplicate-save.md)에서 다룬다.

## ExcelJS와 xlsx 변환

```js
import ExcelJS from 'exceljs'
const wb = new ExcelJS.Workbook()
const ws = wb.addWorksheet('주문', { views: [{ state: 'frozen', ySplit: 1 }] })
ws.columns = [
  { header: '상품', key: 'name', width: 20 },
  { header: '금액', key: 'price', width: 12, style: { numFmt: '#,##0' } },
]
ws.addRow({ name: '키보드', price: 60000 })
ws.addRow({ name: '합계', price: { formula: 'SUM(B2:B2)' } })
await wb.xlsx.writeFile('orders.xlsx')
```

다시 읽어 `row.values`를 찍으면 이렇게 나온다.

```text
1 [null,"상품","금액"]
2 [null,"키보드",60000]
3 [null,"합계",{"formula":"SUM(B2:B2)"}]
```

컬럼 번호가 1부터라 배열의 첫 값이 비어 있다. 수식 cell은 값이 아니라 객체다. `cell.value.result`가 없을 수도 있다. 값을 읽는 코드는 문자열, 숫자, 날짜, 수식 객체를 모두 처리해야 한다.

큰 파일은 streaming writer를 쓴다. row를 `commit()`하면 디스크로 내보내고 메모리에서 지운다.[^exceljs]

| 200,000 row × 5 컬럼 | 시간 | 최대 메모리(RSS) |
|---|---|---|
| `new ExcelJS.Workbook()` | 3.2초 | 1,680MB |
| `ExcelJS.stream.xlsx.WorkbookWriter` | 0.6초 | 197MB |

commit한 row는 다시 고칠 수 없다. style과 shared string도 streaming에서는 기본으로 꺼져 있어 필요하면 `useStyles: true`를 준다.

오픈 소스 Univer는 xlsx를 직접 열지 못한다. 변환은 서버에서 한다.[^imex]

| 경로 | 장점 | 단점 |
|---|---|---|
| `@univerjs-pro/exchange-node` | 지원 범위가 넓다. xls, xlsx, csv 입력 | Pro 라이선스, export 횟수 제한 |
| ExcelJS + 직접 만든 변환 | 무료, Node.js 하나로 끝난다 | 옮길 기능을 모두 직접 짠다 |
| Apache POI + 직접 만든 변환 | Java 서버와 맞다. 수식 계산기가 있다 | 변환 코드를 직접 짠다 |

직접 만드는 변환의 핵심은 짧다.

```js
out.value = cell.f ? { formula: cell.f.slice(1), result: cell.v } : cell.v
if (style?.bl) out.font = { bold: true }
if (style?.n?.pattern) out.numFmt = style.n.pattern
```

`f`의 앞 `=`를 떼고 `result`에 `v`를 넣으면 다른 프로그램도 합계를 읽는다. 실제로 변환한 파일에서 `{ formula: 'SUM(B1:B2)', result: 155000 }`과 `#,##0`은 남았고, 코드에 없던 배경색은 사라졌다.

그래서 **지원 목록**을 먼저 정한다. 값, 수식, 숫자 형식, 굵게, merge, 컬럼 너비까지 지원하고 나머지는 사용자에게 알린다. 파일 하나를 왕복시켜 비교하는 test를 두면 빠진 항목이 바로 보인다. Java에서 읽고 쓰는 방법은 [Apache POI](apache-poi.md)에서 다룬다.

## 큰 시트 성능

느린 곳은 rendering이 아닐 때가 많다. 단계별로 나눠 잰다.

| 구간 | 원인 | 줄이는 방법 |
|---|---|---|
| 불러오기 | snapshot JSON이 크다 | 압축, 시트별로 나눠 받기 |
| 첫 계산 | 수식이 많다 | 저장된 `v` 사용, Web Worker |
| 편집 | 한 cell에 많은 수식이 걸려 있다 | 전체 컬럼 참조 줄이기 |
| 저장 | 전체를 매번 보낸다 | Mutation만 보내기 |
| export | 서버 메모리 | streaming writer, 비동기 작업 |

직접 잰 값으로 숫자 20만 cell은 불러오기 42ms, 저장과 JSON 변환 57ms였다. 화면 없이 Node.js로 잰 것이라 브라우저에서는 그리는 시간이 더해진다.

- 여러 cell을 바꿀 때는 `setValue()`를 반복하지 않고 `range.setValues(2차원 배열)`로 한 번에 넣는다. 100개 cell로 재 보니 Mutation이 100개에서 1개로 줄었다.
- 수만 row의 원본 데이터를 시트에 다 올리지 않는다. DB에서 필터와 집계를 하고 결과만 시트에 넣는다.
- 100만 row가 필요하면 스프레드시트가 맞는 도구인지 다시 묻는다. Excel 자체의 한도도 1,048,576 row다.[^limits]

## 보안: Formula Injection과 업로드

**Formula Injection**은 회원 이름 같은 입력에 `=HYPERLINK(...)`를 넣어, 그 데이터가 든 파일을 연 사람의 Excel에서 수식이 실행되게 하는 공격이다. `=`, `+`, `-`, `@`, Tab, CR, LF로 시작하는 값이 대상이다.[^inj]

| 출력 | 직접 확인한 동작 | 대처 |
|---|---|---|
| Univer `setValue('=…')` | 수식이 된다 | `{ v, t: 1 }`로 넣는다 |
| ExcelJS xlsx에 문자열 `=1+1` | 문자열로 남는다 | 그대로 쓴다 |
| ExcelJS CSV | `=1+1`이 그대로 나온다 | 앞에 `'`를 붙이거나 xlsx로 준다 |

CSV에는 type이 없어서 Excel이 열 때 수식으로 본다. 앞에 `'`를 붙이는 방법도 다시 저장하면 풀릴 수 있어 완전하지 않다. 가능하면 CSV 대신 xlsx를 준다.

업로드는 zip 폭탄을 조심한다. xlsx는 압축 파일이라 작은 파일이 메모리에서 수십 배로 커진다. 크기, 시트 수, row 수를 제한하고 메모리 제한이 있는 별도 프로세스에서 연다. Pro의 `licenseKey`는 서버에만 둔다.[^lic]

## 라이선스와 대안 비교

| 제품 | 라이선스 | 특징 |
|---|---|---|
| Univer core | Apache-2.0 | 수식, 서식, 필터, data validation |
| Univer Pro | 상용 | chart, pivot table, 인쇄, 변환, 동시 편집[^lic] |
| Handsontable | 상용. 비상업 프로젝트는 심사를 거쳐 무료[^hot] | table에 가까운 편집 grid |
| AG Grid Community | MIT | data grid. Excel export와 pivot은 Enterprise[^ag] |
| SheetJS CE | Apache-2.0 | 화면이 없는 파일 parser. style은 Pro[^sheetpro] |
| ExcelJS | MIT | 파일 읽기와 쓰기. 새 버전이 드물다 |
| Luckysheet | 중단 | 저장소가 Univer로 옮기라고 안내한다[^lucky] |

SheetJS는 npm의 `xlsx` 패키지가 0.18.5에 멈춰 있다. 최신 버전은 `cdn.sheetjs.com`에서 설치하라고 공식 문서가 안내한다.[^sheetjs] npm에서 그대로 설치하면 옛 버전을 쓰게 된다.

고르는 순서는 이렇다. 편집이 필요 없으면 파일 라이브러리만 쓴다. 컬럼이 정해진 데이터 입력이면 data grid를 쓴다. 사용자가 수식과 서식을 직접 만들어야 하면 스프레드시트 SDK를 쓴다. chart나 원본에 가까운 xlsx가 필요하면 처음부터 상용 비용을 넣어 비교한다.

## Test와 버전 관리

Canvas에는 cell마다 DOM이 없어서 `getByText('키보드')`로 찾을 수 없다. test를 층으로 나눈다.

| 층 | 방법 | 확인할 것 |
|---|---|---|
| 데이터 | Node.js headless | 수식 결과, snapshot 구조 |
| 변환 | 파일 왕복 | 값, 수식, 숫자 형식, merge |
| 화면 | 브라우저 e2e | 열기, 입력, 저장 버튼. 값은 `univerAPI`로 읽는다 |

e2e에서는 test 환경에서만 `window`에 `univerAPI`를 내보내고 값을 읽게 하면 픽셀 비교보다 덜 깨진다. 컴포넌트 test 도구인 jsdom은 Canvas를 그리지 않으므로 화면 test는 실제 브라우저로 한다.

버전을 올릴 때는 저장된 옛 snapshot을 연다. snapshot에 `appVersion`이 들어 있으므로 버전별 표본 파일을 보관해 두고, 열고 저장한 결과가 같은지 비교한다. 릴리스가 잦으니 매번 따라가지 않고 분기마다 한 번처럼 주기를 정한다.

## 더 깊이

- [Architecture](https://docs.univer.ai/blog/univer): 층 구조와 Command 설계 이유.
- [OT](https://docs.univer.ai/blog/ot): revision과 변환을 예제로 설명한 글.
- [Rendering](https://docs.univer.ai/blog/rendering): Scene, Viewport, 스크롤할 때 다시 그리는 범위.
- [Collaboration modules](https://docs.univer.ai/server/collaboration/modules): 동시 편집 서버의 Changeset과 snapshot 저장.
- [ExcelJS README](https://github.com/exceljs/exceljs): 이미지, page 설정, 보호, 조건부 서식 전체 예제.
- [Yjs](https://github.com/yjs/yjs): CRDT로 동시 편집을 직접 만들 때.
- [Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API): 브라우저 Canvas의 기본.

# 면접 질문

## 웹에서 스프레드시트를 HTML table로 만들면 무엇이 문제인가요?

cell 수만큼 DOM node가 생겨서 layout 계산과 스크롤이 느려집니다. 만 row에 열 컬럼이면 10만 개입니다. Canvas는 화면에 보이는 cell만 그리므로 전체 크기의 영향을 덜 받습니다. 대신 브라우저의 접근성, 찾기, DOM 기반 test를 그대로 쓸 수 없습니다. 그래서 수식과 서식이 필요 없는 화면이라면 virtual scroll을 쓰는 data grid를 먼저 검토합니다.

## Command와 Mutation을 왜 나누나요?

Command는 사용자가 하려는 일이고, Mutation은 데이터가 실제로 바뀐 내용입니다. Command에서 권한을 검사하고, 결과인 Mutation만 기록하면 undo, 자동 저장, 동시 편집이 모두 같은 기록을 씁니다. 저장량도 작습니다. 직접 재 보니 20만 cell 시트 전체는 4.5MB인데 cell 하나의 Mutation은 155 byte였습니다. 단점은 순서대로 다시 실행해야 하므로 주기적으로 snapshot을 만들어야 한다는 점입니다.

## 두 사람이 같은 시트를 저장하면 어떻게 되나요?

snapshot을 통째로 덮어쓰면 먼저 저장한 사람의 수정이 사라지는 Lost Update가 납니다. 가끔 겹치는 정도면 version을 비교해 409를 돌려주는 optimistic locking으로 충분합니다. 동시에 편집해야 하면 Mutation을 보내고 서버가 순서를 정하는 OT나, 순서 없이도 합쳐지는 CRDT를 씁니다. 동시 편집은 서버 운영과 라이선스 비용이 늘어서 정말 필요한지 먼저 확인합니다.

## xlsx를 읽어서 다시 저장할 때 무엇을 조심하나요?

라이브러리가 모르는 기능은 조용히 사라집니다. ExcelJS로 테스트했을 때 chart가 오류 없이 없어졌습니다. 그래서 지원할 기능 목록을 정하고, 실제 파일을 왕복시키는 test를 두고, 원본을 따로 보관합니다. 수식은 계산 엔진이 없으면 결과가 비어 있으므로 result를 함께 써 줘야 다른 프로그램이 읽습니다.

## 화면에서 읽기 전용으로 만들면 안전한가요?

아닙니다. 브라우저의 권한 설정은 실수를 막는 용도입니다. 사용자가 저장 API를 직접 호출하면 우회할 수 있습니다. 서버에서 문서 권한을 확인하고, 잠긴 영역이 바뀌었는지 비교해야 합니다. 수식 결과도 브라우저가 보낸 값이므로 중요한 금액은 서버에서 다시 계산합니다.

# 최신 동향

- **Univer 1.0** (2026-09-24): Sheets와 Docs에 더해 Slides, Boards, Bases, PDFs까지 한 SDK로 묶었다. 여러 시트에 걸친 3D 참조와 다른 workbook 참조도 들어왔다.[^v1]
- **Formula engine 통합** (1.7.0, 2026-12-23): Pro에 따로 있던 수식 엔진을 없애고 오픈 소스 TypeScript 엔진 하나로 합쳤다. 조회 함수에 캐시가 들어가고, Worker로 snapshot을 나눠 보낸다.[^rel]
- **내장 import, export 메뉴 제거** (1.2.0): 파일 변환 화면은 앱이 직접 만들고 변환 API만 부르는 구조가 됐다. 추론: 변환을 브라우저가 아니라 서버의 책임으로 분명히 나누려는 변화다.[^imex]
- **ExcelJS는 2023-10-19의 4.4.0이 마지막 릴리스다.** 저장소에 열린 issue가 800개가 넘는다. 새로 도입할 때는 필요한 기능을 실제 파일로 확인하고 대안을 함께 본다.[^exceljs]

# 이어지는 레슨

## 먼저

- [React](react.md): effect와 cleanup, StrictMode
- [JavaScript](javascript.md): 비동기와 이벤트 루프

## 다음

- [Apache POI](apache-poi.md): 서버에서 Excel을 읽고 쓰기
- [중복 저장 막기](../concepts/duplicate-save.md): 재시도해도 한 번만 저장하기
- [RBAC](../concepts/rbac.md): 문서와 영역의 권한 설계

[^quick]: Univer 문서: Quick start
[^react]: Univer 문서: React
[^worker]: Univer 문서: Web Workers
[^node]: Univer 문서: Node.js
[^wbdata]: Univer 문서: Workbook data
[^cell]: Univer 문서: Cell data
[^formula]: Univer 문서: Formula
[^perm]: Univer 문서: Permission
[^api]: Univer 문서: General API
[^dv]: Univer 문서: Data validation
[^imex]: Univer 문서: Import and export
[^exch]: Univer 문서: Server import and export
[^collab]: Univer 문서: Collaboration modules
[^lic]: Univer 문서: License
[^price]: Univer: Pricing
[^arch]: Univer 블로그: Architecture
[^ot]: Univer 블로그: OT
[^render]: Univer 블로그: Rendering
[^feng]: Univer 블로그: Formula engine
[^v1]: Univer 블로그: Univer 1.0
[^rel]: Univer v1.7.0 릴리스 노트
[^exceljs]: ExcelJS README
[^exceljsbug]: ExcelJS issue 2591
[^inj]: OWASP: CSV Injection
[^hot]: Handsontable: Software license
[^ag]: AG Grid: Community vs Enterprise
[^sheetjs]: SheetJS 문서: Node.js 설치
[^sheetpro]: SheetJS Pro
[^lucky]: Luckysheet 저장소
[^limits]: Microsoft: Excel specifications and limits
[^yjs]: Yjs README
