---
type: Concept
title: 데이터 이관
description: 옛 시스템의 데이터를 새 데이터베이스로 옮기면서 조용히 빠지는 데이터를 찾아내고, 여러 번 돌려도 안전하게 만드는 방법.
tags: [database, migration, operations]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: data-migration.lesson.json
sources:
  - id: pg-insert
    resource: https://www.postgresql.org/docs/current/sql-insert.html
    title: "PostgreSQL: INSERT"
  - id: pg-diag
    resource: https://www.postgresql.org/docs/current/plpgsql-statements.html
    title: "PostgreSQL: PL/pgSQL Basic Statements, GET DIAGNOSTICS"
  - id: uax15
    resource: https://www.unicode.org/reports/tr15/
    title: "Unicode UAX #15: Unicode Normalization Forms"
  - id: unicode-faq
    resource: https://www.unicode.org/faq/normalization.html
    title: "Unicode FAQ: Normalization"
  - id: apfs
    resource: https://developer.apple.com/library/archive/documentation/FileManagement/Conceptual/APFS_Guide/FAQ/FAQ.html
    title: "Apple: APFS Guide FAQ"
  - id: pg-collation
    resource: https://www.postgresql.org/docs/current/collation.html
    title: "PostgreSQL: Collation Support"
  - id: pg-string
    resource: https://www.postgresql.org/docs/current/functions-string.html
    title: "PostgreSQL: String Functions, normalize"
  - id: pg13
    resource: https://www.postgresql.org/docs/13/release-13.html
    title: "PostgreSQL 13 Release Notes"
  - id: pg-ddl
    resource: https://wiki.postgresql.org/wiki/Transactional_DDL_in_PostgreSQL:_A_Competitive_Analysis
    title: "PostgreSQL Wiki: Transactional DDL"
  - id: flyway-tx
    resource: https://documentation.red-gate.com/flyway/flyway-concepts/migrations/migration-transaction-handling
    title: "Flyway: Migration transaction handling"
  - id: flyway-history
    resource: https://documentation.red-gate.com/fd/flyway-schema-history-table-273973417.html
    title: "Flyway: Schema history table"
  - id: strangler
    resource: https://martinfowler.com/bliki/StranglerFigApplication.html
    title: "Martin Fowler: Strangler Fig"
  - id: parallel
    resource: https://martinfowler.com/bliki/ParallelChange.html
    title: "Martin Fowler: Parallel Change"
  - id: liquibase5
    resource: https://www.liquibase.com/blog/liquibase-community-for-the-future-fsl
    title: "Liquibase: Community 라이선스 변경 (FSL)"
  - id: pg-copy
    resource: https://www.postgresql.org/docs/current/sql-copy.html
    title: "PostgreSQL: COPY"
  - id: pg19
    resource: https://www.postgresql.org/docs/19/release-19.html
    title: "PostgreSQL 19 Release Notes"
  - id: pg-createsub
    resource: https://www.postgresql.org/docs/current/app-pgcreatesubscriber.html
    title: "PostgreSQL: pg_createsubscriber"
---

# 한 줄 정의

데이터 이관은 추출·변환·적재로 옮긴 뒤 원본과 대사해 빠진 데이터를 찾고, 몇 번을 다시 돌려도 결과가 같게 만드는 일이다.

# 핵심 용어

- **ETL(Extract, Transform, Load)**: 추출, 변환, 적재의 세 단계로 데이터를 옮기는 방식.
- **대사(Reconciliation)**: 옛 데이터와 새 데이터를 맞대어 빠지거나 다른 것을 찾는 일.
- **NFC / NFD**: 한글을 합친 모양으로 적는 방식과 풀어서 적는 방식. 눈에는 같고 바이트는 다르다.
- **멱등성(Idempotency)**: 여러 번 실행해도 한 번 실행한 것과 결과가 같은 성질.
- **적용 기록표(Schema History Table)**: 어떤 변경 스크립트를 실행했는지 DB 안에 적어 두는 표.
- **컷오버(Cutover)**: 옛 시스템에서 새 시스템으로 바꾸는 순간.

# 외워둘 숫자

- "한글"은 UTF-8로 NFC면 6바이트, NFD면 18바이트다. 직접 계산한 값이다.
- PostgreSQL의 `normalize()`는 13 버전부터 있다.[^pg13]
- `INSERT` 결과의 마지막 숫자가 실제로 들어간 행 수다.[^pg-insert]
- Flyway의 기록표 이름: `flyway_schema_history`[^flyway-history]

# 면접 질문

## 데이터 이관에서 가장 조심한 점은 무엇인가요?

오류 없이 빠지는 데이터다. `INSERT ... SELECT`는 조건에 맞는 행이 없으면 0행을 넣고 정상으로 끝난다. 스크립트는 성공했다고 하는데 데이터가 없다.

그래서 적재 직후에 원본의 키 목록과 새 DB의 키 목록을 맞대는 대사를 넣고, 하나라도 빠지면 실패로 끝나게 한다. 원인마다 검사를 붙이는 대신, 원인이 무엇이든 걸리는 자리를 하나 두는 것이다.

## 건수가 같으면 제대로 옮겨진 것 아닌가요?

아니다. 한 건이 빠지고 다른 한 건이 두 번 들어가면 건수는 같다. 키 목록을 비교해야 한다. 값이 깨진 경우도 있으므로 금액 합계나 날짜의 최솟값·최댓값, 글자 깨짐도 함께 본다.

## 한글 파일명이나 코드가 똑같은데 조회가 안 됩니다. 원인은?

유니코드 정규화가 다를 수 있다. "한"을 한 글자로 적으면 NFC, 자모로 풀어 적으면 NFD다. 화면에는 똑같이 보이지만 바이트가 다르고, PostgreSQL의 기본 비교는 바이트가 같아야 같다고 본다.[^pg-collation]

macOS에서 만든 파일 이름에서 자주 생긴다. 파일 시스템인 APFS는 받은 이름을 그대로 보관하지만[^apfs], Finder는 이름을 풀어서 쓴다.[^unicode-faq] 해결은 데이터가 들어오는 입구에서 NFC로 통일하는 것이다.

## 이관 스크립트를 두 번 실행하면 어떻게 되나요?

두 번 실행해도 결과가 같게 만들어야 한다. 이미 있으면 건너뛰거나, 지우고 다시 넣거나, 실행 여부를 기록표에 남긴다.

한 묶음은 트랜잭션으로 감싸 중간에 멈추면 전부 취소되게 한다. PostgreSQL은 테이블 만들기 같은 구조 변경도 되돌릴 수 있지만[^pg-ddl], MySQL은 구조 변경 앞뒤에서 자동으로 커밋한다.[^flyway-tx]

## 한 번에 옮기는 것과 조금씩 옮기는 것 중 무엇을 고르나요?

멈출 수 있는 시간이 기준이다. 밤에 몇 시간 멈출 수 있으면 한 번에 옮긴다. 두 시스템의 데이터를 맞추는 일이 없어 단순하다.

멈출 수 없으면 조금씩 옮긴다. 기능 단위로 새 시스템에 넘기는 스트랭글러 패턴이나, 새 구조를 더하고 옮긴 뒤 옛 구조를 지우는 확장·축소를 쓴다.[^parallel] 대신 옮기는 동안 두 곳의 데이터를 계속 맞춰야 한다.

어느 쪽이든 되돌릴 기준과 시한을 미리 정한다.

# 최신 동향

- **COPY의 오류 처리**: PostgreSQL 17부터 대량으로 넣다가 형식이 틀린 행을 건너뛸 수 있고, 18에서 건너뛸 최대 개수(`REJECT_LIMIT`)가, 19에서 틀린 값을 NULL로 넣는 선택지가 생겼다.[^pg19] 개수 제한 없이 건너뛰면 틀린 행이 모두 조용히 빠지므로[^pg-copy] 대사가 더 중요해진다. 마지막 말은 이 레슨의 의견이다.
- **멈추는 시간 줄이기**: PostgreSQL 17의 `pg_createsubscriber`는 복제본 서버를 논리 복제 대상으로 바꿔 준다. 처음 데이터를 다시 복사하지 않아도 되고 `--dry-run`으로 미리 확인할 수 있다.[^pg-createsub]
- **Liquibase 라이선스 변경 (2025년 9월)**: 5.0부터 Community 판이 Functional Source License로 바뀌었다. 각 버전은 2년 뒤 Apache 2.0이 된다.[^liquibase5] 도구를 고를 때 라이선스를 확인할 이유가 하나 늘었다.

# 이어지는 레슨

## 먼저

- [중복 저장 막기](duplicate-save.md): 같은 데이터가 두 번 들어가는 것을 막는 원리

## 다음

- [트랜잭션과 격리 수준](transaction.md): 중간에 멈추면 전부 취소되는 원리
- [대량 쓰기](batch-insert.md): 많은 행을 빠르게 넣는 방법
- [배치 처리](batch-processing.md): 한 번이 아니라 매일 도는 이관, 실패를 가두는 방법
- [라이브러리 교체](library-replacement.md): 데이터가 아니라 코드를 조금씩 바꾸는 방법

[^pg-insert]: PostgreSQL, INSERT
[^pg-diag]: PostgreSQL, PL/pgSQL Basic Statements
[^uax15]: Unicode Standard Annex #15
[^unicode-faq]: Unicode FAQ, Normalization
[^apfs]: Apple, APFS Guide FAQ
[^pg-collation]: PostgreSQL, Collation Support
[^pg-string]: PostgreSQL, String Functions
[^pg13]: PostgreSQL 13 Release Notes
[^pg-ddl]: PostgreSQL Wiki, Transactional DDL
[^flyway-tx]: Flyway, Migration transaction handling
[^flyway-history]: Flyway, Schema history table
[^strangler]: Martin Fowler, Strangler Fig
[^parallel]: Martin Fowler, Parallel Change
[^liquibase5]: Liquibase blog, 2025-09-30
[^pg-copy]: PostgreSQL, COPY
[^pg19]: PostgreSQL 19 Release Notes, 2026-11-19
[^pg-createsub]: PostgreSQL, pg_createsubscriber
