---
type: Entity
title: JPA와 Hibernate
description: 자바 객체와 테이블을 잇는 JPA와 Hibernate에서 영속성 컨텍스트가 하는 일, N+1과 fetch 전략, 컬렉션 fetch join과 Pagination의 충돌.
tags: [jpa, hibernate, orm, java, database, backend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: jpa-hibernate.lesson.json
sources:
  - id: intro
    resource: https://docs.hibernate.org/orm/7.4/introduction/html_single/
    title: "Hibernate: A Short Guide to Hibernate 7"
  - id: hug
    resource: https://docs.hibernate.org/orm/7.4/userguide/html_single/
    title: "Hibernate ORM 7.4 User Guide"
  - id: jpa32
    resource: https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2
    title: "Jakarta Persistence 3.2 명세"
  - id: jpa40
    resource: https://jakarta.ee/specifications/persistence/4.0/
    title: "Jakarta Persistence 4.0 (Under Development)"
  - id: h74
    resource: https://docs.hibernate.org/orm/7.4/whats-new/
    title: "Hibernate: What's New in 7.4"
  - id: h70mig
    resource: https://docs.hibernate.org/orm/7.0/migration-guide/
    title: "Hibernate: 7.0 Migration Guide"
  - id: h70
    resource: https://docs.hibernate.org/orm/7.0/whats-new/
    title: "Hibernate: What's New in 7.0"
  - id: hrel
    resource: https://hibernate.org/orm/releases/
    title: "Hibernate ORM: Releases"
  - id: hhh20943
    resource: https://hibernate.atlassian.net/browse/HHH-20943
    title: "Hibernate Jira: HHH-20943"
  - id: boot-props
    resource: https://docs.spring.io/spring-boot/appendix/application-properties/index.html
    title: "Spring Boot: Common Application Properties"
  - id: boot-da
    resource: https://docs.spring.io/spring-boot/how-to/data-access.html
    title: "Spring Boot: Data Access"
  - id: boot-test
    resource: https://docs.spring.io/spring-boot/reference/testing/spring-boot-applications.html
    title: "Spring Boot: Testing Spring Boot Applications"
  - id: boot-bom
    resource: https://repo1.maven.org/maven2/org/springframework/boot/spring-boot-dependencies/4.2.1/spring-boot-dependencies-4.2.1.pom
    title: "Spring Boot 4.2.1 의존성 버전 목록"
  - id: sd-new
    resource: https://docs.spring.io/spring-data/jpa/reference/jpa/entity-persistence.html
    title: "Spring Data JPA: Persisting Entities"
  - id: sd-query
    resource: https://docs.spring.io/spring-data/jpa/reference/jpa/query-methods.html
    title: "Spring Data JPA: JPA Query Methods"
  - id: sd-proj
    resource: https://docs.spring.io/spring-data/jpa/reference/repositories/projections.html
    title: "Spring Data JPA: Projections"
  - id: sd-tx
    resource: https://docs.spring.io/spring-data/jpa/reference/jpa/transactions.html
    title: "Spring Data JPA: Transactionality"
  - id: sd-lock
    resource: https://docs.spring.io/spring-data/jpa/reference/jpa/locking.html
    title: "Spring Data JPA: Locking"
  - id: sd-audit
    resource: https://docs.spring.io/spring-data/jpa/reference/auditing.html
    title: "Spring Data JPA: Auditing"
  - id: sd-qdsl
    resource: https://docs.spring.io/spring-data/jpa/reference/repositories/core-extensions.html
    title: "Spring Data JPA: Querydsl Extension"
  - id: tx-prop
    resource: https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/tx-propagation.html
    title: "Spring Framework: Transaction Propagation"
  - id: tx-ann
    resource: https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html
    title: "Spring Framework: Using @Transactional"
  - id: qdsl-of
    resource: https://github.com/OpenFeign/querydsl
    title: "OpenFeign/querydsl 저장소"
  - id: qdsl-rel
    resource: https://github.com/OpenFeign/querydsl/releases
    title: "OpenFeign/querydsl: Releases"
  - id: qdsl-old
    resource: https://github.com/querydsl/querydsl
    title: "querydsl/querydsl 저장소"
  - id: qdsl-cve
    resource: https://github.com/advisories/GHSA-6q3q-6v5j-h6vg
    title: "GitHub Advisory: Querydsl HQL injection (CVE-2024-49203)"
---

# 한 줄 정의

JPA는 자바 객체와 테이블을 짝지어 SQL을 대신 만들어 주는 ORM 표준이고 Hibernate는 그 구현체로, 단순한 저장과 수정 코드를 없애 주는 대신 SQL이 언제 몇 번 나가는지 알고 써야 한다.

# 핵심 용어

- **영속성 컨텍스트(Persistence Context)**: 트랜잭션 동안 읽고 만든 Entity를 담아 두는 공간. 같은 ID는 같은 객체로 돌려준다.
- **Dirty Checking**: 읽을 때의 snapshot과 지금 값을 견줘 바뀐 Entity만 UPDATE하는 것.
- **flush**: 영속성 컨텍스트의 변경을 SQL로 보내는 동작. 커밋과는 다르다.
- **Lazy Loading**: 연관 객체를 실제로 쓸 때 SELECT하는 방식. 그 전에는 proxy가 들어 있다.
- **N+1**: 목록 1번을 읽고 연관 객체를 N번 더 읽는 문제.
- **fetch join**: JPQL의 `join fetch`로 연관 Entity까지 SQL 한 번에 읽는 것.
- **owning side(연관관계의 주인)**: 외래 키 값을 정하는 쪽. `mappedBy`가 없는 쪽이다.
- **OSIV(Open Session In View)**: 영속성 컨텍스트를 HTTP 요청이 끝날 때까지 열어 두는 방식.

# 외워둘 숫자

- `@ManyToOne`, `@OneToOne`의 기본 fetch: `EAGER`. `@OneToMany`, `@ManyToMany`: `LAZY`[^jpa32]
- `@SequenceGenerator`의 `allocationSize` 기본값: 50[^jpa32]
- `@Enumerated` 기본값: `ORDINAL`(순서 숫자)[^jpa32]
- `spring.jpa.open-in-view` 기본값: `true`[^boot-props]
- `spring.jpa.hibernate.ddl-auto` 기본값: 내장 DB이고 Flyway 같은 도구가 없으면 `create-drop`, 나머지는 `none`[^boot-da]
- Spring Boot 4.2.1이 쓰는 버전: Hibernate 7.4.18, Jakarta Persistence 3.2.0[^boot-bom]

# 전체 정리

## 시작하기: Entity, Repository, 첫 실행

Spring Boot에서는 `spring-boot-starter-data-jpa`와 JDBC 드라이버만 넣으면 된다. Entity는 `@Entity`와 `@Id`가 붙은 클래스이고, 인자 없는 생성자가 있어야 한다.

```java
@Entity
public class Member {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;

    protected Member() {}
    public Member(String name) { this.name = name; }
}

public interface MemberRepository extends JpaRepository<Member, Long> {}
```

처음에 정할 설정은 세 가지다.

```properties
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.open-in-view=false
spring.jpa.properties.hibernate.default_batch_fetch_size=100
```

`ddl-auto`는 시작할 때 테이블을 어떻게 할지 정한다. `create`와 `create-drop`은 테이블을 새로 만들고, `update`는 모자란 것을 더하고, `validate`는 매핑과 맞는지만 본다. 운영에서는 `validate`나 `none`을 쓰고 테이블 변경은 [Flyway](flyway.md)에 맡긴다. `create`가 운영 DB를 향하면 데이터가 지워진다.

Entity에 Lombok `@Data`를 붙이지 않는다. `toString`과 `hashCode`가 연관 객체를 건드려 Lazy Loading이나 무한 반복을 일으킨다. 이유는 [Lombok과 Jackson](lombok-jackson.md) 레슨에 있다.

## 매핑: 식별자 전략, enum, Embeddable

**식별자 전략**은 ID를 누가 만드는지 정한다.

| 전략 | ID를 만드는 곳 | 조심할 것 |
|---|---|---|
| `IDENTITY` | DB의 자동 증가 컬럼 | INSERT를 해야 ID를 안다. batch insert가 꺼진다 |
| `SEQUENCE` | DB sequence | 50개씩 미리 받아 온다. PostgreSQL, Oracle에 알맞다 |
| `UUID` | 애플리케이션 | 인덱스가 크다 |
| 직접 넣기 | 내 코드 | `save()`가 SELECT부터 한다 |

직접 넣은 ID로 `save()`를 부르면 Spring Data JPA는 이미 있는 Entity라고 보고 `merge`한다.[^sd-new] 실행해 보면 이렇게 나간다.

```text
select … from item i1_0 where i1_0.code=?
insert into item (…) values (…)
```

새 Entity라고 알려 주려면 `@Version` 필드를 두거나 `Persistable`을 구현한다.

**enum**은 꼭 `@Enumerated(EnumType.STRING)`을 붙인다. 기본인 `ORDINAL`은 순서 번호를 저장해서, enum 가운데에 값을 끼워 넣으면 이미 저장된 데이터의 뜻이 바뀐다.

**Embeddable**은 금액과 통화처럼 함께 다니는 컬럼을 묶은 타입이다. Jakarta Persistence 3.2부터 `record`로 쓸 수 있다.[^jpa32]

```java
@Embeddable
public record Money(int amount, String currency) {}
```

## 연관관계: owning side, cascade, orphanRemoval

양방향 연관관계에서 외래 키를 정하는 쪽을 **owning side**라고 한다. `mappedBy`가 **없는** 쪽, 보통 `@ManyToOne`이 있는 쪽이다. 반대쪽 컬렉션에만 넣으면 외래 키가 비어 저장된다. 실제로 돌려 본 결과다.

```java
order.getItems().add(new OrderItem("의자"));   // OrderItem.order는 안 채웠다
```

```text
name | order_id
의자 | null
```

그래서 양쪽을 함께 채우는 메서드를 하나 두고 그것만 쓴다.

```java
public void add(OrderItem item) {
    items.add(item);
    item.setOrder(this);
}
```

| 옵션 | 하는 일 | 쓰는 곳 |
|---|---|---|
| `cascade = PERSIST` | 부모를 저장하면 자식도 저장 | 주문과 주문 상품 |
| `cascade = REMOVE` | 부모를 지우면 자식도 삭제 | 자식의 주인이 하나뿐일 때 |
| `orphanRemoval = true` | 컬렉션에서 빼면 자식 row 삭제 | 자식이 혼자 남으면 안 될 때 |

`cascade = ALL`을 `@ManyToOne`에 붙이지 않는다. 주문 하나를 지울 때 회원까지 지우려 한다.

`@ManyToMany`는 중간 테이블에 컬럼을 더할 수 없다. 담은 날짜나 수량이 곧 필요해지므로 중간 Entity를 직접 만든다.

## Entity 상태와 flush

Entity는 네 상태를 오간다. 이 표를 알면 "왜 저장이 안 되지"가 대부분 풀린다.

| 상태 | 뜻 | 되는 길 |
|---|---|---|
| transient | 방금 `new` 했다. JPA가 모른다 | `new` |
| managed | 영속성 컨텍스트가 지켜본다 | `persist`, `find`, JPQL 조회 |
| detached | 예전에 managed였다. 바꿔도 저장되지 않는다 | 트랜잭션 끝, `clear` |
| removed | flush 때 DELETE된다 | `remove` |

Spring Data의 `save()`는 새 Entity면 `persist`, 아니면 `merge`를 부른다. `merge`는 넘긴 객체를 managed로 바꾸지 않고 **managed인 다른 객체를 돌려준다**. 그래서 `member = repository.save(member)`처럼 돌아온 값을 쓴다.

flush는 커밋 직전과 JPQL 실행 직전에 일어난다.[^intro] 이름을 바꾸고 `count` JPQL을 부르면 UPDATE가 먼저 나간다.

```text
update member set grade=?,name=?,version=? where id=? and version=?
select count(m1_0.id) from member m1_0
```

여러 만 건을 한 트랜잭션에서 저장하면 영속성 컨텍스트가 계속 커진다. 일정한 수마다 `em.flush()`와 `em.clear()`를 부른다.[^hug] Dirty Checking은 단계 3에서 다뤘다.

## Spring Data JPA Repository

인터페이스만 선언하면 구현체를 만들어 준다. 쿼리를 적는 방법은 세 가지다.

```java
public interface OrderRepository extends JpaRepository<Order, Long> {

    List<Order> findByMemberIdAndAmountGreaterThan(Long memberId, int amount);

    @Query("select o from Order o join fetch o.member where o.amount >= :min")
    List<Order> findBig(@Param("min") int min);

    @EntityGraph(attributePaths = "member")
    List<Order> findByAmountGreaterThan(int amount);
}
```

| 방법 | 좋은 때 | 그만둘 때 |
|---|---|---|
| 메서드 이름 | 조건 1~2개 | 이름이 한 줄을 넘을 때 |
| `@Query` | 조건이 고정된 조회 | 조건이 있다 없다 할 때 |
| Querydsl, Specification | 동적 조건 | 조건이 고정일 때는 과하다 |

메서드 이름과 `@Query`의 오타는 **앱이 시작될 때** 드러난다. 실행 중에 터지지 않는 것이 문자열 SQL보다 나은 점이다.

목록은 `Page`와 `Slice`를 구분한다. `Page`는 전체 개수를 알려고 `count` 쿼리를 한 번 더 보낸다. "더 보기" 버튼이면 다음 페이지가 있는지만 아는 `Slice`로 충분하다. 뒤쪽 페이지로 갈수록 `offset`이 느려지면 마지막 ID 다음부터 읽는 keyset 방식으로 바꾼다. 이유는 [SQL](sql.md) 레슨에 있다.

## JPQL, projection, bulk 연산

**JPQL**은 테이블이 아니라 Entity를 대상으로 쓰는 쿼리다. DB 고유 기능이 필요하면 `nativeQuery = true`로 SQL을 쓴다.

**projection**은 필요한 컬럼만 읽는 것이다. DTO로 바로 받으면 영속성 컨텍스트에 담기지 않는다.[^sd-proj]

```java
record OrderRow(Long id, String name, int amount) {}

@Query("""
    select new shop.OrderRow(o.id, m.name, o.amount)
    from Order o join o.member m where o.amount >= :min""")
List<OrderRow> rows(@Param("min") int min);
```

```text
select o1_0.id,m1_0.name,o1_0.amount from orders o1_0 join member m1_0 on m1_0.id=o1_0.member_id where o1_0.amount>=?
```

**bulk 연산**은 UPDATE나 DELETE 하나로 여러 row를 고치는 것이다. 영속성 컨텍스트를 거치지 않으므로, 먼저 읽어 둔 Entity는 옛 값 그대로다.[^hug] 1,000원짜리 주문을 읽고 500원을 더하는 bulk UPDATE를 한 뒤 다시 조회한 결과다.

| 코드 | 다시 조회한 값 |
|---|---|
| `@Modifying` | 1000 (1차 캐시의 옛 값) |
| `@Modifying(clearAutomatically = true, flushAutomatically = true)` | 1500 |

자동으로 비우지 않는 까닭은 아직 flush하지 않은 변경까지 버리기 때문이다.[^sd-query] 그래서 두 옵션을 함께 켠다. bulk UPDATE는 `@Version`도 저절로 올리지 않는다.

## Querydsl: 동적 조건과 projection

검색 조건이 있다 없다 하는 화면에 쓴다. Entity에서 `QOrder` 같은 클래스를 컴파일 때 만들어, 컬럼 이름 오타를 컴파일 오류로 잡는다.

```java
private BooleanExpression minAmount(Integer min) {
    return min == null ? null : order.amount.goe(min);
}

List<OrderRow> rows = queryFactory
    .select(Projections.constructor(OrderRow.class, order.id, order.member.name, order.amount))
    .from(order)
    .where(minAmount(min), memberName(name))
    .orderBy(order.id.desc())
    .fetch();
```

`where`는 `null`을 무시한다. `min`만 넣고 돌리면 `where o1_0.amount>=?`만, 둘 다 `null`이면 `where` 없이 나갔다.

**어느 Querydsl을 쓰는지**가 중요하다. 2026년 12월에 두 저장소를 확인했다.

| | `com.querydsl` (원본) | `io.github.openfeign.querydsl` (fork) |
|---|---|---|
| 마지막 버전 | 5.1.0 (2024년 1월)[^qdsl-old] | 7.9 (2026년 12월 23일)[^qdsl-rel] |
| CVE-2024-49203 | 5.1.0 이하 전부 해당, 고친 버전 없음[^qdsl-cve] | 5.6.1, 6.10.1에서 고침 |
| Hibernate 7.4에서 | 간단한 조회는 돌았다 | 돌았다 |
| `record` Embeddable | 컴파일 실패 (`Illegal type`) | 된다 |

Spring Boot 4.2.1은 아직 원본 5.1.0의 버전을 관리한다.[^boot-bom] fork는 groupId가 달라서 버전을 직접 적는다. Spring Data 문서는 fork를 "best-effort"로 지원한다고 적었다.[^sd-qdsl] fork의 README도 관리자가 한 명이라고 밝힌다.[^qdsl-of] 정렬 컬럼 이름을 사용자 입력에서 바로 `PathBuilder`로 만들지 말고, 허용한 이름과 비교해 고른다. CVE가 바로 이 자리에서 났다.

## 성능: fetch 전략과 batch insert

fetch join, `@EntityGraph`, `default_batch_fetch_size`는 단계 4~9에서 다뤘다. 주문 250건의 회원을 읽는 SQL은 251번에서 4번으로 줄었다.

남은 큰 구멍은 **대량 INSERT**다. `hibernate.jdbc.batch_size`는 INSERT를 모아 보내는 설정인데, `IDENTITY`에서는 Hibernate가 조용히 끈다.[^hug] INSERT를 해야 ID를 알 수 있기 때문이다. PostgreSQL 17에 10,000건을 넣어 쟀다. 세 번 돌린 마지막 값이고, 컴퓨터마다 다르다.

| 설정 | 준비한 문장 수 | 시간 |
|---|---|---|
| `IDENTITY`, batch_size 50 | 10,000 | 547 ms |
| `SEQUENCE`, batch_size 없음 | 10,200 | 418 ms |
| `SEQUENCE`, batch_size 50 | 201 | 63 ms |

```properties
spring.jpa.properties.hibernate.jdbc.batch_size=50
spring.jpa.properties.hibernate.order_inserts=true
spring.jpa.properties.hibernate.order_updates=true
```

`order_inserts`는 같은 테이블의 INSERT끼리 모은다. 주문과 상품을 번갈아 저장하면 batch가 매번 끊기기 때문이다. MySQL처럼 sequence가 없어 `IDENTITY`를 써야 하면, 대량 저장만 `JdbcTemplate.batchUpdate`나 [MyBatis](mybatis.md)로 한다.

## 트랜잭션: propagation, rollback-only, OSIV

`@Transactional`은 Service의 public 메서드에 붙인다. 영속성 컨텍스트도 트랜잭션과 함께 열리고 닫힌다.

| propagation | 이미 트랜잭션이 있으면 | 쓰는 곳 |
|---|---|---|
| `REQUIRED` (기본) | 거기에 합류한다 | 거의 전부 |
| `REQUIRES_NEW` | 멈춰 두고 새로 연다 | 실패해도 남길 기록 |
| `NESTED` | savepoint를 둔다 | JDBC에서 일부만 rollback |

자주 터지는 네 곳이 있다.

1. **안쪽 예외를 잡아도 rollback된다.** 합류한 메서드가 예외를 던진 순간 트랜잭션에 rollback-only 표시가 남는다. 바깥에서 잡고 정상으로 끝내면 `UnexpectedRollbackException: Transaction silently rolled back because it has been marked as rollback-only`가 난다.[^tx-prop]
2. **checked exception은 rollback하지 않는다.** `IOException`을 던져도 앞의 INSERT는 커밋됐다. 필요하면 `rollbackFor`를 적는다.[^tx-ann]
3. **같은 클래스 안에서 부르면 안 걸린다.** proxy를 거치지 않기 때문이다.[^tx-ann]
4. **`REQUIRES_NEW`는 커넥션을 하나 더 쓴다.** 커넥션 풀이 모자라면 서로 기다리다 멈춘다.[^tx-prop]

조회만 하는 메서드에는 `@Transactional(readOnly = true)`를 붙인다. flush와 dirty check를 건너뛴다.[^sd-tx] 실행해 보면 값을 바꿔도 UPDATE가 나가지 않았다. 조용히 무시되므로 수정 메서드에 잘못 붙이지 않는다. OSIV는 단계 6에서 다뤘다.

## Lock: @Version과 PESSIMISTIC_WRITE

두 사람이 같은 회원 정보를 열고 차례로 저장하면 먼저 저장한 것이 사라진다. 이것이 Lost Update다.

**Optimistic Lock**은 `@Version` 필드 하나로 켠다. UPDATE의 WHERE에 version이 붙고, 바뀐 row가 0이면 예외를 낸다.

```text
update member set grade=?,name=?,version=? where id=? and version=?
ObjectOptimisticLockingFailureException: Row was already updated or deleted by another transaction for entity [shop.Member with id '2']
```

**Pessimistic Lock**은 읽을 때 DB lock을 건다. 이 메서드는 `select … for update`를 보낸다.[^sd-lock]

```java
@Lock(LockModeType.PESSIMISTIC_WRITE)
@Query("select p from Product p where p.id = :id")
Product findForUpdate(@Param("id") Long id);
```

| | Optimistic Lock | Pessimistic Lock |
|---|---|---|
| 충돌이 | 드물 때 | 잦을 때 (한정 재고) |
| 진 쪽은 | 예외를 받고 다시 한다 | 기다린다 |
| 위험 | 재시도를 안 만들면 사용자가 오류를 본다 | 데드락, 긴 대기 |

재시도는 **새 트랜잭션에서 다시 읽는 것부터** 한다. 재고를 1 줄이는 정도라면 `update … set stock = stock - 1 where stock > 0` 한 문장이 둘보다 단순하다. 같은 요청이 두 번 오는 문제는 lock이 아니라 유니크 인덱스로 막는다. [중복 저장 막기](../concepts/duplicate-save.md)에 있다.

## 상속, Auditing, Second-level Cache

**상속 매핑**은 세 전략 중 하나를 고른다.[^intro]

| 전략 | 테이블 | 특징 |
|---|---|---|
| `SINGLE_TABLE` (기본) | 하나에 전부 | JOIN이 없어 빠르다. 자식의 컬럼이 NULL을 허용한다 |
| `JOINED` | 부모, 자식 따로 | 정규화된다. 조회마다 JOIN |
| `TABLE_PER_CLASS` | 자식마다 전부 | 부모로 조회하면 UNION |

공통 컬럼만 나누고 싶으면 상속 매핑이 아니라 `@MappedSuperclass`를 쓴다.

**Auditing**은 만든 시각과 고친 사람을 저절로 채운다.[^sd-audit] `@EnableJpaAuditing`과 `@EntityListeners(AuditingEntityListener.class)`가 둘 다 있어야 한다.

```java
@MappedSuperclass
@EntityListeners(AuditingEntityListener.class)
public abstract class BaseEntity {
    @CreatedDate @Column(updatable = false) private Instant createdAt;
    @LastModifiedDate private Instant updatedAt;
    @CreatedBy @Column(updatable = false) private String createdBy;
}
```

`@CreatedBy`에는 지금 사용자를 알려 주는 `AuditorAware` bean이 필요하다. bulk UPDATE와 직접 쓴 SQL은 Entity를 거치지 않아 채워지지 않는다.

**Second-level Cache**는 트랜잭션끼리 나눠 쓰는 캐시다. 기본은 꺼져 있고 Entity마다 `@Cache`를 붙여 켠다.[^intro] 서버가 여러 대거나 다른 프로그램도 DB를 고치면 옛 값이 보인다. 공통 코드처럼 거의 안 바뀌는 것에만 쓰고, 보통은 [Spring Cache](spring-cache.md)로 DTO를 캐시하는 쪽이 다루기 쉽다.

## 테스트와 SQL 로그

`@DataJpaTest`는 JPA에 필요한 bean만 띄우고 테스트마다 rollback한다.[^boot-test] Spring Boot 4부터 패키지가 바뀌었고 `spring-boot-starter-data-jpa-test`를 넣는다. 아래 테스트는 실제로 통과했다.

```java
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jpa.test.autoconfigure.TestEntityManager;

@DataJpaTest
class MemberRepositoryTest {
    @Autowired MemberRepository members;
    @Autowired TestEntityManager em;

    @Test
    void 이름을_바꾸면_저장된다() {
        var saved = members.save(new Member("회원"));
        em.flush();
        em.clear();

        members.findById(saved.getId()).orElseThrow().setName("새이름");
        em.flush();
        em.clear();

        assertThat(members.findById(saved.getId()).orElseThrow().getName()).isEqualTo("새이름");
    }
}
```

`flush`와 `clear`를 빼면 **DB를 보지 않고 1차 캐시만 확인하는 테스트**가 된다. 제약 조건 위반도 flush 전에는 드러나지 않는다. `@DataJpaTest`는 내장 DB가 있으면 그것으로 바꿔 끼우므로, 운영과 같은 DB로 확인하려면 Testcontainers를 쓴다.

SQL 로그는 이렇게 켠다. 첫 줄은 SQL, 둘째 줄은 `?`에 들어간 값이다.

```properties
logging.level.org.hibernate.SQL=debug
logging.level.org.hibernate.orm.jdbc.bind=trace
```

N+1은 눈보다 숫자로 잡는다. `hibernate.generate_statistics=true`를 켜고 `Statistics.getPrepareStatementCount()`를 테스트에서 비교한다.

## 버전과 선택 기준: Hibernate 7, Jakarta Persistence 3.2, MyBatis

Spring Boot 4.0부터 Hibernate 7을 쓴다. 옛 코드에서 고칠 것은 주로 이렇다.

| 옛것 | 지금 |
|---|---|
| `javax.persistence.*` | `jakarta.persistence.*` |
| `Session.save`, `update`, `saveOrUpdate`, `delete` | `persist`, `merge`, `remove`[^h70mig] |
| `@Where` | `@SQLRestriction`[^h70mig] |
| `hibernate-jpamodelgen` | `hibernate-processor` |
| LGPL 라이선스 | Apache License 2.0[^h70] |

Jakarta Persistence 3.2가 더한 것 중 바로 쓸 만한 것은 `record` Embeddable, 결과가 없으면 `null`을 주는 `getSingleResultOrNull()`, JPQL의 `union`과 `cast`, `@EnumeratedValue`다.[^jpa32] `@EnumeratedValue`는 enum에 저장할 코드를 필드로 정하게 해서, 짧은 코드를 쓰던 테이블에 converter 없이 맞출 수 있다.

**JPA와 MyBatis 중 고르는 기준**은 화면과 기능에서 "객체를 고쳐 저장하는 일"과 "여러 테이블을 엮어 읽는 일" 중 무엇이 많은가다. 테이블을 새로 만들고 저장과 수정이 중심이면 JPA, 이미 있는 복잡한 테이블을 SQL로 다루고 통계가 중심이면 [MyBatis](mybatis.md)가 맞다. 함께 쓸 수도 있다. 단계 10의 표에 항목별로 견줬다.

## 더 깊이

- **Specification과 Criteria API**: Querydsl 없이 동적 조건을 자바 코드로 만든다. [공식 문서](https://docs.spring.io/spring-data/jpa/reference/jpa/specifications.html)
- **repository 직접 구현**: Querydsl 코드를 repository에 붙이는 방법. [공식 문서](https://docs.spring.io/spring-data/jpa/reference/repositories/custom-implementations.html)
- **HQL 문법 전체**: window 함수, CTE, 집합 연산까지. [공식 문서](https://docs.hibernate.org/orm/7.4/querylanguage/html_single/)
- **StatelessSession**: 영속성 컨텍스트 없이 대량으로 읽고 쓴다. [공식 문서](https://docs.hibernate.org/orm/7.4/introduction/html_single/)
- **Envers와 `@Audited`**: 변경 이력을 별도 테이블에 남긴다. [공식 문서](https://docs.hibernate.org/orm/7.4/userguide/html_single/#envers)
- **Jakarta Data**: repository 자체의 표준. [공식 문서](https://jakarta.ee/specifications/data/1.0/)
- **AOT Repository**: 쿼리를 빌드할 때 미리 만들어 시작을 빠르게 한다. [공식 문서](https://docs.spring.io/spring-data/jpa/reference/jpa/aot.html)

# 면접 질문

## 영속성 컨텍스트가 무엇이고 왜 있나요?

트랜잭션 동안 읽고 만든 Entity를 ID로 담아 두는 공간이다. 하는 일은 세 가지다.

첫째, 같은 ID를 다시 찾으면 SELECT 없이 같은 객체를 준다. 둘째, 읽을 때의 snapshot과 비교해 바뀐 것만 UPDATE한다. 셋째, SQL을 모아 두었다가 flush 때 보낸다.

단점도 말한다. 오래 열어 두면 메모리를 먹고, bulk 연산이나 직접 쓴 SQL로 바꾼 값은 모른다.

## N+1은 왜 생기고 어떻게 해결하나요?

목록을 읽은 뒤 연관 객체의 proxy를 하나씩 건드려서 생긴다. EAGER로 바꿔도 JPQL 목록 조회에서는 똑같이 N번 나간다.

기본을 전부 LAZY로 두고, `@ManyToOne` 쪽은 fetch join이나 `@EntityGraph`로 한 번에 읽는다. 컬렉션은 `default_batch_fetch_size`로 모아 읽는다. 화면 전용 조회라면 DTO projection으로 필요한 컬럼만 읽는다. 재발은 테스트에서 SQL 수를 세어 막는다.

## 컬렉션을 fetch join하면서 페이지를 나누면 어떻게 되나요?

JOIN하면 row가 상품 수만큼 늘어서, `LIMIT`가 주문이 아니라 row를 센다. Hibernate는 7.3까지 `LIMIT` 없이 전부 읽어 메모리에서 잘랐고, 7.4부터는 주문을 먼저 자르는 subquery를 만든다.[^h74]

다만 7.4에는 같은 JPQL을 limit 없이 먼저 실행하면 limit가 무시되는 버그가 있다.[^hhh20943] 그래서 버전에 기대지 않고, 주문만 페이지로 읽은 뒤 컬렉션은 batch fetch에 맡긴다.

## @Transactional 안에서 예외를 잡았는데 왜 전부 rollback되나요?

안쪽 메서드도 `@Transactional`이면 같은 트랜잭션에 합류한다. 거기서 RuntimeException이 밖으로 나오는 순간 트랜잭션 전체에 rollback-only 표시가 붙는다. 바깥에서 예외를 잡아도 표시는 남아서 커밋할 때 `UnexpectedRollbackException`이 난다.[^tx-prop]

안쪽 실패와 상관없이 바깥을 저장해야 하면 `REQUIRES_NEW`로 나눈다. 이때 커넥션을 하나 더 쓰므로 커넥션 풀 크기를 함께 본다.

## OSIV를 켜야 하나요, 꺼야 하나요?

켜면 Controller에서도 Lazy Loading이 되어 편하다. 대신 화면이나 JSON을 만드는 동안 예상 못 한 SQL이 나가고, 커넥션을 오래 붙잡을 수 있다.

요청이 많은 API 서버에서는 끈다. Service에서 필요한 것을 모두 읽어 DTO로 돌려주면 된다. 관리자 화면처럼 요청이 적고 화면이 복잡하면 켜 두기도 한다.

## saveAll로 1만 건을 넣는데 느립니다. 왜 그런가요?

ID 전략이 `IDENTITY`인지 먼저 본다. INSERT를 해야 ID를 알 수 있어서 Hibernate가 batch insert를 끈다.[^hug] `batch_size`를 켜도 INSERT가 하나씩 나간다.

sequence를 쓸 수 있으면 `SEQUENCE`로 바꾸고 `hibernate.jdbc.batch_size`를 켠다. 못 바꾸면 그 작업만 `JdbcTemplate`이나 MyBatis로 한다. 직접 ID를 넣는 Entity라면 `save()`마다 SELECT가 한 번 더 나가는지도 확인한다.

# 최신 동향

- **컬렉션 fetch join + Pagination이 SQL로 들어갔다**: 2026년 5월의 Hibernate 7.4부터다.[^h74] Spring Boot는 4.1부터 7.4를 쓴다. 버전을 올리면 SQL이 바뀌고, limit가 무시되는 HHH-20943도 함께 들어온다. 수정 버전은 8.1이다.[^hhh20943]
- **Hibernate 8과 Jakarta Persistence 4.0**: 8.0은 2026년 12월에 CR3까지 나왔다.[^hrel] 4.0 명세는 `@ManyToOne`의 기본을 LAZY로 바꾸는 설정, 여러 ID를 한 번에 읽는 `findMultiple()`을 더하고 Java 21을 요구한다.[^jpa40]
- **Querydsl은 fork가 이어 간다**: 원본은 2024년 1월의 5.1.0에서 멈췄다. OpenFeign fork는 2026년 12월에만 injection을 막는 보안 버전을 여러 번 냈다.[^qdsl-rel] fork를 쓴다면 BOM으로 버전을 맞추고 자주 올린다.
- **옛 Session API가 사라졌다**: 2025년 5월의 Hibernate 7.0이 `save`, `update`, `saveOrUpdate`를 없앴다.[^h70mig] Spring Boot 3에서 4로 올릴 때 함께 고친다.

# 이어지는 레슨

## 먼저

- [SQL](sql.md): JOIN과 인덱스를 알아야 나가는 SQL을 판단한다
- [Spring Boot](spring-boot.md): bean과 proxy, 설정이 읽히는 순서

## 다음

- [MyBatis](mybatis.md): SQL을 직접 쓰는 반대편 선택
- [Flyway](flyway.md): `ddl-auto` 대신 테이블 변경을 버전으로 관리하기
- [중복 저장 막기](../concepts/duplicate-save.md): lock이 아니라 유니크 인덱스로 막아야 하는 문제
- [Lombok과 Jackson](lombok-jackson.md): Entity에 `@Data`를 쓰지 않는 이유
- [전자정부 표준프레임워크](egovframe.md): 공공 표준에서 JPA와 MyBatis를 고르는 기준

[^intro]: Hibernate: A Short Guide to Hibernate 7
[^hug]: Hibernate ORM 7.4 User Guide
[^jpa32]: Jakarta Persistence 3.2 명세
[^jpa40]: Jakarta Persistence 4.0 (Under Development)
[^h74]: Hibernate: What's New in 7.4
[^h70mig]: Hibernate: 7.0 Migration Guide
[^h70]: Hibernate: What's New in 7.0
[^hrel]: Hibernate ORM: Releases
[^hhh20943]: Hibernate Jira: HHH-20943
[^boot-props]: Spring Boot: Common Application Properties
[^boot-da]: Spring Boot: Data Access
[^boot-test]: Spring Boot: Testing Spring Boot Applications
[^boot-bom]: Spring Boot 4.2.1 의존성 버전 목록
[^sd-new]: Spring Data JPA: Persisting Entities
[^sd-query]: Spring Data JPA: JPA Query Methods
[^sd-proj]: Spring Data JPA: Projections
[^sd-tx]: Spring Data JPA: Transactionality
[^sd-lock]: Spring Data JPA: Locking
[^sd-audit]: Spring Data JPA: Auditing
[^sd-qdsl]: Spring Data JPA: Querydsl Extension
[^tx-prop]: Spring Framework: Transaction Propagation
[^tx-ann]: Spring Framework: Using @Transactional
[^qdsl-of]: OpenFeign/querydsl 저장소
[^qdsl-rel]: OpenFeign/querydsl: Releases
[^qdsl-old]: querydsl/querydsl 저장소
[^qdsl-cve]: GitHub Advisory: Querydsl HQL injection (CVE-2024-49203)
