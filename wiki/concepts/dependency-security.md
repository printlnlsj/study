---
type: Concept
title: 의존성 취약점 관리
description: 앱에 들어온 남의 코드에서 취약점을 찾아 배포를 막고, 버전 올리기부터 예외 처리까지 순서대로 고치는 방법.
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
---

# 한 줄 정의

락파일에 적힌 모든 패키지를 취약점 DB와 대조해(SCA) 심각한 것이 있으면 배포를 막고, 버전 올리기 → overrides → 이유를 적은 예외 순서로 처리한다.

# 핵심 용어

- **직접 의존성(Direct Dependency)**: 내가 설정 파일에 적은 라이브러리.
- **전이 의존성(Transitive Dependency)**: 라이브러리가 데려온 라이브러리. 대부분이 여기에 있다.
- **락파일(Lockfile)**: 전이 의존성까지 정확한 버전을 적은 파일.
- **SCA(Software Composition Analysis)**: 쓰고 있는 패키지를 취약점 DB와 대조하는 검사.
- **CVE / GHSA**: 업계 공통 취약점 번호 / GitHub 취약점 DB의 번호.
- **도달 가능성(Reachability)**: 취약한 코드가 우리 앱에서 실제로 실행되고 외부 입력이 닿는지.
- **공급망 공격(Supply Chain Attack)**: 우리가 믿고 받는 패키지나 도구를 통해 들어오는 공격.

# 외워둘 숫자

- CVSS: High 7.0~8.9, Critical 9.0~10.0[^cvss]
- `^1.2.3`은 1.2.3 이상 2.0.0 미만, `^0.2.3`은 0.2.3 이상 0.3.0 미만[^semver]
- OWASP Top 10:2025에서 공급망 문제는 3위(A03)[^owasp-a03]
- npm `min-release-age`는 **일** 단위[^npm-cooldown], pnpm 11의 기본 대기 시간은 1일[^pnpm11]

# 면접 질문

## 오픈소스 취약점을 어떻게 관리하나요?

세 부분으로 답한다.

1. **안다**: 락파일로 정확히 무엇이 깔려 있는지 고정한다.
2. **찾는다**: CI에서 매번, 그리고 매일 취약점 DB와 대조한다. High 이상이면 빌드를 실패시킨다.
3. **고친다**: 고쳐진 첫 버전으로 올린다. 안 되면 overrides로 깊은 곳만 바꾼다. 고친 버전이 없으면 위험을 따져 보고 이유와 범위를 적어 예외로 둔다.

## npm install과 npm ci는 무엇이 다른가요?

`npm install`은 필요하면 락파일을 고친다. `npm ci`는 락파일이 반드시 있어야 하고, `package.json`과 어긋나면 고치지 않고 오류로 끝낸다. 기존 `node_modules`를 지우고 새로 깐다.[^npm-ci]

그래서 CI와 배포에서는 `npm ci`를 쓴다. 누가 언제 돌려도 같은 결과가 나온다.

## 전이 의존성에 취약점이 있는데 직접 의존성이 업데이트를 안 합니다. 어떻게 하나요?

`package.json`의 `overrides`로 그 패키지의 버전만 지정한다.[^overrides] 직접 의존성이 시험하지 않은 조합이므로 관련 기능을 직접 확인한다.

임시 조치라는 점도 말한다. 직접 의존성이 새 버전을 내면 overrides를 지운다.

## 고친 버전이 없는 취약점 때문에 빌드가 막혔습니다. 끄면 되나요?

검사를 통째로 끄지 않는다. 먼저 도달 가능성을 따진다. 개발할 때만 쓰는 도구인지, 외부 입력이 그 코드까지 닿는지 본다.

위험하지 않으면 그 취약점 하나만 허용한다. 번호와 영향 범위, 이유를 함께 적는다. 범위까지 적으면 고친 버전이 나와 공지의 범위가 바뀔 때 다시 실패해서 알 수 있다. 실제로 위험하면 그 기능을 끄거나 다른 라이브러리로 바꾼다.

## 항상 최신 버전을 쓰면 안전한가요?

아니다. 공격자가 배포 계정을 빼앗아 악성 새 버전을 올리는 경우가 있다. 이때는 빨리 올린 쪽이 당한다.

그래서 평소에는 나온 지 며칠 지난 버전을 받고, 설치 스크립트를 끈다. 취약점을 고친 버전은 공지를 확인하고 바로 받는다. 두 대응의 방향이 반대라는 점을 말하면 이해가 드러난다.

# 최신 동향

- **npm 12 (2026년 7월)**: 의존성의 설치 스크립트가 기본으로 꺼졌다. 필요한 것만 `allowScripts`로 허용한다.[^npm12] 설치하는 순간 악성 코드가 실행되는 길을 막는 변화다.
- **새 버전 대기 기간**: npm 11.10(2026년 2월)에 `min-release-age`가 생겼고[^npm-cooldown], pnpm 11(2026년 4월)은 1일 대기를 기본으로 켰다.[^pnpm11]
- **npm을 노린 공격**: 2025년 9월 스스로 퍼지는 악성 코드가 패키지 500개 이상을 감염시켰다.[^cisa-worm] 2026년 3월에는 axios의 두 버전(1.14.1, 0.30.4)이 악성 패키지를 끌어왔고, CISA는 설치 스크립트 끄기와 7일 대기를 권했다.[^cisa-axios]
- **OWASP Top 10:2025**: "소프트웨어 공급망 실패"가 3위 항목이 됐다.[^owasp-a03] 예전의 "취약한 구성 요소 사용"보다 범위가 넓다.

# 이어지는 레슨

## 먼저

- [요청 한 번의 여정](request-journey.md): 라이브러리가 실행되는 자리인 애플리케이션 서버의 위치

## 다음

- [CI/CD](ci-cd.md): 검사와 배포를 자동으로 잇는 방법
- [폐쇄망 배포](airgap-deploy.md): 인터넷이 없는 서버에 의존성을 옮기는 방법
- [라이브러리 교체](library-replacement.md): 고칠 수 없는 라이브러리를 바꾸는 방법
- [Java](../entities/java.md): 버전을 고르고 올리는 기준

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
