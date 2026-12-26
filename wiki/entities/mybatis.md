---
type: Entity
title: MyBatis
description: SQL을 직접 쓰고 결과 매핑을 맡기는 MyBatis에서 SQL Injection, Dynamic SQL의 함정, resultMap, 대량 INSERT, local cache를 다루는 법.
tags: [mybatis, sql, java, spring, database, backend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: mybatis.lesson.json
sources:
  - id: conf
    resource: https://mybatis.org/mybatis-3/configuration.html
    title: "MyBatis 3: Configuration"
  - id: map
    resource: https://mybatis.org/mybatis-3/sqlmap-xml.html
    title: "MyBatis 3: Mapper XML Files"
  - id: dyn
    resource: https://mybatis.org/mybatis-3/dynamic-sql.html
    title: "MyBatis 3: Dynamic SQL"
  - id: api
    resource: https://mybatis.org/mybatis-3/java-api.html
    title: "MyBatis 3: Java API"
  - id: log
    resource: https://mybatis.org/mybatis-3/logging.html
    title: "MyBatis 3: Logging"
  - id: sp-tx
    resource: https://mybatis.org/spring/transactions.html
    title: "MyBatis-Spring: Transactions"
  - id: sp-session
    resource: https://mybatis.org/spring/sqlsession.html
    title: "MyBatis-Spring: Using an SqlSession"
  - id: sp-map
    resource: https://mybatis.org/spring/mappers.html
    title: "MyBatis-Spring: Injecting Mappers"
  - id: boot
    resource: https://mybatis.org/spring-boot-starter/mybatis-spring-boot-autoconfigure/
    title: "MyBatis-Spring-Boot-Starter"
  - id: boot-test
    resource: https://mybatis.org/spring-boot-starter/mybatis-spring-boot-test-autoconfigure/
    title: "MyBatis-Spring-Boot-Starter-Test"
  - id: boot-pom
    resource: https://repo1.maven.org/maven2/org/mybatis/spring/boot/mybatis-spring-boot/4.1.0/mybatis-spring-boot-4.1.0.pom
    title: "mybatis-spring-boot 4.1.0 의존성 버전"
  - id: rel
    resource: https://github.com/mybatis/mybatis-3/releases
    title: "MyBatis 3: GitHub releases"
  - id: ognl-pr
    resource: https://github.com/mybatis/mybatis-3/pull/3842
    title: "MyBatis 3: shaded OGNL 3.4.16 (PR 3842)"
  - id: ognl-cve
    resource: https://github.com/advisories/GHSA-crwc-vw2r-qr6m
    title: "GitHub Advisory: OGNL (CVE-2026-113730)"
  - id: pglim
    resource: https://www.postgresql.org/docs/current/limits.html
    title: "PostgreSQL: Limits"
  - id: mslim
    resource: https://learn.microsoft.com/en-us/sql/sql-server/maximum-capacity-specifications-for-sql-server
    title: "SQL Server: Maximum capacity specifications"
  - id: pagehelper
    resource: https://github.com/pagehelper/Mybatis-PageHelper
    title: "Mybatis-PageHelper 저장소"
---

# 한 줄 정의

자바 메서드와 내가 쓴 SQL을 짝지어 실행하고 결과 row를 객체로 매핑해 주는 SQL Mapper로, 복잡한 조회를 SQL 그대로 다루고 싶을 때 쓴다.

# 핵심 용어

- **SQL Mapper**: SQL은 사람이 쓰고, 값 넣기와 결과 매핑은 라이브러리가 맡는 방식. ORM은 SQL까지 만든다.
- **`#{}`**: 값을 `?`로 바꿔 PreparedStatement에 binding한다. 값은 언제나 이쪽이다.
- **`${}`**: 문자열을 SQL에 그대로 끼워 넣는다. 테이블과 컬럼 이름에만, 허용 목록을 거쳐 쓴다.
- **Dynamic SQL**: `<if>`, `<where>`, `<foreach>` 같은 태그로 조건에 따라 SQL을 조립하는 기능.
- **OGNL(Object-Graph Navigation Language)**: `test="…"` 안에서 쓰는 식의 언어. 자바와 비교 규칙이 다르다.
- **resultMap**: 결과 컬럼을 객체의 어느 필드에 넣고 어떻게 묶을지 적은 규칙.
- **SqlSession**: SQL을 실행하는 단위. 스프링에서는 트랜잭션과 함께 살고, local cache를 하나씩 갖는다.
- **ExecutorType.BATCH**: 같은 SQL에 값을 여러 벌 모아 보내는 실행 방식.

# 외워둘 숫자

- 한 문장의 parameter 한도: PostgreSQL 65,535개[^pglim], SQL Server 2,100개[^mslim]
- `mapUnderscoreToCamelCase` 기본값: `false`[^conf]
- `localCacheScope` 기본값: `SESSION`[^conf]
- `defaultExecutorType` 기본값: `SIMPLE`[^conf]
- `autoMappingUnknownColumnBehavior` 기본값: `NONE`(모르는 컬럼을 조용히 무시)[^conf]
- 버전: MyBatis 3.6.0은 Java 11 이상[^rel], Starter 4.x는 Spring Boot 4.0 이상과 Java 17 이상[^boot]

# 전체 정리

## 시작하기: Spring Boot Starter와 첫 Mapper

Starter와 JDBC 드라이버를 넣으면 `SqlSessionFactory`와 `SqlSessionTemplate`을 만들고 `@Mapper`가 붙은 인터페이스를 찾아 bean으로 등록한다.[^boot]

```xml
<dependency>
  <groupId>org.mybatis.spring.boot</groupId>
  <artifactId>mybatis-spring-boot-starter</artifactId>
  <version>4.1.0</version>
</dependency>
```

```java
@Mapper
public interface ItemMapper {
    @Select("select id, name, price from item where id = #{id}")
    Item find(long id);
}
```

Spring Boot가 버전을 관리해 주지 않으므로 직접 적는다. Boot 버전과 맞춰야 한다.

| Starter | Spring Boot | Java |
|---|---|---|
| 4.x | 4.0 이상 | 17 이상 |
| 3.x | 3.2 ~ 3.5 | 17 이상 |
| 2.3 | 2.7 | 8 이상 |

Starter 4.1.0이 가져오는 MyBatis는 3.5.19다.[^boot-pom] 더 새 버전을 쓰려면 `org.mybatis:mybatis`를 직접 적는다. Spring Boot 4.2.1에서 3.6.0으로 바꿔 이 레슨의 예제를 돌려 봤고 그대로 동작했다. Mapper가 많으면 `@Mapper`를 하나씩 붙이는 대신 설정 클래스에 `@MapperScan("shop.mapper")`를 쓴다.[^sp-map]

## Mapper: XML과 애너테이션

SQL을 적는 자리는 두 곳이고 한 프로젝트에서 섞어 쓸 수 있다.

| | 애너테이션 | XML |
|---|---|---|
| 좋은 때 | 한두 줄짜리 고정 SQL | 긴 SQL, Dynamic SQL, resultMap |
| Dynamic SQL | `<script>`로 감싼다. 읽기 어렵다 | 태그를 그대로 쓴다 |
| 특수 문자 | 그대로 | `<`는 `&lt;` 또는 `<![CDATA[ … ]]>` |

XML의 `namespace`는 인터페이스의 전체 이름, `id`는 메서드 이름과 같아야 한다.

```xml
<mapper namespace="shop.ItemMapper">
  <select id="findCheap" resultType="shop.Item">
    select id, name, price from item where price &lt; #{max}
  </select>
</mapper>
```

가장 흔한 오류는 `Invalid bound statement (not found)`다. 이 순서로 본다.

1. `namespace`와 `id`가 인터페이스와 글자까지 같은가
2. `mybatis.mapper-locations`가 XML의 위치를 가리키는가
3. 빌드 결과물(`target/classes`, `build/resources`)에 XML이 들어갔는가. `src/main/java` 안에 둔 XML은 보통 복사되지 않는다

메서드 이름으로 짝을 짓기 때문에 **같은 이름의 메서드를 overload할 수 없다**.

## 설정: 꼭 바꿀 것 네 가지

Spring Boot에서는 `mybatis.*`에 적는다. XML 설정 파일(`config-location`)과 `mybatis.configuration.*`은 함께 쓸 수 없다.[^boot]

```properties
mybatis.mapper-locations=classpath:mapper/**/*.xml
mybatis.type-aliases-package=shop.dto
mybatis.configuration.map-underscore-to-camel-case=true
mybatis.configuration.auto-mapping-unknown-column-behavior=WARNING
mybatis.configuration.default-statement-timeout=30
```

| 설정 | 기본값 | 바꾸는 이유 |
|---|---|---|
| `mapUnderscoreToCamelCase` | `false` | `member_name`을 `memberName`에 넣는다 |
| `autoMappingUnknownColumnBehavior` | `NONE` | 이름이 안 맞는 컬럼을 알려 준다 |
| `defaultStatementTimeout` | 없음 | 느린 SQL이 스레드를 붙잡지 않게 한다 |
| `defaultFetchSize` | 없음 | 큰 결과를 나눠 받는다 |

`autoMappingUnknownColumnBehavior`가 특히 쓸모 있다. `select name as item_name`처럼 별칭을 잘못 적으면 기본값에서는 `Item(1,null,30000)`이 조용히 나온다. `FAILING`으로 바꾸면 이렇게 멈춘다.

```text
SqlSessionException: Unknown column is detected on 'shop.ItemMapper.typo' auto-mapping. Mapping parameters are [columnName=item_name,propertyName=item_name,propertyType=null]
```

개발과 테스트에서는 `FAILING`, 운영에서는 `WARNING`이 무난하다.

## Parameter: #{}, ${}, @Param

`#{}`와 `${}`의 차이는 단계 2에서 다뤘다. 넘기는 방법은 세 가지다.

| 넘기는 것 | SQL에서 쓰는 이름 |
|---|---|
| 값 하나 | `#{아무 이름}` |
| 값 여러 개 | `@Param("min") int min` → `#{min}` |
| 객체, record | 필드 이름 `#{name}` |

목록을 넘길 때는 `@Param("ids")`를 붙여야 `collection="ids"`로 부를 수 있다.

**정렬 컬럼**은 `#{}`로 못 한다. `order by ?`에 `price`를 넣으면 컬럼이 아니라 **글자 값**으로 읽혀, 오류 없이 정렬만 안 된다. 직접 돌려 보면 30,000원, 15,000원, 0원이 그대로 나왔다. 두 방법 중 하나를 쓴다.

```xml
<choose>
  <when test="sort == 'price'">order by price desc</when>
  <when test="sort == 'name'">order by name</when>
  <otherwise>order by id</otherwise>
</choose>
```

```java
private static final Map<String, String> SORT = Map.of("price", "price desc", "name", "name");
String orderBy = SORT.getOrDefault(input, "id");   // 이 값만 ${orderBy}에 넣는다
```

`null`을 넣을 때 드라이버가 타입을 몰라 오류를 내는 DB가 있다. 그때는 `#{memo,jdbcType=VARCHAR}`로 알려 준다.[^map]

`LIKE`는 `'%${q}%'`로 쓰지 않는다. `concat('%', #{q}, '%')`나 `<bind>`를 쓴다. 입력에 든 `%`와 `_`는 와일드카드로 읽히므로 글자로 찾으려면 escape한다.

## Dynamic SQL: 태그 전체와 함정

| 태그 | 하는 일 |
|---|---|
| `<if test>` | 참일 때만 넣는다 |
| `<choose>` `<when>` `<otherwise>` | 하나만 고른다 |
| `<where>` | 내용이 있으면 `WHERE`를 붙이고 앞의 `AND`, `OR`를 뗀다 |
| `<set>` | `SET`을 붙이고 끝의 쉼표를 뗀다 |
| `<trim>` | 앞뒤에 붙이고 뗄 것을 직접 정한다 |
| `<foreach>` | 목록만큼 반복한다 |
| `<bind>` | 계산한 값에 이름을 붙인다 |
| `<sql>` `<include>` | 겹치는 조각을 나눠 쓴다 |

돌려 보며 확인한 함정이다.

| 코드 | 벌어지는 일 | 고치기 |
|---|---|---|
| 숫자에 `price != ''` | 0이 빈 값으로 판정돼 조건이 빠진다 | `price != null`만 |
| `type == 'A'` | `NumberFormatException` | `type == 'A'.toString()` |
| 빈 목록 `<foreach>` | `syntax error at end of input` | `!ids.isEmpty()`를 먼저 |
| `<set>`에 바꿀 것이 없음 | `update item where id = ?` 문법 오류 | 부르기 전에 막는다 |
| `next.type != null`인데 `next`가 null | 버전에 따라 다르다 (아래) | `next != null and next.type != null` |

마지막 것은 버전을 올릴 때 터진다. 같은 코드가 3.5.19에서는 그냥 거짓이었고, 3.5.20과 3.6.0에서는 예외가 났다.[^ognl-pr]

```text
OgnlException: source is null for getProperty(null, "type")
```

**UPDATE와 DELETE의 `<where>`는 특히 조심한다.** 조건이 모두 빠지면 테이블 전체가 바뀐다. 이런 문장에는 `where id = #{id}`를 태그 밖에 고정해 둔다.

## resultMap과 자동 매핑

컬럼 이름과 필드 이름이 같으면 `resultType`만으로 된다. 다르거나 객체 안에 객체가 있으면 `resultMap`을 쓴다.

```xml
<resultMap id="orderMap" type="Order">
  <id property="id" column="id"/>
  <result property="memberName" column="member_name"/>
  <association property="coupon" javaType="Coupon" columnPrefix="cp_">
    <id property="id" column="id"/>
  </association>
  <collection property="items" ofType="Item" columnPrefix="item_">
    <id property="id" column="id"/>
    <result property="name" column="name"/>
  </collection>
</resultMap>
```

| 태그 | 뜻 |
|---|---|
| `<id>` | 같은 객체인지 가르는 컬럼. 빠지면 모든 컬럼을 비교하고 잘못 묶일 수 있다 |
| `<result>` | 컬럼 하나 → 필드 하나 |
| `<association>` | 객체 하나 (주문 → 쿠폰) |
| `<collection>` | 목록 (주문 → 상품들) |
| `<constructor>` | 생성자로 만든다. 불변 객체에 쓴다 |
| `<discriminator>` | 컬럼 값에 따라 다른 타입으로 만든다 |

자동 매핑은 `PARTIAL`이 기본이라, 안에 `<collection>`이나 `<association>`이 있는 resultMap은 바깥 컬럼도 직접 적어야 한다.[^conf]

컬렉션이 두 개면 JOIN 한 번에 묶지 않는다. 상품 3개와 쿠폰 2장이면 6 row가 된다. 두 번째 컬렉션은 주문 ID를 모아 `where order_id in (…)`로 따로 읽고 자바에서 붙인다. SQL이 2번이면 N+1이 아니다.

## TypeHandler: 자바 타입과 DB 타입 사이

**TypeHandler**는 값을 넣고 꺼낼 때 타입을 바꾸는 클래스다. enum은 기본이 이름(`EnumTypeHandler`)이다. JPA의 기본이 순서 번호인 것과 반대다. 목록, JSON, 코드값처럼 기본에 없는 것만 직접 만든다.

```java
public class TagsHandler extends BaseTypeHandler<List<String>> {
    @Override
    public void setNonNullParameter(PreparedStatement ps, int i, List<String> v, JdbcType t) throws SQLException {
        ps.setString(i, String.join(",", v));
    }
    @Override
    public List<String> getNullableResult(ResultSet rs, String col) throws SQLException {
        String s = rs.getString(col);
        return s == null || s.isEmpty() ? List.of() : List.of(s.split(","));
    }
    // 컬럼 번호로 읽는 것과 CallableStatement용도 같은 방식으로 구현한다
}
```

```xml
update item set tags = #{tags,typeHandler=shop.TagsHandler} where id = #{id}
<result property="tags" column="tags" typeHandler="shop.TagsHandler"/>
```

돌려 보면 `[신상, 할인]`이 DB에 `신상,할인`으로 저장되고 다시 목록으로 나온다.

**넣을 때와 꺼낼 때 둘 다** 적어야 한다. 한쪽만 적으면 저장은 되는데 읽을 때 깨진다. 모든 곳에 적용하려면 `mybatis.type-handlers-package`로 등록한다. 다만 `List`처럼 넓은 타입을 전체에 등록하면 상관없는 필드까지 바뀌므로, 이런 것은 쓰는 자리에만 적는다.

## Pagination: LIMIT, RowBounds, PageHelper

| 방법 | 자르는 곳 | 평가 |
|---|---|---|
| SQL에 `LIMIT`, `OFFSET` | DB | 기본 |
| `RowBounds` | 자바 | 쓰지 않는다 |
| PageHelper | DB (SQL을 고쳐 준다) | 편하지만 규칙을 지켜야 한다 |

**RowBounds**는 이름만 보면 편해 보인다. 하지만 `new RowBounds(0, 1)`로 불러도 나간 SQL은 `select id,name,price from item order by id`였다. `LIMIT`가 없고 결과에서 건너뛰며 읽는다.

목록과 전체 건수는 같은 조건을 써야 하므로 `<sql>` 조각으로 나눈다.

```xml
<sql id="searchWhere">
  <where><if test="min != null">and price &gt;= #{min}</if></where>
</sql>
<select id="page" resultType="Item">
  select id, name, price from item <include refid="searchWhere"/>
  order by id limit #{size} offset #{offset}
</select>
<select id="count" resultType="long">select count(*) from item <include refid="searchWhere"/></select>
```

주문과 상품을 JOIN하면서 페이지를 나눌 때는 주문을 먼저 자른다. `LIMIT 2`를 맨 끝에 붙였을 때는 주문 1건, subquery 안에 넣었을 때는 주문 2건이 나왔다.

```sql
select o.id, o.member_name, i.id as item_id, i.name as item_name
from (select id, member_name from orders order by id limit #{n}) o
left join order_item oi on oi.order_id = o.id
left join item i on i.id = oi.item_id
order by o.id, i.id
```

PageHelper[^pagehelper]는 `PageHelper.startPage()`를 부른 **바로 다음 조회**에 적용된다. ThreadLocal에 담아 두기 때문에 둘 사이에 다른 코드가 끼면 엉뚱한 조회가 잘린다.

## 대량 INSERT와 ExecutorType

`<foreach>`와 parameter 한도는 단계 7, 속도 비교는 단계 8에 있다. 스프링에서 BATCH를 쓰는 방법은 BATCH용 `SqlSessionTemplate`을 따로 두는 것이다.[^sp-session]

```java
@Bean
public SqlSessionTemplate batchTemplate(SqlSessionFactory factory) {
    return new SqlSessionTemplate(factory, ExecutorType.BATCH);
}

@Transactional
public void importItems(List<Item> items) {
    ItemMapper mapper = batchTemplate.getMapper(ItemMapper.class);
    for (int i = 0; i < items.size(); i++) {
        mapper.insert(items.get(i));
        if (i % 1000 == 999) batchTemplate.flushStatements();
    }
}
```

`SqlSessionTemplate` bean을 직접 만들면 Starter가 기본 template을 만들지 않는다. 기본용도 함께 선언하고 `@Primary`를 붙인다.

| ExecutorType | 하는 일 |
|---|---|
| `SIMPLE` (기본) | 매번 문장을 준비한다 |
| `REUSE` | 준비한 문장을 다시 쓴다 |
| `BATCH` | 모아서 보낸다 |

조심할 것은 세 가지다.

- **같은 트랜잭션에서 SIMPLE과 섞을 수 없다.** 먼저 다른 Mapper를 부르고 BATCH를 부르니 `Cannot change the ExecutorType when there is an existing transaction`이 났다.
- 트랜잭션 없이 쓰면 호출마다 세션이 닫혀 하나씩 나간다.
- `useGeneratedKeys`를 켜면 PostgreSQL에서는 하나씩 넣는 것과 비슷하게 느려졌다. 키가 필요 없으면 끈다.

수십만 건이 넘으면 PostgreSQL의 `COPY`나 [Spring Batch](spring-batch.md)를 본다.

## Stored Procedure와 databaseId

**Stored Procedure**는 `statementType="CALLABLE"`로 부른다. 값을 돌려받는 parameter에는 `mode`와 `jdbcType`을 적는다. 결과는 반환값이 아니라 **넘긴 Map이나 객체 안에** 채워진다.[^map]

```xml
<select id="restock" statementType="CALLABLE">
  call restock(#{id,mode=IN,jdbcType=INTEGER}, #{qty,mode=INOUT,jdbcType=INTEGER})
</select>
```

```java
var p = new HashMap<String, Object>(Map.of("id", 1, "qty", 5));
mapper.restock(p);
System.out.println(p);   // {qty=15, id=1}
```

흔히 쓰는 `{call …}` 표기를 PostgreSQL 프로시저에 쓰니 `restock(integer, integer) is a procedure. Hint: To call a procedure, use CALL.`이 났다. 중괄호를 빼면 된다.

**databaseId**는 DB마다 다른 SQL을 고르는 기능이다. 같은 `id`를 여러 개 두고 표시만 다르게 붙인다.[^conf]

```java
@Bean
public DatabaseIdProvider databaseIdProvider() {
    var names = new Properties();
    names.put("PostgreSQL", "postgresql");
    names.put("Oracle", "oracle");
    var provider = new VendorDatabaseIdProvider();
    provider.setProperties(names);
    return provider;
}
```

```xml
<select id="now" resultType="string" databaseId="oracle">select to_char(sysdate) from dual</select>
<select id="now" resultType="string" databaseId="postgresql">select now()::text</select>
```

표시가 없는 것은 기본값이 되고, 맞는 표시가 있으면 그것이 이긴다. 한 서비스가 **서로 다른 DB 두 개에 동시에** 붙는 것은 다른 문제다. 그때는 DataSource, `SqlSessionFactory`, `@MapperScan`의 패키지와 트랜잭션 매니저를 DB마다 하나씩 만든다.

## 트랜잭션과 cache

MyBatis-Spring은 트랜잭션 매니저를 따로 두지 않고 스프링의 것을 쓴다. `@Transactional` 하나에 `SqlSession` 하나가 붙는다.[^sp-tx] Mapper를 두 번 부르는 저장 로직에 `@Transactional`이 없으면 두 번째가 실패해도 첫 번째는 남는다.

| | local cache | second level cache |
|---|---|---|
| 범위 | `SqlSession` 하나 | Mapper의 namespace 하나 |
| 기본 | 켜져 있고 끌 수 없다 | `<cache/>`를 적어야 켜진다 |
| 비워지는 때 | INSERT, UPDATE, DELETE, 커밋, rollback | 같은 namespace의 쓰기 |

**local cache**는 같은 Mapper로 고치면 비워지지만, 다른 통로로 고친 것은 모른다. 트랜잭션 안에서 상품을 읽고 `JdbcTemplate`으로 가격을 1원으로 바꾼 뒤 다시 읽어 봤다.

```text
mapper=30000 jdbc=1
```

**second level cache**는 거의 쓰지 않는다. 비우는 범위가 namespace라서, 주문 Mapper가 회원 테이블을 JOIN해 두면 회원 Mapper가 이름을 바꿔도 주문 쪽 캐시는 그대로다. 서버가 여러 대면 서버마다 값도 다르다. 캐시가 필요하면 Service에서 [Spring Cache](spring-cache.md)와 [Redis](redis.md)로 한다.

## JPA와 함께 쓰기

저장과 수정은 [JPA](jpa-hibernate.md), 검색과 통계는 MyBatis로 나누는 구성이다. 두 starter를 함께 넣고 DataSource가 하나면 `JpaTransactionManager`가 트랜잭션을 맡고 둘 다 같은 커넥션을 쓴다.

지켜야 할 규칙은 세 가지다.

1. **Mapper를 부르기 전에 flush한다.** JPA로 저장한 값은 flush 전까지 DB에 없다. Mapper로 먼저 세고 flush하면 local cache 때문에 여전히 옛 값이 나온다. 단계 10에서 확인했다.
2. **MyBatis로 고친 뒤 JPA로 읽지 않는다.** 영속성 컨텍스트가 옛 Entity를 돌려준다. 꼭 해야 하면 `em.clear()`를 한다.
3. **같은 테이블의 쓰기는 한쪽만 맡는다.** MyBatis의 UPDATE는 `@Version`을 올리지 않아 Optimistic Lock이 뚫리고, Auditing 컬럼도 비게 된다.

| 일 | 맡길 곳 |
|---|---|
| 회원 정보 수정, 주문 저장 | JPA |
| 조건이 열 개인 검색 화면 | MyBatis 또는 Querydsl |
| 월별 매출 통계 | MyBatis |
| 엑셀 1만 건 올리기 | MyBatis foreach 또는 `JdbcTemplate` |

작은 서비스라면 하나만 쓰는 편이 낫다. 둘을 함께 쓰면 규칙을 모두가 알아야 한다.

## 테스트와 SQL 로그

`@MybatisTest`는 Mapper에 필요한 것만 띄우고 테스트마다 rollback한다.[^boot-test] 기본은 내장 DB로 바꿔 끼우므로, 실제 DB의 문법을 확인하려면 `Replace.NONE`을 준다. 아래 테스트는 PostgreSQL 17에서 통과했다.

```java
@MybatisTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
class ItemMapperTest {
    @Autowired ItemMapper mapper;

    @Test
    void 조건이_없으면_전부_나온다() {
        mapper.insert(new Item("키보드", 30000));
        assertThat(mapper.search(new Search(null, null, null)))
            .extracting(Item::getName).contains("키보드");
    }
}
```

Dynamic SQL은 **조건을 모두 뺀 경우, 하나만 넣은 경우, 0과 빈 목록**을 꼭 테스트한다. SQL 오타가 앱을 켤 때가 아니라 그 조건으로 부를 때 드러나기 때문이다.

로그는 Mapper의 패키지에 DEBUG를 준다.[^log]

```properties
logging.level.shop.mapper=debug
```

```text
==>  Preparing: update item SET price = ? where id = ?
==> Parameters: 16000(Integer), 2(Long)
<==    Updates: 1
```

`Parameters` 줄에 값이 그대로 찍히므로 운영에서 켜면 개인정보가 로그에 남는다. `TRACE`로 낮추면 결과 row까지 나온다. `mybatis.configuration.log-impl`에 `StdOutImpl`을 적는 글이 많지만, 로그 파일과 수준 조절이 안 되므로 위 방법을 쓴다.

## 더 깊이

- **Interceptor(plugins)**: 실행 전후에 끼어든다. Pagination, 감사 컬럼 채우기에 쓴다. [공식 문서](https://mybatis.org/mybatis-3/configuration.html#plugins)
- **SQL Builder**: 자바 코드로 SQL을 조립하는 `SQL` 클래스와 `@SelectProvider`. [공식 문서](https://mybatis.org/mybatis-3/statement-builders.html)
- **MyBatis Dynamic SQL**: XML 없이 타입이 있는 코드로 조건을 만드는 별도 라이브러리. [공식 문서](https://mybatis.org/mybatis-dynamic-sql/docs/introduction.html)
- **MyBatis Generator**: 테이블을 읽어 Mapper와 모델을 만든다. [공식 문서](https://mybatis.org/generator/)
- **Cursor와 ResultHandler**: 결과를 한꺼번에 메모리에 올리지 않고 하나씩 처리한다. [공식 문서](https://mybatis.org/mybatis-3/java-api.html)
- **Spring Batch 연동**: `MyBatisCursorItemReader`와 `MyBatisBatchItemWriter`. [공식 문서](https://mybatis.org/spring/batch.html)

# 면접 질문

## #{}와 ${}의 차이는 무엇인가요?

`#{}`는 SQL에 `?`를 두고 값을 PreparedStatement로 따로 보낸다. 입력에 따옴표가 있어도 값으로만 읽힌다. `${}`는 문자열을 SQL에 그대로 이어 붙여서 SQL Injection이 가능하다.[^map]

값은 언제나 `#{}`다. 다만 테이블 이름과 `ORDER BY`의 컬럼은 `?`로 쓸 수 없다. 그 자리만 `${}`를 쓰되, 사용자 입력을 바로 넣지 않고 허용한 이름 목록에서 골라 넣는다.

## MyBatis와 JPA 중 무엇을 고르나요?

객체를 읽어 고치고 저장하는 일이 많고 테이블을 새로 설계하면 JPA가 코드를 많이 줄인다. 여러 테이블을 엮는 조회와 통계가 많거나, 이미 있는 복잡한 테이블을 다뤄야 하면 MyBatis가 맞다.

함께 쓰기도 한다. 그때는 트랜잭션은 같이 쓰지만 캐시는 따로라서, Mapper를 부르기 전에 `em.flush()`를 한다고 답한다.

## MyBatis에서도 N+1이 생기나요?

생긴다. `<collection select="…">`로 nested select를 쓰면 주문마다 조회가 한 번씩 나간다. ORM의 문제가 아니라 연관 데이터를 하나씩 읽는 방식의 문제다.

JOIN 한 번으로 읽고 resultMap의 `<id>`로 묶는다. 같은 이름의 컬럼은 별칭과 `columnPrefix`로 나눈다. 컬렉션이 둘이면 두 번째는 ID를 모아 `IN`으로 따로 읽는다.

## 5만 건을 foreach로 넣었더니 실패했습니다. 왜인가요?

`?`의 수가 건수 × 컬럼 수라서 한도를 넘었다. PostgreSQL은 한 문장에 65,535개까지다.[^pglim] 컬럼이 14개면 4,681건이 끝이다.

1,000건씩 나눠 보내거나 `ExecutorType.BATCH`를 쓴다. BATCH는 문장이 짧아 한도와 상관없다. 대신 반환값이 건수가 아니고, 같은 트랜잭션에서 다른 ExecutorType과 섞을 수 없다.

## 같은 트랜잭션에서 다시 조회했는데 옛 값이 나옵니다. 왜인가요?

local cache 때문이다. 같은 `SqlSession`에서 같은 SQL과 같은 값이면 DB에 묻지 않고 아까 준 객체를 돌려준다.[^api] 스프링에서는 트랜잭션 하나가 `SqlSession` 하나다.

그 사이 `JdbcTemplate`이나 JPA로 값을 바꿨거나, 받은 객체를 코드에서 고쳤다면 틀린 값이 보인다. 받은 객체는 고치지 않고, 꼭 다시 읽어야 하는 조회에는 `flushCache="true"`를 붙인다.

# 최신 동향

- **MyBatis 3.6.0**: 2026년 10월에 나왔다. Java 11 이상이 필요하고, 생성자로 불변 컬렉션을 만드는 매핑과 `<foreach>` 안의 `<bind>`를 바로잡았다.[^rel] Java 8용은 `support-java8` 갈래에서 따로 낸다.
- **OGNL 보안 갱신**: 안에 든 OGNL의 CVE-2026-113730(3.4.12 이하)[^ognl-cve]이 3.6.0과 2026년 12월의 3.5.20에서 고쳐졌다. 보통의 사용으로는 악용하기 어렵다고 적혀 있지만 보안 스캐너에는 걸린다. 올리면 `a.b`에서 `a`가 null일 때 예외가 나므로 `test` 식을 먼저 점검한다.[^ognl-pr]
- **Spring Boot 4용 Starter**: 2026년 7월의 4.1.0이 최신이다. 이 버전은 아직 MyBatis 3.5.19를 가져온다.[^boot-pom] 위의 보안 갱신을 받으려면 버전을 직접 올려야 한다.

# 이어지는 레슨

## 먼저

- [SQL](sql.md): MyBatis는 SQL을 대신 써 주지 않는다

## 다음

- [JPA와 Hibernate](jpa-hibernate.md): SQL을 만들어 주는 반대편 선택
- [배치 처리](../concepts/batch-processing.md): 대량 저장을 나눠 돌리고 다시 시작하는 방법
- [Flyway](flyway.md): SQL이 기대하는 테이블을 버전으로 맞추기
- [전자정부 표준프레임워크](egovframe.md): `@EgovMapper`와 `EgovMap`으로 감싼 MyBatis

[^conf]: MyBatis 3: Configuration
[^map]: MyBatis 3: Mapper XML Files
[^dyn]: MyBatis 3: Dynamic SQL
[^api]: MyBatis 3: Java API
[^log]: MyBatis 3: Logging
[^sp-tx]: MyBatis-Spring: Transactions
[^sp-session]: MyBatis-Spring: Using an SqlSession
[^sp-map]: MyBatis-Spring: Injecting Mappers
[^boot]: MyBatis-Spring-Boot-Starter
[^boot-test]: MyBatis-Spring-Boot-Starter-Test
[^boot-pom]: mybatis-spring-boot 4.1.0 의존성 버전
[^rel]: MyBatis 3: GitHub releases
[^ognl-pr]: MyBatis 3: shaded OGNL 3.4.16 (PR 3842)
[^ognl-cve]: GitHub Advisory: OGNL (CVE-2026-113730)
[^pglim]: PostgreSQL: Limits
[^mslim]: SQL Server: Maximum capacity specifications
[^pagehelper]: Mybatis-PageHelper 저장소
