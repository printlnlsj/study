---
type: Concept
title: 문서가 AI 답변이 되기까지
description: PDF에서 꺼낸 글이 데이터베이스와 검색 색인을 거쳐 LLM의 답이 되는 전체 길(RAG)과, 틀린 답의 원인을 찾는 방법.
tags: [ai, llm, search, architecture]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: rag-pipeline.lesson.json
sources:
  - id: rag-paper
    resource: https://arxiv.org/abs/2005.11401
    title: "Lewis 외, 2020: Retrieval-Augmented Generation"
  - id: pymupdf
    resource: https://pymupdf.readthedocs.io/en/latest/faq/
    title: "PyMuPDF: FAQ"
  - id: langchain-rag
    resource: https://docs.langchain.com/oss/python/langchain/rag
    title: "LangChain: RAG"
  - id: oai-retrieval
    resource: https://developers.openai.com/api/docs/guides/retrieval
    title: "OpenAI: Retrieval guide"
  - id: oai-file
    resource: https://developers.openai.com/api/docs/guides/tools-file-search
    title: "OpenAI: File search"
  - id: oai-structured
    resource: https://developers.openai.com/api/docs/guides/structured-outputs
    title: "OpenAI: Structured Outputs"
  - id: es-alias
    resource: https://www.elastic.co/docs/manage-data/data-store/aliases
    title: "Elasticsearch: Aliases"
  - id: es-nrt
    resource: https://www.elastic.co/docs/manage-data/data-store/near-real-time-search
    title: "Elasticsearch: Near real-time search"
  - id: es-bulk
    resource: https://www.elastic.co/docs/api/doc/elasticsearch/operation/operation-bulk
    title: "Elasticsearch: Bulk API"
  - id: lost-middle
    resource: https://arxiv.org/abs/2307.03172
    title: "Liu 외, 2023: Lost in the Middle"
  - id: contextual
    resource: https://www.anthropic.com/engineering/contextual-retrieval
    title: "Anthropic: Contextual Retrieval (2024-09-19)"
  - id: owasp-llm01
    resource: https://genai.owasp.org/llmrisk/llm01-prompt-injection/
    title: "OWASP LLM01: Prompt Injection"
  - id: owasp-llm-2026
    resource: https://cloudsecurityalliance.org/articles/the-owasp-top-10-for-llm-applications-2026-what-changed-and-why-it-matters
    title: "CSA: OWASP Top 10 for LLM Applications 2026, What Changed"
  - id: agentic-rag
    resource: https://arxiv.org/abs/2605.05538
    title: "AgenticRAG: Agentic Retrieval for Enterprise Knowledge Bases (2026-05)"
---

# 한 줄 정의

질문과 관련된 글을 먼저 찾아 LLM에게 함께 주고 그 글에 근거해 답하게 하는 방식(RAG)이며, 답의 품질은 대부분 무엇을 찾아 줬는가에서 정해진다.

# 핵심 용어

- **검색 증강 생성(RAG, Retrieval-Augmented Generation)**: 먼저 찾고, 찾은 글을 보여주며 묻는 방식.
- **환각(Hallucination)**: LLM이 모르는 것을 그럴듯하게 지어내는 현상.
- **조각(Chunk)**: 검색하기 좋은 크기로 나눈 글.
- **임베딩(Embedding)**: 글의 뜻을 숫자 목록으로 바꾼 것.
- **색인(Index)**: 찾기 좋게 정리한 사본. 원본에서 언제든 다시 만들 수 있어야 한다.
- **별칭(Alias)**: 색인을 가리키는 이름표. 새 색인으로 바꿀 때 이것만 옮긴다.
- **구조화된 출력(Structured Outputs)**: LLM의 답을 정한 JSON 모양에 맞추는 기능.

# 외워둘 숫자

- RAG가 필요 없을 수 있는 크기: 문서 전체가 20만 토큰(약 500쪽) 아래[^contextual]
- 조각의 크기 예: 800토큰, 400토큰 겹침 (OpenAI 관리형 검색의 기본값)[^oai-retrieval]
- Elasticsearch에 넣은 문서가 검색되기까지: 기본 1초 간격으로 반영. 최근 30초 안에 검색된 색인만 해당한다[^es-nrt]

# 면접 질문

## RAG를 그림으로 설명해 주세요.

길 두 개를 그린다. **준비하는 길**은 문서에서 글자를 꺼내 검사하고, 원본 DB에 넣고, 조각내어 색인하는 길이다. **답하는 길**은 질문이 오면 색인에서 찾고, 찾은 글과 질문을 LLM에 주고, 답을 검사해 내보내는 길이다.

좋은 점은 모델을 다시 학습하지 않고 문서만 바꿔 최신으로 유지한다는 것이다. 단점은 부품이 많아 고장 날 곳이 늘고, 질문마다 단계가 늘어 느려진다는 것이다.

## 챗봇이 틀린 답을 합니다. 어디부터 보나요?

LLM에게 준 글에 정답이 있었는지 본다.

- 없었다: 검색이 못 찾았거나, 문서가 색인에 없거나, 글자가 깨져 들어갔다.
- 있었다: 글이 너무 많아 묻혔거나, 지시가 모호하거나, 모델이 약하다.

이것을 보려면 질문마다 찾은 글, 보낸 글, 받은 답을 남겨 둬야 한다. 기록 없이 프롬프트부터 고치는 것이 가장 흔한 시간 낭비다.

## 문서를 많이 넣어 주면 더 정확해지지 않나요?

꼭 그렇지 않다. 관련 있는 내용이 가운데에 있으면 성능이 크게 떨어진다는 연구가 있고, 긴 문맥용 모델에서도 나타났다.[^lost-middle] 2023년 연구라 지금 모델에서는 정도가 다를 수 있으니 직접 재 본다.

반대로 문서 전체가 작다면 검색 없이 전부 넣는 편이 단순하고 정확할 수 있다. Anthropic은 20만 토큰을 기준으로 든다.[^contextual]

## 색인을 새로 만드는 동안 서비스는 어떻게 하나요?

옆에 새 색인을 만들고, 문서 수를 원본과 맞춰 본 뒤, 별칭을 한 번에 옮긴다. 앱은 별칭만 부르므로 고칠 것이 없다.[^es-alias]

지우고 다시 만들면 그동안 0건이고, 중간에 실패하면 돌아갈 곳이 없다. 대신 이 방법은 잠시 저장 공간이 두 배로 든다.

대량으로 넣을 때는 응답의 `errors`와 항목별 결과를 확인한다. 일부만 실패할 수 있기 때문이다.[^es-bulk]

## LLM이 정한 JSON 형식으로 답하게 했습니다. 그러면 안전한가요?

모양만 안전하다. 구조화된 출력은 끝까지 완성된 답을 스키마에 맞춰 주지만, 스키마로 적지 못한 업무 규칙은 직접 검사해야 한다.[^oai-structured]

그래서 세 가지를 본다. 모양, 값의 범위, 그리고 근거다. 추천한 상품 번호가 방금 찾은 목록에 없으면 지어낸 것이니 버린다. 숫자를 글자로 주거나 "30 이상"처럼 섞어 주는 경우도 있어서, 쓰기 전에 한 가지 형식으로 맞춘다.

# 최신 동향

- **한 번 찾기에서 여러 번 찾기로**: LLM에게 검색, 열기, 요약 도구를 주고 스스로 다시 찾게 하는 방식이 늘고 있다. 2026년 5월의 한 논문은 한 번만 찾는 방식보다 나은 결과를 보고했다.[^agentic-rag] 호출이 늘어 느려지는 비용은 따로 재야 한다. (추론)
- **관리형 RAG**: OpenAI의 파일 검색은 올린 파일을 뜻 검색과 키워드 검색으로 함께 찾아 준다.[^oai-file] 조각내기와 색인을 직접 만들지 않아도 되지만, 왜 못 찾았는지 들여다보기는 어려워진다. (추론)
- **LLM 보안 목록 2026년판**: OWASP의 LLM 앱 위험 목록이 새로 나왔다. 프롬프트 주입이 여전히 1위이고, 벡터와 임베딩의 약점은 8위에서 9위가 됐다.[^owasp-llm-2026]

# 이어지는 레슨

## 먼저

- [요청 한 번의 여정](request-journey.md): 브라우저의 질문이 챗봇 서버에 닿기까지

## 다음

- [배치 처리](batch-processing.md): 준비하는 길, 문서 수천 개를 밤새 안전하게 넣는 방법
- [키워드 검색과 벡터 검색](hybrid-search.md): 답하는 길의 첫 칸, 맞는 글을 찾는 방법
- [LLM 응답 속도 줄이기](llm-latency.md): 답하는 길의 마지막 칸, 기다림을 줄이는 방법
- [LLM 출력 검증](llm-output-validation.md): 모양과 값을 검사하는 방법
- [LangChain](../entities/langchain.md): 이 길의 부품을 이어 주는 도구
- [Elasticsearch](../entities/elasticsearch.md): 검색 색인의 속

[^rag-paper]: Lewis 외, 2020: Retrieval-Augmented Generation
[^pymupdf]: PyMuPDF: FAQ
[^langchain-rag]: LangChain: RAG
[^oai-retrieval]: OpenAI: Retrieval guide
[^oai-file]: OpenAI: File search
[^oai-structured]: OpenAI: Structured Outputs
[^es-alias]: Elasticsearch: Aliases
[^es-nrt]: Elasticsearch: Near real-time search
[^es-bulk]: Elasticsearch: Bulk API
[^lost-middle]: Liu 외, 2023: Lost in the Middle
[^contextual]: Anthropic: Contextual Retrieval (2024-09-19)
[^owasp-llm01]: OWASP LLM01: Prompt Injection
[^owasp-llm-2026]: CSA: OWASP Top 10 for LLM Applications 2026, What Changed
[^agentic-rag]: AgenticRAG: Agentic Retrieval for Enterprise Knowledge Bases (2026-05)
