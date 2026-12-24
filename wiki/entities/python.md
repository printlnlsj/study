---
type: Entity
title: Python
description: GIL과 이벤트 루프가 동작하는 방법, 서버가 통째로 멈추는 코드, 기다리는 일과 계산하는 일에 맞는 동시 실행을 고르는 기준.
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
---

# 한 줄 정의

읽기 쉬운 문법으로 지휘하고 무거운 계산은 C로 된 부품에 맡기는 언어로, 한 번에 한 스레드만 파이썬 코드를 실행한다(GIL)는 점이 서버를 만드는 방법을 정한다.

# 핵심 용어

- **GIL(Global Interpreter Lock)**: 이것을 쥔 스레드만 파이썬 코드를 실행한다. 입출력을 기다릴 때는 놓는다.
- **이벤트 루프(Event Loop)**: 스레드 하나로 여러 일을 번갈아 진행시키는 관리자.
- **코루틴(Coroutine)**: `async def`로 만든, 중간에 멈췄다 이어 갈 수 있는 함수.
- **블로킹(Blocking)**: 끝날 때까지 스레드를 붙잡는 것.
- **ContextVar**: 요청마다 따로 보이는 변수.
- **타입 힌트(Type Hint)**: 사람과 검사 도구를 위해 적는 타입. 실행할 때는 검사하지 않는다.
- **피클(Pickle)**: 객체를 보낼 수 있는 바이트로 바꾸는 파이썬의 방식.

# 외워둘 숫자

- Gunicorn 일꾼 수의 출발점: 코어 수 × 2 + 1. 보통 4~12개면 충분하다[^gunicorn-design]
- FastAPI(Starlette)의 스레드 기본 한도: 40개[^starlette]
- asyncio 디버그 모드가 기록하는 느린 코드: 0.1초 초과[^asyncio-dev]
- `max_requests`의 기본값: 0, 일꾼을 새로 띄우지 않음[^gunicorn]
- 지원 중인 버전: 3.11~3.15. 버그 수정은 3.14와 3.15만 (2026년 12월)[^versions]

# 면접 질문

## GIL이 있는데 파이썬에서 멀티스레드는 의미가 없나요?

계산에는 거의 없고, 기다리는 일에는 있다. 파이썬은 입출력을 기다리는 동안 GIL을 놓는다.[^glossary] 외부 API 열 곳을 부르는 일은 스레드로 나누면 빨라진다.

계산을 나누려면 프로세스를 쓴다. NumPy처럼 C로 된 부품은 계산 중에 GIL을 놓기도 해서, 직접 나누기 전에 부품이 해 주는지 먼저 본다. GIL이 있어도 읽고 고쳐 쓰는 코드는 안전하지 않으니 함께 쓰는 값에는 잠금을 건다.

## async로 바꿨는데 오히려 느려졌습니다. 왜 그럴까요?

`async def` 안에 붙잡는 함수가 있을 가능성이 크다. `requests`, 동기 DB 드라이버, `time.sleep`, 큰 계산이 그렇다. 루프는 스레드 하나라 그동안 모든 요청이 멈춘다.

디버그 모드로 오래 잡는 곳을 찾는다.[^asyncio-dev] 비동기 라이브러리로 바꾸고, 없으면 `asyncio.to_thread`로 넘긴다. 확신이 없으면 FastAPI에서 그냥 `def`로 둔다. 알아서 스레드에서 돌린다.[^fastapi]

## asyncio, 스레드, 프로세스를 어떻게 고르나요?

기다리는 일인지 계산하는 일인지 먼저 나눈다. 기다리는 일이고 `await`가 되는 라이브러리가 있으면 asyncio, 없으면 스레드, 계산이면 프로세스다.

프로세스는 값을 피클로 포장해 주고받고 메모리도 따로 든다.[^futures] 작은 일을 많이 보내면 손해다. 몇 분씩 걸리는 일은 웹 서버 안에서 돌리지 말고 따로 띄운 작업 프로세스로 넘긴다.

## gather로 열 개를 보냈는데 하나가 실패하면요?

첫 오류가 바로 올라오고, 나머지 아홉은 **취소되지 않고 계속 돈다**.[^asyncio-task] 결과는 못 받는데 상대 서버의 부담과 비용은 그대로다.

성공한 것이라도 쓰려면 `return_exceptions=True`로 받아 하나씩 확인한다. 하나라도 실패하면 의미가 없으면 `TaskGroup`을 쓴다. 나머지를 취소해 준다. 어느 쪽이든 동시에 보내는 수와 시간 제한을 함께 둔다.

## 기본 인자에 리스트를 쓰면 왜 위험한가요?

`def add(x, items=[])`의 리스트는 부를 때마다가 아니라 **함수를 정의할 때 한 번만** 만들어진다.[^defaults] 앞의 호출에서 넣은 값이 다음 호출에 남는다. 서버에서는 다른 사용자의 값이 섞이는 사고가 된다.

`items=None`으로 두고 안에서 새로 만든다. 모듈 맨 위에 둔 변경 가능한 값도 같은 이유로 조심한다. 모든 요청이 함께 쓰고, 프로세스마다 따로 있다.

# 최신 동향

- **GIL 없는 파이썬**: 2025년 10월의 3.14부터 공식 지원하지만 여전히 따로 고르는 빌드다.[^whatsnew314] 스레드 하나로 돌 때는 평균 1~8% 느리다.[^freethread]
- **필요할 때 불러오기**: 2026년 10월의 3.15에 `lazy import json`이 들어왔다.[^pep810] 큰 라이브러리를 많이 쓰는 명령줄 도구의 시작이 빨라질 수 있다. (추론)
- **기본 인코딩이 UTF-8**: 3.15부터 파일을 열 때 인코딩을 적지 않으면 운영체제 설정과 상관없이 UTF-8이다.[^whatsnew315] 예전 버전과 함께 쓰는 코드는 계속 적어 두는 편이 안전하다.
- **GC 변경을 되돌렸다**: 3.14에서 바꾼 점진적 GC가 메모리를 많이 쓴다는 신고로 3.14.5에서 원래대로 돌아왔다.[^whatsnew315] 3.14를 쓴다면 3.14.5 이상을 고른다.

# 이어지는 레슨

## 먼저

- [요청 한 번의 여정](../concepts/request-journey.md): 서버가 무엇을 기다리는지

## 다음

- [LLM 응답 속도 줄이기](../concepts/llm-latency.md): 여러 호출을 나란히 보내는 실제 예
- [배치 처리](../concepts/batch-processing.md): 오래 걸리는 계산을 서버 밖에서 돌리는 방법
- [LangChain](langchain.md): 파이썬으로 LLM을 부르는 틀
- [Redis](redis.md): 프로세스끼리 함께 볼 값을 두는 곳

[^glossary]: Python: Glossary
[^asyncio-dev]: Python: Developing with asyncio
[^asyncio-task]: Python: Coroutines and Tasks
[^fastapi]: FastAPI: Concurrency and async / await
[^starlette]: Starlette: Thread Pool
[^futures]: Python: concurrent.futures
[^contextvars]: Python: contextvars
[^typing]: Python: typing
[^pydantic]: Pydantic: Models
[^gunicorn]: Gunicorn: Settings
[^gunicorn-design]: Gunicorn: Design
[^freethread]: Python: Free-threading HOWTO
[^defaults]: Python Tutorial: More Control Flow Tools
[^whatsnew314]: Python: What's New In 3.14
[^whatsnew315]: Python: What's New In 3.15
[^pep810]: PEP 810: Explicit lazy imports
[^versions]: Python Developer's Guide: Versions
