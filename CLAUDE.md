# study — LLM Wiki + OKF v0.3

개발 공부 내용을 쌓는 개인 지식 베이스. 사람은 자료를 고르고 질문하고, LLM이 위키를 쓰고 관리한다.

- 패턴: [LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)
- 형식: [OKF v0.3](https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md)

## 구조

```
raw/            원본 자료 (글, 논문, 메모, 이미지). 불변 — 읽기만 하고 절대 수정하지 않는다.
wiki/           OKF 번들 루트. LLM이 전부 작성·관리한다.
  index.md      전체 목록 (번들 메타데이터 포함)
  log.md        변경 이력
  sources/      raw 자료 1개당 요약 1개      type: Source
  concepts/     개념·원리·패턴               type: Concept
  entities/     도구·라이브러리·언어·사람    type: Entity
  syntheses/    비교·분석·질문에 대한 답     type: Synthesis
CLAUDE.md       이 파일 (스키마)
```

하위 디렉터리는 첫 문서를 넣을 때 만든다. 필요하면 type과 디렉터리를 추가하고 이 파일에 기록한다.

## 문서 규칙 (OKF)

- 파일명: 영문 소문자와 하이픈 (`event-loop.md`). `index.md`, `log.md`는 예약 이름이라 문서에 쓰지 않는다.
- 본문은 한국어. 기술 용어는 원어 그대로 둔다.
- 모든 문서는 frontmatter로 시작한다. `type`만 필수이고 나머지는 아래 형식을 따른다.

```yaml
---
type: Concept
title: 이벤트 루프
description: 한 문장 요약. index.md 항목에 그대로 쓴다.
tags: [javascript, runtime]
status: draft            # draft | stable | deprecated (생략하면 stable)
generated:
  by: claude-code/<모델 ID>
  at: "2026-12-09T00:00:00+09:00"   # 내용이 의미 있게 바뀔 때만 갱신
sources:
  - id: node-docs
    resource: ../../raw/node-event-loop.md   # 문서 기준 상대 경로, 또는 https URL
    title: The Node.js Event Loop
---
```

- 링크는 표준 마크다운 상대 경로만 쓴다: `[클로저](../concepts/closure.md)`. `[[위키링크]]`는 OKF 링크가 아니므로 쓰지 않는다.
- 주장의 출처는 각주로 단다. 라벨은 `sources[].id`와 같게 한다: `...단일 스레드다.[^node-docs]`
- `verified`는 사용자가 내용을 직접 확인했다고 말했을 때만 추가한다: `verified: [{ by: "human:printlnlsj", at: "..." }]`. LLM이 임의로 넣지 않는다.
- 문서를 옮기거나 대체할 때는 옛 경로에 `status: deprecated`와 `superseded_by`만 남긴 짧은 문서를 둔다.
- 모르는 frontmatter 키는 지우지 않는다. 직접 추가하는 키는 `x-study-<이름>` 형식으로 쓴다.

## index.md / log.md

- `wiki/index.md`: frontmatter(`okf_version` 등)는 그대로 두고, 섹션별로 `* [제목](경로) - description` 한 줄씩 적는다. 문서를 만들거나 지우면 반드시 갱신한다.
- `wiki/log.md`: `## YYYY-MM-DD` 제목 아래 불릿으로 적는다. 최신 날짜가 위. 불릿은 굵은 동작 이름으로 시작한다.
  `* **Ingest** [제목](sources/x.md) — 영향받은 문서 N개`
  동작 이름: `Ingest`, `Query`, `Lint`, `Update`, `Deprecation`.

## 작업 흐름

### Ingest — "이거 정리해줘"
1. 자료를 `raw/`에 저장한다 (URL이면 마크다운으로 내려받는다).
2. 읽고 핵심을 사용자와 짧게 이야기한다.
3. `wiki/sources/`에 요약 문서를 쓴다.
4. 관련된 concept·entity 문서를 새로 만들거나 갱신한다. 기존 내용과 모순되면 두 문서에 모두 표시한다.
5. `index.md`와 `log.md`를 갱신한다.

### Query — 질문
1. `wiki/index.md`를 먼저 읽고 관련 문서를 찾아 읽는다.
2. 문서를 인용해 답한다. 위키에 없는 내용은 없다고 말한다.
3. 답이 다시 쓸 만하면(비교, 분석, 새로 발견한 연결) `wiki/syntheses/`에 저장하고 index·log를 갱신한다.

### Lint — "위키 점검해줘"
다음을 찾아 보고하고, 승인받은 것만 고친다:
문서 간 모순, 새 자료로 낡은 주장, 들어오는 링크가 없는 문서, 자주 언급되지만 문서가 없는 개념, 빠진 상호 링크, 깨진 링크, `type`이 없는 문서, index에 없는 문서.

## 커밋과 푸시

- 비슷한 작업 단위끼리 묶어 커밋한다 (예: Ingest 1건 = 커밋 1개, 스키마 변경은 별도 커밋).
- 작업이 마무리되면 묻지 않고 커밋하고 `origin main`에 푸시한다.
