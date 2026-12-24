---
type: Entity
title: LangChain
description: 회사마다 다른 LLM 호출을 한 모양으로 맞추고, 도구를 쓰는 에이전트의 반복을 대신 돌려주는 프레임워크와 그 값.
tags: [langchain, ai, llm, agent, python]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: langchain.lesson.json
sources:
  - id: products
    resource: https://docs.langchain.com/oss/python/concepts/products
    title: "LangChain: Frameworks, runtimes, and harnesses"
  - id: models
    resource: https://docs.langchain.com/oss/python/langchain/models
    title: "LangChain: Models"
  - id: messages
    resource: https://docs.langchain.com/oss/python/langchain/messages
    title: "LangChain: Messages"
  - id: structured
    resource: https://docs.langchain.com/oss/python/langchain/structured-output
    title: "LangChain: Structured output"
  - id: tools
    resource: https://docs.langchain.com/oss/python/langchain/tools
    title: "LangChain: Tools"
  - id: agents
    resource: https://docs.langchain.com/oss/python/langchain/agents
    title: "LangChain: Agents"
  - id: middleware
    resource: https://docs.langchain.com/oss/python/langchain/middleware/built-in
    title: "LangChain: Built-in middleware"
  - id: splitters
    resource: https://docs.langchain.com/oss/python/integrations/splitters/index
    title: "LangChain: Text splitters"
  - id: chunking
    resource: https://docs.langchain.com/oss/python/langchain/chunking
    title: "LangChain: Chunking"
  - id: v1
    resource: https://docs.langchain.com/oss/python/migrate/langchain-v1
    title: "LangChain: v1 migration guide"
  - id: community
    resource: https://github.com/langchain-ai/langchain-community/issues/674
    title: "langchain-community: Sunset 공지"
  - id: blog
    resource: https://www.langchain.com/blog/building-langgraph
    title: "LangChain Blog: Building LangGraph"
  - id: security
    resource: https://docs.langchain.com/oss/python/security-policy
    title: "LangChain: Security policy"
  - id: cve
    resource: https://github.com/langchain-ai/langchain/security/advisories/GHSA-c67j-w6g6-q2cm
    title: "LangChain: CVE-2025-68664 보안 권고"
  - id: changelog
    resource: https://docs.langchain.com/oss/python/releases/changelog
    title: "LangChain: Changelog"
  - id: pypi
    resource: https://pypi.org/project/langchain/
    title: "PyPI: langchain"
---

# 한 줄 정의

어느 회사의 LLM이든 같은 방법으로 부르게 해 주고, 모델이 부탁한 도구를 실행해 다시 묻는 반복(에이전트)을 대신 돌려주는 파이썬·자바스크립트 프레임워크다.

# 핵심 용어

- **메시지(Message)**: 모델과 주고받는 말의 단위. System, Human, AI, Tool 네 가지.
- **도구(Tool)**: 모델이 불러 달라고 부탁할 수 있는 우리 함수.
- **도구 호출(Tool Calling)**: 모델이 도구 이름과 값을 적어 돌려주는 것. 실행은 앱이 한다.
- **구조화 출력(Structured Output)**: 답을 정해 둔 칸에 채워 받는 방식.
- **에이전트(Agent)**: 모델이 다음 할 일을 정하며 끝날 때까지 되풀이하는 구조.
- **미들웨어(Middleware)**: 그 반복의 사이사이에 끼우는 코드.
- **리트리버(Retriever)**: 글자를 받아 관련 문서 목록을 돌려주는 부품.

# 외워둘 숫자

- 다른 제한이 없을 때 `create_agent`가 멈추는 곳: 9,999단계[^agents]
- 글 자르기의 출발점: 문서 예제는 1,000자에 겹침 200자, 겹침은 10~20%[^chunking]
- 다시 시도하는 오류: 네트워크 오류, 429, 5xx. 401과 404는 다시 하지 않는다[^models]
- 확인한 버전: langchain 1.7.1, Python 3.11 이상 (2026년 12월)[^pypi]

# 면접 질문

## LangChain을 왜 썼나요? 없어도 되지 않나요?

없어도 된다. 모델 호출은 HTTP 요청이다. 쓴 이유는 되풀이되는 일이었다. 회사별로 다른 형식, 도구 실행과 다시 묻기, 문서 읽기와 자르기, 호출 기록을 직접 짜지 않아도 됐다.

대신 한 겹이 더 생긴다. 오류를 따라가기 어렵고 버전이 바뀔 때 코드도 바뀐다. 그래서 업무 규칙은 프레임워크 밖의 함수에 두고, 호출이 한두 개뿐인 기능은 제공사 SDK로 바로 부르는 편이 낫다.

## 도구 호출은 실제로 어떻게 동작하나요?

질문과 함께 도구의 이름, 설명, 받을 값의 모양을 보낸다. 모델은 글 대신 "이 도구를 이 값으로 불러 달라"는 부탁을 돌려준다. **실행은 우리 코드가 하고**, 결과를 메시지로 붙여 다시 묻는다.[^models] 제공사가 자기 서버에서 돌리는 내장 도구만 예외다.

그래서 책임도 우리에게 있다. 모델이 적은 값은 사용자 입력처럼 다룬다. 로그인한 사람의 권한으로 조회하고, 지우거나 돈이 나가는 도구는 실행 전에 확인을 받는다.

## 에이전트가 끝없이 돕니다. 어떻게 막나요?

먼저 횟수를 제한한다. 기본 한도는 9,999단계라 안전장치로 보기 어렵다.[^agents] 모델 호출 횟수를 막는 미들웨어를 붙이고, 넘으면 "여기까지 알아냈습니다"라고 답하게 한다.

그다음 왜 도는지 본다. 대개 도구의 답이 모호하다. "없음" 대신 무엇이 없고 다음에 무엇을 하면 되는지 적어 준다. 비슷한 도구가 둘이면 설명을 분명히 가른다.

## 에이전트와 정해진 흐름 중 무엇을 고르나요?

순서를 미리 알면 정해진 흐름으로 만든다. 빠르고, 비용을 예상할 수 있고, 시험하기 쉽다. 질문마다 필요한 단계가 달라서 미리 적을 수 없을 때 에이전트를 쓴다.

둘을 섞을 수도 있다. 큰 순서는 [LangGraph](langgraph.md)로 고정하고 한 단계 안에서만 모델에게 맡긴다.

## LangChain을 쓸 때 보안에서 무엇을 보나요?

도구의 권한을 좁힌다. 공식 문서도 권한을 최소로 주고, 줄 수 있는 권한은 언젠가 잘못 쓰인다고 가정하라고 한다.[^security] 읽기만 하면 되는 도구에 쓰기 권한이 있는 DB 계정을 주지 않는다.

버전도 본다. 2025년 12월에 공개된 심각한 취약점은 LLM의 답에 섞인 값이 객체로 되살아날 수 있는 문제였다. langchain-core 1.2.5와 0.3.81에서 고쳤다.[^cve]

# 최신 동향

- **1.0에서 새로 정리됐다**: 2025년 10월에 1.0이 나오며 `create_agent`와 미들웨어가 중심이 됐고, 예전 체인은 `langchain-classic`으로 옮겨졌다.[^changelog][^v1] 그 전에 쓰인 글의 코드는 그대로 돌지 않는 것이 많다. (추론)
- **통합 모음집이 끝났다**: 2026년 5월에 `langchain-community`가 종료됐다.[^community] 새 코드는 `langchain-openai`처럼 따로 나온 패키지를 쓴다.
- **MCP가 안으로 들어왔다**: 2026년 9월의 1.4에 `langchain.mcp`가 베타로 들어왔다. 11월의 1.5부터는 Python 3.11 이상이 필요하다.[^changelog]

# 이어지는 레슨

## 먼저

- [문서가 AI 답변이 되기까지](../concepts/rag-pipeline.md): LLM 호출이 서비스 어디에 있는지
- [Python](python.md): 모델의 답을 기다리는 서버가 도는 방법

## 다음

- [LangGraph](langgraph.md): 갈림길, 멈춤, 이어하기를 직접 그리는 방법
- [LLM 응답 속도 줄이기](../concepts/llm-latency.md): 호출이 여러 번이라 느릴 때
- [LLM 출력 검증](../concepts/llm-output-validation.md): 모양은 맞고 내용은 틀린 답을 거르는 방법

[^products]: LangChain: Frameworks, runtimes, and harnesses
[^models]: LangChain: Models
[^messages]: LangChain: Messages
[^structured]: LangChain: Structured output
[^tools]: LangChain: Tools
[^agents]: LangChain: Agents
[^middleware]: LangChain: Built-in middleware
[^splitters]: LangChain: Text splitters
[^chunking]: LangChain: Chunking
[^v1]: LangChain: v1 migration guide
[^community]: langchain-community: Sunset 공지
[^blog]: LangChain Blog: Building LangGraph
[^security]: LangChain: Security policy
[^cve]: LangChain: CVE-2025-68664 보안 권고
[^changelog]: LangChain: Changelog
[^pypi]: PyPI: langchain
