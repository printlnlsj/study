---
type: Concept
title: RBAC
description: 사용자와 Permission 사이에 Role을 두는 RBAC의 원리, 서버의 인가 검증 위치, IDOR/BOLA, 권한 revoke와 캐시, ABAC·ReBAC와의 비교까지.
tags: [security, auth, backend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: rbac.lesson.json
sources:
  - id: owasp-a01
    resource: https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/
    title: "OWASP Top 10:2025, A01 Broken Access Control"
  - id: owasp-authz
    resource: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
    title: "OWASP: Authorization Cheat Sheet"
  - id: owasp-jwt
    resource: https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_Cheat_Sheet.html
    title: "OWASP: JSON Web Token Cheat Sheet"
  - id: api-top10
    resource: https://api-security.owasp.org/editions/2023/en/0x11-t10
    title: "OWASP API Security Top 10 2023"
  - id: nist-rbac
    resource: https://csrc.nist.gov/projects/role-based-access-control
    title: "NIST: Role Based Access Control"
  - id: nist-ac6
    resource: https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
    title: "NIST SP 800-53 Rev. 5 (AC-2, AC-6)"
  - id: rfc9110
    resource: https://www.rfc-editor.org/rfc/rfc9110.html
    title: "RFC 9110: HTTP Semantics (401, 403, 404)"
  - id: rfc7519
    resource: https://www.rfc-editor.org/rfc/rfc7519.html
    title: "RFC 7519: JSON Web Token"
  - id: ss-method
    resource: https://docs.spring.io/spring-security/reference/servlet/authorization/method-security.html
    title: "Spring Security: Method Security"
  - id: ss-http
    resource: https://docs.spring.io/spring-security/reference/servlet/authorization/authorize-http-requests.html
    title: "Spring Security: Authorize HttpServletRequests"
  - id: ss-7
    resource: https://docs.spring.io/spring-security/reference/7.0/whats-new.html
    title: "Spring Security 7.0: What's new"
  - id: bq-priv
    resource: https://docs.cloud.google.com/bigquery/docs/information-schema-object-privileges
    title: "BigQuery: OBJECT_PRIVILEGES view"
  - id: pg-revoke
    resource: https://www.postgresql.org/docs/current/sql-revoke.html
    title: "PostgreSQL: REVOKE"
  - id: openfga
    resource: https://www.cncf.io/blog/2025/11/11/openfga-becomes-a-cncf-incubating-project/
    title: "CNCF: OpenFGA becomes a CNCF incubating project"
  - id: mcp-auth
    resource: https://modelcontextprotocol.io/specification/latest/basic/authorization
    title: "Model Context Protocol: Authorization"
  - id: rbac-faq
    resource: https://csrc.nist.gov/projects/role-based-access-control/faqs
    title: "NIST: RBAC FAQs"
  - id: abac
    resource: https://csrc.nist.gov/pubs/sp/800/162/upd2/final
    title: "NIST SP 800-162: Guide to Attribute Based Access Control"
  - id: idor
    resource: https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html
    title: "OWASP: Insecure Direct Object Reference Prevention Cheat Sheet"
  - id: api3
    resource: https://api-security.owasp.org/editions/2023/en/0xa3-broken-object-property-level-authorization/
    title: "OWASP API3:2023 Broken Object Property Level Authorization"
  - id: api5
    resource: https://api-security.owasp.org/editions/2023/en/0xa5-broken-function-level-authorization/
    title: "OWASP API5:2023 Broken Function Level Authorization"
  - id: authz-test
    resource: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Testing_Automation_Cheat_Sheet.html
    title: "OWASP: Authorization Testing Automation Cheat Sheet"
  - id: logging
    resource: https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
    title: "OWASP: Logging Cheat Sheet"
  - id: pg-rls
    resource: https://www.postgresql.org/docs/current/ddl-rowsecurity.html
    title: "PostgreSQL: Row Security Policies"
  - id: fga
    resource: https://openfga.dev/docs/authorization-concepts
    title: "OpenFGA: Authorization Concepts"
  - id: zanzibar
    resource: https://research.google/pubs/zanzibar-googles-consistent-global-authorization-system/
    title: "Google Research: Zanzibar"
  - id: opa
    resource: https://www.openpolicyagent.org/docs/philosophy
    title: "Open Policy Agent: Philosophy"
  - id: cedar
    resource: https://docs.cedarpolicy.com/
    title: "Cedar Policy Language Reference"
---

# 한 줄 정의

RBAC는 Permission을 사용자가 아니라 Role에 주고 사용자에게는 Role만 주는 접근 제어 모델이며, 검증은 화면이 아니라 서버가 요청마다 한다.

# 핵심 용어

- **인증(Authentication)**: 누구인지 확인하는 일.
- **인가(Authorization)**: 그 사용자가 이 일을 해도 되는지 정하는 일.
- **Permission**: `order:read`처럼 자원과 동작을 묶은 권한 하나.
- **Role**: 하는 일에 맞춰 묶은 Permission 모음. "상담원", "정산 담당".
- **최소 권한 원칙(Principle of Least Privilege)**: 일에 꼭 필요한 만큼만 주는 원칙.
- **IDOR / BOLA**: 요청의 ID만 바꿔 남의 데이터에 접근하는 취약점. 웹에서는 IDOR, OWASP API 목록에서는 BOLA(Broken Object Level Authorization)라고 부른다.
- **Role Explosion**: 조건마다 Role을 만들어 Role 수가 끝없이 느는 현상.
- **ABAC / ReBAC**: 지역·시간 같은 attribute로 / 편집자·소유자 같은 relationship으로 판단하는 모델.
- **SoD(Separation of Duties)**: 요청하는 사람과 승인하는 사람을 다르게 두는 규칙.
- **Deny by default**: 규칙에 없으면 거절하는 원칙.

# 외워둘 숫자

- `401`: 누구인지 모른다 (인증 필요)[^rfc9110]
- `403`: 누구인지 알지만 거절한다[^rfc9110]
- `404`: 권한 없는 자원이 있다는 사실까지 숨기고 싶을 때 쓸 수 있다[^rfc9110]
- Broken Access Control: OWASP Top 10에서 2021년과 2025년 모두 1위[^owasp-a01]
- OWASP API Security Top 10 2023: 1위 BOLA, 3위 BOPLA, 5위 BFLA[^api-top10]
- RBAC 표준: ANSI/INCITS 359 (2004년, 2012년 개정)[^nist-rbac]

# 전체 정리

## RBAC 모델: Core, Hierarchical, SoD

표준은 RBAC를 네 부분으로 나눈다. Core만 필수이고 나머지는 골라 더한다.[^rbac-faq]

| 구성 | 더해지는 것 | 예 |
|---|---|---|
| **Core RBAC** | user-role, role-permission 연결과 session | 상담원에게 `order:read` |
| **Hierarchical RBAC** | Role이 다른 Role의 Permission을 상속 | `ADMIN`은 `SUPPORT`를 포함 |
| **Static SoD** | 함께 **가질 수 없는** Role을 정한다 | 환불 요청자와 승인자 |
| **Dynamic SoD** | 가질 수는 있지만 한 session에서 **함께 쓸 수 없다** | 승인할 때는 요청자 Role을 끈다 |

테이블은 다섯 개가 기본이다. 두 연결 테이블은 두 컬럼을 묶어 primary key로 둔다. 그래야 같은 Role이 두 번 들어가지 않는다.

```sql
CREATE TABLE user_roles (
  user_id int REFERENCES users, role_id int REFERENCES roles,
  PRIMARY KEY (user_id, role_id));
CREATE TABLE role_permissions (
  role_id int REFERENCES roles, permission_id int REFERENCES permissions,
  PRIMARY KEY (role_id, permission_id));

SELECT DISTINCT p.name
FROM user_roles ur
JOIN role_permissions rp ON rp.role_id = ur.role_id
JOIN permissions p ON p.id = rp.permission_id
WHERE ur.user_id = 2 ORDER BY 1;
```

```text
     name
---------------
 order:read
 refund:create
(2 rows)
```

- 비슷해 보이는 **group**은 사용자의 모음이고 **Role**은 Permission의 모음이다.[^rbac-faq] IdP에서 온 group은 우리 Role로 mapping해서 쓴다: [SSO와 SAML](saml-sso.md).
- 상속은 두 단계를 넘기지 않는다. 깊어지면 "이 사용자가 왜 이것을 할 수 있나"를 따라가기 어렵다.

## Role과 Permission 설계

코드에서 **Role 이름을 직접 검사하지 않고 Permission을 검사**한다. 그러면 Role이 늘거나 바뀌어도 코드를 고치지 않는다.

| | Role을 검사 | Permission을 검사 |
|---|---|---|
| 코드 | `hasAnyRole('ADMIN','BILLING','MANAGER')` | `hasAuthority('refund:create')` |
| 새 Role "야간 정산"을 만들면 | 검사하는 곳을 모두 찾아 고친다 | DB에 row만 추가한다 |
| 어울리는 때 | Role이 두세 개로 고정된 작은 서비스 | 관리 화면에서 Role을 편집하는 서비스 |

- Permission 이름은 `자원:동작`으로 통일한다: `order:read`, `order:export`, `refund:approve`. 조회와 **대량 다운로드(export)**는 나눈다. 유출 사고의 크기가 다르다.
- Role은 직급이나 사람이 아니라 하는 일로 짓는다.
- 권한을 주는 권한(`role:assign`)은 가장 위험한 Permission이다. 자기 자신에게는 줄 수 없게 하고, 자기가 갖지 않은 Permission은 남에게도 줄 수 없게 한다. 안 막으면 **Privilege Escalation**이 된다.
- 마지막 관리자의 Role은 뺄 수 없게 막는다. 아무도 못 들어가는 시스템이 된다.
- 지역이나 매장 이름이 Role 이름에 들어가기 시작하면 **Role Explosion**의 신호다. 그 조건은 데이터 범위로 뺀다.

## ABAC, ReBAC, PBAC 비교

| 모델 | 판단 근거 | 잘 맞는 곳 | 약한 점 |
|---|---|---|---|
| **RBAC** | Role | 사내 관리 화면, 직무가 뚜렷한 조직 | 데이터 하나하나의 조건, Multi-tenancy |
| **ABAC** | 사용자·자원·동작·환경의 attribute[^abac] | "근무 시간에만", "같은 부서만" | "누가 볼 수 있나"를 목록으로 뽑기 어렵다 |
| **ReBAC** | 사용자와 자원 사이의 relationship | 문서 공유, 폴더 상속, 조직도 | 관계 데이터를 따로 저장하고 맞춰야 한다 |
| **PBAC** | 코드 밖에 모아 둔 policy[^fga] | 여러 서비스가 같은 규칙을 쓸 때 | policy 언어와 배포를 새로 운영한다 |

OWASP는 애플리케이션 개발에 ABAC나 ReBAC를 권한다. RBAC는 object level 판단과 Multi-tenancy에 약하다는 이유다.[^owasp-authz] 실무에서는 하나만 고르기보다 **기능은 RBAC, 데이터 범위는 attribute 조건**으로 섞는 구성이 흔하다(경험에 기댄 권장).

직접 만들지 않고 쓸 수 있는 도구도 있다.

- **OPA(Open Policy Agent)**: policy를 Rego로 적고 서비스에서 분리한다.[^opa]
- **Cedar**: RBAC와 ABAC를 함께 적는 policy 언어.[^cedar]
- **OpenFGA**: Google Zanzibar의 방식을 따른 ReBAC 엔진. Zanzibar는 권한 확인의 95%를 10ms 안에 끝낸다고 발표했다.[^zanzibar]

서비스가 하나이고 규칙이 `WHERE` 조건으로 끝나면 도구를 넣지 않는다. 권한 확인마다 네트워크 호출이 하나 늘기 때문이다.

## 서버의 검증 위치와 Protected Route

검증은 한 곳이 아니라 층마다 맡는 일이 다르다.

| 위치 | 답하는 질문 | 놓치는 것 |
|---|---|---|
| 화면의 Protected Route, menu | 무엇을 **보여줄까** (UX) | 보안 효과가 없다 |
| Gateway, reverse proxy | 로그인했나 | 어떤 데이터인지 모른다 |
| URL 규칙 (Filter) | 이 경로를 쓸 수 있나 | batch나 message consumer로 들어온 호출 |
| Method Security | 이 기능을 쓸 수 있나 | 같은 class 안의 self-invocation |
| Query 조건, RLS | **이 row**를 볼 수 있나 | 기능 자체의 허용 여부 |

URL은 넓게 막고, method와 query에서 좁게 막는다. 마지막 줄은 반드시 거절로 끝낸다.[^ss-http]

```java
http.authorizeHttpRequests(auth -> auth
    .requestMatchers("/login", "/health").permitAll()
    .requestMatchers(HttpMethod.POST, "/refunds/**").hasAuthority("refund:create")
    .requestMatchers("/orders/**").hasAuthority("order:read")
    .anyRequest().denyAll());
```

- **Protected Route는 UX일 뿐이다.** React Router에서 경로를 막아도 JavaScript는 사용자의 브라우저에서 돈다. API를 직접 부르면 그만이다. 로그인하지 않은 사람을 로그인 화면으로 안내하는 용도로만 쓴다. 만드는 법은 [React](../entities/react.md)에 있다.
- 화면에 필요한 Permission 목록은 서버가 `/me` 같은 API로 내려 준다. 화면이 Role 이름을 보고 스스로 판단하게 하지 않는다.
- `GET`만 막고 `POST`나 `DELETE`를 빠뜨리는 실수가 많다. OWASP도 HTTP method만 바꿔 통과하는지 확인하라고 한다.[^api5]
- 규칙 문법과 method 보안의 함정은 [Spring Security](../entities/spring-security.md)에 있다.

## Broken Access Control: BOLA(IDOR), BFLA, BOPLA

OWASP는 API의 인가 취약점을 세 가지로 나눈다. **무엇에 대한 권한을 안 봤는가**가 다르다.

| 이름 | 안 본 것 | 예 | 막는 법 |
|---|---|---|---|
| **BOLA** (IDOR) | 어느 데이터 | `/orders/1024`를 `1025`로 | query에 소유 조건을 넣는다 |
| **BFLA** | 어느 기능 | 상담원이 `POST /refunds` | 기능마다 Permission, deny by default |
| **BOPLA** | 어느 field | 응답에 주민번호가 섞임, 요청에 `"role":"ADMIN"`을 끼워 넣음[^api3] | 요청·응답 DTO를 따로 둔다 |

권한이 옆으로 새면 **Horizontal**, 위로 새면 **Vertical Privilege Escalation**이다. BOLA는 앞쪽, BFLA는 보통 뒤쪽이다.

BOLA는 찾은 뒤 비교하기보다 **처음부터 내 것에서 찾는다**.[^idor]

```java
// 위험: 번호만 맞으면 누구 것이든 나온다
orderRepository.findById(id);

// 안전: 내 매장의 주문에서 찾는다. 없으면 404
orderRepository.findByIdAndStoreId(id, currentUser.storeId())
    .orElseThrow(NotFoundException::new);
```

- `store_id`는 요청이 아니라 **session이나 token에서** 가져온다. 요청 body의 `storeId`를 믿으면 막은 것이 아니다.
- UUID는 추측을 어렵게 할 뿐이다. URL이 새면 그대로 열린다. 권한 확인을 대신하지 못한다.[^idor]
- 목록, 검색, 엑셀 다운로드, 첨부 파일, 알림 링크를 빠뜨리기 쉽다. 단건 조회만 막고 끝내지 않는다.
- 저장소에 올린 파일도 같은 규칙으로 막는다. 공개 URL 대신 권한 확인 뒤에 짧게 유효한 signed URL을 준다.

## Row-Level Security(RLS)와 Multi-tenancy

**RLS**는 어느 row를 볼 수 있는지를 DB가 강제하는 기능이다. 개발자가 `WHERE`를 빠뜨려도 막힌다. 한 테이블에 여러 고객사(tenant)의 데이터가 섞인 서비스에서 마지막 안전망으로 쓴다.

PostgreSQL 17에서 켜고 앱 계정으로 조회한 결과다(줄인 예시).

```sql
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY same_store ON orders
  USING (store_id = NULLIF(current_setting('app.store_id', true), '')::int);

SET ROLE app;
BEGIN;
SET LOCAL app.store_id = '1';
SELECT id, store_id FROM orders;
UPDATE orders SET amount = 0 WHERE id = 1025;   -- 다른 매장의 주문
COMMIT;
SELECT id FROM orders;                          -- 설정 없이 조회
```

```text
  id  | store_id
------+----------
 1024 |        1
(1 row)

UPDATE 0
COMMIT
 id
----
(0 rows)
```

- **테이블 owner와 superuser에게는 적용되지 않는다.**[^pg-rls] 앱이 owner 계정으로 접속하면 켜 놓고도 전부 보인다. 앱 계정을 따로 만들거나 `FORCE ROW LEVEL SECURITY`를 건다.
- policy가 하나도 없으면 아무 row도 안 보인다. DB 쪽의 deny by default다.[^pg-rls]
- 커넥션 풀에서는 `SET`이 아니라 `SET LOCAL`을 쓴다. `SET`으로 넣은 값은 커넥션에 남아 **다음 사용자에게 넘어간다**.
- 트랜잭션이 끝나면 설정값은 빈 문자열이 된다. `NULLIF` 없이 바로 `::int`로 바꾸면 `invalid input syntax for type integer: ""` 오류가 난다.
- policy의 조건은 모든 query에 붙는다. `store_id`에 인덱스를 둔다: [PostgreSQL](../entities/postgresql.md).

## 권한 캐시와 무효화(Invalidation)

권한은 요청마다 읽히고 드물게 바뀐다. 캐시하기 좋지만, 캐시가 오래 살면 **revoke가 늦게 듣는다**.

| 방법 | revoke가 듣기까지 | 비용 |
|---|---|---|
| JWT claim에 Role을 넣는다 | token이 만료될 때까지 | 없음 |
| 짧은 Access Token + Refresh Token | Access Token의 만료 시간 | 갱신 요청 |
| token denylist | 바로 | 요청마다 조회 1번 |
| `permission_version` 비교 | 바로 | 요청마다 조회 1번 |
| DB 조회 + 짧은 TTL 캐시 | TTL만큼 | 거의 없음 |
| DB 조회 + 변경 시 캐시 삭제 | 거의 바로 | 삭제 코드를 빠뜨리지 않아야 한다 |

**permission_version**은 사용자 row에 숫자를 두고, Role이 바뀌면 1을 더하는 방법이다. token에 적힌 숫자와 다르면 거절한다. denylist와 달리 어떤 token을 발급했는지 기억하지 않아도 된다.

- 캐시 key는 사용자보다 **Role 단위**가 낫다. `role:3:permissions`를 지우면 그 Role을 가진 사람 모두에게 적용된다.
- 서버마다 Local Cache를 두면 한 대만 지워진다. [Redis](../entities/redis.md)에 두거나 TTL을 짧게 잡는다.
- 캐시를 읽지 못할 때 "허용"으로 넘기지 않는다. 거절하는 쪽(**fail closed**)이 기본이다.
- 퇴사나 계정 탈취에는 Role을 빼는 것으로 부족하다. session과 Refresh Token까지 함께 폐기한다.

## Audit Log와 Access Review

**Audit Log**는 누가, 언제, 누구에게, 무엇을 했는지 남기는 기록이다. 두 종류를 나눠 남긴다.

| 기록 | 꼭 담을 것 | 쓰는 때 |
|---|---|---|
| 권한 변경 | 바꾼 사람, 받은 사람, 전과 후, 이유, 시각 | "그때 누가 할 수 있었나" |
| 권한 사용 | 사용자, 동작, 대상 ID, 결과(허용·거절), 요청 ID | "누가 이 데이터를 봤나" |

- 변경 기록은 권한을 바꾸는 것과 **같은 트랜잭션**에 넣는다. 하나만 성공하면 기록이 거짓이 된다.
- 앱 계정에는 audit 테이블의 `INSERT`와 `SELECT`만 준다. `UPDATE`, `DELETE` 권한이 있으면 지울 수 있는 증거다. OWASP도 로그가 바뀌거나 지워졌는지 알 수 있게 만들라고 한다.[^logging]
- 인가 **실패**도 남긴다.[^logging] 한 사용자의 403과 404가 갑자기 늘면 ID를 바꿔 가며 찔러 보는 신호다. alert을 건다.
- token, 비밀번호, 주민번호 같은 값은 적지 않는다.

**Access Review**는 분기마다 Role 보유자 목록을 담당자에게 보여주고 아직 필요한지 묻는 절차다. 임시 권한에는 처음부터 `expires_at`을 두면 점검할 양이 준다. 아무 때나 쓰는 관리자 계정 대신, 필요할 때 신청해서 몇 시간만 받는 **JIT(Just-In-Time) access**가 더 안전하다.

## 인가 테스트: Authorization Matrix

인가 버그는 기능 테스트로 안 잡힌다. 되는 것만 확인하고 **안 되어야 하는 것**을 확인하지 않기 때문이다. Role과 endpoint를 가로세로로 놓은 표, **Authorization Matrix**를 만들고 그대로 테스트로 옮긴다.[^authz-test]

```python
@pytest.mark.parametrize("user, method, path, expected", [
    (None,   "GET",  "/orders/1024", 401),
    ("mina", "GET",  "/orders/1024", 200),
    ("mina", "GET",  "/orders/1025", 404),   # 다른 매장: BOLA
    ("mina", "POST", "/refunds",     403),   # Role에 없는 기능: BFLA
    ("jun",  "POST", "/refunds",     200),
])
def test_matrix(user, method, path, expected):
    headers = {"X-User": user} if user else {}
    assert client.request(method, path, headers=headers).status_code == expected
```

매장을 비교하는 조건을 일부러 지우고 돌리면 이렇게 잡힌다.

```text
FAILED test_authz.py::test_matrix[mina-GET-/orders/1025-404] - AssertionError...
1 failed, 4 passed, 1 warning in 0.30s
```

- 사용자를 최소 **둘** 만든다. 서로 다른 매장의 A와 B가 있어야 BOLA를 테스트할 수 있다. 조회뿐 아니라 수정, 삭제, export에도 돌린다.[^idor]
- 새 endpoint가 matrix에 없으면 실패하는 테스트를 하나 둔다. framework가 주는 route 목록과 비교하면 된다.
- 권한을 뺀 직후의 요청이 정한 시간 안에 막히는지도 테스트한다.

## 더 깊이

- [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html): 설계부터 테스트까지의 권장 사항.
- [NIST SP 800-162](https://csrc.nist.gov/pubs/sp/800/162/upd2/final): ABAC의 정의와 도입할 때 고려할 점.
- [Google Zanzibar 논문](https://research.google/pubs/zanzibar-googles-consistent-global-authorization-system/): 대규모 ReBAC의 저장 구조와 일관성.
- [BigQuery INFORMATION_SCHEMA.OBJECT_PRIVILEGES](https://docs.cloud.google.com/bigquery/docs/information-schema-object-privileges): 외부 시스템의 실제 권한을 조회하는 예. 앱과 따로 권한을 갖는 [BigQuery](../entities/bigquery.md)에서 쓴다.
- [Spring Security Method Security](https://docs.spring.io/spring-security/reference/servlet/authorization/method-security.html): annotation 전체와 custom expression.

# 면접 질문

## RBAC를 설명해 주세요.

Permission을 Role에 묶고, 사용자에게는 Role을 주는 모델이다. 테이블은 users, roles, permissions와 두 연결 테이블(user_roles, role_permissions)이 기본이다.

좋은 점은 관리할 연결이 줄고, "상담원은 무엇을 할 수 있나"에 바로 답할 수 있다는 것이다. 부족한 점은 "자기 지역의 주문만"처럼 조건이 붙는 규칙이다. 조건마다 Role을 만들면 Role Explosion이 생긴다.

그래서 기능은 Role로, 데이터 범위는 query 조건으로 나눠서 검증한다.

## 메뉴를 안 보이게 했으면 된 것 아닌가요?

아니다. 화면은 사용자의 브라우저에서 돌기 때문에 API를 직접 부르면 그만이다. 메뉴 숨김과 Protected Route는 UX이고, 인가는 서버가 요청마다 검증해야 한다.

Spring Security라면 URL 규칙의 마지막에 `anyRequest().denyAll()`을 두라고 문서가 권한다.[^ss-http] 새 endpoint를 만들고 규칙을 깜빡했을 때 열리지 않고 막힌다. method에 거는 `@PreAuthorize`는 `@EnableMethodSecurity`를 켜야 동작한다.[^ss-method] 안 켜면 오류 없이 무시되니 거절되는 테스트를 꼭 하나 둔다. (무시된다는 부분은 추론)

## 관리자가 권한을 뺐는데 계속 쓸 수 있습니다. 왜 그런가요?

로그인할 때 받은 JWT의 claim에 Role이 들어 있고 서버가 그것만 보기 때문이다. JWT는 만료되면 거절하게 되어 있지만,[^rfc7519] 그 전에는 옛 Role이 그대로 통한다. (추론)

대책은 셋이다. Access Token의 만료 시간을 짧게 하거나, revoke한 token을 denylist에 올리거나,[^owasp-jwt] 요청 때 DB의 Role을 다시 조회한다. 뒤로 갈수록 빨리 끊기고 서버 부하가 는다. 환불이나 권한 변경처럼 되돌리기 어려운 일만 매번 조회하는 식으로 섞는다.

## Role은 맞는데 다른 사람의 데이터가 보였습니다. 무엇이 빠졌나요?

Object Level Authorization이다. "주문을 볼 수 있는가"만 묻고 "**이** 주문을 볼 수 있는가"를 묻지 않았다. 이 취약점이 IDOR이고, OWASP API Security Top 10의 1번인 BOLA다.[^api-top10]

query 조건에 소유자를 함께 넣으면 가장 단순하다. ID를 UUID처럼 추측하기 어렵게 바꾸는 것은 도움이 될 뿐 대책이 아니다. URL이 새어 나가면 그대로 열린다.

## Role을 삭제해 달라는 요청이 왔습니다. 그냥 지우면 되나요?

먼저 쓰는 곳을 본다. 그 Role을 가진 사용자나 연결된 메뉴가 있으면 막고 목록을 보여준다. 지우더라도 row를 없애기보다 soft delete를 한다. audit log에 남은 Role 이름의 뜻을 알 수 있어야 하기 때문이다.

권한이 다른 시스템에도 있다면 거기서도 빼야 한다. 데이터베이스에서는 `REVOKE`를 해도 다른 role이나 `PUBLIC`을 통해 여전히 볼 수 있다.[^pg-revoke] 뺀 뒤에 실제로 막히는지 확인한다.

# 최신 동향

- **OWASP Top 10:2025**: Broken Access Control이 1위를 지켰고, 서버를 시켜 내부 주소에 요청하게 하는 공격인 SSRF가 이 항목에 합쳐졌다.[^owasp-a01]
- **Spring Security 7.0 (2025년 11월)**: 옛 `authorizeRequests`가 없어지고 `authorizeHttpRequests`만 남았다.[^ss-7] 오래된 프로젝트를 올릴 때 권한 설정부터 고쳐야 한다.
- **ReBAC의 확산**: Google의 인가 시스템 Zanzibar에서 영향을 받은 OpenFGA가 2025년 10월 CNCF Incubating 단계로 올라갔다.[^openfga]
- **AI agent의 인가**: LLM이 외부 tool을 부르는 프로토콜 [MCP](../entities/mcp.md)는 권한이 모자라면 403과 `insufficient_scope`로 답하게 하고, 필요한 scope만 요청하도록 안내한다.[^mcp-auth] 사람이 아닌 agent에게도 최소 권한 원칙이 적용된다.

# 이어지는 레슨

## 먼저

- [SSO와 SAML](saml-sso.md): 누구인지 확인하는 단계, 인증

## 다음

- [JWT 인증과 토큰 갱신](jwt-auth.md): Role이 담긴 token의 만료와 폐기
- [Spring Security](../entities/spring-security.md): URL 규칙과 Method Security로 인가를 거는 곳
- [React](../entities/react.md): Protected Route를 만드는 법과 한계
- [승인 흐름과 상태 머신](approval-flow.md): 권한 신청과 승인을 단계로 관리하는 방법
- [캐싱](caching.md): Role을 매번 DB에서 읽지 않는 방법
- [Google Cloud](../entities/google-cloud.md): principal·role·resource로 권한을 주는 IAM
- [Apache Superset](../entities/superset.md): Role과 Row Level Security의 실제 예

[^owasp-a01]: OWASP Top 10:2025, A01 Broken Access Control
[^owasp-authz]: OWASP: Authorization Cheat Sheet
[^owasp-jwt]: OWASP: JSON Web Token Cheat Sheet
[^api-top10]: OWASP API Security Top 10 2023
[^nist-rbac]: NIST: Role Based Access Control
[^nist-ac6]: NIST SP 800-53 Rev. 5 (AC-2, AC-6)
[^rfc9110]: RFC 9110: HTTP Semantics (401, 403, 404)
[^rfc7519]: RFC 7519: JSON Web Token
[^ss-method]: Spring Security: Method Security
[^ss-http]: Spring Security: Authorize HttpServletRequests
[^ss-7]: Spring Security 7.0: What's new
[^bq-priv]: BigQuery: OBJECT_PRIVILEGES view
[^pg-revoke]: PostgreSQL: REVOKE
[^openfga]: CNCF: OpenFGA becomes a CNCF incubating project
[^mcp-auth]: Model Context Protocol: Authorization
[^rbac-faq]: NIST: RBAC FAQs
[^abac]: NIST SP 800-162
[^idor]: OWASP: IDOR Prevention Cheat Sheet
[^api3]: OWASP API3:2023
[^api5]: OWASP API5:2023
[^authz-test]: OWASP: Authorization Testing Automation Cheat Sheet
[^logging]: OWASP: Logging Cheat Sheet
[^pg-rls]: PostgreSQL: Row Security Policies
[^fga]: OpenFGA: Authorization Concepts
[^zanzibar]: Google Research: Zanzibar
[^opa]: Open Policy Agent: Philosophy
[^cedar]: Cedar Policy Language Reference
