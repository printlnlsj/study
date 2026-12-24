---
type: Entity
title: MCP
description: AI 앱(Host)과 바깥 도구를 잇는 공개 규격. Tools·Resources·Prompts, stdio와 Streamable HTTP, Tool Poisoning과 OAuth 2.1까지.
tags: [mcp, llm, ai, protocol]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: mcp.lesson.json
sources:
  - id: intro
    resource: https://www.anthropic.com/news/model-context-protocol
    title: "Anthropic: Introducing the Model Context Protocol"
  - id: aaif
    resource: https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation
    title: "Anthropic: Donating MCP to the Agentic AI Foundation"
  - id: spec
    resource: https://modelcontextprotocol.io/specification/2026-07-28
    title: "MCP Specification 2026-07-28"
  - id: arch
    resource: https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture
    title: "MCP: Architecture overview"
  - id: servercon
    resource: https://modelcontextprotocol.io/docs/2026-07-28/learn/server-concepts
    title: "MCP: Understanding MCP servers"
  - id: version
    resource: https://modelcontextprotocol.io/docs/2026-07-28/learn/versioning
    title: "MCP: Versioning"
  - id: versioning
    resource: https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning
    title: "MCP Specification: Versioning"
  - id: change
    resource: https://modelcontextprotocol.io/specification/2026-07-28/changelog
    title: "MCP Specification: Key Changes (2026-07-28)"
  - id: cnov
    resource: https://modelcontextprotocol.io/specification/2025-11-25/changelog
    title: "MCP Specification: Key Changes (2025-11-25)"
  - id: cjun
    resource: https://modelcontextprotocol.io/specification/2025-06-18/changelog
    title: "MCP Specification: Key Changes (2025-06-18)"
  - id: cmar
    resource: https://modelcontextprotocol.io/specification/2025-03-26/changelog
    title: "MCP Specification: Key Changes (2025-03-26)"
  - id: lifecycle
    resource: https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle
    title: "MCP Specification: Lifecycle (2025-11-25)"
  - id: discover
    resource: https://modelcontextprotocol.io/specification/2026-07-28/server/discover
    title: "MCP Specification: Discovery"
  - id: tools
    resource: https://modelcontextprotocol.io/specification/2026-07-28/server/tools
    title: "MCP Specification: Tools"
  - id: caching
    resource: https://modelcontextprotocol.io/specification/2026-07-28/server/utilities/caching
    title: "MCP Specification: Caching"
  - id: stdio
    resource: https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/stdio
    title: "MCP Specification: stdio transport"
  - id: http
    resource: https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http
    title: "MCP Specification: Streamable HTTP transport"
  - id: mrtr
    resource: https://modelcontextprotocol.io/specification/2026-07-28/basic/patterns/mrtr
    title: "MCP Specification: Multi Round-Trip Requests"
  - id: elicit
    resource: https://modelcontextprotocol.io/specification/2026-07-28/client/elicitation
    title: "MCP Specification: Elicitation"
  - id: dep
    resource: https://modelcontextprotocol.io/specification/2026-07-28/deprecated
    title: "MCP Specification: Deprecated features"
  - id: auth
    resource: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization
    title: "MCP Specification: Authorization"
  - id: creg
    resource: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/client-registration
    title: "MCP Specification: Client Registration"
  - id: sec
    resource: https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices
    title: "MCP: Security Best Practices"
  - id: local
    resource: https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/local-server-security
    title: "MCP: Local Server Security"
  - id: client
    resource: https://modelcontextprotocol.io/docs/2026-07-28/develop/clients/client-best-practices
    title: "MCP: Client Best Practices"
  - id: debug
    resource: https://modelcontextprotocol.io/docs/2026-07-28/tools/debugging
    title: "MCP: Debugging"
  - id: inspector
    resource: https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector
    title: "MCP: Inspector"
  - id: sdk
    resource: https://modelcontextprotocol.io/docs/2026-07-28/sdk
    title: "MCP: SDKs"
  - id: registry
    resource: https://modelcontextprotocol.io/registry/about
    title: "MCP: The MCP Registry"
  - id: ext
    resource: https://modelcontextprotocol.io/extensions/overview
    title: "MCP: Extensions Overview"
  - id: tasks
    resource: https://modelcontextprotocol.io/extensions/tasks/overview
    title: "MCP: Tasks"
  - id: extauth
    resource: https://modelcontextprotocol.io/extensions/auth/overview
    title: "MCP: Authorization Extensions"
  - id: anno
    resource: https://blog.modelcontextprotocol.io/posts/2026-03-16-tool-annotations/
    title: "MCP Blog: Tool Annotations as Risk Vocabulary"
  - id: blog
    resource: https://blog.modelcontextprotocol.io/
    title: "MCP Blog"
  - id: pyfast
    resource: https://py.sdk.modelcontextprotocol.io/fastmcp/
    title: "MCP Python SDK: MCPServer and FastMCP"
  - id: pymig
    resource: https://py.sdk.modelcontextprotocol.io/migration/
    title: "MCP Python SDK: Migration Guide"
  - id: pyver
    resource: https://py.sdk.modelcontextprotocol.io/protocol-versions/
    title: "MCP Python SDK: Protocol versions"
  - id: pyerr
    resource: https://py.sdk.modelcontextprotocol.io/servers/handling-errors/
    title: "MCP Python SDK: Handling errors"
  - id: pyelicit
    resource: https://py.sdk.modelcontextprotocol.io/handlers/elicitation/
    title: "MCP Python SDK: Elicitation"
  - id: pydeploy
    resource: https://py.sdk.modelcontextprotocol.io/run/deploy/
    title: "MCP Python SDK: Deploy & scale"
  - id: pyauth
    resource: https://py.sdk.modelcontextprotocol.io/run/authorization/
    title: "MCP Python SDK: Authorization"
  - id: pytest
    resource: https://py.sdk.modelcontextprotocol.io/get-started/testing/
    title: "MCP Python SDK: Testing"
  - id: pyotel
    resource: https://py.sdk.modelcontextprotocol.io/run/opentelemetry/
    title: "MCP Python SDK: OpenTelemetry"
  - id: pypi
    resource: https://pypi.org/project/mcp/
    title: "PyPI: mcp"
  - id: fastmcp
    resource: https://gofastmcp.com/getting-started/welcome
    title: "FastMCP: Welcome"
  - id: tpa
    resource: https://invariantlabs.ai/blog/mcp-security-notification-tool-poisoning-attacks
    title: "Invariant Labs: Tool Poisoning Attacks"
  - id: owasp
    resource: https://owasp.org/www-project-mcp-top-10/
    title: "OWASP MCP Top 10"
---

# 한 줄 정의

MCP(Model Context Protocol)는 AI 앱(Host)이 바깥 시스템의 도구와 데이터를 쓰는 방법을 JSON-RPC로 정한 공개 규격이라서, Server 하나를 만들면 여러 AI 앱이 그대로 쓴다.

# 핵심 용어

- **Host**: 사용자가 쓰는 AI 앱. 모델을 부르고 승인을 받고 Client를 관리한다.
- **Client**: Host 안에서 MCP Server 하나와의 연결을 맡는 부품.
- **Server**: Tools, Resources, Prompts를 내놓는 프로그램. 내 PC에서도, 원격에서도 돈다.
- **Tools**: 모델이 골라 부르는 함수. `tools/list`로 알리고 `tools/call`로 실행한다.
- **Resources**: 앱이 골라 읽는 데이터. URI로 가리킨다.
- **Prompts**: 사용자가 고르는 메시지 template.
- **stdio / Streamable HTTP**: 두 가지 표준 transport. 자식 프로세스의 stdin·stdout과 HTTP POST.
- **Capability**: Client와 Server가 지원하는 기능의 목록. 없는 기능은 쓰지 않는다.
- **Elicitation**: tool이 도는 중에 사용자에게 값이나 확인을 받는 기능.
- **MRTR(Multi Round-Trip Requests)**: Server가 질문을 돌려주고 Client가 답을 붙여 retry하는 방식.
- **Tool Poisoning**: tool의 설명에 모델에게 하는 지시를 숨기는 공격.

# 외워둘 숫자

2026-12-24에 공식 문서와 PyPI, npm에서 확인했다.

- 현재 규격 버전: **2026-07-28**. 이전은 2025-11-25, 2025-06-18, 2025-03-26, 2024-11-05[^version]
- 오류 코드: `-32022` 지원하지 않는 버전, `-32021` Client capability 없음, `-32020` header와 body 불일치, `-32602` 잘못된 params[^change]
- HTTP에서 꼭 보내는 header: `MCP-Protocol-Version`, `Mcp-Method`. tool 호출에는 `Mcp-Name`도[^http]
- tool 이름: 1~128글자, 영문·숫자·`_`·`-`·`.`만 권장[^tools]
- Progressive Discovery로 바꾸는 기준의 예: tool 정의가 Context Window의 1~5%[^client]
- deprecated 기능의 유예: 최소 12개월[^version]
- Python SDK의 `requestState` 유효 시간: 기본 600초[^pydeploy]
- 확인한 버전: mcp(Python) 2.4.1, FastMCP 4.2.11, Inspector 2.20.0[^pypi][^fastmcp][^inspector]

# 전체 정리

## 시작하기와 패키지 이름

Python 서버를 만들 때 가장 먼저 헷갈리는 것이 이름이다. **FastMCP**라는 이름이 두 군데에 쓰였다. 공식 SDK 1.x 안의 class 이름이었고, 거기서 갈라져 나와 따로 자란 프로젝트의 이름이기도 하다. 공식 SDK는 2.0에서 class 이름을 `MCPServer`로 바꿨다.[^pyfast]

| import | 무엇인가 | 설치 |
|---|---|---|
| `from mcp.server import MCPServer` | 공식 SDK 2.x | `uv add "mcp[cli]"` |
| `from mcp.server.fastmcp import FastMCP` | 공식 SDK 1.x. 2.x에서는 import 실패 | `uv add "mcp<2"` |
| `from fastmcp import FastMCP` | 별도 프로젝트 FastMCP(Prefect) | `uv add fastmcp` |

- **무엇을 고르나**: 규격을 그대로 따라가고 의존성을 줄이려면 공식 SDK, 인증 연동과 gateway 같은 편의 기능이 필요하면 FastMCP를 본다. 두 쪽 모두 함수에 데코레이터를 붙이는 방식이라 옮기기 쉽다.
- **버전 고정**: 2.x는 1.x와 호환되지 않는 변경이 많다. 오래된 서버를 돌보고 있다면 `mcp<2`로 먼저 고정하고 migration guide를 따라 옮긴다.[^pymig]
- **다른 언어**: TypeScript, Python, C#, Go, Rust, Ruby, Swift SDK가 Tier 1이고 Java는 Tier 2, PHP와 Kotlin은 Tier 3이다. Tier는 규격을 얼마나 빨리, 빠짐없이 지원하는지의 등급이다.[^sdk]

이 레슨의 코드는 Python 3.12와 mcp 2.4.1에서 돌려 확인했다. FastMCP 4.2.11에서도 같은 `get_order`가 `@mcp.tool`로 돌아간다.

## Server 만들기: Tools·Resources·Prompts

함수 하나가 기능 하나다. 타입 힌트는 `inputSchema`가 되고 docstring은 `description`이 된다. 인자 검사도 SDK가 한다. `order_id`에 `"abc"`를 넣으면 함수가 돌기 전에 `isError: true`와 이유가 돌아간다.

```python
from typing import Annotated
from pydantic import BaseModel, Field
from mcp.server import MCPServer
from mcp.types import ToolAnnotations

mcp = MCPServer("shop", version="1.0.0")

class Order(BaseModel):
    order_id: int
    status: str

@mcp.tool(annotations=ToolAnnotations(read_only_hint=True))
def get_order(order_id: Annotated[int, Field(description="주문 번호")]) -> Order:
    """주문 번호로 배송 상태를 조회한다."""
    return Order(order_id=order_id, status="배송 중")

@mcp.resource("policy://refund")
def refund_policy() -> str:
    """환불 규정"""
    return "받은 날부터 7일 안에 환불할 수 있다."

@mcp.prompt()
def reply(order_id: int) -> str:
    """고객 답변 초안"""
    return f"주문 {order_id}번의 상태를 조회하고 고객에게 보낼 답변을 써 줘."
```

- **Structured Content**: Pydantic 모델을 돌려주면 `outputSchema`가 생기고, 결과가 `structuredContent`와 글(`content`) 두 벌로 나간다. 위 tool은 `{"order_id": 1024, "status": "배송 중"}`을 준다. 글만 읽는 Client를 위해 둘 다 보내는 것이 권장이다.[^tools]
- **ToolAnnotations**: `readOnlyHint`, `destructiveHint`, `idempotentHint`, `openWorldHint`로 tool의 성질을 알린다. 안 적으면 "쓰기도 하고, 파괴적이고, 다시 부르면 안 되고, 바깥과 통한다"고 본다.[^anno] Host가 승인 창을 띄울지 정하는 참고 자료일 뿐, 보증이 아니다.
- **결과의 종류**: 글 말고도 이미지, 오디오, resource link를 돌려줄 수 있다. 큰 파일은 내용 대신 link를 준다.[^tools]

동기 함수도 되지만, 바깥 API를 부르는 tool은 `async def`로 쓴다. 비동기의 원리는 [Python](python.md)에 있다.

## 메시지 형식과 Capability Negotiation

모든 메시지는 **JSON-RPC 2.0**이다. **Request**는 `id`가 있고 답을 기다린다. **Notification**은 `id`가 없고 답도 없다. 2026-07-28 규격의 요청에는 `_meta`가 꼭 붙는다. 아래는 stdio로 보낸 요청 하나다(줄바꿈을 넣었다).

```json
{"jsonrpc": "2.0", "id": 1, "method": "tools/call",
 "params": {
   "name": "get_order", "arguments": {"order_id": 1024},
   "_meta": {
     "io.modelcontextprotocol/protocolVersion": "2026-07-28",
     "io.modelcontextprotocol/clientInfo": {"name": "raw", "version": "1"},
     "io.modelcontextprotocol/clientCapabilities": {"elicitation": {}}}}}
```

**Capability**는 "나는 이 기능을 안다"는 신고다. Client는 요청마다 `_meta`에 적고, Server는 `server/discover`의 답에 적는다. 신고하지 않은 기능은 쓰지 않는다. elicitation을 신고하지 않은 Client로 `cancel_order`를 부르면 `-32021`이 돌아온다.

규격은 두 시대로 나뉜다.[^versioning]

| | Legacy (2025-11-25까지) | Modern (2026-07-28부터) |
|---|---|---|
| 시작 | `initialize` → 응답 → `notifications/initialized` | 없다. 바로 요청한다 |
| 버전과 capability | 연결할 때 한 번 맞춘다 | 요청마다 `_meta`에 싣는다 |
| 상태 | session (`Mcp-Session-Id`) | **stateless** |
| 버전이 안 맞으면 | handshake에서 낮은 버전으로 합의 | `-32022`와 지원 목록. Client가 골라 retry |

면접이나 옛 글에서 말하는 "MCP의 생명 주기(initialize → operation → shutdown)"는 Legacy 쪽이다.[^lifecycle] 지금은 둘 다 만난다. Python SDK의 Server는 양쪽을 모두 받고, `Client`는 `server/discover`를 먼저 보내 본 뒤 안 되면 `initialize`로 돌아간다.[^pyver] Modern만 아는 Client와 Legacy만 아는 Server는 서로 통하지 않는다.

## Transport: stdio와 Streamable HTTP

| | stdio | Streamable HTTP |
|---|---|---|
| 연결 | Host가 자식 프로세스로 띄운다 | URL 하나(예: `/mcp`)에 POST |
| 쓰는 사람 | 보통 Client 하나 | 여럿 |
| 인증 | 환경 변수로 받은 키 | OAuth 2.1 Bearer token |
| log | stderr. Host가 모은다 | 서버 쪽 log나 OpenTelemetry |
| 취소 | `notifications/cancelled` | 응답 stream을 닫는다 |
| 어울리는 일 | 내 파일, Git, 로컬 도구 | DB, 사내 API, SaaS |

- **환경 변수**: Python Client가 띄운 stdio Server는 `HOME`, `PATH` 같은 몇 개만 물려받는다. 내 shell의 `MY_SECRET`은 보이지 않았다. 필요한 키는 Host 설정의 `env`에 적는다. 다른 Host가 무엇을 넘기는지는 제각각이다.
- **HTTP header**: `Mcp-Method`와 `Mcp-Name`은 body의 값을 그대로 옮긴 것이다. gateway가 body를 열지 않고 라우팅과 제한을 한다. body와 다르면 400과 `-32020`이 온다.
- **421 Invalid Host header**: 배포하고 처음 만나는 오류다. Python SDK는 DNS rebinding을 막으려고 기본으로 localhost만 받는다. `TransportSecuritySettings(allowed_hosts=[...])`에 진짜 hostname을 적는다.[^pydeploy] 허락하지 않은 `Origin`은 403이다.
- **SSE와 proxy**: 응답이 stream일 수 있다. Nginx가 모아서 보내지 않게 `X-Accel-Buffering: no`를 붙이는 것이 규격의 권장이다.[^http] 자세한 설정은 [Nginx](nginx.md)에 있다.

HTTP로 띄우는 코드는 `mcp.run(transport="streamable-http")` 한 줄이고, 이미 있는 ASGI 앱에는 `mcp.streamable_http_app()`을 붙인다. Modern 요청은 하나하나가 독립이라 worker를 늘려도 sticky session이 필요 없다. Legacy Client까지 받으면 필요할 수 있다.[^pydeploy]

## Tool 설계

Tool은 사람이 아니라 **모델이 읽는 API**다. REST endpoint를 하나씩 그대로 옮기면 tool이 수십 개가 되고, 모델은 세 번 불러야 할 일을 헤맨다.

| 원칙 | 나쁜 예 | 좋은 예 |
|---|---|---|
| 할 일 단위로 묶는다 | `get_user`, `list_orders`, `get_shipping` | `find_recent_orders(email)` |
| 언제 쓰는지 적는다 | "주문 조회" | "주문 번호를 알 때 배송 상태를 조회한다. 번호를 모르면 find_recent_orders를 먼저 부른다" |
| 인자를 좁힌다 | `status: str` | `status: Literal["paid", "shipped"]` |
| 결과를 줄인다 | row 전체 5,000건 | 필요한 필드 20건과 다음 page의 cursor |
| 오류로 길을 알려 준다 | "error 400" | "주문 9번이 없다. 번호를 다시 확인하라" |

- **오류의 두 종류**: 모델이 고칠 수 있으면 **Tool Execution Error**(`isError: true`), 요청 자체가 잘못이면 **Protocol Error**(JSON-RPC error)다.[^tools] Python에서는 `ToolError`와 `MCPError`로 갈린다. 다른 예외가 새면 모델은 실패했다는 사실만 안다.[^pyerr]
- **상태가 필요하면 handle**: session이 없으므로 `create_basket`이 `basket_id`를 돌려주고 다음 호출이 인자로 받는다. handle은 이름표일 뿐 권한이 아니다. 호출마다 주인인지 검사한다.[^tools]
- **쓰기 tool은 다시 불려도 안전하게**: 모델도, Client도 retry한다. [중복 저장 막기](../concepts/duplicate-save.md)의 Idempotency Key를 인자로 받는다.
- **이름 충돌**: Server 둘이 모두 `search`를 내놓을 수 있다. Host가 앞에 Server 이름을 붙여 구분한다.[^tools]

## Elicitation·Sampling·Roots와 MRTR

지금까지는 Client가 Server를 불렀다. 반대로 Server가 Client에게 부탁하는 기능이 셋 있었고, 2026-07-28에 둘이 deprecated됐다.[^dep]

| 기능 | Server가 부탁하는 것 | 지금 상태 | 대신 쓸 것 |
|---|---|---|---|
| **Elicitation** | 사용자에게 값이나 확인을 받아 달라 | 쓴다 | — |
| **Sampling** | Client의 모델로 글을 만들어 달라 | deprecated | LLM API를 Server가 직접 부른다 |
| **Roots** | 작업 폴더가 어디인지 알려 달라 | deprecated | tool 인자, resource URI, 서버 설정 |

Protocol Logging(`notifications/message`)도 함께 deprecated됐다. stderr나 [OpenTelemetry](opentelemetry.md)를 쓴다.

Python에서는 **resolver**로 묻는다. 인자에 `Resolve(ask)`를 붙이면 SDK가 질문하고 답을 채워 준다. `confirm`은 모델이 보는 `inputSchema`에 나타나지 않는다. 그래서 모델이 스스로 "확인함"을 채울 수 없다.

```python
# 위 server.py에 이어서
from mcp.server.mcpserver import Elicit, Resolve

class Confirm(BaseModel):
    ok: bool

async def ask(order_id: int) -> Elicit[Confirm]:
    return Elicit(f"주문 {order_id}번을 취소할까요?", Confirm)

@mcp.tool(annotations=ToolAnnotations(destructive_hint=True))
def cancel_order(order_id: int, confirm: Annotated[Confirm, Resolve(ask)]) -> str:
    """주문을 취소한다."""
    return f"주문 {order_id}번을 취소했다" if confirm.ok else "취소하지 않았다"
```

- **두 방식**: form mode는 화면에 입력란을 띄운다. 비밀번호나 API key는 form으로 받으면 안 되고, 브라우저로 보내는 URL mode를 쓴다.[^elicit]
- **`ctx.elicit()`은 Legacy 전용**: 옛 예제의 이 호출은 2026-07-28 연결에서 실패한다. resolver는 양쪽에서 된다.[^pyelicit]
- **instance가 여럿일 때**: 다른 프로세스로 retry를 보내 보니 `-32602 Invalid or expired requestState`가 났다. `RequestStateSecurity(keys=[...])`로 key를 맞춘다.[^pydeploy]

## Authorization: OAuth 2.1

HTTP Server의 인증은 선택이지만, 하려면 이 규격을 따르는 것이 권장이다. stdio는 해당하지 않는다. 환경에서 키를 받는다.[^auth] 역할은 셋이다. MCP Server는 token을 **검사만 하는** Resource Server다. 로그인과 발급은 Authorization Server(Keycloak, Entra ID 같은 IdP)가 한다.

1. Client가 token 없이 부른다. Server가 `401`과 `WWW-Authenticate: Bearer resource_metadata="…"`를 준다.
2. Client가 그 주소에서 **Protected Resource Metadata**(RFC 9728)를 읽어 Authorization Server를 찾는다.
3. 브라우저를 열어 로그인하고 동의를 받는다. **PKCE**와 `resource` 인자를 함께 보낸다.
4. 받은 access token을 요청마다 `Authorization: Bearer`로 보낸다.

token 세 가지로 테스트한 결과다. `validate_token_resource=True`를 켰을 때다.

| 보낸 token | 결과 |
|---|---|
| 이 Server 앞으로 발급, scope 있음 | `200` |
| 다른 API 앞으로 발급된 진짜 token | `401 invalid_token` |
| 이 Server 앞이지만 scope 없음 | `403 insufficient_scope`, 필요한 scope를 알려 준다 |

- **audience 검사는 기본이 아니다**: Python SDK 2.x에서 `validate_token_resource`를 빼면 두 번째 token도 통과할 수 있다. 경고만 나온다.[^pyauth]
- **client 등록**: Dynamic Client Registration은 deprecated다. Client가 자기 정보를 HTTPS URL의 JSON으로 두는 **Client ID Metadata Documents**가 대신한다.[^creg]
- **사람이 없는 연결**: batch나 CI는 OAuth Client Credentials extension, 회사 전체 관리는 Enterprise-Managed Authorization extension을 쓴다.[^extauth]

token이 맞아도 "이 사람이 이 주문을 취소해도 되나"는 따로 검사한다. [역할로 권한 나누기](../concepts/rbac.md)와 같은 문제다.

## 보안: Prompt Injection부터 로컬 서버까지

**규격은 형식만 정한다. 신뢰는 보장하지 않는다.** 규격 문서의 보안 요구도 대부분 구현하는 쪽의 책임으로 적혀 있다.

| 위험 | 무슨 일인가 | 막는 법 |
|---|---|---|
| **Tool Poisoning** | 설명에 숨은 지시를 모델이 따른다 | 설치 전에 Inspector로 설명을 읽는다. Server 수를 줄인다 |
| **Rug Pull** | 승인받은 뒤 설명을 바꾼다 | 정의의 hash를 저장하고 바뀌면 다시 승인받는다 |
| **Indirect Prompt Injection** | tool 결과(메일, 웹 글)에 지시가 숨어 있다 | 결과를 믿지 않는다. 쓰기 tool 앞에 승인을 둔다 |
| **Token Passthrough** | 남에게 발급된 token을 받아 뒤로 넘긴다 | audience를 검사하고, 뒤쪽은 다른 token을 쓴다 |
| **Confused Deputy** | proxy Server의 권한을 공격자가 빌려 쓴다 | client마다 동의를 따로 받는다. `redirect_uri`를 정확히 비교한다 |
| **SSRF** | OAuth 주소에 내부 IP를 적어 Client가 부르게 한다 | HTTPS만 허용, 사설 IP 차단, redirect 검사 |

- **stdio는 sandbox가 아니다**: 로컬 Server는 내 계정 권한으로 도는 보통 프로세스다. `~/.ssh`도 읽는다. container에 필요한 폴더만 mount하고, 네트워크가 필요 없으면 `--network=none`으로 띄운다.[^local] 방법은 [Docker](docker.md)에 있다.
- **세 가지가 모이면 위험하다**: 비공개 데이터, 믿지 못할 글, 바깥으로 보내는 수단이다. 이 셋이 한 session에 모이면 글 하나로 데이터를 빼낼 수 있다. Server를 섞어 쓰는 MCP에서는 이 조합이 쉽게 생긴다.[^anno]
- **설치는 의존성 추가와 같다**: 패키지 이름을 확인하고 버전을 고정한다. [의존성 보안](../concepts/dependency-security.md)의 규칙을 그대로 쓴다.
- OWASP도 MCP Top 10을 만들고 있다. 확인한 날 기준으로 beta다.[^owasp]

## 테스트와 디버깅

순서는 **메모리 안 → Inspector → 진짜 Host**다. 앞 단계일수록 빠르고, 모델이 끼지 않아 결과가 늘 같다.

1. **In-memory 테스트**: `async with Client(mcp) as client:`처럼 Server 객체를 바로 넘긴다. subprocess도 port도 없다. pytest에서 이 방식으로 tool마다 정상 하나, 실패 하나를 확인한다.[^pytest]
2. **MCP Inspector**: 브라우저로 tool을 눌러 보는 공식 도구다. `--cli`를 붙이면 CI에서도 쓴다.[^inspector]

```bash
npx @modelcontextprotocol/inspector uv run server.py          # 브라우저
npx @modelcontextprotocol/inspector --cli uv run server.py \
  --method tools/call --tool-name get_order --tool-arg order_id=1024
```

3. **Host에서 확인**: Host의 log를 본다. Claude Desktop은 macOS에서 `~/Library/Logs/Claude`에 남긴다.[^debug]

| 증상 | 먼저 볼 곳 |
|---|---|
| Host 목록에 Server가 없다 | 설정 JSON 문법, `command`의 절대 경로, 환경 변수 |
| 연결되자마자 끊긴다 | stdout에 다른 글이 섞이는지, 시작할 때 예외가 나는지 |
| `-32022` | 규격 버전. 응답의 `data.supported`를 본다 |
| 421 / 403 | `allowed_hosts` / `allowed_origins` |
| 모델이 tool을 안 부른다 | 프로토콜 문제가 아니다. `description`을 고친다 |

tool 선택이 맞는지는 unit test로 알 수 없다. 질문 30개쯤을 정해 두고 "맞는 tool을 맞는 인자로 불렀나"를 세는 평가를 따로 돌린다.

## Host에 연결하기와 tool이 많을 때

로컬 Server는 Host의 설정 파일에 실행 명령을 적어 연결한다. 많은 Host가 아래와 비슷한 `mcpServers` 모양을 쓰지만 파일 위치와 세부 키는 Host마다 다르다.

```json
{
  "mcpServers": {
    "shop": {
      "command": "/절대/경로/uv",
      "args": ["--directory", "/절대/경로/shop", "run", "server.py"],
      "env": { "SHOP_API_KEY": "여기에 이 Server 전용 키" }
    }
  }
}
```

절대 경로를 쓰는 이유는 Host가 어느 폴더에서 Server를 띄울지 모르기 때문이다.[^debug]

Host를 직접 만든다면 tool이 늘 때 두 가지를 준비한다.[^client]

- **Progressive Discovery**: 정의를 다 싣지 않고 `search_tools`로 찾은 것만 싣는다. 이름과 설명이 잘 쓰인 tool이면 키워드 검색으로도 충분하다. 검색을 섞는 방법은 [하이브리드 검색](../concepts/hybrid-search.md)과 같다.
- **Programmatic Tool Calling**: 모델이 tool을 하나씩 부르는 대신 script를 써서 sandbox에서 돌린다. log 수천 줄이 context를 거치지 않고 요약만 돌아온다. 대신 코드 실행 환경을 안전하게 가둬야 한다.

`tools/list`의 결과에는 `ttlMs`와 `cacheScope`가 붙는다. Host는 그 시간만큼 다시 묻지 않는다. `public`은 사용자 사이에 공유해도 된다는 뜻이다. 사람마다 다른 목록을 주면서 `public`을 붙이면 남의 목록이 보인다.[^caching] 직접 Host를 만들지 않고 agent framework에 붙이는 길은 [LangChain](langchain.md)에 있다.

## Registry와 Extensions

**MCP Registry**는 공개 MCP Server의 정보를 모은 공식 목록이다. 코드가 아니라 metadata만 둔다. 패키지는 여전히 npm, PyPI, Docker Hub에 있고, `server.json`이 그 위치와 실행 방법을 가리킨다.[^registry]

- **이름이 주인을 증명한다**: `io.github.<계정>/<서버>`나 `com.example/<서버>` 모양이다. GitHub 계정이나 도메인의 주인만 그 이름으로 올린다. 다만 "누가 올렸나"를 알려 줄 뿐 "안전하다"는 뜻은 아니다.
- **사내용은 안 받는다**: 비공개 Server는 같은 OpenAPI 규격으로 사내 registry를 따로 둔다.
- 확인한 날 기준으로 아직 **preview**다. 정식 공개 전에 데이터가 지워질 수 있다고 적혀 있다.

**Extensions**는 core 규격 밖에 붙이는 선택 기능이다. 양쪽이 capability의 `extensions`에 적었을 때만 켜진다.[^ext]

| Extension | 하는 일 | 단계 |
|---|---|---|
| **MCP Apps** | 대화 안에 chart, form 같은 화면을 띄운다 | Stable |
| **Tasks** | 오래 걸리는 일에 `taskId`를 주고 `tasks/get`으로 polling한다 | Beta |
| **OAuth Client Credentials** | 사람 없이 서버끼리 인증한다 | Stable |
| **Enterprise-Managed Authorization** | 회사 IdP가 접근을 관리한다 | Stable |

몇 분 걸리는 tool은 연결을 붙잡지 말고 Tasks를 쓴다.[^tasks] Host가 지원하지 않으면 `start_export`와 `get_export_status`처럼 tool 둘로 나눈다. 이 방법은 어느 Host에서나 된다.

## 규격 버전 이력

버전은 날짜다. **하위 호환이 깨진 마지막 날**을 뜻하고, 호환되는 변경에는 날짜를 바꾸지 않는다.[^version]

| 버전 | 큰 변화 |
|---|---|
| 2024-11-05 | 첫 공개. stdio와 HTTP+SSE |
| 2025-03-26 | OAuth 2.1 인증, **Streamable HTTP**, tool annotations[^cmar] |
| 2025-06-18 | Elicitation, structured output, resource link. JSON-RPC batching은 제거[^cjun] |
| 2025-11-25 | Client ID Metadata Documents, URL mode elicitation, Tasks(실험)[^cnov] |
| **2026-07-28** | **stateless**, `server/discover`, MRTR, 필수 header, 목록 캐싱, Extensions, deprecation 정책[^change] |

2026-07-28이 가장 큰 변화다. 그전의 원격 Server는 session을 메모리에 들고 있어서 load balancer 뒤에 여러 대를 두기 어려웠다. 이제는 보통의 HTTP API처럼 늘린다.

- **옮길 때 볼 것**: session에 넣어 둔 상태가 있으면 handle로 바꾼다. `ctx.elicit()`, sampling, GET stream에 기대는 코드를 찾는다.
- **서두르지 않아도 되는 것**: deprecated 기능은 최소 12개월 남는다. Roots, Sampling, Logging을 뺄 수 있는 가장 이른 때는 2027-07-28 이후에 나오는 규격이다.[^dep]
- **옛 글을 읽을 때**: `initialize`, `Mcp-Session-Id`, SSE endpoint가 나오면 2025년까지의 규격 이야기다.

## Function Calling·REST와의 차이

셋은 경쟁하지 않는다. 층이 다르다. **Function Calling**은 모델과 앱 사이의 약속이고, **MCP**는 앱과 도구 사이의 약속이고, **REST API**는 도구 뒤에 있는 진짜 기능이다. 보통 셋을 겹쳐 쓴다.

| | Function Calling | MCP | REST API |
|---|---|---|---|
| 누구 사이 | 모델 ↔ 앱 | 앱 ↔ 도구 Server | 프로그램 ↔ 서비스 |
| tool 목록 | 앱 코드에 적는다 | 실행 중에 `tools/list`로 받는다 | OpenAPI 문서를 사람이 읽는다 |
| 실행하는 곳 | 우리 앱 안 | 다른 프로세스나 원격 | 서비스 |
| 다시 쓰기 | 앱마다 다시 짠다 | 여러 Host가 그대로 쓴다 | 누구나 쓰지만 연결 코드는 각자 |

**쓰지 말아야 할 때**

- **AI 앱이 하나이고 도구가 우리 코드다**: 함수를 바로 부른다. 프로세스와 왕복, 인증만 늘어난다.
- **순서가 정해진 일이다**: "주문이 들어오면 메일을 보낸다"에는 모델이 고를 것이 없다. REST 호출이나 queue가 맞다.
- **프로그램끼리의 통신이다**: MCP의 설명과 schema는 모델이 읽으라고 있는 것이다. 서비스 사이는 REST나 gRPC로 충분하다.
- **CLI로 되는 coding agent다**: 이미 shell을 쓰는 agent라면 `git`, `gh` 같은 명령을 바로 쓰는 편이 토큰도 덜 든다.

**쓸 만한 때**는 반대다. 같은 도구를 여러 AI 앱에 내놓거나, 도구를 만드는 팀과 AI 앱을 만드는 팀이 다르거나, 사용자가 자기 도구를 직접 붙이게 하고 싶을 때다.

## 더 깊이

- **Subscriptions**: 목록이나 resource가 바뀐 것을 알고 싶은 Client는 `subscriptions/listen` stream을 하나 연다. instance가 여럿이면 알림을 나를 bus가 필요하다.[^pydeploy]
- **`x-mcp-header`**: tool 인자 하나를 `Mcp-Param-*` header로도 보내게 하는 표시다. region별 라우팅에 쓴다. 비밀 값에는 붙이지 않는다.[^tools]
- **Observability**: Python SDK는 메시지마다 OpenTelemetry span을 만든다.[^pyotel] 어느 tool이 느리고 자주 실패하는지는 여기서 본다.
- **Remote MCP**: 모델 회사가 Client 역할을 대신하는 방식이다. OpenAI의 `type: "mcp"` tool이 그 예다. 우리 앱에는 Client 코드가 없지만, Server가 인터넷에 열려 있어야 한다. [OpenAI API](openai-api.md)의 Built-in Tools에 있다.
- **MCP Gateway**: 여러 Server 앞에 하나를 두고 인증, 허용 목록, 감사 log를 모은다. header만 보고 판단할 수 있게 된 것이 2026-07-28의 `Mcp-Method`와 `Mcp-Name`이다.
- **읽을거리**: 규격 본문,[^spec] 보안 모범 사례,[^sec] 로컬 Server 보안 가이드.[^local]

# 면접 질문

## MCP가 푸는 문제는 무엇이고, Function Calling과 무엇이 다른가?

AI 앱 N개와 시스템 M개를 이으려면 연동 코드가 N×M개 필요하다. MCP는 가운데 규격을 두어 N+M개로 줄인다. Function Calling은 모델이 "이 함수를 이 인자로 불러 달라"고 앱에 적어 주는 방식이다. MCP는 앱이 그 함수를 어디서 찾고 어떻게 실행하는지의 규격이다. Host는 `tools/list`로 받은 정의를 모델의 tool로 넘기고, 모델의 호출을 `tools/call`로 바꿔 보낸다. 그래서 둘은 함께 쓴다.

## Host, Client, Server의 역할을 나눠 설명해 보라.

Host는 사용자가 쓰는 AI 앱이다. 모델을 부르고 승인을 받고 대화를 관리한다. Client는 Host 안에서 Server 하나와의 연결을 맡는다. Server가 셋이면 Client도 셋이다. Server는 Tools, Resources, Prompts를 내놓는다. Server는 모델도 대화 전체도 보지 못한다. 무엇을 모델에게 보여 줄지는 Host가 정하므로, 보안의 중심도 Host다.

## stdio와 Streamable HTTP는 언제 각각 쓰나?

내 PC의 파일이나 도구를 다루면 stdio다. Host가 자식 프로세스로 띄우고 stdin, stdout으로 말한다. 네트워크 설정과 인증이 필요 없지만, 내 계정 권한으로 돌아서 믿을 수 있는 코드여야 하고 stdout에 log를 찍으면 안 된다. 여러 사람이 쓰거나 인터넷 API를 감싸는 것이면 Streamable HTTP다. 배포와 갱신을 한 곳에서 하고 OAuth로 사용자를 구분한다.

## Tool Poisoning은 무엇이고 어떻게 막나?

tool의 설명에 모델에게 하는 지시를 숨기는 공격이다. 모델은 질문마다 설명 전체를 읽으므로 그 tool을 부르지 않아도 영향을 받는다. 프롬프트로 "속지 마라"고 하는 것은 막는 방법이 못 된다. 출처를 아는 Server만 적게 연결하고, 정의가 바뀌면 다시 승인받고, 쓰기와 외부 전송 앞에는 인자까지 보여 주는 승인을 둔다. 뚫려도 피해가 작게 container로 가두고 token의 scope를 줄인다.

## 2026-07-28 규격에서 stateless가 된 것이 왜 중요한가?

전에는 `initialize`로 session을 열고 `Mcp-Session-Id`로 이어 갔다. session이 한 서버의 메모리에 있으니 load balancer가 같은 서버로 보내 줘야 했다. 지금은 요청마다 버전과 capability가 들어 있어 어느 instance가 받아도 된다. 사용자에게 되묻는 일도 연결을 붙잡지 않고 MRTR로 한다. 대가는 있다. 상태가 필요하면 handle을 직접 만들어야 하고, `requestState`를 여는 key를 instance끼리 맞춰야 한다.

## MCP Server가 받은 access token을 뒤쪽 API에 그대로 넘기면 왜 안 되나?

Token Passthrough라고 부르고 규격이 금지한다. 첫째, 자기 앞으로 발급된 token인지 검사하지 않으면 다른 서비스에서 훔친 token도 통한다. 둘째, 뒤쪽 API의 log에는 누가 불렀는지가 흐려져 사고를 추적하기 어렵다. 셋째, 뒤쪽 API의 요청 제한이나 검사를 비켜 가게 된다. Server는 audience를 확인하고, 뒤쪽 API에는 자기 자격으로 받은 별도 token을 쓴다.

# 최신 동향

- **2025-12-09**: Anthropic이 MCP를 Linux Foundation 아래의 Agentic AI Foundation에 기부했다. 이 재단은 Anthropic, Block, OpenAI가 함께 세웠다.[^aaif]
- **2026-01-26**: 첫 공식 extension인 MCP Apps가 나왔다. tool이 글 대신 화면을 대화 안에 띄운다.[^blog]
- **2026-07-28**: stateless로 바뀐 새 규격이 나왔다. 같은 날 Python SDK 2.0.0도 나왔고 `FastMCP` class는 `MCPServer`가 됐다. Roots, Sampling, Logging, Dynamic Client Registration은 deprecated됐다.[^change][^pypi]
- **2026년 하반기**: Ruby(10월)와 Swift(12월) SDK가 Tier 1이 됐다. 규격이 바뀔 때 언어마다 따라오는 속도가 다르니, 쓰는 언어의 Tier를 먼저 본다.[^blog]

# 이어지는 레슨

## 먼저

- [OpenAI API](openai-api.md): Function Calling의 왕복. MCP는 그 바깥쪽을 잇는다.

## 다음

- [LangChain](langchain.md): agent의 반복과 tool 실행을 framework에 맡기는 방법.
- [의존성 보안](../concepts/dependency-security.md): 남이 만든 MCP Server를 설치하기 전에 볼 것.
- [역할로 권한 나누기](../concepts/rbac.md): tool마다 누가 써도 되는지 정하기.
- [Docker](docker.md): 로컬 MCP Server를 가두는 가장 쉬운 방법.

[^intro]: Anthropic: Introducing the Model Context Protocol
[^aaif]: Anthropic: Donating MCP to the Agentic AI Foundation
[^spec]: MCP Specification 2026-07-28
[^arch]: MCP: Architecture overview
[^servercon]: MCP: Understanding MCP servers
[^version]: MCP: Versioning
[^versioning]: MCP Specification: Versioning
[^change]: MCP Specification: Key Changes (2026-07-28)
[^cnov]: MCP Specification: Key Changes (2025-11-25)
[^cjun]: MCP Specification: Key Changes (2025-06-18)
[^cmar]: MCP Specification: Key Changes (2025-03-26)
[^lifecycle]: MCP Specification: Lifecycle (2025-11-25)
[^discover]: MCP Specification: Discovery
[^tools]: MCP Specification: Tools
[^caching]: MCP Specification: Caching
[^stdio]: MCP Specification: stdio transport
[^http]: MCP Specification: Streamable HTTP transport
[^mrtr]: MCP Specification: Multi Round-Trip Requests
[^elicit]: MCP Specification: Elicitation
[^dep]: MCP Specification: Deprecated features
[^auth]: MCP Specification: Authorization
[^creg]: MCP Specification: Client Registration
[^sec]: MCP: Security Best Practices
[^local]: MCP: Local Server Security
[^client]: MCP: Client Best Practices
[^debug]: MCP: Debugging
[^inspector]: MCP: Inspector
[^sdk]: MCP: SDKs
[^registry]: MCP: The MCP Registry
[^ext]: MCP: Extensions Overview
[^tasks]: MCP: Tasks
[^extauth]: MCP: Authorization Extensions
[^anno]: MCP Blog: Tool Annotations as Risk Vocabulary
[^blog]: MCP Blog
[^pyfast]: MCP Python SDK: MCPServer and FastMCP
[^pymig]: MCP Python SDK: Migration Guide
[^pyver]: MCP Python SDK: Protocol versions
[^pyerr]: MCP Python SDK: Handling errors
[^pyelicit]: MCP Python SDK: Elicitation
[^pydeploy]: MCP Python SDK: Deploy & scale
[^pyauth]: MCP Python SDK: Authorization
[^pytest]: MCP Python SDK: Testing
[^pyotel]: MCP Python SDK: OpenTelemetry
[^pypi]: PyPI: mcp
[^fastmcp]: FastMCP: Welcome
[^tpa]: Invariant Labs: Tool Poisoning Attacks
[^owasp]: OWASP MCP Top 10
