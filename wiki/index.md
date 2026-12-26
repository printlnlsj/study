---
okf_version: "0.3"
title: study
description: 그림, 코드, 퀴즈, 실험으로 한 단계씩 보는 개발 공부 노트. 면접과 회의에서 쓰는 개념을 작동 원리부터 익힌다.
---

# 전체 흐름

* [요청 한 번의 여정](concepts/request-journey.md) - 브라우저가 보낸 요청이 Reverse Proxy, 인증 Filter, Service, 캐시, 커넥션 풀을 지나 DB에 닿고 돌아오는 전체 경로와 DNS, TLS, HTTP, CORS, CDN, 장애 구간 좁히기.

# AI·검색

* [문서가 AI 답변이 되기까지](concepts/rag-pipeline.md) - 질문과 관련된 문서를 먼저 검색해 context로 주고 LLM이 답하게 하는 RAG의 전체 지도. Indexing pipeline과 Query pipeline, 그리고 각각의 실패 지점.
* [키워드 검색과 벡터 검색](concepts/hybrid-search.md) - 키워드 검색(BM25)과 Vector Search의 차이, 결과가 0건이 되는 이유, 두 결과를 RRF로 합치는 Hybrid Search.
* [LLM 응답 속도 줄이기](concepts/llm-latency.md) - 느린 LLM 응답을 TTFT와 E2E latency로 재고, reasoning effort, 병렬 호출, prompt caching, streaming, LLM 호출 줄이기로 빠르게 만드는 순서.

# 데이터 저장과 처리

* [중복 저장 막기](concepts/duplicate-save.md) - Double Submit과 race condition으로 같은 데이터가 두 번 저장되는 것을 in-flight flag, Unique Index, Idempotency Key로 막는 방법과 UPSERT, Lock, Outbox, 중복 정리까지.
* [데이터 이관](concepts/data-migration.md) - source DB의 데이터를 target DB로 옮기는 ETL과 Reconciliation, Idempotent Rerun, 그리고 encoding, bulk load, CDC와 dual write, cutover와 rollback까지.
* [배치 처리](concepts/batch-processing.md) - Batch Job의 트랜잭션을 나누고, rerun해도 안전하게 만들고, silent failure를 찾아내는 방법과 scheduling, retry, 병렬화, rate limit, exactly-once, 도구 비교까지.

# 인증·보안

* [SSO와 SAML](concepts/saml-sso.md) - 한 번 로그인해 여러 서비스를 쓰는 SSO가 SAML로 동작하는 순서와, Assertion 검증, SameSite 쿠키, 인증서 교체, OIDC와의 비교까지.
* [RBAC](concepts/rbac.md) - 사용자와 Permission 사이에 Role을 두는 RBAC의 원리, 서버의 인가 검증 위치, IDOR/BOLA, 권한 revoke와 캐시, ABAC·ReBAC와의 비교까지.
* [의존성 취약점 관리](concepts/dependency-security.md) - transitive dependency의 취약점을 SCA와 CI gate로 찾아 upgrade, overrides, allowlist 순서로 고치고, 공급망 공격을 cooldown과 provenance로 막는 방법.

# 언어

* [SQL](entities/sql.md) - 원하는 결과만 적는 언어 SQL의 처리 순서, JOIN fan-out으로 틀리는 합계, NOT IN과 NULL의 함정, 윈도우 함수, SQL Injection까지.
* [Java](entities/java.md) - Bytecode가 JVM에서 실행되는 과정부터 Stack과 Heap, GC, 컨테이너 메모리, thread-per-request와 Virtual Thread까지 서버 개발자가 알아야 할 JVM 내부.
* [Python](entities/python.md) - GIL과 이벤트 루프의 동작 원리, 이벤트 루프를 막는 blocking call, I/O bound와 CPU bound에 맞는 concurrency 모델을 고르는 기준.
* [JavaScript](entities/javascript.md) - Event Loop와 비동기, 클로저, 참조와 this로 이해하고 Browser API, Node.js, 보안, 최신 ECMAScript까지 정리한 JavaScript.
* [TypeScript](entities/typescript.md) - 실행 전에 타입 오류를 찾고 실행할 때는 타입이 사라지는 TypeScript의 원리와 타입 문법, tsconfig, Runtime Validation, 7.x Native Compiler까지.

# 백엔드

* [Spring Boot](entities/spring-boot.md) - Auto-configuration과 DI, proxy로 동작하는 @Transactional의 함정, 요청 처리 순서부터 설정, 테스트, 배포, 업그레이드까지 정리한 Spring Boot 전체.
* [Spring Security](entities/spring-security.md) - SecurityFilterChain이 요청을 거르는 순서, 401과 403, session과 JWT, CSRF를 꺼도 되는 조건, @PreAuthorize가 안 걸리는 경우까지 정리한 Spring Security 전체.
* [전자정부 표준프레임워크](entities/egovframe.md) - 공공 Java 웹 시스템의 표준인 eGovFrame. 5개 환경 구성, EgovAbstractServiceImpl과 트랜잭션의 함정, ID Generation, 적용점검, 5.x 업그레이드와 보안 백포팅까지 정리한 전체.
* [JPA와 Hibernate](entities/jpa-hibernate.md) - 자바 객체와 테이블을 잇는 JPA와 Hibernate에서 영속성 컨텍스트가 하는 일, N+1과 fetch 전략, 컬렉션 fetch join과 Pagination의 충돌.
* [MyBatis](entities/mybatis.md) - SQL을 직접 쓰고 결과 매핑을 맡기는 MyBatis에서 SQL Injection, Dynamic SQL의 함정, resultMap, 대량 INSERT, local cache를 다루는 법.
* [Spring Batch](entities/spring-batch.md) - 대량 작업을 chunk로 나눠 commit하고 실패한 곳부터 restart하는 batch 프레임워크. Job과 JobRepository, Skip과 Retry, Paging의 함정, Partitioning, Spring Batch 6까지.
* [WebClient와 WebFlux](entities/webclient.md) - RestClient와 WebClient 고르기, subscribe와 event loop, timeout·retry·커넥션 풀 사고, SSE 받기, WebFlux 서버와 Virtual Thread 시대의 선택 기준까지 정리한 전체.
* [Spring Cache와 Caffeine](entities/spring-cache.md) - annotation으로 메서드 결과를 캐시하는 Spring의 cache abstraction과 Local Cache 라이브러리 Caffeine. Proxy와 self-invocation, Cache Key, Cache Stampede, evict 시점, Redis 연결까지.
* [OpenAPI와 Swagger](entities/openapi-swagger.md) - HTTP API를 기계가 읽는 문서로 적는 표준과 그 도구들. springdoc으로 문서 만들기, required와 null의 함정, TypeScript client 생성, breaking change 검사, 운영 노출 막기까지.
* [Gradle](entities/gradle.md) - build script로 compile, 테스트, 패키징을 자동화하는 build tool. 세 phase와 task graph, input·output 기반 Build Cache, implementation과 api, version conflict 해결까지.
* [Flyway](entities/flyway.md) - 번호 붙은 SQL 파일과 flyway_schema_history로 DB 구조를 버전 관리하고, checksum 불일치와 migration 실패, 무중단 변경을 다루는 법.
* [JUnit과 Mockito](entities/junit-mockito.md) - Java 테스트를 쓰고 실행하는 도구. Unit·Integration·E2E test 나누기, test lifecycle, Test Double과 over-mocking, flaky test, Testcontainers, coverage와 mutation testing까지.
* [Lombok과 Jackson](entities/lombok-jackson.md) - compile할 때 getter와 생성자를 만드는 Lombok, JSON과 객체를 바꾸는 Jackson. annotation processing, @Data와 JPA Entity, 객체를 만드는 방법, null·날짜, 무한 재귀와 DTO, Jackson 3까지.
* [Apache POI](entities/apache-poi.md) - Java로 xlsx를 읽고 쓰는 라이브러리. XSSF가 OOM을 내는 이유와 SXSSF·SAX로 Heap을 일정하게 유지하는 법, 수식·날짜·style·보안을 다룬다.
* [Thymeleaf](entities/thymeleaf.md) - 서버에서 HTML을 만드는 Java template engine. Server-Side Rendering 흐름, auto escape와 XSS, fragment, form binding과 CSRF, SSTI, SPA와의 선택 기준을 다룬다.
* [FastAPI](entities/fastapi.md) - Type Hint에서 Validation과 OpenAPI가 나오는 원리, async def를 막는 Blocking 호출, Depends와 yield, SSE와 Proxy Buffering, 배포까지.
* [Pydantic](entities/pydantic.md) - Trust Boundary에서 값을 검사하는 Pydantic의 Validation 순서, 조용한 Type Coercion과 strict mode, PATCH의 null과 unset, LLM Structured Output 검증.
* [SQLAlchemy](entities/sqlalchemy.md) - Engine·Connection Pool·Session의 수명, Session 공유로 사라지는 데이터, expire_on_commit과 MissingGreenlet, N+1과 Eager Loading, Pool 고갈까지.

# 데이터베이스

* [Redis](entities/redis.md) - 여러 서버가 함께 쓰는 in-memory data store. Data Type과 TTL, Lost Update와 atomic command, Persistence, Eviction, Replication까지.
* [Elasticsearch](entities/elasticsearch.md) - 검색 엔진 Elasticsearch의 Inverted Index, shard와 mapping, 색인한 문서가 1초 뒤에 검색되는 이유(refresh), deep pagination이 느린 이유.
* [PostgreSQL](entities/postgresql.md) - 실행 계획으로 느린 쿼리를 읽고, MVCC와 dead tuple, VACUUM, 긴 트랜잭션이 DB를 느리게 만드는 원리부터 백업과 관측까지.
* [MySQL](entities/mysql.md) - InnoDB의 Clustered Index, REPEATABLE READ와 Gap Lock이 만드는 deadlock, utf8mb4와 collation, Online DDL, 복제, 8.0 이후의 버전 정책.
* [SQL Server](entities/sql-server.md) - SELECT가 UPDATE에 막히는 SQL Server의 기본 Lock 동작과 RCSI, NOLOCK의 함정, 인덱스를 못 타게 하는 Implicit Conversion과 Parameter Sniffing.
* [벡터 DB](entities/vector-db.md) - embedding을 저장하고 가까운 것을 찾는 DB. HNSW의 원리, recall과 latency, metadata filter에서 결과가 모자라는 문제, Quantization, 제품 고르기까지.
* [그래프 DB](entities/graph-db.md) - node와 relationship으로 여러 hop을 건너 찾는 graph DB의 원리, 재귀 JOIN의 path explosion, supernode를 피하는 법, Neo4j와 ArangoDB 고르기.
* [BigQuery](entities/bigquery.md) - 읽은 바이트만큼 돈을 내는 BigQuery의 columnar storage와 on-demand 요금, Partitioning과 Clustering으로 읽는 양을 줄이는 법, LIMIT의 함정.

# 프론트엔드

* [React](entities/react.md) - State가 바뀌면 Component를 다시 부르는 React의 원리와 key, Effect, Memoization, 그리고 Hooks, Form, Router, 성능, 보안, 19.x의 변화까지.
* [TanStack Query와 Zustand](entities/tanstack-query-zustand.md) - server state는 TanStack Query로 캐시하고 client state는 Zustand에 두는 방법. queryKey, staleTime과 gcTime, invalidateQueries, Optimistic Update, selector, SSR, v5 변화까지.
* [MUI와 Material React Table](entities/mui.md) - Material UI의 theme token과 스타일 고르기, Emotion의 비용, controlled form, 그리고 Material React Table과 MUI X Data Grid로 큰 table을 다루는 방법. v9 변화까지.
* [Vite](entities/vite.md) - 개발할 때는 native ESM으로 묶지 않고 바로 뜨고, 배포할 때는 Rolldown으로 묶는 프런트엔드 build 도구. HMR, chunk와 hash 파일명, 배포 뒤 옛 chunk 오류, VITE_ 환경 변수까지.
* [Vitest와 Testing Library](entities/vitest-testing-library.md) - 화면을 사용자처럼 테스트하는 도구 묶음. getByRole과 user-event, findBy와 act 경고, MSW, vi.mock hoisting, jsdom과 Browser Mode, E2E 나누기까지.
* [jQuery와 Tabulator](entities/jquery-tabulator.md) - 서버가 그린 업무 화면을 유지하고 옮기는 데 필요한 것. event delegation, .html()과 XSS, jQuery 4, Tabulator의 virtual DOM과 remote pagination, React로 점진적 이전까지.
* [Apache ECharts](entities/echarts.md) - option 객체로 차트를 선언하는 JavaScript 라이브러리. setOption의 merge, dataset과 encode, Canvas와 SVG, sampling, resize와 dispose, React에서 쓰기, ECharts 6까지.
* [웹 스프레드시트 (Univer, ExcelJS)](entities/univer.md) - 브라우저에서 Excel처럼 편집하게 만드는 방법. Canvas rendering, snapshot과 Mutation, Formula engine, xlsx 변환과 손실, 저장과 동시 편집, 라이선스 경계까지.

# AI·데이터 도구

* [LangChain](entities/langchain.md) - provider마다 다른 LLM API를 공통 인터페이스로 맞추고, tool을 쓰는 agent loop를 대신 돌려주는 프레임워크와 그 트레이드오프.
* [LangGraph](entities/langgraph.md) - AI workflow를 State, Node, Edge로 된 graph로 적고, Reducer·Checkpointer·interrupt로 병렬 실행, resume, human-in-the-loop를 다루는 runtime.
* [OpenAI API](entities/openai-api.md) - 기억이 없는 모델을 HTTP로 부르면서 대화, 비용, Streaming, Function Calling, Structured Outputs, 429를 앱이 책임지는 방법.
* [MCP](entities/mcp.md) - AI 앱(Host)과 바깥 도구를 잇는 공개 규격. Tools·Resources·Prompts, stdio와 Streamable HTTP, Tool Poisoning과 OAuth 2.1까지.
* [임베딩 모델](entities/embedding-models.md) - 글을 벡터로 바꾸는 모델. Prompt·max_seq_length·Re-indexing에서 조용히 나는 사고와 Reranker, Quantization, 모델 고르기까지.
* [한국어 형태소 분석과 BM25](entities/korean-morphology.md) - 한국어 키워드 검색이 0건이 되는 이유와 고치는 방법. 형태소 분석과 Viterbi, 사용자 사전과 decompound, BM25의 TF·IDF·문서 길이, KoNLPy·Kiwi·nori 비교, 평가까지.
* [PyMuPDF와 문서 parsing](entities/pymupdf.md) - PDF에서 텍스트와 table을 꺼내 RAG에 넘기는 방법. 좌표만 있는 PDF, 다단과 reading order, table 추출, OCR, chunking, hidden text, AGPL 라이선스까지.
* [pandas와 NumPy](entities/pandas-numpy.md) - Python에서 table과 배열을 다루는 라이브러리. ndarray와 vectorization, broadcasting, index alignment, Copy-on-Write, merge 검증, dtype과 메모리까지.
* [scikit-learn과 XGBoost](entities/scikit-learn.md) - table 데이터로 분류, 예측, 군집을 하는 Python 머신러닝 도구. data leakage와 Pipeline, metric과 threshold, cross-validation, gradient boosting, 저장과 운영까지.
* [Streamlit과 Plotly](entities/streamlit-plotly.md) - Python만으로 데이터 화면과 차트를 만드는 도구. rerun 실행 모델, session_state와 cache, race condition, fragment, Plotly 차트, 인증과 배포까지.
* [OpenTelemetry와 LLM Observability](entities/opentelemetry.md) - log, metric, trace를 만들고 보내는 표준. Context Propagation, Collector, sampling으로 느린 구간을 찾고, LLM 호출의 token·비용·prompt를 안전하게 남기는 법까지.
* [Apache Superset](entities/superset.md) - SQL로 답할 수 있는 질문을 chart와 dashboard로 만드는 오픈 소스 BI 도구. dataset이 SQL이 되는 과정, cache와 Celery, Row Level Security, guest token 임베딩까지.

# 인프라

* [Docker](entities/docker.md) - 코드와 실행 환경을 Image로 묶어 어디서나 같게 돌리는 Docker의 Layer와 Build Cache, Volume, PID 1과 SIGTERM, 운영에 필요한 설정 전부.
* [nginx](entities/nginx.md) - app 앞에서 요청을 받아 나눠 주는 nginx의 event-driven 구조, location 규칙과 proxy_pass, 502/504와 proxy buffering, 운영 설정 전부.
* [Git과 GitHub Actions](entities/github-actions.md) - commit 하나가 배포가 되기까지, Git의 snapshot과 branch, merge와 rebase, 되돌리기부터 GitHub Actions의 workflow, 보안, 배포까지.
* [Google Cloud (Storage, IAM)](entities/google-cloud.md) - Google Cloud의 권한과 파일 저장. principal·role·resource와 policy 상속, key 파일 없는 인증, signed URL, generation precondition을 다룬다.
