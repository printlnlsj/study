---
type: Concept
title: RBAC
description: 사람과 권한 사이에 역할을 두어 권한을 관리하고, 서버에서 요청마다 확인하고, 회수가 제때 듣게 만드는 방법.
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
---

# 한 줄 정의

권한을 사람이 아니라 역할에 주고 사람에게는 역할만 주는 방식이며, 확인은 화면이 아니라 서버가 요청마다 한다.

# 핵심 용어

- **인증(Authentication)**: 누구인지 확인하는 일.
- **인가(Authorization)**: 그 사람이 이 일을 해도 되는지 정하는 일.
- **역할(Role)**: 하는 일에 맞춰 묶은 권한 모음. "상담원", "정산 담당".
- **최소 권한(Least Privilege)**: 일에 꼭 필요한 만큼만 주는 원칙.
- **객체 단위 권한(Object Level Authorization)**: 기능이 아니라 데이터 하나하나에 대한 권한. 빠지면 남의 데이터가 보인다.
- **ABAC / ReBAC**: 지역·시간 같은 속성으로 / 편집자·소유자 같은 관계로 판단하는 방식.
- **직무 분리(Separation of Duties)**: 요청하는 사람과 승인하는 사람을 다르게 두는 규칙.

# 외워둘 숫자

- `401`: 누구인지 모른다 (인증 필요)[^rfc9110]
- `403`: 누구인지 알지만 거절한다[^rfc9110]
- `404`: 권한 없는 자원이 있다는 사실까지 숨기고 싶을 때 쓸 수 있다[^rfc9110]
- 접근 제어 실패(Broken Access Control): OWASP Top 10에서 2021년과 2025년 모두 1위[^owasp-a01]
- RBAC 표준: ANSI/INCITS 359 (2004년, 2012년 개정)[^nist-rbac]

# 면접 질문

## RBAC를 설명해 주세요.

권한을 역할에 묶고, 사람에게는 역할을 주는 방식이다. 표는 셋이 기본이다. 역할, 사람-역할, 역할-권한(또는 메뉴).

좋은 점은 관리할 연결이 줄고, "상담원은 무엇을 할 수 있나"에 바로 답할 수 있다는 것이다. 부족한 점은 "자기 지역의 주문만"처럼 조건이 붙는 규칙이다. 조건마다 역할을 만들면 역할이 끝없이 늘어난다.

그래서 기능은 역할로, 데이터 범위는 조회 조건으로 나눠서 확인한다.

## 메뉴를 안 보이게 했으면 된 것 아닌가요?

아니다. 화면은 사용자의 컴퓨터에서 돌기 때문에 주소를 직접 부르면 그만이다. 서버가 요청마다 확인해야 한다.

Spring Security라면 주소 규칙의 마지막에 `anyRequest().denyAll()`을 두라고 문서가 권한다.[^ss-http] 새 주소를 만들고 규칙을 깜빡했을 때 열리지 않고 막힌다. 메서드에 거는 `@PreAuthorize`는 `@EnableMethodSecurity`를 켜야 동작한다.[^ss-method] 안 켜면 오류 없이 무시되니 거절되는 테스트를 꼭 하나 둔다. (무시된다는 부분은 추론)

## 관리자가 권한을 뺐는데 계속 쓸 수 있습니다. 왜 그런가요?

로그인할 때 받은 JWT에 역할이 들어 있고 서버가 그것만 보기 때문이다. JWT는 만료되면 거절하게 되어 있지만,[^rfc7519] 그 전에는 옛 역할이 그대로 통한다. (추론)

대책은 셋이다. 토큰 수명을 짧게 하거나, 회수한 토큰을 폐기 목록에 올리거나,[^owasp-jwt] 요청 때 역할 표를 다시 본다. 뒤로 갈수록 빨리 끊기고 서버 일이 는다. 환불이나 권한 변경처럼 되돌리기 어려운 일만 매번 확인하는 식으로 섞는다.

## 역할은 맞는데 다른 사람의 데이터가 보였습니다. 무엇이 빠졌나요?

객체 단위 확인이다. "주문을 볼 수 있는가"만 묻고 "**이** 주문을 볼 수 있는가"를 묻지 않았다. OWASP API 위험 목록의 1번이다.[^api-top10]

조회 조건에 주인을 함께 넣으면 가장 단순하다. 번호를 추측하기 어렵게 바꾸는 것은 도움이 될 뿐 대책이 아니다. 주소가 새어 나가면 그대로 열린다.

## 역할을 삭제해 달라는 요청이 왔습니다. 그냥 지우면 되나요?

먼저 쓰는 곳을 본다. 그 역할을 가진 사람이나 연결된 메뉴가 있으면 막고 목록을 보여준다. 지우더라도 표에서 없애기보다 삭제 표시를 한다. 과거 이력에 남은 역할 이름의 뜻을 알 수 있어야 하기 때문이다.

권한이 다른 시스템에도 있다면 거기서도 빼야 한다. 데이터베이스에서는 `REVOKE`를 해도 다른 역할이나 `PUBLIC`을 통해 여전히 볼 수 있다.[^pg-revoke] 뺀 뒤에 실제로 막히는지 확인한다.

# 최신 동향

- **OWASP Top 10:2025**: 접근 제어 실패가 1위를 지켰고, 서버를 시켜 내부 주소에 요청하게 하는 공격(SSRF)이 이 항목에 합쳐졌다.[^owasp-a01]
- **Spring Security 7.0 (2025년 11월)**: 옛 `authorizeRequests`가 없어지고 `authorizeHttpRequests`만 남았다.[^ss-7] 오래된 프로젝트를 올릴 때 권한 설정부터 고쳐야 한다.
- **관계 기반 권한의 확산**: 구글의 권한 시스템 Zanzibar에서 영향을 받은 OpenFGA가 2025년 10월 CNCF 인큐베이팅 단계로 올라갔다.[^openfga]
- **AI 도구의 권한**: LLM이 바깥 도구를 부르는 규약 MCP는 권한이 모자라면 403과 `insufficient_scope`로 답하게 하고, 필요한 범위만 요청하도록 안내한다.[^mcp-auth] 사람이 아닌 에이전트에게도 최소 권한이 적용된다.

# 이어지는 레슨

## 먼저

- [SSO와 SAML](saml-sso.md): 누구인지 확인하는 단계, 인증

## 다음

- [JWT 인증과 토큰 갱신](jwt-auth.md): 역할이 담긴 토큰의 수명과 폐기
- [승인 흐름과 상태 머신](approval-flow.md): 권한 신청과 승인을 단계로 관리하는 방법
- [캐싱](caching.md): 역할 표를 매번 읽지 않는 방법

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
