---
type: Concept
title: 의존성 취약점 관리
description: transitive dependency의 취약점을 SCA와 CI gate로 찾아 upgrade, overrides, allowlist 순서로 고치고, 공급망 공격을 cooldown과 provenance로 막는 방법.
tags: [security, supply-chain, ci, operations]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: dependency-security.lesson.json
sources:
  - id: npm-ci
    resource: https://docs.npmjs.com/cli/v12/commands/npm-ci/
    title: "npm Docs: npm ci"
  - id: npm-audit
    resource: https://docs.npmjs.com/cli/v12/commands/npm-audit/
    title: "npm Docs: npm audit"
  - id: audit-db
    resource: https://blog.github.com/security/supply-chain-security/github-advisory-database-now-powers-npm-audit/
    title: "GitHub Blog: GitHub Advisory Database now powers npm audit"
  - id: overrides
    resource: https://docs.npmjs.com/cli/v11/configuring-npm/package-json/
    title: "npm Docs: package.json, overrides"
  - id: semver
    resource: https://docs.npmjs.com/cli/v6/using-npm/semver/
    title: "npm Docs: semver"
  - id: lockfile
    resource: https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/
    title: "npm Docs: package-lock.json"
  - id: cvss
    resource: https://www.first.org/cvss/v4.0/specification-document
    title: "FIRST: CVSS v4.0 Specification"
  - id: ghsa
    resource: https://docs.github.com/en/code-security/concepts/vulnerability-reporting-and-management/github-advisory-database
    title: "GitHub Docs: GitHub Advisory Database"
  - id: owasp-a03
    resource: https://top10.owasp.org/2025/A03_2025-Software_Supply_Chain_Failures/
    title: "OWASP Top 10:2025, A03 Software Supply Chain Failures"
  - id: cisa-worm
    resource: https://www.cisa.gov/news-events/alerts/2025/09/23/widespread-supply-chain-compromise-impacting-npm-ecosystem
    title: "CISA: Widespread Supply Chain Compromise Impacting npm Ecosystem"
  - id: cisa-axios
    resource: https://www.cisa.gov/news-events/alerts/2026/04/20/supply-chain-compromise-impacts-axios-node-package-manager
    title: "CISA: Supply Chain Compromise Impacts Axios"
  - id: npm12
    resource: https://github.com/npm/cli/releases/tag/v12.0.0
    title: "npm CLI 12.0.0 Release"
  - id: npm-cooldown
    resource: https://github.com/npm/cli/releases/tag/v11.10.0
    title: "npm CLI 11.10.0 Release, min-release-age"
  - id: pnpm11
    resource: https://pnpm.io/blog/releases/11.0
    title: "pnpm 11.0"
  - id: epss
    resource: https://www.first.org/epss/faq
    title: "FIRST: EPSS FAQ"
  - id: kev
    resource: https://www.cisa.gov/known-exploited-vulnerabilities
    title: "CISA: Known Exploited Vulnerabilities"
  - id: bod
    resource: https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk
    title: "CISA: BOD 26-04 Prioritizing Security Updates Based on Risk"
  - id: nvd
    resource: https://www.nist.gov/news-events/news/2026/04/nist-updates-nvd-operations-address-record-cve-growth
    title: "NIST: NVD 운영 방식 변경"
  - id: semver-org
    resource: https://semver.org/
    title: "Semantic Versioning 2.0.0"
  - id: gradle-lock
    resource: https://docs.gradle.org/current/userguide/dependency_locking.html
    title: "Gradle: Dependency Locking"
  - id: gradle-graph
    resource: https://docs.gradle.org/current/userguide/graph_resolution.html
    title: "Gradle: Graph Resolution"
  - id: gradle-view
    resource: https://docs.gradle.org/current/userguide/viewing_debugging_dependencies.html
    title: "Gradle: Viewing and Debugging Dependencies"
  - id: gradle-cons
    resource: https://docs.gradle.org/current/userguide/dependency_constraints.html
    title: "Gradle: Dependency Constraints"
  - id: maven
    resource: https://maven.apache.org/guides/introduction/introduction-to-dependency-mechanism.html
    title: "Maven: Introduction to the Dependency Mechanism"
  - id: boot-bom
    resource: https://docs.spring.io/spring-boot/gradle-plugin/managing-dependencies.html
    title: "Spring Boot Gradle Plugin: Managing Dependencies"
  - id: boot-support
    resource: https://spring.io/projects/spring-boot
    title: "Spring Boot: 지원 기간과 버전"
  - id: dep-review
    resource: https://docs.github.com/en/code-security/concepts/supply-chain-security/about-dependency-review
    title: "GitHub Docs: Dependency review"
  - id: osv
    resource: https://google.github.io/osv-scanner/usage/
    title: "OSV-Scanner: Usage"
  - id: trivy
    resource: https://trivy.dev/docs/latest/guide/target/container_image/
    title: "Trivy: Container Image"
  - id: dependabot
    resource: https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference
    title: "GitHub Docs: Dependabot options reference"
  - id: renovate
    resource: https://docs.renovatebot.com/key-concepts/minimum-release-age/
    title: "Renovate Docs: Minimum Release Age"
  - id: cdx
    resource: https://cyclonedx.org/specification/overview/
    title: "CycloneDX Specification Overview"
  - id: spdx
    resource: https://spdx.dev/use/specifications/
    title: "SPDX Specifications"
  - id: vex
    resource: https://cyclonedx.org/capabilities/vex/
    title: "CycloneDX: VEX"
  - id: npm-sbom
    resource: https://docs.npmjs.com/cli/v12/commands/npm-sbom/
    title: "npm Docs: npm sbom"
  - id: npm-prov
    resource: https://docs.npmjs.com/generating-provenance-statements/
    title: "npm Docs: Generating provenance statements"
  - id: npm-trusted
    resource: https://docs.npmjs.com/trusted-publishers/
    title: "npm Docs: Trusted publishing"
  - id: npm-approve
    resource: https://docs.npmjs.com/cli/v12/commands/npm-approve-scripts/
    title: "npm Docs: npm approve-scripts"
  - id: slsa
    resource: https://slsa.dev/spec/v1.2/build-track-basics
    title: "SLSA v1.2: Build Track"
  - id: gh-secure
    resource: https://docs.github.com/en/actions/reference/security/secure-use
    title: "GitHub Docs: Secure use reference"
  - id: docker-best
    resource: https://docs.docker.com/build/building/best-practices/
    title: "Docker Docs: Building best practices"
  - id: cra
    resource: https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act
    title: "European Commission: Cyber Resilience Act"
---

# 한 줄 정의

lockfile에 적힌 모든 패키지를 취약점 DB와 대조해(SCA) 심각한 것이 있으면 CI gate로 배포를 막고, upgrade → overrides → 이유를 적은 allowlist 순서로 처리한다.

# 핵심 용어

- **Direct dependency**: 내가 설정 파일에 적은 라이브러리.
- **Transitive dependency**: 라이브러리가 데려온 라이브러리. 대부분이 여기에 있다.
- **Lockfile**: transitive dependency까지 정확한 버전을 적은 파일.
- **SCA(Software Composition Analysis)**: 쓰고 있는 패키지를 취약점 DB와 대조하는 검사.
- **CVE / GHSA**: 업계 공통 취약점 ID / GitHub Advisory Database의 ID.
- **CVSS / EPSS / KEV**: 심각도 점수 / 30일 안에 악용될 확률 / 이미 악용이 확인된 목록.
- **Reachability**: 취약한 코드가 우리 앱에서 실제로 실행되고 외부 입력이 닿는지.
- **SBOM(Software Bill of Materials)**: 소프트웨어에 든 구성 요소의 목록.
- **공급망 공격(Supply Chain Attack)**: 우리가 믿고 받는 패키지나 도구를 통해 들어오는 공격.
- **Cooldown(minimum release age)**: 새로 나온 버전을 정한 기간이 지난 뒤에 받는 설정.
- **Provenance**: 이 결과물이 어느 소스에서 어떻게 build됐는지 서명해 남긴 기록.

# 외워둘 숫자

- CVSS: High 7.0~8.9, Critical 9.0~10.0[^cvss]
- EPSS: 0~1, 앞으로 **30일** 안에 악용될 확률. 매일 갱신된다[^epss]
- `^1.2.3`은 1.2.3 이상 2.0.0 미만, `^0.2.3`은 0.2.3 이상 0.3.0 미만[^semver]
- OWASP Top 10:2025에서 Software Supply Chain Failures는 3위(A03)[^owasp-a03]
- 기본 cooldown: Dependabot 3일(보안 업데이트는 제외)[^dependabot], pnpm 11은 1일[^pnpm11]. npm `min-release-age`는 **일** 단위[^npm-cooldown]
- `npm audit`의 종료 코드: 취약점이 없으면 0[^npm-audit]

# 전체 정리

## SemVer와 lockfile

**SemVer(Semantic Versioning)**는 버전 숫자로 호환성을 약속하는 규칙이다. `MAJOR.MINOR.PATCH` 순서로, 호환이 깨지면 MAJOR, 기능이 늘면 MINOR, 버그만 고치면 PATCH를 올린다. `0.y.z`는 언제든 바뀔 수 있는 초기 버전이다.[^semver-org]

| 적는 법 | 받는 범위 | 쓰는 때 |
|---|---|---|
| `^1.2.3` | 1.2.3 이상 2.0.0 미만 | npm의 기본 |
| `~1.2.3` | 1.2.3 이상 1.3.0 미만 | PATCH만 받을 때[^semver] |
| `1.2.3` | 정확히 이것 | 도구, 문제가 있던 패키지 |

SemVer는 **약속이지 보장이 아니다**. PATCH에서도 깨질 수 있어서 테스트가 필요하다.

범위가 실제로 어떤 버전이 됐는지는 **lockfile**이 적어 둔다. npm은 `package-lock.json`이 저절로 생긴다. Gradle은 켜야 한다.[^gradle-lock]

```groovy
dependencyLocking { lockAllConfigurations() }
// ./gradlew dependencies --write-locks  →  gradle.lockfile
```

`npm ci`는 `package.json`과 lockfile이 어긋나면 멈춘다. `overrides`만 고치고 lockfile을 갱신하지 않은 채 돌린 결과다.

```text
npm error code EUSAGE
npm error Invalid: lock file's minimist@0.0.8 does not satisfy minimist@0.2.4   (줄인 예시)
```

- lockfile은 반드시 commit하고, PR에서 바뀐 부분을 본다. 모르는 패키지가 들어왔는지 여기서 보인다.
- merge conflict가 나면 손으로 고치지 않고 `npm install`로 다시 만든다.
- `package-lock.json`은 라이브러리와 함께 publish되지 않는다.[^lockfile] 내 라이브러리를 쓰는 앱이 자기 lockfile로 고정한다.

## Transitive dependency 추적

취약점 보고서에 처음 보는 이름이 나오면 **누가 데려왔는지**부터 찾는다.

| 도구 | 명령 |
|---|---|
| npm | `npm ls minimist`, `npm explain minimist` |
| Gradle | `./gradlew dependencyInsight --dependency jackson-databind --configuration runtimeClasspath`[^gradle-view] |
| Maven | `mvn dependency:tree -Dincludes=com.fasterxml.jackson.core` |

```text
$ npm ls minimist
shop@1.0.0
└─┬ mkdirp@0.5.1
  └── minimist@0.0.8
```

여러 라이브러리가 같은 패키지의 다른 버전을 원할 때, 고르는 규칙이 도구마다 다르다.

| 도구 | 규칙 | 생기는 일 |
|---|---|---|
| npm | 버전마다 따로 설치할 수 있다 | 같은 패키지가 여러 벌 깔린다. **전부** 고쳐야 한다 |
| Gradle | 요청된 버전 중 가장 높은 것[^gradle-graph] | 원하지 않은 MAJOR로 올라갈 수 있다 |
| Maven | tree에서 가장 가까운 것(nearest definition)[^maven] | 더 **낮은** 버전이 뽑힐 수 있다 |

Java에서 실행 중에 `NoSuchMethodError`가 나면 대개 이 자리다. compile할 때와 다른 버전이 뽑힌 것이다. `dependencyInsight`로 고른 이유를 본다.

지금 쓰지 않는 dependency는 지운다. 지켜볼 대상이 줄어드는 가장 싼 방법이고, OWASP도 권한다.[^owasp-a03]

## CVE, CVSS, EPSS, KEV: 우선순위

취약점은 고칠 수 있는 양보다 많이 나온다. 점수 하나로 줄 세우지 않고 질문을 나눠 묻는다.

| 값 | 답하는 질문 | 약점 |
|---|---|---|
| **CVSS** | 터지면 얼마나 심각한가 | 공격당할 가능성은 말하지 않는다 |
| **EPSS** | 30일 안에 악용될 확률은[^epss] | 우리 환경의 피해는 모른다 |
| **KEV** | 이미 악용된 적이 있나[^kev] | 목록에 없다고 안전한 것은 아니다 |
| **Reachability** | 우리 앱에서 그 코드에 닿나 | 직접 따져야 한다 |

둘 다 CVSS Critical인 취약점을 EPSS API에 물으면 이렇게 다르다.

```bash
curl -s "https://api.first.org/data/v1/epss?cve=CVE-2021-44228,CVE-2021-44906"
```

| CVE | 패키지 | EPSS (2026-12-23) |
|---|---|---|
| CVE-2021-44228 | Log4j (Log4Shell) | 0.99999 |
| CVE-2021-44906 | minimist | 0.04581 |

그래서 순서는 보통 이렇게 잡는다(경험에 기댄 권장).

1. KEV에 있거나 인터넷에 열린 서버의 RCE: **오늘**.
2. CVSS High 이상이고 EPSS가 높거나 외부 입력이 닿음: 이번 주.
3. High 이상이지만 닿지 않음: 다음 정기 upgrade 때. 이유를 적어 둔다.
4. 나머지: 정기 upgrade에 묻어 간다.

미국 CISA가 2026년 6월에 낸 지침(BOD 26-04)도 심각도 점수 대신 네 가지를 묻는다: 외부에 노출됐나, KEV에 있나, 공격을 자동화할 수 있나, 시스템을 얼마나 장악하나.[^bod]

## SCA 도구와 CI gate

| 도구 | 보는 것 | 어울리는 자리 |
|---|---|---|
| `npm audit` | npm lockfile | CI의 한 단계 |
| **Dependency review** | PR이 **새로 들여오는** 취약점[^dep-review] | PR 검사 |
| **Dependabot alerts** | 기본 branch의 lockfile | 새 취약점이 공개됐을 때의 알림 |
| **OSV-Scanner** | 여러 언어의 lockfile, Image[^osv] | 언어가 섞인 저장소 |
| **Trivy** | Image 안의 OS 패키지와 라이브러리[^trivy] | Image를 push하기 전 |

실제 출력에서 볼 줄은 셋이다. 영향받는 범위, 누가 데려왔는지, 종료 코드다.

```text
$ npm audit --audit-level=high        (줄인 예시)
minimist  <=0.2.3
Severity: critical
Prototype Pollution in minimist - https://github.com/advisories/GHSA-xvch-5gv4-984h
fix available via `npm audit fix --force`
Will install mkdirp@0.5.6, which is outside the stated dependency range
node_modules/minimist
  mkdirp  0.4.1 - 0.5.1
  Depends on vulnerable versions of minimist

2 critical severity vulnerabilities
$ echo $?
1
```

- `npm audit fix --force`는 적어 둔 범위 밖의 버전까지 깐다. MAJOR가 바뀔 수 있으니 CI에서 자동으로 돌리지 않는다.
- PR에서는 **새로 들어온 것만** 막고, 이미 있던 것은 매일 도는 검사로 다룬다. 그래야 상관없는 PR이 막히지 않는다.
- 운영에 나가지 않는 도구는 `npm audit --omit=dev`로 나눠 본다. 단, build 도구의 악성 코드는 CI의 secret을 훔칠 수 있으니 무시하지는 않는다.
- gate를 workflow에 넣는 법은 [Git과 GitHub Actions](../entities/github-actions.md)에 있다.

## Dependabot과 Renovate로 자동 갱신

둘 다 새 버전이 나오면 PR을 만들어 준다. Dependabot은 GitHub에 들어 있고, Renovate는 설정이 더 세밀하고 여러 Git 서비스에서 돈다.

```yaml
# .github/dependabot.yml
version: 2
updates:
  - package-ecosystem: npm
    directory: /
    schedule: { interval: weekly }
    cooldown: { default-days: 7 }
    groups:
      minor-and-patch:
        update-types: [minor, patch]
  - package-ecosystem: docker
    directory: /
    schedule: { interval: weekly }
  - package-ecosystem: github-actions
    directory: /
    schedule: { interval: weekly }
```

- 갱신은 두 종류다. **version update**는 정기 갱신이고 **security update**는 취약점 수정이다. cooldown은 앞쪽에만 걸리고 security update는 기다리지 않는다.[^dependabot] Renovate의 `minimumReleaseAge`도 같다.[^renovate]
- PR이 하루에 열 개씩 오면 아무도 안 본다. **group**으로 MINOR와 PATCH를 묶고 MAJOR는 하나씩 본다.
- automerge는 테스트를 믿을 수 있는 저장소에서 PATCH와 개발 도구부터 켠다.
- lockfile 없이 갱신 bot만 켜면 bot이 모르는 사이에 버전이 바뀐다. 순서는 lockfile이 먼저다.

## Overrides, BOM, Constraints

transitive dependency의 버전을 바꾸는 방법은 도구마다 이름이 다르다.

| 도구 | 방법 | 특징 |
|---|---|---|
| npm | `overrides`[^overrides] | root의 `package.json`에서만 듣는다 |
| Gradle | `constraints`[^gradle-cons] | "쓰인다면 이 버전 이상". 이유를 `because`로 남긴다 |
| Maven | `<dependencyManagement>` | transitive의 버전까지 정한다[^maven] |
| Spring Boot | 관리되는 version property[^boot-bom] | BOM이 정한 것 중 하나만 바꾼다 |

**BOM(Bill of Materials)**은 서로 맞는 버전을 모아 둔 목록이다. Spring Boot의 BOM을 쓰면 라이브러리마다 버전을 적지 않는다. 취약점이 나오면 먼저 **Spring Boot의 PATCH 버전**을 올린다. 맞춰 본 조합이 통째로 따라온다. 아직 안 나왔을 때만 하나를 바꾼다.

```groovy
// io.spring.dependency-management plugin을 쓸 때
ext['jackson-bom.version'] = '<고쳐진 버전>'

dependencies {
    constraints {
        implementation('org.example:small-lib:2.0.1') { because 'CVE-… 수정' }
    }
}
```

npm에서는 바꾼 뒤 `overridden` 표시로 확인한다.

```text
$ npm ls minimist
shop@1.0.0
└─┬ mkdirp@0.5.1
  └── minimist@0.2.4 overridden
```

- 어떤 방법이든 **지울 날**을 함께 적는다. 남겨 두면 나중에 옛 버전을 붙잡는다.
- Spring Boot의 version property와 BOM은 [Spring Boot](../entities/spring-boot.md)에서 이어진다.

## SBOM과 VEX

**SBOM**은 결과물에 든 구성 요소의 목록이다. Log4Shell 같은 일이 터졌을 때 "우리 서비스 40개 중 어디에 있나"에 몇 분 만에 답하려고 만든다. 저장소가 아니라 **배포한 결과물** 기준으로 만들고 버전마다 보관한다.

| 형식 | 만든 곳 | 표준 |
|---|---|---|
| **CycloneDX** | OWASP | ECMA-424[^cdx] |
| **SPDX** | Linux Foundation | ISO/IEC 5962:2021[^spdx] |

npm은 명령 하나로 만든다.[^npm-sbom]

```bash
npm sbom --sbom-format cyclonedx > sbom.json
```

```json
{
  "bom-ref": "minimist@0.2.4",
  "type": "library",
  "name": "minimist",
  "version": "0.2.4",
  "purl": "pkg:npm/minimist@0.2.4"
}
```

(위는 결과의 일부다.) **purl**은 생태계, 이름, 버전을 한 줄로 적는 공통 주소다. 도구들은 이 값으로 취약점 DB와 맞춰 본다.

SBOM만 주면 받는 쪽에서 "이 CVE가 있는데 괜찮은가"라는 질문이 쏟아진다. **VEX(Vulnerability Exploitability eXchange)**는 그 취약점이 이 제품에서 실제로 악용될 수 있는지를 기계가 읽게 적은 문서다.[^vex] allowlist에 적은 이유를 밖으로 내보내는 형식이라고 보면 된다.

- Image의 SBOM에는 OS 패키지까지 들어간다. 앱의 SBOM과 따로 만든다.
- EU의 **CRA(Cyber Resilience Act)**는 디지털 제품 제조사에 의무를 지운다. 악용 중인 취약점의 보고 의무는 2026년 9월 11일에 시작됐고, 주요 의무는 2027년 12월 11일부터다.[^cra] EU에 제품을 팔면 확인한다.

## 공급망 공격(Supply Chain Attack)과 방어

들어오는 길마다 막는 방법이 다르다.

| 들어오는 길 | 예 | 방어 |
|---|---|---|
| 계정 탈취 뒤 악성 버전 | 유명 패키지의 새 PATCH | cooldown, lockfile |
| **Typosquatting** | `lodahs`처럼 비슷한 이름 | 새 패키지는 PR에서 이름과 다운로드 수를 본다 |
| **Dependency Confusion** | 사내 패키지와 같은 이름을 공개 registry에 올린다 | npm scope(`@shop/…`)와 registry를 고정한다 |
| install script | `postinstall`에서 token을 훔친다 | script를 끄고 필요한 것만 허용한다 |
| CI의 action | 남의 action tag가 악성 commit으로 옮겨진다 | lockfile이나 commit SHA로 고정한다 |

```yaml
# tag는 옮겨질 수 있다. 전체 길이 commit SHA는 바뀌지 않는다
- uses: actions/checkout@<40자리 commit SHA>  # v7
```

GitHub은 이제 SHA보다 **workflow lockfile**을 먼저 권한다. action이 안에서 부르는 action까지 고정하기 때문이다.[^gh-secure] 자세한 설정은 [Git과 GitHub Actions](../entities/github-actions.md)에 있다.

**Provenance**는 이 패키지가 어느 저장소의 어느 commit에서 어떻게 build됐는지를 서명한 기록이다. npm 패키지는 `npm audit signatures`로 registry 서명과 provenance를 함께 확인한다.[^npm-audit] 다만 provenance가 있다고 **악성 코드가 없다는 뜻은 아니다**. 출처를 따라갈 수 있다는 뜻이다.[^npm-prov]

- 패키지를 배포하는 쪽이라면 오래가는 npm token 대신 CI의 OIDC로 배포하는 **Trusted Publishing**을 쓴다.[^npm-trusted] 훔칠 token이 없어진다.
- npm 12는 dependency의 install script를 막고, `npm approve-scripts`로 버전까지 적어 허용한다.[^npm-approve]
- 이런 요구를 단계로 정리한 틀이 **SLSA**다. Build L1은 provenance가 있는 것, L2는 hosted build platform이 서명한 것, L3은 build 환경까지 강화한 것이다.[^slsa]
- 악성 버전을 이미 깔았다면 지우는 것으로 끝나지 않는다. 그 컴퓨터와 CI에 있던 **모든 token과 key를 교체**한다.

## Base Image와 EOL

앱의 lockfile이 깨끗해도 Image 안의 OS 패키지와 runtime에 취약점이 있을 수 있다.

| 층 | 예 | 고치는 법 |
|---|---|---|
| base Image의 OS 패키지 | `openssl`, `glibc` | 새 base Image로 다시 build |
| runtime | JDK, Node.js | base Image의 tag를 올린다 |
| 앱 라이브러리 | npm, Maven 패키지 | upgrade, overrides |

```bash
docker build --pull --no-cache -t shop-api:1.4.1 .
```

`--pull`은 base Image를 새로 받고, `--no-cache`는 예전 Layer를 다시 쓰지 않는다. 코드가 안 바뀌어도 **정기적으로 다시 build**해야 OS의 보안 수정이 들어온다.[^docker-best] `slim`이나 distroless처럼 작은 base Image는 패키지가 적어 경고도 적다. Image를 고르고 digest로 고정하는 법은 [Docker](../entities/docker.md)에 있다.

**EOL(End of Life)**은 지원이 끝나 보안 수정이 더 나오지 않는 시점이다. EOL 버전은 scanner가 조용해도 안전한 것이 아니다. 고쳐진 버전이 나올 수 없다.

- Spring Boot의 OSS 지원은 3.5가 2026년 6월 30일에 끝났고, 4.0은 2026년 12월 31일에 끝난다.[^boot-support] 버전을 올리는 순서는 [Spring Boot](../entities/spring-boot.md)에 있다.
- framework, runtime, DB, OS의 EOL 날짜를 한 표로 모으고 6개월 전에 upgrade 일정을 잡는다.
- 당장 못 올리면 유료 연장 지원을 사거나, WAF로 공격 패턴을 막는 **virtual patch**로 시간을 번다. 둘 다 임시다.

## 더 깊이

- [OWASP A03:2025 Software Supply Chain Failures](https://top10.owasp.org/2025/A03_2025-Software_Supply_Chain_Failures/): 조직 차원의 점검 목록.
- [SLSA v1.2](https://slsa.dev/spec/v1.2/): build와 source의 보증 단계 전체.
- [Gradle Dependency Verification](https://docs.gradle.org/current/userguide/dependency_verification.html): 내려받은 dependency가 기대한 것인지 확인하는 기능.
- [GitHub Artifact Attestations](https://docs.github.com/en/actions/concepts/security/artifact-attestations): 직접 build한 결과물에 provenance를 붙이고 검증하는 방법.
- [endoflife.date](https://endoflife.date/spring-boot): 제품별 지원 종료일을 모은 곳. 최종 확인은 공식 페이지에서 한다.
- **License 검사**: 라이브러리의 license 조건도 SCA 도구로 함께 확인한다. 이 레슨은 보안만 다룬다.

# 면접 질문

## 오픈소스 취약점을 어떻게 관리하나요?

세 부분으로 답한다.

1. **안다**: lockfile로 정확히 무엇이 깔려 있는지 고정한다. 배포한 것은 SBOM으로 남긴다.
2. **찾는다**: CI에서 매번, 그리고 매일 취약점 DB와 대조한다(SCA). High 이상이면 빌드를 실패시킨다(CI gate).
3. **고친다**: 고쳐진 첫 버전으로 upgrade한다. 안 되면 overrides로 transitive dependency만 바꾼다. 고친 버전이 없으면 reachability를 따져 보고 이유와 범위를 적어 allowlist에 둔다.

우선순위는 CVSS만 보지 않고 KEV, EPSS, 외부 노출을 함께 본다고 덧붙인다.

## npm install과 npm ci는 무엇이 다른가요?

`npm install`은 필요하면 lockfile을 고친다. `npm ci`는 lockfile이 반드시 있어야 하고, `package.json`과 어긋나면 고치지 않고 오류로 끝낸다. 기존 `node_modules`를 지우고 새로 깐다.[^npm-ci]

그래서 CI와 배포에서는 `npm ci`를 쓴다. 누가 언제 돌려도 같은 결과가 나온다(reproducible install).

## Transitive dependency에 취약점이 있는데 direct dependency가 업데이트를 안 합니다. 어떻게 하나요?

`package.json`의 `overrides`로 그 패키지의 버전만 지정한다.[^overrides] Gradle이면 `constraints`, Spring Boot면 BOM의 version property다. direct dependency가 테스트하지 않은 조합이므로 관련 기능을 직접 확인한다.

임시 조치라는 점도 말한다. direct dependency가 새 버전을 내면 overrides를 지운다.

## 고친 버전이 없는 취약점 때문에 빌드가 막혔습니다. 끄면 되나요?

검사를 통째로 끄지 않는다. 먼저 reachability를 따진다. 개발할 때만 쓰는 도구인지, 외부 입력이 그 코드까지 닿는지 본다.

위험하지 않으면 그 취약점 하나만 allowlist에 넣는다. CVE나 GHSA ID와 영향 범위, 이유를 함께 적는다. 범위까지 적으면 고친 버전이 나와 advisory의 범위가 바뀔 때 다시 실패해서 알 수 있다. 실제로 위험하면 그 기능을 끄거나 다른 라이브러리로 바꾼다.

## 항상 최신 버전을 쓰면 안전한가요?

아니다. 공격자가 배포 계정을 빼앗아 악성 새 버전을 올리는 공급망 공격이 있다. 이때는 빨리 올린 쪽이 당한다.

그래서 평소에는 cooldown을 두어 나온 지 며칠 지난 버전을 받고, install script를 끈다. 취약점을 고친 버전은 advisory를 확인하고 바로 받는다. 두 대응의 방향이 반대라는 점을 말하면 이해가 드러난다.

# 최신 동향

- **npm 12 (2026년 7월)**: dependency의 install script가 기본으로 꺼졌다. 필요한 것만 `allowScripts`로 허용한다.[^npm12] 설치하는 순간 악성 코드가 실행되는 길을 막는 변화다.
- **Cooldown이 기본값으로**: npm 11.10(2026년 2월)에 `min-release-age`가 생겼고[^npm-cooldown], pnpm 11(2026년 4월)은 1일을 기본으로 켰다.[^pnpm11] Dependabot도 version update에 3일을 기본으로 둔다.[^dependabot]
- **NVD의 선별 분석 (2026년 4월)**: CVE가 너무 늘어 NIST가 모든 CVE를 분석하던 방식을 멈췄다. KEV에 있는 것, 연방 정부가 쓰는 소프트웨어, 핵심 소프트웨어를 먼저 분석하고 나머지는 점수와 제품 정보가 바로 붙지 않을 수 있다.[^nvd] NVD 점수만 보는 검사는 빈틈이 생기므로 GHSA나 OSV를 함께 본다.
- **npm을 노린 공격**: 2025년 9월 스스로 퍼지는 악성 코드(worm)가 패키지 500개 이상을 감염시켰다.[^cisa-worm] 2026년 3월에는 axios의 두 버전(1.14.1, 0.30.4)이 악성 패키지를 끌어왔고, CISA는 install script 끄기와 7일 cooldown을 권했다.[^cisa-axios]

# 이어지는 레슨

## 먼저

- [요청 한 번의 여정](request-journey.md): 라이브러리가 실행되는 자리인 애플리케이션 서버의 위치

## 다음

- [CI/CD](ci-cd.md): 검사와 배포를 자동으로 잇는 방법
- [폐쇄망 배포](airgap-deploy.md): 인터넷이 없는 서버에 dependency를 옮기는 방법
- [라이브러리 교체](library-replacement.md): 고칠 수 없는 라이브러리를 바꾸는 방법
- [Java](../entities/java.md): 버전을 고르고 올리는 기준
- [Git과 GitHub Actions](../entities/github-actions.md): CI gate, action 고정, OIDC 배포
- [Docker](../entities/docker.md): base Image를 고르고 검사하는 방법
- [Spring Boot](../entities/spring-boot.md): BOM으로 버전을 관리하고 EOL 전에 올리는 방법
- [MCP](../entities/mcp.md): 남의 코드를 내 컴퓨터에서 실행하는 로컬 MCP Server의 위험
- [Gradle](../entities/gradle.md): dependency locking과 constraints
- [PyMuPDF](../entities/pymupdf.md): AGPL 라이선스를 확인해야 하는 라이브러리의 예
- [전자정부 표준프레임워크](../entities/egovframe.md): 지원이 끝난 Spring에 보안 수정을 옮겨 심는 백포팅

[^npm-ci]: npm Docs, npm ci
[^npm-audit]: npm Docs, npm audit
[^audit-db]: GitHub Blog, 2021-10-07
[^overrides]: npm Docs, package.json
[^semver]: npm Docs, semver
[^lockfile]: npm Docs, package-lock.json
[^cvss]: FIRST, CVSS v4.0
[^ghsa]: GitHub Docs, GitHub Advisory Database
[^owasp-a03]: OWASP Top 10:2025
[^cisa-worm]: CISA alert, 2025-09-23
[^cisa-axios]: CISA alert, 2026-04-20
[^npm12]: npm CLI 12.0.0, 2026-07-08
[^npm-cooldown]: npm CLI 11.10.0, 2026-02-11
[^pnpm11]: pnpm 11.0, 2026-04-28
[^epss]: FIRST, EPSS FAQ
[^kev]: CISA, Known Exploited Vulnerabilities
[^bod]: CISA, BOD 26-04, 2026-06-10
[^nvd]: NIST, 2026-04-15
[^semver-org]: Semantic Versioning 2.0.0
[^gradle-lock]: Gradle, Dependency Locking
[^gradle-graph]: Gradle, Graph Resolution
[^gradle-view]: Gradle, Viewing and Debugging Dependencies
[^gradle-cons]: Gradle, Dependency Constraints
[^maven]: Maven, Dependency Mechanism
[^boot-bom]: Spring Boot Gradle Plugin
[^boot-support]: Spring Boot, 지원 기간
[^dep-review]: GitHub Docs, Dependency review
[^osv]: OSV-Scanner, Usage
[^trivy]: Trivy, Container Image
[^dependabot]: GitHub Docs, Dependabot options
[^renovate]: Renovate Docs, Minimum Release Age
[^cdx]: CycloneDX Specification
[^spdx]: SPDX Specifications
[^vex]: CycloneDX, VEX
[^npm-sbom]: npm Docs, npm sbom
[^npm-prov]: npm Docs, provenance
[^npm-trusted]: npm Docs, Trusted publishing
[^npm-approve]: npm Docs, npm approve-scripts
[^slsa]: SLSA v1.2, Build Track
[^gh-secure]: GitHub Docs, Secure use reference
[^docker-best]: Docker Docs, Building best practices
[^cra]: European Commission, Cyber Resilience Act
