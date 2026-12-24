---
type: Concept
title: LLM 응답 속도 줄이기
description: 느린 AI 답변을 호출마다 재고, 추론을 줄이고, 나란히 부르고, 안 불러도 될 호출을 없애 빠르게 만드는 순서.
tags: [ai, llm, performance, backend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: llm-latency.lesson.json
sources:
  - id: nng
    resource: https://www.nngroup.com/articles/response-times-3-important-limits/
    title: "Nielsen Norman Group: Response Times, The 3 Important Limits"
  - id: oai-reasoning
    resource: https://developers.openai.com/api/docs/guides/reasoning
    title: "OpenAI: Reasoning models guide"
  - id: oai-latency
    resource: https://developers.openai.com/api/docs/guides/latency-optimization
    title: "OpenAI: Latency optimization guide"
  - id: oai-latency-2025
    resource: https://web.archive.org/web/20251219035503/https://platform.openai.com/docs/guides/latency-optimization
    title: "OpenAI: Latency optimization guide (2025-12-19 보관본)"
  - id: oai-cache
    resource: https://developers.openai.com/api/docs/guides/prompt-caching
    title: "OpenAI: Prompt caching guide"
  - id: oai-changelog
    resource: https://developers.openai.com/api/docs/changelog
    title: "OpenAI: API changelog"
  - id: anth-cache
    resource: https://platform.claude.com/docs/en/build-with-claude/prompt-caching
    title: "Anthropic: Prompt caching"
  - id: anth-fast
    resource: https://platform.claude.com/docs/en/build-with-claude/fast-mode
    title: "Anthropic: Fast mode"
  - id: anth-release
    resource: https://platform.claude.com/docs/en/release-notes/overview
    title: "Anthropic: Claude Platform release notes"
  - id: py-asyncio
    resource: https://docs.python.org/3/library/asyncio-task.html
    title: "Python: Coroutines and Tasks"
---

# 한 줄 정의

호출마다 시간과 토큰을 재서 가장 긴 곳부터 추론 강도를 낮추고, 서로 기다릴 필요가 없는 호출은 동시에 보내고, 규칙으로 되는 일은 LLM을 부르지 않게 바꾼 뒤, 같은 질문 묶음으로 품질이 그대로인지 확인한다.

# 핵심 용어

- **토큰(Token)**: LLM이 글을 읽고 쓰는 단위. 출력 토큰은 하나씩 차례로 만들어진다.
- **추론 토큰(Reasoning Token)**: 답을 쓰기 전에 모델이 만드는 보이지 않는 토큰. 시간과 요금이 든다.
- **추론 강도(Reasoning Effort)**: 모델이 얼마나 생각할지 정하는 값. 호출마다 정할 수 있다.
- **첫 토큰까지의 시간(TTFT, Time To First Token)**: 요청을 보내고 첫 글자가 올 때까지의 시간. 사람이 느끼는 속도에 가깝다.
- **스트리밍(Streaming)**: 답이 다 만들어지기 전에 만들어진 만큼 바로 보내는 방식.
- **프롬프트 캐싱(Prompt Caching)**: 앞부분이 같은 요청이면 이미 읽은 결과를 다시 쓰는 기능.

# 외워둘 숫자

- 반응 시간의 세 기준: 0.1초(즉시), 1초(생각이 이어짐), 10초(주의의 한계)[^nng]
- 추론 모델에 남겨 둘 여유: 처음 실험할 때 추론과 출력을 합쳐 25,000토큰 이상 (OpenAI 권장)[^oai-reasoning]
- 프롬프트 캐시가 되는 최소 길이: 1,024토큰 (GPT-5.6 이후 모델)[^oai-cache]
- Claude 프롬프트 캐시의 기본 수명: 5분, 선택하면 1시간[^anth-cache]

# 면접 질문

## AI 답변이 너무 느리다는 불만이 왔습니다. 어디부터 보나요?

먼저 잰다. 질문 하나를 처리하는 동안 일어난 LLM 호출과 검색마다 시작, 끝, 입력 토큰, 출력 토큰, 추론 토큰을 남긴다. 같은 질문을 여러 번 보내 중앙값을 쓴다.

그다음 가장 긴 칸부터 네 가지를 차례로 묻는다. 덜 생각해도 되는가, 나란히 부를 수 있는가, 입력에 필요 없는 것이 있는가, 아예 안 불러도 되는가.

한 번에 하나만 바꾸고 매번 정답이 있는 질문 묶음으로 품질을 함께 본다. 여러 개를 한꺼번에 바꾸면 빨라진 이유도, 틀려진 이유도 알 수 없다.

## 비용을 아끼려고 출력 한도를 줄였더니 빈 답이 옵니다. 왜 그런가요?

추론 모델에서는 보이지 않는 추론 토큰도 출력 한도에 들어간다. 추론이 한도를 다 쓰면 보이는 글자가 나오기 전에 멈춘다.[^oai-reasoning]

한도가 아니라 추론 강도를 낮춰야 한다. 한도는 넉넉히 두고 사고를 막는 안전장치로만 쓴다. 그리고 응답 상태를 확인해, 끝까지 못 쓴 답을 "해당 없음"으로 읽지 않게 한다.

## 추론 강도를 전부 최저로 낮추면 안 되나요?

일에 따라 다르다. 정해진 몇 가지 중 하나를 고르는 분류는 낮춰도 잘 된다. "이하"와 "이상"을 구분하고 형식까지 지켜야 하는 일은 낮추면 틀리기 시작한다.

그래서 호출마다 따로 정하고, 한 단계씩 낮추며 확인하고, 깨지면 한 단계 올린다. 값을 적지 않으면 모델의 기본값을 따르는데, 기본값은 모델마다 다르다.[^oai-changelog] 모델을 바꾸는 순간 속도와 품질이 함께 달라질 수 있으니 항상 적어 둔다.

## 여러 호출을 동시에 보낼 때 무엇을 조심하나요?

첫째, 앞의 결과가 필요한 호출은 동시에 보낼 수 없다. 의존 관계부터 그린다.

둘째, 순간 요청 수가 늘어 제공자의 호출 한도에 걸릴 수 있다. 동시에 보내는 수를 제한한다.

셋째, 하나가 실패했을 때를 정한다. 파이썬의 `asyncio.gather`는 기본으로 첫 오류를 바로 올려 보내고, 나머지 작업은 취소되지 않고 계속 돈다.[^py-asyncio] 추천 이유 셋 중 하나만 실패했다면 둘은 보여주는 편이 낫다.

## 스트리밍을 하면 빨라지나요?

전체 시간은 그대로고 **첫 글자가 빨리** 나온다. 사용자가 기다리는 느낌은 크게 준다.

단점은 답을 다 본 뒤에 검사하거나 고칠 수 없다는 점이다. 이미 화면에 나갔기 때문이다. 검사가 필요하면 조금씩 모아서 내보낸다. JSON으로 받아 다음 단계에 넘기는 중간 호출에는 효과가 없다.

# 최신 동향

- **추론량 조절이 기본 기능이 됐다**: OpenAI는 2025년 8월에 `minimal`을 넣었고, 11월의 GPT-5.1은 기본값이 `none`, 2026년 4월의 GPT-5.5는 다시 `medium`이다.[^oai-changelog] Anthropic도 2026년 2월에 effort를 정식으로 내놓아, 토큰 예산을 직접 정하던 방식을 대신한다.[^anth-release]
- **속도를 따로 판다**: OpenAI는 2026년 7월에 Fast mode를 내놓았다. GPT-5.6 Sol 기준 최대 2.5배 빠르고 가격은 2배다.[^oai-changelog] Anthropic의 fast mode(2026년 2월 연구 프리뷰)도 최대 2.5배인데, 출력 속도에만 해당하고 첫 글자까지의 시간은 대상이 아니다.[^anth-fast]
- **캐시가 길어지고 자동이 됐다**: OpenAI는 2026년 10월에 12시간 캐시를 넣었고,[^oai-changelog] Anthropic은 2026년 2월에 자동 캐싱을 내놓았다.[^anth-release] 같은 지시문을 반복해서 보내는 서비스일수록 프롬프트의 순서가 중요해졌다. (추론)

# 이어지는 레슨

## 먼저

- [문서가 AI 답변이 되기까지](rag-pipeline.md): LLM 호출이 서비스 전체의 어디에 있는지

## 다음

- [키워드 검색과 벡터 검색](hybrid-search.md): LLM에게 건넬 글을 찾는 방법
- [캐싱](caching.md): 같은 질문의 답을 다시 쓰는 방법
- [LLM 출력 검증](llm-output-validation.md): 빈 답과 틀린 형식을 걸러내는 방법
- [Python](../entities/python.md): 여러 호출을 나란히 보내는 원리와 서버가 멈추는 코드
- [LangGraph](../entities/langgraph.md): 여러 호출의 순서를 그래프로 그리는 방법

[^nng]: Nielsen Norman Group: Response Times, The 3 Important Limits
[^oai-reasoning]: OpenAI: Reasoning models guide
[^oai-latency]: OpenAI: Latency optimization guide
[^oai-latency-2025]: OpenAI: Latency optimization guide (2025-12-19 보관본)
[^oai-cache]: OpenAI: Prompt caching guide
[^oai-changelog]: OpenAI: API changelog
[^anth-cache]: Anthropic: Prompt caching
[^anth-fast]: Anthropic: Fast mode
[^anth-release]: Anthropic: Claude Platform release notes
[^py-asyncio]: Python: Coroutines and Tasks
