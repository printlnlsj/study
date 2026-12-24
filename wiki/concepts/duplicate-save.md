---
type: Concept
title: 중복 저장 막기
description: 두 번 클릭과 동시 요청으로 같은 데이터가 두 번 저장되는 것을 화면, 서버, 데이터베이스의 층으로 막는 방법.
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
---

# 한 줄 정의

화면에서 버튼을 잠그고 서버에서 미리 조회하더라도 동시 요청은 뚫리므로, 최종 보장은 데이터베이스의 유니크 인덱스에 맡기고 위반을 409로 바꿔 돌려준다.

# 핵심 용어

- **경쟁 조건(Race Condition)**: 실행 순서나 타이밍에 따라 결과가 달라지는 상태.
- **check-then-act**: 확인한 뒤 실행하는 코드 모양. 그 사이의 틈에 다른 요청이 끼어든다.
- **유니크 인덱스(Unique Index)**: 같은 값을 가진 행이 둘 있을 수 없게 데이터베이스가 지킨다.
- **부분 유니크 인덱스(Partial Unique Index)**: 조건에 맞는 행끼리만 중복을 막는다.
- **멱등성(Idempotency)**: 여러 번 실행해도 한 번 실행한 것과 결과가 같은 성질.
- **멱등 키(Idempotency Key)**: 요청마다 붙이는 고유한 값. 서버가 재전송을 알아보는 데 쓴다.

# 외워둘 숫자

- `409 Conflict`: 현재 상태와 충돌한 요청[^rfc9110]
- `23505`: PostgreSQL의 유니크 위반 코드 (unique_violation)[^pg-err]
- PostgreSQL 기본 격리 수준: Read Committed[^pg-iso]
- Stripe API v1의 멱등 키 보관: 최소 24시간[^stripe-idem]

# 면접 질문

## 중복 저장을 어떻게 막나요?

층으로 나눠 막는다.

1. 화면에서 누르는 즉시 전송 중 표시를 켜서 두 번 클릭을 막는다.
2. 서버에서 저장 전에 조회해 "이미 사용 중"이라고 안내한다.
3. 데이터베이스의 유니크 인덱스가 최종으로 보장한다.

1번은 다른 탭과 다른 사용자를 막지 못하고, 2번은 동시에 온 요청에 뚫린다. 3번만이 보장이고, 1·2번은 편의와 안내를 위해 둔다.

## 저장 전에 조회하는데 왜 중복이 생기나요?

조회와 저장 사이에 틈이 있기 때문이다. 두 요청이 동시에 조회하면 둘 다 0건을 본다. 서로의 저장이 아직 커밋되지 않아 보이지 않는다.

트랜잭션으로 묶어도 해결되지 않는다. PostgreSQL의 기본 격리 수준인 Read Committed에서는 커밋되지 않은 행이 조회에 나오지 않는다.[^pg-iso]

유니크 인덱스는 다르다. 두 번째 삽입이 첫 번째 트랜잭션의 끝을 기다렸다가, 커밋되면 오류를 받는다.[^pg-check]

## 유니크 위반 예외를 try/catch로 잡았는데 안 잡힙니다. 왜일까요?

JPA에서 `save()`를 불러도 INSERT가 바로 나가지 않을 수 있기 때문이다. Hibernate는 변경을 모아 두었다가 기본적으로 커밋 전에 보낸다.[^hibernate-flush] 그러면 예외가 메서드가 끝난 뒤, `try/catch` 밖에서 난다.

`saveAndFlush()`로 그 자리에서 보내면 잡을 수 있다.[^jpa-flush] 또는 전역 예외 처리기에서 무결성 위반을 한꺼번에 409로 바꾼다.

예외도 있다. 기본 키를 IDENTITY로 만들면 INSERT가 바로 나간다.[^hibernate-flush] "예외가 메서드 밖에서 난다"는 부분은 문서의 두 사실(커밋 때 보냄, 트랜잭션이 메서드를 감쌈)을 이어서 낸 결론이다.

## 락으로 막으면 안 되나요?

`SELECT ... FOR UPDATE`는 조회된 행을 잠근다.[^pg-lock] 새로 넣는 경우에는 잠글 행이 아직 없어서 그것만으로는 중복을 막지 못한다.

락은 이미 있는 행을 고칠 때 맞다. 예를 들어 재고를 읽고 하나 빼서 저장하는 경우다. 새로 넣는 중복에는 유니크 인덱스를 쓴다.

## 결제 API에서 재시도가 와도 한 번만 결제되게 하려면?

클라이언트가 요청마다 멱등 키를 만들어 헤더에 싣고, 재시도할 때는 **같은 키**를 보낸다. 서버는 키와 처음 응답을 저장해 두고, 같은 키가 오면 다시 결제하지 않고 저장한 응답을 준다.

키 자체의 중복도 유니크 인덱스로 막아야 한다. 같은 키가 동시에 두 번 올 수 있기 때문이다. 단점은 저장소와 만료 정책이 필요하다는 점이다. 그래서 두 번 실행되면 위험한 API에만 쓴다.

# 최신 동향

- **PostgreSQL 19 (2026년 11월)**: `INSERT ... ON CONFLICT DO SELECT ... RETURNING`이 추가됐다.[^pg19] 충돌하면 이미 있는 행을 돌려준다. "없으면 만들고 있으면 가져오기"를 한 문장으로 쓸 수 있다.[^pg-insert]
- **PostgreSQL 18 (2025년 9월)**: 기간이 겹치지 않게 하는 제약 `WITHOUT OVERLAPS`가 추가됐다.[^pg18] 회의실 예약처럼 "같은 값"이 아니라 "겹치는 시간"을 막을 때 쓴다.
- **Idempotency-Key 헤더 표준화**: 여러 결제 API가 쓰는 이 헤더는 아직 IETF 초안이다. 2026년 11월에 9번째 판이 나왔다.[^idem-draft] 초안은 같은 키에 다른 내용이 오면 422, 처음 요청이 아직 처리 중이면 409를 권한다.

# 이어지는 레슨

## 먼저

- [요청 한 번의 여정](request-journey.md): 저장 요청이 서비스와 데이터베이스까지 가는 길

## 다음

- [데이터베이스 락](database-lock.md): 있는 행을 동시에 고칠 때 막는 방법
- [트랜잭션과 격리 수준](transaction.md): 커밋 전 데이터가 보이지 않는 이유
- [데이터 이관](data-migration.md): 여러 번 실행해도 안전한 스크립트, 같은 멱등성의 다른 쓰임
- [배치 처리](batch-processing.md): 다시 돌려도 한 번만 들어가는 밤 작업
- [Redis](../entities/redis.md): 분산 락과 한 번에 끝나는 명령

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
