---
type: Concept
title: 중복 저장 막기
description: Double Submit과 race condition으로 같은 데이터가 두 번 저장되는 것을 in-flight flag, Unique Index, Idempotency Key로 막는 방법과 UPSERT, Lock, Outbox, 중복 정리까지.
tags: [database, concurrency, backend, http]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: duplicate-save.lesson.json
sources:
  - id: rfc9110
    resource: https://www.rfc-editor.org/rfc/rfc9110.html#name-409-conflict
    title: "RFC 9110: HTTP Semantics, 409 Conflict"
  - id: pg-unique
    resource: https://www.postgresql.org/docs/current/indexes-unique.html
    title: "PostgreSQL: Unique Indexes"
  - id: pg-partial
    resource: https://www.postgresql.org/docs/current/indexes-partial.html
    title: "PostgreSQL: Partial Indexes"
  - id: pg-check
    resource: https://www.postgresql.org/docs/current/index-unique-checks.html
    title: "PostgreSQL: Index Uniqueness Checks"
  - id: pg-iso
    resource: https://www.postgresql.org/docs/current/transaction-iso.html
    title: "PostgreSQL: Transaction Isolation"
  - id: pg-err
    resource: https://www.postgresql.org/docs/current/errcodes-appendix.html
    title: "PostgreSQL: Error Codes"
  - id: pg-lock
    resource: https://www.postgresql.org/docs/current/explicit-locking.html
    title: "PostgreSQL: Explicit Locking"
  - id: pg-insert
    resource: https://www.postgresql.org/docs/current/sql-insert.html
    title: "PostgreSQL: INSERT"
  - id: hibernate-flush
    resource: https://docs.hibernate.org/orm/current/userguide/html_single/#flushing
    title: "Hibernate ORM User Guide: Flushing"
  - id: jpa-flush
    resource: https://docs.spring.io/spring-data/jpa/docs/current/api/org/springframework/data/jpa/repository/JpaRepository.html
    title: "Spring Data JPA: JpaRepository"
  - id: idem-draft
    resource: https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/
    title: "IETF draft: The Idempotency-Key HTTP Header Field"
  - id: stripe-idem
    resource: https://docs.stripe.com/api/idempotent_requests
    title: "Stripe API: Idempotent requests"
  - id: pg19
    resource: https://www.postgresql.org/docs/19/release-19.html
    title: "PostgreSQL 19 Release Notes"
  - id: pg18
    resource: https://www.postgresql.org/docs/18/release-18.html
    title: "PostgreSQL 18 Release Notes"
  - id: idem-method
    resource: https://www.rfc-editor.org/rfc/rfc9110.html#name-idempotent-methods
    title: "RFC 9110: Idempotent Methods"
  - id: action
    resource: https://react.dev/reference/react/useActionState
    title: "React: useActionState"
  - id: debounce
    resource: https://developer.mozilla.org/en-US/docs/Glossary/Debounce
    title: "MDN: Debounce"
  - id: pg-create
    resource: https://www.postgresql.org/docs/current/sql-createindex.html
    title: "PostgreSQL: CREATE INDEX"
  - id: my-index
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/create-index.html
    title: "MySQL 8.4: CREATE INDEX"
  - id: my-upsert
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/insert-on-duplicate.html
    title: "MySQL 8.4: INSERT ... ON DUPLICATE KEY UPDATE"
  - id: hib-lock
    resource: https://docs.hibernate.org/orm/current/userguide/html_single/#locking
    title: "Hibernate ORM User Guide: Locking"
  - id: redis-lock
    resource: https://redis.io/docs/latest/develop/clients/patterns/distributed-locks/
    title: "Redis: Distributed Locks"
  - id: fencing
    resource: https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html
    title: "Martin Kleppmann: How to do distributed locking"
  - id: sqs
    resource: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html
    title: "Amazon SQS: at-least-once delivery"
  - id: sqs-fifo
    resource: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-exactly-once-processing.html
    title: "Amazon SQS: Exactly-once processing (FIFO)"
  - id: outbox
    resource: https://microservices.io/patterns/data/transactional-outbox.html
    title: "microservices.io: Transactional outbox"
  - id: consumer
    resource: https://microservices.io/patterns/communication-style/idempotent-consumer.html
    title: "microservices.io: Idempotent Consumer"
---

# 한 줄 정의

클라이언트에서 버튼을 막고 서버에서 미리 `SELECT`하더라도 동시 요청의 race condition에는 뚫리므로, 최종 보장은 데이터베이스의 Unique Index에 맡기고 위반을 409로 바꿔 돌려준다.

# 핵심 용어

- **Double Submit**: 같은 form이나 요청이 두 번 전송되는 것.
- **race condition**: 실행 순서나 타이밍에 따라 결과가 달라지는 상태.
- **check-then-act**: 확인한 뒤 실행하는 코드 패턴. 그 사이의 틈에 다른 요청이 끼어든다.
- **Unique Index**: 같은 값을 가진 row가 둘 있을 수 없게 데이터베이스가 지킨다.
- **Partial Unique Index**: `WHERE` 조건에 맞는 row끼리만 중복을 막는다.
- **UPSERT**: 없으면 `INSERT`, 있으면 `UPDATE`를 문장 하나로 하는 것.
- **멱등성(Idempotency)**: 여러 번 실행해도 한 번 실행한 것과 결과가 같은 성질.
- **Idempotency Key**: 요청마다 붙이는 고유한 값. 서버가 retry를 알아보는 데 쓴다.
- **at-least-once**: 메시지를 적어도 한 번 전달한다는 보장. 두 번 올 수 있다.

# 외워둘 숫자

- `409 Conflict`: 현재 상태와 충돌한 요청[^rfc9110]
- `23505`: PostgreSQL의 unique violation SQLSTATE 코드[^pg-err] · MySQL은 `1062 Duplicate entry`
- `40001`: serialization failure. 트랜잭션을 처음부터 retry한다[^pg-iso]
- PostgreSQL 기본 격리 수준: Read Committed[^pg-iso]
- Stripe API v1의 Idempotency Key 보관: 최소 24시간, 길이는 최대 255자[^stripe-idem]
- SQS FIFO queue의 deduplication 간격: 5분[^sqs-fifo]

# 전체 정리

## HTTP method와 멱등성

어떤 요청이 중복에 약한지는 method에서 먼저 갈린다. `GET`, `PUT`, `DELETE`는 여러 번 보내도 결과가 한 번과 같도록(idempotent) 정의되어 있고, `POST`는 아니다. 클라이언트와 proxy는 idempotent한 요청을 연결이 끊겼을 때 자동으로 다시 보낼 수 있다.[^idem-method]

| 설계 | 두 번 오면 | 언제 쓰나 |
|---|---|---|
| `POST /orders` | 주문이 두 개 | id를 서버가 정할 때. 방어가 필요하다 |
| `PUT /orders/A-1024` | 같은 주문을 덮어쓴다 | id를 클라이언트가 정할 수 있을 때 |
| `POST /orders/A-1024/cancel` | 이미 취소된 상태면 그대로 성공 | 상태 전이 |
| `PATCH {"qty": 3}` | 결과가 같다 | 값을 **지정**할 때 |
| `PATCH {"qtyDelta": 1}` | 두 번 더해진다 | 피한다. 꼭 필요하면 Idempotency Key |

가장 싼 방법은 **"더하기"를 "값 지정"으로 바꾸는 것**이다. 새 화면을 열 때 서버나 클라이언트가 주문 id(UUID)를 미리 만들고 그 id로 저장하면, 두 번 와도 PRIMARY KEY가 막아 준다.

멱등성은 응답이 똑같다는 뜻이 아니다. 서버의 **상태**가 같다는 뜻이다. `DELETE`의 첫 응답은 204, 두 번째는 404여도 idempotent하다.

## 클라이언트: disabled, in-flight flag, debounce

3단계에서 본 in-flight flag가 기본이다. 비슷한 방법과 헷갈리지 않게 나눠 둔다.

| 방법 | 하는 일 | 맞는 곳 |
|---|---|---|
| in-flight flag | 응답이 올 때까지 다음 호출을 무시한다 | 저장, 결제 |
| `disabled` + spinner | 누를 수 없다는 것을 보여준다 | flag와 함께 쓴다 |
| **debounce** | 입력이 멈춘 뒤 한 번만 부른다[^debounce] | 검색어 자동 완성 |
| throttle | 정한 간격에 한 번만 부른다 | scroll, resize |

저장 버튼에 debounce만 쓰면 부족하다. 0.3초 debounce를 걸어도 응답이 2초 걸리면 1초 뒤의 클릭이 통과한다. 저장은 **시간이 아니라 응답**을 기준으로 막는다.

React에서는 `useActionState`가 실행 중인지를 `isPending`으로 알려 준다.[^action]

```jsx
const [state, submitAction, isPending] = useActionState(saveOrder, null);
return (
  <form action={submitAction}>
    <button disabled={isPending}>저장</button>
  </form>
);
```

- 성공한 뒤에는 결과 화면으로 이동시킨다. 서버가 HTML form을 받는다면 303 redirect를 준다(**Post/Redirect/Get**). 새로고침으로 다시 전송되는 일을 막는다.
- HTTP client의 **자동 retry** 설정을 확인한다. `POST`까지 retry하면 사용자가 한 번 눌러도 두 번 간다.

## Unique Index 설계

먼저 "**무엇이 같으면 중복인가**"를 문장으로 쓰고, 그 문장을 그대로 인덱스로 옮긴다.

| 규칙 | 인덱스 |
|---|---|
| 회원마다 상품 하나에 리뷰 하나 | `UNIQUE (member_id, product_id)` |
| 대소문자가 달라도 같은 email | `UNIQUE INDEX (lower(email))` |
| 취소되지 않은 주문끼리만 | `UNIQUE INDEX (order_no) WHERE status <> 'CANCELED'` |

**NULL을 조심한다.** 기본으로 NULL끼리는 같다고 보지 않아서 여러 개가 들어간다. PostgreSQL에서는 `NULLS NOT DISTINCT`로 바꿀 수 있다.[^pg-unique] 막아야 하는 컬럼이면 `NOT NULL`을 함께 건다.

MySQL의 `CREATE INDEX`에는 `WHERE`가 없다. 대신 functional key part로, 조건에 맞을 때만 값이 생기게 한다.[^my-index]

```sql
CREATE UNIQUE INDEX ux_order_no
  ON orders ((CASE WHEN status <> 'CANCELED' THEN order_no END));
INSERT INTO orders (order_no, status)
  VALUES ('A-1024','CANCELED'), ('A-1024','CANCELED'), ('A-1024','PAID');
INSERT INTO orders (order_no, status) VALUES ('A-1024','PAID');
```

```text
ERROR 1062 (23000) at line 5: Duplicate entry 'A-1024' for key 'orders.ux_order_no'
```

`CANCELED`인 row는 값이 NULL이라 몇 개든 들어가고, 유효한 것은 하나만 들어간다.

공백, 전각 문자, 대소문자는 저장하기 전에 한 모양으로 맞춘다(normalize). 눈에 같아도 값이 다르면 Unique Index는 막지 못한다.

## UPSERT

"없으면 만들고, 있으면 고친다"를 `SELECT` 뒤 분기로 쓰면 race condition이 생긴다. **UPSERT**는 이것을 문장 하나로 끝낸다. 충돌을 판단할 Unique Index가 있어야 한다.[^pg-insert]

```sql
INSERT INTO orders (order_no, status) VALUES ('A-1024', 'SHIPPED')
ON CONFLICT (order_no) DO UPDATE SET status = EXCLUDED.status
RETURNING id, status;
```

```text
 id | status  
----+---------
  1 | SHIPPED
```

| | 충돌하면 | 조심할 것 |
|---|---|---|
| `ON CONFLICT DO NOTHING` | 아무것도 안 한다 | `RETURNING`이 **0 rows**다. id를 얻으려면 다시 `SELECT`한다 |
| `ON CONFLICT DO UPDATE` | 고친다 | 나중에 온 옛 데이터가 새 데이터를 덮을 수 있다 |
| MySQL `ON DUPLICATE KEY UPDATE`[^my-upsert] | 고친다 | 어느 key와 부딪쳤는지 고를 수 없다 |

UPSERT는 **같은 데이터를 다시 받는 일**(동기화, batch, 메시지 처리)에 맞다. 사용자가 새 주문을 만드는 화면에는 맞지 않는다. 남의 주문을 조용히 덮어쓰기 때문이다. 그때는 오류를 409로 바꾼다.

문법의 차이는 [PostgreSQL](../entities/postgresql.md)과 [MySQL](../entities/mysql.md), 여러 row를 한꺼번에 넣는 법은 [SQLAlchemy](../entities/sqlalchemy.md)에 있다.

## Lock과 Isolation Level

이미 있는 row를 둘이 동시에 고치면 중복이 아니라 **Lost Update**가 생긴다. 막는 방법은 셋이다.

| 방법 | 동작 | 맞는 곳 |
|---|---|---|
| atomic `UPDATE` | `SET qty = qty - 1 WHERE qty > 0` | 식 하나로 끝날 때. 먼저 고려한다 |
| **Optimistic Lock** | `version`을 비교해 달라졌으면 실패 | 충돌이 드물 때, 사람이 편집하는 화면 |
| **Pessimistic Lock** | `SELECT ... FOR UPDATE`로 먼저 잠근다 | 충돌이 잦고 짧은 트랜잭션 |

```sql
UPDATE stock SET qty = qty - 1, version = version + 1
WHERE id = 1 AND version = 1;   -- 둘이 같은 version 1을 읽고 실행한다
```

```text
UPDATE 1
UPDATE 0
```

두 번째의 `0`이 "누가 먼저 고쳤다"는 신호다. 이 숫자를 확인하지 않으면 조용히 사라진다. JPA는 `@Version`이 이 확인을 대신한다.[^hib-lock]

**SERIALIZABLE**로 올리면 check-then-act도 안전해진다. 같은 번호를 확인하고 넣는 트랜잭션 둘을 동시에 돌리면 하나가 실패한다.

```text
ERROR:  could not serialize access due to read/write dependencies among transactions
```

대신 애플리케이션이 `40001`을 받아 트랜잭션 전체를 retry해야 한다.[^pg-iso] 중복 하나를 막으려고 올릴 일은 아니다. Unique Index가 더 싸고 확실하다. 격리 수준은 [SQL](../entities/sql.md)에서 다룬다.

## Distributed Lock

서버가 여러 대일 때 "한 번에 하나만 실행"을 보장하는 lock이다. 외부 API 호출처럼 **DB constraint로 막을 수 없는 작업**에 쓴다.

```text
SET lock:order:A-1024 <random> NX PX 30000
```

`NX`는 없을 때만, `PX`는 30초 뒤 자동으로 풀리게 한다. 풀 때는 **내가 넣은 random 값일 때만** 지운다. 그러지 않으면 남의 lock을 지운다.[^redis-lock]

한계를 알고 써야 한다. GC나 네트워크 때문에 30초를 넘기면 lock은 풀리고, 두 서버가 함께 실행한다. Redis replication이 비동기라서 failover 때도 같은 일이 생긴다.[^redis-lock] 진짜로 막으려면 lock을 얻을 때마다 커지는 번호 **fencing token**을 받고, 저장하는 쪽이 옛 번호를 거절해야 한다.[^fencing]

| 필요한 것 | 고를 것 |
|---|---|
| 같은 데이터가 두 번 저장되지 않게 | Unique Index. Distributed Lock은 필요 없다 |
| 같은 계산을 두 번 하지 않게 (낭비를 줄임) | Redis lock |
| DB만 쓰는 환경에서 작업 하나만 | PostgreSQL **advisory lock**[^pg-lock] |
| 두 번 실행되면 사고 | lock + fencing token이나 Idempotency Key |

Distributed Lock은 **효율**을 위한 것이고 정확성은 DB가 맡는다고 생각하면 안전하다. 명령은 [Redis](../entities/redis.md)에 있다.

## Idempotency-Key 구현

9단계의 원리를 table로 옮기면 이렇다.

```sql
CREATE TABLE idempotency_key (
  key           text PRIMARY KEY,
  request_hash  text NOT NULL,
  status        text NOT NULL DEFAULT 'IN_PROGRESS',
  response_code int,
  response_body jsonb,
  created_at    timestamptz NOT NULL DEFAULT now()
);
INSERT INTO idempotency_key (key, request_hash)
VALUES ('8e03978e', 'c1a9') ON CONFLICT (key) DO NOTHING;
```

처음이면 `INSERT 0 1`, 이미 있으면 `INSERT 0 0`이다. **먼저 `INSERT`하고 결과로 갈라지는 것**이 핵심이다. `SELECT`로 확인하면 여기서도 check-then-act가 된다.

| 상황 | 응답 (IETF 초안)[^idem-draft] |
|---|---|
| 처음 온 key | 실행하고 응답을 저장한다 |
| 끝난 요청의 retry | 저장한 결과를 준다 |
| 처음 요청이 아직 실행 중 | 409 |
| 같은 key인데 본문이 다르다 | 422 |
| 필수인데 key가 없다 | 400 |

- key는 클라이언트가 **작업마다 하나** 만든다(UUID). 전송할 때마다 새로 만들면 소용이 없다.
- key에 사용자 id를 묶어 저장한다. 남의 key로 남의 응답을 받는 일을 막는다.
- 실행 중에 서버가 죽으면 `IN_PROGRESS`가 남는다. 오래된 것을 정리하는 규칙이 필요하다.
- 업무 데이터와 key를 **같은 트랜잭션**에 넣으면 둘이 어긋나지 않는다. 외부 결제사를 부른다면 그쪽에도 같은 key를 넘긴다.
- 보관 기간을 정해 문서에 적는다. Stripe v1은 최소 24시간 뒤에 지우고, 500 응답도 저장해 그대로 돌려준다.[^stripe-idem]

## 메시지 중복: at-least-once, Outbox, Idempotent Consumer

메시지 큐는 대개 **at-least-once**다. consumer가 처리한 뒤 확인(ack)을 보내기 전에 죽으면 같은 메시지가 또 온다. SQS standard queue 문서도 같은 메시지가 다시 올 수 있으니 애플리케이션을 idempotent하게 만들라고 한다.[^sqs]

받는 쪽은 **Idempotent Consumer**로 만든다. 처리한 메시지 id를 업무 데이터와 같은 트랜잭션에 적는다.[^consumer]

```sql
BEGIN;
INSERT INTO processed_message VALUES ('m-1') ON CONFLICT DO NOTHING;
-- INSERT 0 0이면 이미 처리했다. 아래를 건너뛴다
UPDATE stock SET qty = qty - 1 WHERE id = 1;
COMMIT;
```

보내는 쪽에는 **dual write** 문제가 있다. DB에 저장하고 메시지를 보내는 사이에 죽으면 하나만 남는다.

| 순서 | 사이에 죽으면 |
|---|---|
| 저장 → 발행 | 주문은 있는데 메시지가 없다 |
| 발행 → 저장 | 메시지는 갔는데 주문이 없다 |
| **Transactional Outbox** | 주문과 메시지를 한 트랜잭션으로 저장하고, 따로 도는 relay가 발행한다 |

Outbox의 relay도 두 번 발행할 수 있다.[^outbox] 그래서 Idempotent Consumer와 짝으로 쓴다. SQS FIFO queue가 막아 주는 것도 5분 안에 **다시 보낸** 메시지다.[^sqs-fifo] exactly-once의 뜻은 [배치 처리](batch-processing.md)에서 다룬다.

## 이미 생긴 중복 정리와 테스트

중복이 있으면 Unique Index가 만들어지지 않는다. 순서는 **세기 → 남길 것 정하기 → 지우기 → 인덱스**다.

```sql
SELECT order_no, count(*) FROM orders
GROUP BY order_no HAVING count(*) > 1;

DELETE FROM orders WHERE id IN (
  SELECT id FROM (
    SELECT id, row_number() OVER (PARTITION BY order_no ORDER BY id) AS n
    FROM orders) t
  WHERE n > 1);

CREATE UNIQUE INDEX CONCURRENTLY ux_order_no ON orders (order_no);
```

- 지우기 전에 백업 table로 복사한다. 결제나 배송이 **어느 row에 연결됐는지** 먼저 보고 남길 것을 정한다. foreign key는 남길 row로 옮긴다.
- 새 중복이 계속 들어오면 끝나지 않는다. 애플리케이션 방어를 먼저 배포한다.
- `CONCURRENTLY`는 쓰기를 막지 않는다. 도중에 중복을 만나면 실패하고 `INVALID` 인덱스가 남으니 지우고 다시 만든다.[^pg-create]

테스트는 **동시에** 보내야 한다. 차례로 두 번 보내면 `SELECT` 확인만으로도 통과한다. 확인과 `INSERT` 사이에 0.1초를 둔 함수를 PostgreSQL 17에서 동시에 20번 불러 봤다.

| 방법 | 저장된 row |
|---|---|
| `SELECT` 후 `INSERT` | 12 (돌릴 때마다 다르다) |
| Unique Index + `ON CONFLICT DO NOTHING` | 1 |

```bash
for i in $(seq 20); do
  curl -s -o /dev/null -w '%{http_code}\n' -X POST localhost:8080/orders \
    -H 'Content-Type: application/json' -d '{"orderNo":"A-1024"}' &
done | sort | uniq -c
```

201이 1개, 409가 19개면 된다. 500이 섞이면 exception 변환이 빠진 것이다.

## 더 깊이

- **Exclusion Constraint**: 같은 값이 아니라 겹치는 기간을 막는다. [PostgreSQL 문서](https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-EXCLUSION)
- **Deferrable Constraint**: unique 확인을 커밋 때로 미룬다. 순번을 서로 바꿀 때 쓴다. [PostgreSQL 문서](https://www.postgresql.org/docs/current/sql-set-constraints.html)
- **Stripe의 설계 글**: Idempotency Key와 retry, backoff를 함께 설명한다. [Stripe 블로그](https://stripe.com/blog/idempotency)
- **조건부 요청**: `ETag`와 `If-Match`로 HTTP에서 Optimistic Lock을 한다. [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#name-if-match)

# 면접 질문

## 중복 저장을 어떻게 막나요?

layer로 나눠 막는다.

1. 클라이언트에서 누르는 즉시 in-flight flag를 켜서 Double Submit을 막는다.
2. 서버에서 `INSERT` 전에 `SELECT`해 "이미 사용 중"이라고 안내한다.
3. 데이터베이스의 Unique Index가 최종으로 보장한다.

1번은 다른 탭과 다른 사용자를 막지 못하고, 2번은 동시에 온 요청의 race condition에 뚫린다. 3번만이 보장이고, 1·2번은 편의와 안내를 위해 둔다.

## 저장 전에 조회하는데 왜 중복이 생기나요?

`SELECT`와 `INSERT` 사이에 틈이 있기 때문이다(check-then-act). 두 요청이 동시에 `SELECT`하면 둘 다 0건을 본다. 서로의 `INSERT`가 아직 커밋되지 않아 보이지 않는다.

트랜잭션으로 묶어도 해결되지 않는다. PostgreSQL의 기본 격리 수준인 Read Committed에서는 커밋되지 않은 row가 `SELECT`에 나오지 않는다.[^pg-iso]

Unique Index는 다르다. 두 번째 `INSERT`가 첫 번째 트랜잭션의 끝을 기다렸다가, 커밋되면 unique violation을 받는다.[^pg-check]

## Unique 위반 exception을 try/catch로 잡았는데 안 잡힙니다. 왜일까요?

JPA에서 `save()`를 불러도 `INSERT`가 바로 나가지 않을 수 있기 때문이다. Hibernate는 변경을 모아 두었다가 기본적으로 커밋 전에 flush한다.[^hibernate-flush] 그러면 exception이 메서드가 끝난 뒤, `try/catch` 밖에서 난다.

`saveAndFlush()`로 그 자리에서 보내면 잡을 수 있다.[^jpa-flush] 또는 `@RestControllerAdvice` 같은 전역 exception handler에서 `DataIntegrityViolationException`을 409로 바꾼다.

예외도 있다. PRIMARY KEY를 IDENTITY로 만들면 `INSERT`가 바로 나간다.[^hibernate-flush] "exception이 메서드 밖에서 난다"는 부분은 문서의 두 사실(커밋 때 flush, 트랜잭션이 메서드를 감쌈)을 이어서 낸 결론이다.

## Lock으로 막으면 안 되나요?

`SELECT ... FOR UPDATE`는 조회된 row를 잠근다.[^pg-lock] 새로 넣는 경우에는 잠글 row가 아직 없어서 그것만으로는 중복을 막지 못한다.

Pessimistic Lock은 이미 있는 row를 고칠 때 맞다. 예를 들어 재고를 읽고 하나 빼서 저장하는 경우다. 새로 넣는 중복에는 Unique Index를 쓴다.

## 결제 API에 retry가 와도 한 번만 결제되게 하려면?

클라이언트가 작업마다 Idempotency Key를 만들어 header에 싣고, retry할 때는 **같은 key**를 보낸다. 서버는 key와 처음 응답을 저장해 두고, 같은 key가 오면 다시 결제하지 않고 저장한 응답을 준다.

key 자체의 중복도 Unique Index로 막아야 한다. 같은 key가 동시에 두 번 올 수 있기 때문이다. 단점은 저장소와 만료 정책이 필요하다는 점이다. 그래서 두 번 실행되면 위험한 API에만 쓴다.

## 메시지 큐에서 같은 메시지가 두 번 오면요?

온다고 보고 만든다. 대부분의 큐는 at-least-once라서 ack 전에 consumer가 죽으면 다시 온다.[^sqs] 처리한 메시지 id를 업무 데이터와 같은 트랜잭션에 기록하고, 이미 있으면 건너뛰는 Idempotent Consumer로 만든다.[^consumer]

보내는 쪽은 Transactional Outbox로 DB 저장과 발행이 어긋나지 않게 한다.

# 최신 동향

- **PostgreSQL 19 (2026년 11월)**: `INSERT ... ON CONFLICT DO SELECT ... RETURNING`이 추가됐다.[^pg19] 충돌하면 이미 있는 row를 돌려준다. "없으면 만들고 있으면 가져오기"를 한 문장으로 쓸 수 있다.[^pg-insert]
- **PostgreSQL 18 (2025년 9월)**: 기간이 겹치지 않게 하는 temporal constraint `WITHOUT OVERLAPS`가 추가됐다.[^pg18] 회의실 예약처럼 "같은 값"이 아니라 "겹치는 시간"을 막을 때 쓴다.
- **Idempotency-Key header 표준화**: 여러 결제 API가 쓰는 이 header는 아직 IETF 초안이다. 2026년 11월에 draft-09가 나왔다.[^idem-draft] 초안은 같은 key에 다른 payload가 오면 422, 처음 요청이 아직 처리 중이면 409를 권한다.
- **Redis 8.4**: lock을 풀 때 값을 비교하고 지우는 일을 Lua Script 없이 `DELEX key IFEQ value` 한 명령으로 한다.[^redis-lock]

# 이어지는 레슨

## 먼저

- [요청 한 번의 여정](request-journey.md): 저장 요청이 Service와 데이터베이스까지 가는 경로

## 다음

- [데이터베이스 락](database-lock.md): 있는 row를 동시에 고칠 때 막는 방법
- [트랜잭션과 격리 수준](transaction.md): 커밋 전 데이터가 보이지 않는 이유
- [데이터 이관](data-migration.md): 여러 번 실행해도 안전한 스크립트, 같은 멱등성의 다른 쓰임
- [배치 처리](batch-processing.md): 다시 돌려도 한 번만 들어가는 batch job
- [PostgreSQL](../entities/postgresql.md): Unique Index, UPSERT, Lock이 안에서 도는 방법
- [Redis](../entities/redis.md): Distributed Lock과 atomic command
- [JPA와 Hibernate](../entities/jpa-hibernate.md): `@Version`으로 Lost Update를 막는 방법
- [WebClient와 WebFlux](../entities/webclient.md): timeout 뒤 retry가 중복 저장을 만드는 과정
- [React](../entities/react.md): 저장 버튼을 두 번 누르는 화면 쪽 이야기
- [TanStack Query와 Zustand](../entities/tanstack-query-zustand.md): mutation retry가 중복 저장을 만드는 경우

[^rfc9110]: RFC 9110, HTTP Semantics
[^pg-unique]: PostgreSQL, Unique Indexes
[^pg-partial]: PostgreSQL, Partial Indexes
[^pg-check]: PostgreSQL, Index Uniqueness Checks
[^pg-iso]: PostgreSQL, Transaction Isolation
[^pg-err]: PostgreSQL, Error Codes
[^pg-lock]: PostgreSQL, Explicit Locking
[^pg-insert]: PostgreSQL, INSERT
[^hibernate-flush]: Hibernate ORM User Guide, Flushing
[^jpa-flush]: Spring Data JPA, JpaRepository
[^idem-draft]: IETF httpapi WG, draft-09
[^stripe-idem]: Stripe API v1 reference
[^pg19]: PostgreSQL 19 Release Notes, 2026-11-19
[^pg18]: PostgreSQL 18 Release Notes, 2025-09-25
[^idem-method]: RFC 9110: Idempotent Methods
[^action]: React: useActionState
[^debounce]: MDN: Debounce
[^pg-create]: PostgreSQL: CREATE INDEX
[^my-index]: MySQL 8.4: CREATE INDEX
[^my-upsert]: MySQL 8.4: INSERT ... ON DUPLICATE KEY UPDATE
[^hib-lock]: Hibernate ORM User Guide: Locking
[^redis-lock]: Redis: Distributed Locks
[^fencing]: Martin Kleppmann: How to do distributed locking
[^sqs]: Amazon SQS: at-least-once delivery
[^sqs-fifo]: Amazon SQS: Exactly-once processing (FIFO)
[^outbox]: microservices.io: Transactional outbox
[^consumer]: microservices.io: Idempotent Consumer
