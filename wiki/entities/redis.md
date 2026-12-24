---
type: Entity
title: Redis
description: 여러 서버가 함께 보는 메모리 저장소 Redis의 자료형과 수명, 값이 사라지는 경쟁 상황, 꺼지거나 가득 찼을 때 벌어지는 일.
tags: [redis, cache, database, backend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: redis.lesson.json
sources:
  - id: types
    resource: https://redis.io/docs/latest/develop/data-types/
    title: "Redis: Data types"
  - id: set
    resource: https://redis.io/docs/latest/commands/set/
    title: "Redis: SET"
  - id: incr
    resource: https://redis.io/docs/latest/commands/incr/
    title: "Redis: INCR"
  - id: tx
    resource: https://redis.io/docs/latest/develop/using-commands/transactions/
    title: "Redis: Transactions"
  - id: lua
    resource: https://redis.io/docs/latest/develop/programmability/eval-intro/
    title: "Redis: Scripting with Lua"
  - id: latency
    resource: https://redis.io/docs/latest/operate/oss_and_stack/management/optimization/latency/
    title: "Redis: Diagnosing latency issues"
  - id: keys
    resource: https://redis.io/docs/latest/commands/keys/
    title: "Redis: KEYS"
  - id: unlink
    resource: https://redis.io/docs/latest/commands/unlink/
    title: "Redis: UNLINK"
  - id: persist
    resource: https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/
    title: "Redis: Persistence"
  - id: conf
    resource: https://raw.githubusercontent.com/redis/redis/8.12.2/redis.conf
    title: "Redis 8.12.2 redis.conf"
  - id: evict
    resource: https://redis.io/docs/latest/develop/reference/eviction/
    title: "Redis: Key eviction"
  - id: repl
    resource: https://redis.io/docs/latest/operate/oss_and_stack/management/replication/
    title: "Redis: Replication"
  - id: sentinel
    resource: https://redis.io/docs/latest/operate/oss_and_stack/management/sentinel/
    title: "Redis: High availability with Sentinel"
  - id: cluster
    resource: https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/
    title: "Redis: Cluster specification"
  - id: lock
    resource: https://redis.io/docs/latest/develop/clients/patterns/distributed-locks/
    title: "Redis: Distributed locks"
  - id: agpl
    resource: https://redis.io/blog/agplv3/
    title: "Redis: Redis is now available under the AGPLv3"
  - id: increx
    resource: https://redis.io/docs/latest/commands/increx/
    title: "Redis: INCREX"
  - id: releases
    resource: https://github.com/redis/redis/releases
    title: "Redis: GitHub releases"
  - id: valkey
    resource: https://www.linuxfoundation.org/press/linux-foundation-launches-open-source-valkey-community
    title: "Linux Foundation: Valkey 발표"
  - id: valkey-dl
    resource: https://valkey.io/download/
    title: "Valkey: Download"
---

# 한 줄 정의

값을 메모리에 두고 여러 서버가 네트워크로 함께 쓰는 저장소로, 캐시, 횟수 세기, 세션, 순위표처럼 빠르고 잃어도 다시 만들 수 있는 값을 맡긴다.

# 핵심 용어

- **캐시 어사이드(Cache-Aside)**: 먼저 캐시에 묻고, 없으면 DB에서 읽어 캐시에 넣는 방식.
- **TTL(Time To Live)**: 키의 수명. 지나면 저절로 사라진다.
- **원자적(Atomic)**: 중간에 다른 일이 끼어들 수 없는 성질. 명령 하나는 원자적이다.
- **갱신 분실(Lost Update)**: 둘이 같은 옛 값을 읽고 차례로 써서 먼저 쓴 것이 사라지는 일.
- **RDB와 AOF**: 전체를 가끔 찍는 저장과, 쓰기를 차례로 적는 저장.
- **축출(Eviction)**: 메모리가 가득 찼을 때 정책에 따라 키를 버리는 일.

# 외워둘 숫자

- 메모리 한도 `maxmemory` 기본값: 0, 64비트에서는 제한 없음[^evict]
- 가득 찼을 때의 기본 정책: `noeviction`(새로 쓰면 오류, 읽기는 정상)[^evict]
- RDB 기본 저장 조건: 1시간에 1건, 5분에 100건, 1분에 10,000건이 바뀌면[^conf]
- AOF: 기본은 꺼짐. 켜면 1초마다 디스크에 확정(`everysec`)[^conf]
- Cluster의 칸(슬롯) 수: 16,384개[^cluster]
- Sentinel 최소 대수: 3대[^sentinel]

# 면접 질문

## Redis는 왜 빠른가요? 한 줄로 처리하는데 괜찮나요?

디스크 대신 메모리를 읽고, 명령 하나하나가 짧다. 한 줄로 처리하니 잠금을 다투는 비용도 없다.

단점도 거기서 나온다. 긴 명령 하나가 뒤의 모두를 세운다.[^latency] 그래서 운영에서 `KEYS`를 쓰지 않고 `SCAN`으로 나눠 훑는다. 커다란 값 하나를 통째로 읽고 쓰는 일도 피한다. 네트워크 입출력을 여러 스레드로 돌리는 설정이 있지만 기본은 꺼져 있다.[^conf]

## 캐시에 있는 값이 DB와 달라지면 어떻게 하나요?

DB를 고친 뒤 캐시를 **지운다**. 새 값을 써 넣는 것보다 안전하다. 두 요청이 순서가 뒤바뀌어 옛 값을 써 넣는 일이 줄기 때문이다.

그래도 틈은 남는다. DB는 고쳤는데 캐시를 지우기 전에 서버가 죽을 수 있다. 그래서 모든 키에 수명을 둬서 틀린 값이 오래 살지 못하게 한다. 1초도 틀리면 안 되는 값은 캐시하지 않는다.

## 동시에 두 요청이 같은 값을 고치면요?

읽어 와서 고치고 다시 쓰면 하나가 사라진다. 고치는 일을 Redis 안에서 끝내는 명령을 쓴다. 횟수는 `INCR`, 목록은 `RPUSH`다.

여러 명령이 필요하면 Lua 스크립트로 묶는다. 스크립트가 도는 동안 다른 명령은 끼어들지 못한다. 대신 그동안 서버 전체가 기다리므로 짧게 쓴다.[^lua] `MULTI`는 묶어서 실행하지만 **되돌리기는 없다**.[^tx]

## Redis로 분산 락을 만들 때 무엇을 조심하나요?

`SET 이름 무작위값 NX PX 30000` 한 명령으로 잡는다. 없을 때만 넣고 30초 뒤 저절로 풀린다. 수명이 없으면 잡은 서버가 죽었을 때 영영 안 풀린다.

풀 때는 **내가 넣은 값인지 확인하고** 지운다. 그냥 지우면, 내 시간이 지난 뒤 다른 서버가 잡은 락을 풀어 버린다.[^lock]

일이 30초를 넘기면 둘이 동시에 일할 수 있다. 돈이 걸린 일은 락만 믿지 않고 DB의 유니크 인덱스로 한 번 더 막는다.

## Redis가 꺼지면 서비스는 어떻게 되나요?

용도에 따라 다르다. 캐시였다면 DB에서 읽으면 된다. 다만 요청이 한꺼번에 DB로 몰리므로 함께 무너지지 않게 연결 시간 제한을 짧게 두고 동시 요청 수를 막는다.

세션이었다면 모두 로그아웃된다. 저장을 켜고 복제본을 둔다. 복제는 기본이 비동기라 넘어가는 순간의 쓰기는 잃을 수 있다.[^repl] 그래서 잃으면 안 되는 원본은 DB에 둔다.

# 최신 동향

- **다시 오픈 소스 라이선스를 넣었다**: 2025년 5월의 Redis 8부터 AGPLv3를 고를 수 있다.[^agpl] 2024년의 라이선스 변경 때 갈라져 나온 Valkey(BSD)도 계속 나온다.[^valkey] 2026년 12월 기준 최신은 Redis 8.12.2, Valkey 9.2.2다.[^releases][^valkey-dl] 클라우드의 "Redis 호환" 서비스가 어느 쪽인지 확인한다.
- **요청 제한을 한 명령으로**: 2026년 5월의 8.8에 들어온 `INCREX`는 증가와 만료를 한 번에 처리한다.[^increx] `INCR`와 `EXPIRE` 사이의 틈을 스크립트 없이 없앤다.
- **더 작은 단위의 수명**: 2026년 11월의 8.12는 Set의 원소마다 수명을 줄 수 있게 했다.[^releases]

# 이어지는 레슨

## 먼저

- [요청 한 번의 여정](../concepts/request-journey.md): 캐시가 서버와 DB 사이 어디에 있는지

## 다음

- [캐싱](../concepts/caching.md): 무엇을 얼마나 오래 기억할지 정하는 방법
- [중복 저장 막기](../concepts/duplicate-save.md): 락만 믿지 않고 DB로 한 번 더 막는 방법
- [Python](python.md): 프로세스마다 따로인 전역 변수를 Redis로 옮기는 이유
- [Java](java.md): 하나뿐인 객체의 필드가 위험한 이유

[^types]: Redis: Data types
[^set]: Redis: SET
[^incr]: Redis: INCR
[^tx]: Redis: Transactions
[^lua]: Redis: Scripting with Lua
[^latency]: Redis: Diagnosing latency issues
[^keys]: Redis: KEYS
[^unlink]: Redis: UNLINK
[^persist]: Redis: Persistence
[^conf]: Redis 8.12.2 redis.conf
[^evict]: Redis: Key eviction
[^repl]: Redis: Replication
[^sentinel]: Redis: High availability with Sentinel
[^cluster]: Redis: Cluster specification
[^lock]: Redis: Distributed locks
[^agpl]: Redis: Redis is now available under the AGPLv3
[^increx]: Redis: INCREX
[^releases]: Redis: GitHub releases
[^valkey]: Linux Foundation: Valkey 발표
[^valkey-dl]: Valkey: Download
