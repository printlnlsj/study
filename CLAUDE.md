# study — LLM Wiki + OKF v0.3 + 공부 사이트

개발 공부 내용을 쌓는 개인 지식 베이스. 사람은 주제를 고르고 질문하고, LLM이 최신 내용을 검색해 위키를 쓰고 관리한다. 사이트는 위키를 그대로 읽어 단계별로 보여준다. 단계마다 가장 이해하기 쉬운 표현을 고르고, 입체 그림은 그중 하나다.

- 패턴: [LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)
- 형식: [OKF v0.3](https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md)
- 사이트: https://printlnlsj.github.io/study/ (GitHub Pages, `main` 브랜치 루트)

## 공개 저장소 규칙 (가장 먼저 지킨다)

이 저장소는 공개다.

- 회사·고객사·프로젝트 이름, 코드, 내부 구조, 사람 이름은 한 글자도 적지 않는다. 프로젝트를 스캔해서 주제를 뽑을 때도 일반 기술 이름만 남긴다 (예: "Redis", "JWT").
- 남이 쓴 글의 본문을 복사해 넣지 않는다. 링크와 직접 쓴 요약만 둔다.
- 커밋 메시지에도 같은 규칙을 적용한다.

## 구조

```
index.html, site/   사이트. 빌드 과정 없음. wiki/를 fetch해서 그린다.
  app.js            화면: 레슨, 연습, 치트시트, 검색, 진도
  iso.js            입체 그림 엔진 (부품, 장면 전환, 흐르는 점)
  views.mjs         입체 그림이 아닌 표현 7가지 (순서 그림, 시간 막대, 코드 읽기, 비교표, 맞혀 보기, 직접 해보기, 골라 가기)
  check.mjs         점검: 형식, 링크, 각주, 글자 겹침, 비공개 단어
  vendor/           marked, js-yaml (고정 버전 복사본)
wiki/               OKF 번들 루트. LLM이 전부 작성·관리한다.
  index.md          전체 목록. `#` 제목이 사이트의 카테고리가 된다.
  log.md            변경 이력
  concepts/         개념·원리·패턴                type: Concept
  entities/         도구·라이브러리·언어          type: Entity
  sources/          따로 정리한 자료의 요약       type: Source
  syntheses/        비교·분석·질문에 대한 답      type: Synthesis
raw/                직접 쓴 메모 원본. 남의 글 복사본은 두지 않는다.
TOPICS.md           레슨으로 만들 주제 체크리스트
```

하위 디렉터리는 첫 문서를 넣을 때 만든다.

## 레슨 = 문서 1개 + 그림 파일 1개

`wiki/concepts/<이름>.md` (OKF 문서)와 `wiki/concepts/<이름>.lesson.json` (그림과 단계). 같은 내용을 두 파일에 중복해서 쓰지 않는다. 단계별 설명은 json에만, 전체 정리·면접 질문·동향·출처는 md에만 둔다.

단계는 **원리와 자주 터지는 곳**을 이야기 하나로 이해시키고, `# 전체 정리`는 **나머지까지 빠짐없이** 다룬다. 레슨 하나만 보고도 그 기술이나 주제의 전체를 공부할 수 있어야 한다. 단계에서 설명한 것은 전체 정리에서 한 줄로 짚고 넘어간다.

레슨은 두 종류이고 형식은 같다.

- **개념 레슨** (`wiki/concepts/`, `type: Concept`): 문제 하나를 푸는 원리. 예: 중복 저장 막기.
- **기술 레슨** (`wiki/entities/`, `type: Entity`): 도구·라이브러리·언어 하나. 왜 쓰는지, 안에서 어떻게 도는지, 실무에서 자주 터지는 곳, 쓰지 말아야 할 때를 다룬다. 확인한 버전을 "외워둘 숫자"나 "최신 동향"에 적는다. 개념 레슨이 이미 설명한 내용은 링크로 넘긴다. 폴더가 다르면 `../concepts/<이름>.md`처럼 잇는다.

### 문서 (md)

```yaml
---
type: Concept
title: 요청 한 번의 여정
description: 한 문장 요약. index.md 항목과 같게 쓴다.
tags: [web, http]
status: draft            # draft | stable | deprecated
generated:
  by: claude-code/<모델 ID>
  at: "2026-12-10T00:00:00+09:00"   # 내용이 의미 있게 바뀔 때만 갱신
stale_after: "2027-06-10"           # 작성일 + 6개월. 지나면 사이트에 "점검 필요"가 뜬다
x-study-lesson: request-journey.lesson.json
sources:
  - id: rfc9110
    resource: https://www.rfc-editor.org/rfc/rfc9110.html
    title: "RFC 9110: HTTP Semantics"
---
```

본문은 아래 `#` 제목을 그대로 쓴다. 사이트가 이 제목으로 내용을 찾는다.

- `# 한 줄 정의` — 회의에서 바로 말할 수 있는 한 문장. 치트시트에 나온다.
- `# 핵심 용어` — `- **용어**: 설명` 목록. 용어는 "용어 쓰기"의 표기를 따른다. 치트시트에 나온다.
- `# 외워둘 숫자` — 기본값, 상태 코드, 포트 등. 출처 각주를 단다. 치트시트에 나온다.
- `# 전체 정리` — 그 주제 **전체**를 갈래별로 다룬다. `## 갈래` 하나가 접히는 칸 하나다. 아래 "전체 정리 쓰기"를 따른다.
- `# 면접 질문` — `## 질문` 아래에 모범 답변. 레슨 끝과 연습 카드에 나온다. 4~6개.
- `# 최신 동향` — 최근 2년 안의 변화 3~4개. 날짜·버전과 출처 각주를 단다. 추론은 추론이라고 적는다.
- `# 이어지는 레슨` — `## 먼저`와 `## 다음` 아래에 링크 목록.

규칙:
- 본문은 한국어로 쓰고 용어는 "용어 쓰기"를 따른다.
- 사실은 1차 출처(공식 문서, RFC, 릴리스 노트)로 확인하고 각주를 단다. 라벨은 `sources[].id`와 같게: `...이다.[^rfc9110]`. 문서 끝에 `[^rfc9110]: 설명` 줄을 둔다.
- 링크는 표준 마크다운 상대 경로만 쓴다: `[캐싱](caching.md)`. `[[위키링크]]`는 쓰지 않는다. 아직 없는 문서로 링크를 걸어도 된다. 사이트가 "준비 중"으로 보여준다.
- `verified`는 사용자가 직접 확인했다고 말했을 때만 추가한다: `verified: [{ by: "human:printlnlsj", at: "..." }]`.
- 문서를 옮기거나 대체하면 옛 경로에 `status: deprecated`와 `superseded_by`만 남긴 짧은 문서를 둔다.
- 모르는 frontmatter 키는 지우지 않는다. 직접 추가하는 키는 `x-study-<이름>`.

### 용어 쓰기

용어는 **현업과 공식 문서에서 쓰는 이름 그대로** 쓴다. 쉽게 쓰는 것은 설명이지 용어가 아니다. 독자는 이 이름으로 면접에서 말하고 검색하고 로그를 읽는다.

1. **번역어를 만들지 않는다.** 원어가 기본이다: Lost Update, Eviction, quorum, Consumer Group, Pipelining, race condition, backpressure, cutover.
2. **개발자들이 한글로 읽고 쓰는 것**은 그 표기를 쓰고 처음에 영어를 붙인다: 커넥션 풀(Connection Pool), 트랜잭션, 인덱스, 캐시, 스레드, 워커, 데드락(Deadlock), 클로저. 현업에서 굳은 한자어도 그대로 둔다: 정규화, 격리 수준(Isolation Level), 의존성 주입(DI), 영속성 컨텍스트, 멱등성(Idempotency).
3. **용어를 풀이말로 바꿔 부르지 않는다.** "기다리는 일" → I/O bound, "계산하는 일" → CPU bound, "일꾼" → worker, "수명" → TTL, "칸" → slot, "왕복 시간" → RTT, "줄" → row, "열" → 컬럼, "표" → table, "묶어 보내기" → batch, "되돌리기" → rollback.
4. 처음 나올 때 **용어를 먼저 쓰고 바로 뒤에 한 문장으로 뜻을 설명**한다. 그 뒤로는 끝까지 그 용어만 쓴다: "**Eviction**은 메모리가 `maxmemory`에 닿았을 때 정책에 따라 키를 지우는 동작이다."
5. 단계의 `title`, `short`, 그림의 이름표, 표의 머리글, `# 핵심 용어`, `## 갈래` 제목에도 용어를 쓴다. 비유로 끝나는 제목을 쓰지 않는다: "사라진 한 줄" → "Lost Update".
6. 명령, 설정값, 상태 이름, 오류 문구는 원문 그대로 쓴다.

헷갈리면 "이 말로 검색하면 공식 문서나 기술 글이 나오는가"를 묻는다. 나오지 않으면 용어가 아니라 풀이다.

### 전체 정리 쓰기

본보기는 `wiki/entities/redis.md`다.

1. 공식 문서의 **목차를 먼저** 훑어 큰 갈래를 모두 적는다. 갈래마다 이 레슨에서 다룰지, `## 더 깊이`에 링크로 넘길지 정한다. 이유 없이 빠진 갈래가 없어야 한다.
2. 기술(`Entity`)은 8~14갈래, 개념(`Concept`)은 5~10갈래. 기술은 보통 이 순서다: 시작하기(설치와 첫 실행) → 핵심 개념 → 주요 기능 → 자주 쓰는 명령·API → 설정 → 다른 것과 연결 → 성능 → 보안 → 테스트 → 운영과 장애 → 버전과 생태계 → `더 깊이`. 해당 없는 것은 빼고, 그 기술에만 있는 것을 넣는다.
3. 갈래마다 "언제 쓰나, 어떻게 쓰나, 무엇을 조심하나"에 답한다. 글만 늘어놓지 않고 표나 돌아가는 코드를 하나 넣는다. 고를 것이 여럿이면 표로 견준다.
4. 코드는 실제로 돌려 보고 출력을 그대로 옮긴다. 못 돌렸으면 출력을 쓰지 않는다. 코드 블록에는 언어를 적는다.
5. 마지막 갈래는 `## 더 깊이`: 다루지 않은 갈래를 한 줄 설명과 공식 문서 링크로 남긴다.

### 그림 파일 (lesson.json)

```json
{
  "minutes": 10, "level": "입문",
  "metrics": [{ "id": "db", "label": "DB 부하 (예시)", "unit": "%" }],
  "legend": [{ "kind": "request", "label": "요청" }],
  "goals": [{ "text": "…를 설명한다", "step": 3 }],
  "entities": { "app": { "type": "block", "color": "indigo", "x": 8.2, "y": 0, "label": "서비스" } },
  "steps": [{
    "short": "캐시", "chapter": "solution", "title": "…",
    "body": ["문단 (마크다운)"],
    "callout": { "kind": "warn", "text": "…" },
    "changes": ["+ 캐시", "~ DB 부하 95% → 25%"],
    "metrics": { "db": { "v": 25, "tone": "ok" } },
    "show": ["app", { "id": "db", "load": 25 }],
    "links": ["app>db", { "from": "app", "to": "cache", "bend": "y", "label": "miss", "dashed": true }],
    "flows": [{ "route": ["browser", "app", "db"], "kind": "request", "rate": 1.2, "end": "fail" }]
  }]
}
```

- 장면은 레슨 하나에 하나. 장면 단계마다 `show`에 그 단계에 보일 개체를 전부 적는다. 문자열이면 `entities`의 기본값, 객체면 기본값에 덮어쓴다. 같은 `id`는 단계 사이에 이어져서 위치가 바뀌면 미끄러지듯 움직인다.
- 좌표는 격자 단위. x는 오른쪽 아래, y는 왼쪽 아래로 간다. 개체 사이는 1.6칸 이상 띄운다.
- `type`: `block`(서버), `db`(원통), `crowd`(사용자 무리), `device`(노트북), `zone`(점선 영역), `card`(메모 카드: `title`, `lines`).
- `color`: indigo, teal, coral, amber, violet, sky, slate, pink.
- 개체 옵션: `label`, `sub`, `pill`(위쪽 딱지), `tone`(ok/warn/bad/info), `load`(0~100, 85 이상이면 빨갛게 빛남), `w`, `d`(격자 칸), `h`(픽셀, 보통 20~40).
- `chapter`: background, problem, solution, technique, tradeoff, summary. 레슨마다 tradeoff 1개 이상, 마지막은 summary.
- `callout.kind`: warn, insight, tip.
- `flows.kind`: request, response, fail, cache, write, static. `end: "fail"`이면 끝에서 터지고 돌아오지 않는다. `backKind`로 돌아오는 점의 색을 바꾼다.
- 지표 값은 다음 단계로 이어진다. 바뀌는 것만 적는다. 실측이 아닌 숫자는 라벨에 "(예시)"를 붙인다.
- 단계는 4~12개. 한 단계에 새 개념 하나.

### 표현 고르기

단계마다 "무엇을 보여주면 말로 설명하지 않아도 되는가"를 묻고 하나를 고른다. 한 레슨에 두 가지 이상을 섞는다. 모든 단계가 입체 그림이면 `check.mjs`가 경고한다.

| 보여줄 것 | 표현 | `view.type` |
|---|---|---|
| 부품이 어디에 있고 무엇이 어디로 흐르나 | 입체 그림 | 없음 (`show`, `links`, `flows`) |
| 누가 누구에게 어떤 순서로 말하나, 순서가 엇갈려 생기는 사고 | 순서 그림 | `sequence` |
| 겹침, 기다림, 언제부터 언제까지 | 시간 막대 | `timeline` |
| 실제로 치는 코드·명령·설정과 그 결과, 고치기 전과 후 | 코드 읽기 | `code` |
| 여러 후보를 같은 기준으로 견주기 | 비교표 | `table` |
| 직관이 틀리는 곳 | 맞혀 보기 | `quiz` |
| 숫자를 바꾸면 결과가 어떻게 달라지나 | 직접 해보기 | `lab` |
| 상황에 따라 답이 갈리는 선택, 원인 좁히기 | 골라 가기 | `decide` |

`view`가 있는 단계에는 `show`, `links`, `flows`를 쓰지 않는다. 제목, 본문, 지표는 그대로 쓴다. `view.title`은 선택이다.

```json
{ "type": "sequence", "actors": ["앱", { "t": "DB", "tone": "info" }],
  "messages": [{ "from": "앱", "to": "DB", "text": "조회", "tone": "ok" }, { "at": "앱", "text": "기다린다" }, { "gap": "다시 켠 뒤" }] }
{ "type": "timeline", "max": 10, "unit": "초", "ticks": [0, 5, 10], "labels": { "0": "시작" },
  "panels": [{ "title": "차례로", "tone": "bad", "lanes": [{ "label": "스레드 1", "bars": [[0, 4, "계산", "info"]] }], "marks": [[4, "여기서 끝난다", "ok"]] }] }
{ "type": "code", "files": [{ "name": "고친 뒤", "tone": "ok", "code": "…", "notes": [{ "line": 1, "tone": "ok", "text": "…" }], "out": "실행 결과", "outTone": "ok" }] }
{ "type": "table", "head": ["", "A", "B"], "rows": [["속도", { "t": "빠르다", "tone": "ok" }, "느리다"]], "pick": 1 }
{ "type": "quiz", "q": "결과는?", "code": "…", "options": [{ "t": "0건", "ok": true, "why": "…" }, { "t": "699건", "why": "…" }] }
{ "type": "lab", "inputs": [{ "id": "n", "label": "일꾼", "min": 1, "max": 10, "step": 1, "value": 2, "unit": "명" }, { "id": "ms", "label": "시간", "values": [10, 100], "value": 10, "unit": "ms" }],
  "outputs": [{ "label": "처리량", "expr": "n*1000/ms", "unit": "건", "max": 1000, "warn": 500, "bad": 800, "digits": 0 }], "say": [{ "if": "n > 5", "tone": "warn", "text": "…" }, { "tone": "ok", "text": "…" }], "note": "가정" }
{ "type": "decide", "start": "a", "nodes": { "a": { "q": "질문?", "options": [["답", "b"]] }, "b": { "result": "결론", "why": "이유", "tone": "ok" } } }
```

- `tone`: ok, warn, bad, info, neutral. 글에는 마크다운 한 줄 문법과 `[^출처]` 각주를 쓸 수 있다.
- `sequence`: 등장인물 2~5개, 한 화면에 말 10개 이하. 이름은 `actors`와 글자까지 같게 쓴다.
- `timeline`: 한 줄의 막대는 순서대로, 겹치지 않게 놓는다. 막대 안 글자는 짧게 쓰고 긴 설명은 `marks`에 쓴다.
- `code`: 실행 결과를 적을 때는 실제 출력과 같게 쓴다. 줄였으면 "줄인 예시"라고 적는다. 메모는 꼭 볼 줄에만 단다.
- `quiz`: 답하기 전에는 설명과 지표가 가려진다. 그래서 단계의 `title`과 `short`에 답이 드러나지 않게 쓴다. 틀린 보기는 실제로 많이 하는 착각으로 만들고, 보기마다 `why`를 단다. 레슨에 한두 개.
- `lab`: `expr`에는 입력 `id`와 `min max ceil floor round`를 쓴다. `say`는 위에서부터 처음 맞는 것이 나온다. 끝값까지 움직였을 때 배우는 점이 있어야 한다.
- `decide`: 질문은 3번 안에 결론에 닿게 한다.

## index.md / log.md

- `wiki/index.md`: frontmatter는 그대로 둔다. `# 카테고리` 아래에 `* [제목](경로) - description`. 카테고리는 미리 정하지 않고, 레슨이 늘 때마다 태그를 보고 묶거나 나눈다. 사이트는 여기에 적힌 문서만 보여준다.
- `wiki/log.md`: `## YYYY-MM-DD` 아래 불릿, 최신 날짜가 위. 불릿은 `**Creation**`, `**Update**`, `**Deprecation**`, `**Lint**`, `**Query**` 중 하나로 시작한다.

## 작업 흐름

레슨 만들기와 프로젝트 스캔은 `study-lesson` 스킬(`~/.claude/skills/study-lesson/`)로 한다. 순서와 판단 기준은 스킬에, 형식은 이 문서에 있다. 스킬이 없는 환경에서는 아래 순서를 따른다.

### 레슨 만들기 — "X 공부하고 싶어"
1. 공식 문서의 목차를 훑어 전체 갈래를 잡고, 1차 출처와 최근 2년의 변화를 확인한다.
2. md와 lesson.json을 쓴다.
3. 기존 레슨과 잇는다: 새 레슨을 가리키던 "준비 중" 링크가 살아나는지 확인하고, 기존 레슨의 본문 용어와 `# 이어지는 레슨`에 새 레슨 링크를 넣는다.
4. 새 레슨에 나오지만 레슨이 없는 용어를 `TOPICS.md`에 추가하고, 만든 주제는 체크한다.
5. `index.md`와 `log.md`를 갱신한다.
6. `node site/check.mjs`가 오류 0개인지 (`node site/check.mjs redis`처럼 이름을 주면 그 레슨만) 확인하고, `python3 -m http.server`로 띄워 모든 단계를 넘겨 보고, 글자가 겹치는 곳을 좌표로 고친다.

### 프로젝트 스캔 — "이 프로젝트에서 공부할 것 뽑아줘"
코드를 읽기만 한다. 쓰인 기술과 패턴을 일반 이름으로 바꿔 `TOPICS.md`에 순위를 매겨 추가한다. 개념 주제와 별도로 **기술 스택**도 뽑아 `TOPICS.md`의 `## 기술`에 넣는다. 의존성 목록에 있고 코드에서 실제로 쓰는 기술은 개수 제한 없이 **전부** 기술 레슨으로 만든다. 늘 함께 쓰는 작은 도구는 한 레슨에 묶는다. 스캔 결과 원문은 저장소에 남기지 않는다.

### 질문
`wiki/index.md`를 먼저 읽고 관련 문서를 인용해 답한다. 위키에 없으면 없다고 말한다. 다시 쓸 만한 답은 `wiki/syntheses/`에 저장한다.

### 점검 — "위키 점검해줘"
다음을 찾아 보고하고, 승인받은 것만 고친다: `stale_after`가 지난 문서(다시 검색해 고침), 문서 간 모순, 깨진 링크, 들어오는 링크가 없는 문서, `type`이 없는 문서, index에 없는 문서.

## 커밋과 푸시

- 비슷한 작업 단위끼리 묶어 커밋한다 (레슨 1개 = 커밋 1개, 사이트 코드 변경은 별도 커밋).
- 작업이 마무리되면 묻지 않고 커밋하고 `origin main`에 푸시한다. 푸시하면 사이트에 1~2분 뒤 반영된다.
