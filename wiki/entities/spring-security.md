---
type: Entity
title: Spring Security
description: SecurityFilterChain이 요청을 거르는 순서, 401과 403, session과 JWT, CSRF를 꺼도 되는 조건, @PreAuthorize가 안 걸리는 경우까지 정리한 Spring Security 전체.
tags: [security, spring, java, backend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: spring-security.lesson.json
sources:
  - id: arch
    resource: https://docs.spring.io/spring-security/reference/servlet/architecture.html
    title: "Spring Security: Architecture"
  - id: persist
    resource: https://docs.spring.io/spring-security/reference/servlet/authentication/persistence.html
    title: "Spring Security: Persisting Authentication"
  - id: session
    resource: https://docs.spring.io/spring-security/reference/servlet/authentication/session-management.html
    title: "Spring Security: Session Management"
  - id: password
    resource: https://docs.spring.io/spring-security/reference/features/authentication/password-storage.html
    title: "Spring Security: Password Storage"
  - id: authz
    resource: https://docs.spring.io/spring-security/reference/servlet/authorization/authorize-http-requests.html
    title: "Spring Security: Authorize HttpServletRequests"
  - id: method
    resource: https://docs.spring.io/spring-security/reference/servlet/authorization/method-security.html
    title: "Spring Security: Method Security"
  - id: csrf
    resource: https://docs.spring.io/spring-security/reference/servlet/exploits/csrf.html
    title: "Spring Security: CSRF (Servlet)"
  - id: csrf-feature
    resource: https://docs.spring.io/spring-security/reference/features/exploits/csrf.html
    title: "Spring Security: CSRF 개념과 사용 기준"
  - id: cors
    resource: https://docs.spring.io/spring-security/reference/servlet/integrations/cors.html
    title: "Spring Security: CORS"
  - id: headers
    resource: https://docs.spring.io/spring-security/reference/features/exploits/headers.html
    title: "Spring Security: Security HTTP Response Headers"
  - id: oauth2login
    resource: https://docs.spring.io/spring-security/reference/servlet/oauth2/login/core.html
    title: "Spring Security: OAuth2 Log In"
  - id: jwt
    resource: https://docs.spring.io/spring-security/reference/servlet/oauth2/resource-server/jwt.html
    title: "Spring Security: Resource Server JWT"
  - id: mfa
    resource: https://docs.spring.io/spring-security/reference/servlet/authentication/mfa.html
    title: "Spring Security: Multi-Factor Authentication"
  - id: concurrency
    resource: https://docs.spring.io/spring-security/reference/servlet/integrations/concurrency.html
    title: "Spring Security: Concurrency Support"
  - id: sec60
    resource: https://github.com/spring-projects/spring-security/blob/6.0.x/docs/modules/ROOT/pages/whats-new.adoc
    title: "Spring Security 6.0: What's New"
  - id: sec65
    resource: https://docs.spring.io/spring-security/reference/6.5/migration-7/index.html
    title: "Spring Security 6.5: Preparing for 7.0"
  - id: sec70
    resource: https://docs.spring.io/spring-security/reference/7.0/whats-new.html
    title: "Spring Security 7.0: What's New"
  - id: sec71
    resource: https://docs.spring.io/spring-security/reference/7.1/whats-new.html
    title: "Spring Security 7.1: What's New"
  - id: support
    resource: https://spring.io/projects/spring-security
    title: "Spring Security: 지원 기간과 버전"
  - id: boot
    resource: https://docs.spring.io/spring-boot/reference/web/spring-security.html
    title: "Spring Boot: Spring Security"
  - id: bootmig
    resource: https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide
    title: "Spring Boot 4.0 Migration Guide"
  - id: props
    resource: https://docs.spring.io/spring-boot/appendix/application-properties/index.html
    title: "Spring Boot: Common Application Properties"
---

# 한 줄 정의

모든 요청 앞에 Filter를 세워 누구인지 확인하고(인증) 해도 되는지 정하며(인가), CSRF와 session 공격까지 기본으로 막아 주는 Spring의 보안 프레임워크다.

# 핵심 용어

- **SecurityFilterChain**: 보안 Filter를 순서대로 엮은 목록. 요청은 처음 맞는 chain 하나로만 간다.
- **인증(Authentication)**: 누구인지 확인하는 것. 실패하면 401.
- **인가(Authorization)**: 그 사람이 해도 되는지 정하는 것. 실패하면 403.
- **SecurityContext**: 지금 사용자의 `Authentication`을 담는 객체. ThreadLocal에 있다.
- **GrantedAuthority**: 권한 하나를 나타내는 문자열. `ROLE_ADMIN`, `SCOPE_orders` 등.
- **PasswordEncoder**: 비밀번호를 되돌릴 수 없는 hash로 바꾸고 비교하는 도구.
- **CSRF(Cross-Site Request Forgery)**: 브라우저가 cookie를 저절로 붙이는 점을 노려 원하지 않는 요청을 보내게 하는 공격.
- **Session Fixation**: 공격자가 아는 session ID로 피해자를 로그인시켜 그 session을 함께 쓰는 공격.
- **Resource Server**: access token을 확인하고 API를 내주는 서버.
- **Method Security**: `@PreAuthorize`처럼 method에 권한을 적는 기능.

# 외워둘 숫자

- 로그인 안 함 401, 권한 없음 403, CSRF token 없음 403
- BCrypt 기본 strength: 10. 한 번 확인에 약 1초가 걸리도록 조정하라고 권한다[^password]
- `hasRole("ADMIN")`은 `ROLE_ADMIN`을 찾는다. JWT의 scope에는 `SCOPE_`가 붙는다[^jwt]
- JWT 만료 확인의 허용 오차(clock skew): 60초[^jwt]
- session 기본 timeout: 30분[^props]
- HSTS header: `max-age=31536000`(1년), HTTPS 응답에만 붙는다[^headers]
- OSS 지원 종료: 6.5는 2026-06-30에 끝났다. 7.0은 2026-12-31, 7.1은 2027-07-31, 7.2는 2027-12-31[^support]

# 전체 정리

## 시작하기: 넣는 순간 모두 잠긴다

`spring-boot-starter-security`를 넣고 켜면 모든 주소가 로그인을 요구한다. 계정은 `user` 하나고, 비밀번호는 시작 로그에 WARN으로 찍힌다.[^boot]

```text
Using generated security password: 78fa095d-3f4c-48b1-ad50-e24c31d5cf35
```

이 기본값은 `SecurityFilterChain` Bean을 직접 만들면 물러난다. 7.x에서 가장 작은 설정은 이렇다.

```java
@Configuration
@EnableMethodSecurity
class SecurityConfig {
  @Bean
  SecurityFilterChain webChain(HttpSecurity http) {
    return http
        .authorizeHttpRequests(a -> a
            .dispatcherTypeMatchers(DispatcherType.ERROR).permitAll()
            .requestMatchers(HttpMethod.GET, "/posts/**").permitAll()
            .requestMatchers("/admin/**").hasRole("ADMIN")
            .anyRequest().authenticated())
        .formLogin(Customizer.withDefaults())
        .build();
  }
}
```

- 정적 파일도 규칙에 걸린다. CSS가 로그인 화면으로 넘어가면 `PathRequest.toStaticResources().atCommonLocations()`를 `permitAll()`한다.
- Actuator endpoint도 함께 잠긴다. `EndpointRequest`로 따로 규칙을 준다.
- 인터넷 예제는 버전을 먼저 본다. `extends WebSecurityConfigurerAdapter`가 있으면 5.x 이전 글이다.

## SecurityFilterChain의 구성과 순서

`formLogin`만 켠 chain이 시작할 때 찍은 목록에서 중요한 것만 추렸다. 순서는 Spring Security가 정한다.

| 순서 | Filter | 하는 일 |
|---|---|---|
| 1 | `SecurityContextHolderFilter` | session에서 SecurityContext를 읽어 온다 |
| 2 | `HeaderWriterFilter` | 보안 header를 붙인다 |
| 3 | `CorsFilter` | preflight에 답한다 |
| 4 | `CsrfFilter` | CSRF token을 확인한다 |
| 5 | `LogoutFilter` | `/logout` 처리 |
| 6 | `UsernamePasswordAuthenticationFilter` | `/login`의 아이디와 비밀번호 확인 |
| 7 | `AnonymousAuthenticationFilter` | 로그인하지 않았으면 익명 사용자로 채운다 |
| 8 | `ExceptionTranslationFilter` | 뒤에서 난 exception을 401, 403으로 바꾼다 |
| 9 | `AuthorizationFilter` | 주소 규칙을 확인한다 |

JWT를 쓰는 chain에는 6번 자리에 `BearerTokenAuthenticationFilter`가 들어간다.

직접 만든 Filter는 `addFilterBefore(내Filter, UsernamePasswordAuthenticationFilter.class)`로 넣는다. 이때 그 Filter에 `@Component`를 붙이면 Spring Boot가 Tomcat에도 등록해서 **두 번 돈다.** `new`로 만들어 넣거나 `FilterRegistrationBean`의 `setEnabled(false)`로 막는다.[^arch]

화면과 API를 나눌 때는 chain을 둘 만든다.

```java
@Bean @Order(1)
SecurityFilterChain apiChain(HttpSecurity http) {
  return http.securityMatcher("/api/**")
      .authorizeHttpRequests(a -> a.anyRequest().authenticated())
      .oauth2ResourceServer(o -> o.jwt(Customizer.withDefaults()))
      .csrf(c -> c.disable())
      .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
      .build();
}
```

`securityMatcher`는 "이 chain이 맡을 주소", `requestMatchers`는 "그 안의 규칙"이다. 이름이 비슷해 자주 바꿔 쓴다.

## 아이디·비밀번호 인증과 PasswordEncoder

로그인 요청은 `AuthenticationManager` → `AuthenticationProvider` → `UserDetailsService` 순서로 내려간다. 보통 직접 만드는 것은 마지막 하나다. DB에서 사용자를 찾아 `UserDetails`로 돌려준다.

```java
@Bean
UserDetailsService users(MemberRepository members) {
  return email -> members.findByEmail(email)
      .map(m -> User.withUsername(m.email()).password(m.passwordHash()).roles(m.role()).build())
      .orElseThrow(() -> new UsernameNotFoundException(email));
}

@Bean
PasswordEncoder passwordEncoder() {
  return PasswordEncoderFactories.createDelegatingPasswordEncoder();
}
```

비밀번호는 암호화가 아니라 **hash**로 저장한다. 되돌릴 수 없고, 일부러 느린 것(BCrypt, Argon2)을 쓴다. SHA-256은 너무 빨라서 훔친 DB를 두고 대입하기 쉽다.

`DelegatingPasswordEncoder`는 앞에 방식을 적어 둔다.[^password]

```text
{bcrypt}$2a$10$WFFI91DYbZWZuG/XO7dJRuz2fnuYhUfkNGgM1wKQapfBGlmW4uSPS
```

- 덕분에 옛 방식과 새 방식이 한 table에 섞여 있어도 된다. 로그인에 성공했을 때 `upgradeEncoding()`이 `true`면 새 방식으로 다시 저장한다.
- `There is no PasswordEncoder mapped for the id "null"`은 앞의 `{bcrypt}`가 없다는 뜻이다.
- 로그인 실패 메시지로 "없는 아이디"와 "틀린 비밀번호"를 구별해 주지 않는다. 가입한 이메일을 알아내는 길이 된다.
- 유출된 비밀번호인지 확인하는 `CompromisedPasswordChecker`도 있다.[^password]

## Session 관리

| 문제 | 기본 동작 | 바꾸는 법 |
|---|---|---|
| Session Fixation | 로그인하면 session ID를 새로 바꾼다 | `sessionFixation(...)`, 끄지 않는다 |
| 동시 로그인 | 제한 없음 | `maximumSessions(1)` |
| timeout | 30분 | `server.servlet.session.timeout` |
| 만들지 않기 | 필요하면 만든다 | `SessionCreationPolicy.STATELESS` |

예시 앱에서 로그인 앞뒤의 cookie를 비교하면 ID가 바뀌고, 옛 ID로는 다시 로그인 화면으로 간다.

```text
before 18B5BF6C
after  5B06A88C
old session: 302
```

동시 로그인을 막으려면 `HttpSessionEventPublisher` Bean도 함께 등록한다. 기본은 나중에 로그인한 쪽이 이기고, `maxSessionsPreventsLogin(true)`면 새 로그인을 거절한다.[^session]

**서버가 여러 대면** 두 가지가 깨진다. session이 서버 메모리에 있어 다른 서버로 가면 로그아웃되고, 동시 로그인 수를 세는 `SessionRegistry`도 서버마다 따로다. [Spring Session](https://docs.spring.io/spring-session/reference/)으로 session을 [Redis](redis.md)나 DB에 둔다.

직접 만든 로그인 API라면 `SecurityContextRepository.saveContext()`를 불러야 다음 요청에서도 로그인 상태다. 5.x에서는 저절로 되던 일이라 6.0으로 올릴 때 "로그인은 되는데 다음 요청이 401"로 나타난다.[^sec60]

cookie에는 `Secure`, `HttpOnly`, `SameSite`를 준다.

```yaml
server:
  servlet:
    session:
      timeout: 30m
      cookie: { secure: true, http-only: true, same-site: lax }
```

## Authorization 규칙과 Method Security

| 쓰는 말 | 뜻 |
|---|---|
| `permitAll()` | 누구나. 보안 Filter는 그대로 지나간다 |
| `authenticated()` | 로그인한 사람 |
| `hasRole("ADMIN")` | `ROLE_ADMIN`이 있는 사람 |
| `hasAuthority("SCOPE_orders")` | 그 문자열 그대로 있는 사람 |
| `denyAll()` | 아무도 |

`hasRole("ROLE_ADMIN")`이라고 쓰지 않는다. 앞에 `ROLE_`이 한 번 더 붙는다.

Method Security는 `@EnableMethodSecurity`로 켠다. method를 부르기 전에 보는 `@PreAuthorize`와, 돌려줄 값을 보고 정하는 `@PostAuthorize`가 있다.

```java
@PreAuthorize("hasRole('ADMIN') or #ownerId == authentication.name")
public List<Order> ordersOf(String ownerId) { ... }

@PostAuthorize("returnObject.owner == authentication.name")
public Order order(long id) { ... }
```

`mina`로 자기 주문을 부르면 200, 남의 주문을 부르면 403이 나온다. `@PostAuthorize`는 method가 **이미 실행된 뒤**다. 값을 바꾸는 method에 붙이면 거절해도 변경은 일어난다. 이런 method에는 `@PreAuthorize`를 쓴다.[^method]

- 역할이 늘면 `ADMIN`이 `USER`를 포함하도록 `RoleHierarchy` Bean을 둔다.
- 역할과 permission을 설계하는 방법은 [RBAC](../concepts/rbac.md)에 있다.

## CSRF protection 설정

무엇을 막고 언제 끄는지는 단계에서 다뤘다. 여기서는 켠 채로 쓰는 법을 정리한다.

기본은 token을 session에 두고, 화면이 `_csrf` 파라미터나 `X-CSRF-TOKEN` header로 돌려보내는 방식이다. Thymeleaf의 `th:action`은 숨은 input을 알아서 넣는다.

| 화면 | 설정 | 화면이 할 일 |
|---|---|---|
| [Thymeleaf](thymeleaf.md) form | 기본값 | `<form th:action="...">` |
| Thymeleaf + AJAX | 기본값 | `<meta>`에 token을 심고 header로 보낸다 |
| SPA + session cookie | `csrf.spa()` | `XSRF-TOKEN` cookie를 읽어 `X-XSRF-TOKEN` header로 보낸다 |
| Bearer token API | `csrf.disable()` (그 chain만) | 없음 |

```java
http.csrf(csrf -> csrf.spa());
```

- 결제 webhook처럼 밖의 서버가 부르는 주소 하나만 빼려면 `ignoringRequestMatchers("/webhooks/**")`를 쓴다. 대신 서명을 확인한다.
- 로그인한 채 오래 둔 화면에서 저장이 403이면 session과 함께 token이 사라진 것이다.
- `GET /logout`이 안 되는 것도 CSRF 때문이다. logout은 `POST`로 한다. 켜 둔 상태에서 `GET /logout`은 확인 화면을 보여 준다.[^csrf]

## CORS와 보안 header

**CORS(Cross-Origin Resource Sharing)**는 다른 origin의 JavaScript가 응답을 읽도록 허락하는 규칙이다. 브라우저만 지킨다. 서버를 지키는 방어가 아니므로 CSRF protection이나 인증을 대신하지 못한다.

```java
@Bean
UrlBasedCorsConfigurationSource corsConfigurationSource() {
  var cors = new CorsConfiguration();
  cors.setAllowedOrigins(List.of("https://shop.example.com"));
  cors.setAllowedMethods(List.of("GET", "POST"));
  cors.setAllowCredentials(true);
  var source = new UrlBasedCorsConfigurationSource();
  source.registerCorsConfiguration("/**", cors);
  return source;
}
```

preflight(`OPTIONS`)에는 cookie가 없다. 그래서 인증보다 먼저 처리해야 하고, 위 Bean이 있으면 `CorsFilter`가 앞에 들어간다. Controller의 `@CrossOrigin`이나 `WebMvcConfigurer`의 CORS 설정을 쓴다면 `http.cors(Customizer.withDefaults())`를 꼭 켠다. 그래야 Spring Security가 그 설정을 가져다 쓴다.[^cors]

아무 설정을 하지 않아도 이런 header가 붙는다.

```text
X-Content-Type-Options: nosniff
Cache-Control: no-cache, no-store, max-age=0, must-revalidate
X-Frame-Options: DENY
X-XSS-Protection: 0
```

**Content-Security-Policy**는 기본에 없다. 허용할 script가 앱마다 다르기 때문이다. XSS 피해를 크게 줄이므로 직접 정한다.[^headers]

## OAuth2 / OIDC 로그인

Google 같은 곳에 로그인을 맡기는 방식이다. **OAuth2**는 "이 앱이 내 자료에 접근해도 된다"는 허락이고, **OIDC(OpenID Connect)**는 그 위에 "이 사람이 누구인지"를 담은 ID Token을 더한 표준이다. 로그인에는 OIDC를 쓴다.

```yaml
spring:
  security:
    oauth2:
      client:
        registration:
          google:
            client-id: ${GOOGLE_CLIENT_ID}
            client-secret: ${GOOGLE_CLIENT_SECRET}
```

```java
http.oauth2Login(Customizer.withDefaults());
```

dependency는 `spring-boot-starter-security-oauth2-client`다. 흐름은 이렇다.

1. 사용자를 Google 로그인 화면으로 보낸다.
2. Google이 `/login/oauth2/code/google`로 일회용 code를 돌려준다.[^oauth2login]
3. 서버가 code를 token으로 바꾸고 ID Token을 확인한다.
4. 여기서부터는 보통 session 로그인과 같다.

- `redirect_uri_mismatch`는 등록한 주소와 실제 주소가 다른 것이다. proxy 뒤에서 `http`로 잡히는 일이 많다. `server.request.header.forwarded.strategy`를 맞춘다(4.2부터의 이름).
- 처음 온 사용자를 우리 회원과 잇는 일은 `OidcUserService`에서 한다. 이메일이 아니라 바뀌지 않는 `sub`로 잇는다.

## Resource Server와 JWT

API가 token만 받을 때의 설정이다. Spring Security가 공개 키를 받아 서명, `exp`, `nbf`, `iss`를 확인한다. **직접 JWT Filter를 짜지 않는다.**[^jwt]

```yaml
spring:
  security:
    oauth2:
      resourceserver:
        jwt:
          issuer-uri: https://idp.example.com/issuer
          audiences: https://api.shop.example.com
```

| 확인하는 것 | 안 하면 |
|---|---|
| 서명 | 아무나 token을 만든다 |
| `exp` | 훔친 token이 영원히 통한다 |
| `iss` | 다른 서버가 발급한 token이 통한다 |
| `aud` | 다른 서비스용 token이 우리 API에서 통한다. **직접 적어야 확인한다** |

`scope: "orders"`는 `SCOPE_orders` 권한이 된다. token의 다른 claim을 역할로 쓰려면 `JwtAuthenticationConverter`를 Bean으로 둔다.

- JWT의 내용은 암호화가 아니다. 누구나 읽을 수 있으니 개인정보를 넣지 않는다.
- 바로 끊어야 하는 서비스면 매번 발급 서버에 묻는 **opaque token**이나 session을 쓴다.
- token을 직접 발급해야 한다면 Spring Authorization Server가 있다. 7.0부터 Spring Security 안으로 들어왔다.[^sec70]

## SAML2, MFA, Passkey

| 방식 | 언제 | 켜는 곳 |
|---|---|---|
| **SAML2** | 회사 계정으로 로그인(SSO)하는 B2B 서비스 | `saml2Login()` |
| **LDAP** | 사내 디렉터리로 직접 확인 | `spring-security-ldap` |
| **One-Time Token** | 메일로 보낸 link로 로그인 | `oneTimeTokenLogin()` |
| **Passkey(WebAuthn)** | 비밀번호 없는 로그인 | `webAuthn()` |
| **MFA(Multi-Factor Authentication)** | 두 가지 이상을 요구 | `@EnableMultiFactorAuthentication` |

SAML2의 흐름과 인증서 교체는 [SAML SSO](../concepts/saml-sso.md)에서 다룬다.

7.0의 MFA는 **어떤 방법으로 확인했는지도 권한으로 남긴다.** 비밀번호로 로그인하면 `FACTOR_PASSWORD`가 붙는다. 예시 앱의 `/me`도 이렇게 나온다.

```text
mina [FACTOR_PASSWORD, ROLE_USER]
```

모든 규칙에 두 번째 factor를 요구하려면 이렇게 적는다. 하나만 확인한 사용자는 모자란 쪽의 로그인 화면으로 간다.[^mfa]

```java
@EnableMultiFactorAuthentication(authorities = {
    FactorGrantedAuthority.PASSWORD_AUTHORITY,
    FactorGrantedAuthority.OTT_AUTHORITY })
```

권한 목록을 통째로 비교하던 코드는 `FACTOR_`가 섞여 깨질 수 있으니 올릴 때 확인한다.

## 테스트

허용되는 경우보다 **거절되는 경우**를 먼저 쓴다. 규칙이 빠졌을 때 드러나는 것은 거절 테스트뿐이다.

```java
@WebMvcTest
@Import({SecurityConfig.class, PostService.class})
class PostSecurityTest {
  @Autowired MockMvcTester mvc;

  @Test @WithAnonymousUser
  void 로그인하지_않으면_로그인_화면으로() {
    assertThat(mvc.get().uri("/me")).hasStatus(302).hasHeader("Location", "/login");
  }
  @Test @WithMockUser(roles = "USER")
  void 일반_사용자는_관리자_API에서_403() {
    assertThat(mvc.get().uri("/admin/stats")).hasStatus(403);
  }
  @Test @WithMockUser(roles = "ADMIN")
  void 관리자는_삭제할_수_있다() {
    assertThat(mvc.delete().uri("/posts/1").with(csrf())).hasStatus(200);
  }
}
```

| 도구 | 하는 일 |
|---|---|
| `@WithMockUser` | 로그인한 것처럼 SecurityContext를 채운다. `UserDetailsService`는 부르지 않는다 |
| `@WithUserDetails` | 실제 `UserDetailsService`로 읽은 사용자를 쓴다 |
| `csrf()` | 맞는 CSRF token을 붙인다 |
| `jwt()` | 서명 없이 JWT 인증을 흉내 낸다 |

- 4.x에서는 `spring-boot-starter-security-test`가 필요하다. `spring-security-test`만 있으면 `@WithMockUser`가 제대로 안 될 수 있다.[^bootmig]
- `@WebMvcTest`에 설정 클래스를 `@Import`하지 않으면 우리 규칙이 아니라 기본 규칙을 테스트하게 된다.

## 흔한 취약 설정과 디버깅

| 설정 | 왜 위험한가 | 고치기 |
|---|---|---|
| `anyRequest().permitAll()` | 새 API가 저절로 열린다 | `authenticated()`나 `denyAll()` |
| cookie 로그인 + `csrf.disable()` | CSRF에 그대로 뚫린다 | 켜 두고 token을 보낸다 |
| `web.ignoring()` | 보안 header도, SecurityContext도 없다 | `permitAll()` |
| `allowedOriginPatterns("*")` + credentials | 어느 사이트든 로그인한 응답을 읽는다 | origin을 적는다 |
| `{noop}` 비밀번호 | 평문이다 | `{bcrypt}` |
| Actuator 전체 공개 | `heapdump`에 token이 들어 있다 | `health`만 연다 |
| 번호만으로 조회 | IDOR. 남의 데이터가 보인다 | query에 주인 조건 |

이유를 모르는 401, 403은 로그로 좁힌다.

```yaml
logging:
  level:
    org.springframework.security: TRACE
```

1. `Securing POST /orders`가 찍히나? 없으면 다른 chain이나 proxy에서 막혔다.
2. `Invalid CSRF token found`가 있나? CSRF다.
3. 익명 사용자로 나오나? cookie나 token이 오지 않았다. `SameSite`, 도메인, header 이름을 본다.
4. `AccessDeniedException`이면 권한 문자열을 비교한다. `ROLE_`이나 `SCOPE_`가 빠졌는지 본다.

virtual thread나 `@Async`에서 사용자가 `null`이면 `DelegatingSecurityContextExecutor`로 SecurityContext를 넘긴다.[^concurrency]

## 버전과 업그레이드

| 넘어갈 때 | 꼭 바뀌는 것 |
|---|---|
| 5.x → 6.x (Boot 3) | `WebSecurityConfigurerAdapter` 제거 → `SecurityFilterChain` Bean, `antMatchers` → `requestMatchers`, SecurityContext를 직접 저장, 모든 dispatch를 검사, `javax` → `jakarta`[^sec60] |
| 6.x → 7.x (Boot 4) | `and()` 제거 → lambda만, `authorizeRequests` 제거 → `authorizeHttpRequests`, `AntPathRequestMatcher` 제거 → `PathPatternRequestMatcher`, OAuth2 password grant 제거, OpenSAML 5[^sec70] |

```java
// 6.x까지                                   // 7.x
http.csrf().disable()                        http.csrf(c -> c.disable())
    .authorizeRequests()                         .authorizeHttpRequests(a -> a
    .antMatchers("/admin/**").hasRole("ADMIN")       .requestMatchers("/admin/**").hasRole("ADMIN")
    .anyRequest().authenticated()                    .anyRequest().authenticated())
    .and().formLogin();                          .formLogin(Customizer.withDefaults());
```

- 7로 가기 전에 **6.5로 먼저 올린다.** 7의 동작을 하나씩 미리 켜 보는 준비 문서가 있다.[^sec65]
- 옛 `AccessDecisionManager`, `AccessDecisionVoter`를 쓰면 `spring-security-access`를 따로 넣는다. 장기로는 `AuthorizationManager`로 옮긴다.
- 업그레이드의 안전망은 거절 테스트다. 컴파일이 되는데 규칙만 헐거워지는 것이 가장 위험하다.

## 더 깊이

- **Authorization Server**: token을 직접 발급하는 서버를 만든다. [공식 문서](https://docs.spring.io/spring-security/reference/servlet/oauth2/authorization-server/index.html)
- **WebFlux 보안**: `SecurityWebFilterChain`과 Reactor Context를 쓴다. [공식 문서](https://docs.spring.io/spring-security/reference/reactive/index.html)
- **HttpFirewall**: `//`나 `;`가 섞인 이상한 URL을 먼저 거절한다. [공식 문서](https://docs.spring.io/spring-security/reference/servlet/exploits/firewall.html)
- **ACL**: 문서 하나하나에 권한을 매기는 모듈. [공식 문서](https://docs.spring.io/spring-security/reference/servlet/authorization/acls.html)
- **WebSocket 보안**: 메시지마다 권한을 확인한다. [공식 문서](https://docs.spring.io/spring-security/reference/servlet/integrations/websocket.html)
- **Passkey**: 등록과 로그인 절차. [공식 문서](https://docs.spring.io/spring-security/reference/servlet/authentication/passkeys.html)

# 면접 질문

## Spring Security에서 요청이 처리되는 과정을 설명해 주세요.

Tomcat에 등록된 `FilterChainProxy`가 요청을 받아 처음 맞는 SecurityFilterChain으로 보낸다. session에서 SecurityContext를 읽고, CSRF token을 확인하고, 로그인 요청이면 인증을 한다. 마지막 `AuthorizationFilter`가 주소 규칙을 보고 통과시키면 DispatcherServlet과 Controller로 간다.[^arch]

거절은 exception으로 던지고 `ExceptionTranslationFilter`가 받아 401이나 403, 또는 로그인 화면으로 바꾼다. 이 모든 일이 Controller 전이라 `@RestControllerAdvice`로는 잡지 못한다.

## 401과 403의 차이는 무엇인가요?

401은 누구인지 모른다는 뜻이고 403은 알지만 허락하지 않는다는 뜻이다. 401이면 다시 로그인하게 하고, 403이면 로그인해도 소용없으니 권한이 없다고 알린다.

실무에서는 예외를 안다고 덧붙인다. CSRF token이 없어도 403이고, 로그인 방식을 하나도 켜지 않은 chain은 로그인하지 않은 요청에 403을 준다. 그래서 403을 보면 권한보다 CSRF와 chain 설정을 먼저 본다.

## REST API니까 CSRF를 꺼도 되나요?

REST인지가 아니라 브라우저가 인증 정보를 저절로 붙이는지가 기준이다. cookie면 켜야 한다. JWT를 cookie에 담아도 마찬가지다. 공식 문서도 stateless라고 안전한 것은 아니라고 적는다.[^csrf-feature]

`Authorization` header에 직접 넣는 방식이나 서버끼리만 부르는 API라면 꺼도 된다. 그때도 전체가 아니라 그 chain에서만 끈다.

## session과 JWT 중 무엇을 고르나요?

바로 끊을 수 있어야 하는지, 받는 서버가 몇이나 되는지를 본다. session은 서버에서 지우면 끝나고 다루기 쉽다. 대신 서버가 여러 대면 Redis 같은 공유 저장소가 필요하다.

JWT는 저장소 없이 여러 서비스가 각자 확인할 수 있다. 대신 만료 전에는 취소가 어렵다. 그래서 짧은 access token과 취소할 수 있는 refresh token을 함께 쓴다. 브라우저용 서비스 하나라면 session으로 시작한다고 답한다.

## @PreAuthorize를 붙였는데 막히지 않습니다. 무엇을 보나요?

첫째, `@EnableMethodSecurity`가 있는지 본다. 없으면 조용히 무시된다. 둘째, self-invocation인지 본다. 같은 클래스 안에서 부르면 proxy를 지나지 않는다.[^method] 셋째, `private`이나 `final`이 아닌지, 그 객체가 Spring Bean인지 본다.

고친 뒤에는 권한 없는 사용자로 부르는 테스트를 남긴다. 이 문제는 기능 테스트로는 드러나지 않는다.

# 최신 동향

- **7.0의 정리**: 2025년 11월에 나왔다. `and()`와 `authorizeRequests`가 사라져 lambda DSL만 남았다. Spring Authorization Server와 Kerberos가 본체로 들어왔다.[^sec70]
- **MFA가 기본 기능으로**: 7.0부터 `@EnableMultiFactorAuthentication`으로 두 번째 factor를 요구한다. 7.1은 Passkey를 등록한 사용자에게만 요구하는 조건을 더했다.[^mfa][^sec71]
- **SPA용 CSRF 설정**: 7.0의 `csrf.spa()` 한 줄이 예전의 긴 직접 설정을 대신한다.[^csrf]
- **최신 버전**: 2026년 12월 기준 7.2.1이고 Spring Boot 4.2가 쓴다. 6.x의 OSS 지원은 2026년 6월에 모두 끝났다.[^support]

# 이어지는 레슨

## 먼저

- [Spring Boot](spring-boot.md): Filter의 자리, proxy와 self-invocation
- [RBAC](../concepts/rbac.md): 역할과 permission을 나누는 방법

## 다음

- [SAML SSO](../concepts/saml-sso.md): 회사 계정으로 로그인하는 흐름
- [Redis](redis.md): 여러 서버가 session을 함께 보는 곳
- [의존성 보안](../concepts/dependency-security.md): 라이브러리 취약점에 대응하기
- [Thymeleaf](thymeleaf.md): form에 CSRF token이 들어가는 과정
- [jQuery와 Tabulator](jquery-tabulator.md): 서버가 그린 화면의 Ajax와 XSS
- [전자정부 표준프레임워크](egovframe.md): 접근제어 간소화 서비스와 CSRF 설정

[^arch]: Spring Security: Architecture
[^persist]: Spring Security: Persisting Authentication
[^session]: Spring Security: Session Management
[^password]: Spring Security: Password Storage
[^authz]: Spring Security: Authorize HttpServletRequests
[^method]: Spring Security: Method Security
[^csrf]: Spring Security: CSRF (Servlet)
[^csrf-feature]: Spring Security: CSRF 개념과 사용 기준
[^cors]: Spring Security: CORS
[^headers]: Spring Security: Security HTTP Response Headers
[^oauth2login]: Spring Security: OAuth2 Log In
[^jwt]: Spring Security: Resource Server JWT
[^mfa]: Spring Security: Multi-Factor Authentication
[^concurrency]: Spring Security: Concurrency Support
[^sec60]: Spring Security 6.0: What's New
[^sec65]: Spring Security 6.5: Preparing for 7.0
[^sec70]: Spring Security 7.0: What's New
[^sec71]: Spring Security 7.1: What's New
[^support]: Spring Security: 지원 기간과 버전
[^boot]: Spring Boot: Spring Security
[^bootmig]: Spring Boot 4.0 Migration Guide
[^props]: Spring Boot: Common Application Properties
