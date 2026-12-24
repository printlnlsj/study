---
type: Entity
title: Java
description: 자바 코드가 JVM에서 도는 방법부터 스택과 힙, GC, 컨테이너 메모리, 스레드와 가상 스레드까지 서버 개발자가 알아야 할 속.
tags: [java, jvm, backend, concurrency]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: java.lesson.json
sources:
  - id: hotspot
    resource: https://docs.oracle.com/en/java/javase/25/vm/java-hotspot-virtual-machine-performance-enhancements.html
    title: "Oracle: HotSpot VM Performance Enhancements"
  - id: jvms
    resource: https://docs.oracle.com/javase/specs/jvms/se25/html/jvms-2.html
    title: "JVM Specification SE 25, Chapter 2"
  - id: gc
    resource: https://docs.oracle.com/en/java/javase/25/gctuning/garbage-collector-implementation.html
    title: "Oracle: Garbage Collector Implementation"
  - id: g1
    resource: https://docs.oracle.com/en/java/javase/25/gctuning/garbage-first-g1-garbage-collector1.html
    title: "Oracle: Garbage-First (G1) Garbage Collector"
  - id: zgc
    resource: https://docs.oracle.com/en/java/javase/25/gctuning/z-garbage-collector1.html
    title: "Oracle: The Z Garbage Collector"
  - id: leak
    resource: https://docs.oracle.com/en/java/javase/25/troubleshoot/troubleshooting-memory-leaks.html
    title: "Oracle: Troubleshooting Memory Leaks"
  - id: nmt
    resource: https://docs.oracle.com/en/java/javase/25/troubleshoot/diagnostic-tools.html
    title: "Oracle: Diagnostic Tools (Native Memory Tracking)"
  - id: java-opt
    resource: https://docs.oracle.com/en/java/javase/27/docs/specs/man/java.html
    title: "Oracle: The java Command"
  - id: tomcat
    resource: https://tomcat.apache.org/tomcat-11.0-doc/config/http.html
    title: "Apache Tomcat 11: The HTTP Connector"
  - id: jep444
    resource: https://openjdk.org/jeps/444
    title: "JEP 444: Virtual Threads"
  - id: jep491
    resource: https://openjdk.org/jeps/491
    title: "JEP 491: Synchronize Virtual Threads without Pinning"
  - id: jep441
    resource: https://openjdk.org/jeps/441
    title: "JEP 441: Pattern Matching for switch"
  - id: jep523
    resource: https://openjdk.org/jeps/523
    title: "JEP 523: Make G1 the Default Garbage Collector in All Environments"
  - id: jep534
    resource: https://openjdk.org/jeps/534
    title: "JEP 534: Compact Object Headers by Default"
  - id: jep519
    resource: https://openjdk.org/jeps/519
    title: "JEP 519: Compact Object Headers"
  - id: jep483
    resource: https://openjdk.org/jeps/483
    title: "JEP 483: Ahead-of-Time Class Loading & Linking"
  - id: jep514
    resource: https://openjdk.org/jeps/514
    title: "JEP 514: Ahead-of-Time Command-Line Ergonomics"
  - id: boot-vt
    resource: https://docs.spring.io/spring-boot/reference/features/spring-application.html
    title: "Spring Boot: SpringApplication (Virtual threads)"
  - id: boot-req
    resource: https://docs.spring.io/spring-boot/system-requirements.html
    title: "Spring Boot: System Requirements"
  - id: scopes
    resource: https://docs.spring.io/spring-framework/reference/core/beans/factory-scopes.html
    title: "Spring Framework: Bean Scopes"
  - id: interfere
    resource: https://docs.oracle.com/javase/tutorial/essential/concurrency/interfere.html
    title: "Java Tutorials: Thread Interference"
  - id: optional
    resource: https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/Optional.html
    title: "Java SE 25 API: Optional"
  - id: roadmap
    resource: https://www.oracle.com/java/technologies/java-se-support-roadmap.html
    title: "Oracle: Java SE Support Roadmap"
  - id: jdk27
    resource: https://openjdk.org/projects/jdk/27/
    title: "OpenJDK: JDK 27"
---

# 한 줄 정의

한 번 컴파일한 바이트코드를 JVM이 어느 컴퓨터에서나 실행하고, 자주 쓰는 곳은 기계어로 바꿔 빠르게 하고, 안 쓰는 객체는 알아서 치워 주는 언어이자 실행 환경이다.

# 핵심 용어

- **JVM(Java Virtual Machine)**: 바이트코드를 실행하는 가상의 컴퓨터.
- **JIT(Just-In-Time) 컴파일**: 자주 불리는 코드를 실행 중에 기계어로 바꾸는 일.
- **스택(Stack)과 힙(Heap)**: 스레드마다 따로인 공간과 모두가 함께 쓰는 객체 공간.
- **가비지 컬렉션(Garbage Collection, GC)**: 아무도 가리키지 않는 객체를 치우는 일.
- **가상 스레드(Virtual Thread)**: 기다리는 동안 실제 스레드를 비켜 주는 가벼운 스레드.
- **경쟁 상태(Race Condition)**: 실행 순서에 따라 결과가 달라지는 상태.
- **LTS(Long-Term Support)**: 오래 지원하는 버전.

# 외워둘 숫자

- 힙의 기본 최대 크기: 물리 메모리의 1/4 (컨테이너에서는 컨테이너 한도 기준)[^java-opt]
- G1의 목표 멈춤 시간: 200ms. 보장값은 아니다[^g1]
- ZGC의 목표 멈춤 시간: 1ms 이하[^zgc]
- 톰캣의 기본 최대 스레드: 200개[^tomcat]
- LTS: 17(2021년), 21(2023년), 25(2025년), 다음은 29(2027년 9월 예정)[^roadmap]
- Spring Boot 4의 최소 버전: Java 17[^boot-req]

# 면접 질문

## 자바 애플리케이션이 메모리 문제로 죽었습니다. 어떻게 보나요?

먼저 `OutOfMemoryError`가 로그에 있는지 본다. 있으면 자바가 스스로 알린 것이다. 힙 덤프를 열어 무엇이 가득한지, 누가 붙잡고 있는지 본다. 빼지 않는 `static Map`이나 끝나지 않는 캐시가 흔하다.

없는데 프로세스가 사라졌다면 컨테이너 한도를 넘어 운영체제가 끝냈을 가능성이 크다. `-Xmx`는 힙만 제한한다. 힙을 한도보다 넉넉히 작게 잡고, 힙 밖의 사용량을 네이티브 메모리 추적으로 확인한다.[^nmt]

힙을 늘리는 것은 원인을 본 다음이다. 새고 있다면 늘려도 죽는 날짜만 미뤄진다.

## GC는 어떻게 동작하나요?

쓰이고 있는 것이 분명한 곳(스택의 변수, static 필드)에서 시작해 따라갈 수 있는 객체를 살아 있다고 보고 나머지를 치운다. 객체 대부분은 금방 버려지므로 젊은 영역을 자주 치우고, 살아남은 것만 오래된 영역으로 옮긴다.[^gc]

처리량, 멈춤 시간, 메모리를 서로 바꾸는 일이다. 보통은 G1을 그대로 쓰고, 멈춤이 문제라는 것을 **기록으로 확인한 뒤에** ZGC를 견준다. ZGC는 멈춤이 짧은 대신 CPU와 메모리를 더 쓰는 편이다. (추론)

## 가상 스레드를 쓰면 빨라지나요?

요청 하나가 빨라지지는 않는다. **동시에 맡을 수 있는 요청이 늘어난다.** DB나 외부 API를 기다리는 시간이 길 때 효과가 있고, 계산 위주면 소용없다.[^jep444]

켜고 나면 한도가 옮겨 간다. 스레드 200개가 막아 주던 것이 사라져 DB 연결이나 상대 서버로 몰린다. 동시에 부르는 수를 따로 제한한다. 21에서는 `synchronized` 안에서 기다릴 때 실제 스레드가 붙잡히니 24 이상이 좋다.[^jep491]

## 스프링 빈에 상태를 두면 왜 안 되나요?

기본 빈은 객체가 하나고 여러 스레드가 함께 쓴다. 스프링 문서도 상태가 없으면 싱글턴, 있으면 프로토타입을 권한다.[^scopes] 요청마다 다른 값을 필드에 두면 다른 사용자의 값이 섞인다.

`count++`도 읽기, 더하기, 쓰기 세 동작이라 안전하지 않다. `volatile`은 최신 값을 보게 할 뿐 세 동작을 묶어 주지 않는다. (추론) `AtomicInteger`나 `ConcurrentHashMap.merge`를 쓰고, 서버가 여럿이면 메모리에서 푸는 것 자체를 포기하고 DB에 맡긴다.

## 자바 버전은 어떻게 고르나요?

운영은 LTS를 고른다. 새로 시작하면 25다. 프레임워크가 지원하는 범위를 먼저 확인한다. Spring Boot 4는 17 이상이면 된다.[^boot-req]

올릴 때는 테스트를 새 버전으로 먼저 돌리고, 바이트코드를 만지는 라이브러리부터 올린다. 코드의 새 문법은 나중에 천천히 써도 된다. 실행 환경만 올려도 GC와 시작 속도의 개선을 받는다.

# 최신 동향

- **객체가 작아졌다**: 2026년 9월의 JDK 27부터 압축 객체 헤더가 기본이다.[^jep534] 25에서 정식 옵션이 됐을 때 한 벤치마크는 힙을 22% 덜 썼다.[^jep519]
- **작은 서버에서도 G1**: 27부터 모든 환경의 기본 GC가 G1이다.[^jep523] 그 전에는 CPU가 하나거나 메모리가 1,792MB보다 작으면 Serial GC였다. 작은 컨테이너의 메모리 사용이 달라질 수 있어 확인이 필요하다. (추론)
- **켜지는 시간이 준다**: 2025년 3월의 24에 들어온 AOT 캐시는 예제 앱의 시작을 4.5초에서 2.6초로 줄였다.[^jep483] 25에서 명령이 간단해졌다.[^jep514]
- **가상 스레드의 약점이 풀렸다**: 24부터 `synchronized` 안에서 기다려도 실제 스레드를 붙잡지 않는다.[^jep491] 이 변화가 든 첫 LTS가 25다. 최신 버전은 27이다.[^jdk27]

# 이어지는 레슨

## 먼저

- [요청 한 번의 여정](../concepts/request-journey.md): 서버가 요청을 받는 자리

## 다음

- [커넥션 풀](../concepts/connection-pool.md): 스레드를 늘리면 다음으로 막히는 곳
- [중복 저장 막기](../concepts/duplicate-save.md): 동시 요청을 DB에서 막는 방법
- [Redis](redis.md): 여러 서버가 함께 볼 값을 두는 곳
- [Python](python.md): 같은 "기다림" 문제를 다르게 푸는 언어

[^hotspot]: Oracle: HotSpot VM Performance Enhancements
[^jvms]: JVM Specification SE 25, Chapter 2
[^gc]: Oracle: Garbage Collector Implementation
[^g1]: Oracle: Garbage-First (G1) Garbage Collector
[^zgc]: Oracle: The Z Garbage Collector
[^leak]: Oracle: Troubleshooting Memory Leaks
[^nmt]: Oracle: Diagnostic Tools (Native Memory Tracking)
[^java-opt]: Oracle: The java Command
[^tomcat]: Apache Tomcat 11: The HTTP Connector
[^jep444]: JEP 444: Virtual Threads
[^jep491]: JEP 491: Synchronize Virtual Threads without Pinning
[^jep441]: JEP 441: Pattern Matching for switch
[^jep523]: JEP 523: Make G1 the Default Garbage Collector in All Environments
[^jep534]: JEP 534: Compact Object Headers by Default
[^jep519]: JEP 519: Compact Object Headers
[^jep483]: JEP 483: Ahead-of-Time Class Loading & Linking
[^jep514]: JEP 514: Ahead-of-Time Command-Line Ergonomics
[^boot-vt]: Spring Boot: SpringApplication (Virtual threads)
[^boot-req]: Spring Boot: System Requirements
[^scopes]: Spring Framework: Bean Scopes
[^interfere]: Java Tutorials: Thread Interference
[^optional]: Java SE 25 API: Optional
[^roadmap]: Oracle: Java SE Support Roadmap
[^jdk27]: OpenJDK: JDK 27
