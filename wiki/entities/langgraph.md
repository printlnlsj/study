---
type: Entity
title: LangGraph
description: AI의 일하는 순서를 상태, 노드, 엣지로 그리고, 꺼져도 이어서 실행하고, 중간에 사람의 확인을 받는 실행기.
tags: [langgraph, ai, llm, agent, python]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: langgraph.lesson.json
sources:
  - id: graph
    resource: https://docs.langchain.com/oss/python/langgraph/graph-api
    title: "LangGraph: Graph API overview"
  - id: conflict
    resource: https://docs.langchain.com/oss/python/langgraph/errors/INVALID_CONCURRENT_GRAPH_UPDATE
    title: "LangGraph: INVALID_CONCURRENT_GRAPH_UPDATE"
  - id: flow
    resource: https://docs.langchain.com/oss/python/langgraph/graph-api-control-flow
    title: "LangGraph: Control flow"
  - id: ckpt
    resource: https://docs.langchain.com/oss/python/langgraph/checkpointers
    title: "LangGraph: Checkpointers"
  - id: persist
    resource: https://docs.langchain.com/oss/python/langgraph/persistence
    title: "LangGraph: Persistence"
  - id: fault
    resource: https://docs.langchain.com/oss/python/langgraph/fault-tolerance
    title: "LangGraph: Fault tolerance"
  - id: interrupt
    resource: https://docs.langchain.com/oss/python/langgraph/interrupts
    title: "LangGraph: Interrupts"
  - id: changelog
    resource: https://docs.langchain.com/oss/python/releases/changelog
    title: "LangChain: Changelog"
  - id: v1
    resource: https://docs.langchain.com/oss/python/migrate/langgraph-v1
    title: "LangGraph: v1 migration guide"
  - id: blog
    resource: https://www.langchain.com/blog/langchain-langgraph-1dot0
    title: "LangChain Blog: LangChain and LangGraph 1.0"
  - id: cve
    resource: https://github.com/langchain-ai/langgraph/security/advisories/GHSA-wwqv-p2pp-99h5
    title: "LangGraph: CVE-2025-64439 보안 권고"
  - id: cve2
    resource: https://github.com/langchain-ai/langgraph/security/advisories/GHSA-g48c-2wqr-h844
    title: "LangGraph: CVE-2026-28277 보안 권고"
  - id: pypi
    resource: https://pypi.org/project/langgraph/
    title: "PyPI: langgraph"
---

# 한 줄 정의

AI가 일하는 순서를 상태, 노드, 엣지로 된 그래프로 적으면, 갈림길과 반복을 실행하고 단계마다 저장해 꺼져도 이어 가고 중간에 사람을 기다릴 수 있게 해 주는 실행기다.

# 핵심 용어

- **상태(State)**: 모든 노드가 함께 읽고 쓰는 메모.
- **노드(Node)**: 상태를 받아 일하고 바꾼 칸만 돌려주는 함수.
- **조건부 엣지(Conditional Edge)**: 상태를 보고 다음 노드를 고르는 길.
- **슈퍼스텝(Superstep)**: 함께 도는 노드들의 한 묶음. 전부 반영되거나 하나도 반영되지 않는다.
- **리듀서(Reducer)**: 상태의 한 칸에서 원래 값과 새 값을 합치는 규칙.
- **체크포인터(Checkpointer)**: 슈퍼스텝마다 상태를 저장하는 부품.
- **스레드(Thread)**: `thread_id`로 구분하는 대화 하나.
- **인터럽트(Interrupt)**: 노드 안에서 멈추고 바깥의 답을 기다리는 기능.

# 외워둘 숫자

- 재귀 한도의 기본값: 10,007단계. 1.0.5까지는 25였다[^graph][^changelog]
- 재시도 정책의 기본값: 첫 시도를 포함해 3번, 0.5초에서 시작해 2배씩[^fault]
- 확인한 버전: langgraph 1.3.6, Python 3.11 이상 (2026년 12월)[^pypi]

# 면접 질문

## LangGraph는 LangChain과 무엇이 다른가요?

LangChain은 모델과 도구를 부르는 **부품과 기본 에이전트**를 준다. LangGraph는 그 부품을 **어떤 순서로 돌릴지** 적고 실행한다. LangChain의 `create_agent`도 LangGraph 위에서 돈다.

도구를 쓰는 보통의 에이전트면 `create_agent`로 시작한다. 정해진 순서와 모델의 판단을 섞거나, 오래 걸리거나, 중간에 사람을 기다려야 하면 LangGraph로 직접 그린다.[^blog]

## 상태는 어떻게 설계하나요?

다음 노드가 쓸 **재료**만 둔다. 질문, 종류, 찾은 문서, 시도 횟수 같은 것이다. 완성된 프롬프트나 화면용 글은 노드 안에서 만든다.

나란히 쓰는 칸에는 리듀서를 적는다. 없으면 오류가 난다.[^conflict] 이어 붙이는 칸은 줄지 않으니 되풀이되는 흐름에서 언제 비울지도 정한다.

## 실행 중에 서버가 꺼지면 어떻게 되나요?

체크포인터가 없으면 처음부터 다시 한다. 있으면 마지막으로 저장된 슈퍼스텝에서 이어 간다. 같은 묶음에서 이미 성공한 노드는 다시 돌리지 않는다.[^ckpt]

조심할 것은 하다 만 노드다. **첫 줄부터 다시** 돈다. 메일 보내기나 환불처럼 바깥에 흔적을 남기는 일은 멱등 키를 붙이거나 노드를 따로 떼어 낸다.

## 사람의 승인을 받는 단계는 어떻게 만드나요?

노드에서 `interrupt`를 부르면 상태를 저장하고 멈춘다. 답이 오면 `Command(resume=답)`을 같은 `thread_id`로 보낸다. 그래서 체크포인터가 꼭 있어야 한다.[^interrupt]

승인을 기다리는 동안 아무것도 돌지 않으니 며칠이 걸려도 된다. 다시 시작하면 노드의 첫 줄부터 도니까, 승인 전에 실행되면 안 되는 일은 `interrupt` 뒤에 둔다. 며칠 사이 주문 상태가 바뀌었을 수 있으므로 실행 직전에 다시 확인한다.

## 언제 쓰지 않나요?

순서대로 함수 몇 개를 부르면 끝나는 일에는 쓰지 않는다. 갈림길도, 되돌아가기도, 기다림도 없으면 그래프는 읽을 것만 늘린다.

체크포인트의 값도 있다. 단계마다 저장되어 계속 쌓이고, 대화 내용이 그대로 남는다. 보관 기간과 접근 권한을 정할 수 없다면 저장부터 켜지 않는다.

# 최신 동향

- **재귀 한도가 크게 올랐다**: 2026년 1월의 1.0.6부터 기본값이 25에서 10,000으로 바뀌었고 지금은 10,007이다.[^changelog][^graph] 25에 걸려 멈추던 무한 반복이 이제는 비용이 될 때까지 돈다. (추론)
- **노드마다 시간 제한**: 2026년 5월의 1.2에 노드별 시간 제한과 오류 처리기가 들어왔다. 시간 제한은 비동기 노드에서만 된다.[^changelog][^fault]
- **에이전트 만들기는 LangChain으로 옮겨졌다**: 1.0부터 `create_react_agent` 대신 `langchain.agents.create_agent`를 쓴다.[^v1]
- **저장된 상태의 보안**: 저장한 상태를 되살리는 부분의 취약점이 2025년 11월과 2026년에 잇달아 고쳐졌다.[^cve][^cve2] 체크포인트 저장소의 쓰기 권한을 좁히고 버전을 올린다.

# 이어지는 레슨

## 먼저

- [LangChain](langchain.md): 노드 안에서 모델과 도구를 부르는 방법

## 다음

- [중복 저장 막기](../concepts/duplicate-save.md): 두 번 실행돼도 한 번만 반영되게 하는 방법
- [LLM 응답 속도 줄이기](../concepts/llm-latency.md): 노드를 나란히 돌려 빠르게 만드는 방법
- [승인 흐름](../concepts/approval-flow.md): 사람의 확인이 여러 단계일 때

[^graph]: LangGraph: Graph API overview
[^conflict]: LangGraph: INVALID_CONCURRENT_GRAPH_UPDATE
[^flow]: LangGraph: Control flow
[^ckpt]: LangGraph: Checkpointers
[^persist]: LangGraph: Persistence
[^fault]: LangGraph: Fault tolerance
[^interrupt]: LangGraph: Interrupts
[^changelog]: LangChain: Changelog
[^v1]: LangGraph: v1 migration guide
[^blog]: LangChain Blog: LangChain and LangGraph 1.0
[^cve]: LangGraph: CVE-2025-64439 보안 권고
[^cve2]: LangGraph: CVE-2026-28277 보안 권고
[^pypi]: PyPI: langgraph
