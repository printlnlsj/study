---
type: Concept
title: SSO와 SAML
description: 한 번 로그인해 여러 서비스를 쓰는 SSO가 SAML로 동작하는 순서와, 증명서 검증과 쿠키에서 자주 막히는 지점.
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
---

# 한 줄 정의

SSO는 로그인을 인증 서버(IdP) 한곳에 맡기는 방식이고, SAML은 IdP가 서명한 증명서를 브라우저가 서비스(SP)로 나르게 하는 XML 기반 표준이다.

# 핵심 용어

- **IdP(Identity Provider)**: 로그인을 맡고 증명서를 발급하는 서버.
- **SP(Service Provider)**: 증명서를 믿고 서비스를 여는 쪽. 우리 앱이다.
- **어설션(Assertion)**: 누구인지, 언제 인증했는지를 담은 서명된 증명서.
- **AuthnRequest**: SP가 IdP에 보내는 인증 요청. 고유한 ID가 있다.
- **ACS URL**: SP가 증명서를 받는 주소.
- **RelayState**: SP가 보내면 IdP가 그대로 돌려주는 값.
- **InResponseTo**: 이 답이 어느 요청에 대한 것인지 적은 ID.
- **OIDC(OpenID Connect)**: 같은 일을 JSON과 JWT로 하는 더 새로운 표준.

# 외워둘 숫자

- RelayState 최대 길이: 80바이트[^bindings]
- Spring Security 기본 ACS 주소: `/login/saml2/sso/{registrationId}`[^spring-resp]
- AD FS 서명 인증서: 보통 1년, 자동 교체가 기본[^adfs-cert]

# 면접 질문

## SAML 로그인 과정을 설명해 주세요

1. 로그인하지 않은 사용자가 SP에 온다.
2. SP가 AuthnRequest를 만들어 브라우저를 IdP로 보낸다.
3. 사용자가 IdP에서 로그인한다. 이미 로그인했으면 건너뛴다.
4. IdP가 서명한 어설션을 브라우저에 주고, 브라우저가 SP의 ACS 주소로 POST한다.
5. SP가 검증하고 자기 세션이나 토큰을 발급한다.

이 흐름에서 IdP와 SP는 직접 통신하지 않는다. 브라우저가 메시지를 나르기 때문에 서명 검증이 핵심이다.[^overview]

## SP는 받은 어설션에서 무엇을 확인해야 하나요?

서명, 발급자, 받는 사람(Audience와 Recipient), 유효 시간(NotOnOrAfter), 내가 보낸 요청의 답인지(InResponseTo)를 본다.[^profiles] 이미 쓴 어설션의 ID를 기억해 재전송도 막는다.

한 가지를 더 말하면 좋다. **서명으로 확인한 부분과 실제로 읽어 쓰는 부분이 같아야 한다.**[^owasp-saml] 이 둘이 어긋나는 틈을 노린 공격이 서명 래핑(Signature Wrapping)이다. 그래서 직접 만들지 않고 라이브러리를 쓴다.

## SAML을 붙였더니 로그인 후 "요청을 찾을 수 없다"는 오류가 납니다. 왜일까요?

SameSite 쿠키를 의심한다. 돌아오는 요청은 IdP 사이트에서 출발한 POST다. SameSite가 Strict나 Lax인 쿠키는 이런 요청에 실리지 않는다.[^mdn-samesite] 세션 쿠키가 없으니 세션에 넣어 둔 AuthnRequest를 찾지 못한다.

Spring Security 문서는 Strict 때문에 요청을 잃으면 세션 대신 캐시에 보관하는 방법을 안내한다.[^spring-req] 이때 로그인을 시작한 브라우저와 끝낸 브라우저가 같은지 확인하는 방어가 약해진다는 단점을 함께 말한다.

## SAML과 OIDC 중 무엇을 고르나요?

새로 만들면 보통 OIDC를 고른다. JSON과 JWT를 써서 단순하고 모바일 앱도 지원한다.[^oidc-how]

고객사나 회사의 인증 서버가 SAML만 지원하거나 이미 SAML로 여러 서비스를 운영 중이면 SAML을 쓴다. 기술의 우열보다 상대편이 무엇을 지원하는지가 결정한다.

## SSO를 도입하면 생기는 위험은 무엇인가요?

- IdP가 멈추면 모든 서비스에 로그인할 수 없다.
- IdP 계정 하나가 뚫리면 여러 서비스가 한꺼번에 뚫린다. 그래서 IdP에는 2단계 인증이 필수다.
- 서명 인증서가 바뀔 때 SP가 새 인증서를 받지 못하면 로그인이 전부 실패한다.

대비로 관리자용 비상 로그인을 따로 두고, 인증서 만료일을 감시한다.

# 최신 동향

- **SAML 라이브러리의 서명 우회**: 2025년 3월 ruby-saml에서 두 XML 해석기가 같은 문서를 다르게 읽는 틈을 이용한 우회(CVE-2025-25291)가 나와 1.18.0에서 고쳐졌다.[^ruby-saml] 5월에는 Node.js용 samlify에서도 서명 래핑(CVE-2025-47949)이 나왔다.[^samlify]
- **Spring Security 7 (2025년 11월)**: OpenSAML 4 지원이 빠지고 OpenSAML 5가 필요하다.[^spring7]
- **NIST 지침 개정 (2025년 7월)**: SP 800-63C-4는 보증 수준 FAL2에서 로그인을 서비스 쪽(RP)이 시작해야 한다고 정했다.[^nist-63c] IdP 포털에서 바로 들어가는 방식은 이 수준을 만족하지 못한다.
- **AD FS에서 Entra ID로**: Microsoft는 AD FS를 새 버전으로 올리는 대신 Entra ID로 옮기기를 강하게 권한다.[^adfs-entra]

# 이어지는 레슨

## 먼저

- [요청 한 번의 여정](request-journey.md): 인증 필터가 요청의 어디에 있는지

## 다음

- [JWT 인증과 토큰 갱신](jwt-auth.md): SSO 뒤에 우리 서비스가 발급하는 토큰
- [CSRF·XSS 방어와 SameSite 쿠키](web-security.md): 쿠키가 언제 실리는지
- [RBAC](rbac.md): 로그인한 사람에게 권한을 주는 방법
- [중복 저장 막기](duplicate-save.md): 회원을 잇는 값에 유니크 인덱스가 필요한 이유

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
