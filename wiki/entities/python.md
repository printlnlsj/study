---
type: Entity
title: Python
description: GIL과 이벤트 루프의 동작 원리, 이벤트 루프를 막는 blocking call, I/O bound와 CPU bound에 맞는 concurrency 모델을 고르는 기준.
tags: [python, asyncio, backend, concurrency]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: python.lesson.json
sources:
  - id: glossary
    resource: https://docs.python.org/3/glossary.html
    title: "Python: Glossary"
  - id: asyncio-dev
    resource: https://docs.python.org/3/library/asyncio-dev.html
    title: "Python: Developing with asyncio"
  - id: asyncio-task
    resource: https://docs.python.org/3/library/asyncio-task.html
    title: "Python: Coroutines and Tasks"
  - id: fastapi
    resource: https://fastapi.tiangolo.com/async/
    title: "FastAPI: Concurrency and async / await"
  - id: starlette
    resource: https://www.starlette.dev/threadpool/
    title: "Starlette: Thread Pool"
  - id: futures
    resource: https://docs.python.org/3/library/concurrent.futures.html
    title: "Python: concurrent.futures"
  - id: contextvars
    resource: https://docs.python.org/3/library/contextvars.html
    title: "Python: contextvars"
  - id: typing
    resource: https://docs.python.org/3/library/typing.html
    title: "Python: typing"
  - id: pydantic
    resource: https://docs.pydantic.dev/latest/concepts/models/
    title: "Pydantic: Models"
  - id: gunicorn
    resource: https://gunicorn.org/reference/settings/
    title: "Gunicorn: Settings"
  - id: gunicorn-design
    resource: https://gunicorn.org/design/
    title: "Gunicorn: Design"
  - id: freethread
    resource: https://docs.python.org/3/howto/free-threading-python.html
    title: "Python: Free-threading HOWTO"
  - id: defaults
    resource: https://docs.python.org/3/tutorial/controlflow.html
    title: "Python Tutorial: More Control Flow Tools"
  - id: whatsnew314
    resource: https://docs.python.org/3/whatsnew/3.14.html
    title: "Python: What's New In 3.14"
  - id: whatsnew315
    resource: https://docs.python.org/3/whatsnew/3.15.html
    title: "Python: What's New In 3.15"
  - id: pep810
    resource: https://peps.python.org/pep-0810/
    title: "PEP 810: Explicit lazy imports"
  - id: versions
    resource: https://devguide.python.org/versions/
    title: "Python Developer's Guide: Versions"
  - id: venv
    resource: https://docs.python.org/3/library/venv.html
    title: "Python: venv"
  - id: uv
    resource: https://docs.astral.sh/uv/guides/projects/
    title: "uv: Working on projects"
  - id: pyproject
    resource: https://packaging.python.org/en/latest/guides/writing-pyproject-toml/
    title: "Python Packaging User Guide: Writing your pyproject.toml"
  - id: collections
    resource: https://docs.python.org/3/library/collections.html
    title: "Python: collections"
  - id: contextlib
    resource: https://docs.python.org/3/library/contextlib.html
    title: "Python: contextlib"
  - id: dataclasses
    resource: https://docs.python.org/3/library/dataclasses.html
    title: "Python: dataclasses"
  - id: errors
    resource: https://docs.python.org/3/tutorial/errors.html
    title: "Python Tutorial: Errors and Exceptions"
  - id: itertools
    resource: https://docs.python.org/3/library/itertools.html
    title: "Python: itertools"
  - id: aioqueue
    resource: https://docs.python.org/3/library/asyncio-queue.html
    title: "Python: asyncio Queues"
  - id: mp
    resource: https://docs.python.org/3/library/multiprocessing.html
    title: "Python: multiprocessing"
  - id: import
    resource: https://docs.python.org/3/reference/import.html
    title: "Python: The import system"
  - id: datetime
    resource: https://docs.python.org/3/library/datetime.html
    title: "Python: datetime"
  - id: logging
    resource: https://docs.python.org/3/howto/logging.html
    title: "Python: Logging HOWTO"
  - id: fixtures
    resource: https://docs.pytest.org/en/stable/how-to/fixtures.html
    title: "pytest: How to use fixtures"
  - id: parametrize
    resource: https://docs.pytest.org/en/stable/how-to/parametrize.html
    title: "pytest: How to parametrize fixtures and test functions"
  - id: tracemalloc
    resource: https://docs.python.org/3/library/tracemalloc.html
    title: "Python: tracemalloc"
  - id: sampling
    resource: https://docs.python.org/3/library/profiling.sampling.html
    title: "Python: profiling.sampling"
  - id: pickle
    resource: https://docs.python.org/3/library/pickle.html
    title: "Python: pickle"
  - id: subprocess
    resource: https://docs.python.org/3/library/subprocess.html
    title: "Python: subprocess"
  - id: secmod
    resource: https://docs.python.org/3/library/security_warnings.html
    title: "Python: Security Considerations"
  - id: pep602
    resource: https://peps.python.org/pep-0602/
    title: "PEP 602: Annual Release Cycle for Python"
---

# 한 줄 정의

읽기 쉬운 문법으로 흐름을 짜고 무거운 계산은 C extension에 맡기는 언어로, 기본 빌드에서는 한 번에 한 스레드만 bytecode를 실행한다(GIL)는 점이 서버의 concurrency 모델을 정한다.

# 핵심 용어

- **GIL(Global Interpreter Lock)**: 이 lock을 잡은 스레드만 bytecode를 실행한다. I/O를 기다릴 때는 놓는다.
- **I/O bound / CPU bound**: 응답을 기다리는 시간이 대부분인 작업 / 계산이 대부분인 작업.
- **이벤트 루프(Event Loop)**: 스레드 하나에서 여러 코루틴을 번갈아 실행하는 스케줄러.
- **코루틴(Coroutine)**: `async def`로 만든, `await`에서 멈췄다 이어서 실행하는 함수.
- **Blocking call**: 끝날 때까지 스레드를 돌려주지 않는 호출. 이벤트 루프 안에서 부르면 서버가 멈춘다.
- **ContextVar**: asyncio task마다 값이 따로인 변수.
- **Type Hint**: IDE와 type checker가 읽는 타입 정보. runtime에는 검사하지 않는다.
- **pickle**: 객체를 byte로 바꾸는 파이썬의 serialization 형식. 프로세스끼리 값을 주고받을 때 쓴다.

# 외워둘 숫자

- Gunicorn worker 수의 출발점: 코어 수 × 2 + 1. 보통 4~12개면 충분하다[^gunicorn-design]
- FastAPI(Starlette)의 Thread Pool 기본 크기: 40개[^starlette]
- `ThreadPoolExecutor`의 `max_workers` 기본값: `min(32, CPU 수 + 4)`[^futures]
- asyncio debug mode가 기록하는 느린 코드: 0.1초 초과[^asyncio-dev]
- Gunicorn `max_requests` 기본값: 0, worker를 재시작하지 않음[^gunicorn]
- 지원 중인 버전: 3.11~3.15. bugfix는 3.14와 3.15만 (2026년 12월)[^versions]

# 전체 정리

## 시작하기: venv, uv, pyproject.toml

**가상 환경(Virtual Environment)**은 프로젝트마다 따로 두는 패키지 설치 폴더다. 프로젝트 A와 B가 같은 라이브러리의 다른 버전을 쓸 수 있게 한다. 표준 도구는 `python -m venv .venv`와 `pip`다.[^venv]

요즘은 **uv** 하나로 파이썬 설치, 가상 환경, 의존성, lockfile을 함께 관리하는 방식도 많이 쓴다.[^uv]

```bash
uv init shop && cd shop
uv add httpx            # pyproject.toml에 적고 설치한다
uv add --dev pytest     # 개발용 의존성
uv run pytest           # .venv 안에서 실행한다. activate가 필요 없다
uv sync --locked        # uv.lock이 pyproject.toml과 어긋나면 실패한다. CI에서 쓴다
```

`pyproject.toml`은 프로젝트의 이름, 파이썬 버전, 의존성을 적는 표준 파일이다.[^pyproject]

```toml
[project]
name = "shop"
version = "0.1.0"
requires-python = ">=3.15"
dependencies = ["httpx>=0.29.0"]

[dependency-groups]
dev = ["pytest>=9.2.0"]
```

- `pyproject.toml`에는 허용 범위를, `uv.lock`에는 실제로 설치한 정확한 버전을 적는다. 둘 다 커밋한다.
- `.venv`는 커밋하지 않는다. 다른 컴퓨터로 복사하지도 않는다. 다시 만들면 된다.
- 시스템 파이썬에 `pip install`을 하지 않는다. OS 도구가 쓰는 패키지와 충돌한다.

## 자료 구조와 Comprehension

| 용도 | 타입 | 기억할 것 |
|---|---|---|
| 순서 있는 목록 | `list` | 끝에 넣고 빼기는 빠르다. 앞에서 빼기와 `in` 검사는 O(n) |
| 바꾸지 않는 묶음 | `tuple` | immutable. 원소가 hashable이면 `dict`의 key로 쓸 수 있다 |
| key로 찾기 | `dict` | 평균 O(1). 넣은 순서를 유지한다 |
| 중복 제거, 포함 여부 | `set` | 평균 O(1). 순서는 보장하지 않는다 |
| 양쪽 끝에서 넣고 빼기 | `collections.deque` | queue로 쓴다. `maxlen`을 주면 오래된 것부터 버린다[^collections] |
| 집계 | `Counter`, `defaultdict` | `if key not in d`가 필요 없다[^collections] |

**Comprehension**은 반복문으로 list, dict, set을 만드는 식이다.

```python
orders = [("book", 2), ("pen", 5), ("book", 1)]
total = defaultdict(int)
for sku, qty in orders:
    total[sku] += qty

print(dict(total))
print(Counter(sku for sku, _ in orders).most_common(1))
print([sku.upper() for sku, qty in orders if qty >= 2])
print(sorted(total.items(), key=itemgetter(1), reverse=True))
```

```text
{'book': 3, 'pen': 5}
[('book', 2)]
['BOOK', 'PEN']
[('pen', 5), ('book', 3)]
```

- 큰 목록에서 `in`을 반복하면 `set`으로 바꾼다. 원소 10만 개의 끝 값을 찾을 때 `list`는 0.55ms, `set`은 0.0001ms 아래였다(실측 한 번).
- 대입은 복사가 아니라 reference다. `[[0] * 2] * 2`는 **같은 list를 두 번** 가리켜서 한쪽을 고치면 둘 다 바뀐다. `[[0] * 2 for _ in range(2)]`로 쓴다.

## 함수, Decorator, Context Manager

함수도 값이라 변수에 담고 인자로 넘길 수 있다. **Decorator**는 함수를 받아 기능을 덧붙인 함수를 돌려주는 함수다. 실행 시간 측정, retry, 권한 확인처럼 여러 함수에 똑같이 필요한 코드를 뺄 때 쓴다.

```python
def timed(fn):
    @functools.wraps(fn)          # 이름과 docstring을 원래 함수의 것으로 유지한다
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        try:
            return fn(*args, **kwargs)
        finally:
            print(f"{fn.__name__}: {time.perf_counter() - start:.1f}s")
    return wrapper
```

**Context Manager**는 `with` 블록을 들어갈 때와 나올 때의 동작을 묶은 객체다. 예외가 나도 정리 코드가 실행되므로 파일, 커넥션, 트랜잭션, lock에 쓴다.[^contextlib]

```python
@contextmanager
def transaction(name):
    print("BEGIN", name)
    try:
        yield
    except Exception:
        print("ROLLBACK", name)
        raise
    else:
        print("COMMIT", name)
```

블록 안에서 `ValueError`를 내면 `BEGIN order`, `ROLLBACK order`가 차례로 찍히고 예외는 밖으로 나간다.

조심할 것은 두 가지다. mutable default argument(`items=[]`)는 함수를 정의할 때 한 번만 만들어져 호출 사이에 공유된다.[^defaults] 클로저(Closure)는 값이 아니라 변수를 기억한다. 그래서 `[lambda: i for i in range(3)]`의 세 함수는 모두 2를 돌려준다.

## class, dataclass, Protocol

데이터를 담는 class는 **dataclass**로 만든다. 필드만 적으면 `__init__`, `__repr__`, `__eq__`를 만들어 준다.[^dataclasses]

```python
@dataclass(frozen=True, slots=True)
class Item:
    sku: str
    price: int
    tags: list[str] = field(default_factory=list)

class Notifier(Protocol):
    def send(self, text: str) -> None: ...

class Mail:                      # Notifier를 상속하지 않는다
    def send(self, text: str) -> None:
        print("mail:", text)

def notify(n: Notifier, item: Item) -> None:
    n.send(f"{item.sku} {item.price}")
```

```text
>>> a = Item("book", 9000)
>>> a == Item("book", 9000)
True
>>> notify(Mail(), replace(a, price=8000))
mail: book 8000
>>> a.price = 1
FrozenInstanceError: cannot assign to field 'price'
```

`frozen=True`는 immutable로 만든다. `tags: list = []`처럼 쓰면 `ValueError`로 막아 주므로 `default_factory`를 쓴다.

**Protocol**은 "이 메서드가 있으면 된다"만 적는 타입이다. 상속하지 않아도 모양이 맞으면 통과한다(structural subtyping).[^typing] 테스트용 가짜 객체를 넣기 쉽다.

| 필요한 것 | 고를 것 |
|---|---|
| 내부에서 주고받는 값 | `dataclass` |
| 외부 입력의 검증과 변환 | [Pydantic](pydantic.md) `BaseModel` |
| `dict` 모양에 타입만 붙이기 | `TypedDict` |
| 정해진 값 몇 개 중 하나 | `enum.Enum`, `Literal` |

## Type Hint와 Type Checker

```python
def find(user_id: int) -> str | None: ...

def first[T](items: list[T]) -> T:      # generic 함수 (3.12부터)
    return items[0]
```

`X | None`은 "없을 수도 있다"는 뜻이다. type checker는 `None`을 확인하지 않고 쓴 코드를 실행 전에 잡아낸다. `x: int | None`에 `x + 1`을 하면 mypy는 이렇게 말한다.

```text
ty.py:2: error: Unsupported operand types for + ("None" and "int")  [operator]
```

- 인자는 넓게, 반환은 좁게 적는다. 인자는 `Iterable[str]`이나 `Sequence[str]`, 반환은 `list[str]`이 좋다.
- `Any`는 검사를 끈다. 타입을 모르면 `object`로 받고 `isinstance`로 좁힌다(type narrowing).
- 기존 코드에는 public 함수부터 붙이고, CI에서 mypy나 Pyright를 돌린다. 돌리지 않는 Type Hint는 틀려도 아무도 모른다.
- runtime에는 검사하지 않지만[^typing] FastAPI, Pydantic, SQLAlchemy는 이 정보를 **읽어서** 동작을 만든다.

## 예외 처리

```python
class OutOfStock(Exception):
    """재고 부족"""

def pay(stock):
    try:
        return stock["book"]
    except KeyError as e:
        raise OutOfStock("book") from e
```

`raise ... from e`는 원인을 `__cause__`에 남긴다. traceback에 두 예외가 함께 찍혀 원인을 잃지 않는다.[^errors]

| 구문 | 언제 실행되나 |
|---|---|
| `except` | 지정한 예외가 났을 때 |
| `else` | 예외가 없었을 때 |
| `finally` | 언제나. 정리 코드를 둔다 |
| `except*` | `ExceptionGroup` 안에서 맞는 것만 골라서 (3.11부터) |

**ExceptionGroup**은 동시에 난 예외 여러 개를 묶은 것이다. `TaskGroup`이 이것을 던지므로 `except*`로 받는다.

- `except:`만 쓰면 `KeyboardInterrupt`와 `CancelledError`까지 잡는다. 최소한 `except Exception`으로 쓴다.
- 처리할 방법이 없으면 잡지 않는다. 로그만 남기고 넘어가면 실패가 성공처럼 보인다.
- `assert`로 입력을 검증하지 않는다. `python -O`로 실행하면 `assert`가 사라진다.

## Iterator와 Generator

**Generator**는 `yield`로 값을 하나씩 내보내는 함수다. 전부 만들어 두지 않고 필요할 때 계산하므로(lazy evaluation) 큰 파일이나 끝없는 stream을 적은 메모리로 처리한다.

```python
def read_lines(n):
    for i in range(n):
        yield f"order {i}"

def only_even(lines):
    for line in lines:
        if int(line.split()[1]) % 2 == 0:
            yield line

g = only_even(read_lines(5))
print(next(g))
print(list(g))
print(list(g))
```

```text
order 0
['order 2', 'order 4']
[]
```

마지막 줄이 가장 흔한 함정이다. generator는 **한 번만** 돌 수 있다. 두 번 써야 하면 `list`로 만든다.

메모리 차이는 크다. 0부터 999,999까지의 list는 원소를 빼고도 8,448,728바이트, 같은 generator expression은 216바이트였다(`sys.getsizeof`, 3.15).

`itertools`에는 반복 도구가 모여 있다. 몇 개씩 묶는 `batched`(3.12부터)는 대량 INSERT를 나눌 때 편하다.[^itertools] `list(batched(range(5), 2))`는 `[(0, 1), (2, 3), (4,)]`다.

LLM 응답을 token 단위로 흘려보내는 streaming은 `async def` 안에서 `yield`하는 async generator로 만들고 `async for`로 받는다.

## asyncio: TaskGroup, Cancellation, Timeout

기본 원리와 `gather` 비교는 4~8단계에서 다뤘다. 여기서는 취소를 본다. **Cancellation**은 task 안의 `await` 지점에 `CancelledError`를 던져 멈추게 하는 동작이다.[^asyncio-task]

```python
async def call(name, sec, fail=False):
    try:
        await asyncio.sleep(sec)
        if fail:
            raise ValueError(name)
        return name
    except asyncio.CancelledError:
        print(name, "cancelled")
        raise                      # 삼키지 않고 다시 던진다

async def main():
    try:
        async with asyncio.TaskGroup() as tg:
            tg.create_task(call("A", 0.1, fail=True))
            tg.create_task(call("B", 5))
    except* ValueError as eg:
        print("failed:", eg.exceptions)
    try:
        async with asyncio.timeout(0.1):
            await call("C", 5)
    except TimeoutError:
        print("timeout")
```

```text
B cancelled
failed: (ValueError('A'),)
C cancelled
timeout
```

- `CancelledError`를 삼키면 `TaskGroup`과 `timeout`이 제대로 동작하지 않는다. 정리만 하고 다시 던진다.
- `to_thread`로 넘긴 함수는 취소해도 스레드 안에서 끝까지 돈다. 라이브러리 자체의 timeout을 따로 준다.
- producer와 consumer의 속도가 다르면 `asyncio.Queue(maxsize=100)`으로 잇는다. 가득 차면 `put`이 기다리므로 backpressure가 생긴다.[^aioqueue]
- 운영 중 멈춘 프로세스는 3.14부터 `python -m asyncio ps PID`로 어떤 task가 무엇을 기다리는지 본다.[^whatsnew314]

## threading, multiprocessing, free-threaded build

같은 CPU bound 함수(반복 1천만 번)를 4번 실행한 결과다. 코어 11개, 파이썬 3.15, GIL이 있는 빌드에서 한 번 쟀다.

| 방법 | 시간 | 값을 넘기는 방법 |
|---|---|---|
| sequential | 2.2초 | - |
| `ThreadPoolExecutor` | 2.2초 | 메모리 공유 |
| `ProcessPoolExecutor` | 0.9초 | pickle |
| `InterpreterPoolExecutor` (3.14부터) | 0.9초 | 대부분 pickle |

`InterpreterPoolExecutor`는 한 프로세스 안에 인터프리터를 여러 개 두고 스레드마다 하나씩 준다. 인터프리터마다 GIL이 따로라 병렬로 돈다.[^futures]

- 스레드끼리 값을 넘길 때는 공유 변수 대신 `queue.Queue`를 쓴다. 공유 변수를 고칠 때는 `with lock:`으로 감싼다.
- Linux에서 프로세스를 시작하는 기본 방법은 3.14부터 `fork`가 아니라 `forkserver`다.[^mp] 부모의 전역 변수가 자식에게 그대로 복사되지 않는다. `initializer`로 넘기고, 시작 코드는 `if __name__ == "__main__":` 안에 둔다.
- **Free-threaded build**는 GIL 없이 도는 별도의 빌드다. 지원을 표시하지 않은 C extension을 import하면 **GIL이 다시 켜진다**. `sys._is_gil_enabled()`로 확인한다.[^freethread]
- 몇 분씩 걸리는 작업은 웹 서버 밖의 worker로 보낸다. [배치 처리](../concepts/batch-processing.md)에서 이어진다.

## Module, Package, import

파일 하나가 **module**, module을 담은 폴더가 **package**다. module의 코드는 처음 import할 때 **한 번만** 실행되고 `sys.modules`에 남는다.[^import] 그래서 module 최상위에 만든 객체는 프로세스 안에서 singleton처럼 쓰인다.

```text
shop/
  pyproject.toml
  src/shop/__init__.py
  src/shop/order.py
  tests/test_order.py
```

`src` layout은 설치한 package로 테스트하게 만들어, 내 폴더에서만 되는 import를 일찍 찾게 한다.

| 증상 | 원인과 해결 |
|---|---|
| `ModuleNotFoundError` | 다른 가상 환경에서 실행했다. `uv run`이나 `python -m`으로 실행한다 |
| `ImportError: cannot import name ...` | 두 module이 서로 import한다(circular import). 공통 부분을 셋째 module로 뺀다 |
| 표준 라이브러리가 이상하게 동작한다 | 내 파일 이름이 `json.py`, `logging.py`다. 이름을 바꾼다 |
| 시작이 느리다 | `python -X importtime`으로 느린 import를 찾는다. 3.15부터 `lazy import`로 미룬다 |

import할 때 DB에 접속하거나 파일을 읽지 않는다. 테스트가 어려워지고, 실패하면 앱 전체가 뜨지 않는다. `main()`이나 [FastAPI](fastapi.md)의 lifespan에서 한다.

## 표준 라이브러리: pathlib, datetime, re, json

```python
paid = datetime(2026, 12, 24, 15, 30, tzinfo=UTC)
print(paid.astimezone(ZoneInfo("Asia/Seoul")))
print((paid + timedelta(days=7)).isoformat())

m = re.fullmatch(r"(?P<date>\d{8})-(?P<seq>\d+)", "20261224-17")
print(m["date"], int(m["seq"]))

p = Path("/tmp") / "order.json"
p.write_text(json.dumps({"name": "책"}, ensure_ascii=False), encoding="utf-8")
```

```text
2026-12-25 00:30:00+09:00
2026-12-31T15:30:00+00:00
20261224 17
```

- **datetime은 aware로 쓴다.** timezone이 없는 것을 naive, 있는 것을 aware라고 한다.[^datetime] 둘을 비교하면 `TypeError: can't compare offset-naive and offset-aware datetimes`가 난다. 저장은 UTC, 표시할 때만 `ZoneInfo`로 바꾼다.
- `datetime.utcnow()`는 naive 값을 주고 deprecated다. `datetime.now(UTC)`를 쓴다.[^datetime]
- 금액은 `float`이 아니라 `decimal.Decimal`이나 정수로 다룬다.
- 정규식은 raw string `r"..."`로 쓴다. 검증에는 앞부분만 맞아도 통과하는 `match` 대신 `fullmatch`를 쓴다.
- `json.dumps`는 한글을 `\uXXXX`로 바꾼다. 그대로 두려면 `ensure_ascii=False`다.
- 설정 파일 읽기는 `tomllib`, 작은 로컬 DB는 `sqlite3`가 표준에 들어 있다.

## Logging

운영 코드에는 `print` 대신 `logging`을 쓴다. level로 거르고, 시간과 module 이름을 붙이고, 출력 위치를 코드 밖에서 바꿀 수 있다.

```python
logging.basicConfig(level=logging.INFO, format="%(levelname)s %(name)s %(message)s")
log = logging.getLogger("shop.order")   # 보통 getLogger(__name__)
log.debug("보이지 않는다")
log.info("paid order_id=%s", 17)
try:
    {}["sku"]
except KeyError:
    log.exception("lookup failed")
```

```text
INFO shop.order paid order_id=17
ERROR shop.order lookup failed
Traceback (most recent call last):
  ...
KeyError: 'sku'
```

- 설정하지 않으면 `WARNING` 이상만 나온다.[^logging] "로그가 안 찍힌다"의 흔한 원인이다.
- 설정은 앱의 시작점에서 한 번만 한다. 라이브러리 코드는 `getLogger(__name__)`만 부른다.
- f-string 대신 `%s`와 인자로 넘긴다. 출력하지 않는 level이면 문자열을 만들지 않는다.
- `except` 안에서는 `log.exception`을 쓴다. traceback이 함께 남는다.
- request ID는 ContextVar에 넣고 `logging.Filter`로 모든 로그에 붙인다.
- 비밀번호, token, 개인정보는 남기지 않는다. 운영에서는 JSON 형식으로 stdout에 쓰고 수집기에 맡긴다.
- 느린 handler는 이벤트 루프를 막는다. `QueueHandler`로 다른 스레드에 넘긴다.[^asyncio-dev]

## 테스트: pytest

`test_`로 시작하는 파일과 함수를 찾아 실행한다. 비교는 `assert`로 쓰고, 실패하면 양쪽 값을 보여 준다.

```python
@pytest.fixture
def cart():
    cart = {"book": 9000}
    yield cart               # 앞은 setup, 뒤는 teardown
    cart.clear()

@pytest.mark.parametrize("rate, expected", [(0, 9000), (0.1, 8100), (1, 0)])
def test_discount(cart, rate, expected):
    assert discount(cart["book"], rate) == expected

def test_bad_rate():
    with pytest.raises(ValueError, match="rate"):
        discount(1, 2)
```

```text
....                                                                     [100%]
4 passed in 0.01s
```

- **Fixture**는 테스트에 필요한 준비물을 만드는 함수다. 인자 이름으로 받는다. 기본은 테스트마다 새로 만들고, DB 컨테이너처럼 비싼 것은 `scope="session"`으로 한 번만 만든다.[^fixtures]
- **Parametrize**는 같은 테스트를 입력만 바꿔 여러 번 돌린다. 경계값을 적기 좋다.[^parametrize]
- 환경 변수나 함수를 잠깐 바꿀 때는 `monkeypatch`를 쓴다. 테스트가 끝나면 원래대로 돌아온다.
- 외부 API는 mock으로, DB는 될 수 있으면 진짜 DB로 테스트한다. 트랜잭션을 rollback하는 방법은 [SQLAlchemy](sqlalchemy.md)에 있다.

## 성능과 Profiling

추측하지 않고 먼저 잰다.

| 질문 | 도구 |
|---|---|
| 어느 함수가 느린가 | `profiling.sampling`(3.15부터), 이전 버전은 `cProfile`이나 py-spy |
| 이 한 줄은 얼마나 걸리나 | `timeit` |
| 메모리는 어디서 느나 | `tracemalloc`으로 snapshot 두 개를 비교[^tracemalloc] |
| 시작이 왜 느린가 | `python -X importtime` |

3.15에 들어온 **sampling profiler**(Tachyon)는 일정 간격으로 call stack을 읽는다. overhead가 거의 없고, 실행 중인 프로세스에 재시작 없이 붙일 수 있다.[^sampling]

```bash
python -m profiling.sampling run slow.py
python -m profiling.sampling attach --flamegraph -d 30 -o profile.html 12345
```

```text
       nsamples   sample%  tottime (ms)    cumul%  cumtime (ms)  filename:lineno(function)
        211/211      80.8       211.000      80.8       211.000  slow.py:2(parse)
         40/251      15.3        40.000      96.2       251.000  slow.py:5(main)
```

(출력의 앞부분) `tottime`은 그 함수 자신의 시간, `cumtime`은 안에서 부른 함수까지 더한 시간이다.

고치는 순서는 이렇다. ① 알고리즘과 자료 구조(`list`의 `in` → `set`), ② DB 쿼리와 HTTP 호출 횟수, ③ 반복되는 계산은 `functools.lru_cache`, ④ vectorization, ⑤ 프로세스 분리. `lru_cache`는 프로세스마다 따로이고, 메서드에 붙이면 객체가 cache에 남아 memory leak이 된다.

## 보안: pickle, subprocess, secrets

| 위험 | 안전한 방법 |
|---|---|
| `pickle.loads(외부 데이터)` | JSON을 쓴다. pickle은 읽는 것만으로 임의의 코드를 실행할 수 있다[^pickle] |
| `subprocess.run(f"ls {name}", shell=True)` | `subprocess.run(["ls", name])`. shell을 거치지 않는다[^subprocess] |
| `eval`, `exec`에 사용자 입력 | 쓰지 않는다. literal만 읽으려면 `ast.literal_eval` |
| `random`으로 token 생성 | `secrets.token_urlsafe(32)`[^secmod] |
| SQL 문자열 이어 붙이기 | Bound Parameter. [SQLAlchemy](sqlalchemy.md) 참고 |

shell injection은 이렇게 생긴다.

```python
name = "a.txt; echo hacked"
subprocess.run(f"ls {name}", shell=True)   # hacked가 출력된다
subprocess.run(["ls", name])               # 그런 이름의 파일이 없다는 오류만 난다
```

pickle 형식은 생각보다 넓게 쓰인다. `shelve`와 일부 ML 모델 파일도 내부는 pickle이다. 출처를 모르는 모델 파일을 열지 않는다.

의존성도 공격 경로다. lockfile로 버전을 고정하고 취약점을 검사한다. [의존성 보안](../concepts/dependency-security.md)에서 이어진다.

## 버전 정책과 올리는 방법

매년 10월에 새 minor 버전이 나온다. 2년 동안 bugfix를 받고, 그 뒤 3년은 security fix만 받는다.[^pep602] 지금 상태는 이렇다.[^versions]

| 버전 | 나온 때 | 상태(2026년 12월) | 끝나는 때 |
|---|---|---|---|
| 3.15 | 2026-10 | bugfix | 2031-10 |
| 3.14 | 2025-10 | bugfix | 2030-10 |
| 3.13 | 2024-10 | security | 2029-10 |
| 3.12 | 2023-10 | security | 2028-10 |
| 3.11 | 2022-10 | security | 2027-10 |

운영에는 나온 지 몇 달 지나 주요 라이브러리의 wheel이 갖춰진 버전을 고르는 편이 안전하다. minor 버전 사이에도 제거되는 기능이 있어서 이 순서로 올린다.

1. 지금 버전에서 `python -W error::DeprecationWarning -m pytest`로 deprecated 사용을 찾는다.
2. What's New의 Removed와 Porting 절을 읽는다.
3. CI에서 두 버전을 함께 돌린다.
4. C extension 라이브러리가 새 버전의 wheel을 내는지 확인한다.

3.15 하나만 봐도 기본 인코딩이 UTF-8로 바뀌었고 `frozendict` built-in이 생겼다.[^whatsnew315]

## 더 깊이

- **Data model**: `__len__`, `__enter__` 같은 special method로 내 객체를 언어 문법에 맞추는 방법. [공식 문서](https://docs.python.org/3/reference/datamodel.html)
- **Descriptor와 Metaclass**: ORM과 framework가 class 선언을 읽어 동작을 만드는 원리. [공식 문서](https://docs.python.org/3/howto/descriptor.html)
- **Garbage Collection**: reference counting과 순환 참조를 치우는 generational GC. [공식 문서](https://docs.python.org/3/library/gc.html)
- **C extension 만들기**: C API로 확장 모듈을 쓰는 방법. [공식 문서](https://docs.python.org/3/extending/index.html)
- **pdb와 remote debugging**: 3.14부터 실행 중인 프로세스에 붙을 수 있다. [공식 문서](https://docs.python.org/3/library/pdb.html)
- **Structural Pattern Matching**: `match`와 `case`. [공식 튜토리얼](https://docs.python.org/3/tutorial/controlflow.html#match-statements)
- **표준 라이브러리 전체 목록**: 새 패키지를 설치하기 전에 본다. [공식 문서](https://docs.python.org/3/library/index.html)

# 면접 질문

## GIL이 있는데 파이썬에서 멀티스레드는 의미가 없나요?

CPU bound에는 거의 의미가 없고, I/O bound에는 있다. 파이썬은 I/O를 기다리는 동안 GIL을 놓는다.[^glossary] 외부 API 열 곳을 호출하는 작업은 스레드로 나누면 빨라진다.

CPU bound 작업을 병렬화하려면 프로세스를 쓴다. NumPy 같은 C extension은 계산 중에 GIL을 놓기도 해서, 프로세스로 나누기 전에 라이브러리가 해 주는지 먼저 본다. GIL이 있어도 read-modify-write는 안전하지 않으니 공유하는 값에는 lock을 건다.

## async로 바꿨는데 오히려 느려졌습니다. 왜 그럴까요?

`async def` 안에 blocking call이 있을 가능성이 크다. `requests`, 동기 DB 드라이버, `time.sleep`, CPU bound 계산이 그렇다. 이벤트 루프는 스레드 하나라 그동안 모든 요청이 멈춘다.

asyncio debug mode로 오래 점유하는 코드를 찾는다.[^asyncio-dev] async 라이브러리로 바꾸고, 없으면 `asyncio.to_thread`로 넘긴다. 확신이 없으면 FastAPI에서 그냥 `def`로 둔다. 알아서 Thread Pool에서 실행한다.[^fastapi]

## asyncio, 스레드, 프로세스를 어떻게 고르나요?

I/O bound인지 CPU bound인지 먼저 나눈다. I/O bound이고 `await`를 지원하는 라이브러리가 있으면 asyncio, 없으면 스레드, CPU bound면 프로세스다.

프로세스는 값을 pickle로 serialize해 주고받고 메모리도 따로 든다.[^futures] 작은 작업을 많이 보내면 손해다. 몇 분씩 걸리는 작업은 웹 서버 안에서 돌리지 말고 별도의 worker로 넘긴다.

## gather로 열 개를 보냈는데 하나가 실패하면요?

첫 예외가 바로 올라오고, 나머지 아홉은 **cancel되지 않고 계속 실행된다**.[^asyncio-task] 결과는 못 받는데 상대 서버의 부하와 비용은 그대로다.

부분 성공이라도 쓰려면 `return_exceptions=True`로 받아 하나씩 확인한다. 하나라도 실패하면 의미가 없으면 `TaskGroup`을 쓴다. 나머지를 cancel해 준다. 어느 쪽이든 `Semaphore`로 동시 개수를 제한하고 timeout을 함께 둔다.

## Mutable default argument는 왜 위험한가요?

`def add(x, items=[])`의 list는 호출할 때마다가 아니라 **함수를 정의할 때 한 번만** 만들어진다.[^defaults] 앞의 호출에서 넣은 값이 다음 호출에 남는다. 서버에서는 다른 사용자의 데이터가 섞이는 사고가 된다.

`items=None`으로 두고 함수 안에서 새로 만든다. module 최상위에 둔 mutable 객체도 같은 이유로 조심한다. 한 프로세스의 모든 요청이 공유하고, 프로세스마다 따로 있다.

# 최신 동향

- **Free-threaded Python**: 2025년 10월의 3.14부터 공식 지원하지만 여전히 별도의 빌드다.[^whatsnew314] single thread 성능은 평균 1~8% 느리다.[^freethread]
- **Explicit lazy import**: 2026년 10월의 3.15에 `lazy import json`이 들어왔다. module을 처음 쓸 때 불러온다.[^pep810] 큰 라이브러리를 많이 쓰는 CLI의 시작이 빨라질 수 있다. (추론)
- **기본 인코딩이 UTF-8**: 3.15부터 파일을 열 때 `encoding`을 적지 않으면 OS locale과 상관없이 UTF-8이다.[^whatsnew315] 예전 버전과 함께 쓰는 코드는 계속 적어 두는 편이 안전하다.
- **Incremental GC를 되돌렸다**: 3.14.0~3.14.4에 들어갔던 incremental GC가 메모리를 많이 쓴다는 신고로 3.14.5부터 generational GC로 돌아왔다.[^whatsnew315] 3.14를 쓴다면 3.14.5 이상을 고른다.

# 이어지는 레슨

## 먼저

- [요청 한 번의 여정](../concepts/request-journey.md): 서버가 어떤 I/O를 기다리는지

## 다음

- [FastAPI](fastapi.md): Type Hint와 asyncio 위에 만든 웹 framework
- [Pydantic](pydantic.md): 외부 입력을 검증하는 방법
- [SQLAlchemy](sqlalchemy.md): 파이썬에서 DB를 쓰는 방법
- [LLM 응답 속도 줄이기](../concepts/llm-latency.md): 여러 호출을 동시에 보내는 실제 예
- [배치 처리](../concepts/batch-processing.md): 오래 걸리는 작업을 서버 밖에서 돌리는 방법
- [LangChain](langchain.md): 파이썬으로 LLM을 호출하는 framework
- [Redis](redis.md): 프로세스끼리 공유할 값을 두는 곳
- [pandas와 NumPy](pandas-numpy.md): 표 데이터를 for loop 없이 계산하는 방법
- [Streamlit과 Plotly](streamlit-plotly.md): Python만으로 data app을 만드는 방법

[^glossary]: Python: Glossary
[^asyncio-dev]: Python: Developing with asyncio
[^asyncio-task]: Python: Coroutines and Tasks
[^fastapi]: FastAPI: Concurrency and async / await
[^starlette]: Starlette: Thread Pool
[^futures]: Python: concurrent.futures
[^typing]: Python: typing
[^gunicorn]: Gunicorn: Settings
[^gunicorn-design]: Gunicorn: Design
[^freethread]: Python: Free-threading HOWTO
[^defaults]: Python Tutorial: More Control Flow Tools
[^whatsnew314]: Python: What's New In 3.14
[^whatsnew315]: Python: What's New In 3.15
[^pep810]: PEP 810: Explicit lazy imports
[^versions]: Python Developer's Guide: Versions
[^venv]: Python: venv
[^uv]: uv: Working on projects
[^pyproject]: Python Packaging User Guide: Writing your pyproject.toml
[^collections]: Python: collections
[^contextlib]: Python: contextlib
[^dataclasses]: Python: dataclasses
[^errors]: Python Tutorial: Errors and Exceptions
[^itertools]: Python: itertools
[^aioqueue]: Python: asyncio Queues
[^mp]: Python: multiprocessing
[^import]: Python: The import system
[^datetime]: Python: datetime
[^logging]: Python: Logging HOWTO
[^fixtures]: pytest: How to use fixtures
[^parametrize]: pytest: How to parametrize fixtures and test functions
[^tracemalloc]: Python: tracemalloc
[^sampling]: Python: profiling.sampling
[^pickle]: Python: pickle
[^subprocess]: Python: subprocess
[^secmod]: Python: Security Considerations
[^pep602]: PEP 602: Annual Release Cycle for Python
