---
type: Entity
title: Gradle
description: build script로 compile, 테스트, 패키징을 자동화하는 build tool. 세 phase와 task graph, input·output 기반 Build Cache, implementation과 api, version conflict 해결까지.
tags: [gradle, build, java, devops]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: gradle.lesson.json
sources:
  - id: wrapper
    resource: https://docs.gradle.org/current/userguide/gradle_wrapper.html
    title: "Gradle: Gradle Wrapper"
  - id: lifecycle
    resource: https://docs.gradle.org/current/userguide/build_lifecycle.html
    title: "Gradle: Build Lifecycle"
  - id: avoid
    resource: https://docs.gradle.org/current/userguide/task_configuration_avoidance.html
    title: "Gradle: Task Configuration Avoidance"
  - id: incremental
    resource: https://docs.gradle.org/current/userguide/incremental_build.html
    title: "Gradle: Incremental build"
  - id: buildcache
    resource: https://docs.gradle.org/current/userguide/build_cache.html
    title: "Gradle: Build Cache"
  - id: javaplugin
    resource: https://docs.gradle.org/current/userguide/java_plugin.html
    title: "Gradle: The Java Plugin"
  - id: javalib
    resource: https://docs.gradle.org/current/userguide/java_library_plugin.html
    title: "Gradle: The Java Library Plugin"
  - id: graph
    resource: https://docs.gradle.org/current/userguide/graph_resolution.html
    title: "Gradle: Graph Resolution"
  - id: versions
    resource: https://docs.gradle.org/current/userguide/dependency_versions.html
    title: "Gradle: Declaring Versions and Ranges"
  - id: platforms
    resource: https://docs.gradle.org/current/userguide/platforms.html
    title: "Gradle: Platforms"
  - id: catalog
    resource: https://docs.gradle.org/current/userguide/version_catalogs.html
    title: "Gradle: Version Catalogs"
  - id: locking
    resource: https://docs.gradle.org/current/userguide/dependency_locking.html
    title: "Gradle: Locking Versions"
  - id: secdep
    resource: https://docs.gradle.org/current/userguide/securing_dependencies.html
    title: "Gradle: Securing Dependencies"
  - id: viewdeps
    resource: https://docs.gradle.org/current/userguide/viewing_debugging_dependencies.html
    title: "Gradle: Viewing Dependencies"
  - id: cc
    resource: https://docs.gradle.org/current/userguide/configuration_cache.html
    title: "Gradle: Configuration Cache"
  - id: ccen
    resource: https://docs.gradle.org/current/userguide/configuration_cache_enabling.html
    title: "Gradle: Enabling the Configuration Cache"
  - id: perf
    resource: https://docs.gradle.org/current/userguide/performance.html
    title: "Gradle: Improve the Performance of Gradle Builds"
  - id: daemon
    resource: https://docs.gradle.org/current/userguide/gradle_daemon.html
    title: "Gradle: Gradle Daemon"
  - id: env
    resource: https://docs.gradle.org/current/userguide/build_environment.html
    title: "Gradle: Build Configuration"
  - id: testing
    resource: https://docs.gradle.org/current/userguide/java_testing.html
    title: "Gradle: Testing in Java & JVM projects"
  - id: convention
    resource: https://docs.gradle.org/current/userguide/sharing_build_logic_between_subprojects.html
    title: "Gradle: Sharing Build Logic Between Subprojects"
  - id: bpgen
    resource: https://docs.gradle.org/current/userguide/best_practices_general.html
    title: "Gradle: General Best Practices"
  - id: bpdep
    resource: https://docs.gradle.org/current/userguide/best_practices_dependencies.html
    title: "Gradle: Best Practices for Dependencies"
  - id: bpperf
    resource: https://docs.gradle.org/current/userguide/best_practices_performance.html
    title: "Gradle: Best Practices for Performance"
  - id: kdsl
    resource: https://docs.gradle.org/current/userguide/kotlin_dsl.html
    title: "Gradle: Kotlin DSL Primer"
  - id: scan
    resource: https://docs.gradle.org/current/userguide/inspect.html
    title: "Gradle: Build Scan"
  - id: gha
    resource: https://docs.gradle.org/current/userguide/github-actions.html
    title: "Gradle: Executing Gradle builds on GitHub Actions"
  - id: compat
    resource: https://docs.gradle.org/current/userguide/compatibility.html
    title: "Gradle: Compatibility Matrix"
  - id: life
    resource: https://docs.gradle.org/current/userguide/feature_lifecycle.html
    title: "Gradle: Feature Lifecycle"
  - id: frommvn
    resource: https://docs.gradle.org/current/userguide/migrating_from_maven.html
    title: "Gradle: Migrating Builds From Apache Maven"
  - id: mvndep
    resource: https://maven.apache.org/guides/introduction/introduction-to-dependency-mechanism.html
    title: "Maven: Introduction to the Dependency Mechanism"
  - id: mvnlife
    resource: https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html
    title: "Maven: Introduction to the Build Lifecycle"
  - id: rn90
    resource: https://docs.gradle.org/9.0.0/release-notes.html
    title: "Gradle 9.0.0 Release Notes"
  - id: rn91
    resource: https://docs.gradle.org/9.1.0/release-notes.html
    title: "Gradle 9.1.0 Release Notes"
  - id: rn96
    resource: https://docs.gradle.org/9.6.0/release-notes.html
    title: "Gradle 9.6.0 Release Notes"
  - id: rn97
    resource: https://docs.gradle.org/9.7.0/release-notes.html
    title: "Gradle 9.7.0 Release Notes"
  - id: rn98
    resource: https://docs.gradle.org/9.8.0/release-notes.html
    title: "Gradle 9.8.0 Release Notes"
  - id: releases
    resource: https://gradle.org/releases/
    title: "Gradle: Releases"
---

# 한 줄 정의

소스 코드를 compile하고 테스트하고 jar로 묶는 과정을 코드로 적어 자동화하는 build tool로, task의 input과 output을 기억해 바뀐 것만 다시 실행한다.

# 핵심 용어

- **Task**: Gradle이 실행하는 일의 단위. `compileJava`, `test`, `jar` 등.
- **Task Graph**: 요청한 task와 그 앞에 필요한 task를 이은 DAG. Configuration phase에 만들어진다.
- **UP-TO-DATE**: input과 output이 직전 빌드와 같아 task를 건너뛴 상태.
- **Build Cache**: task의 output을 input의 hash로 저장해 두고 다른 폴더나 다른 컴퓨터에서도 꺼내 쓰는 저장소. 꺼내 쓰면 `FROM-CACHE`로 표시된다.
- **Configuration Cache**: Configuration phase의 결과를 저장해 다음 빌드에서 그 phase를 건너뛰는 기능.
- **Dependency Configuration**: `implementation`, `testRuntimeOnly`처럼 용도별로 dependency를 담는 묶음. Configuration phase와 이름만 같고 다른 것이다.
- **Transitive Dependency**: 내가 쓰는 라이브러리가 끌고 오는 라이브러리.
- **BOM(Bill of Materials)**: 함께 쓰도록 맞춘 버전 목록. `platform(...)`으로 가져온다.
- **Gradle Wrapper**: 프로젝트에 적힌 버전의 Gradle을 내려받아 실행하는 script.

# 외워둘 숫자

- 최신 버전: 9.9.4 (2026년 12월 10일)[^releases]
- Gradle 9를 실행하는 데 필요한 JVM: 17 이상 (9.9는 17~27)[^compat]
- Daemon이 놀다가 꺼지는 시간: 3시간[^env]
- Daemon의 기본 최대 heap: 512MB[^env]
- `maxParallelForks` 기본값: 1 (테스트를 process 하나로 실행)[^testing]
- Build Cache와 parallel execution: 기본으로 꺼져 있다[^buildcache][^perf]

# 전체 정리

## 시작하기: Wrapper와 프로젝트 구조

Gradle을 컴퓨터에 설치하지 않아도 된다. JDK만 있으면 저장소에 든 `./gradlew`가 정해진 버전을 내려받아 실행한다.[^wrapper] 새 프로젝트를 만들 때만 `gradle init`을 쓴다.

```text
shop/
├── settings.gradle.kts          ← project 이름과 모듈 목록
├── gradle.properties            ← 빌드 옵션
├── gradle/
│   ├── libs.versions.toml       ← version catalog
│   └── wrapper/                 ← jar와 properties. 둘 다 commit한다
├── gradlew, gradlew.bat
├── app/build.gradle.kts
└── core/build.gradle.kts
```

| 명령 | 하는 일 |
|---|---|
| `./gradlew build` | compile, 테스트, 패키징 전부 |
| `./gradlew :app:test` | `app` 모듈의 테스트만 |
| `./gradlew test --tests 'OrderTest'` | 테스트 class 하나만 |
| `./gradlew assemble` | 테스트 없이 패키징만 |
| `./gradlew tasks` | 쓸 수 있는 task 목록 |

버전은 `./gradlew wrapper --gradle-version 9.9.4`로 올린다. 한 번 더 실행하면 script와 jar까지 새 버전으로 바뀐다. `distributionUrl`은 문서와 소스가 빠진 `-bin`이면 충분하다.[^bpperf]

`gradle-wrapper.jar`는 저장소에 든 실행 파일이다. PR에서 이 파일이 바뀌었으면 눈으로 확인할 수 없으니 checksum을 검사한다. CI의 `setup-gradle` action은 이 검사를 자동으로 한다.[^gha]

## Build script와 plugin

build script는 두 언어로 쓸 수 있다. 기능은 같다. 새 프로젝트는 **Kotlin DSL**을 고른다. Gradle 8.0부터 `gradle init`의 기본값이다.[^bpgen]

| | Kotlin DSL | Groovy DSL |
|---|---|---|
| 파일 이름 | `build.gradle.kts` | `build.gradle` |
| 문자열 | `"..."`만 | `'...'`, `"..."` |
| IDE 자동 완성 | 정확하다 | 일부만 된다 |
| 오타 | script를 compile할 때 잡힌다 | 실행해 봐야 안다 |
| 처음 실행 | script compile 때문에 느리다[^kdsl] | 조금 빠르다 |

```kotlin
plugins {
    application
}

dependencies {
    implementation(project(":core"))
    testImplementation(platform("org.junit:junit-bom:6.1.3"))
    testImplementation("org.junit.jupiter:junit-jupiter")
    testRuntimeOnly("org.junit.platform:junit-platform-launcher")
}

application { mainClass = "shop.app.Main" }

tasks.test { useJUnitPlatform() }
```

- 값을 나중에 계산하는 **Provider API**를 쓴다. `Property`나 `Provider`는 Execution phase에 가서야 값을 읽는다. 버전 파일을 읽거나 `git` 명령을 부르는 일도 `providers.exec`, `providers.fileContents`로 감싼다.
- `afterEvaluate`는 피한다. 다른 plugin과 실행 순서가 얽혀 원인을 찾기 어렵다.[^bpgen]
- 비밀번호를 script에 적지 않는다. 환경 변수나 `~/.gradle/gradle.properties`에서 읽는다.

Gradle 자체는 Java를 모른다. `compileJava`나 `test`는 **plugin**이 더해 준 task다.

| Plugin | 더해 주는 것 |
|---|---|
| `java` | compile, 테스트, jar, `implementation` 같은 configuration |
| `java-library` | `java` + `api` configuration |
| `application` | `java` + `run`, 실행 script가 든 zip |
| `maven-publish` | Maven 저장소에 올리는 task |
| `jacoco` | 테스트 coverage 측정 |
| `org.springframework.boot` | 실행할 수 있는 jar를 만드는 `bootJar`, `bootRun` |

```kotlin
plugins {
    java
    id("org.springframework.boot") version "4.2.1"
}
```

내장 plugin은 이름만 적고, Plugin Portal의 것은 버전까지 적는다. 예전의 `buildscript { }`와 `apply plugin:`은 새로 쓰지 않는다. `plugins { }`를 쓰면 IDE가 타입을 알고, 여러 번 적용해도 문제가 없다.[^bpgen]

조심할 것은 두 가지다. plugin은 내 컴퓨터에서 **그대로 실행되는 코드**다. 라이브러리처럼 출처와 버전을 관리한다. 그리고 오래된 plugin 하나가 Configuration Cache와 Gradle 업그레이드를 막는 일이 가장 흔하다. Gradle보다 plugin을 먼저 올린다.

## Task와 Build Lifecycle

세 phase의 원리는 앞 단계에서 봤다. 직접 만드는 task는 이렇게 적는다.

```kotlin
tasks.register("notice") {
    val msg = layout.projectDirectory.file("message.txt")
    val out = layout.buildDirectory.file("notice.txt")
    inputs.file(msg)
    outputs.file(out)
    doLast { out.get().asFile.writeText(msg.asFile.readText()) }
}
```

`{ }` 바로 안쪽은 Configuration phase, `doLast { }`는 Execution phase의 코드다. 파일을 읽는 일은 `doLast`에 둔다.

실행 결과 옆에 붙는 말의 뜻을 알면 빌드 로그가 읽힌다.

| 표시 | 뜻 |
|---|---|
| (없음) | 실제로 실행했다 |
| `UP-TO-DATE` | input과 output이 그대로라 건너뛰었다 |
| `FROM-CACHE` | Build Cache에서 output을 가져왔다 |
| `NO-SOURCE` | 처리할 소스가 없다 |
| `SKIPPED` | `-x`나 `onlyIf`로 뺐다 |

순서를 정하는 방법은 셋이다. 되도록 위쪽을 쓴다.

1. **output을 input으로 연결한다.** `from(tasks.named("notice"))`처럼 쓰면 의존 관계가 저절로 생긴다.
2. `dependsOn`: 앞의 task가 반드시 실행돼야 한다.
3. `mustRunAfter`, `finalizedBy`: 둘 다 실행될 때의 순서, 끝난 뒤의 정리.

## Dependency configuration 고르기

dependency를 어디에 담느냐에 따라 언제 보이는지가 달라진다. compile할 때 보이는 것이 compile classpath, 실행할 때 보이는 것이 runtime classpath다.

| Configuration | compile | runtime | 나를 쓰는 모듈의 compile | 예 |
|---|---|---|---|---|
| `implementation` | O | O | X | 대부분의 라이브러리 |
| `api` | O | O | **O** | public method에 드러나는 타입 |
| `compileOnly` | O | X | X | Lombok, 서버가 제공하는 Servlet API |
| `runtimeOnly` | X | O | X | JDBC driver, 로그 구현체 |
| `annotationProcessor` | processor로만 | X | X | Lombok, MapStruct |
| `testImplementation` | 테스트만 | 테스트만 | X | JUnit, Mockito |

```kotlin
dependencies {
    implementation("org.springframework.boot:spring-boot-starter-webmvc")
    runtimeOnly("org.postgresql:postgresql")
    compileOnly("org.projectlombok:lombok")
    annotationProcessor("org.projectlombok:lombok")
}
```

- JDBC driver를 `runtimeOnly`에 두면 코드에서 driver class를 직접 import하는 실수를 compiler가 막아 준다.
- Lombok은 `compileOnly`와 `annotationProcessor` **둘 다** 필요하다. 테스트에서도 쓰면 `testCompileOnly`와 `testAnnotationProcessor`를 더한다. 원리는 [Lombok과 Jackson](lombok-jackson.md)에 있다.
- `api`는 `java-library` plugin을 적용해야 생긴다.[^javalib] 예전의 `compile`과 `runtime`은 7.0에서 없어졌다.

## Repository와 version catalog

라이브러리를 어디서 받을지는 `settings.gradle.kts` 한 곳에 적는다.[^bpdep]

```kotlin
dependencyResolutionManagement {
    repositories { mavenCentral() }
}
```

저장소가 둘 이상이면 Gradle은 **적힌 순서대로** 찾는다.[^graph] 사내 저장소에만 있어야 할 이름을 누가 공개 저장소에 올리면 그쪽을 받을 수 있다. 이것이 Dependency Confusion이다. `exclusiveContent`로 "이 group은 이 저장소에서만"이라고 정한다.

**version catalog**는 이름과 버전을 한 파일에 모으는 기능이다. 모듈마다 버전을 문자열로 적다가 서로 달라지는 일을 막는다.[^catalog]

```toml
# gradle/libs.versions.toml
[versions]
junit = "6.1.3"

[libraries]
junit-bom = { module = "org.junit:junit-bom", version.ref = "junit" }
junit-jupiter = { module = "org.junit.jupiter:junit-jupiter" }
```

```kotlin
testImplementation(platform(libs.junit.bom))
testImplementation(libs.junit.jupiter)
```

catalog에 적은 버전은 **요청일 뿐**이다. transitive dependency에는 영향을 주지 않고, 더 높은 버전이 있으면 그쪽이 이긴다. 실제 결과까지 맞추는 것은 다음 갈래의 platform이다.[^platforms]

## Version conflict, BOM, constraints

기본 규칙은 "가장 높은 버전이 이긴다"이다.[^graph] 버전을 적는 방법마다 세기가 다르다.[^versions]

| 적는 방법 | 뜻 |
|---|---|
| `"g:a:1.2"` | 최소 1.2. 더 높은 요청이 있으면 올라간다 |
| `platform("g:bom:1.2")` | BOM에 적힌 버전을 권한다. 더 높은 요청이 있으면 올라간다 |
| `constraints { }` | 이 module이 graph에 있다면 최소 이 버전 |
| `version { strictly("1.2") }` | 꼭 1.2. 더 높은 요청도 끌어내린다 |
| `enforcedPlatform(...)` | BOM 전체를 strictly로 |

```kotlin
dependencies {
    implementation(platform("tools.jackson:jackson-bom:3.3.1"))
    implementation("tools.jackson.core:jackson-databind")   // 버전은 BOM이 정한다

    constraints {
        implementation("org.jspecify:jspecify:1.0.1") { because("모듈끼리 버전 통일") }
    }
}
```

결과는 `dependencies` task로 확인한다. `->`는 요청과 다른 버전이 골라졌다는 뜻이다.

```text
+--- com.google.guava:guava:20.0 -> 25.1-android
\--- com.google.inject:guice:4.2.2
     \--- com.google.guava:guava:25.1-android (*)
(줄인 출력)
```

- `enforcedPlatform`은 라이브러리에서 쓰지 않는다. 그 강제가 나를 쓰는 쪽까지 퍼진다.[^platforms]
- Spring Boot처럼 BOM을 가져오는 plugin이 있으면 버전을 또 적지 않는다. 필요할 때만 BOM의 버전 property를 바꾼다.

## Dependency locking과 verification

둘은 막는 문제가 다르다.

| | Dependency Locking | Dependency Verification |
|---|---|---|
| 막는 것 | 어제와 오늘의 버전이 달라지는 것 | 같은 버전인데 **내용이** 바뀐 파일 |
| 파일 | `gradle.lockfile` | `gradle/verification-metadata.xml` |
| 만들기 | `./gradlew dependencies --write-locks` | `./gradlew --write-verification-metadata sha256 help` |
| 필요한 때 | `1.+` 같은 dynamic version을 쓸 때 | 공급망 공격을 걱정할 때 |

```kotlin
dependencyLocking { lockAllConfigurations() }
```

```text
com.google.guava:guava:33.8.0-jre=compileClasspath,runtimeClasspath,...
```

위는 `33.+`로 적은 dependency가 잠긴 모습이다. BOM의 버전을 바꾸고 lock file을 갱신하지 않았더니 dependency resolution이 `FAILED`로 끝났다. 의도한 변경이면 `--write-locks`로 다시 만든다.[^locking]

- 버전을 모두 정확히 적고 BOM을 쓰면 locking이 없어도 결과가 거의 바뀌지 않는다. dynamic version을 쓰지 않는 것이 먼저다.
- `-SNAPSHOT`은 같은 이름의 내용이 바뀌는 버전이라 locking으로 막을 수 없다.
- verification은 plugin까지 검사한다. 라이브러리를 올릴 때마다 파일을 갱신해야 하므로 손이 간다.[^secdep]
- 둘 다 **알려진 취약점을 찾아 주지는 않는다**. 그것은 별도의 scanner가 한다. [의존성 보안](../concepts/dependency-security.md)에서 다룬다.

## Multi-project와 convention plugin

코드가 커지면 모듈로 나눈다. 바뀐 모듈만 다시 빌드하고, 서로 다른 모듈의 task는 동시에 돌 수 있다.

```kotlin
// settings.gradle.kts
pluginManagement { includeBuild("build-logic") }
rootProject.name = "shop"
include("core", "app")
```

모듈이 늘면 같은 설정이 반복된다. 예전에는 root의 `subprojects { }`에 몰아 적었다. 이 방식은 모듈의 설정이 다른 파일에 숨고 project끼리 얽힌다. 지금은 공통 설정을 직접 만든 plugin에 담는다. 이것이 **convention plugin**이다.[^convention]

```kotlin
// build-logic/src/main/kotlin/shop.java-conventions.gradle.kts
plugins { java }

java { toolchain { languageVersion = JavaLanguageVersion.of(25) } }

tasks.withType<Test>().configureEach { useJUnitPlatform() }
```

```kotlin
// app/build.gradle.kts
plugins {
    application
    id("shop.java-conventions")
}
```

`build-logic/build.gradle.kts`에는 `` plugins { `kotlin-dsl` } `` 한 줄이면 된다. 파일 이름이 그대로 plugin의 ID가 된다.

- **toolchain**은 Gradle을 실행하는 JDK와 별개로 compile과 테스트에 쓸 JDK를 정한다. 사람마다 설치한 JDK가 달라도 결과가 같다.
- 모듈을 잘게 나눈다고 늘 빨라지지 않는다. 모두가 의존하는 `common` 모듈 하나가 자주 바뀌면 전부 다시 빌드한다.

## 테스트 실행

`java` plugin의 `test` task는 `src/test/java`를 실행한다.[^testing]

```kotlin
tasks.test {
    useJUnitPlatform { excludeTags("slow") }
    maxParallelForks = (Runtime.getRuntime().availableProcessors() / 2).coerceAtLeast(1)
    testLogging { events("failed"); exceptionFormat = TestExceptionFormat.FULL }
}
```

(`TestExceptionFormat`은 `org.gradle.api.tasks.testing.logging`에서 import한다.)

자주 만나는 오류 두 가지는 메시지로 구분한다.

| 메시지 | 원인 |
|---|---|
| `Failed to load JUnit Platform. ...` | `testRuntimeOnly("org.junit.platform:junit-platform-launcher")`가 없다 |
| `There are test sources present ... did not discover any tests` | `useJUnitPlatform()`이 없거나 필터에 걸리는 테스트가 없다 |

- `test`도 task라서 input이 같으면 `UP-TO-DATE`로 건너뛴다. 외부 API나 현재 시각에 기대는 테스트는 이 때문에 결과가 옛것일 수 있다. 다시 돌리려면 `--rerun`을 붙인다.
- `maxParallelForks`는 테스트 class를 여러 process로 나눈다. 같은 포트나 같은 DB를 쓰면 서로 부딪힌다.
- 오래 걸리는 Integration Test는 **JVM Test Suite**로 source set과 task를 나눈다. `test`는 늘 빠르게 유지한다.

테스트 코드 쓰는 법은 [JUnit과 Mockito](junit-mockito.md)에 있다.

## 성능: Daemon, Configuration Cache, parallel

```properties
# gradle.properties
org.gradle.jvmargs=-Xmx2g
org.gradle.caching=true
org.gradle.parallel=true
org.gradle.configuration-cache=true
```

**Daemon**은 빌드가 끝나도 남아 있는 JVM process다. 다음 빌드는 JVM을 새로 띄우지 않는다. JVM 옵션이나 Java 버전이 다르면 Daemon을 하나 더 띄우므로, 컴퓨터가 느려졌다면 `./gradlew --status`로 몇 개인지 본다.[^daemon]

**Configuration Cache**를 켜고 같은 명령을 두 번 실행하면 이렇게 나온다.

```text
(첫 번째)  Configuration cache entry stored.
(두 번째)  Reusing configuration cache.
```

key는 요청한 task와 build script, 그리고 설정하면서 읽은 환경 변수와 파일이다. 그래서 `:app:test`와 `:app:build`는 따로 저장된다.[^cc] 처음 켤 때 문제가 많으면 `--configuration-cache-problems=warn`으로 목록부터 본다.[^ccen]

문제의 대부분은 한 가지다. **`doLast` 안에서 `project`를 쓰는 것.** Execution phase에는 `Project` 객체가 없다. 필요한 값을 밖에서 미리 꺼내 `val`에 담는다.

한 모듈 안의 task는 기본으로 하나씩 돈다. `org.gradle.parallel`은 **다른 project의** task를 함께 돌린다.[^perf] Configuration Cache를 켜면 같은 project 안의 task도 함께 돈다.[^cc]

## 디버깅: dependencies, dependencyInsight, scan

| 궁금한 것 | 명령 |
|---|---|
| 무엇이 들어 있나 | `./gradlew :app:dependencies --configuration runtimeClasspath` |
| 이 버전은 누가 불렀나 | `./gradlew :app:dependencyInsight --dependency guava --configuration runtimeClasspath` |
| 왜 다시 실행했나 | `./gradlew test --info` |
| 무엇이 실행될까 | `./gradlew build --task-graph` |
| 어디가 느린가 | `./gradlew build --profile` |
| 캐시를 의심할 때 | `./gradlew test --rerun-tasks` |

`dependencyInsight`는 이유까지 알려 준다.[^viewdeps]

```text
com.google.guava:guava:25.1-android
   Selection reasons:
      - By conflict resolution: between versions 25.1-android and 20.0
(줄인 출력)
```

`--info`는 실행한 이유를 알려 준다.

```text
Task ':notice' is not up-to-date because:
  Input property '$1' file /w/lab/message.txt has changed.
```

`--scan`은 전체 기록을 웹에서 보여 주는 **Build Scan**을 만든다. 편하지만 결과가 **Gradle의 외부 서버로 올라간다**.[^scan] task와 모듈 이름, 환경 정보가 들어가므로 회사 규칙부터 확인한다. 밖으로 보내면 안 되면 `--profile`을 쓴다. 결과가 `build/reports/profile`에 HTML로 남는다.

`~/.gradle/caches`를 통째로 지우는 것은 마지막 수단이다. 대부분은 input 선언이 빠진 문제라 지워도 다시 생긴다.

## CI에서 돌리기

CI는 매번 새 컴퓨터라 Daemon과 직전 output이 없다. `~/.gradle`을 저장했다가 복원하는 것이 핵심이다.

```yaml
steps:
  - uses: actions/checkout@v4
  - uses: actions/setup-java@v4
    with: { distribution: temurin, java-version: 25 }
  - uses: gradle/actions/setup-gradle@v6
  - run: ./gradlew build
```

`setup-gradle`은 라이브러리와 Wrapper 배포본, local build cache를 저장하고 복원한다. 저장은 default branch에 push했을 때만 하고, 다른 브랜치는 읽기만 한다.[^gha]

- v6의 기본 `cache-provider`는 `enhanced`다. **공개 저장소에서는 무료지만 오픈 소스가 아니다.** 비공개 저장소라면 조건을 확인하고, 아니면 `cache-provider: basic`을 적는다.[^gha]
- `clean`을 붙이지 않는다. CI는 이미 비어 있다.
- Configuration Cache 항목에는 비밀 값이 들어갈 수 있다. CI에서 저장하려면 `cache-encryption-key`를 준다.
- remote build cache에는 CI만 쓰게 한다. 개발자 컴퓨터에서 만든 output이 섞이면 원인을 찾기 어렵다.

workflow 쓰는 법은 [GitHub Actions](github-actions.md)에 있다.

## Maven과 비교, 버전 업그레이드

| | Gradle | Maven |
|---|---|---|
| 설정 | Kotlin이나 Groovy 코드 | XML(`pom.xml`) |
| 실행 단위 | task graph | 정해진 순서의 lifecycle phase[^mvnlife] |
| 건너뛰기 | task마다 input과 output을 비교 | plugin마다 다르다 |
| version conflict | 가장 높은 버전 | 가장 가까운 선언. 거리가 같으면 먼저 적힌 것[^mvndep] |
| 내부 dependency 숨기기 | `implementation`과 `api` | `compile` scope는 전달된다 |
| 장점 | 빠르고 자유롭다 | 단순하고 어느 프로젝트나 비슷하다 |

Maven의 `mvn package`는 `package`까지의 모든 phase를 순서대로 실행한다. Gradle은 필요한 task만 골라 실행한다.

옮기지 않아도 되는 경우가 많다. 모듈이 적고 특별한 단계가 없으면 Maven이 읽기 쉽다. 모듈이 많고 빌드가 느리거나, 코드 생성처럼 직접 만든 단계가 있으면 Gradle이 낫다. 자유로운 만큼 아무도 이해하지 못하는 build script가 되기도 쉽다.

옮긴다면 `gradle init`이 `pom.xml`을 읽어 초안을 만들어 준다. 두 빌드를 함께 두고 결과물의 dependency 목록을 비교한다.[^frommvn] 규칙이 달라서 **같은 선언이라도 고른 버전이 다를 수 있다**.

Gradle 버전은 9.0부터 SemVer를 따른다. 지난 major의 마지막 minor에는 중요한 수정과 보안 수정이 나온다.[^life]

| 넘어갈 때 | 꼭 바뀌는 것 |
|---|---|
| 8 → 9 | 실행에 JVM 17 이상, Kotlin 2.2와 Groovy 4, jar의 파일 순서와 시각이 고정됨[^rn90] |
| 9 → 10 | Configuration Cache가 기본이 된다[^cc] |

순서는 이렇다.

1. 지금 major의 **마지막 minor**로 먼저 올린다.
2. `./gradlew build --warning-mode all`로 deprecated 경고를 모두 본다.
3. 경고를 낸 plugin부터 올린다.
4. 경고가 없어지면 다음 major로 간다.

Gradle은 17 이상으로 실행해도 코드는 Java 8용으로도 compile할 수 있다. toolchain으로 JDK를 따로 정하면 된다.[^compat]

## 더 깊이

- **Artifact Transform과 variant**: 같은 라이브러리에서 용도에 맞는 파일을 고르고 변환한다. [공식 문서](https://docs.gradle.org/current/userguide/variant_attributes.html)
- **Capabilities**: 이름은 다르지만 같은 일을 하는 라이브러리 둘이 함께 들어오는 것을 막는다. [공식 문서](https://docs.gradle.org/current/userguide/component_capabilities.html)
- **Composite Build**: 별도 저장소의 라이브러리를 고치면서 바로 써 본다. [공식 문서](https://docs.gradle.org/current/userguide/composite_builds.html)
- **maven-publish**: 만든 라이브러리를 Maven 저장소에 올린다. [공식 문서](https://docs.gradle.org/current/userguide/publishing_maven.html)
- **Custom task class와 Worker API**: 큰 파일 묶음을 나눠 처리하는 task를 만든다. [공식 문서](https://docs.gradle.org/current/userguide/custom_tasks.html)
- **Java 말고 다른 언어**: Kotlin, Android, C++, Swift도 빌드한다. [공식 문서](https://docs.gradle.org/current/userguide/plugin_reference.html)
- **Best Practices**: Gradle이 직접 정리한 권장 방식 모음이다. [공식 문서](https://docs.gradle.org/current/userguide/best_practices.html)

# 면접 질문

## Gradle은 왜 Maven보다 빠르다고 하나요?

할 일을 건너뛰기 때문이다. task마다 input과 output의 hash를 기억하고, 그대로면 실행하지 않는다.[^incremental] Build Cache를 켜면 다른 브랜치나 CI에서 만든 output도 가져온다.[^buildcache] JVM을 띄워 두는 Daemon, 모듈을 함께 돌리는 parallel도 있다.

조건이 있다. task가 input을 빠짐없이 선언해야 한다. 그리고 처음부터 전부 빌드하면 차이가 크지 않을 수 있다. (추론) 그래서 CI에서는 cache를 복원하는 설정이 중요하다.

## implementation과 api는 무엇이 다른가요?

나를 쓰는 모듈의 **compile classpath에 전달되느냐**가 다르다. `implementation`은 전달되지 않고 `api`는 전달된다. 실행할 때는 둘 다 들어간다.[^javalib]

기본은 `implementation`이다. 다른 모듈이 내부 라이브러리에 우연히 기대는 것을 막고, 그 라이브러리가 바뀌어도 다시 compile할 범위가 줄어든다. public method의 parameter나 반환값에 그 라이브러리의 타입이 나오면 `api`를 쓴다.

## 라이브러리 버전이 충돌하면 어떻게 하나요?

먼저 규칙을 말한다. Gradle은 요청된 버전 중 가장 높은 것을 고른다.[^graph] 그래서 충돌은 빌드 오류가 아니라 실행 중의 `NoSuchMethodError`로 드러나는 일이 많다.

`dependencyInsight`로 누가 어떤 버전을 불렀는지 본다. 한 세트로 나오는 라이브러리면 BOM으로 맞춘다. transitive dependency 하나만 올리면 되면 `constraints`를 쓴다. 내려야 할 때만 `strictly`를 쓰고, 끌어오는 쪽을 올릴 수 있는지 먼저 확인한다.

## 코드를 고쳤는데 빌드 결과가 그대로입니다. 어떻게 하나요?

`clean`부터 하지 않고 왜 건너뛰었는지 본다. `--info`에 UP-TO-DATE로 판단한 근거가 나온다. 고친 파일이 그 task의 **input으로 선언돼 있는지** 확인한다. 직접 만든 task나 `lombok.config` 같은 설정 파일에서 자주 빠진다.

`--rerun-tasks`로 결과가 달라지면 선언이 빠진 것이 맞다. `inputs.file(...)`로 선언하면 끝난다. `clean`으로 넘기면 remote build cache를 쓰는 순간 틀린 output이 다른 사람에게까지 간다.

## build script의 코드는 언제 실행되나요?

Initialization phase에 `settings.gradle.kts`, Configuration phase에 모든 project의 `build.gradle.kts`, Execution phase에 필요한 task의 action이 실행된다.[^lifecycle]

그래서 `build.gradle.kts` 바깥쪽에 무거운 코드를 두면 어떤 task를 실행하든 느려진다. 무거운 일은 `doLast`에 넣고, task는 `tasks.register`로 등록해 필요할 때만 설정되게 한다. Configuration Cache를 켜면 script가 그대로일 때 Configuration phase를 건너뛴다.

## 멀티 모듈로 나누면 무엇이 좋고 무엇이 나쁜가요?

바뀐 모듈과 그것에 의존하는 모듈만 다시 빌드한다. 서로 의존하지 않는 모듈은 함께 돌릴 수 있다. 모듈 경계를 compiler가 지켜 주므로, 의존하면 안 되는 쪽을 import하면 바로 오류가 난다.

대신 설정이 늘고, 무엇을 어느 모듈에 둘지 계속 정해야 한다. 공통 설정은 convention plugin으로 모은다. 모두가 쓰는 `common` 모듈이 커지면 이득이 사라지므로 작게 유지한다.

# 최신 동향

- **Gradle 9**: 2025년 7월 31일에 나왔다. 실행에 JVM 17 이상이 필요하고, Configuration Cache가 권장 방식이 됐다. jar를 다시 만들어도 byte까지 같다.[^rn90] Configuration Cache는 Gradle 10에서 기본으로 켜질 예정이다.[^cc]
- **`--task-graph`**: 2025년 9월의 9.1에 들어왔다. 실행하지 않고 task의 의존 관계를 tree로 보여 준다.[^rn91]
- **Isolated Projects**: 2026년 8월의 9.7에서 incubating이 됐다. project끼리 서로의 설정을 건드리지 못하게 막고, 그 대신 여러 project를 동시에 설정한다.[^rn97] root의 `subprojects { }`에 몰아 적은 빌드는 convention plugin으로 옮겨 두면 준비가 된다. (추론)
- **JDK 27 지원**: 2026년 9월의 9.8부터 JDK 27로 Gradle을 실행할 수 있다.[^rn98] 부모 project의 property를 이름만으로 찾아 쓰는 방식은 9.6에서 deprecated가 됐다.[^rn96] 최신은 9.9.4다.[^releases]

# 이어지는 레슨

## 먼저

- [Java](java.md): compile된 class 파일이 JVM에서 도는 방법

## 다음

- [Spring Boot](spring-boot.md): Gradle plugin으로 실행할 수 있는 jar를 만드는 프레임워크
- [JUnit과 Mockito](junit-mockito.md): `test` task가 실행하는 것
- [Lombok과 Jackson](lombok-jackson.md): `annotationProcessor`가 필요한 이유
- [GitHub Actions](github-actions.md): 빌드를 자동으로 돌리는 곳
- [의존성 보안](../concepts/dependency-security.md): transitive dependency의 취약점을 다루는 방법

[^wrapper]: Gradle: Gradle Wrapper
[^lifecycle]: Gradle: Build Lifecycle
[^avoid]: Gradle: Task Configuration Avoidance
[^incremental]: Gradle: Incremental build
[^buildcache]: Gradle: Build Cache
[^javaplugin]: Gradle: The Java Plugin
[^javalib]: Gradle: The Java Library Plugin
[^graph]: Gradle: Graph Resolution
[^versions]: Gradle: Declaring Versions and Ranges
[^platforms]: Gradle: Platforms
[^catalog]: Gradle: Version Catalogs
[^locking]: Gradle: Locking Versions
[^secdep]: Gradle: Securing Dependencies
[^viewdeps]: Gradle: Viewing Dependencies
[^cc]: Gradle: Configuration Cache
[^ccen]: Gradle: Enabling the Configuration Cache
[^perf]: Gradle: Improve the Performance of Gradle Builds
[^daemon]: Gradle: Gradle Daemon
[^env]: Gradle: Build Configuration
[^testing]: Gradle: Testing in Java & JVM projects
[^convention]: Gradle: Sharing Build Logic Between Subprojects
[^bpgen]: Gradle: General Best Practices
[^bpdep]: Gradle: Best Practices for Dependencies
[^bpperf]: Gradle: Best Practices for Performance
[^kdsl]: Gradle: Kotlin DSL Primer
[^scan]: Gradle: Build Scan
[^gha]: Gradle: Executing Gradle builds on GitHub Actions
[^compat]: Gradle: Compatibility Matrix
[^life]: Gradle: Feature Lifecycle
[^frommvn]: Gradle: Migrating Builds From Apache Maven
[^mvndep]: Maven: Introduction to the Dependency Mechanism
[^mvnlife]: Maven: Introduction to the Build Lifecycle
[^rn90]: Gradle 9.0.0 Release Notes
[^rn91]: Gradle 9.1.0 Release Notes
[^rn96]: Gradle 9.6.0 Release Notes
[^rn97]: Gradle 9.7.0 Release Notes
[^rn98]: Gradle 9.8.0 Release Notes
[^releases]: Gradle: Releases
