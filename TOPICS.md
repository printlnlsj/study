# 주제 후보

레슨으로 만들 주제의 체크리스트. 직접 말한 주제, 프로젝트 스캔으로 나온 주제, 레슨 안에 나왔지만 레슨이 없는 용어를 모두 여기에 모은다. 순서는 면접과 회의에서 자주 나오는 정도.

## 먼저

- [x] 요청 한 번의 여정
- [x] 중복 저장 막기 (유니크 인덱스, 멱등 키)
- [x] SSO와 SAML
- [x] 데이터 이관
- [x] 의존성 취약점 관리 (SCA, 공급망)
- [ ] JWT 인증과 토큰 갱신 (access/refresh 토큰, HttpOnly 쿠키, 토큰 폐기 목록)
- [ ] 리버스 프록시
- [ ] 데이터베이스 락 (비관적 락, 낙관적 락)
- [ ] 캐싱 (서버 캐시와 브라우저 쪽 캐시, 무효화, 만료 시간, 빈 결과 캐시)
- [x] RBAC (역할, 서버 쪽 확인, 회수)
- [x] 문서가 AI 답변이 되기까지 (RAG 전체 흐름)
- [x] 배치 처리 (트랜잭션 나누기, 재시도, 처리 기록)
- [x] 키워드 검색과 벡터 검색
- [x] LLM 응답 속도 줄이기
- [x] SQL 인젝션 방어 (파라미터 바인딩, 구문 검사, 오탐 줄이기)
- [ ] 부가 기능의 실패 격리와 감사 로그 (기록이 실패해도 본 기능은 동작)

## 그다음

- [ ] 커넥션 풀
- [ ] 대량 쓰기 (batch insert)
- [ ] CSRF·XSS 방어와 SameSite 쿠키
- [ ] 코드 스플리팅과 캐시 버스팅
- [ ] 파일 업로드 보안 (내용으로 형식 확인, SVG를 통한 저장형 XSS)
- [ ] 라이브러리 교체 (어댑터, 스위치로 전환, 결과 비교 뒤 제거)
- [ ] 승인 흐름과 상태 머신 (허용된 전이, 스냅샷, 동시 승인)
- [ ] 서버 정렬·페이지 나누기 (전체 기준 정렬, 동률 처리, 수십만 행을 화면에 띄울 때)
- [ ] LLM 출력 검증 (JSON 형식, 값 맞추기, 근거 확인)
- [ ] LLM 호출 기록과 관측 (토큰, 시간, 프롬프트 버전)
- [ ] 대화 이력 관리 (Redis 저장, 후속 질문 판단, 요약)
- [ ] 워커 프로세스와 메모리 누수 (워커 재활용, 지터)
- [ ] 외부 시스템 API 연동 (완료 콜백, 데이터 소유, 양쪽 상태 맞추기)
- [ ] 의존성 주입과 계층형·클린 아키텍처
- [ ] 개인정보 가명 처리 (보낼 때 바꾸고 받을 때 되돌리기)
- [ ] 대용량 엑셀 다운로드
- [ ] 폐쇄망 배포 (의존성 반입, 백업과 되돌리기)
- [ ] 간헐적으로 실패하는 테스트 (flaky test, 비동기 대기)
- [ ] 화면 상태와 뒤로가기 (검색 조건을 주소에 담기)

## 기술

도구·라이브러리·언어 하나를 처음부터 끝까지 다루는 레슨. 프로젝트에서 실제로 쓰는 것은 전부 만든다.

### 언어

- [x] Java
- [x] Python
- [x] SQL
- [x] JavaScript
- [x] TypeScript

### 백엔드

- [x] Spring Boot
- [x] Spring Security
- [x] JPA와 Hibernate (Querydsl)
- [x] MyBatis
- [x] Spring Batch
- [x] WebClient와 WebFlux
- [x] Spring Cache와 Caffeine
- [x] OpenAPI와 Swagger
- [x] Gradle
- [x] Flyway
- [x] JUnit과 Mockito (AssertJ, ArchUnit)
- [x] Lombok과 Jackson
- [x] Apache POI
- [x] Thymeleaf
- [x] FastAPI (Uvicorn, Gunicorn)
- [x] Pydantic
- [x] SQLAlchemy
- [x] 전자정부 표준프레임워크 (eGovFrame)

### 데이터베이스

- [x] Redis
- [x] Elasticsearch
- [x] PostgreSQL
- [x] MySQL
- [x] SQL Server
- [x] 벡터 DB (Chroma)
- [x] 그래프 DB (Neo4j, ArangoDB)
- [x] BigQuery

### 프론트엔드

- [x] React (React Router, Axios)
- [x] TanStack Query와 Zustand
- [x] MUI와 Material React Table
- [x] Vite
- [x] Vitest와 Testing Library
- [x] jQuery와 Tabulator
- [x] ECharts
- [x] 웹 스프레드시트 (Univer, ExcelJS)

### AI·데이터

- [x] LangChain
- [x] LangGraph
- [x] OpenAI API
- [x] MCP
- [x] 임베딩 모델 (Sentence Transformers, Hugging Face)
- [x] 한국어 형태소 분석과 BM25 (KoNLPy)
- [x] PyMuPDF
- [x] pandas와 NumPy
- [x] scikit-learn (XGBoost)
- [x] Streamlit과 Plotly
- [x] OpenTelemetry와 LLM 추적
- [x] Apache Superset

### 인프라

- [x] Docker (Compose)
- [x] nginx
- [x] Git과 GitHub Actions
- [x] Google Cloud (Storage, IAM)

## 나중에

- [ ] 컨테이너 볼륨 권한과 자동 시작
- [ ] 소프트 삭제와 하드 삭제
- [ ] 쓰지 않는 코드 찾기 (접근 로그로 API 사용량 확인)
- [ ] 메이저 버전 업그레이드
- [ ] 선형 회귀 점수 모델 (특성, 계수, MSE, R²)

## 레슨에 나왔지만 아직 레슨이 없는 용어

- [ ] 트랜잭션과 격리 수준 (요청 한 번의 여정 6단계, 중복 저장 막기 5단계, 데이터 이관 7단계, 배치 처리 3단계)
- [ ] 로드 밸런싱 (요청 한 번의 여정 면접 질문)
- [ ] TLS와 HTTPS (요청 한 번의 여정 3단계)
- [x] 가상 스레드: Java 레슨 8단계 (요청 한 번의 여정 최신 동향)
- [ ] OIDC와 OAuth 2.0 (SSO와 SAML 10단계)
- [ ] CI/CD (의존성 취약점 관리 6단계)
- [ ] 유니코드 정규화와 문자 인코딩 (데이터 이관 4단계, 문서가 AI 답변이 되기까지 4단계)
- [ ] Jakarta EE와 Servlet, WAS (전자정부 표준프레임워크 10단계)
- [ ] 대칭키 암호화와 key 관리: AES, ARIA (전자정부 표준프레임워크 전체 정리의 보안)
