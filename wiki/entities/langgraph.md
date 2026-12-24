---
type: Entity
title: LangGraph
description: AI workflow를 State, Node, Edge로 된 graph로 적고, Reducer·Checkpointer·interrupt로 병렬 실행, resume, human-in-the-loop를 다루는 runtime.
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
  - id: sendcmd
    resource: https://docs.langchain.com/oss/python/langgraph/graph-api-send-command
    title: "LangGraph: Use Send and Command"
  - id: func
    resource: https://docs.langchain.com/oss/python/langgraph/functional-api
    title: "LangGraph: Functional API overview"
  - id: stores
    resource: https://docs.langchain.com/oss/python/langgraph/stores
    title: "LangGraph: Stores"
  - id: addmem
    resource: https://docs.langchain.com/oss/python/langgraph/add-memory
    title: "LangGraph: Add memory"
  - id: travel
    resource: https://docs.langchain.com/oss/python/langgraph/use-time-travel
    title: "LangGraph: Use time-travel"
  - id: stream
    resource: https://docs.langchain.com/oss/python/langgraph/streaming
    title: "LangGraph: Streaming"
  - id: subgraph
    resource: https://docs.langchain.com/oss/python/langgraph/use-subgraphs
    title: "LangGraph: Subgraphs"
  - id: multi
    resource: https://docs.langchain.com/oss/python/langchain/multi-agent
    title: "LangChain: Multi-agent"
  - id: supervisor
    resource: https://docs.langchain.com/oss/python/migrate/langgraph-supervisor
    title: "LangGraph: Migrate from langgraph-supervisor"
  - id: test
    resource: https://docs.langchain.com/oss/python/langgraph/test
    title: "LangGraph: Test"
  - id: appstruct
    resource: https://docs.langchain.com/oss/python/langgraph/application-structure
    title: "LangGraph: Application structure"
  - id: compat
    resource: https://docs.langchain.com/oss/python/langgraph/backward-compatibility
    title: "LangGraph: Backward compatibility"
  - id: pregelsrc
    resource: https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/pregel/main.py
    title: "LangGraph 소스: pregel/main.py"
  - id: msgpack
    resource: https://github.com/langchain-ai/langgraph/blob/main/libs/checkpoint/langgraph/checkpoint/serde/_msgpack.py
    title: "LangGraph 소스: checkpoint/serde/_msgpack.py"
---

# 한 줄 정의

AI workflow를 State, Node, Edge로 된 graph로 적으면, 분기와 loop를 실행하고 super-step마다 checkpoint를 저장해 중단돼도 resume하고 사람의 승인을 기다릴 수 있게 해 주는 orchestration runtime이다.

# 핵심 용어

- **State**: 모든 node가 함께 읽고 쓰는 데이터. key마다 타입과 Reducer를 정한다.
- **Node**: State를 받아 일하고 바꾼 key만 돌려주는 함수.
- **Conditional Edge**: State를 보고 다음 node를 고르는 edge.
- **super-step**: 병렬로 함께 도는 node들의 실행 단위. 전부 반영되거나 하나도 반영되지 않는다.
- **Reducer**: State의 key에서 원래 값과 새 값을 합치는 함수.
- **Checkpointer**: super-step마다 State의 snapshot(checkpoint)을 저장하는 컴포넌트.
- **Thread**: `thread_id`로 구분하는 실행 이력 하나. OS 스레드와는 다른 말이다.
- **Store**: thread를 넘어 남기는 데이터를 두는 key-value 저장소.
- **interrupt**: node 안에서 멈추고 바깥의 답을 기다리는 함수.
- **Durable Execution**: 중단돼도 저장된 지점부터 이어서 실행하는 성질.

# 외워둘 숫자

- `recursion_limit` 기본값: 10,007 super-step. 1.0.5까지는 25였다[^graph][^changelog]
- `RetryPolicy` 기본값: 첫 시도를 포함해 3번, 0.5초에서 시작해 2배씩, 최대 128초[^fault]
- durability mode 기본값: `async`[^pregelsrc]
- 확인한 버전: langgraph 1.3.6, Python 3.11 이상 (2026년 12월)[^pypi]

# 전체 정리

## 시작하기: 설치와 첫 graph

`uv add langgraph`로 깐다. LangChain 없이도 쓸 수 있고, node 안에서 어떤 SDK를 불러도 된다. 아래는 LLM 없이 도는 가장 작은 예다.

```python
from typing import TypedDict
from langgraph.graph import StateGraph, START, END

class State(TypedDict):
    question: str
    kind: str
    answer: str

def judge(state): return {"kind": "주문" if "주문" in state["question"] else "상품"}
def order(state): return {"answer": "배송 중"}
def search(state): return {"answer": "등산화 2개"}

builder = StateGraph(State)
builder.add_node(judge)
builder.add_node(order)
builder.add_node(search)
builder.add_edge(START, "judge")
builder.add_conditional_edges("judge", lambda s: s["kind"],
                              {"주문": "order", "상품": "search"})
builder.add_edge("order", END)
builder.add_edge("search", END)

graph = builder.compile()
print(graph.invoke({"question": "내 주문 어디야?"}))
```

```text
{'question': '내 주문 어디야?', 'kind': '주문', 'answer': '배송 중'}
```

`compile()`이 구조를 검사하고 실행할 수 있는 graph를 만든다. `print(graph.get_graph().draw_mermaid())`는 graph를 Mermaid 그림으로 내보낸다. 코드와 그림이 어긋나지 않으니 문서에 붙이기 좋다.

처음부터 graph로 짜지 않아도 된다. 함수로 짜 보고 분기, loop, 중단이 생길 때 옮긴다.

## State와 Reducer

State의 schema는 `TypedDict`가 기본이고 dataclass나 Pydantic 모델도 쓸 수 있다.[^graph] key마다 Reducer를 고른다.

| 쓰임 | 적는 법 | 동작 |
|---|---|---|
| 마지막 값만 필요 | `tries: int` | 덮어쓴다 |
| 결과를 모은다 | `docs: Annotated[list, operator.add]` | append |
| 대화 기록 | `messages: Annotated[list, add_messages]` | append, 같은 ID는 덮어쓴다 |

message만 필요하면 미리 만들어진 `MessagesState`를 상속한다.

설계 기준은 세 가지다.

1. **원본 데이터를 둔다.** 질문, 분류 결과, 찾은 문서 ID 같은 것이다. prompt는 node 안에서 만든다.
2. **큰 것은 넣지 않는다.** checkpoint마다 저장된다. 파일은 object storage에 두고 주소만 넣는다.
3. **직렬화할 수 있어야 한다.** DB 커넥션이나 client 객체를 넣지 않는다. 그런 것은 실행할 때 `context`로 넘긴다.

user ID처럼 실행 내내 안 바뀌는 값도 State가 아니라 `context_schema`에 둔다. node는 `runtime.context`로 읽는다.

## 분기: Conditional Edge, Command, Send

다음 node를 정하는 방법이 셋이다.[^sendcmd]

| 방법 | 언제 |
|---|---|
| Conditional Edge | 갈 곳만 고른다 |
| `Command(update=..., goto=...)` | State를 바꾸면서 갈 곳도 정한다 |
| `Send(node, input)` | 몇 개를 병렬로 돌릴지 실행할 때 정해진다 (map-reduce) |

```python
class State(TypedDict):
    ids: list[int]
    prices: Annotated[list, operator.add]

def price(x): return {"prices": [(x["id"], x["id"] * 1000)]}

builder = StateGraph(State)
builder.add_node(price)
builder.add_conditional_edges(
    START, lambda s: [Send("price", {"id": i}) for i in s["ids"]], ["price"])
print(builder.compile().invoke({"ids": [1, 2, 3], "prices": []})["prices"])
```

```text
[(1, 1000), (2, 2000), (3, 3000)]
```

- `Send`로 띄운 node는 전체 State가 아니라 **넘겨준 input만** 받는다.
- 결과를 모으는 key에는 Reducer가 있어야 한다.
- `Command`를 돌려주는 함수에는 `-> Command[Literal["refund", "reject"]]`처럼 갈 곳을 적는다. 그래야 그림에 edge가 나온다.
- 병렬로 LLM을 100개 부르면 Rate Limit에 걸린다. config의 `max_concurrency`로 묶는다.

자주 쓰는 모양은 prompt chaining, routing, parallelization, orchestrator-worker, evaluator-optimizer 다섯 가지다. 모두 위 세 방법의 조합이다.

## Functional API

graph 대신 평범한 함수에 `@entrypoint`와 `@task`를 붙여 persistence와 interrupt를 얻는 방법이다.[^func]

```python
from langgraph.func import entrypoint, task

runs = []

@task
def draft(topic):
    runs.append(topic)
    return f"{topic} 초안"

@entrypoint(checkpointer=InMemorySaver())
def write(topic):
    text = draft(topic).result()
    ok = interrupt(text)
    return {"text": text, "ok": ok}

config = {"configurable": {"thread_id": "f"}}
write.invoke("공지", config)
print(write.invoke(Command(resume=True), config), len(runs))
```

```text
{'text': '공지 초안', 'ok': True} 1
```

resume하면 `write`는 첫 줄부터 다시 돌지만, 끝난 `draft`는 저장된 결과를 돌려준다. 그래서 한 번만 실행됐다.

| | Graph API | Functional API |
|---|---|---|
| 흐름 | Node와 Edge | `if`, `for`, 함수 호출 |
| State | 공유 schema | 지역 변수 |
| 그림 | 된다 | 안 된다 |
| 맞는 곳 | 새로 만드는 agent | 이미 있는 코드를 감쌀 때 |

문서는 새 agent에는 Graph API를 권한다.[^func] 현재 시각, 난수, 외부 호출은 `@task` 안에 둔다. 밖에 두면 resume할 때 값이 달라져 다른 분기로 갈 수 있다. `@task`는 graph의 node 안에서도 쓸 수 있다.

## Persistence: Checkpointer와 Store

둘은 범위가 다르다. Checkpointer는 thread 하나의 State를 저장하고, Store는 thread를 넘어 남는다.[^persist]

| Checkpointer | 쓰는 곳 |
|---|---|
| `InMemorySaver` | 개발, 테스트. 프로세스가 죽으면 사라진다 |
| `SqliteSaver` | 로컬 도구, 서버 한 대 |
| `PostgresSaver` | 운영. 처음 한 번 `setup()`으로 table을 만든다[^addmem] |

같은 `thread_id`라도 **무엇을 넘기느냐**에 따라 동작이 다르다.[^ckpt]

| 하려는 일 | 호출 |
|---|---|
| 새 질문을 잇는다 | `graph.invoke(input, config)` |
| 오류 뒤 이어서 한다 | `graph.invoke(None, config)` |
| interrupt에 답한다 | `graph.invoke(Command(resume=답), config)` |

Store는 namespace와 key로 넣고 꺼낸다. node에서는 `runtime.store`로 쓴다.

```python
def remember(state, runtime: Runtime[Ctx]):
    runtime.store.put(("users", runtime.context["user_id"]), "shoe", {"size": 270})
    return {}
```

- `store.search`는 기본 10개만 돌려주고, 잘렸다고 알려 주지 않는다. namespace도 앞부분만 맞으면 나온다.[^stores]
- `thread_id`는 비밀이 아니다. 요청한 사용자의 thread인지 서버에서 확인한다.
- `InMemorySaver`를 worker가 여러 개인 서버에 쓰면 요청마다 기억이 있다가 없다가 한다.

## Durable Execution과 durability mode

중간에 죽어도 끝난 node를 건너뛰고 이어서 도는 성질이 **durable execution**이다.

```python
try:
    graph.invoke({"log": []}, config)     # n2에서 RuntimeError
except RuntimeError as e:
    print("오류:", e, "다음:", graph.get_state(config).next)
print(graph.invoke(None, config), calls)
```

```text
오류: 꺼짐 다음: ('n2',)
{'log': ['n1', 'n2']} ['n1', 'n2', 'n2']
```

`n1`은 한 번, 실패한 `n2`만 두 번 돌았다. 언제 저장할지는 `durability`로 고른다.[^ckpt]

| mode | 저장 시점 | 죽었을 때 |
|---|---|---|
| `exit` | 실행이 끝날 때 | 중간 과정을 잃는다 |
| `async` (기본) | 다음 super-step이 도는 동안 | 드물게 마지막 checkpoint를 잃는다 |
| `sync` | 다음 super-step 전에 | 잃지 않는다. 조금 느리다 |

결제처럼 idempotency key가 **먼저** 저장돼 있어야 하는 흐름에는 `sync`를 쓴다.[^fault]

LangGraph가 저절로 되살려 주지는 않는다. 죽은 thread를 찾아 `invoke(None, config)`를 부르는 것은 우리 worker나 배포 플랫폼의 일이다. 그래서 실행 요청 자체는 queue나 DB에 따로 적어 둔다.

## interrupt와 Human-in-the-loop

단계 10에서 본 규칙에 더할 것은 네 가지다.[^interrupt]

1. `interrupt`에 넘기는 값과 resume 값은 JSON으로 직렬화할 수 있어야 한다.
2. 한 node에 `interrupt`가 여럿이면 답은 **순서(index)로** 짝지어진다. 조건에 따라 건너뛰거나 순서를 바꾸지 않는다.
3. 잘못된 답을 다시 받으려고 node 안에서 `while True`로 묻지 않는다. resume할 때마다 앞의 질문을 전부 다시 거친다. Conditional Edge로 되돌린다.
4. 병렬 node가 각각 멈췄으면 interrupt ID별로 답을 넘긴다.

```python
def ask(state):
    print("ask 시작")
    answer = interrupt({"q": "환불할까요?"})
    return {"log": [answer]}

r = graph.invoke({"log": []}, config, version="v2")
print(r.interrupts[0].value)
print(graph.invoke(Command(resume="승인"), config, version="v2").value)
```

```text
ask 시작
{'q': '환불할까요?'}
ask 시작
{'log': ['승인']}
```

`ask 시작`이 두 번 찍힌다. `interrupt` 앞의 코드가 다시 돌기 때문이다.

tool call을 승인받는 흐름이라면 직접 짜지 않고 [LangChain](langchain.md)의 `HumanInTheLoopMiddleware`를 쓴다. 승인 화면에는 무엇을 승인하는지 원본 값으로 보여준다. 모델이 쓴 요약만 보여주면 사람이 속을 수 있다.

## Time Travel

checkpoint가 단계마다 남으므로 지난 지점으로 돌아가 다시 돌릴 수 있다.[^travel]

- **Replay**: 옛 checkpoint의 config로 `invoke(None, ...)`를 부른다.
- **Fork**: `update_state`로 State를 고친 뒤 이어 간다.

```python
history = list(graph.get_state_history(config))
for h in history:
    print(h.metadata["step"], h.next, h.values)

before_n2 = [h for h in history if h.next == ("n2",)][0]
forked = graph.update_state(before_n2.config, {"log": ["고침"]})
print(graph.invoke(None, forked))
```

```text
2 () {'log': ['n1', 'n2']}
1 ('n2',) {'log': ['n1']}
0 ('n1',) {'log': []}
-1 ('__start__',) {'log': []}
{'log': ['n1', '고침', 'n2']}
```

디버깅에 좋다. "분류가 틀렸을 때 어떻게 됐을까"를 앞 단계의 LLM 호출 없이 테스트한다.

조심할 것이 둘 있다. Replay는 기록을 읽는 것이 아니라 **node를 정말 다시 실행한다**. 메일도 다시 나간다. 그리고 Fork는 rollback이 아니다. 새 가지를 만들 뿐이고 원래 이력은 그대로 남는다.

## Streaming

`stream`이나 `astream`에 `stream_mode`를 준다.[^stream]

| mode | 받는 것 |
|---|---|
| `values` | super-step마다 State 전체 |
| `updates` | node가 바꾼 key만 |
| `messages` | LLM token과 metadata |
| `custom` | node가 `get_stream_writer()`로 보낸 값 |
| `checkpoints`, `tasks`, `debug` | 디버깅용 상세 이벤트 |

```python
for part in graph.stream({"question": "등산화"},
                         stream_mode=["updates", "values"], version="v2"):
    print(part["type"], part["data"])
```

```text
values {'question': '등산화'}
updates {'judge': {'kind': '상품'}}
values {'question': '등산화', 'kind': '상품'}
updates {'search': {'answer': '등산화 2개'}}
values {'question': '등산화', 'kind': '상품', 'answer': '등산화 2개'}
```

`version="v2"`를 주면 mode가 몇 개든 `type`, `ns`, `data`를 가진 같은 모양으로 온다. 기본인 v1은 옵션에 따라 모양이 달라진다.

- 분류용 LLM의 token까지 화면에 흐르지 않게 한다. metadata의 `langgraph_node`로 거르거나, 그 호출에 `nostream` tag를 붙인다.
- subgraph의 이벤트는 `subgraphs=True`를 줘야 나온다.
- 브라우저까지는 SSE로 잇는다. 연결이 끊겨도 실행이 계속돼야 하면 실행과 stream을 분리해 background run으로 돌린다.

## Subgraph와 Multi-agent

graph를 다른 graph의 node로 쓰는 것이 **subgraph**다. State의 key를 공유하면 컴파일한 graph를 그대로 `add_node`에 넣고, 다르면 함수로 감싸 값을 옮긴다.[^subgraph]

subgraph의 기억은 `compile(checkpointer=...)`로 정한다.

| 값 | 동작 |
|---|---|
| 없음 (기본) | 호출마다 새로 시작한다. 그 호출 안의 interrupt는 된다 |
| `True` | 같은 thread에서 기억이 이어진다. 병렬 호출은 못 한다 |
| `False` | 저장하지 않는다 |

Multi-agent 패턴은 이렇게 고른다.[^multi]

| 패턴 | 방법 | 맞는 곳 |
|---|---|---|
| Subagents | 주 agent가 다른 agent를 tool로 부른다 | 독립된 일을 병렬로 |
| Handoffs | State에 따라 담당 agent가 바뀐다 | 상담이 단계별로 넘어갈 때 |
| Router | 분류해서 전문 agent로 보내고 합친다 | 분야가 뚜렷할 때 |
| Skills | agent 하나가 필요한 지식만 불러온다 | 지식만 많을 때 |

예전 글에 자주 나오는 `langgraph-supervisor` 패키지는 더 관리되지 않는다. 문서는 Subagents 패턴으로 옮기라고 한다.[^supervisor]

agent를 나누면 LLM 호출과 latency가 는다. 한 agent의 tool과 prompt를 정리하고도 부족할 때 나눈다.

## Retry, Timeout, Error Handler

node마다 붙이고, 적용 순서는 timeout → retry → error handler다.[^fault]

```python
def pay(state): raise ConnectionError("결제 API 연결 실패")

def on_fail(state, error: NodeError):
    return Command(update={"log": [f"{error.node} 실패"]}, goto="notify")

builder.add_node("pay", pay, retry_policy=RetryPolicy(max_attempts=2),
                 error_handler=on_fail)
builder.add_node("notify", lambda s: {"log": ["상담원 연결"]})
```

```text
{'log': ['pay 실패', '상담원 연결']}
```

**기본 retry 조건을 확인하고 쓴다.** `ValueError`, `RuntimeError`, `OSError` 등은 다시 하지 않는다.[^fault] 직접 돌려 본 `default_retry_on`의 결과는 이렇다.

| 예외 | 기본 retry |
|---|---|
| `ConnectionError`, `httpx.ReadTimeout` | 한다 |
| `httpx`의 500 | 한다 |
| `httpx`의 **429** | **안 한다** |
| `openai.AuthenticationError`(401) | **한다**. 소용없는 retry다 |

그래서 LLM node에는 `retry_on`을 직접 적는다. SDK의 retry와 겹치면 곱해지니 한쪽만 켠다.

- `timeout`은 async node에서만 된다. sync node에 주면 `compile()`이 `ValueError`를 낸다.
- 여러 node에 같은 정책을 줄 때는 `set_node_defaults`를 쓴다.
- 모델이 고칠 수 있는 오류(잘못된 argument)는 예외로 죽이지 말고 `ToolMessage`로 돌려준다.

## 테스트

node는 함수라서 그대로 테스트한다. graph 쪽은 세 층으로 나눈다.[^test]

```python
# 1. node 하나와 routing 함수
assert graph.nodes["search"].invoke({"tries": 0, "docs": []})["tries"] == 1
assert route({"docs": [], "tries": 3}) == "answer"

# 2. 중간부터: search가 끝난 것처럼 State를 넣고 이어서 돌린다
graph.update_state(config, {"docs": ["상품 8"], "tries": 1}, as_node="search")
assert graph.invoke(None, config)["answer"] == "1건"

# 3. 전체: 결과가 계속 없어도 멈추는가
assert graph.invoke({"tries": 0, "docs": []}, other_config)["tries"] == 3
```

- LLM은 정해 둔 답을 내는 가짜 모델로 바꾼다.
- 테스트마다 `InMemorySaver`와 `thread_id`를 새로 만든다. 섞이면 앞 테스트의 State가 남는다.
- `recursion_limit`을 작게 주면 무한 loop를 `GraphRecursionError`로 바로 잡는다.
- 꼭 테스트할 경로는 정상 흐름이 아니라 **실패 경로**다. 결과 0건, node 오류 뒤 resume, 승인 거절, 같은 요청 두 번.

답의 품질은 테스트가 아니라 dataset으로 하는 evaluation으로 잰다.

## 배포와 운영

직접 띄울 때는 FastAPI 같은 서버에서 `ainvoke`나 `astream`을 부르면 된다. thread 관리, background run, queue까지 맡기려면 LangSmith의 Agent Server를 쓴다. `langgraph.json`에 graph 위치와 dependency를 적는다.[^appstruct]

운영에서 챙길 것은 다섯 가지다.

1. **State 호환성.** 새 코드는 배포 즉시 **멈춰 있던 thread에도** 적용된다. 그래서 node 이름을 바꾸거나 지우면 거기서 멈춘 thread가 깨진다. 새 key는 `NotRequired`로 더하고, 지울 것은 한동안 남겨 둔다. edge를 바꾸는 것은 안전하다.[^compat]
2. **Graceful shutdown.** SIGTERM을 받으면 `RunControl.request_drain()`으로 지금 super-step까지만 돌고 저장한다. 1.2부터 된다.[^fault]
3. **Retention.** checkpoint는 저절로 지워지지 않는다. 끝난 thread는 `checkpointer.delete_thread(thread_id)`로 지운다.
4. **역직렬화 보안.** checkpoint 저장소에 쓸 수 있는 사람은 코드를 실행시킬 수 있다. `LANGGRAPH_STRICT_MSGPACK=true`로 허용 타입을 제한한다. 기본은 꺼져 있다.[^msgpack] 내용은 `EncryptedSerializer`로 암호화할 수 있다.[^ckpt]
5. **관측.** node별 latency, LLM 호출 수, loop 횟수, interrupt에서 기다린 시간을 본다. trace는 LangSmith나 [OpenTelemetry](opentelemetry.md)로 모은다.

## 더 깊이

- **Pregel**: graph를 실제로 돌리는 엔진. super-step의 뿌리인 BSP 모델을 설명한다. [공식 문서](https://docs.langchain.com/oss/python/langgraph/pregel)
- **Workflow 패턴 다섯 가지**: orchestrator-worker, evaluator-optimizer 등을 코드로 보여준다. [공식 문서](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- **Node caching**: 같은 input이면 node 결과를 다시 쓴다. `CachePolicy(ttl=...)`. [공식 문서](https://docs.langchain.com/oss/python/langgraph/graph-api-nodes)
- **Agentic RAG 예제**: 문서를 평가하고 query를 고쳐 다시 찾는 graph. [공식 문서](https://docs.langchain.com/oss/python/langgraph/agentic-rag)
- **Studio**: graph를 눈으로 보며 실행하고 State를 고쳐 보는 도구. [공식 문서](https://docs.langchain.com/oss/python/langgraph/studio)
- **DeltaChannel**: 긴 대화에서 바뀐 부분만 저장해 checkpoint 크기를 줄인다. [공식 문서](https://docs.langchain.com/oss/python/langgraph/checkpointers)

# 면접 질문

## LangGraph는 LangChain과 무엇이 다른가요?

LangChain은 모델과 tool을 부르는 **컴포넌트와 기본 agent**를 준다. LangGraph는 그것을 **어떤 순서로 돌릴지** 적고 실행하는 runtime이다. LangChain의 `create_agent`도 LangGraph 위에서 돈다.

tool을 쓰는 보통의 agent면 `create_agent`로 시작한다. 정해진 순서와 모델의 판단을 섞거나, long-running이거나, human-in-the-loop가 필요하면 LangGraph로 직접 그린다.[^blog]

## State는 어떻게 설계하나요?

다음 node가 쓸 **원본 데이터**만 둔다. 질문, 분류 결과, 찾은 문서, 시도 횟수 같은 것이다. 완성된 prompt나 화면용 문장은 node 안에서 만든다.

병렬 node가 함께 쓰는 key에는 Reducer를 적는다. 없으면 `InvalidUpdateError`가 난다.[^conflict] append하는 key는 줄지 않으니 loop에서 언제 비울지도 정한다.

## 실행 중에 서버가 죽으면 어떻게 되나요?

Checkpointer가 없으면 처음부터 다시 한다. 있으면 마지막으로 저장된 super-step에서 resume한다. 같은 super-step에서 이미 성공한 node는 다시 돌리지 않는다.[^ckpt]

조심할 것은 하다 만 node다. **첫 줄부터 다시** 돈다. 메일 보내기나 환불처럼 side effect가 있는 일은 idempotency key를 붙이거나 node를 따로 떼어 낸다.

## Human-in-the-loop는 어떻게 만드나요?

node에서 `interrupt`를 부르면 State를 저장하고 멈춘다. 답이 오면 `Command(resume=답)`을 같은 `thread_id`로 보낸다. 그래서 Checkpointer가 꼭 있어야 한다.[^interrupt]

승인을 기다리는 동안 아무것도 돌지 않으니 며칠이 걸려도 된다. resume하면 node의 첫 줄부터 도니까, 승인 전에 실행되면 안 되는 일은 `interrupt` 뒤에 둔다. 며칠 사이 주문 상태가 바뀌었을 수 있으므로 실행 직전에 다시 확인한다.

## 언제 쓰지 않나요?

순서대로 함수 몇 개를 부르면 끝나는 일에는 쓰지 않는다. 분기도, loop도, 중단도 없으면 graph는 boilerplate만 늘린다.

checkpoint의 비용도 있다. super-step마다 저장되어 계속 쌓이고, 대화 내용이 그대로 남는다. retention과 접근 권한을 정할 수 없다면 persistence부터 켜지 않는다.

# 최신 동향

- **`recursion_limit`이 크게 올랐다**: 2026년 1월의 1.0.6부터 기본값이 25에서 10,000으로 바뀌었고 지금은 10,007이다.[^changelog][^graph] 25에 걸려 멈추던 무한 loop가 이제는 비용이 될 때까지 돈다. (추론)
- **node별 timeout과 error handler**: 2026년 5월의 1.2에 들어왔다. timeout은 async node에서만 된다.[^changelog][^fault]
- **Agent 만들기는 LangChain으로 옮겨졌다**: 1.0부터 `create_react_agent` 대신 `langchain.agents.create_agent`를 쓴다.[^v1]
- **Checkpoint 역직렬화 취약점**: 저장한 State를 되살리는 부분의 취약점이 2025년 11월과 2026년에 잇달아 고쳐졌다.[^cve][^cve2] checkpoint 저장소의 쓰기 권한을 좁히고 버전을 올린다.

# 이어지는 레슨

## 먼저

- [LangChain](langchain.md): node 안에서 모델과 tool을 부르는 방법
- [OpenAI API](openai-api.md): 모델 호출, streaming, rate limit의 바탕

## 다음

- [중복 저장 막기](../concepts/duplicate-save.md): 두 번 실행돼도 한 번만 반영되게 하는 idempotency
- [LLM 응답 속도 줄이기](../concepts/llm-latency.md): node를 병렬로 돌려 빠르게 만드는 방법
- [FastAPI](fastapi.md): graph를 API로 내보내고 stream을 SSE로 잇는 방법
- [승인 흐름](../concepts/approval-flow.md): 사람의 승인이 여러 단계일 때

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
[^sendcmd]: LangGraph: Use Send and Command
[^func]: LangGraph: Functional API overview
[^stores]: LangGraph: Stores
[^addmem]: LangGraph: Add memory
[^travel]: LangGraph: Use time-travel
[^stream]: LangGraph: Streaming
[^subgraph]: LangGraph: Subgraphs
[^multi]: LangChain: Multi-agent
[^supervisor]: LangGraph: Migrate from langgraph-supervisor
[^test]: LangGraph: Test
[^appstruct]: LangGraph: Application structure
[^compat]: LangGraph: Backward compatibility
[^pregelsrc]: LangGraph 소스: pregel/main.py
[^msgpack]: LangGraph 소스: checkpoint/serde/_msgpack.py
