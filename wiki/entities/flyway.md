---
type: Entity
title: Flyway
description: 번호 붙은 SQL 파일과 flyway_schema_history로 DB 구조를 버전 관리하고, checksum 불일치와 migration 실패, 무중단 변경을 다루는 법.
tags: [flyway, migration, database, spring, java, backend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: flyway.lesson.json
sources:
  - id: versioned
    resource: https://documentation.red-gate.com/flyway/flyway-concepts/migrations/versioned-migrations
    title: "Flyway: Versioned migrations"
  - id: repeatable
    resource: https://documentation.red-gate.com/flyway/flyway-concepts/migrations/repeatable-migrations
    title: "Flyway: Repeatable migrations"
  - id: baseline-mig
    resource: https://documentation.red-gate.com/flyway/flyway-concepts/migrations/baseline-migrations
    title: "Flyway: Baseline migrations"
  - id: undo
    resource: https://documentation.red-gate.com/flyway/flyway-concepts/migrations/undo-migrations
    title: "Flyway: Undo migrations"
  - id: history
    resource: https://documentation.red-gate.com/flyway/flyway-concepts/migrations/flyway-schema-history-table
    title: "Flyway: Flyway schema history table"
  - id: tx
    resource: https://documentation.red-gate.com/flyway/flyway-concepts/migrations/migration-transaction-handling
    title: "Flyway: Migration transaction handling"
  - id: java-mig
    resource: https://documentation.red-gate.com/flyway/flyway-concepts/migrations/java-based-migrations
    title: "Flyway: Java-based migrations"
  - id: placeholder
    resource: https://documentation.red-gate.com/flyway/flyway-concepts/migrations/migration-placeholders
    title: "Flyway: Migration placeholders"
  - id: callback
    resource: https://documentation.red-gate.com/flyway/flyway-concepts/callbacks
    title: "Flyway: Callbacks"
  - id: baselines
    resource: https://documentation.red-gate.com/flyway/flyway-concepts/baselines
    title: "Flyway: Baselines"
  - id: validate
    resource: https://documentation.red-gate.com/flyway/reference/commands/validate
    title: "Flyway: Validate"
  - id: repair
    resource: https://documentation.red-gate.com/flyway/reference/commands/repair
    title: "Flyway: Repair"
  - id: clean
    resource: https://documentation.red-gate.com/flyway/reference/commands/clean
    title: "Flyway: Clean"
  - id: clean-off
    resource: https://documentation.red-gate.com/flyway/reference/configuration/flyway-namespace/flyway-clean-disabled-setting
    title: "Flyway: cleanDisabled"
  - id: ooo
    resource: https://documentation.red-gate.com/flyway/reference/configuration/flyway-namespace/flyway-out-of-order-setting
    title: "Flyway: outOfOrder"
  - id: bom-setting
    resource: https://documentation.red-gate.com/flyway/reference/configuration/flyway-namespace/flyway-baseline-on-migrate-setting
    title: "Flyway: baselineOnMigrate"
  - id: vom
    resource: https://documentation.red-gate.com/flyway/reference/configuration/flyway-namespace/flyway-validate-on-migrate-setting
    title: "Flyway: validateOnMigrate"
  - id: script-conf
    resource: https://documentation.red-gate.com/flyway/reference/script-configuration
    title: "Flyway: Script configuration"
  - id: fw-pg
    resource: https://documentation.red-gate.com/flyway/reference/database-driver-reference/postgresql-database
    title: "Flyway: PostgreSQL"
  - id: feature
    resource: https://documentation.red-gate.com/flyway/learn-more-about-flyway/feature-summary
    title: "Flyway: Feature summary"
  - id: rn
    resource: https://documentation.red-gate.com/flyway/release-notes-and-older-versions/release-notes-for-flyway-engine
    title: "Flyway: Release notes"
  - id: fw-license
    resource: https://github.com/flyway/flyway
    title: "Flyway 저장소 (Apache 2.0)"
  - id: boot-init
    resource: https://docs.spring.io/spring-boot/how-to/data-initialization.html
    title: "Spring Boot: Database Initialization"
  - id: boot4
    resource: https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide
    title: "Spring Boot 4.0 Migration Guide"
  - id: boot-bom
    resource: https://repo1.maven.org/maven2/org/springframework/boot/spring-boot-dependencies/4.2.1/spring-boot-dependencies-4.2.1.pom
    title: "Spring Boot 4.2.1 의존성 버전"
  - id: pg-alter
    resource: https://www.postgresql.org/docs/current/sql-altertable.html
    title: "PostgreSQL: ALTER TABLE"
  - id: pg-index
    resource: https://www.postgresql.org/docs/current/sql-createindex.html
    title: "PostgreSQL: CREATE INDEX"
  - id: pg-timeout
    resource: https://www.postgresql.org/docs/current/runtime-config-client.html
    title: "PostgreSQL: Client Connection Defaults"
  - id: mysql-ic
    resource: https://dev.mysql.com/doc/refman/8.4/en/implicit-commit.html
    title: "MySQL 8.4: Statements That Cause an Implicit Commit"
  - id: mysql-atomic
    resource: https://dev.mysql.com/doc/refman/8.4/en/atomic-ddl.html
    title: "MySQL 8.4: Atomic DDL"
  - id: mysql-online
    resource: https://dev.mysql.com/doc/refman/8.4/en/innodb-online-ddl-operations.html
    title: "MySQL 8.4: Online DDL Operations"
  - id: ora-ddl
    resource: https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/Types-of-SQL-Statements.html
    title: "Oracle: Types of SQL Statements"
  - id: parallel
    resource: https://martinfowler.com/bliki/ParallelChange.html
    title: "Martin Fowler 사이트: Parallel Change"
  - id: lq-changelog
    resource: https://docs.liquibase.com/concepts/changelogs/home.html
    title: "Liquibase: Changelog"
  - id: lq-table
    resource: https://docs.liquibase.com/concepts/tracking-tables/databasechangelog-table.html
    title: "Liquibase: DATABASECHANGELOG table"
  - id: lq-fsl
    resource: https://www.liquibase.com/blog/liquibase-community-for-the-future-fsl
    title: "Liquibase Community와 FSL"
---

# 한 줄 정의

DB 구조 변경을 번호 붙은 파일로 Git에 남기고, DB마다 어디까지 적용했는지 기록해 모든 환경을 같은 순서로 같은 구조에 맞추는 migration 도구다.

# 핵심 용어

- **Migration**: DB를 한 단계 바꾸는 스크립트. SQL이나 Java로 쓴다.
- **Schema Drift**: 환경마다 테이블 구조가 달라진 상태. 손으로 `ALTER TABLE`을 칠 때 생긴다.
- **Versioned Migration**: `V1__...sql`. 버전 순서로 딱 한 번 실행한다.
- **Repeatable Migration**: `R__...sql`. 내용이 바뀔 때마다 다시 실행한다. View와 함수에 쓴다.
- **flyway_schema_history**: 적용한 버전, 시각, checksum, 성공 여부를 적는 테이블. 대상 DB 안에 있다.
- **checksum**: 파일 내용으로 계산한 숫자. 적용된 파일이 바뀌었는지 찾는 데 쓴다.
- **baseline**: 이미 있는 DB에 "여기까지는 적용된 것으로 본다"고 표시하는 명령.
- **repair**: `flyway_schema_history`를 고치는 명령. 테이블과 데이터는 고치지 않는다.
- **Transactional DDL**: `CREATE TABLE` 같은 DDL도 트랜잭션으로 묶여 rollback되는 성질. PostgreSQL에는 있고 MySQL과 Oracle에는 없다.
- **roll forward**: 뒤로 되돌리지 않고 새 버전을 더해서 고치는 방식.
- **Expand and Contract(Parallel Change)**: 새 구조를 더하고, 옮기고, 옛 구조를 지우는 세 단계로 나눠 바꾸는 방법.

# 외워둘 숫자

- 확인한 버전: Flyway 13.15.0(2026-12-16).[^rn] Spring Boot 4.2.1이 관리하는 버전은 12.11.0이다.[^boot-bom]
- 파일 이름의 구분자는 밑줄 **2개**(`__`)다.[^versioned]
- 기본 위치: Spring Boot에서 `classpath:db/migration`.[^boot-init]
- `validateOnMigrate` 기본값 `true`[^vom], `cleanDisabled` 기본값 `true`[^clean-off], `outOfOrder` 기본값 `false`[^ooo], `baselineOnMigrate` 기본값 `false`[^bom-setting].
- 트랜잭션은 migration 파일 **하나마다** 따로다.[^tx]
- PostgreSQL `lock_timeout` 기본값은 0이고, 끝없이 기다린다는 뜻이다.[^pg-timeout]

# 전체 정리

## 시작하기

Spring Boot 앱이라면 의존성과 파일만 있으면 된다. 앱이 시작할 때 `migrate`가 자동으로 돈다.

```groovy
dependencies {
  implementation 'org.springframework.boot:spring-boot-starter-flyway'
  runtimeOnly 'org.flywaydb:flyway-database-postgresql'   // MySQL은 flyway-mysql
  runtimeOnly 'org.postgresql:postgresql'
}
```

```
src/main/resources/db/migration/
  V1__create_member.sql
  V2__add_member_email.sql
  R__active_member.sql
```

자주 놓치는 것이 두 가지다. Spring Boot 4.0부터는 `flyway-core`만 넣으면 자동 설정이 되지 않는다. **starter가 필요하다.**[^boot4] 그리고 PostgreSQL이나 MySQL에는 DB별 모듈을 따로 더한다.[^boot-init][^fw-pg]

Java 없이 쓰려면 CLI를, 빌드 도구에서 쓰려면 Maven이나 Gradle 플러그인을 쓴다. 코드에서 직접 부를 수도 있다.

```java
Flyway.configure()
    .dataSource(url, user, password)
    .locations("classpath:db/migration")
    .load()
    .migrate();
```

첫 실행에서 Flyway는 `flyway_schema_history` 테이블을 만들고 V1부터 차례로 적용한다. 두 번째 실행에서는 할 일이 없어 0개를 적용하고 끝난다. 처음 배울 때는 빈 DB에 파일 두 개를 적용한 뒤 `select * from flyway_schema_history`를 직접 읽어 보는 것이 가장 빠르다.

## 파일 이름 규칙

이름이 곧 설정이다. `접두사 + 버전 + __ + 설명 + .sql` 순서로 쓴다.[^versioned]

| 파일 | 뜻 |
|---|---|
| `V1__create_member.sql` | 버전 1 |
| `V2.1__add_index.sql`, `V2_1__add_index.sql` | 둘 다 버전 2.1 |
| `V20261224_1530__add_grade.sql` | 버전 20261224.1530 (timestamp) |
| `R__active_member.sql` | Repeatable. 버전이 없다 |
| `B10__baseline.sql` | Baseline migration, 버전 10까지의 구조 |

버전은 글자가 아니라 **숫자로** 비교한다. 그래서 V10은 V9 뒤에 온다. 설명의 밑줄은 공백으로 바뀌어 기록에 남는다.

이름이 틀리면 위험하다. `V5_single.sql`처럼 밑줄을 하나만 쓴 파일은 **아무 말 없이 건너뛴다**. 배포는 성공했는데 컬럼이 없는 상황이 된다. 아래 설정을 켜 두면 migrate가 멈추고 이유를 알려 준다.

```properties
spring.flyway.validate-migration-naming=true
```

```
Invalid versioned migration name format: V5_single.sql (could not recognise version number 5_single)
```

버전은 팀이 하나로 정한다. 혼자 하면 1, 2, 3이 읽기 쉽고, 여럿이 동시에 만들면 timestamp가 덜 겹친다. 설명에는 `update`보다 `add_member_email`처럼 무엇을 바꾸는지 적는다.

## Migration 종류

| 종류 | 언제 실행되나 | 어디에 쓰나 |
|---|---|---|
| Versioned (`V`) | 버전 순서로 한 번 | 테이블, 컬럼, 인덱스, 데이터 변경 |
| Repeatable (`R`) | checksum이 바뀔 때마다 | View, 함수, 프로시저 |
| Baseline (`B`) | 새 환경에서만 | 오래된 V 파일 수백 개를 하나로 요약 |
| Undo (`U`) | `undo` 명령을 부를 때 | 같은 버전의 V를 되돌리기 (유료)[^undo] |

**Repeatable migration**은 모든 Versioned migration이 끝난 뒤, 설명의 이름 순서로 돈다.[^repeatable] 여러 번 실행해도 괜찮게 `create or replace`로 쓴다.

```sql
-- R__active_member.sql
create or replace view active_member as
select id, name, email from member where email is not null;
```

View를 V 파일로 관리하면 고칠 때마다 전체 정의를 새 파일에 복사해야 한다. R 파일이면 Git diff에 바뀐 부분만 보인다.

**Baseline migration**은 `B10__...sql` 하나에 V10까지의 결과를 담는다. 빈 DB는 B10부터 시작해 V11로 간다. 이미 운영 중인 DB는 B 파일을 무시한다.[^baseline-mig] 이름이 비슷한 `baseline` **명령과는 다른 기능**이다. 명령은 이미 있는 DB에 표시만 남긴다.

## 명령 일곱 가지

| 명령 | 하는 일 | 운영에서 |
|---|---|---|
| `migrate` | 아직 적용하지 않은 migration을 실행 | 배포 때마다 |
| `info` | 버전마다 상태를 표로 보여 준다 | 언제든 안전 |
| `validate` | 파일과 `flyway_schema_history`가 맞는지 확인 | 배포 전에 |
| `baseline` | 이미 있는 DB에 시작점을 표시 | 도입할 때 한 번 |
| `repair` | 실패한 기록을 지우고 checksum을 맞춘다[^repair] | 원인을 안 뒤에 |
| `clean` | schema의 모든 객체를 **삭제** | 절대 안 된다 |
| `undo` | 마지막 버전을 되돌린다 | 유료 에디션만 |

`clean`은 테이블과 데이터를 모두 지운다. 문서도 운영 DB에 쓰지 말라고 적는다.[^clean] 그래서 기본으로 막혀 있고, 부르면 이런 오류가 난다.

```
Unable to execute clean as it has been disabled with the 'flyway.cleanDisabled' property.
```

테스트에서 DB를 비우려고 `cleanDisabled=false`를 켤 때는 **테스트 프로필에만** 둔다. 공통 설정에 두면 운영에서도 열린다. 운영용 DB 계정에 필요한 권한만 주는 것이 두 번째 방어선이다.

문제가 생기면 순서는 늘 같다. `info`로 상태를 보고, `validate`로 이유를 읽고, 원인을 고친 뒤에 `repair`나 새 버전을 쓴다. 오류 메시지가 권한다고 `repair`부터 치지 않는다.

## flyway_schema_history와 상태

이 테이블의 row 하나가 적용한 migration 하나다. 실제로 세 파일을 적용한 결과에서 몇 컬럼만 뽑았다.

| installed_rank | version | description | type | checksum | success |
|---|---|---|---|---|---|
| 1 | 1 | create member | SQL | 1493346504 | t |
| 2 | 2 | add member email | SQL | 1898361892 | t |
| 3 | (비어 있음) | active member | SQL | 1688453928 | t |

`info`는 이 테이블과 파일 목록을 견줘 상태를 계산한다.[^history] 자주 보는 것만 외우면 된다.

| 상태 | 뜻 |
|---|---|
| `Pending` | 파일은 있고 아직 적용하지 않았다 |
| `Success` | 적용했다 |
| `Failed` | 실패한 기록이 남았다. 뒤처리가 필요하다 |
| `Missing` | 적용했는데 파일이 없다 |
| `Ignored` | 지나간 번호라 실행하지 않는다 |
| `Out of Order` | 순서를 어기고 나중에 적용했다 |
| `Superseded` | Repeatable의 옛 버전. 새 내용이 이미 적용됐다 |

적용한 파일을 지워도 validate가 실패한다. `Detected applied migration not resolved locally: 2`가 나온다. 새 DB를 처음부터 만들 수 없게 되기 때문이다. 오래된 파일은 지우지 말고 둔다.

이 테이블을 `UPDATE`나 `DELETE`로 직접 고치지 않는다. 고칠 일이 있으면 `repair`를 쓴다.

## 기존 DB에 도입하기

테이블이 이미 있는 DB에 `migrate`를 부르면 Flyway는 멈춘다. V1의 `create table`이 실제 테이블과 부딪칠 수 있어서다.

```
Found non-empty schema(s) "public" but no schema history table. Use baseline() or set baselineOnMigrate to true to initialize the schema history table.
```

순서는 이렇다.

1. 운영 DB의 구조를 덤프한다. PostgreSQL이면 `pg_dump --schema-only`다. 이 파일을 `V1__baseline.sql`로 넣는다.
2. 환경마다 구조가 같은지 먼저 맞춘다. 다르면 그 차이가 첫 번째 할 일이다.
3. 이미 있는 DB마다 `baseline`을 한 번 실행한다. 버전 1까지 적용된 것으로 표시된다.[^baselines]
4. 이후 변경은 V2부터 쓴다.

결과로 기존 DB는 V1을 건너뛰고 V2부터, 새로 만든 빈 DB는 V1부터 실행한다. 둘의 끝 구조가 같다. 돌려 보니 기존 DB의 V1은 `Ignored (Baseline)`로 표시됐다.

`baselineOnMigrate=true`를 켜면 3번을 자동으로 해 준다. 편하지만 **엉뚱한 DB에 연결했을 때 막아 주는 장치가 사라진다.** 문서도 이 점을 경고한다.[^bom-setting] 도입하는 배포에서만 켜고 바로 끈다.

## Spring Boot 연동과 ddl-auto

Spring Boot는 `DataSource`를 만든 다음, JPA가 준비되기 전에 `migrate`를 부른다. migration이 실패하면 앱이 뜨지 않는다. 옛 구조 위에서 새 코드가 도는 것보다 낫다.

문제는 [Hibernate](jpa-hibernate.md)도 테이블을 만들 수 있다는 점이다. 테이블을 고치는 주인은 하나여야 한다.

| `ddl-auto` | 하는 일 | Flyway와 함께 |
|---|---|---|
| `none` | 아무것도 안 한다 | 된다 |
| `validate` | Entity와 테이블이 맞는지만 본다 | **권장** |
| `update` | 없는 컬럼을 더한다 | 쓰지 않는다. 기록에 없는 변경이 생긴다 |
| `create`, `create-drop` | 지우고 새로 만든다 | 쓰지 않는다 |

```yaml
spring:
  jpa:
    hibernate:
      ddl-auto: validate
```

Entity에 `point`를 더하고 migration을 빼먹으면 시작할 때 바로 드러난다.

```
Schema validation: missing column [point] in table [member]
```

`ddl-auto`를 적지 않으면 H2 같은 임베디드 DB에서 schema 관리 도구가 없을 때만 `create-drop`이고, 나머지는 `none`이다.[^boot-init] `schema.sql`, `data.sql`을 Flyway와 섞는 것도 권하지 않는다.[^boot-init]

migration 계정과 앱 계정을 나눌 수도 있다. `spring.flyway.user`, `spring.flyway.password`에 DDL 권한이 있는 계정을 주고, 앱의 `DataSource`는 읽기와 쓰기만 하는 계정으로 연결한다.

## 여러 환경과 placeholder

원칙은 **모든 환경이 같은 파일을 실행하는 것**이다. 환경마다 다른 값만 **placeholder**로 뺀다. `${이름}`을 적으면 실행할 때 값으로 바뀐다.[^placeholder]

```sql
insert into app_setting(key, value) values ('env', '${env}');
grant select on all tables in schema ${flyway:defaultSchema} to ${readonly_user};
```

```yaml
spring:
  flyway:
    placeholders:
      env: dev
      readonly_user: report
```

값을 주지 않으면 `No value provided for placeholder: ${env}`로 멈춘다. `${flyway:defaultSchema}`처럼 Flyway가 채워 주는 기본 값도 있다.

개발용 데이터는 폴더를 나눈다. 운영 프로필은 `db/migration`만, 개발 프로필은 거기에 `db/dev-data`를 더한다.

```yaml
# application-dev.yml
spring:
  flyway:
    locations: classpath:db/migration, classpath:db/dev-data
```

이때 개발용 파일은 Repeatable로 두는 편이 낫다. V 번호를 쓰면 운영에 없는 버전이 생겨 순서가 엇갈린다.

DB 종류가 다르면 위치에 `{vendor}`를 쓴다. `classpath:db/migration/{vendor}`는 `postgresql`, `mysql` 같은 폴더로 바뀐다. 비밀번호는 migration 파일에 적지 않는다. Git 기록에 영원히 남는다.

## Java Migration과 Callback

SQL만으로 어려운 변환은 Java로 쓴다. 클래스 이름이 파일 이름 역할을 한다. `db.migration` 패키지에 둔다.

```java
public class V3__Normalize_phone extends BaseJavaMigration {
  @Override public void migrate(Context c) throws Exception {
    try (var read = c.getConnection().prepareStatement("select id, phone from member");
         var write = c.getConnection().prepareStatement("update member set phone = ? where id = ?")) {
      var rs = read.executeQuery();
      while (rs.next()) {
        write.setString(1, rs.getString("phone").replaceAll("\\D", ""));
        write.setLong(2, rs.getLong("id"));
        write.addBatch();
      }
      write.executeBatch();
    }
  }
}
```

실행하면 `010-1234-5678`이 `01012345678`로 바뀐다. 커넥션은 Flyway의 것이므로 **닫거나 커밋하지 않는다**. Java migration은 기본으로 checksum이 없다. 코드를 고쳐도 validate가 모른다.[^java-mig] 앱의 Entity나 Repository도 부르지 않는다. 나중에 Entity가 바뀌면 옛 migration이 깨진다.

**Callback**은 정해진 순간에 끼어드는 스크립트다. 이름이 곧 순간이다.[^callback]

| 파일 | 언제 |
|---|---|
| `beforeMigrate.sql` | migrate 시작 전 |
| `afterMigrate.sql` | migrate가 끝난 뒤 매번 |
| `afterConnect.sql` | DB에 연결한 직후 |

`afterMigrate.sql`은 새 테이블에 읽기 권한을 주는 일에 알맞다. 바뀐 것이 없어도 돌기 때문에 여러 번 실행해도 되는 SQL만 둔다.

## 실패와 Transactional DDL

Flyway는 migration 파일 하나를 트랜잭션 하나로 감싼다.[^tx] V5, V6, V7 중 V6이 실패하면 V5는 남고 V7은 시작하지 않는다. V6이 깨끗하게 사라지는지는 DB에 달렸다.

| DB | DDL의 성질 | 실패하면 |
|---|---|---|
| PostgreSQL | 트랜잭션 안에서 rollback된다 | 흔적이 없다. 고쳐서 다시 `migrate` |
| MySQL | DDL이 implicit commit을 일으킨다[^mysql-ic] | 앞 문장이 남는다 |
| Oracle | DDL 앞뒤로 커밋한다[^ora-ddl] | 앞 문장이 남는다 |

MySQL 8의 **Atomic DDL**은 이름 때문에 헷갈린다. DDL **한 문장**이 반쯤 적용되지 않는다는 뜻이다. 여러 문장을 묶어 rollback하지는 못한다.[^mysql-atomic]

앞 문장이 남는 DB에서 실패했을 때 순서다.

1. `info`와 오류 로그로 몇 번째 문장에서 멈췄는지 본다.
2. 앞에서 만들어진 테이블이나 컬럼을 손으로 지운다.
3. `repair`로 `Failed` 기록을 지운다.
4. 파일을 고쳐 다시 `migrate`한다.

2번을 빼먹으면 `Table "COUPON_LOG" already exists`가 나온다. 이 순서는 DDL마다 커밋하는 H2에서 확인했다. 그래서 이런 DB에서는 **파일 하나에 DDL 하나**가 가장 싼 보험이다. 구조 변경과 데이터 변경도 파일을 나눈다.

`group=true`를 켜면 기다리는 migration 전체를 트랜잭션 하나로 묶는다. Transactional DDL이 있는 DB에서만 뜻이 있다.

## 병합 충돌과 CI

두 사람이 같은 번호를 쓰면 Git은 모른다. 파일 이름이 달라서 충돌이 나지 않는다. merge한 뒤 Flyway가 `Found more than one migration with version 4`로 알려 준다. 번호가 뒤늦게 들어오면 이렇게 나온다.

```
Detected resolved migration not applied to database: 3.
To ignore this migration, set -ignoreMigrationPatterns='*:ignored'. To allow executing this migration, set -outOfOrder=true.
```

`outOfOrder=true`는 뒤늦은 번호도 실행한다. 두 변경이 서로 상관없으면 괜찮다. 같은 테이블을 고치면 환경마다 순서가 달라져 결과도 달라질 수 있다. 되도록 **merge 전에 번호를 뒤로 바꾼다.** 아직 어디에도 적용하지 않은 파일은 마음껏 고쳐도 된다.

사람이 지키기 어려우니 [CI](github-actions.md)에 맡긴다.

| 검사 | 잡는 것 |
|---|---|
| 빈 DB에서 처음부터 `migrate` | SQL 오류, 같은 번호, 잘못된 이름 |
| main의 파일을 먼저 적용하고 PR 파일로 `migrate` | 적용된 파일 수정, 뒤늦은 번호 |
| 앱을 `ddl-auto=validate`로 시작 | migration을 빼먹은 Entity |

검사용 DB는 운영과 **같은 종류, 같은 버전**의 컨테이너로 띄운다. H2로 대신하면 PostgreSQL 전용 문법이 실패하거나, 반대로 운영에서만 터지는 문제를 놓친다.

## 큰 테이블 변경과 lock

몇 천 row에서는 무엇을 해도 금방 끝난다. 수백만 row에서는 **문장마다 하는 일**을 알아야 한다. PostgreSQL 기준이다.[^pg-alter]

| 바꾸는 일 | 위험 | 안전한 방법 |
|---|---|---|
| 컬럼 추가, 고정 `DEFAULT` | 짧은 lock | 그대로. 기본값은 정보로만 저장한다 |
| 컬럼 추가, `random()` 같은 volatile `DEFAULT` | 테이블 전체를 다시 쓴다 | 컬럼만 더하고 나눠서 채운다 |
| `SET NOT NULL` | 전체를 읽어 검사한다 | `CHECK ... NOT VALID` → `VALIDATE` → `SET NOT NULL` |
| `CREATE INDEX` | 만드는 동안 쓰기가 막힌다 | `CREATE INDEX CONCURRENTLY` |

100만 row에서 고정 `DEFAULT`는 약 2ms, `random()`은 약 330ms였다. 차이는 row 수만큼 벌어진다.

`CREATE INDEX CONCURRENTLY`는 트랜잭션 안에서 돌지 않는다.[^pg-index] Flyway가 알아채고 트랜잭션 없이 실행하지만 **기본 설정에서는 영원히 멈춘다**. Flyway가 자기 lock을 잡으려고 열어 둔 트랜잭션을 인덱스가 기다리기 때문이다. 돌려 보니 앱 시작이 끝나지 않았고, 아래 설정으로 풀렸다.

```properties
spring.flyway.postgresql.transactional-lock=false
```

MySQL은 컬럼 추가에 `ALGORITHM=INSTANT`가 기본이라 빠르다.[^mysql-online] 되는지 확신이 없으면 문장에 `ALGORITHM=INSTANT`를 적는다. 안 되는 변경은 느린 방법으로 넘어가지 않고 오류를 낸다. 데이터를 채우는 큰 `UPDATE`는 migration에 넣지 말고 [배치](../concepts/batch-processing.md)로 나눈다.

## 에디션과 Liquibase

Flyway Community의 코드는 Apache 2.0이다.[^fw-license] 이 레슨에서 쓴 기능은 `undo`만 빼고 모두 Community에 있다.[^feature]

| 기능 | Community | Teams / Enterprise |
|---|---|---|
| `migrate`, `info`, `validate`, `repair`, `baseline` | 된다 | 된다 |
| SQL, Java, Repeatable, Baseline migration | 된다 | 된다 |
| Undo migration, dry run | 안 된다 | 된다 |
| Schema Drift 검사, 변경 스크립트 자동 생성 | 안 된다 | Enterprise |

**Liquibase**는 같은 문제를 다르게 푼다. 변경 하나를 **changeset**이라 부르고 changelog 파일에 순서대로 적는다. SQL뿐 아니라 XML, YAML, JSON으로도 쓴다.[^lq-changelog] 적용 이력은 `DATABASECHANGELOG` 테이블에 남는다.[^lq-table]

```yaml
databaseChangeLog:
  - changeSet:
      id: add-member-email
      author: member-team
      changes:
        - addColumn:
            tableName: member
            columns: [{ column: { name: email, type: varchar(255) } }]
```

이렇게 적으면 DB 종류에 맞는 SQL을 Liquibase가 만든다. 고객마다 DB가 다른 제품이면 Liquibase, DB 하나에 SQL이 편한 팀이면 Flyway가 맞다. Liquibase Community는 5.0부터 라이선스가 FSL로 바뀌었다.[^lq-fsl] 운영에 무료로 쓸 수 있지만 OSI가 인정한 오픈소스 라이선스는 아니므로 회사 규칙을 확인한다.

## 더 깊이

- **스크립트마다 설정하기**: `V7__x.sql.conf`에 `executeInTransaction=false`를 적으면 그 파일만 트랜잭션 없이 돈다.[^script-conf]
- **앱 시작과 분리하기**: 서버가 많거나 migration이 길면 배포 파이프라인의 별도 단계에서 `migrate`를 먼저 돌린다. 앱에서는 `spring.flyway.enabled=false`로 끈다. 헬스 체크 시간 초과로 migration 도중에 앱이 죽는 사고를 피한다.
- **`FlywayMigrationStrategy`**: Spring Boot에서 migrate 앞뒤에 할 일을 직접 짜는 Bean이다.
- **DB가 여러 개**: `Flyway` 객체를 DB마다 만든다. 이력 테이블도 DB마다 따로 생긴다.
- **오래된 파일 줄이기**: 새 환경 만들기가 느려지면 Baseline migration(`B`)을 더한다. V 파일을 지우는 것은 모든 환경이 그 버전을 지난 뒤의 일이다.
- **되돌릴 수 없는 변경**: `DROP COLUMN` 뒤에는 어떤 도구도 데이터를 살려 주지 않는다. Contract 전에 백업과 복구 연습이 먼저다.

공식 문서의 Migration transaction handling, PostgreSQL의 `ALTER TABLE` Notes 절을 차례로 읽으면 이 레슨의 나머지가 채워진다.

# 면접 질문

## Flyway는 이미 적용한 migration을 어떻게 아나요?

대상 DB 안의 `flyway_schema_history` 테이블에 버전, checksum, 성공 여부를 적어 둡니다. `migrate`는 이 테이블과 파일 목록을 견줘 없는 버전만 순서대로 실행합니다. 실행 전에는 이미 적용한 파일의 checksum이 그대로인지 validate합니다. 여러 서버가 동시에 시작해도 lock을 잡은 한 대만 실행하고, 나머지는 기다렸다가 할 일이 없음을 확인합니다.

## 운영에서 checksum mismatch가 났습니다. 어떻게 하나요?

먼저 누가 무엇을 바꿨는지 Git에서 봅니다. SQL의 결과가 달라지는 수정이면 파일을 원래대로 되돌리고, 필요한 변경은 새 버전으로 만듭니다. `repair`는 기록의 checksum만 파일에 맞출 뿐 테이블을 고치지 않습니다. 그래서 내용이 달라졌는데 `repair`를 쓰면 새 DB와 기존 DB의 구조가 달라집니다. 주석처럼 결과가 같은 수정일 때만 `repair`를 씁니다.

## migration이 중간에 실패하면 어떻게 되나요?

DB가 Transactional DDL을 지원하는지에 달렸습니다. PostgreSQL은 파일 전체가 rollback되므로 고쳐서 다시 돌리면 됩니다. MySQL과 Oracle은 DDL마다 커밋되어 앞 문장이 남고, 기록에 `Failed`가 남습니다. 남은 것을 손으로 지우고 `repair`한 뒤 다시 실행합니다. 그래서 MySQL에서는 파일 하나에 DDL 하나만 넣습니다.

## 서비스를 멈추지 않고 컬럼 이름을 바꾸려면?

한 번에 `RENAME`하면 Rolling 배포 중에 떠 있는 옛 앱이 실패합니다. Expand and Contract로 나눕니다. 새 컬럼을 더하고 앱이 두 컬럼에 모두 쓰게 배포합니다. 옛 row를 나눠서 채운 뒤 새 컬럼을 읽게 배포합니다. 다음 배포에서 옛 컬럼 쓰기를 멈추고, 앱을 되돌릴 일이 없을 때 옛 컬럼을 지웁니다. 각 단계에서 바로 앞 버전의 앱이 동작해야 합니다.

## ddl-auto=update 대신 Flyway를 쓰는 이유는?

`update`는 Entity를 보고 추측해서 고칩니다. 컬럼 이름을 바꾸면 이름이 바뀐 것인지 새 컬럼인지 알 수 없어서 새 컬럼을 더하고 옛 데이터는 그대로 둡니다. 이력도, 리뷰할 파일도 없습니다. 운영에서는 Flyway로 바꾸고 `ddl-auto=validate`로 Entity와 테이블이 맞는지만 확인합니다.

## 빠른 ALTER TABLE인데 왜 서비스가 멈출 수 있나요?

실행은 몇 ms여도 테이블 lock을 잡아야 합니다. 먼저 시작한 긴 트랜잭션이 있으면 ALTER가 기다리고, 그 뒤에 온 SELECT도 ALTER 뒤에서 기다립니다. 커넥션 풀이 금방 찹니다. `lock_timeout`을 짧게 주어 못 잡으면 포기하게 하고, 긴 쿼리가 없는 시간에 다시 시도합니다.

# 최신 동향

- **Spring Boot 4.0**: `flyway-core`만으로는 자동 설정이 되지 않고 `spring-boot-starter-flyway`가 필요해졌다.[^boot4] 업그레이드 뒤 migration이 조용히 안 돌면 여기를 먼저 본다.
- **Flyway 13.0.0 (2026-07-20)**: Flyway MCP server가 들어왔다. AI agent가 Flyway 명령을 도구로 부를 수 있다.[^rn]
- **Flyway 13.3.0 (2026-08-13), 13.5.0 (2026-09-03)**: TOML과 JSON 지원이 차례로 `flyway-core`에서 `flyway-core-utilities` 모듈로 나갔다. 13.14.0(2026-12-10)부터 Maven, Gradle 플러그인에 `flyway-proprietary`가 들어 있지 않다.[^rn] 추론: 오픈소스 부분과 유료 부분의 경계를 모듈로 나누는 흐름이다.
- **Liquibase 5.0 (2025-09-30)**: Community 라이선스가 Apache 2.0에서 FSL로 바뀌었다. 각 버전은 2년 뒤 Apache 2.0이 된다.[^lq-fsl]

# 이어지는 레슨

## 먼저

- [SQL](sql.md): DDL, 트랜잭션, 인덱스의 기초.
- [Spring Boot](spring-boot.md): 자동 설정과 프로필.

## 다음

- [데이터 마이그레이션](../concepts/data-migration.md): 구조가 아니라 많은 데이터를 다른 DB로 옮기는 일.
- [JPA와 Hibernate](jpa-hibernate.md): Entity와 테이블을 맞추는 쪽.
- [PostgreSQL](postgresql.md): lock과 MVCC가 어떻게 도는지.

[^versioned]: Flyway 문서, Versioned migrations. 이름 규칙과 실행 순서.
[^repeatable]: Flyway 문서, Repeatable migrations. checksum이 바뀌면 다시 실행, 순서.
[^baseline-mig]: Flyway 문서, Baseline migrations. 새 환경에서만 쓰는 `B` 파일.
[^undo]: Flyway 문서, Undo migrations. Teams 이상에서 쓴다.
[^baselines]: Flyway 문서, Baselines. 이미 있는 DB의 시작점.
[^repair]: Flyway 문서, Repair. 고치는 것과 고치지 않는 것.
[^fw-pg]: Flyway 문서, PostgreSQL. 따로 더하는 모듈.
[^history]: Flyway 문서, Flyway schema history table. 상태 목록.
[^tx]: Flyway 문서, Migration transaction handling. 파일마다 트랜잭션, `group`, `mixed`.
[^java-mig]: Flyway 문서, Java-based migrations. 기본으로 checksum이 없다.
[^placeholder]: Flyway 문서, Migration placeholders.
[^callback]: Flyway 문서, Callbacks.
[^validate]: Flyway 문서, Validate. checksum으로 파일 변경을 찾는다.
[^clean]: Flyway 문서, Clean. 운영 DB에 쓰지 말라는 경고.
[^clean-off]: Flyway 문서, `cleanDisabled` 설정.
[^ooo]: Flyway 문서, `outOfOrder` 설정.
[^bom-setting]: Flyway 문서, `baselineOnMigrate` 설정과 경고.
[^vom]: Flyway 문서, `validateOnMigrate` 설정.
[^script-conf]: Flyway 문서, Script configuration. 파일마다 두는 `.conf`.
[^feature]: Flyway 문서, Feature summary. 에디션별 기능.
[^rn]: Flyway 엔진 릴리스 노트.
[^fw-license]: Flyway 저장소의 LICENSE.
[^boot-init]: Spring Boot 문서, Database Initialization.
[^boot4]: Spring Boot 4.0 Migration Guide.
[^boot-bom]: Spring Boot 4.2.1 BOM의 `flyway.version`.
[^pg-alter]: PostgreSQL 문서, ALTER TABLE의 Notes.
[^pg-index]: PostgreSQL 문서, CREATE INDEX의 Building Indexes Concurrently.
[^pg-timeout]: PostgreSQL 문서, `lock_timeout`.
[^mysql-ic]: MySQL 8.4 문서, implicit commit을 일으키는 문장 목록.
[^mysql-atomic]: MySQL 8.4 문서, Atomic DDL.
[^mysql-online]: MySQL 8.4 문서, Online DDL Operations.
[^ora-ddl]: Oracle 문서, Types of SQL Statements. DDL 앞뒤의 implicit commit.
[^parallel]: Parallel Change. expand, migrate, contract 세 단계.
[^lq-changelog]: Liquibase 문서, Changelog 형식.
[^lq-table]: Liquibase 문서, DATABASECHANGELOG table.
[^lq-fsl]: Liquibase의 FSL 전환 공지.
