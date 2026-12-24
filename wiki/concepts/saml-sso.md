---
type: Concept
title: SSO와 SAML
description: 한 번 로그인해 여러 서비스를 쓰는 SSO가 SAML로 동작하는 순서와, Assertion 검증, SameSite 쿠키, 인증서 교체, OIDC와의 비교까지.
tags: [security, authentication, sso, http]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: saml-sso.lesson.json
sources:
  - id: glossary
    resource: https://docs.oasis-open.org/security/saml/v2.0/saml-glossary-2.0-os.pdf
    title: "OASIS: SAML 2.0 Glossary"
  - id: overview
    resource: https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0-cd-02.html
    title: "OASIS: SAML 2.0 Technical Overview"
  - id: bindings
    resource: https://docs.oasis-open.org/security/saml/v2.0/saml-bindings-2.0-os.pdf
    title: "OASIS: SAML 2.0 Bindings"
  - id: profiles
    resource: https://docs.oasis-open.org/security/saml/v2.0/saml-profiles-2.0-os.pdf
    title: "OASIS: SAML 2.0 Profiles"
  - id: owasp-saml
    resource: https://cheatsheetseries.owasp.org/cheatsheets/SAML_Security_Cheat_Sheet.html
    title: "OWASP: SAML Security Cheat Sheet"
  - id: spring-req
    resource: https://docs.spring.io/spring-security/reference/servlet/saml2/login/authentication-requests.html
    title: "Spring Security: SAML 2.0 Authentication Requests"
  - id: spring-resp
    resource: https://docs.spring.io/spring-security/reference/servlet/saml2/login/authentication.html
    title: "Spring Security: SAML 2.0 Responses"
  - id: mdn-samesite
    resource: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie
    title: "MDN: Set-Cookie, SameSite"
  - id: adfs-cert
    resource: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-fed-o365-certs
    title: "Microsoft Learn: AD FS 인증서 갱신"
  - id: oidc-how
    resource: https://openid.net/developers/how-connect-works/
    title: "OpenID Foundation: How OpenID Connect Works"
  - id: oidc-core
    resource: https://openid.net/specs/openid-connect-core-1_0.html
    title: "OpenID Connect Core 1.0"
  - id: ruby-saml
    resource: https://github.com/SAML-Toolkits/ruby-saml/security/advisories/GHSA-4vc4-m8qh-g8jm
    title: "ruby-saml: CVE-2025-25291 공지"
  - id: samlify
    resource: https://github.com/advisories/GHSA-r683-v43c-6xqv
    title: "samlify: CVE-2025-47949 공지"
  - id: spring7
    resource: https://docs.spring.io/spring-security/reference/7.0/whats-new.html
    title: "Spring Security 7.0: What's New"
  - id: adfs-entra
    resource: https://learn.microsoft.com/en-us/windows-server/identity/ad-fs/ad-fs-overview
    title: "Microsoft Learn: AD FS Overview"
  - id: nist-63c
    resource: https://pages.nist.gov/800-63-4/sp800-63c.html
    title: "NIST SP 800-63C-4: Federation and Assertions"
  - id: metadata
    resource: https://docs.oasis-open.org/security/saml/v2.0/saml-metadata-2.0-os.pdf
    title: "OASIS: SAML 2.0 Metadata"
  - id: core
    resource: https://docs.oasis-open.org/security/saml/v2.0/saml-core-2.0-os.pdf
    title: "OASIS: SAML 2.0 Core (Assertions and Protocols)"
  - id: spring-over
    resource: https://docs.spring.io/spring-security/reference/servlet/saml2/login/overview.html
    title: "Spring Security: SAML 2.0 Login Overview"
  - id: spring-meta
    resource: https://docs.spring.io/spring-security/reference/servlet/saml2/metadata.html
    title: "Spring Security: SAML 2.0 Metadata"
  - id: spring-logout
    resource: https://docs.spring.io/spring-security/reference/servlet/saml2/logout.html
    title: "Spring Security: Performing Single Logout"
  - id: spring-src
    resource: https://github.com/spring-projects/spring-security/blob/main/saml2/saml2-service-provider/src/opensaml5Main/java/org/springframework/security/saml2/provider/service/authentication/OpenSaml5AuthenticationProvider.java
    title: "Spring Security: OpenSaml5AuthenticationProvider 소스"
  - id: entra-cert
    resource: https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/tutorial-manage-certificates-for-federated-single-sign-on
    title: "Microsoft Learn: Entra ID의 SAML 서명 인증서 관리"
  - id: oauth-bcp
    resource: https://www.rfc-editor.org/rfc/rfc9700.html
    title: "RFC 9700: Best Current Practice for OAuth 2.0 Security"
---

# 한 줄 정의

SSO는 로그인을 IdP 한곳에 맡기는 방식이고, SAML은 IdP가 서명한 Assertion을 브라우저가 SP로 나르게 하는 XML 기반 표준이다.

# 핵심 용어

- **IdP(Identity Provider)**: 로그인을 맡고 Assertion을 발급하는 서버.
- **SP(Service Provider)**: Assertion을 믿고 서비스를 여는 쪽. 우리 앱이다. Spring 문서는 relying party라고 부른다.
- **Assertion**: 누구인지, 언제 인증했는지를 담아 IdP가 서명한 XML.
- **AuthnRequest**: SP가 IdP에 보내는 인증 요청. 고유한 ID가 있다.
- **ACS(Assertion Consumer Service) URL**: SP가 SAML Response를 받는 주소.
- **RelayState**: SP가 보내면 IdP가 그대로 돌려주는 값.
- **InResponseTo**: 이 Response가 어느 AuthnRequest에 대한 것인지 적은 ID.
- **Metadata**: Entity ID, 주소, 인증서를 담아 서로 교환하는 XML.
- **Binding**: SAML 메시지를 HTTP에 싣는 방법. Redirect, POST, Artifact가 있다.
- **XSW(XML Signature Wrapping)**: 서명된 부분은 그대로 두고 앱이 읽는 부분만 바꿔치는 공격.
- **OIDC(OpenID Connect)**: 같은 일을 JSON과 JWT로 하는 더 새로운 표준.

# 외워둘 숫자

- RelayState 최대 길이: 80바이트[^bindings]
- Spring Security 기본 ACS URL: `/login/saml2/sso/{registrationId}`[^spring-over], SP Metadata: `/saml2/metadata`[^spring-meta]
- Spring Security가 허용하는 clock skew: 5분[^spring-src]
- `SameSite`를 안 적은 쿠키의 예외: 만든 지 2분까지 다른 사이트의 POST에 실린다 (Lax를 기본으로 쓰는 브라우저)[^mdn-samesite]
- 서명 인증서의 기본 유효 기간: AD FS 1년(자동 교체가 기본)[^adfs-cert], Entra ID 3년[^entra-cert]

# 전체 정리

## SAML의 구성요소와 NameID

SAML은 네 층으로 나뉜다. 문서를 찾을 때도 이 이름으로 찾는다.[^overview]

| 층 | 정하는 것 | 예 |
|---|---|---|
| **Assertion** | 무엇을 증명하나 | `AuthnStatement`(언제 인증했나), `AttributeStatement`(이메일, 부서) |
| **Protocol** | 어떤 요청과 응답을 주고받나 | `AuthnRequest`, `Response`, `LogoutRequest` |
| **Binding** | HTTP에 어떻게 싣나 | HTTP-Redirect, HTTP-POST, HTTP-Artifact |
| **Profile** | 위 셋을 어떻게 조합하나 | Web Browser SSO, Single Logout |

사용자를 가리키는 값은 `Subject` 안의 **NameID**다. 형식을 IdP와 먼저 맞춘다.

| NameID format | 뜻 | 우리 회원과 이을 때 |
|---|---|---|
| `persistent` | IdP와 SP 한 쌍에서만 쓰는 고정된 무작위 값, 최대 256자[^core] | 가장 안정적이다 |
| `emailAddress` | 이메일 | 개명이나 도메인 변경으로 바뀔 수 있다 |
| `transient` | 임시 값[^core] | 회원을 찾는 키로 쓸 수 없다. attribute를 따로 받는다 |

- 처음 온 사용자의 계정을 로그인하는 순간 만드는 방식을 **JIT(Just-In-Time) Provisioning**이라고 한다. 편하지만 **퇴사자를 지워 주지는 않는다**. 계정 삭제까지 맞추려면 SCIM을 함께 쓴다.
- 부서나 group attribute를 Role로 바꾸는 mapping은 SP에 둔다. IdP에서 온 문자열을 그대로 권한으로 쓰지 않는다: [RBAC](rbac.md).

## SP-initiated와 IdP-initiated

| | SP-initiated | IdP-initiated |
|---|---|---|
| 시작 | 사용자가 우리 서비스에 온다 | IdP 포털에서 앱 아이콘을 누른다 |
| AuthnRequest | 있다 | 없다. Response가 먼저 온다(unsolicited response) |
| `InResponseTo` | 보낸 ID와 같아야 한다 | 있으면 안 된다[^profiles] |
| Login CSRF 방어 | 할 수 있다 | 할 수 없다[^owasp-saml] |

**Login CSRF**는 공격자가 **자기 계정**의 Response를 피해자의 브라우저로 보내 로그인시키는 공격이다. 피해자는 남의 계정인 줄 모르고 정보를 입력한다. IdP-initiated는 SP가 로그인을 시작한 적이 없어서 이 Response가 사용자의 뜻인지 알 방법이 없다.

그래서 SP-initiated를 기본으로 한다. IdP 포털의 아이콘이 필요하면, 아이콘을 **SP의 로그인 시작 주소**로 연결한다. 사용자에게는 똑같이 보이고 흐름은 SP-initiated가 된다.

IdP-initiated를 꼭 열어야 하면 두 가지를 더한다.[^owasp-saml]

- Assertion ID를 기억해 Replay를 막는다.
- RelayState가 URL이면 allowlist로 확인한다. 그대로 redirect하면 **Open Redirect**가 된다.

## Binding: Redirect, POST, Artifact

| Binding | 메시지가 가는 길 | 주로 쓰는 곳 | 조심할 점 |
|---|---|---|---|
| **HTTP-Redirect** | URL의 query string | AuthnRequest | URL 길이. 서명은 XML 안이 아니라 `Signature` parameter에 있다 |
| **HTTP-POST** | HTML form의 hidden field | Response | 다른 사이트에서 온 POST라 `SameSite` 쿠키가 빠진다 |
| **HTTP-Artifact** | 브라우저는 짧은 참조 값만 나른다. SP가 IdP에 직접 물어 본문을 받는다 | Assertion을 브라우저에 보이고 싶지 않을 때 | SP에서 IdP로 가는 네트워크가 열려 있어야 한다 |

HTTP-Redirect는 XML을 raw DEFLATE로 압축하고, Base64로 바꾸고, URL encoding을 한다.[^bindings] 로그에 남은 값을 읽을 때는 거꾸로 푼다.

```python
import base64, zlib
from urllib.parse import quote, unquote

xml = '<samlp:AuthnRequest ID="_req-81" Destination="https://idp.example.com/sso"/>'

c = zlib.compressobj(wbits=-15)                      # raw DEFLATE
param = quote(base64.b64encode(c.compress(xml.encode()) + c.flush()), safe="")
print("SAMLRequest=" + param)
print(zlib.decompress(base64.b64decode(unquote(param)), wbits=-15).decode())
```

```text
SAMLRequest=sylOzM0psHIsLcnIC0otLE0tLlHwdLFVii9KLdS1MFRScAGKZOYllmTm59kqZZSUFBRb6etnphTopVYk5hbkpOol5%2BfqFxfnK%2BnbAQA%3D
<samlp:AuthnRequest ID="_req-81" Destination="https://idp.example.com/sso"/>
```

HTTP-POST는 압축하지 않고 Base64만 한다. 그래서 `SAMLResponse`는 Base64만 풀면 읽힌다. **인코딩은 암호화가 아니다.** 브라우저를 가진 사람은 Assertion의 내용을 볼 수 있다. 민감한 attribute는 빼거나 `EncryptedAssertion`을 쓴다.

## Metadata와 인증서 교체(Certificate Rollover)

**Metadata**는 연동에 필요한 값을 담은 XML이다. 손으로 옮겨 적지 않고 URL로 교환하면 오타와 만료를 함께 줄일 수 있다.

| 요소 | 담는 것 |
|---|---|
| `entityID` | IdP나 SP의 고유한 이름. URL 모양이지만 열리지 않아도 된다 |
| `SingleSignOnService` / `AssertionConsumerService` | AuthnRequest를 받는 주소 / Response를 받는 주소 |
| `KeyDescriptor use="signing"` | 서명을 검증할 인증서. **여러 개를 넣을 수 있다** |
| `validUntil`, `cacheDuration` | 언제까지 쓰고 얼마나 캐시하나[^metadata] |

Spring Security는 IdP의 Metadata를 주기적으로 다시 읽는 저장소를 제공한다.[^spring-meta]

```java
AssertingPartyMetadataRepository idps = OpenSaml5AssertingPartyMetadataRepository
    .fromTrustedMetadataLocation("https://idp.example.com/metadata")
    .build();
```

SAML 장애에서 흔한 것이 **서명 인증서 교체**다. IdP가 새 private key로 서명하기 시작했는데 SP가 옛 인증서만 갖고 있으면 그 순간 모든 로그인이 실패한다. 순서를 지키면 끊기지 않는다.

1. IdP가 새 인증서를 Metadata에 **추가**한다. 서명은 아직 옛 key로 한다.
2. 모든 SP가 두 인증서를 함께 믿게 한다.
3. IdP가 새 key로 서명을 바꾼다.
4. 옛 인증서를 양쪽에서 지운다.

- 인증서 파일을 직접 등록했다면 만료 30일 전 알림을 건다. 담당자가 바뀌어도 남는 곳에 적는다.
- Metadata URL은 HTTPS로만 받는다. 여기가 뚫리면 공격자의 인증서를 믿게 된다. 이메일로 인증서를 주고받지 않는다.[^owasp-saml]
- 서명용 인증서는 self-signed라도 된다. CA가 아니라 **미리 교환한 인증서 자체**를 믿기 때문이다. TLS 인증서와는 별개로 관리한다.[^owasp-saml]

## Assertion 검증, XSW, Replay

SP가 보는 항목과, 빠뜨렸을 때 통하는 공격을 짝지어 외운다.[^profiles][^owasp-saml]

| 확인할 것 | 빠뜨리면 |
|---|---|
| `Signature`를 미리 등록한 인증서로 검증. XML 안의 `KeyInfo`는 믿지 않는다 | 아무나 만든 Assertion이 통한다 |
| `Issuer`가 약속한 IdP인가 | 다른 IdP가 발급한 것이 통한다 |
| `Audience`가 우리 Entity ID인가 | 다른 SP용 Assertion이 통한다 |
| `Destination`, `Recipient`가 우리 ACS URL인가 | 다른 SP로 간 Response를 가져와 쓴다 |
| `NotBefore`, `NotOnOrAfter` | 오래전에 훔친 것이 통한다 |
| `InResponseTo`가 내가 보낸 ID인가 | Login CSRF |
| 처음 보는 Assertion ID인가 | **Replay Attack** |

**XSW**는 서명 검증을 통과시키면서 다른 Assertion을 읽게 하는 공격이다. 아래는 서명된 Assertion 앞에 공격자가 가짜를 끼워 넣은 Response다. 서명 검증은 성공하지만, 문서에서 다시 `NameID`를 찾으면 가짜가 먼저 나온다.

```python
# resp: <Response> 가짜 Assertion(admin) + 서명된 Assertion(minji) </Response>
result = XMLVerifier().verify(resp, x509_cert=idp_cert, id_attribute="ID",
                              expect_config=SignatureConfiguration(location=".//"))
print("signature OK")
print("wrong :", resp.find(".//NameID").text)               # 문서에서 다시 찾는다
print("right :", result.signed_xml.find("NameID").text)     # 검증된 부분에서만 읽는다
```

```text
signature OK
wrong : admin@example.com
right : minji@example.com
```

- 라이브러리를 쓰더라도 Response XML을 앱에서 **다시 parse해 읽지 않는다**. 라이브러리가 돌려준 principal만 쓴다.
- Replay를 막으려면 `NotOnOrAfter`까지 Assertion ID를 저장해야 한다.[^profiles] 서버가 여러 대면 Redis 같은 공용 저장소에 둔다. Spring Security는 저장 기능이 없어 `OneTimeUse` 조건을 검사하지 않고 넘긴다.[^spring-src]
- `SHA-1` 서명은 거절한다. XML parser의 외부 entity는 꺼서 XXE를 막는다.

## Session과 SameSite 쿠키

AuthnRequest를 어디에 기억하느냐가 로그인 성공률과 보안을 함께 정한다.

| 저장 위치 | 다른 사이트에서 온 POST에서 | Login CSRF 방어 | 서버 여러 대 |
|---|---|---|---|
| Session + `SameSite=Lax`/`Strict` 쿠키 | 못 찾는다 | - | session 공유 필요 |
| Session + `SameSite=None; Secure` 쿠키 | 찾는다 | 있다 | session 공유 필요 |
| 공용 캐시, key는 RelayState | 찾는다 | 약하다[^spring-req] | 그대로 된다 |

Spring Security의 기본은 session이고, 캐시로 바꾸려면 Bean 하나를 등록한다.[^spring-req]

```java
@Bean
Saml2AuthenticationRequestRepository<?> authenticationRequestRepository() {
    return new CacheSaml2AuthenticationRequestRepository();
}
```

- `SameSite=None`으로 바꾸면 그 쿠키는 **모든** cross-site 요청에 실린다. CSRF token을 반드시 함께 쓴다. 로그인 시도에만 쓰는 짧은 쿠키를 따로 두고 그것만 `None`으로 하면 범위가 준다.
- ACS URL은 다른 사이트에서 오는 POST를 받아야 하므로 CSRF token 검사에서 빼고, 대신 서명과 `InResponseTo`로 확인한다.
- 로그인에 성공하면 session ID를 새로 발급한다. 로그인 전 ID를 그대로 쓰면 **Session Fixation**에 당한다.
- SP의 session은 IdP의 session과 **따로 산다**. IdP에서 계정을 막아도 이미 만든 SP session은 만료될 때까지 살아 있다. 만료 시간을 짧게 잡거나 session을 강제로 끊는 기능을 둔다.

## Single Logout(SLO)

사용자가 "로그아웃"을 누를 때 어디까지 끊을지 먼저 정한다.

| 범위 | 하는 일 | 결과 |
|---|---|---|
| Local logout | SP session만 지운다 | 다시 들어오면 비밀번호 없이 로그인된다 |
| IdP까지 | IdP로 `LogoutRequest`를 보낸다 | 다음 로그인에서 비밀번호를 묻는다 |
| **Single Logout** | IdP가 로그인된 다른 SP에도 `LogoutRequest`를 돌린다 | 모두 끊긴다. 단, 응답하지 않는 SP가 있을 수 있다 |

SLO는 모두 성공한다는 보장이 없다. 일부 SP가 응답하지 않으면 IdP는 `PartialLogout` 상태를 돌려준다.[^core] 브라우저가 SP를 하나씩 거치는 방식이라 중간에 탭을 닫으면 거기서 끊긴다.

Spring Security에서는 SP와 IdP 어느 쪽에서 시작하는 SLO도 지원한다. `LogoutRequest`에 서명할 private key가 SP에 있어야 하고, IdP는 기본 주소 `/logout/saml2/slo`로 메시지를 보낸다.[^spring-logout]

공용 PC가 있는 환경이면 IdP까지 끊는다. 그렇지 않은 사내 서비스는 local logout과 짧은 session 만료로 시작하는 팀이 많다(경험에 기댄 권장). 화면에는 "이 서비스에서만 로그아웃됩니다"처럼 범위를 적는다.

## SAML, OAuth 2.0, OIDC 비교

셋을 같은 것으로 보면 설계가 꼬인다. **OAuth 2.0은 인가, SAML SSO와 OIDC는 인증**이다.

| | SAML 2.0 | OAuth 2.0 | OIDC |
|---|---|---|---|
| 푸는 문제 | 기업 SSO | API 접근을 위임한다 | 로그인 |
| 주고받는 것 | XML Assertion | Access Token | ID Token(JWT) + Access Token |
| 부르는 이름 | IdP / SP | Authorization Server / Client | OpenID Provider / Relying Party |
| 요청과 응답을 잇는 값 | `InResponseTo`, RelayState | `state`, PKCE | `state`, `nonce`, PKCE |
| key 교환 | Metadata의 인증서 | - | JWKS URL |
| 모바일 앱, SPA | 까다롭다 | 맞다 | 맞다[^oidc-how] |

- Access Token만 받고 "로그인됐다"고 처리하지 않는다. 누구에게 발급된 token인지 알 수 없다. 로그인에는 ID Token의 `iss`, `aud`, `exp`, `nonce`를 확인한다.[^oidc-core]
- OAuth 2.0을 쓰면 public client(SPA, 모바일 앱)는 PKCE가 필수다.[^oauth-bcp]
- 고객사마다 IdP가 다른 B2B 서비스는 둘 다 필요해진다. SP 앞에 Keycloak 같은 **broker**를 두고, 밖으로는 SAML과 OIDC를 모두 받고 앱은 OIDC 하나만 쓰게 하면 앱이 단순해진다.

Spring에서 붙이는 방법은 [Spring Security](../entities/spring-security.md)에 있다.

## 디버깅 순서

브라우저 개발자 도구의 Network에서 **Preserve log**를 켜고 로그인한다. ACS URL로 가는 POST의 `SAMLResponse`를 Base64로 풀어 아래 표와 맞춰 본다.

| 증상 | 먼저 볼 곳 |
|---|---|
| IdP 화면에서 바로 오류 | Entity ID나 ACS URL이 등록값과 다르다. 끝의 `/`, `http`와 `https`까지 같아야 한다 |
| 저장한 요청을 못 찾는다 | session 쿠키의 `SameSite`, 서버 여러 대의 session 공유 |
| Signature 검증 실패 | IdP의 인증서가 바뀌었나. Metadata를 다시 받아 비교한다 |
| 만료됐거나 아직 유효하지 않다 | 서버 시계. NTP를 켜고 clock skew 허용값을 본다[^spring-resp] |
| `Destination`이 다르다 | reverse proxy 뒤의 앱이 자기 주소를 `http://내부주소`로 안다. `X-Forwarded-*` 처리를 본다: [nginx](../entities/nginx.md) |
| 로그인은 됐는데 회원이 없다 | NameID format과 attribute 이름. 대소문자까지 본다 |
| 로그인과 redirect가 끝없이 돈다 | 로그인 뒤 만든 session 쿠키가 저장되지 않는다. `Secure`, domain, path를 본다 |

- `SAMLResponse`에는 이름과 이메일이 있고 유효 시간 안에는 **로그인에 쓸 수 있다**. 외부 decoder 사이트나 메신저에 붙이지 않고 로컬에서 푼다.
- 운영 로그에는 전체 XML 대신 Response ID, `InResponseTo`, `Issuer`, 실패 이유만 남긴다.

## 더 깊이

- [SAML 2.0 Technical Overview](https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0-cd-02.html): 전체 흐름을 그림으로 설명한다. 표준 문서 중 가장 먼저 읽기 좋다.
- [SCIM 2.0 (RFC 7644)](https://www.rfc-editor.org/rfc/rfc7644.html): 계정 생성과 삭제를 서비스 사이에 맞추는 REST API 표준.
- [OIDC Back-Channel Logout](https://openid.net/specs/openid-connect-backchannel-1_0.html): 브라우저를 거치지 않고 서버끼리 로그아웃을 알리는 방법.
- [NIST SP 800-63C-4](https://pages.nist.gov/800-63-4/sp800-63c.html): federation의 보증 수준(FAL)과 요구 사항.
- [OWASP SAML Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/SAML_Security_Cheat_Sheet.html): 서명 알고리즘과 인증서의 세부 권장값.

# 면접 질문

## SAML 로그인 과정을 설명해 주세요

1. 로그인하지 않은 사용자가 SP에 온다.
2. SP가 AuthnRequest를 만들어 브라우저를 IdP로 redirect한다.
3. 사용자가 IdP에서 로그인한다. 이미 로그인했으면 건너뛴다.
4. IdP가 서명한 Assertion을 SAML Response에 담아 브라우저에 주고, 브라우저가 SP의 ACS URL로 POST한다.
5. SP가 검증하고 자기 session이나 token을 발급한다.

이 흐름에서 IdP와 SP는 직접 통신하지 않는다. 브라우저가 메시지를 나르기 때문에 서명 검증이 핵심이다.[^overview]

## SP는 받은 Assertion에서 무엇을 확인해야 하나요?

Signature, Issuer, Audience와 Recipient, 유효 시간(NotOnOrAfter), 내가 보낸 AuthnRequest의 답인지(InResponseTo)를 본다.[^profiles] 이미 쓴 Assertion ID를 기억해 Replay Attack도 막는다.

한 가지를 더 말하면 좋다. **서명으로 확인한 부분과 실제로 읽어 쓰는 부분이 같아야 한다.**[^owasp-saml] 이 둘이 어긋나는 틈을 노린 공격이 XSW(XML Signature Wrapping)다. 그래서 직접 만들지 않고 라이브러리를 쓴다.

## SAML을 붙였더니 로그인 후 "요청을 찾을 수 없다"는 오류가 납니다. 왜일까요?

`SameSite` 쿠키를 의심한다. 돌아오는 요청은 IdP 사이트에서 출발한 cross-site POST다. `SameSite`가 Strict나 Lax인 쿠키는 이런 요청에 실리지 않는다.[^mdn-samesite] session 쿠키가 없으니 session에 넣어 둔 AuthnRequest를 찾지 못한다.

Spring Security 문서는 Strict 때문에 요청을 잃으면 session 대신 캐시에 보관하는 방법을 안내한다.[^spring-req] 이때 로그인을 시작한 브라우저와 끝낸 브라우저가 같은지 확인하는 방어가 약해진다는 단점을 함께 말한다.

## SAML과 OIDC 중 무엇을 고르나요?

새로 만들면 보통 OIDC를 고른다. JSON과 JWT를 써서 단순하고 모바일 앱도 지원한다.[^oidc-how]

고객사나 회사의 IdP가 SAML만 지원하거나 이미 SAML로 여러 서비스를 운영 중이면 SAML을 쓴다. 기술의 우열보다 상대편이 무엇을 지원하는지가 결정한다.

## SSO를 도입하면 생기는 위험은 무엇인가요?

- IdP가 **SPOF(Single Point of Failure)**가 된다. 멈추면 모든 서비스에 로그인할 수 없다.
- IdP 계정 하나가 뚫리면 여러 서비스가 한꺼번에 뚫린다. 그래서 IdP에는 MFA가 필수다.
- 서명 인증서가 바뀔 때 SP가 새 인증서를 받지 못하면 로그인이 전부 실패한다.

대비로 관리자용 비상 로그인(break-glass account)을 따로 두고, 인증서 만료일을 감시한다.

# 최신 동향

- **SAML 라이브러리의 Signature 우회**: 2025년 3월 ruby-saml에서 두 XML parser가 같은 문서를 다르게 읽는 틈을 이용한 우회(CVE-2025-25291)가 나와 1.18.0에서 고쳐졌다.[^ruby-saml] 5월에는 Node.js용 samlify에서도 XSW(CVE-2025-47949)가 나왔다.[^samlify]
- **Spring Security 7 (2025년 11월)**: OpenSAML 4 지원이 빠지고 OpenSAML 5가 필요하다.[^spring7]
- **NIST SP 800-63C-4 (2025년 7월)**: 연방 기관용 지침이 개정되면서 보증 수준 FAL2에서 로그인을 RP(SP)가 시작해야 한다고 정했다.[^nist-63c] IdP-initiated는 이 수준을 만족하지 못한다.
- **AD FS에서 Entra ID로**: Microsoft는 AD FS를 새 버전으로 올리는 대신 Entra ID로 옮기기를 강하게 권한다.[^adfs-entra]

# 이어지는 레슨

## 먼저

- [요청 한 번의 여정](request-journey.md): 인증 Filter가 요청의 어디에 있는지

## 다음

- [JWT 인증과 토큰 갱신](jwt-auth.md): SSO 뒤에 우리 서비스가 발급하는 token
- [CSRF·XSS 방어와 SameSite 쿠키](web-security.md): 쿠키가 언제 실리는지
- [RBAC](rbac.md): 로그인한 사람에게 권한을 주는 방법
- [Spring Security](../entities/spring-security.md): SAML과 OIDC 로그인을 켜는 곳
- [중복 저장 막기](duplicate-save.md): 회원을 잇는 컬럼에 UNIQUE 인덱스가 필요한 이유

[^glossary]: OASIS, SAML 2.0 Glossary
[^overview]: OASIS, SAML 2.0 Technical Overview
[^bindings]: OASIS, SAML 2.0 Bindings
[^profiles]: OASIS, SAML 2.0 Profiles
[^owasp-saml]: OWASP, SAML Security Cheat Sheet
[^spring-req]: Spring Security Reference
[^spring-resp]: Spring Security Reference
[^mdn-samesite]: MDN, Set-Cookie
[^adfs-cert]: Microsoft Learn
[^oidc-how]: OpenID Foundation
[^oidc-core]: OpenID Connect Core 1.0
[^ruby-saml]: GitHub Advisory, 2025-03-12
[^samlify]: GitHub Advisory, 2025-05-19
[^spring7]: Spring Security 7.0, 2025-11-17
[^adfs-entra]: Microsoft Learn, 2025-04-08
[^nist-63c]: NIST SP 800-63C-4, 2025-07-31
[^metadata]: OASIS, SAML 2.0 Metadata
[^core]: OASIS, SAML 2.0 Core
[^spring-over]: Spring Security Reference
[^spring-meta]: Spring Security Reference
[^spring-logout]: Spring Security Reference
[^spring-src]: Spring Security, OpenSaml5AuthenticationProvider 소스
[^entra-cert]: Microsoft Learn
[^oauth-bcp]: RFC 9700
