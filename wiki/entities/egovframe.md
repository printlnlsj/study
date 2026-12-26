---
type: Entity
title: 전자정부 표준프레임워크
description: 공공 Java 웹 시스템의 표준인 eGovFrame. 5개 환경 구성, EgovAbstractServiceImpl과 트랜잭션의 함정, ID Generation, 적용점검, 5.x 업그레이드와 보안 백포팅까지 정리한 전체.
tags: [egovframe, java, spring, backend, public-sector]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-26T00:00:00+09:00"
stale_after: "2027-06-26"
x-study-lesson: egovframe.lesson.json
sources:
  - id: about
    resource: https://www.egovframe.go.kr/home/sub.do?menuNo=9
    title: "표준프레임워크 포털: 소개와 적용 조건"
  - id: parts
    resource: https://www.egovframe.go.kr/home/sub.do?menuNo=11
    title: "표준프레임워크 포털: 구성 상세"
  - id: versions
    resource: https://www.egovframe.go.kr/home/sub.do?menuNo=12
    title: "표준프레임워크 포털: 버전별 구성"
  - id: relnote
    resource: https://www.egovframe.go.kr/home/sub.do?menuNo=33
    title: "표준프레임워크 포털: 실행환경 Release Notes"
  - id: comprel
    resource: https://www.egovframe.go.kr/home/sub.do?menuNo=48
    title: "표준프레임워크 포털: 공통컴포넌트 Release Notes"
  - id: license
    resource: https://www.egovframe.go.kr/home/sub.do?menuNo=23
    title: "표준프레임워크 포털: 라이선스"
  - id: spec5
    resource: https://www.egovframe.go.kr/home/faqinfo/faqinfoRead.do?menuNo=68&faqId=FAQ_0000000000000914
    title: "표준프레임워크 FAQ: 5.0 웹 실행환경 요구 스펙"
  - id: parent
    resource: https://www.egovframe.go.kr/home/faqinfo/faqinfoRead.do?menuNo=68&faqId=FAQ_0000000000000912
    title: "표준프레임워크 FAQ: Parent POM"
  - id: coord
    resource: https://www.egovframe.go.kr/home/faqinfo/faqinfoRead.do?menuNo=68&faqId=FAQ_0000000000000913
    title: "표준프레임워크 FAQ: groupId와 artifactId"
  - id: backport1
    resource: https://www.egovframe.go.kr/home/faqinfo/faqinfoRead.do?menuNo=68&faqId=FAQ_0000000000000943
    title: "표준프레임워크 FAQ: 5.1 beta, 4.3.1 보안 백포팅"
  - id: backport2
    resource: https://www.egovframe.go.kr/home/faqinfo/faqinfoRead.do?menuNo=68&faqId=FAQ_0000000000000944
    title: "표준프레임워크 FAQ: 5.1 beta 2, 4.3.2 보안 백포팅"
  - id: csrf
    resource: https://www.egovframe.go.kr/home/faqinfo/faqinfoRead.do?menuNo=68&faqId=FAQ_0000000000000933
    title: "표준프레임워크 FAQ: Spring Security CSRF 설정"
  - id: check
    resource: https://maven.egovframe.go.kr/publist/HDD1/public/documents/표준프레임워크_적용점검_가이드.pdf
    title: "표준프레임워크 적용점검 가이드 (PDF)"
  - id: compat
    resource: https://maven.egovframe.go.kr/publist/HDD1/public/documents/%ED%98%B8%ED%99%98%EC%84%B1%ED%99%95%EC%9D%B8_%EA%B0%80%EC%9D%B4%EB%93%9C%EB%9D%BC%EC%9D%B8_20260622.pdf
    title: "표준프레임워크 호환성확인 가이드라인 (PDF, 2026-06-22)"
  - id: overview
    resource: https://egovframework.github.io/egovframe-docs/egovframe-runtime/intro/overview/
    title: "eGovFrame Docs: 실행환경 소개"
  - id: exc
    resource: https://egovframework.github.io/egovframe-docs/egovframe-runtime/business-logic-layer/exception-handling/
    title: "eGovFrame Docs: Exception Handling"
  - id: idgen
    resource: https://egovframework.github.io/egovframe-docs/egovframe-runtime/foundation-layer/id-generated/
    title: "eGovFrame Docs: ID Generation"
  - id: property
    resource: https://egovframework.github.io/egovframe-docs/egovframe-runtime/foundation-layer/property/property-service/
    title: "eGovFrame Docs: Property Service"
  - id: crypto
    resource: https://egovframework.github.io/egovframe-docs/egovframe-runtime/foundation-layer/crypto/crypto-simplification/
    title: "eGovFrame Docs: Crypto 간소화 서비스"
  - id: session
    resource: https://egovframework.github.io/egovframe-docs/egovframe-runtime/foundation-layer/session-simplification/
    title: "eGovFrame Docs: Session 방식 접근제어 간소화"
  - id: centercut
    resource: https://egovframework.github.io/egovframe-docs/egovframe-runtime/batch-layer/batch-centercut-intro/
    title: "eGovFrame Docs: Center Cut"
  - id: cloud
    resource: https://egovframework.github.io/egovframe-docs/egovframe-runtime/intro/cloud-native-reference-architecture/
    title: "eGovFrame Docs: 클라우드 최적화 참조 아키텍처"
  - id: devenv
    resource: https://egovframework.github.io/egovframe-docs/egovframe-development/development-intro/developer-environment-introduction/
    title: "eGovFrame Docs: 개발자 개발환경"
  - id: src
    resource: https://github.com/eGovFramework/egovframe-runtime
    title: "egovframe-runtime 소스와 README"
  - id: comp
    resource: https://github.com/eGovFramework/egovframe-common-components
    title: "egovframe-common-components README"
  - id: spring
    resource: https://api.spring.io/projects/spring-framework/generations
    title: "Spring Framework 세대별 지원 기간 (Spring API)"
  - id: mybatis
    resource: https://egovframework.github.io/egovframe-docs/egovframe-runtime/persistence-layer/dataaccess-mybatis/
    title: "eGovFrame Docs: MyBatis"
---

# 한 줄 정의

공공 정보시스템의 Java 웹 개발에 쓰는 표준 프레임워크로, Spring과 MyBatis 위에 공통 규칙과 모듈(실행환경), 개발 도구, 재사용 컴포넌트를 묶어 정부가 배포하고 관리한다.

# 핵심 용어

- **실행환경(Runtime Environment)**: 업무 프로그램이 의존하는 jar 모음. `org.egovframe.rte`로 배포하며 Spring, MyBatis 위에 얹힌다.
- **공통컴포넌트(Common Component)**: 로그인, 게시판, 권한관리처럼 바로 가져다 고쳐 쓰는 기능 소스. 라이브러리가 아니라 소스 코드다.
- **EgovAbstractServiceImpl**: 모든 ServiceImpl이 상속해야 하는 추상 클래스. `processException()`과 `leaveaTrace()`를 준다.
- **EgovBizException**: 업무 규칙 위반을 알리는 exception. `Exception`을 상속한 checked exception이다.
- **EgovMapper / MapperConfigurer**: MyBatis Mapper 인터페이스에 붙이는 annotation과 그것을 찾아 bean으로 등록하는 scanner.
- **EgovMap**: 컬럼 이름을 camelCase key로 바꿔 담는 Map.
- **ID Generation(EgovIdGnrService)**: table, sequence, UUID로 중복 없는 ID를 만드는 서비스.
- **적용점검**: 공공사업 결과물이 표준프레임워크 규칙을 지켰는지 소스로 확인하는 무료 절차.
- **호환성확인**: 민간 솔루션이 표준프레임워크와 함께 쓸 수 있는지 확인하는 유료 절차.
- **보안 백포팅(Backporting)**: 지원이 끝난 Spring 버전에 새 보안 수정을 옮겨 심는 일. 버전 끝에 `-egov.N`이 붙는다.

# 외워둘 숫자

- 5개 구성: 실행환경, 개발환경, 운영환경, 관리환경, 공통컴포넌트[^parts]
- 필수 라이브러리 4개: `ptl-mvc`, `fdl-cmmn`, `fdl-logging`, `psl-dataaccess`[^check]
- 5.0 요구 스펙: JDK 17. WAS 배포는 Servlet 5.0(Tomcat 10.0), Boot는 Servlet 6.0(Tomcat 10.1)[^spec5]
- 개발환경(Eclipse) 구동: JDK 21[^spec5]
- 5.0의 기반: Spring 6.2.11, Spring Boot 3.5.6. 4.3은 Spring 5.3.37, Spring Boot 2.7.18[^versions]
- 적용점검 기간: 전체 약 2~3주, 비용 없음[^check]
- Spring OSS 지원 종료: 5.3.x는 2024-08-31, 6.2.x는 2026-06-30[^spring]

# 전체 정리

## 시작하기: Parent POM과 첫 실행

실행환경 jar는 Maven Central이 아니라 표준프레임워크 저장소에 있다. Parent POM을 상속하면 Spring과 실행환경 버전이 함께 맞춰진다.[^parent]

```xml
<parent>
  <groupId>org.egovframe.boot</groupId>
  <artifactId>egovframe-boot-starter-parent</artifactId>
  <version>5.1.0</version>
  <relativePath/>
</parent>

<repositories>
  <repository>
    <id>egovframe</id>
    <url>https://maven.egovframe.go.kr/maven/</url>
  </repository>
</repositories>

<dependencies>
  <dependency>
    <groupId>org.egovframe.rte</groupId>
    <artifactId>egovframe-rte-ptl-mvc</artifactId>
  </dependency>
  <dependency>
    <groupId>org.egovframe.rte</groupId>
    <artifactId>egovframe-rte-psl-dataaccess</artifactId>
  </dependency>
</dependencies>
```

의존성 두 개만 적어도 `fdl-cmmn`과 `fdl-logging`이 함께 들어온다. 5.1.0으로 받은 의존성을 보면 Spring이 `6.2.19-egov.2`다. 공식 Spring jar가 아니라 보안 수정을 더한 빌드다.

```text
org.egovframe.rte:egovframe-rte-ptl-mvc:jar:5.1.0
org.egovframe.rte:egovframe-rte-fdl-cmmn:jar:5.1.0
org.egovframe.rte:egovframe-rte-psl-dataaccess:jar:5.1.0
org.egovframe.rte:egovframe-rte-fdl-logging:jar:5.1.0
org.springframework:spring-core:jar:6.2.19-egov.2
org.springframework.boot:spring-boot:jar:3.5.16
org.mybatis:mybatis:jar:3.5.19
```

| 배포 방식 | Parent POM (5.x) |
|---|---|
| Spring Boot 실행 jar | `org.egovframe.boot:egovframe-boot-starter-parent` |
| WAS에 war 배포 | `org.egovframe.web:egovframe-web-config-parent` |

- 브라우저로 저장소 주소를 열면 403이 나오지만 Maven은 정상으로 받는다. 옛 문서에 있는 `www.egovframe.go.kr/maven`과 `maven.egovframe.kr:8080`은 더는 쓰지 못한다.
- 로깅은 Log4j2를 쓴다. Spring Boot의 `spring-boot-starter-logging`(Logback)은 exclusion으로 빼고 `spring-boot-starter-log4j2`를 넣는다.
- 5.1.0은 2026년 12월 기준 Beta 2다. 정식판은 5.0.2와 4.3.2다. **5.0.2는 Spring 6.2.11 그대로라 백포팅이 들어 있지 않다.** Spring patch 버전을 직접 올려 쓴다.[^src]

## 구성: 5개 환경과 8개 서비스 그룹

WAS에서 도는 Java 웹 애플리케이션이고, 새로 개발하는 시스템이 기존 시스템과 물리적·논리적으로 나뉘어 있어야 적용할 수 있다.[^about] 이름은 "프레임워크"지만 라이브러리만 있는 것이 아니다.[^parts]

| 구성 | 무엇인가 | 산출물에 들어가나 |
|---|---|---|
| 실행환경 | 업무 프로그램이 의존하는 jar | 들어간다 |
| 개발환경 | Eclipse 기반 IDE와 플러그인, VS Code 도구, CI와 형상관리 구성 | 들어가지 않는다 |
| 운영환경 | 모니터링, 배포, 배치 운영 도구 | 들어가지 않는다 |
| 관리환경 | 프레임워크 자체를 배포하고 관리하는 센터의 도구 | 들어가지 않는다 |
| 공통컴포넌트 | 로그인, 게시판, 권한관리 등의 소스 | 쓴 것만 들어간다 |

실행환경은 다시 8개 서비스 그룹으로 나뉜다. artifact 이름의 앞 글자가 그룹이다.[^overview]

| 그룹 | 접두어 | 하는 일 | 대표 모듈 |
|---|---|---|---|
| 공통기반(Foundation) | `fdl` | 예외, 로깅, ID, property, crypto, 접근제어, excel | `fdl-cmmn`, `fdl-idgnr` |
| 화면처리(Presentation) | `ptl` | Spring MVC, pagination, HTML filter, WebFlux | `ptl-mvc`, `ptl-reactive` |
| 업무처리(Business Logic) | (`fdl-cmmn`) | exception 처리, Spring Web Flow 가이드 | `fdl-cmmn` |
| 데이터처리(Persistence) | `psl` | MyBatis, JPA, MongoDB, R2DBC, Redis | `psl-dataaccess`, `psl-data-jpa` |
| 연계통합(Integration) | `itl` | 연계 인터페이스, Web Service | `itl-integration` |
| 배치처리(Batch) | `bat` | Spring Batch 확장 | `bat-core` |
| UX처리, 모바일 | | 모바일 웹 UI, 디바이스 API | 별도 배포 |

5.1에는 AI 모듈(`ai-core`, `ai-springai`, `ai-langchain4j`)이 더해졌다.[^src] 라이선스는 Apache License 2.0이라 상용 제품에도 쓸 수 있다.[^license]

## 핵심 개념: 계층 규칙과 상속

Spring을 안다면 새로 배울 것은 **계층마다 정해진 이름과 상속**이다. 적용점검이 보는 것도 이것이다.[^check]

| 계층 | 규칙 |
|---|---|
| Controller | 파일 이름 `*Controller.java`, `@Controller`나 `@RestController`. DAO를 직접 부르지 않고 Service를 거친다 |
| Service | 인터페이스 + `*ServiceImpl`. `@Service`를 붙이고 `EgovAbstractServiceImpl`을 상속한다 |
| DAO (MyBatis) | `@EgovMapper` 인터페이스 + `MapperConfigurer`, 또는 `EgovAbstractMapper` 상속 |
| DAO (JPA) | Repository 구성 |

아래는 5.1.0에서 실제로 돌린 코드다.

```java
@Service("orderService")
public class OrderServiceImpl extends EgovAbstractServiceImpl implements OrderService {

    private final OrderMapper orderMapper;
    private final EgovIdGnrService orderIdGnrService;

    public OrderServiceImpl(OrderMapper orderMapper, EgovIdGnrService orderIdGnrService) {
        this.orderMapper = orderMapper;
        this.orderIdGnrService = orderIdGnrService;
    }

    @Override
    public String order(String item) throws Exception {
        String no = orderIdGnrService.getNextStringId();
        orderMapper.insertOrder(no, item);
        return no;
    }

    @Override
    public void cancel(String no) throws Exception {
        if (orderMapper.deleteOrder(no) == 0) {
            throw processException("order.notfound", new String[] {no});
        }
    }
}
```

옛 예제는 `@Resource(name = "orderMapper")`로 field injection을 쓴다. 생성자 주입으로 바꿔도 규칙에 어긋나지 않는다. 여러 ServiceImpl이 함께 쓰는 상위 클래스를 하나 두고 그 클래스가 `EgovAbstractServiceImpl`을 상속하는 간접 상속도 인정된다.[^check]

## 공통기반: Exception 처리와 ID Generation

### Exception 처리: processException과 ExceptionTransfer

업무 규칙 위반은 메시지 key로 던진다. 문구는 `message.properties`에 두고 locale에 맞춰 읽는다.[^exc]

| 메서드 | 던지거나 돌려주는 것 | `@Transactional` 기본값에서 |
|---|---|---|
| `processException(key, args)` | `EgovBizException`(checked)을 **돌려준다**. `throw`를 직접 쓴다 | commit |
| `throwBizException(key, args)` | `EgovBizException`(checked)을 던진다 | commit |
| `newBizRuntimeException(key, args)` | `EgovBizRuntimeException`(unchecked)을 돌려준다. 5.1부터 있다 | rollback |
| `leaveaTrace(key)` | 던지지 않는다. 흐름을 유지한 채 trace만 남긴다 | commit |

`ExceptionTransfer`는 ServiceImpl 바깥에서 exception을 받는 AOP advice다. 종류에 따라 다르게 움직인다.[^src]

- `EgovBizException`: 등록한 handler(메일, 로그 등)를 실행하고 그대로 다시 던진다.
- `RuntimeException`: handler를 실행하고 던진다. `DataAccessException`은 SQL이 새지 않게 일반 문구로 바꾼다.
- 그 밖의 checked exception: `fail.common.msg` 메시지를 담은 exception으로 바꾼다.

조심할 것은 두 가지다. `processException("…");`처럼 `throw`를 빠뜨리면 아무 일도 일어나지 않는다. 그리고 checked exception이라 rollback 규칙을 꼭 확인해야 한다. 이 레슨의 5, 6단계가 그 이야기다.

### ID Generation: table, sequence, UUID

`EgovIdGnrService` 인터페이스 하나 뒤에 구현이 여럿이다.[^idgen]

| 구현 | 방식 | 언제 쓰나 |
|---|---|---|
| `EgovTableIdGnrServiceImpl` | 채번 table에서 `blockSize`만큼 미리 받아 메모리에서 나눠 준다 | 접두어가 붙은 번호, DB 종류와 무관해야 할 때 |
| `EgovSequenceIdGnrServiceImpl` | DB sequence를 부른다 | sequence가 있는 DB |
| `EgovUUIdGnrServiceImpl` | UUID | DB 없이 만들어야 할 때 |
| `EgovUuidV7GnrServiceImpl` | 시간 순서로 정렬되는 UUIDv7. 5.1부터 있다 | PK로 쓰면서 인덱스 성능을 지키고 싶을 때 |

```java
@Bean
public EgovTableIdGnrServiceImpl orderIdGnrService(DataSource dataSource) {
    var strategy = new EgovIdGnrStrategyImpl();
    strategy.setPrefix("ORD-");
    strategy.setCipers(5);
    strategy.setFillChar('0');
    var generator = new EgovTableIdGnrServiceImpl();
    generator.setDataSource(dataSource);
    generator.setStrategy(strategy);
    generator.setBlockSize(10);
    generator.setTable("IDS");
    generator.setTableName("ORDERS");
    return generator;
}
```

- **번호는 이어지지 않는다.** 서버마다 block을 따로 갖고, 재시작하면 남은 번호를 버린다. 업무 트랜잭션이 rollback돼도 번호는 돌아오지 않는다. 채번은 별도 트랜잭션(`REQUIRES_NEW`)에서 돈다.
- `blockSize`가 크면 DB를 덜 부르고 재시작할 때 더 많이 건너뛴다.
- 빈 번호가 없어야 하는 문서 번호에는 쓰지 않는다. 업무 트랜잭션 안에서 번호 row를 잠그고 올려야 한다.
- 5.0.0과 4.3.0의 채번 SELECT에는 `FOR UPDATE`가 없었다. WAS 여러 대가 같은 block을 받을 수 있었고, 5.0.1과 4.3.1에서 고쳤다.[^src] SQL Server는 이 구문을 지원하지 않는다. 4.3.1 이상의 4.3에서는 `selectForUpdate`를 `false`로 끌 수 있지만 5.x에는 그 설정이 없으므로 sequence 방식을 쓴다.

## 데이터처리와 배치처리

### MyBatis와 JPA: EgovMapper, EgovMap

MyBatis의 원리는 [MyBatis](mybatis.md) 레슨에 있다. 여기서는 표준프레임워크가 더한 것만 본다.[^mybatis]

```java
@EgovMapper
public interface OrderMapper {
    int insertOrder(@Param("no") String no, @Param("item") String item);
    int deleteOrder(String no);
    List<EgovMap> selectOrders();
}
```

`MapperConfigurer`는 `basePackage`에서 **`@EgovMapper`가 붙은 인터페이스만** 찾고, `sqlSession`이라는 이름의 bean을 쓴다. MyBatis의 `@Mapper`를 붙이면 등록되지 않아 시작할 때 실패한다.

```text
Parameter 0 of constructor in shop.order.service.impl.OrderManager required a bean of type
'shop.order.service.impl.OrderMapper' that could not be found.
```

`EgovMap`은 `ORDER_NO`를 `orderNo`로 바꿔 담는다. DTO 없이 JSON이나 화면으로 넘기기 편하다. 대신 원래 컬럼 이름으로 꺼내면 오류 없이 `null`이다.

```text
EgovMap {orderNo=A1, itemNm=키보드} / ORDER_NO=null
```

| 선택 | 적합한 곳 | 조심할 것 |
|---|---|---|
| `EgovMap` | 컬럼이 자주 바뀌는 목록, 통계 | key 오타를 컴파일러가 못 잡는다 |
| DTO(VO) | 저장, 여러 곳에서 쓰는 데이터 | 클래스를 만들어야 한다 |
| `psl-data-jpa` | 저장이 중심인 도메인 | [JPA](jpa-hibernate.md)의 N+1과 영속성 컨텍스트 |
| `EgovAbstractDAO` (iBatis) | 옛 시스템 유지보수 | 새로 쓰지 않는다 |

Mapper XML 경로는 `classpath*:/sqlmap/**/*.xml`처럼 `classpath*:`로 적는다. `classpath:mapper*.xml`로 적었더니 테스트에서 `Invalid bound statement (not found)`가 났다. 첫 번째 classpath 폴더만 뒤졌기 때문이다.

### 배치처리: Spring Batch 확장

`bat-core`는 [Spring Batch](spring-batch.md)를 그대로 쓰면서 공공에서 자주 쓰는 것을 더했다. Job, Step, chunk, restart의 원리는 Spring Batch 레슨을 본다.[^src]

| 더해진 것 | 언제 쓰나 |
|---|---|
| `EgovBatchRunner`, `EgovSchedulerRunner` | web, 명령줄, scheduler에서 Job 실행 |
| `EgovMyBatisPagingItemReader`, `EgovMyBatisBatchItemWriter` | MyBatis로 읽고 쓰기 |
| `EgovByteLineMapper`, `EgovFixedByteLengthTokenizer` | 글자 수가 아니라 byte 수로 자르는 고정 길이 전문 |
| `EgovJobPreProcessor`, `EgovStepPostProcessor` 등 | Job과 Step 앞뒤 처리 |
| Center Cut | 읽기와 처리를 queue로 나눠 대량 데이터를 처리[^centercut] |

Center Cut 가이드의 예제는 옛 package(`egovframework.rte`)로 적혀 있다. 5.x에서는 `org.egovframe.rte`로 바꾸고, 새로 만든다면 Spring Batch의 Partitioning과 견준다.

## 화면처리: Pagination, XSS, 중복 submit

`PaginationInfo`에 네 값을 넣으면 나머지를 계산한다. JSP에서는 `<ui:pagination>` 태그가 그린다.

```java
var page = new PaginationInfo();
page.setCurrentPageNo(12);
page.setRecordCountPerPage(10);
page.setPageSize(10);
page.setTotalRecordCount(123);
```

```text
page first=110 last=120 totalPage=13 list=11~13
```

`firstRecordIndex`는 SQL의 `OFFSET`에, `recordCountPerPage`는 `LIMIT`에 넣는다. React나 Vue를 쓴다면 이 객체를 JSON으로 내려 화면에서 그린다.

| 문제 | 도구 | 조심할 것 |
|---|---|---|
| 입력값의 XSS | `HTMLTagFilter` | 응답이 아니라 입력을 바꾼다. 출력할 때의 escape를 대신하지 않는다 |
| 웹에디터 본문 | `EgovHtmlSanitizer` (5.1부터) | 허용할 태그를 정해 나머지를 지운다 |
| 중복 submit | `EgovSubmitTokenStore` 기반 token (4.3.2와 5.1에 있다) | token은 서버 세션에 있다. 마지막 방어선은 [유니크 인덱스](../concepts/duplicate-save.md)다 |
| 입력 검사 | Bean Validation(`@Valid`) | 옛 예제의 Commons Validator 대신 쓴다 |

화면 기술은 정해져 있지 않다. 적용점검은 FrontEnd를 보지 않는다.[^check] JSP, [Thymeleaf](thymeleaf.md), [React](react.md) 모두 쓸 수 있다.

## 설정: 이름으로 찾는 bean과 트랜잭션

표준프레임워크는 bean을 타입이 아니라 **이름**으로 찾는 곳이 많다. 이름이 다르면 시작부터 실패한다.

| bean 이름 | 누가 찾나 | 없으면 |
|---|---|---|
| `messageSource` | `EgovAbstractServiceImpl` | Spring이 빈 것을 만들어 준다. 메시지 key를 찾지 못한다 |
| `leaveaTrace` | `EgovAbstractServiceImpl` | `A component required a bean named 'leaveaTrace' that could not be found.` |
| `sqlSession` | `MapperConfigurer`, `EgovAbstractMapper` | Mapper를 만들지 못한다 |

공식 예제는 트랜잭션을 `@Transactional`이 아니라 pointcut으로 건다. `impl` package의 `*Impl` 클래스에 있는 모든 메서드에 트랜잭션을 열고, `Exception`이면 rollback한다.

```java
@Bean
public DefaultPointcutAdvisor txAdvisor(TransactionManager txManager) {
    var rule = new RuleBasedTransactionAttribute();
    rule.setRollbackRules(List.of(new RollbackRuleAttribute(Exception.class)));
    var source = new NameMatchTransactionAttributeSource();
    source.addTransactionalMethod("*", rule);
    var pointcut = new AspectJExpressionPointcut();
    pointcut.setExpression("execution(* shop..impl.*Impl.*(..))");
    return new DefaultPointcutAdvisor(pointcut, new TransactionInterceptor(txManager, source));
}
```

XML(`<tx:advice>`, `<aop:config>`)로 쓴 옛 설정도 같은 뜻이다. 새 프로젝트는 Java Config로 시작한다. `@Transactional`이 proxy로 동작하는 원리와 self-invocation은 [Spring Boot](spring-boot.md) 레슨에 있고, pointcut 방식도 proxy라서 똑같이 걸린다.

환경마다 다른 값은 `EgovPropertyService`나 Spring의 `@Value`로 읽는다. `EgovPropertyService`는 외부 파일을 쓰면 실행 중에 다시 읽을 수 있다.[^property] 새로 만든다면 Spring Boot의 `application.yml`과 profile이 먼저다. (추론)

## 공통컴포넌트: 가져다 고쳐 쓰는 소스

jar를 의존하는 것이 아니라 **소스와 DDL을 프로젝트에 복사**한다. 250종이 넘고 5.1.0은 war로 묶인 template 프로젝트로 배포한다.[^comp]

| package | 내용 |
|---|---|
| `com.uat` | 로그인, 인증서 로그인, SSO 연계 |
| `com.sec` | 권한, 그룹, 롤 관리 |
| `com.cop` | 게시판, 커뮤니티, 일정, SMS |
| `com.uss` | 회원, 약관, 알림, 설문 |
| `com.sym` | 공통코드, 메뉴, 로그 관리 |
| `com.sts` | 접속·사용자·게시물 통계 |
| `com.utl` | 달력, 포맷 변환, 검증 유틸리티 |

- 필요한 package만 가져온다. 전부 넣으면 쓰지 않는 URL까지 외부에 열린다.
- 소스를 복사했으므로 **보안 패치가 자동으로 오지 않는다.** 어느 버전에서 무엇을 가져왔는지 적어 두고 새 release가 나오면 비교한다. 5.1.0 beta는 다른 사람의 데이터를 볼 수 있던 IDOR를 여러 곳에서 고쳤다.[^comprel]
- 기본 암호화 키와 기본 계정은 공개된 값이다. 5.1은 키를 바꾸기 전까지 모든 주소에서 HTTP 503 안내 화면을 보여 준다. 배포 전에 `./init-crypto-key.sh`를 실행한다.[^comp]

## 보안: crypto, 접근제어, CSRF

암호화는 `fdl-crypto`가 맡는다. 국내 표준 알고리즘 **ARIA**로 개인정보와 DB 접속 정보를 암호화한다.[^crypto]

```java
var encoder = new EgovPasswordEncoder();
encoder.setAlgorithm("SHA-256");
encoder.setHashedPassword(encoder.encryptPassword(key));

var aria = new EgovARIACryptoServiceImpl();
aria.setPasswordEncoder(encoder);
aria.setBlockSize(1024);
byte[] encrypted = aria.encrypt("010-1234-5678".getBytes("UTF-8"), key);
```

```text
ARIA len=16 5ozwGesNcWTFo6KW/gRufQ== -> 010-1234-5678
ARIA wrong key: IllegalArgumentException: password not matched!!!
```

| 할 일 | 이유 |
|---|---|
| `algorithmKey` 기본값 `egovframe`을 바꾼다 | 공개된 값이라 누구나 풀 수 있다[^comp] |
| key를 저장소에 넣지 않는다 | 암호문과 key가 함께 있으면 암호화한 뜻이 없다 |
| 사용자 비밀번호는 BCrypt로 해시한다 | ARIA는 key가 있으면 되돌릴 수 있다. 비밀번호는 되돌릴 수 없어야 한다 |

접근제어는 둘 중 하나를 고른다.

| | Session 방식(`fdl-access`) | [Spring Security](spring-security.md) 방식(`fdl-security`) |
|---|---|---|
| 하는 일 | DB의 role과 URL 표현식을 비교한다[^session] | Filter Chain 전체를 쓴다 |
| 적합한 곳 | 작은 업무 시스템 | method 권한, 동시 session 제어, 여러 인증 방식 |
| CSRF | 직접 막는다 | 설정으로 켠다 |

- 3.0~3.6의 `<egov-security:config>`에는 CSRF 옵션이 없고 3.7부터 `csrf="true"`를 쓸 수 있다.[^csrf]
- 5.1의 security Boot starter도 README 예시가 `csrf: false`다. session cookie로 로그인하는 화면이면 켠다.[^src]
- security starter를 넣고 `Globals.Auth=security`를 적지 않으면 Spring Boot의 기본 보안이 켜져 모든 URL이 로그인을 요구한다.[^src]

## 테스트: ServiceImpl은 messageSource를 넣어야 한다

`EgovAbstractServiceImpl`은 `messageSource`를 private field로 받는다. Spring 없이 `new`로 만들면 비어 있어서, 업무 예외를 기대한 테스트가 엉뚱한 곳에서 터진다.

```text
java.lang.NullPointerException: Cannot invoke "org.springframework.context.MessageSource.getMessage(String,
Object[], String, java.util.Locale)" because "messageSource" is null
```

```java
OrderServiceImpl service =
        new OrderServiceImpl(mock(OrderMapper.class), mock(EgovIdGnrService.class));

@Test
void 없는_주문을_취소하면_업무_예외() {
    var messages = new StaticMessageSource();
    messages.setUseCodeAsDefaultMessage(true);
    ReflectionTestUtils.setField(service, "messageSource", messages);

    assertThatThrownBy(() -> service.cancel("A1")).isInstanceOf(EgovBizException.class);
}
```

| 테스트 | 확인하는 것 |
|---|---|
| Unit test (`new` + Mockito) | 업무 규칙. `messageSource`를 직접 넣는다 |
| `@SpringBootTest` | bean 이름, Mapper 등록, pointcut |
| rollback 테스트 | exception 뒤에 row가 남았는지 DB에서 센다 |

Test Double과 test lifecycle은 [JUnit과 Mockito](junit-mockito.md)에 있다. 공통컴포넌트 template은 테스트를 기본으로 건너뛰므로 `mvn test -DskipTests=false`로 켠다.[^comp]

## 적용점검과 호환성확인

이름이 비슷하지만 대상과 목적이 다르다.[^check] [^compat]

| | 적용점검 | 호환성확인 |
|---|---|---|
| 대상 | 공공사업에서 만든 시스템 | 민간 솔루션 |
| 비용 | 무료 | 유료 |
| 맡는 곳 | 표준프레임워크센터 | 오픈플랫폼 개발자커뮤니티 |
| 기간 | 약 2~3주 | 약 3~4주 |
| 보는 것 | 소스의 계층 규칙과 라이브러리 | 라이브러리 원본 유지, 확장 방식, 설정 |

적용점검에서 자주 걸리는 것이다.

1. 실행환경 4개 라이브러리의 버전이 서로 다르거나, jar를 고쳤다.
2. Spring의 minor 버전을 올렸다. patch 버전만 올릴 수 있다(`6.2.11` → `6.2.17`은 된다).
3. Controller가 Mapper를 바로 불렀다.
4. ServiceImpl이 `EgovAbstractServiceImpl`을 상속하지 않았다. 나중에 만든 클래스에서 자주 빠진다.
5. 5.x인데 Mapper에 `@EgovMapper`가 아닌 다른 annotation을 붙였다.

소스만 보는 점검이라 실행하거나 성능과 보안 취약점을 확인하지 않는다. 통과가 품질 보증은 아니다.

## 버전, 업그레이드, 보안 백포팅

### 버전과 생태계

| 버전 | 공개 | 기반 | 상태 |
|---|---|---|---|
| 3.10 | 2021-03 | Spring 4.3 | 유지보수에서 만난다 |
| 4.0 | 2022-03 | Spring 5.3, Boot 2.4 | package가 `org.egovframe.rte`로 바뀜 |
| 4.3 | 2025-03 | Spring 5.3, Boot 2.7 | `javax` 계열의 마지막. 4.3.2로 유지 |
| 5.0 | 2026-03 | Spring 6.2, Boot 3.5 | `jakarta`로 바뀜 |
| 5.1 | 2026-10부터 beta | Spring 6.2, Boot 3.5 | Beta 2까지 공개 |

버전 정보는 포털의 버전별 구성과 Release Notes에서 확인했다.[^versions] [^relnote]

- 개발환경은 Eclipse 기반 `eGovFrame IDE`가 중심이고 필수 기능만 담은 경량판도 있다.[^devenv] VS Code 확장과 소스 검색용 MCP 서버도 공식 GitHub에 있다.
- 소스와 문서는 GitHub `eGovFramework`에서 공개로 개발한다. 버그를 issue와 PR로 올릴 수 있다.

### 업그레이드와 보안 백포팅

버전마다 좌표가 바뀌었다. 옛 블로그 글의 의존성을 그대로 붙이면 받지 못한다.[^coord]

| 버전 | groupId | artifactId 예 | Java package |
|---|---|---|---|
| 1.0~3.10 | `egovframework.rte` | `egovframework.rte.fdl.cmmn` | `egovframework.rte` |
| 4.x | `org.egovframe.rte` | `org.egovframe.rte.fdl.cmmn` | `org.egovframe.rte` |
| 5.x | `org.egovframe.rte` | `egovframe-rte-fdl-cmmn` | `org.egovframe.rte` |

4.3에서 5.x로 올리는 순서다.

1. JDK 17 이상과 Jakarta EE를 지원하는 WAS를 먼저 준비한다. Tomcat 9에서는 뜨지 않는다.
2. `javax.servlet`, `javax.persistence` 등을 `jakarta.*`로 바꾼다. `javax.sql`처럼 JDK에 든 것은 그대로 둔다.
3. Parent POM과 artifactId를 바꾸고, Mapper annotation을 `@EgovMapper`로 바꾼다.
4. JSP 태그, 리포트, SSO 같은 외부 솔루션이 `jakarta`를 지원하는지 확인한다. 일정은 보통 여기서 늦어진다. (추론)

버전마다 백포팅이 들어 있는지가 다르다.

| 버전 | Spring | 취약점 대응 |
|---|---|---|
| 4.3.2 | `5.3.39-egov.2` | 백포팅 포함 |
| 5.0.2 | `6.2.11` | 포함되지 않음. patch 버전을 직접 올린다 |
| 5.1.0 Beta 2 | `6.2.19-egov.2` | 백포팅 포함. 아직 beta다 |

5.x로 당장 못 올리면 **4.3.2로 patch 버전만** 올린다. Spring 5.3의 OSS 지원은 2024-08-31에 끝났지만[^spring], 4.3.2는 `5.3.39-egov.2`로 보안 수정 41건을 옮겨 담았다.[^backport2] 취약점 스캐너는 `-egov.2`를 모르고 `5.3.39`로만 판단할 수 있다. 오탐이면 FAQ의 CVE 목록을 근거로 붙인다. 판단하는 방법은 [의존성 보안](../concepts/dependency-security.md)에 있다.

## 운영: WAS, Docker, 클라우드

| 형태 | 언제 고르나[^cloud] |
|---|---|
| war + WAS | 단일 업무시스템, 내부망, 화면과 서버를 함께 배포 |
| Spring Boot API | React, Vue, 모바일 앱처럼 화면을 나눌 때 |
| MSA | 서비스마다 배포와 확장을 따로 해야 할 때 |
| Kubernetes, Service Mesh | 서비스 수가 늘어 배포, 관찰, 트래픽 제어를 표준화할 때 |

공식 문서도 한 번에 바꾸지 말고 API 분리 → 내부 모듈 정리 → 필요한 서비스부터 분리하는 순서를 권한다.[^cloud]

장애가 났을 때 먼저 볼 곳이다.

| 증상 | 원인 후보 |
|---|---|
| 시작할 때 bean을 못 찾는다 | `leaveaTrace`, `sqlSession` 이름, `@EgovMapper` 누락 |
| exception이 났는데 데이터가 남았다 | 클래스 이름이 pointcut에 안 맞는다, checked exception |
| ID가 겹친다 | 5.0.0이나 4.3.0 이하의 채번 table을 WAS 여러 대가 함께 쓴다 |
| 공통컴포넌트가 모든 주소에서 503 | 암호화 키를 초기화하지 않았다 |
| 공통컴포넌트가 모든 주소에서 404 | 시작할 때 DB에 연결하지 못해 배포가 실패했다[^comp] |

## 더 깊이

- [Spring Web Flow](https://egovframework.github.io/egovframe-docs/egovframe-runtime/business-logic-layer/spring-web-flow/): 여러 화면에 걸친 신청 흐름을 정의하는 방법
- [Integration Service](https://egovframework.github.io/egovframe-docs/egovframe-runtime/integration-layer/integration-service/): 연계 솔루션에 묶이지 않는 공통 연계 인터페이스
- [AI 개요](https://egovframework.github.io/egovframe-docs/egovframe-runtime/ai-layer/ai-intro/): Spring AI와 LangChain4j로 RAG를 만드는 가이드
- [WebFlux와 Reactive](https://github.com/eGovFramework/egovframe-runtime): `ptl-reactive`, `psl-reactive-*` 모듈. 원리는 [WebClient와 WebFlux](webclient.md)
- [모바일 디바이스 API](https://www.egovframe.go.kr/home/sub.do?menuNo=11): 하이브리드 앱에서 카메라, 위치 등을 쓰는 방법
- [Java Config 샘플](https://github.com/eGovFramework/egovframe-boot-sample-java-config): Spring Boot 기반 게시판 예제 전체

# 면접 질문

## 전자정부 표준프레임워크는 Spring과 무엇이 다른가요?

Spring을 대체하는 것이 아니라 Spring 위에 얹은 표준입니다. 실행환경은 Spring, MyBatis, Spring Batch의 검증된 버전 조합에 예외 처리, ID Generation, 암호화 같은 공통 모듈과 계층 규칙을 더한 것입니다. 여기에 개발환경, 운영환경, 관리환경, 공통컴포넌트가 함께 있습니다. 목적은 특정 사업자의 프레임워크에 묶이는 vendor lock-in을 없애고, 다른 사업자가 이어받아도 유지보수할 수 있게 하는 것입니다. 단점은 Spring 최신 버전보다 늦고, 상속과 이름 규칙이 코드에 묶인다는 점입니다.

## processException을 던졌는데 데이터가 rollback되지 않았습니다. 왜 그럴까요?

`processException()`이 만드는 `EgovBizException`은 checked exception입니다. Spring의 `@Transactional`은 기본으로 `RuntimeException`과 `Error`에서만 rollback하므로 commit됩니다. 공식 예제처럼 pointcut으로 `*Impl` 클래스에 `rollback-for=Exception`을 걸었다면 rollback되는데, 이때는 클래스 이름이 pointcut과 맞는지 봅니다. 같은 코드라도 `OrderServiceImpl`에서는 0건, pointcut에 안 맞는 `OrderManager`에서는 1건이 남습니다. 해결은 `rollbackFor = Exception.class`를 붙이거나 unchecked exception을 쓰는 것이고, rollback 테스트로 고정합니다.

## ID Generation의 table 방식은 왜 번호가 중간에 비나요?

번호를 하나씩 받지 않고 `blockSize`만큼 미리 받아 서버 메모리에서 나눠 주기 때문입니다. 서버 두 대면 1번대와 11번대를 따로 쓰고, 재시작하면 남은 번호는 버립니다. 채번이 별도 트랜잭션이라 업무가 rollback돼도 번호는 돌아오지 않습니다. 대신 DB 호출이 줄고 채번 row의 lock 대기가 짧아집니다. 빈 번호가 없어야 하는 문서 번호라면 이 방식을 쓰지 않고, 업무 트랜잭션 안에서 번호 row를 잠그고 올립니다. 그만큼 동시 처리량은 떨어집니다.

## 적용점검에서는 무엇을 확인하나요?

소스가 표준의 구조를 지켰는지 봅니다. 필수 라이브러리 네 개가 같은 버전으로 원본 그대로 들어 있는지, Controller가 DAO를 직접 부르지 않는지, ServiceImpl이 인터페이스를 구현하고 `EgovAbstractServiceImpl`을 상속하는지, Mapper를 정해진 방식으로 등록했는지입니다. FrontEnd는 보지 않고, 실행하거나 취약점을 검사하지도 않습니다. 그래서 막판에 고치지 않도록 상속과 이름 규칙을 프로젝트 초기에 테스트나 CI로 자동 검사하는 편이 좋습니다.

## 4.3으로 운영 중인 시스템을 5.x로 올려야 할까요?

먼저 patch 버전인 4.3.2로 올려 알려진 취약점을 막고, 5.x는 별도 일정으로 잡겠습니다. 5.x는 JDK 17, `javax`에서 `jakarta`로의 변경, Jakarta EE를 지원하는 WAS가 함께 필요해서 라이브러리 버전만 바꾸는 일이 아닙니다. 특히 리포트나 SSO 같은 외부 솔루션이 `jakarta`를 지원하는지가 일정을 정합니다. 새로 시작하는 시스템이라면 5.0으로 가되 Spring patch 버전을 올려 씁니다. Spring 5.3의 OSS 지원이 이미 끝나서 4.3은 백포팅에 기대는 상태이기 때문입니다.

## 공통컴포넌트를 쓸 때 조심할 점은 무엇인가요?

라이브러리가 아니라 소스를 복사하는 방식이라 그 순간부터 우리 코드가 됩니다. 필요한 기능만 가져오고, 가져온 버전을 기록해서 보안 release가 나오면 비교해 반영해야 합니다. 기본 암호화 키와 기본 계정은 공개된 값이라 배포 전에 꼭 바꿉니다. 게시판이나 회원 기능을 빨리 만들 수 있지만, 화면과 table 구조가 요구사항과 많이 다르면 고치는 비용이 새로 만드는 비용보다 커질 수 있습니다.

# 최신 동향

- **2026-11-17, 5.1.0 Beta 2와 4.3.2 공개.** 5.1은 Spring Boot 3.5.16과 Spring `6.2.19-egov.2`, 4.3.2는 Spring `5.3.39-egov.2`를 쓴다. 백포팅으로 각각 32건, 41건의 취약점을 고쳤다.[^backport2]
- **2026-10-29, 보안 백포팅 시작.** 5.1 beta와 4.3.1부터 지원이 끝난 Spring 버전에 보안 수정을 직접 옮겨 `-egov.N` 빌드로 무료 배포한다.[^backport1] Spring 6.2의 OSS 지원도 2026-06-30에 끝나서[^spring] 5.x도 여기에 기댄다. (뒷부분은 추론)
- **2026-03-31, 5.0 정식 공개.** Spring 6.2, Spring Boot 3.5, Jakarta EE로 옮기고 JDK 17을 최소로 정했다.[^versions]
- **2026-11-26, 공통컴포넌트 5.1.0 beta.** 다른 사용자의 데이터에 접근할 수 있던 IDOR를 고치고, 기본 암호화 키로는 서비스되지 않게 막았다.[^comprel] [^comp]
- **AI 모듈 추가.** 5.1에 Spring AI와 LangChain4j 기반 모듈이 들어왔고 RAG 구현 가이드가 문서에 추가됐다.[^src]

# 이어지는 레슨

## 먼저

- [Java](java.md): checked exception과 unchecked exception, 상속
- [Spring Boot](spring-boot.md): bean과 proxy, `@Transactional`이 동작하는 원리

## 다음

- [MyBatis](mybatis.md): `@EgovMapper` 뒤에서 SQL이 실행되는 과정
- [Spring Security](spring-security.md): 접근제어 간소화 서비스가 감싼 원본
- [Spring Batch](spring-batch.md): `bat-core`가 확장한 원본
- [의존성 보안](../concepts/dependency-security.md): 지원이 끝난 버전과 취약점을 판단하는 방법
- [중복 저장 막기](../concepts/duplicate-save.md): ID 채번과 submit token만으로 막지 못하는 것

[^about]: 표준프레임워크 포털: 소개와 적용 조건
[^parts]: 표준프레임워크 포털: 구성 상세
[^versions]: 표준프레임워크 포털: 버전별 구성
[^relnote]: 표준프레임워크 포털: 실행환경 Release Notes
[^comprel]: 표준프레임워크 포털: 공통컴포넌트 Release Notes
[^license]: 표준프레임워크 포털: 라이선스
[^spec5]: 표준프레임워크 FAQ: 5.0 웹 실행환경 요구 스펙
[^parent]: 표준프레임워크 FAQ: Parent POM
[^coord]: 표준프레임워크 FAQ: groupId와 artifactId
[^backport1]: 표준프레임워크 FAQ: 5.1 beta, 4.3.1 보안 백포팅
[^backport2]: 표준프레임워크 FAQ: 5.1 beta 2, 4.3.2 보안 백포팅
[^csrf]: 표준프레임워크 FAQ: Spring Security CSRF 설정
[^check]: 표준프레임워크 적용점검 가이드 (PDF)
[^compat]: 표준프레임워크 호환성확인 가이드라인 (PDF, 2026-06-22)
[^overview]: eGovFrame Docs: 실행환경 소개
[^exc]: eGovFrame Docs: Exception Handling
[^idgen]: eGovFrame Docs: ID Generation
[^property]: eGovFrame Docs: Property Service
[^crypto]: eGovFrame Docs: Crypto 간소화 서비스
[^session]: eGovFrame Docs: Session 방식 접근제어 간소화
[^centercut]: eGovFrame Docs: Center Cut
[^cloud]: eGovFrame Docs: 클라우드 최적화 참조 아키텍처
[^devenv]: eGovFrame Docs: 개발자 개발환경
[^src]: egovframe-runtime 소스와 README
[^comp]: egovframe-common-components README
[^spring]: Spring Framework 세대별 지원 기간 (Spring API)
[^mybatis]: eGovFrame Docs: MyBatis
