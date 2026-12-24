---
type: Entity
title: LangChain
description: provider마다 다른 LLM API를 공통 인터페이스로 맞추고, tool을 쓰는 agent loop를 대신 돌려주는 프레임워크와 그 트레이드오프.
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
  - id: install
    resource: https://docs.langchain.com/oss/python/langchain/install
    title: "LangChain: Install"
  - id: custommw
    resource: https://docs.langchain.com/oss/python/langchain/middleware/custom
    title: "LangChain: Custom middleware"
  - id: stm
    resource: https://docs.langchain.com/oss/python/langchain/short-term-memory
    title: "LangChain: Short-term memory"
  - id: ltm
    resource: https://docs.langchain.com/oss/python/langchain/long-term-memory
    title: "LangChain: Long-term memory"
  - id: stream
    resource: https://docs.langchain.com/oss/python/langchain/streaming
    title: "LangChain: Streaming"
  - id: retopt
    resource: https://docs.langchain.com/oss/python/langchain/retrieval-optimization
    title: "LangChain: Improve retrieval quality"
  - id: runnable
    resource: https://reference.langchain.com/python/langchain-core/runnables
    title: "LangChain Reference: Runnables"
  - id: lcmcp
    resource: https://docs.langchain.com/oss/python/langchain/mcp
    title: "LangChain: Model Context Protocol"
  - id: guard
    resource: https://docs.langchain.com/oss/python/langchain/guardrails
    title: "LangChain: Guardrails"
  - id: hitl
    resource: https://docs.langchain.com/oss/python/langchain/human-in-the-loop
    title: "LangChain: Human-in-the-loop"
  - id: unit
    resource: https://docs.langchain.com/oss/python/langchain/test/unit-testing
    title: "LangChain: Unit testing"
  - id: evals
    resource: https://docs.langchain.com/oss/python/langchain/test/evals
    title: "LangChain: Agent evals"
  - id: lseval
    resource: https://docs.langchain.com/langsmith/evaluation-concepts
    title: "LangSmith: Evaluation concepts"
  - id: trace
    resource: https://docs.langchain.com/langsmith/trace-with-langchain
    title: "LangSmith: Trace LangChain agents"
  - id: mask
    resource: https://docs.langchain.com/langsmith/mask-inputs-outputs
    title: "LangSmith: Prevent logging of sensitive data in traces"
---

# 한 줄 정의

어느 provider의 LLM이든 같은 인터페이스로 호출하게 해 주고, 모델이 요청한 tool을 실행해 다시 호출하는 agent loop를 대신 돌려주는 Python·JavaScript 프레임워크다.

# 핵심 용어

- **Message**: 모델과 주고받는 단위. System, Human, AI, Tool 네 가지.
- **Tool**: 모델이 호출을 요청할 수 있는 우리 함수.
- **Tool Calling**: 모델이 tool 이름과 argument를 돌려주는 것. Function Calling이라고도 한다. 실행은 앱이 한다.
- **Structured Output**: 답을 정해 둔 schema에 맞춰 받는 방식.
- **에이전트(Agent)**: tool call이 없을 때까지 모델 호출과 tool 실행을 되풀이하는 구조.
- **미들웨어(Middleware)**: agent loop의 모델 호출과 tool 실행 앞뒤에 끼우는 코드.
- **Checkpointer와 Store**: Checkpointer는 thread 하나의 state를, Store는 thread를 넘어 남길 데이터를 저장한다.
- **Retriever**: 문자열 query를 받아 관련 `Document` 목록을 돌려주는 컴포넌트.
- **Runnable과 LCEL**: `invoke`, `stream`, `batch`를 가진 실행 단위와, 그것을 `|`로 잇는 문법.

# 외워둘 숫자

- `create_agent`의 `recursion_limit`: 9,999[^agents]
- Chunking의 출발점: 문서 예제는 `chunk_size` 1,000자에 `chunk_overlap` 200자, overlap은 10~20%[^chunking]
- `max_retries` 기본값: 통합마다 다르다. `ChatOpenAI`와 `ChatAnthropic`은 2, `ChatGoogleGenerativeAI`는 6, `ChatOllama`는 retry 없음[^models]
- Retry 대상: 네트워크 오류, 429, 5xx. 401과 404는 retry하지 않는다[^models]
- 확인한 버전: langchain 1.7.1, Python 3.11 이상 (2026년 12월)[^pypi]

# 전체 정리

## 시작하기: 설치와 패키지 구조

LangChain은 패키지 하나가 아니다. 본체를 깔고, 쓰는 provider의 패키지를 따로 더한다.[^install]

```bash
uv add langchain langchain-openai
export OPENAI_API_KEY=...
```

| 패키지 | 담긴 것 |
|---|---|
| `langchain` | `create_agent`, middleware, `init_chat_model` |
| `langchain-core` | Message, tool, Runnable 같은 공통 인터페이스 |
| `langchain-openai`, `langchain-anthropic` | provider별 통합 |
| `langchain-text-splitters` | Text Splitter |
| `langgraph` | agent를 실제로 돌리는 runtime |
| `langchain-classic` | 1.0 전의 chain과 retriever |

이름이 비슷한 제품 셋도 구분한다. **LangChain**은 추상화를 주는 프레임워크, **LangGraph**는 persistence와 interrupt를 맡는 runtime, **Deep Agents**는 prompt와 tool, subagent까지 미리 차려 둔 harness다.[^products] **LangSmith**는 tracing과 evaluation을 맡는 별도 서비스다.

조심할 것은 버전이다. provider 패키지와 `langchain-core`는 따로 올라가므로 lock 파일로 함께 고정한다. 검색해서 나온 예제가 `from langchain.chains import ...`로 시작하면 1.0 전의 코드다.

## Chat Model과 Message

`init_chat_model("provider:model")`이 provider에 맞는 클래스를 만들어 준다.[^models] 모델 이름을 설정값으로 빼 두면 배포 없이 바꿀 수 있다.

```python
from langchain.chat_models import init_chat_model

model = init_chat_model("openai:gpt-6.2-sol", timeout=30, max_retries=2)
answer = model.invoke([
    {"role": "system", "content": "쇼핑몰 상담원이다. 짧게 답한다."},
    {"role": "user", "content": "등산화 추천해줘"},
])
print(answer.text, answer.usage_metadata)
```

| 읽을 것 | 담긴 것 |
|---|---|
| `message.text` | 텍스트만 이은 문자열 |
| `message.content_blocks` | text, reasoning, image 등을 provider와 상관없는 형식으로 본 목록 |
| `message.tool_calls` | 모델이 요청한 tool call |
| `message.usage_metadata` | input, output 토큰 수 |

`content`는 provider마다 문자열이기도 하고 list이기도 하다. 그래서 `text`나 `content_blocks`를 읽는 편이 안전하다.[^messages]

- **`timeout`을 꼭 준다.** 주지 않으면 SDK 기본값을 따르는데, 웹 요청이 기다릴 시간보다 길 때가 많다. (추론)
- 공통 인터페이스라도 모델의 능력까지 같아지지는 않는다. context window나 reasoning 지원은 `model.profile`로 확인한다.
- `temperature` 같은 parameter의 지원 여부도 모델마다 다르다. 요청 parameter의 뜻은 [OpenAI API](openai-api.md)에 있다.

## Tool, ToolRuntime, MCP

`@tool`을 붙인 함수의 이름, docstring, type hint가 모델에게 보내는 tool schema가 된다.[^tools] 로그인한 사용자처럼 **모델이 정하면 안 되는 값**은 `ToolRuntime`으로 받는다. `runtime` argument는 schema에 들어가지 않는다.

```python
from dataclasses import dataclass
from langchain.tools import tool, ToolRuntime

@dataclass
class Ctx:
    user_id: str

@tool
def find_order(order_id: int, runtime: ToolRuntime[Ctx]) -> str:
    """주문 번호로 배송 상태를 조회한다."""
    if ORDERS.get(order_id) != runtime.context.user_id:
        return f"{order_id}번 주문이 없다. 번호를 다시 물어본다."
    return "배송 중"

print(find_order.args)
```

```text
{'order_id': {'title': 'Order Id', 'type': 'integer'}}
```

`runtime`에서 자주 쓰는 것은 넷이다.

- `runtime.state`: 지금 대화의 state
- `runtime.context`: 실행할 때 넘긴 고정 값(user ID, 권한)
- `runtime.store`: long-term memory
- `runtime.stream_writer`: 진행 상황 내보내기

설계할 때는 이렇게 한다.

- 이름은 `snake_case`로 쓴다. 공백이 든 이름을 거절하는 provider가 있다.[^tools]
- 결과는 필요한 field만 짧게 돌려준다. 결과 전체가 다음 호출의 input이 된다.
- 모델은 tool call을 여러 개 한꺼번에 요청할 수 있다. 같은 row를 고치는 tool이면 동시 실행을 대비한다.
- tool이 많으면 schema만으로 input이 커지고 잘못 고르는 일도 는다. 단계마다 필요한 tool만 보이게 한다.

**MCP(Model Context Protocol)** server가 내놓은 tool도 쓸 수 있다. `MCPAdapter`로 읽어 agent에 그대로 넣는다. `langchain[mcp]`를 깔아야 하고 1.4부터 들어온 beta 기능이다.[^lcmcp]

```python
from langchain.agents import create_agent
from langchain.mcp import MCPAdapter

async def main():
    async with MCPAdapter("https://example.com/mcp") as adapter:
        tools = await adapter.list_tools()
        agent = create_agent("openai:gpt-6.2-sol", tools)
        return await agent.ainvoke({"messages": "이번 달 주문을 보여줘"})
```

- URL이면 Streamable HTTP, `Path`면 stdio로 연결한다.
- 예전 `langchain-mcp-adapters`의 `MultiServerMCPClient`는 이것으로 바뀌었다.[^changelog]
- 남이 만든 server의 tool 설명도 prompt에 들어간다. 믿을 수 있는 server만 붙이고, 지우거나 보내는 tool에는 승인을 건다. protocol과 보안은 [MCP](mcp.md)에 있다.

## Structured Output

모델 하나만 쓸 때는 `with_structured_output(Schema)`, agent에서는 `response_format=Schema`를 쓴다. agent의 결과는 `result["structured_response"]`에 담긴다.[^structured]

| 전략 | 방법 | 언제 |
|---|---|---|
| `ProviderStrategy` | provider가 schema를 강제한다 | 지원하는 모델이면 이쪽이 가장 믿을 만하다 |
| `ToolStrategy` | schema를 가짜 tool로 만들어 호출하게 한다 | 그 밖의 tool calling 모델 |
| schema만 넘기기 | 모델의 profile을 보고 위 둘 중에서 고른다 | 기본 |

```python
from typing import Literal
from pydantic import BaseModel, Field
from langchain.agents import create_agent

class Ticket(BaseModel):
    kind: Literal["배송", "환불", "기타"]
    order_id: int | None = Field(description="주문 번호, 없으면 비움")

agent = create_agent("openai:gpt-6.2-sol", tools=[find_order], response_format=Ticket)
```

`ToolStrategy`는 validation에 실패하면 오류를 모델에게 돌려주고 다시 시키는 것이 기본이다(`handle_errors=True`).[^structured] 편하지만 그만큼 호출이 는다.

- JSON Schema를 dict로 넘길 때는 전략으로 직접 감싸야 한다. 자동으로 알아보지 못한다.
- 모델이 답을 거절하면 schema에 맞는 값이 아예 없다. refusal을 오류로 처리하는 길을 만든다.
- validator와 `ValidationError`는 [Pydantic](pydantic.md)에 있다.

## create_agent와 Middleware

`create_agent(model, tools, system_prompt=..., middleware=[...])`가 agent loop를 만든다. 돌려주는 것은 컴파일된 LangGraph graph다. loop가 멈추지 않는 문제는 단계 7과 8에서 봤다.

직접 만드는 middleware는 hook 두 종류로 나뉜다.[^custommw]

| 종류 | Hook | 쓰임 |
|---|---|---|
| Node-style | `before_agent`, `before_model`, `after_model`, `after_agent` | 로깅, 검증, state 갱신 |
| Wrap-style | `wrap_model_call`, `wrap_tool_call` | retry, 캐시, 모델 바꾸기 |

```python
@before_model
def a(state, runtime): print("before", len(state["messages"]))

@wrap_model_call
def timed(request, handler):
    response = handler(request)   # 부르지 않으면 모델 호출을 건너뛴다
    print("wrap")
    return response

@after_model
def b(state, runtime): print("after", len(state["messages"]))

create_agent(model, tools=[], middleware=[a, timed, b]).invoke({"messages": "hi"})
```

```text
before 1
wrap
after 2
```

**순서에 뜻이 있다.** `before_*`는 목록 순서대로, `after_*`는 거꾸로 돌고, `wrap_*`은 앞의 것이 뒤의 것을 감싼다.[^custommw] 그래서 PII를 가리는 middleware는 로깅보다 앞에 둔다.

지금 state에 맞춰 system prompt를 바꾸려면 `@dynamic_prompt`를 쓴다. 이렇게 모델에게 무엇을 보일지 고르는 일을 **context engineering**이라고 부른다.

## Short-term과 Long-term Memory

LLM API는 앞의 대화를 기억하지 않는다. 매번 message 목록을 다시 보내는 것이고, 그 목록을 저장하는 곳이 필요하다.

| | Short-term memory | Long-term memory |
|---|---|---|
| 범위 | `thread_id` 하나 | 여러 thread |
| 저장하는 것 | Checkpointer | Store |
| 예 | 이 대화의 message | 회원의 신발 사이즈 |

```python
agent = create_agent(model, tools=[], checkpointer=InMemorySaver())
t1 = {"configurable": {"thread_id": "t1"}}

agent.invoke({"messages": "나는 민수"}, t1)
print(len(agent.invoke({"messages": "내 이름은?"}, t1)["messages"]))
print(len(agent.invoke({"messages": "내 이름은?"},
                       {"configurable": {"thread_id": "t2"}})["messages"]))
```

```text
4
2
```

`thread_id`가 같으면 앞의 대화가 이어지고, 다르면 새로 시작한다. `InMemorySaver`는 프로세스가 꺼지면 사라지므로 운영에서는 DB에 저장하는 checkpointer를 쓴다.[^stm]

long-term memory는 tool 안에서 `runtime.store.put(("users", user_id), "shoe", {"size": 270})`처럼 namespace와 key로 저장한다.[^ltm]

- 대화가 길어지면 context window를 넘는다. 오래된 message를 자르거나(trim), 지우거나(`RemoveMessage`), `SummarizationMiddleware`로 요약한다.
- 자를 때 tool call과 그 `ToolMessage`는 짝으로 남긴다. 짝이 깨지면 대부분의 provider가 요청을 거절한다.[^stm]
- `thread_id`를 클라이언트가 준 값 그대로 쓰지 않는다. 남의 대화가 열린다. 로그인한 사용자의 것인지 확인한다.

## Streaming

`invoke` 대신 `stream`을 쓰면 중간 결과가 온다. 무엇을 받을지는 `stream_mode`로 고른다.[^stream]

| `stream_mode` | 받는 것 | 쓰임 |
|---|---|---|
| `messages` | LLM token과 metadata | 채팅 화면 |
| `updates` | 단계가 끝날 때마다 바뀐 state | "주문 조회 중" 표시 |
| `custom` | tool이 직접 보낸 값 | 진행률 |

```python
for chunk in agent.stream({"messages": "1024번?"}, context=Ctx("u1"),
                          stream_mode="updates", version="v2"):
    print(chunk["type"], list(chunk["data"]))
```

```text
updates ['model']
updates ['tools']
updates ['model']
```

모델 호출, tool 실행, 모델 호출의 순서가 그대로 보인다. mode를 list로 주면 섞여 오고, `chunk["type"]`으로 가른다.

- agent를 다른 graph의 node로 넣으면 안쪽 token이 나오지 않는다. `subgraphs=True`를 준다.[^stream]
- tool call의 argument는 JSON 조각으로 온다. 다 모인 뒤에 파싱한다.
- 이미 보낸 글은 거둘 수 없다. output을 검사해야 하는 서비스는 streaming과 검사 중 무엇을 먼저 할지 정한다.

체감 속도에 주는 효과는 [LLM 응답 속도 줄이기](../concepts/llm-latency.md)에 있다.

## Retrieval 컴포넌트

문서를 `Document`(본문 `page_content`와 `metadata`)로 읽고, Text Splitter로 자르고, Embedding Model로 벡터로 바꿔 Vector Store에 넣는다. 단계 9가 그 그림이다.

문서에 제목 구조가 있으면 그 구조로 먼저 자른다. 제목이 `metadata`에 남아 나중에 filter와 citation에 쓸 수 있다.[^chunking]

```python
from langchain_text_splitters import MarkdownHeaderTextSplitter

splitter = MarkdownHeaderTextSplitter([("#", "title"), ("##", "section")])
for doc in splitter.split_text("# 반품\n## 기간\n7일 안\n## 비용\n3,000원"):
    print(doc)
```

```text
page_content='7일 안' metadata={'title': '반품', 'section': '기간'}
page_content='3,000원' metadata={'title': '반품', 'section': '비용'}
```

검색 결과가 나쁠 때는 증상에 맞춰 고른다.[^retopt]

| 증상 | 기법 |
|---|---|
| 다른 회사, 다른 기간의 문서가 온다 | metadata filter |
| 말을 다르게 하면 못 찾는다 | query transformation |
| 제품 코드나 고유 이름을 놓친다 | hybrid search |
| 거의 같은 chunk만 여러 개 온다 | MMR(Maximal Marginal Relevance) |
| 관련은 있는데 순서가 나쁘다 | reranking |

원리는 [문서가 AI 답변이 되기까지](../concepts/rag-pipeline.md)와 [하이브리드 검색](../concepts/hybrid-search.md)이 맡는다. Text Splitter의 `chunk_size`는 기본이 **글자 수**이지 토큰 수가 아니라는 점만 기억한다. 토큰으로 재려면 `from_tiktoken_encoder`를 쓴다.[^chunking]

## Runnable과 LCEL

**Runnable**은 `invoke`, `stream`, `batch`와 그 비동기 짝을 가진 실행 단위다.[^runnable] prompt template, chat model, output parser, retriever가 모두 Runnable이다. **LCEL(LangChain Expression Language)**은 이것을 `|`로 잇는 문법이다.

```python
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnableLambda, RunnableParallel

chain = ChatPromptTemplate.from_messages([
    ("system", "{lang}로 답한다"), ("human", "{q}"),
]) | model | StrOutputParser()

calc = RunnableLambda(lambda x: x + 1) | RunnableParallel(
    double=lambda x: x * 2, square=lambda x: x * x)
print(calc.invoke(2))
print(calc.batch([1, 2], config={"max_concurrency": 5}))
```

```text
{'double': 6, 'square': 9}
[{'double': 4, 'square': 4}, {'double': 6, 'square': 9}]
```

지금 문서의 중심은 `create_agent`와 LangGraph다. LCEL은 없어지지 않았고 `langchain-core`에 그대로 있지만, 자리가 좁아졌다. (추론)

| 만들 것 | 고를 것 |
|---|---|
| prompt → model → parser처럼 곧은 길 | LCEL, 또는 평범한 함수 |
| 분기, loop, 중단이 있다 | LangGraph |
| 모델이 tool을 고른다 | `create_agent` |

긴 chain은 디버깅이 어렵다. `|`가 네다섯 개를 넘으면 함수로 푸는 편이 읽기 쉽다. (추론)

## Guardrail과 Human-in-the-loop

**Guardrail**은 input, output, tool call을 검사해 막거나 고치는 장치다. 규칙으로 하는 것(정규식, 목록)은 빠르고 예측할 수 있고, 모델로 하는 것은 미묘한 문제까지 잡지만 느리고 비싸다.[^guard] 규칙을 먼저 두고 모델을 뒤에 둔다.

`PIIMiddleware`는 기본으로 **input만** 검사한다. output은 `apply_to_output=True`, tool 결과는 `apply_to_tool_results=True`를 따로 켠다.[^guard]

`HumanInTheLoopMiddleware`는 정한 tool을 실행하기 전에 멈춘다.[^hitl]

```python
agent = create_agent(
    model, tools=[refund], checkpointer=InMemorySaver(),
    middleware=[HumanInTheLoopMiddleware(interrupt_on={
        "refund": {"allowed_decisions": ["approve", "reject"]}})],
)
r = agent.invoke({"messages": "환불해줘"}, t1, version="v2")
print(r.interrupts[0].value["action_requests"][0]["args"])

r = agent.invoke(Command(resume={"decisions": [{"type": "approve"}]}), t1, version="v2")
print(r.value["messages"][-1].text)
```

```text
{'order_id': 1024}
환불했다
```

| 결정 | 하는 일 |
|---|---|
| `approve` | 그대로 실행 |
| `edit` | argument를 고쳐 실행 |
| `reject` | 실행하지 않고 이유를 모델에게 전달 |
| `respond` | 사람의 답을 tool 결과로 대신한다 |

거절할 때 `respond`를 쓰면 안 된다. 모델은 tool이 **성공했다**고 읽는다.[^hitl] 그리고 승인은 인가를 대신하지 않는다. 승인된 요청도 tool 안에서 권한을 다시 확인한다.

## 오류 처리, Rate Limit, 비용

오류는 층마다 처리하는 곳이 다르다.

| 문제 | 도구 |
|---|---|
| 잠깐의 429, 5xx | 모델의 `max_retries`, `ModelRetryMiddleware` |
| provider 장애 | `ModelFallbackMiddleware` |
| tool의 일시적 오류 | `ToolRetryMiddleware` |
| tool의 예외를 모델에게 알리기 | `ToolErrorMiddleware` |
| 호출 폭주 | `ModelCallLimitMiddleware`, `ToolCallLimitMiddleware` |

retry는 겹치면 곱해진다. SDK가 2번 다시 하고 middleware도 2번 다시 하면 최대 9번 부른다. 한 층에서만 한다. 결제나 발송 tool은 idempotent하지 않으면 retry 대상에서 뺀다.

`ModelCallLimitMiddleware`는 한도에 닿으면 기본으로 조용히 끝낸다(`exit_behavior="end"`).[^middleware] 마지막 message가 `Model call limits exceeded: run limit (3/3)`이므로, 이것이 그대로 사용자에게 보이지 않게 바꾼다.

비용을 줄이는 순서는 이렇다.

1. trace에서 input이 큰 호출을 찾는다. 대개 tool 결과나 쌓인 대화가 원인이다.
2. 앞부분을 고정해 prompt caching이 맞게 한다. provider가 저절로 하기도 하고, Anthropic 모델은 전용 middleware로 켠다.[^models]
3. 분류나 요약처럼 쉬운 일은 작은 모델로 보낸다.

한꺼번에 보내는 양은 `batch`의 `max_concurrency`로 묶는다. `InMemoryRateLimiter`도 있지만 요청 수만 세고 토큰 수는 세지 않으며, 프로세스 하나 안에서만 통한다.[^models]

## Test, Evaluation, Tracing

셋은 답하는 질문이 다르다.

| | 질문 | 모델 |
|---|---|---|
| Unit test | 우리 코드가 맞나 | 가짜 모델 |
| Integration test | 실제 API와 이어지나 | 진짜 모델 |
| Evaluation | 답이 쓸 만한가 | 진짜 모델과 dataset |

Unit test에는 정해 둔 답을 차례로 내놓는 `GenericFakeChatModel`을 쓴다. `create_agent`가 부르는 `bind_tools`가 없어서 한 줄을 더해야 한다.[^unit]

```python
class FakeModel(GenericFakeChatModel):
    def bind_tools(self, tools, **kwargs):
        return self

model = FakeModel(messages=iter([
    AIMessage("", tool_calls=[ToolCall(name="find_order", args={"order_id": 1024}, id="c1")]),
    "내일 도착한다",
]))
agent = create_agent(model, tools=[find_order], context_schema=Ctx)
result = agent.invoke({"messages": "1024번 어디야?"}, context=Ctx("u1"))
print([type(m).__name__ for m in result["messages"]])
```

```text
['HumanMessage', 'AIMessage', 'ToolMessage', 'AIMessage']
```

이 방법으로 권한 검사, 호출 제한, 승인 흐름을 API key 없이 테스트한다.

Evaluation은 `agentevals`로 **trajectory**(message와 tool call의 순서)를 정답과 견주거나, LLM에게 채점을 맡긴다.[^evals] 배포 전에는 정답이 있는 dataset으로 하는 offline evaluation, 배포 뒤에는 실제 요청을 보는 online evaluation을 돌린다.[^lseval] 처음에는 직접 고른 예시 5~10개로 충분하다.

Tracing은 환경 변수로 켠다. `LANGSMITH_TRACING=true`, `LANGSMITH_API_KEY`에 기록할 곳을 고르는 `LANGSMITH_AGENT_ID`와 `LANGSMITH_AGENT_ENVIRONMENT`를 더한다. 코드는 고치지 않는다.[^trace] 대신 prompt와 답이 외부로 나간다. `LANGSMITH_HIDE_INPUTS`, `LANGSMITH_HIDE_OUTPUTS`로 숨기거나 규칙으로 가린다.[^mask] 다른 관측 도구에 모으려면 [OpenTelemetry](opentelemetry.md)를 본다.

## 버전과 Migration

1.0에서 `langchain`은 agent를 만드는 데 필요한 것만 남기고 줄었다.[^v1]

| 1.0 전 | 지금 |
|---|---|
| `langgraph.prebuilt.create_react_agent` | `langchain.agents.create_agent` |
| `prompt=` | `system_prompt=` |
| `pre_model_hook`, `post_model_hook` | middleware |
| `config["configurable"]`에 넣던 user ID | `context=` |
| `LLMChain`, `langchain.retrievers`, `langchain.hub` | `langchain_classic.*` |
| `langchain-community`의 통합 | provider별 패키지 |

stream에서 node 이름으로 거르던 코드도 고친다. 이름이 `"agent"`에서 `"model"`로 바뀌었다.[^v1] 오류 없이 화면만 비므로 놓치기 쉽다.

올리는 순서는 이렇다.

1. 지금 버전을 lock 파일로 고정하고 trace와 평가 결과를 남긴다.
2. `langchain-classic`을 깔아 import만 바꿔 먼저 돌아가게 한다.
3. agent부터 `create_agent`로 옮긴다. 곧은 chain은 급하지 않다.
4. 같은 dataset으로 평가해 답이 나빠지지 않았는지 본다.

beta 표시가 붙은 기능(`langchain.mcp`, `ToolSearchMiddleware`)은 minor 버전에서도 API가 바뀔 수 있다. 버전을 고정하고 쓴다.

## 더 깊이

- **Multi-agent**: 역할이 다른 agent를 나눠 쓰는 구조. agent를 `@tool` 함수로 감싸 다른 agent에게 주는 subagents 방식부터 본다. 패턴 비교는 [LangGraph](langgraph.md)에도 있다. [공식 문서](https://docs.langchain.com/oss/python/langchain/multi-agent)
- **Context engineering**: state, store, runtime context로 모델이 볼 것을 고르는 방법. [공식 문서](https://docs.langchain.com/oss/python/langchain/context-engineering)
- **Tool search**: tool이 많을 때 schema를 필요할 때만 불러온다. beta다. [공식 문서](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
- **Decision model**: 분류 답을 확률로 받아 모델 선택과 위험한 tool 차단에 쓴다. [공식 문서](https://docs.langchain.com/oss/python/langchain/decision-models)
- **Frontend**: React 등에서 stream, 승인, 이어 보기를 그리는 방법. [공식 문서](https://docs.langchain.com/oss/python/langchain/frontend/overview)
- **Voice agent**: 음성 인식과 합성을 agent에 잇는다. [공식 문서](https://docs.langchain.com/oss/python/langchain/voice-agent)
- **Deep Agents**: planning, 파일 시스템, subagent가 들어 있는 harness. [공식 문서](https://docs.langchain.com/oss/python/deepagents/overview)

# 면접 질문

## LangChain을 왜 썼나요? 없어도 되지 않나요?

없어도 된다. LLM 호출은 HTTP 요청이다. 쓴 이유는 되풀이되는 코드였다. provider별로 다른 API, tool 실행과 재호출, 문서 loading과 chunking, tracing을 직접 짜지 않아도 됐다.

대신 추상화가 한 겹 더 생긴다. stack trace를 따라가기 어렵고 버전이 바뀔 때 코드도 바뀐다. 그래서 비즈니스 로직은 프레임워크 밖의 함수에 두고, 호출이 한두 개뿐인 기능은 provider SDK로 바로 부르는 편이 낫다.

## Tool Calling은 실제로 어떻게 동작하나요?

질문과 함께 tool의 이름, 설명, argument schema를 보낸다. 모델은 글 대신 "이 tool을 이 argument로 호출해 달라"는 tool call을 돌려준다. **실행은 우리 코드가 하고**, 결과를 `ToolMessage`로 붙여 다시 호출한다.[^models] provider가 자기 서버에서 돌리는 server-side tool만 예외다.

그래서 책임도 우리에게 있다. argument는 사용자 입력처럼 다룬다. 로그인한 사용자의 권한으로 조회하고, 지우거나 돈이 나가는 tool은 실행 전에 승인을 받는다.

## Agent가 무한 loop를 돕니다. 어떻게 막나요?

먼저 횟수를 제한한다. 기본 `recursion_limit`은 9,999라 안전장치로 보기 어렵다.[^agents] `ModelCallLimitMiddleware`를 붙이고, 넘으면 "여기까지 알아냈습니다"라고 답하게 한다.

그다음 왜 도는지 trace로 본다. 대개 tool의 결과가 모호하다. "없음" 대신 무엇이 없고 다음에 무엇을 하면 되는지 적어 준다. 비슷한 tool이 둘이면 설명을 분명히 가른다.

## Agent와 Workflow 중 무엇을 고르나요?

순서를 미리 알면 workflow로 만든다. 빠르고, 비용을 예상할 수 있고, 테스트하기 쉽다. 질문마다 필요한 단계가 달라서 미리 적을 수 없을 때 agent를 쓴다.

둘을 섞을 수도 있다. 큰 순서는 [LangGraph](langgraph.md)로 고정하고 한 단계 안에서만 모델에게 맡긴다.

## LangChain을 쓸 때 보안에서 무엇을 보나요?

tool의 권한을 좁힌다. 공식 문서도 최소 권한을 주고, 준 권한은 언젠가 잘못 쓰인다고 가정하라고 한다.[^security] 읽기만 하면 되는 tool에 쓰기 권한이 있는 DB 계정을 주지 않는다.

버전도 본다. 2025년 12월에 공개된 심각한 취약점은 LLM의 output에 섞인 값이 deserialization 때 객체로 되살아날 수 있는 문제였다. langchain-core 1.2.5와 0.3.81에서 고쳤다.[^cve]

# 최신 동향

- **1.0에서 새로 정리됐다**: 2025년 10월에 1.0이 나오며 `create_agent`와 middleware가 중심이 됐고, 예전 chain은 `langchain-classic`으로 옮겨졌다.[^changelog][^v1] 그 전에 쓰인 글의 코드는 그대로 돌지 않는 것이 많다. (추론)
- **통합 모음집이 끝났다**: 2026년 5월에 `langchain-community`가 종료됐다.[^community] 새 코드는 `langchain-openai`처럼 따로 나온 패키지를 쓴다.
- **MCP가 안으로 들어왔다**: 2026년 9월의 1.4에 `langchain.mcp`가 beta로 들어왔다. 11월의 1.5부터는 Python 3.11 이상이 필요하다.[^changelog]
- **PII가 stream으로 새던 틈을 막았다**: 2026년 12월의 1.7부터 `PIIMiddleware(apply_to_output=True)`가 stream에 내보내기 전에 가린다. 대신 그 답은 token 단위로 흐르지 않고 message 하나로 온다.[^changelog]

# 이어지는 레슨

## 먼저

- [문서가 AI 답변이 되기까지](../concepts/rag-pipeline.md): LLM 호출이 서비스 어디에 있는지
- [OpenAI API](openai-api.md): LangChain이 감싸는 LLM API 자체
- [Python](python.md): LLM 응답을 기다리는 서버가 도는 방법

## 다음

- [LangGraph](langgraph.md): 분기, interrupt, persistence를 직접 그리는 방법
- [MCP](mcp.md): 다른 앱의 tool을 표준 protocol로 붙이는 방법
- [Pydantic](pydantic.md): Structured Output의 schema와 validation
- [LLM 응답 속도 줄이기](../concepts/llm-latency.md): 호출이 여러 번이라 느릴 때
- [LLM 출력 검증](../concepts/llm-output-validation.md): schema는 맞고 내용은 틀린 답을 거르는 방법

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
[^install]: LangChain: Install
[^custommw]: LangChain: Custom middleware
[^stm]: LangChain: Short-term memory
[^ltm]: LangChain: Long-term memory
[^stream]: LangChain: Streaming
[^retopt]: LangChain: Improve retrieval quality
[^runnable]: LangChain Reference: Runnables
[^lcmcp]: LangChain: Model Context Protocol
[^guard]: LangChain: Guardrails
[^hitl]: LangChain: Human-in-the-loop
[^unit]: LangChain: Unit testing
[^evals]: LangChain: Agent evals
[^lseval]: LangSmith: Evaluation concepts
[^trace]: LangSmith: Trace LangChain agents
[^mask]: LangSmith: Prevent logging of sensitive data in traces
