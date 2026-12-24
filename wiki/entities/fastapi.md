---
type: Entity
title: FastAPI
description: Type Hint에서 Validation과 OpenAPI가 나오는 원리, async def를 막는 Blocking 호출, Depends와 yield, SSE와 Proxy Buffering, 배포까지.
tags: [fastapi, python, api, backend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: fastapi.lesson.json
sources:
  - id: features
    resource: https://fastapi.tiangolo.com/features/
    title: "FastAPI: Features"
  - id: first
    resource: https://fastapi.tiangolo.com/tutorial/first-steps/
    title: "FastAPI: First Steps"
  - id: cli
    resource: https://fastapi.tiangolo.com/fastapi-cli/
    title: "FastAPI: FastAPI CLI"
  - id: path
    resource: https://fastapi.tiangolo.com/tutorial/path-params/
    title: "FastAPI: Path Parameters"
  - id: body
    resource: https://fastapi.tiangolo.com/tutorial/body/
    title: "FastAPI: Request Body"
  - id: respmodel
    resource: https://fastapi.tiangolo.com/tutorial/response-model/
    title: "FastAPI: Response Model - Return Type"
  - id: errors
    resource: https://fastapi.tiangolo.com/tutorial/handling-errors/
    title: "FastAPI: Handling Errors"
  - id: async
    resource: https://fastapi.tiangolo.com/async/
    title: "FastAPI: Concurrency and async / await"
  - id: threadpool
    resource: https://www.starlette.dev/threadpool/
    title: "Starlette: Thread Pool"
  - id: yield
    resource: https://fastapi.tiangolo.com/tutorial/dependencies/dependencies-with-yield/
    title: "FastAPI: Dependencies with yield"
  - id: advdep
    resource: https://fastapi.tiangolo.com/advanced/advanced-dependencies/
    title: "FastAPI: Advanced Dependencies"
  - id: di
    resource: https://python-dependency-injector.ets-labs.org/examples/fastapi.html
    title: "Dependency Injector: FastAPI example"
  - id: wiring
    resource: https://python-dependency-injector.ets-labs.org/wiring.html
    title: "Dependency Injector: Wiring"
  - id: middleware
    resource: https://fastapi.tiangolo.com/tutorial/middleware/
    title: "FastAPI: Middleware"
  - id: basemw
    resource: https://www.starlette.dev/middleware/
    title: "Starlette: Middleware"
  - id: cors
    resource: https://fastapi.tiangolo.com/tutorial/cors/
    title: "FastAPI: CORS"
  - id: jwt
    resource: https://fastapi.tiangolo.com/tutorial/security/oauth2-jwt/
    title: "FastAPI: OAuth2 with Password, Bearer with JWT tokens"
  - id: auth401
    resource: https://fastapi.tiangolo.com/how-to/authentication-error-status-code/
    title: "FastAPI: Use Old 403 Authentication Error Status Codes"
  - id: lifespan
    resource: https://fastapi.tiangolo.com/advanced/lifespan/
    title: "FastAPI: Lifespan Dependencies"
  - id: bg
    resource: https://fastapi.tiangolo.com/tutorial/background-tasks/
    title: "FastAPI: Background Tasks"
  - id: sse
    resource: https://fastapi.tiangolo.com/tutorial/server-sent-events/
    title: "FastAPI: Server-Sent Events (SSE)"
  - id: mdn
    resource: https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events
    title: "MDN: Using server-sent events"
  - id: nginx
    resource: https://nginx.org/en/docs/http/ngx_http_proxy_module.html
    title: "nginx: ngx_http_proxy_module"
  - id: files
    resource: https://fastapi.tiangolo.com/tutorial/request-files/
    title: "FastAPI: Request Files"
  - id: limits
    resource: https://fastapi.tiangolo.com/advanced/request-body-limits/
    title: "FastAPI: Request Body Limits"
  - id: ws
    resource: https://fastapi.tiangolo.com/advanced/websockets/
    title: "FastAPI: WebSockets"
  - id: settings
    resource: https://fastapi.tiangolo.com/advanced/settings/
    title: "FastAPI: Settings and Environment Variables"
  - id: bigger
    resource: https://fastapi.tiangolo.com/tutorial/bigger-applications/
    title: "FastAPI: Bigger Applications - Multiple Files"
  - id: testdep
    resource: https://fastapi.tiangolo.com/advanced/testing-dependencies/
    title: "FastAPI: Testing Dependencies with Overrides"
  - id: testlife
    resource: https://fastapi.tiangolo.com/advanced/testing-lifespan/
    title: "FastAPI: Testing Lifespan Dependencies"
  - id: testclient
    resource: https://www.starlette.dev/testclient/
    title: "Starlette: Test Client"
  - id: workers
    resource: https://fastapi.tiangolo.com/deployment/server-workers/
    title: "FastAPI: Server Workers"
  - id: docker
    resource: https://fastapi.tiangolo.com/deployment/docker/
    title: "FastAPI: FastAPI in Containers - Docker"
  - id: proxy
    resource: https://fastapi.tiangolo.com/advanced/behind-a-proxy/
    title: "FastAPI: Behind a Proxy"
  - id: uvsettings
    resource: https://uvicorn.dev/settings/
    title: "Uvicorn: Settings"
  - id: uvdeploy
    resource: https://uvicorn.dev/deployment/
    title: "Uvicorn: Deployment"
  - id: guasgi
    resource: https://gunicorn.org/asgi/
    title: "Gunicorn: ASGI Worker"
  - id: gunews
    resource: https://gunicorn.org/news/
    title: "Gunicorn: Changelog"
  - id: otel
    resource: https://fastapi.tiangolo.com/advanced/opentelemetry/
    title: "FastAPI: OpenTelemetry"
  - id: strict
    resource: https://fastapi.tiangolo.com/advanced/strict-content-type/
    title: "FastAPI: Strict Content-Type Checking"
  - id: versions
    resource: https://fastapi.tiangolo.com/deployment/versions/
    title: "FastAPI: About FastAPI versions"
  - id: release
    resource: https://fastapi.tiangolo.com/release-notes/
    title: "FastAPI: Release Notes"
---

# 한 줄 정의

Python Type Hint로 입력과 출력을 선언하면 Validation, OpenAPI 문서, 의존성 주입(Dependency Injection)을 함께 해 주는 ASGI 웹 프레임워크다.

# 핵심 용어

- **ASGI(Asynchronous Server Gateway Interface)**: Uvicorn 같은 서버와 비동기 Python 앱 사이의 약속.
- **Path Operation**: 주소와 HTTP Method에 연결된 함수. 흔히 Endpoint라고 부른다.
- **Event Loop**: 스레드 하나로 여러 비동기 작업을 번갈아 진행시키는 관리자. `await`에서만 바꿔 탄다.
- **Thread Pool**: `def` Endpoint와 `def` Dependency가 실행되는 스레드 묶음.
- **Dependency**: `Depends()`로 선언하면 FastAPI가 먼저 불러 결과를 넣어 주는 함수나 클래스.
- **Lifespan**: 앱이 켜질 때부터 꺼질 때까지. 커넥션 풀처럼 한 번만 만들 자원을 여기에 둔다.
- **SSE(Server-Sent Events)**: HTTP 연결 하나로 서버가 이벤트를 계속 보내는 표준.

# 외워둘 숫자

- Thread Pool 기본 한도: 40[^threadpool]
- Validation 실패의 상태 코드: 422[^errors]
- `fastapi dev`는 `127.0.0.1`, `fastapi run`은 `0.0.0.0`에서 받는다[^cli]
- 기본 포트 8000, Keep-Alive 5초(Uvicorn)[^uvsettings]
- Request Body 크기 제한: 기본은 없음. 넘으면 413[^limits]
- SSE의 keep-alive ping: 15초마다[^sse]
- 확인한 버전: FastAPI 0.168.4, Starlette 1.11.2, Uvicorn 0.58.0, Python 3.11 이상 (2026년 12월)[^release]

# 전체 정리

## 시작하기: fastapi dev와 fastapi run

`fastapi[standard]`에는 Uvicorn, CLI, 폼 처리 도구가 함께 들어 있다.

```bash
uv add "fastapi[standard]"
uv run fastapi dev main.py
```

```python
from fastapi import FastAPI

app = FastAPI()

@app.get("/health")
async def health():
    return "ok"
```

`http://127.0.0.1:8000/docs`를 열면 Swagger UI에서 바로 불러 볼 수 있다.

| | `fastapi dev` | `fastapi run` |
|---|---|---|
| 쓰는 곳 | 개발 | 운영 |
| 코드가 바뀌면 | 다시 켠다(auto-reload) | 그대로 |
| 받는 주소 | `127.0.0.1` | `0.0.0.0` |

`0.0.0.0`은 모든 네트워크에서 받는다는 뜻이다. 컨테이너에서는 이것이 필요하지만, 노트북에서 그대로 켜면 같은 네트워크의 다른 사람도 들어올 수 있다.[^cli]

버전은 아직 `0.x`다. 가운데 숫자(MINOR)가 오를 때 깨지는 변경이 들어올 수 있으므로 `fastapi>=0.168.0,<0.169.0`처럼 고정하고, 올릴 때는 테스트를 돌린다. Starlette 버전은 직접 고정하지 않는다.[^versions]

## Path, Query, Body Parameter

FastAPI는 Parameter가 **어디에 어떤 타입으로 적혔는지**를 보고 값을 찾을 자리를 정한다.[^body]

| 선언 | 값을 찾는 곳 |
|---|---|
| 주소에 `{order_id}`가 있다 | Path Parameter |
| `int`, `str`, `bool` 같은 단순 타입 | Query Parameter |
| Pydantic Model | Request Body(JSON) |
| `Annotated[str, Header()]` | Header |
| `Annotated[str, Cookie()]` | Cookie |
| `Annotated[str, Form()]`, `UploadFile` | Form |

```python
@app.get("/orders/{order_id}")
def read_order(
    order_id: Annotated[int, Path(ge=1)],
    detail: bool = False,
    size: Annotated[int, Query(le=100)] = 20,
):
    return {"id": order_id, "detail": detail, "size": size}
```

```text
GET /orders/7?detail=yes&size=50   → 200 {"id": 7, "detail": true, "size": 50}
GET /orders/7?size=500             → 422 Input should be less than or equal to 100
```

Python 기본값이 있으면 선택, 없으면 필수다. 제약은 `Annotated` 안에 적는다. 선언은 [Pydantic](pydantic.md)의 규칙을 그대로 따른다.

- **Routing은 적은 순서대로** 맞춰 본다. `/orders/{order_id}`를 먼저 적으면 `/orders/latest`가 거기에 걸려 422가 난다. 고정된 주소를 위에 둔다.[^path]
- JSON을 보내면서 `Content-Type: text/plain`을 붙이면 JSON으로 읽지 않아 422가 난다.[^strict]
- `limit`을 받는 목록 API에는 반드시 위쪽 한도를 둔다. 없으면 한 번에 전부 가져가는 요청이 온다.

## Response Model과 Status Code

Return Type을 적으면 FastAPI가 응답을 검사하고, 문서에 적고, **선언에 없는 필드를 지운다**.[^respmodel]

```python
class OrderOut(BaseModel):
    id: int
    qty: int

@app.post("/orders", status_code=status.HTTP_201_CREATED)
def create_order(order: OrderIn) -> OrderOut:
    return {"id": 1, "qty": order.qty, "cost_price": 3000}
```

```text
201 {"id": 1, "qty": 2}
```

`cost_price`가 빠졌다. 이 필터링이 보안의 한 겹이다. DB 객체를 그대로 돌려주면서 Return Type을 적지 않으면 비밀번호 해시까지 나갈 수 있다.

- 입력 모델과 출력 모델을 나눈다. 회원 가입 입력에는 비밀번호가 있고 출력에는 없어야 한다.
- 실제로 돌려주는 타입과 문서의 타입이 다르면 `response_model=OrderOut`을 쓴다. Return Type과 둘 다 있으면 `response_model`이 이긴다.[^respmodel]
- 응답이 선언과 맞지 않으면 Client 잘못이 아니라 **서버 버그**이므로 500이다.
- 파일은 `FileResponse`, 다른 주소로 보내기는 `RedirectResponse`를 돌려준다. `Response`를 직접 돌려주면 위의 검사와 필터링을 건너뛴다.

## Exception Handler와 오류 응답

예상한 실패는 `HTTPException`으로 던진다. 업무 코드 깊은 곳에서는 HTTP를 모르는 Exception을 던지고, **Exception Handler**가 한 곳에서 응답으로 바꾸는 구조가 깔끔하다.[^errors]

```python
class OutOfStock(Exception):
    def __init__(self, product_id: int):
        self.product_id = product_id

@app.exception_handler(OutOfStock)
async def out_of_stock(request: Request, exc: OutOfStock):
    return JSONResponse(
        status_code=409,
        content={"code": "OUT_OF_STOCK", "product_id": exc.product_id},
    )
```

```text
POST /api/orders/7 → 409 {"code": "OUT_OF_STOCK", "product_id": 7}
```

| Exception | 언제 | 기본 응답 |
|---|---|---|
| `RequestValidationError` | 요청이 선언과 다르다 | 422 |
| `HTTPException` | 코드가 직접 던졌다 | 정한 상태 코드 |
| `ResponseValidationError` | 응답이 선언과 다르다 | 500 |
| 그 밖의 Exception | 버그 | 500 `Internal Server Error` |

- 422 본문에는 틀린 입력값(`input`)이 들어 있다. 비밀번호 같은 값이 로그에 남지 않는지 본다.
- `except Exception`으로 모두 잡아 200과 함께 돌려주지 않는다. 모니터링이 실패를 세지 못한다.

## Depends와 DI Container

`Depends`는 세션, 로그인한 회원, 페이지 정보처럼 **여러 Endpoint가 함께 쓰는 준비**를 맡는다. `yield`의 순서는 앞의 단계에서 다뤘다.

```python
SessionDep = Annotated[Session, Depends(get_session)]

def current_user(session: SessionDep, token: TokenDep) -> User: ...

@app.get("/me")
def me(session: SessionDep, user: Annotated[User, Depends(current_user)]): ...
```

- 한 요청 안에서 같은 Dependency는 **한 번만** 실행되고 결과를 나눠 쓴다. 위에서 `me`와 `current_user`는 같은 세션을 받는다.
- 결과가 필요 없는 검사는 `dependencies=[Depends(require_admin)]`로 Endpoint, Router, 앱 전체에 건다.
- `Depends(get_session, max_concurrency=5)`는 동시에 쓰는 수를 묶는다. 0.163.0에 들어왔다.[^advdep]

| Scope | 정리하는 때 |
|---|---|
| `"request"` (기본) | 응답을 보낸 뒤 |
| `"function"` | Endpoint가 끝난 뒤, 응답을 보내기 전 |
| `"lifespan"` | 앱이 꺼질 때 |

웹 밖(배치, CLI)에서도 같은 객체 조립을 쓰고 싶으면 **DI Container**를 둔다. `dependency-injector`가 많이 쓰인다.[^di]

```python
class Container(containers.DeclarativeContainer):
    repo = providers.Singleton(OrderRepo)
    service = providers.Factory(OrderService, repo=repo)

@app.get("/summary")
@inject
def summary(service: Annotated[OrderService, Depends(Provide[Container.service])]):
    return service.summary()

container = Container()
container.wire(modules=[__name__])
```

`Singleton`은 하나를 계속 쓰고 `Factory`는 부를 때마다 만든다. `@inject`는 함수 바로 위에 둔다.[^wiring] `wire()`를 빠뜨리면 주입되지 않는다. 앱이 작으면 `Depends`만으로 충분하다.

## Middleware와 CORS

**미들웨어(Middleware)**는 모든 요청의 앞뒤에서 도는 코드다. 요청 ID, 처리 시간, 공통 Header에 쓴다. **나중에 추가한 것이 바깥쪽**이다.[^middleware]

```python
request_id: ContextVar[str] = ContextVar("request_id", default="-")

@app.middleware("http")
async def add_request_id(request: Request, call_next):
    request_id.set(request.headers.get("x-request-id", uuid.uuid4().hex))
    response = await call_next(request)
    response.headers["x-request-id"] = request_id.get()
    return response
```

`@app.middleware("http")`는 편하지만 Endpoint에서 바꾼 `ContextVar`가 Middleware로 돌아오지 않는다. 그럴 때는 순수 ASGI Middleware로 쓴다.[^basemw]

**CORS(Cross-Origin Resource Sharing)**는 다른 Origin의 화면이 응답을 읽어도 되는지 서버가 브라우저에 알려 주는 규칙이다.[^cors]

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://shop.example.com"],
    allow_credentials=True,
    allow_methods=["GET", "POST"], allow_headers=["Authorization"],
)
```

- `allow_credentials=True`로 Cookie를 허용하면 Origin, Method, Header에 `["*"]`를 쓰지 않고 하나씩 적는다.[^cors]
- CORS는 **브라우저만** 지킨다. `curl`이나 다른 서버는 막지 못한다. 인증을 대신하지 않는다.
- 처리하지 못한 Exception의 500 응답에는 CORS Header가 붙지 않는다. 브라우저 Console에 CORS 오류가 보이는데 진짜 원인은 서버의 500인 경우가 많다.

## 인증: OAuth2PasswordBearer와 JWT

`fastapi.security`는 Header에서 토큰을 꺼내고 Swagger UI에 로그인 버튼을 붙여 준다. **토큰이 맞는지 확인하는 일은 내가 쓴다.**[^jwt]

```python
oauth2 = OAuth2PasswordBearer(tokenUrl="token")

def current_user(token: Annotated[str, Depends(oauth2)]) -> str:
    try:
        return jwt.decode(token, SECRET, algorithms=["HS256"])["sub"]
    except jwt.InvalidTokenError:
        raise HTTPException(401, "토큰이 올바르지 않다", {"WWW-Authenticate": "Bearer"})

@app.get("/me")
def me(user: Annotated[str, Depends(current_user)]):
    return {"user": user}
```

```text
토큰 없음          → 401 {"detail": "Not authenticated"}
서명이 다른 토큰    → 401
만료된 토큰        → 401
```

- `algorithms`를 반드시 적는다. 토큰이 스스로 적어 온 알고리즘을 믿지 않는다.
- JWT의 내용은 암호화가 아니라 서명만 되어 있다. 누구나 읽을 수 있으니 개인정보를 넣지 않는다.
- 비밀번호는 `pwdlib`의 Argon2로 해시한다. 공식 문서의 예시도 이것이다.[^jwt] 해시 계산은 CPU를 쓰므로 `def` Endpoint에 둔다.
- 401은 "누구인지 모름", 403은 "알지만 권한 없음"이다. 0.122.0 전에는 토큰이 없을 때 403을 돌려주는 도구가 있었다.[^auth401]

역할별 권한은 [RBAC](../concepts/rbac.md), 회사 계정 로그인은 [SSO와 SAML](../concepts/saml-sso.md)에서 다룬다.

## Lifespan과 공유 자원

커넥션 풀, HTTP Client, ML 모델은 요청마다 만들면 느리고 새기 쉽다. 앱이 켜질 때 한 번 만들고 꺼질 때 닫는다. 0.166.0부터는 `Depends(scope="lifespan")`이 권장 방법이다.[^lifespan]

```python
async def http_client():
    async with AsyncClient(base_url="https://api.example.com") as client:
        yield client

ClientDep = Annotated[AsyncClient, Depends(http_client, scope="lifespan")]

@app.get("/rates")
async def rates(client: ClientDep):
    return (await client.get("/rates")).json()
```

| 방법 | 상태 |
|---|---|
| `Depends(..., scope="lifespan")` | 권장. Endpoint가 바로 받아 쓴다 |
| `FastAPI(lifespan=...)` | 지원. 이미 있는 코드와 라이브러리가 쓴다 |
| `@app.on_event("startup")` | deprecated. `lifespan=`을 함께 주면 실행되지 않는다 |

- worker마다 따로 실행된다. worker가 4개면 모델도 4번 메모리에 올라간다.
- DB는 Engine을 Lifespan에 두고 **세션은 요청마다** 만든다. 이유는 [SQLAlchemy](sqlalchemy.md)에서 다룬다.
- Lifespan에서 Exception이 나면 앱이 켜지지 않는다. 필수 자원이면 옳은 동작이다.
- 정리 코드는 정상 종료일 때만 돈다. Dockerfile의 `CMD`를 exec form(`["fastapi", "run", ...]`)으로 써야 종료 신호가 앱에 닿는다.[^docker]

## BackgroundTasks와 작업 큐

`BackgroundTasks`는 응답을 먼저 보내고 남은 일을 **같은 프로세스에서** 이어 한다.[^bg]

```python
def send_mail(to: str):
    time.sleep(2)

@app.post("/signup")
def signup(background: BackgroundTasks):
    background.add_task(send_mail, "a@example.com")
    return "가입됨"          # 0.02초 안에 응답이 나간다
```

이 서버를 응답 직후 `kill -9`로 끄면 메일은 나가지 않았다. `SIGTERM`으로 끄면 끝날 때까지 기다렸다가 꺼졌다.

| | BackgroundTasks | 작업 큐 (Celery 등) |
|---|---|---|
| 저장되는 곳 | 프로세스 메모리 | Redis, RabbitMQ |
| 프로세스가 죽으면 | 사라진다 | 다른 worker가 이어받게 할 수 있다 |
| 재시도 | 직접 만든다 | 기능이 있다 |
| 맞는 일 | 알림, 로그 | 결제 후처리, 큰 문서 변환 |

- `def` 작업은 Thread Pool 자리를 쓰고, `async def` 작업 안의 Blocking 호출은 Event Loop를 막는다.
- 실패해도 Client는 모른다. 작업 안에서 Exception을 잡아 기록한다.
- 요청의 DB 세션을 넘기지 말고 작업 안에서 새로 연다. ID만 넘기는 편이 안전하다.

많은 데이터를 나눠 처리하는 일은 [배치 처리](../concepts/batch-processing.md)를 본다.

## UploadFile과 WebSocket

**UploadFile**은 1MB까지 메모리에 두고 넘으면 임시 파일로 옮긴다. `bytes`로 받으면 전부 메모리에 올라오므로 작은 파일에만 쓴다.[^files]

```python
app = FastAPI(max_body_size=1 * 1024 * 1024)

@app.post("/photo", max_body_size=10 * 1024 * 1024)
async def photo(file: UploadFile):
    head = await file.read(8)
    if head != b"\x89PNG\r\n\x1a\n":
        raise HTTPException(415, "PNG만 받는다")
    return {"name": file.filename, "size": file.size}
```

- `max_body_size`는 0.164.0에 들어왔고 **기본은 제한 없음**이다. 넘으면 413이다. nginx의 `client_max_body_size`도 함께 맞춘다.[^limits]
- `filename`과 `content_type`은 Client가 적어 보낸 값이라 믿지 않는다. 앞부분 바이트로 형식을 확인하고, 저장할 이름은 서버가 새로 짓는다.

**WebSocket**은 양쪽이 아무 때나 말하는 연결이다. 채팅처럼 Client도 자주 보낼 때 쓴다. 서버만 보내면 SSE가 단순하다.[^ws]

```python
@app.websocket("/ws/{room}")
async def chat(socket: WebSocket, room: str):
    await socket.accept()
    try:
        while True:
            text = await socket.receive_text()
            await socket.send_text(f"{room}: {text}")
    except WebSocketDisconnect:
        pass
```

- 연결 목록을 메모리에 두면 다른 worker의 사용자에게 닿지 않는다. Redis Pub/Sub으로 worker 사이를 잇는다.
- HTTP/1.1에서 SSE는 브라우저가 도메인당 연결 6개까지만 연다. 탭을 여러 개 여는 화면이면 HTTP/2를 쓴다.[^mdn]

## Settings와 APIRouter로 앱 나누기

설정은 환경 변수에서 읽고 켜질 때 검사한다. 빠진 값이 있으면 요청이 온 뒤가 아니라 **켜질 때** 실패한다.[^settings]

```python
class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_prefix="SHOP_", env_file=".env")
    database_url: str
    page_size: int = 20

@lru_cache
def get_settings() -> Settings:
    return Settings()
```

파일이 커지면 **APIRouter**로 나눈다. 앱에 붙일 때 주소 앞부분, 태그, Dependency를 한 번에 건다.[^bigger]

```python
# routers/orders.py
router = APIRouter(prefix="/orders", tags=["orders"])

@router.get("/{order_id}")
def read_order(order_id: int): ...

# main.py
app.include_router(orders.router, prefix="/api/v1", dependencies=[Depends(current_user)])
```

| 폴더 | 두는 것 |
|---|---|
| `routers/` | HTTP만 안다. 입력을 받아 Service를 부른다 |
| `services/` | 업무 규칙. FastAPI를 import하지 않는다 |
| `repositories/` | DB 접근 |
| `schemas/` | 요청·응답 Pydantic Model |

기능이 많으면 `orders/router.py`, `orders/service.py`처럼 기능별로 묶는 편이 찾기 쉽다. 두 방식을 섞지 않는 것이 더 중요하다.

## 테스트: TestClient와 dependency_overrides

**TestClient**는 서버를 띄우지 않고 앱을 직접 부른다. `app.dependency_overrides`로 Dependency를 가짜로 바꾼다.[^testdep]

```python
def test_order_when_in_stock():
    app.dependency_overrides[get_stock] = lambda: 5
    try:
        response = TestClient(app).post("/api/orders/7")
        assert response.status_code == 200
    finally:
        app.dependency_overrides.clear()
```

- **Lifespan은 `with TestClient(app) as client:`로 열어야 실행된다.** 그냥 만들면 Lifespan Dependency를 쓰는 Endpoint에서 `DependencyScopeError`가 난다.[^testlife]
- 기본 설정에서는 Endpoint의 Exception이 테스트까지 그대로 올라온다. 500 응답을 확인하려면 `raise_server_exceptions=False`를 준다.[^testclient]
- 덮어쓴 것은 반드시 지운다. 남으면 다음 테스트가 가짜를 쓴다.
- TestClient는 `httpx2`를 쓴다. 예전 `httpx`는 deprecated다.[^testclient]
- 테스트 안에서도 `await`가 필요하면 `httpx2.AsyncClient`와 `ASGITransport(app=app)`를 쓴다.

Service는 FastAPI 없이 평범한 함수로 테스트하고, Endpoint 테스트는 주소, 권한, 상태 코드, 422에 집중한다. OpenAPI 문서를 파일로 저장해 비교하면 의도하지 않은 API 변경을 잡을 수 있다.

## 배포: Uvicorn, Gunicorn, Proxy Header

프로세스를 누가 여러 개로 늘리고 되살릴지를 먼저 정한다.

| 환경 | 구성 |
|---|---|
| Kubernetes | 컨테이너마다 프로세스 1개. 수는 Kubernetes가 늘린다[^docker] |
| 서버 한 대, Docker Compose | `fastapi run --workers 4` |
| Gunicorn 설정을 이미 쓴다 | `gunicorn main:app -k asgi -w 4` |

Uvicorn의 `--workers`도 죽은 프로세스를 다시 띄운다.[^uvdeploy] Gunicorn은 자체 `asgi` worker가 25.1.0에서 정식 기능이 되어 Uvicorn 없이도 돈다.[^guasgi][^gunews] `uvicorn.workers`는 deprecated라, 계속 쓰려면 `uvicorn-worker` 패키지로 바꾼다.[^uvdeploy]

worker 수는 코어 수 근처에서 시작해 재면서 정한다. 메모리가 조금씩 늘면 `--limit-max-requests`(Uvicorn)나 `--max-requests`(Gunicorn)로 주기적으로 새로 띄운다. 모두 한꺼번에 꺼지지 않게 jitter 옵션도 준다.[^uvsettings]

**Proxy Header**: nginx 뒤에서는 접속한 IP가 nginx로 보인다. 진짜 주소는 `X-Forwarded-For`, `X-Forwarded-Proto`에 있다. Uvicorn은 이 Header를 `127.0.0.1`과 `::1`에서 온 것만 믿는다.[^uvsettings] 컨테이너에서는 Proxy의 IP가 다르므로 알려 준다.

```text
믿지 않을 때:  /items → location: http://shop.example.com/items/
믿을 때:       /items → location: https://shop.example.com/items/
```

`--forwarded-allow-ips`에 Proxy의 IP나 대역을 적는다. `"*"`는 Proxy만 앱에 닿을 수 있을 때만 쓴다. 아니면 누구나 IP를 속일 수 있다.[^proxy] Proxy가 `/api/v1`을 떼고 넘기면 `--root-path /api/v1`을 준다.

## 관측(Observability)과 장애 좁히기

0.142.0부터 **OpenTelemetry**가 내장되었다. 요청마다 Trace, Metric, Log를 만들고, 내보내기는 환경 변수로 켠다.[^otel]

```bash
export FASTAPI_OTEL_AUTO_CONFIGURE=true
export OTEL_SERVICE_NAME=shop-api
export OTEL_EXPORTER_OTLP_ENDPOINT=https://collector.example.com
```

Dependency, Endpoint, 응답 직렬화, Background Task가 각각 Span으로 나뉘어 어디서 시간을 썼는지 보인다. Health Check는 `telemetry={"exclude": ...}`로 뺀다. Exception 로그에는 메시지와 Stack Trace가 들어가므로 개인정보를 거른다.[^otel] 자세한 것은 [OpenTelemetry](opentelemetry.md)에 있다.

| 증상 | 먼저 볼 것 |
|---|---|
| 모든 응답이 함께 느려진다, CPU는 낮다 | `async def` 안의 Blocking 호출 |
| 동시 40개쯤부터 계단처럼 느려진다 | Thread Pool 한도, DB 커넥션 풀 |
| CPU가 100%다 | 큰 JSON 직렬화, 계산. worker나 작업 큐 |
| `/docs`는 되는데 Proxy 뒤에서만 안 된다 | `--root-path` |
| Redirect가 `http://`로 간다 | `--forwarded-allow-ips` |
| Streaming이 한꺼번에 나온다 | Proxy Buffering |
| 화면에 CORS 오류, 서버 로그에 500 | 서버 Exception부터 |

Event Loop를 막는 곳은 `PYTHONASYNCIODEBUG=1`로 찾는다. 오래 붙잡은 작업이 로그에 남는다. 원리는 [Python](python.md)에서 다룬다.

## 더 깊이

- **OAuth2 Scope**: 토큰마다 할 수 있는 일을 나눈다. [공식 문서](https://fastapi.tiangolo.com/advanced/security/oauth2-scopes/)
- **Stream JSON Lines**: `yield`로 한 줄에 JSON 하나씩 보낸다. [공식 문서](https://fastapi.tiangolo.com/tutorial/stream-json-lines/)
- **Custom Response와 Stream Data**: HTML, 파일, 바이너리 응답. [공식 문서](https://fastapi.tiangolo.com/advanced/custom-response/)
- **Client 생성(SDK)**: OpenAPI로 TypeScript Client를 만든다. [공식 문서](https://fastapi.tiangolo.com/advanced/generate-clients/)
- **Sub Application**: 다른 앱을 주소 아래에 붙인다. Lifespan이 따로다. [공식 문서](https://fastapi.tiangolo.com/advanced/sub-applications/)
- **OpenAPI Callback과 Webhook**: 내가 상대를 부르는 API를 문서에 적는다. [공식 문서](https://fastapi.tiangolo.com/advanced/openapi-webhooks/)
- **Frontend 제공**: `app.frontend()`로 빌드된 화면을 함께 내보낸다. [공식 문서](https://fastapi.tiangolo.com/tutorial/frontend/)
- **Template과 GraphQL**: 서버에서 HTML을 그리거나 GraphQL 라이브러리를 붙인다. [Template](https://fastapi.tiangolo.com/advanced/templates/), [GraphQL](https://fastapi.tiangolo.com/how-to/graphql/)

# 면접 질문

## FastAPI에서 async def와 def는 어떻게 다른가요?

`async def`는 Event Loop 위에서 바로 실행되고, `def`는 Thread Pool로 넘어간다.[^async] 그래서 `def` 안의 Blocking 호출은 스레드 하나만 붙잡지만, `async def` 안의 Blocking 호출은 그 worker 전체를 멈춘다.

`await`를 지원하는 라이브러리면 `async def`, 아니면 `def`를 쓴다. `def`에는 기본 40개라는 한도가 있어서, 오래 기다리는 외부 호출이 많으면 비동기 라이브러리로 바꾼다.[^threadpool]

## 비동기로 만들었는데 트래픽이 조금만 늘어도 전체가 느려집니다. 어떻게 찾나요?

CPU부터 본다. CPU가 낮은데 `/health`까지 느리면 Event Loop가 막힌 것이다. `async def` 안에서 `requests`, 동기 DB 드라이버, `time.sleep`, 큰 파일 읽기를 찾는다.

asyncio 디버그 모드로 오래 붙잡는 곳을 확인한다. 고치는 순서는 비동기 라이브러리로 교체, `def`로 변경, `run_in_threadpool`로 그 줄만 넘기기다. Event Loop가 멀쩡하면 Thread Pool 40개와 DB 커넥션 풀이 찼는지 본다.

## Depends의 yield는 언제 정리되나요?

기본은 **응답을 보낸 뒤**다. Background Task가 있으면 그것까지 끝난 다음이다. Endpoint에서 Exception이 나면 `yield` 자리로 올라오므로 `except`에서 rollback하고 다시 던진다.[^yield]

응답 뒤에 정리된다는 것은 commit을 `yield` 뒤에 두면 안 된다는 뜻이기도 하다. commit이 실패해도 Client는 이미 200을 받았다. commit은 Endpoint나 Service 안에서 하거나 `scope="function"`을 쓴다.

## Streaming 응답이 로컬에서는 되는데 운영에서는 한꺼번에 나옵니다

앞의 Reverse Proxy가 응답을 버퍼에 모으고 있을 가능성이 크다. nginx의 `proxy_buffering`은 기본이 켜짐이다.[^nginx] 응답에 `X-Accel-Buffering: no`를 붙이거나 그 경로만 끈다. FastAPI의 `EventSourceResponse`는 이 Header를 자동으로 붙인다.[^sse]

그래도 안 되면 앱에 직접 `curl -N`을 보내 비교한다. 앱에서도 뭉쳐 나오면 생성하는 코드가 문제고, 앱은 괜찮으면 Proxy, CDN, 압축 순서로 본다.

## worker 수는 어떻게 정하나요?

I/O bound 앱은 worker 하나로도 많은 요청을 받으므로 코어 수 근처에서 시작한다. Kubernetes라면 컨테이너마다 프로세스 하나만 두고 Pod 수를 늘린다.[^docker]

늘릴 때 함께 늘어나는 것을 센다. 메모리, DB 커넥션(worker × 풀 크기), 모델 로딩이다. 메모리에 둔 캐시와 WebSocket 목록은 worker끼리 나눠 보지 못하므로 Redis로 옮긴다.

# 최신 동향

- **Lifespan Dependency**: 2026년 12월의 0.166.0부터 커넥션 풀과 HTTP Client를 `Depends(scope="lifespan")`으로 만든다. 0.163.0(11월)의 `max_concurrency`는 동시에 쓰는 수를 묶는다.[^release]
- **SSE 내장**: 2026년 3월의 0.135.0에 `EventSourceResponse`가 들어왔다.[^sse] `sse-starlette` 같은 별도 패키지 없이 ping과 Buffering Header까지 처리한다.
- **OpenTelemetry 내장**: 2026년 9월의 0.142.0. 10월의 0.143.0부터 내보내기는 직접 켜야 한다.[^release]
- **기본값이 엄격해졌다**: 0.132.0(2월)은 `Content-Type`이 JSON이 아니면 본문을 JSON으로 읽지 않는다.[^strict] 0.151.0(10월)은 JSON의 `null`과 "보내지 않음"을 구별한다. 0.164.0(11월)에는 Body 크기 제한이 생겼다.[^release] 오래된 버전에서 올릴 때 422가 늘 수 있다. (추론)

# 이어지는 레슨

## 먼저

- [Python](python.md): Event Loop, GIL, Type Hint의 기초
- [요청 한 번의 여정](../concepts/request-journey.md): nginx와 앱 서버가 어디에 있는지

## 다음

- [Pydantic](pydantic.md): Validation 규칙과 형 변환, 부분 수정
- [SQLAlchemy](sqlalchemy.md): 요청마다 세션을 만들고 커넥션을 돌려주는 방법
- [nginx](nginx.md): Proxy Buffering, timeout, Header 전달
- [LLM 응답 속도 줄이기](../concepts/llm-latency.md): Streaming으로 첫 글자를 앞당기는 이유
- [OpenAPI와 Swagger](openapi-swagger.md): API 문서로 client 코드를 만드는 방법

[^features]: FastAPI: Features
[^first]: FastAPI: First Steps
[^cli]: FastAPI: FastAPI CLI
[^path]: FastAPI: Path Parameters
[^body]: FastAPI: Request Body
[^respmodel]: FastAPI: Response Model - Return Type
[^errors]: FastAPI: Handling Errors
[^async]: FastAPI: Concurrency and async / await
[^threadpool]: Starlette: Thread Pool
[^yield]: FastAPI: Dependencies with yield
[^advdep]: FastAPI: Advanced Dependencies
[^di]: Dependency Injector: FastAPI example
[^wiring]: Dependency Injector: Wiring
[^middleware]: FastAPI: Middleware
[^basemw]: Starlette: Middleware
[^cors]: FastAPI: CORS
[^jwt]: FastAPI: OAuth2 with Password, Bearer with JWT tokens
[^auth401]: FastAPI: Use Old 403 Authentication Error Status Codes
[^lifespan]: FastAPI: Lifespan Dependencies
[^bg]: FastAPI: Background Tasks
[^sse]: FastAPI: Server-Sent Events (SSE)
[^mdn]: MDN: Using server-sent events
[^nginx]: nginx: ngx_http_proxy_module
[^files]: FastAPI: Request Files
[^limits]: FastAPI: Request Body Limits
[^ws]: FastAPI: WebSockets
[^settings]: FastAPI: Settings and Environment Variables
[^bigger]: FastAPI: Bigger Applications - Multiple Files
[^testdep]: FastAPI: Testing Dependencies with Overrides
[^testlife]: FastAPI: Testing Lifespan Dependencies
[^testclient]: Starlette: Test Client
[^workers]: FastAPI: Server Workers
[^docker]: FastAPI: FastAPI in Containers - Docker
[^proxy]: FastAPI: Behind a Proxy
[^uvsettings]: Uvicorn: Settings
[^uvdeploy]: Uvicorn: Deployment
[^guasgi]: Gunicorn: ASGI Worker
[^gunews]: Gunicorn: Changelog
[^otel]: FastAPI: OpenTelemetry
[^strict]: FastAPI: Strict Content-Type Checking
[^versions]: FastAPI: About FastAPI versions
[^release]: FastAPI: Release Notes
