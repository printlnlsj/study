---
type: Entity
title: SQLAlchemy
description: Engine·Connection Pool·Session의 수명, Session 공유로 사라지는 데이터, expire_on_commit과 MissingGreenlet, N+1과 Eager Loading, Pool 고갈까지.
tags: [sqlalchemy, python, database, orm, backend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: sqlalchemy.lesson.json
sources:
  - id: engine
    resource: https://docs.sqlalchemy.org/en/21/core/engines.html
    title: "SQLAlchemy 2.1: Engine Configuration"
  - id: pool
    resource: https://docs.sqlalchemy.org/en/21/core/pooling.html
    title: "SQLAlchemy 2.1: Connection Pooling"
  - id: quick
    resource: https://docs.sqlalchemy.org/en/21/orm/quickstart.html
    title: "SQLAlchemy 2.1: ORM Quick Start"
  - id: session
    resource: https://docs.sqlalchemy.org/en/21/orm/session_basics.html
    title: "SQLAlchemy 2.1: Session Basics"
  - id: state
    resource: https://docs.sqlalchemy.org/en/21/orm/session_state_management.html
    title: "SQLAlchemy 2.1: State Management"
  - id: tx
    resource: https://docs.sqlalchemy.org/en/21/orm/session_transaction.html
    title: "SQLAlchemy 2.1: Transactions and Connection Management"
  - id: async
    resource: https://docs.sqlalchemy.org/en/21/orm/extensions/asyncio.html
    title: "SQLAlchemy 2.1: Asynchronous I/O (asyncio)"
  - id: loading
    resource: https://docs.sqlalchemy.org/en/21/orm/queryguide/relationships.html
    title: "SQLAlchemy 2.1: Relationship Loading Techniques"
  - id: cascade
    resource: https://docs.sqlalchemy.org/en/21/orm/cascades.html
    title: "SQLAlchemy 2.1: Cascades"
  - id: dml
    resource: https://docs.sqlalchemy.org/en/21/orm/queryguide/dml.html
    title: "SQLAlchemy 2.1: ORM-Enabled INSERT, UPDATE, and DELETE"
  - id: version
    resource: https://docs.sqlalchemy.org/en/21/orm/versioning.html
    title: "SQLAlchemy 2.1: Configuring a Version Counter"
  - id: events
    resource: https://docs.sqlalchemy.org/en/21/orm/events.html
    title: "SQLAlchemy 2.1: ORM Events"
  - id: new21
    resource: https://docs.sqlalchemy.org/en/21/changelog/migration_21.html
    title: "SQLAlchemy: What's New in SQLAlchemy 2.1?"
  - id: download
    resource: https://www.sqlalchemy.org/download.html
    title: "SQLAlchemy: Library Releases"
  - id: pypi
    resource: https://pypi.org/project/SQLAlchemy/#history
    title: "PyPI: SQLAlchemy release history"
  - id: alembic
    resource: https://alembic.sqlalchemy.org/en/latest/tutorial.html
    title: "Alembic: Tutorial"
  - id: autogen
    resource: https://alembic.sqlalchemy.org/en/latest/autogenerate.html
    title: "Alembic: Auto Generating Migrations"
  - id: pg
    resource: https://www.postgresql.org/docs/current/runtime-config-connection.html
    title: "PostgreSQL: Connections and Authentication"
---

# 한 줄 정의

Python에서 커넥션 풀과 트랜잭션을 관리하고, SQL을 표현식(Core)이나 객체(ORM)로 다루게 해 주는 데이터베이스 도구다.

# 핵심 용어

- **Engine**: DB 주소와 Connection Pool을 가진 객체. 앱에 하나.
- **Connection Pool**: DB 연결을 열어 두고 빌려주는 곳.
- **Session**: ORM 객체를 모아 트랜잭션 하나를 진행하는 작업 공간. 요청이나 Task마다 하나.
- **Unit of Work**: 변경을 모았다가 flush 때 순서에 맞게 SQL로 보내는 방식.
- **flush / commit**: SQL을 보내는 것 / 트랜잭션을 확정하는 것.
- **expire**: 객체의 값을 낡은 것으로 표시해 다음에 읽을 때 DB에서 다시 가져오게 하는 것.
- **Lazy Loading / Eager Loading**: 관계를 처음 읽을 때 가져오는 것 / 쿼리와 함께 미리 가져오는 것.
- **N+1**: 목록 1번에 항목마다 1번씩 쿼리가 더 나가는 문제.
- **MissingGreenlet**: 비동기에서 `await` 없이 DB를 읽으려 할 때 나는 오류.

# 외워둘 숫자

- `pool_size` 5, `max_overflow` 10, `pool_timeout` 30초, `pool_recycle` -1(꺼짐)[^engine]
- `selectinload`는 기본 키 500개씩 나눠 조회한다[^loading]
- PostgreSQL `max_connections`의 기본값: 보통 100[^pg]
- `expire_on_commit`의 기본값: `True`[^session]
- 확인한 버전: SQLAlchemy 2.1.10, 2.0.59(Maintenance), Alembic 1.20.1 (2026년 12월)[^download]

# 전체 정리

## 시작하기: 설치와 Engine

```bash
uv add sqlalchemy "psycopg[binary]"
uv add "sqlalchemy[asyncio]" asyncpg     # 비동기로 쓸 때
```

```python
from sqlalchemy import create_engine, text

engine = create_engine("postgresql+psycopg://user:pw@localhost/shop")

with engine.connect() as conn:
    print(conn.scalar(text("SELECT 1")))
```

주소는 `DB+드라이버://` 모양이다.

| DB | 동기 | 비동기 |
|---|---|---|
| PostgreSQL | `postgresql+psycopg` | `postgresql+asyncpg`, `postgresql+psycopg` |
| MySQL | `mysql+pymysql` | `mysql+asyncmy` |
| SQL Server | `mssql+pyodbc` | `mssql+aioodbc` |
| SQLite | `sqlite` | `sqlite+aiosqlite` |

- `create_engine()`은 아직 연결하지 않는다. 처음 쓸 때 연결한다.[^pool] 주소가 틀려도 앱은 켜지므로 시작할 때 `SELECT 1`을 한 번 보낸다.
- 2.1부터 드라이버를 적지 않은 `postgresql://`은 psycopg2가 아니라 **psycopg(3)**를 쓴다. 비동기에 필요한 `greenlet`도 `[asyncio]`를 붙여야 설치된다.[^new21]
- 비밀번호에 `@`나 `/`가 있으면 `URL.create(...)`로 만든다. 문자열로 이으면 주소가 깨진다.

## Model 선언: Mapped와 mapped_column

2.0 방식은 Type Hint로 컬럼을 적는다. `Mapped[str]`은 `NOT NULL`, `Mapped[str | None]`은 NULL 허용이다.[^quick]

```python
class Base(DeclarativeBase):
    pass

class Member(Base):
    __tablename__ = "member"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(50))
    email: Mapped[str | None] = mapped_column(unique=True)
    created_at: Mapped[datetime] = mapped_column(server_default=func.now())
    orders: Mapped[list["Order"]] = relationship(
        back_populates="member", cascade="all, delete-orphan")

class Order(Base):
    __tablename__ = "orders"
    id: Mapped[int] = mapped_column(primary_key=True)
    member_id: Mapped[int] = mapped_column(ForeignKey("member.id"), index=True)
    amount: Mapped[int]
    member: Mapped[Member] = relationship(back_populates="orders")
```

```text
CREATE TABLE member (
	id SERIAL NOT NULL,
	name VARCHAR(50) NOT NULL,
	email VARCHAR,
	created_at TIMESTAMP WITHOUT TIME ZONE DEFAULT now() NOT NULL,
	PRIMARY KEY (id),
	UNIQUE (email)
)
```

| 옵션 | 누가 채우나 |
|---|---|
| `default=` | Python. ORM이나 Core로 넣을 때만 |
| `server_default=` | DB. 다른 프로그램이 넣어도 채워진다 |
| `onupdate=` | Python. `UPDATE`를 만들 때 |

- PostgreSQL은 Foreign Key에 인덱스를 자동으로 만들지 않는다. `index=True`를 붙인다.
- `datetime`은 기본이 시간대 없는 타입이다. `DateTime(timezone=True)`를 쓴다.
- `Mapped` 없이 `Column()`만 쓴 옛 코드도 돈다. 새 코드에는 섞지 않는다.

## select 문법과 결과 받기

`session.query()`는 옛 방식(Legacy)이다. 2.0부터는 `select()`로 문장을 만들고 Session으로 실행한다. 동기와 비동기가 같은 문장을 쓴다.

```python
stmt = (
    select(Member.id, func.sum(Order.amount).label("total"))
    .join(Member.orders)
    .where(Order.amount > 500)
    .group_by(Member.id)
    .having(func.sum(Order.amount) > 5000)
    .order_by(desc("total"))
    .limit(3)
)
session.execute(stmt).all()   # [(10, 10000), (9, 9000), (8, 8000)]
```

| 부르는 것 | 돌려주는 것 |
|---|---|
| `session.get(Member, 1)` | 기본 키로 객체 하나 또는 `None` |
| `session.scalars(select(Member)).all()` | 객체 목록 |
| `session.scalar(select(func.count(Member.id)))` | 값 하나 |
| `session.execute(select(Member.id, Member.name)).all()` | Row 목록 |
| `.one()` | 정확히 하나. 아니면 오류 |
| `.one_or_none()` / `.first()` | 없으면 `None`. 여럿이면 앞은 오류, 뒤는 첫 번째 |

- `session.execute(select(Member)).all()`은 객체가 아니라 `Row`를 준다. 객체 목록은 `scalars()`다. 가장 흔한 실수다.
- 조건은 `and`, `or` 대신 `,`(AND)와 `or_()`를 쓴다. NULL 비교는 `.is_(None)`이다.
- 필요한 컬럼만 고르면 빠르고 변경 추적도 없다. 목록 화면에 좋다.
- 결과가 크면 `.execution_options(yield_per=5000)`과 `.partitions()`로 나눠 받는다.

SQL 자체는 [SQL](sql.md)에서 다룬다.

## Relationship과 Loading Strategy

`relationship()`은 테이블의 Foreign Key를 객체의 속성으로 잇는다. `back_populates`는 양쪽을 맞춘다. `order.member = m`이라고 하면 `m.orders`에도 들어간다.

| Strategy | 언제 쿼리하나 | 쓰는 곳 |
|---|---|---|
| `lazy="select"` (기본) | 처음 읽을 때 | 거의 안 읽는 관계 |
| `selectinload` | 두 번째 쿼리로 한꺼번에 | to-many |
| `joinedload` | JOIN으로 함께 | to-one |
| `contains_eager` | 내가 쓴 JOIN을 재사용 | JOIN 조건으로 거르면서 읽을 때 |
| `raiseload` / `lazy="raise"` | 읽으면 오류 | N+1 막기 |
| `lazy="write_only"` | 통째로 읽지 않는다 | 수만 건이 달린 관계 |

```python
stmt = select(Member).options(
    selectinload(Member.orders).joinedload(Order.member),
    raiseload("*"),
)
```

- `joinedload`로 to-many를 읽으면 회원이 중복되므로 `.unique()`를 불러야 한다. 빠뜨리면 `InvalidRequestError`가 난다.
- `joinedload`는 **거르는 데 쓸 수 없다.** 조건을 걸려면 `.join()`을 따로 쓴다.
- Model에 `lazy="selectin"`을 박아 두면 필요 없는 화면에서도 늘 쿼리가 나간다. 쿼리마다 `options()`로 정하는 편이 낫다.

**Cascade**는 부모에 한 일을 자식에게도 하는 설정이다. 기본은 `save-update, merge`이고 삭제는 포함되지 않는다.[^cascade] `"all, delete-orphan"`은 회원을 지우면 주문도 지우고, `member.orders`에서 빼도 지운다. 자식이 많으면 하나씩 읽어 지우므로 느리다. DB의 `ON DELETE CASCADE`와 `passive_deletes=True`를 함께 쓴다.

## Session 상태와 Identity Map

| 상태 | 뜻 | 되는 때 |
|---|---|---|
| transient | Session이 모른다 | `Member(...)`로 만든 직후 |
| pending | 저장 예정 | `session.add()` |
| persistent | DB의 row와 이어져 있다 | flush 뒤, 또는 조회했을 때 |
| deleted | 삭제 예정 | `session.delete()` 뒤 flush |
| detached | Session과 끊겼다 | `session.close()` |

```python
member = Member(name="민지")      # transient
session.add(member)               # pending
session.flush()                   # persistent, id가 생긴다
session.close()                   # detached
```

**Identity Map**은 Session이 기본 키마다 객체를 하나만 두는 구조다. 같은 회원을 두 번 조회하면 `is`로 비교해도 같은 객체다.[^state] 쿼리를 줄이는 캐시가 아니다. `select()`는 매번 DB로 간다. 바로 돌려주는 것은 `session.get()`뿐이다.

- detached 객체에서 expire된 값이나 읽지 않은 관계를 읽으면 `DetachedInstanceError`다. Session을 닫기 전에 읽거나 Pydantic Model로 바꾼다.
- 이미 읽은 객체는 다시 조회해도 **메모리의 값이 이긴다**. DB 값으로 덮으려면 `populate_existing=True`나 `session.refresh()`를 쓴다.
- 수만 건을 한 Session에 쌓으면 메모리가 는다. 나눠 처리하고 `session.expunge_all()`로 비운다.

JPA를 안다면 영속성 컨텍스트와 거의 같은 개념이다. [JPA와 Hibernate](jpa-hibernate.md)와 견주면 이해가 빠르다.

## 트랜잭션, SAVEPOINT, Lock

`SessionLocal.begin()`은 끝나면 commit, 오류면 rollback, 마지막에 close까지 한다.

```python
with SessionLocal.begin() as session:
    session.add(Order(member_id=1, amount=1000))
```

**SAVEPOINT**는 트랜잭션 안의 중간 저장점이다. 일부만 실패시키고 계속 가려면 `begin_nested()`를 쓴다.[^tx]

```python
with SessionLocal.begin() as session:
    for email in ["dup@x.com", "ok@x.com"]:
        try:
            with session.begin_nested():
                session.add(Member(name="b", email=email))
        except IntegrityError:
            print("건너뜀", email)
```

- flush가 실패한 Session은 `rollback()` 전까지 쓸 수 없다. 그대로 쓰면 `PendingRollbackError`가 난다. 진짜 원인은 그 앞의 오류다.
- commit은 업무 하나가 끝나는 곳에서 한 번 한다. Repository마다 commit하면 중간 실패를 되돌릴 수 없다.

| 동시에 고칠 때 | 방법 |
|---|---|
| Pessimistic Lock | `select(Stock).where(...).with_for_update()` |
| 대기열처럼 나눠 갖기 | `.with_for_update(skip_locked=True)` |
| Optimistic Lock | `__mapper_args__ = {"version_id_col": version}` |
| 숫자만 바꾸기 | `update(Stock).values(qty=Stock.qty - 1).where(Stock.qty > 0)` |

Optimistic Lock은 다른 트랜잭션이 먼저 고쳤으면 commit 때 `StaleDataError`를 낸다.[^version] 새로 읽어 다시 시도한다. 같은 요청이 두 번 오는 문제는 [중복 저장 막기](../concepts/duplicate-save.md)를 본다.

## 비동기: AsyncEngine과 AsyncSession

```python
engine = create_async_engine("postgresql+asyncpg://user:pw@localhost/shop")
SessionLocal = async_sessionmaker(engine, expire_on_commit=False)

async def read_member(member_id: int) -> Member | None:
    async with SessionLocal() as session:
        return await session.scalar(
            select(Member)
            .where(Member.id == member_id)
            .options(selectinload(Member.orders))
        )
```

문장을 만드는 일은 동기와 같고, 실행하는 곳에만 `await`가 붙는다. 안쪽에서는 `greenlet`이 동기 코드와 비동기 드라이버를 이어 준다. 그 다리 밖에서 DB를 읽으려 하면 `MissingGreenlet`이다.

나란히 조회할 때는 Task마다 Session을 만든다.[^session]

```python
async def count_members() -> int:
    async with SessionLocal() as session:
        return await session.scalar(select(func.count(Member.id)))

await asyncio.gather(count_members(), count_members())
```

- `gather` 하나가 커넥션을 여러 개 쓴다. 10개를 나란히 보내면 요청 하나가 풀의 대부분을 가져간다.
- 동기 함수만 있는 도구는 `await session.run_sync(함수)`로 감싼다. `metadata.create_all`이 대표적이다.
- 비동기가 쿼리를 빠르게 하지는 않는다. 기다리는 동안 다른 요청을 받을 뿐이다. 앱이 `def` Endpoint 중심이면 동기 Session이 더 단순하다.

## 대량 INSERT, UPDATE, Upsert

많이 넣을 때는 dict 목록을 `insert()`에 넘긴다. SQLAlchemy가 여러 row를 한 문장으로 묶어 보낸다.[^dml]

```python
session.execute(insert(Order), [
    {"member_id": 1, "amount": 1000},
    {"member_id": 1, "amount": 2000},
])
```

단계에서 잰 대로 20,000건이 `add_all` 382ms, `insert()` 44ms였다.

한꺼번에 고치고 지우는 것도 객체를 읽지 않고 보낸다.

```python
session.execute(
    update(Order).where(Order.amount < 10).values(amount=Order.amount + 1)
)
```

**Upsert**는 있으면 고치고 없으면 넣는 것이다. DB마다 문법이 달라 dialect의 `insert`를 가져온다.

```python
from sqlalchemy.dialects.postgresql import insert

stmt = insert(Member).values(email="a@x.com", name="민지")
stmt = stmt.on_conflict_do_update(
    index_elements=[Member.email], set_={"name": stmt.excluded.name})
```

```text
INSERT INTO member (name, email) VALUES (...)
ON CONFLICT (email) DO UPDATE SET name = excluded.name RETURNING member.id
```

| DB | 방법 |
|---|---|
| PostgreSQL, SQLite | `on_conflict_do_update()`, `on_conflict_do_nothing()` |
| MySQL | `on_duplicate_key_update()` |

- 충돌을 판단할 컬럼에 Unique 인덱스가 있어야 한다.
- 수십만 건은 몇천 건씩 잘라 commit한다. 트랜잭션 하나로 묶으면 실패했을 때 처음부터다. 나누는 기준은 [배치 처리](../concepts/batch-processing.md)에 있다.

## Connection Pool 설정과 끊어진 커넥션

| 설정 | 기본값 | 하는 일 |
|---|---|---|
| `pool_size` | 5 | 계속 열어 두는 수 |
| `max_overflow` | 10 | 바쁠 때 더 여는 수. 끝나면 닫는다 |
| `pool_timeout` | 30초 | 빌리려고 기다리는 시간 |
| `pool_pre_ping` | `False` | 빌려주기 전에 살아 있는지 확인 |
| `pool_recycle` | -1 | 이 시간(초)이 지난 커넥션은 새로 연다 |

한참 쉰 뒤 첫 요청만 실패한다면 커넥션이 끊긴 것이다. MySQL은 8시간, 방화벽은 더 짧은 시간 동안 조용한 연결을 끊는다. `pool_pre_ping=True`가 가장 단순한 해결이다.[^engine] 다만 트랜잭션 **중간에** 끊긴 것은 살리지 못한다. 그때는 업무 전체를 다시 시도한다.[^pool]

```text
>>> engine.pool.status()
Pool size: 2  Connections in pool: 0 Current Overflow: 1 Current Checked out connections: 3
TimeoutError: QueuePool limit of size 2 overflow 1 reached, connection timed out, timeout 1.00
```

- 전체 커넥션은 **서버 수 × worker 수 × (pool_size + max_overflow)**다. DB의 한도보다 작아야 한다.
- 앞에 PgBouncer 같은 풀러가 있으면 `poolclass=NullPool`로 앱 쪽 풀을 끄기도 한다.
- Engine을 만든 뒤 프로세스를 fork하면 커넥션을 둘이 함께 쓰게 된다. 자식 프로세스에서 `engine.dispose(close=False)`를 부르거나 Engine을 나중에 만든다.[^pool] Gunicorn의 `--preload`에서 자주 만난다.

## text()와 Bound Parameter

직접 쓴 SQL은 `text()`로 보낸다. 값은 반드시 **Bound Parameter**(`:name`)로 넘긴다. SQL과 값을 따로 보내므로 값이 명령으로 해석되지 않는다.

```python
name = "' OR 1=1 --"

session.scalar(text("SELECT count(*) FROM member WHERE name = :name"), {"name": name})
session.scalar(text(f"SELECT count(*) FROM member WHERE name = '{name}'"))
```

```text
0      ← 이름이 정말 그 글자인 회원은 없다
13     ← SQL Injection. 회원 전부가 세어졌다
```

2.1과 Python 3.14 이상이면 `tstring()`이 있다. f-string처럼 쓰지만 `{}` 안의 값이 Bound Parameter가 된다.[^new21]

```python
session.scalar(tstring(t"SELECT count(*) FROM member WHERE name = {name}"))   # 0
```

- 앞의 `t`를 `f`로 잘못 적으면 `tstring()`은 문자열을 받지 않는다. `text(f"...")`는 받아 버리므로 코드 리뷰에서 찾아야 한다.
- `IN`은 `bindparam("ids", expanding=True)`로 목록을 펼친다.
- 테이블과 컬럼 이름은 Parameter로 넘길 수 없다. 정렬 컬럼을 사용자가 고른다면 허용 목록에서 찾는다: `{"date": Order.id, "amount": Order.amount}[key]`.

## Event와 SQL 로그

SQL을 눈으로 보는 가장 쉬운 방법은 `create_engine(url, echo=True)`다.[^engine]

```text
INFO sqlalchemy.engine.Engine BEGIN (implicit)
INFO sqlalchemy.engine.Engine SELECT member.name FROM member WHERE member.id = ?
INFO sqlalchemy.engine.Engine [generated in 0.00012s] (1,)
INFO sqlalchemy.engine.Engine ROLLBACK
```

Parameter에 개인정보가 찍히므로 운영에서는 끄거나 `hide_parameters=True`를 준다. 표준 `logging`의 `sqlalchemy.engine`을 `INFO`로 올려도 같다. 풀은 `echo_pool="debug"`다.

**Event**는 정해진 순간에 내 함수를 부르는 기능이다.[^events] 쿼리 수를 세면 N+1을 테스트로 잡을 수 있다.

```python
queries = []

@event.listens_for(engine, "before_cursor_execute")
def count(conn, cursor, statement, parameters, context, executemany):
    queries.append(statement)
```

| Event | 쓰는 곳 |
|---|---|
| `before_cursor_execute` | 쿼리 세기, 시간 재기 |
| `connect` | 새 커넥션마다 `SET` 보내기 |
| `before_insert`, `before_update` | 수정자 채우기 |
| `do_orm_execute` | 모든 조회에 조건 붙이기(Soft Delete) |

비동기 Engine에는 `engine.sync_engine`에 건다. `before_update`는 `update()` 문장을 직접 보낼 때는 불리지 않는다. Event가 많아지면 동작이 코드에서 보이지 않으니 아껴 쓴다.

## Alembic Migration

**Alembic**은 Model의 변화를 버전 파일로 만들어 DB에 적용한다.[^alembic]

```bash
alembic init migrations                          # env.py에 target_metadata = Base.metadata
alembic revision --autogenerate -m "add status"
alembic upgrade head
alembic check                                    # Model과 DB가 다르면 실패. CI에 넣는다
```

**Autogenerate는 초안이다.** `name`을 `nickname`으로 바꾸고 돌리면 이렇게 나온다.

```python
def upgrade() -> None:
    op.add_column('member', sa.Column('nickname', sa.String(length=50), nullable=False))
    op.drop_column('member', 'name')
```

이대로 실행하면 이름이 모두 사라진다. `op.alter_column("member", "name", new_column_name="nickname")`으로 고친다.

| 찾는다 | 못 찾는다 |
|---|---|
| 테이블, 컬럼의 추가와 삭제 | 이름 변경(삭제 + 추가로 본다) |
| NULL 허용, 타입 변경 | 이름 없는 Constraint |
| 인덱스, Foreign Key | 데이터를 옮기는 일 |

`server_default` 변경은 옵션을 켜야 찾는다.[^autogen]

- `Base.metadata.create_all()`은 이미 있는 테이블을 고치지 않는다. 테스트용으로만 쓴다.
- 운영 중에 컬럼 이름을 바꿀 때는 추가 → 복사 → 코드 전환 → 삭제로 나눈다. 옛 코드와 새 코드가 함께 도는 시간이 있기 때문이다. [데이터 이관](../concepts/data-migration.md)에서 다룬다.
- 둘이 동시에 버전을 만들면 head가 둘이 된다. `alembic merge`로 합친다.
- worker가 여럿인 앱의 시작 코드에서 `upgrade`를 돌리지 않는다. 배포 단계에서 한 번만 돌린다.

## FastAPI와 함께 쓰기, 테스트

```python
engine = create_engine(settings.database_url, pool_pre_ping=True)
SessionLocal = sessionmaker(engine)

def get_session():
    with SessionLocal() as session:
        yield session

SessionDep = Annotated[Session, Depends(get_session)]

@app.post("/members")
def create_member(name: str, session: SessionDep):
    member = Member(name=name)
    session.add(member)
    session.commit()
    return {"id": member.id}
```

- commit은 Endpoint나 Service에서 한다. `yield` 뒤는 응답을 보낸 다음이라, 거기서 commit이 실패해도 사용자는 성공으로 안다.
- 동기 Session은 `def`, AsyncSession은 `async def`와 짝을 맞춘다. `async def` 안의 동기 쿼리는 Event Loop를 막는다.
- Streaming 응답에서는 Session이 끝까지 열려 있다. 필요한 것을 먼저 읽고 닫은 뒤 내보낸다.

테스트는 커넥션 하나로 바깥 트랜잭션을 열고, 끝나면 rollback한다. `join_transaction_mode="create_savepoint"`면 코드가 `commit()`해도 바깥 트랜잭션은 남는다.[^tx]

```python
@pytest.fixture
def client():
    with engine.connect() as conn:
        outer = conn.begin()

        def override():
            with Session(conn, join_transaction_mode="create_savepoint") as session:
                yield session

        app.dependency_overrides[get_session] = override
        yield TestClient(app)
        app.dependency_overrides.clear()
        outer.rollback()
```

운영과 **같은 종류의 DB**로 테스트한다. SQLite는 타입 검사, Lock, `ON CONFLICT`의 동작이 달라 통과한 테스트가 운영에서 깨진다. 컨테이너로 PostgreSQL을 띄우면 된다.

## 더 깊이

- **Hybrid Attribute**: Python과 SQL 양쪽에서 쓰는 계산 속성. [공식 문서](https://docs.sqlalchemy.org/en/21/orm/extensions/hybrid.html)
- **상속 매핑**: 한 테이블이나 여러 테이블에 하위 클래스를 담는다. [공식 문서](https://docs.sqlalchemy.org/en/21/orm/inheritance.html)
- **Custom Type**: `TypeDecorator`로 암호화 컬럼 같은 타입을 만든다. [공식 문서](https://docs.sqlalchemy.org/en/21/core/custom_types.html)
- **Window Function과 CTE**: `func.row_number().over(...)`, `.cte()`. [공식 문서](https://docs.sqlalchemy.org/en/21/tutorial/data_select.html)
- **Reflection**: 이미 있는 DB에서 Model을 읽어 온다. [공식 문서](https://docs.sqlalchemy.org/en/21/core/reflection.html)
- **격리 수준(Isolation Level)**: Engine이나 커넥션마다 바꾼다. [공식 문서](https://docs.sqlalchemy.org/en/21/core/connections.html)
- **1.4에서 2.0으로 옮기기**: `query()`와 자동 commit을 걷어 내는 순서. [공식 문서](https://docs.sqlalchemy.org/en/20/changelog/migration_20.html)

# 면접 질문

## Engine, Session, Connection Pool은 어떤 관계인가요?

Engine은 앱에 하나 있고 커넥션 풀을 갖는다. Session은 요청마다 만들고, 첫 쿼리를 보낼 때 풀에서 커넥션을 빌려 트랜잭션을 시작한다. `commit`, `rollback`, `close`를 하면 커넥션이 풀로 돌아간다.

그래서 Session을 요청마다 만들어도 비싸지 않다. 반대로 Engine을 요청마다 만들면 풀도 매번 새로 생겨 커넥션이 폭증한다.

## Session을 전역으로 하나 두면 왜 안 되나요?

Session은 트랜잭션 하나를 나타내는 상태 있는 객체다.[^session] 두 요청이 함께 쓰면 한쪽의 rollback이 다른 쪽의 저장까지 취소하고, 한쪽의 commit이 다른 쪽의 덜 끝난 변경까지 확정한다. 타이밍에 따라 `concurrent operations are not permitted` 오류로 드러난다.

스레드마다 Session 하나, asyncio Task마다 AsyncSession 하나가 규칙이다. `gather`로 쿼리를 나란히 보낼 때도 Task마다 따로 만든다.

## MissingGreenlet 오류는 왜 나고 어떻게 고치나요?

비동기 Session에서 `await` 없이 DB 조회가 필요해졌다는 뜻이다. 두 가지가 대부분이다. commit 뒤에 expire된 컬럼을 읽었거나, 미리 읽지 않은 관계를 읽었다.

`expire_on_commit=False`로 만들고, 관계는 쿼리에서 `selectinload`로 읽어 온다. 응답 Model이 관계를 읽다가 나는 경우가 많으니 Session이 열려 있을 때 변환한다.[^async] greenlet 패키지를 다시 설치하는 것은 답이 아니다.

## N+1 문제를 어떻게 찾고 고치나요?

목록을 읽은 뒤 반복문에서 관계를 읽을 때 생긴다. 쿼리 하나하나는 빨라 Slow Query Log에 남지 않는다. `echo=True`나 추적 도구에서 같은 모양의 쿼리가 줄지어 나오는지 본다. 테스트에서 쿼리 수를 세는 방법이 가장 확실하다.

to-many는 `selectinload`, to-one은 `joinedload`로 읽는다.[^loading] to-many에 `joinedload`를 쓰면 row가 불어난다. 새 코드에는 `raiseload`를 걸어 빠뜨리면 바로 오류가 나게 한다.

## "QueuePool limit reached" 오류가 났습니다. 풀을 늘리면 되나요?

먼저 커넥션을 오래 쥐는 곳을 찾는다. 닫지 않은 Session, 트랜잭션을 연 채 외부 API를 기다리는 코드, 느린 쿼리 순이다. 필요한 커넥션은 초당 요청 수에 쥐는 시간을 곱한 값이라, 쥐는 시간을 줄이는 효과가 가장 크다.

그래도 모자라면 늘리되 서버 수 × worker 수 × 풀 크기가 DB의 `max_connections` 안에 드는지 계산한다. 넘으면 PgBouncer 같은 풀러를 둔다.

# 최신 동향

- **SQLAlchemy 2.1 정식 출시**: 2.1.0이 2026년 9월 24일에 나왔고 Python 3.11 이상만 지원한다.[^pypi][^new21] 2.0은 Maintenance 상태로 계속 나온다.[^download]
- **올릴 때 걸리는 기본값**: `postgresql://`의 드라이버가 psycopg2에서 psycopg로 바뀌었고, `greenlet`은 `sqlalchemy[asyncio]`로 설치해야 한다. `text()`를 실행할 때도 autoflush가 일어난다.[^new21]
- **tstring()**: 2.1과 Python 3.14의 Template String을 함께 쓰면 f-string 같은 모양으로 안전한 SQL을 쓴다.[^new21]
- **타입 추론 개선**: 2.1은 Row의 컬럼 타입을 Type Checker가 바로 알게 했다.[^new21] `row.total`의 오타를 mypy가 잡기 쉬워진다. (추론)

# 이어지는 레슨

## 먼저

- [SQL](sql.md): JOIN, GROUP BY, 인덱스
- [Python](python.md): Event Loop와 Type Hint

## 다음

- [FastAPI](fastapi.md): `Depends`와 `yield`로 요청마다 Session을 만드는 곳
- [Pydantic](pydantic.md): ORM 객체를 응답 Model로 바꾸기
- [PostgreSQL](postgresql.md): Lock, 인덱스, 커넥션 한도
- [데이터 이관](../concepts/data-migration.md): 운영 중에 Schema를 바꾸는 순서

[^engine]: SQLAlchemy 2.1: Engine Configuration
[^pool]: SQLAlchemy 2.1: Connection Pooling
[^quick]: SQLAlchemy 2.1: ORM Quick Start
[^session]: SQLAlchemy 2.1: Session Basics
[^state]: SQLAlchemy 2.1: State Management
[^tx]: SQLAlchemy 2.1: Transactions and Connection Management
[^async]: SQLAlchemy 2.1: Asynchronous I/O (asyncio)
[^loading]: SQLAlchemy 2.1: Relationship Loading Techniques
[^cascade]: SQLAlchemy 2.1: Cascades
[^dml]: SQLAlchemy 2.1: ORM-Enabled INSERT, UPDATE, and DELETE
[^version]: SQLAlchemy 2.1: Configuring a Version Counter
[^events]: SQLAlchemy 2.1: ORM Events
[^new21]: SQLAlchemy: What's New in SQLAlchemy 2.1?
[^download]: SQLAlchemy: Library Releases
[^pypi]: PyPI: SQLAlchemy release history
[^alembic]: Alembic: Tutorial
[^autogen]: Alembic: Auto Generating Migrations
[^pg]: PostgreSQL: Connections and Authentication
