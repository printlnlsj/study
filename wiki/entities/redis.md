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
  - id: docker
    resource: https://redis.io/docs/latest/operate/oss_and_stack/install/install-stack/docker/
    title: "Redis: Run Redis on Docker"
  - id: py
    resource: https://redis.io/docs/latest/develop/clients/redis-py/
    title: "Redis: redis-py guide"
  - id: pypipe
    resource: https://redis.io/docs/latest/develop/clients/redis-py/transpipe/
    title: "Redis: redis-py Pipelines and transactions"
  - id: cli
    resource: https://redis.io/docs/latest/develop/tools/cli/
    title: "Redis: Redis CLI"
  - id: pipe
    resource: https://redis.io/docs/latest/develop/using-commands/pipelining/
    title: "Redis: Pipelining"
  - id: prog
    resource: https://redis.io/docs/latest/develop/programmability/
    title: "Redis: Redis programmability"
  - id: pubsub
    resource: https://redis.io/docs/latest/develop/pubsub/
    title: "Redis: Pub/Sub"
  - id: stream
    resource: https://redis.io/docs/latest/develop/data-types/streams/
    title: "Redis: Streams"
  - id: pool
    resource: https://redis.io/docs/latest/develop/clients/pools-and-muxing/
    title: "Redis: Connection pools and multiplexing"
  - id: scaling
    resource: https://redis.io/docs/latest/operate/oss_and_stack/management/scaling/
    title: "Redis: Scale with Redis Cluster"
  - id: mem
    resource: https://redis.io/docs/latest/operate/oss_and_stack/management/optimization/memory-optimization/
    title: "Redis: Memory optimization"
  - id: sec
    resource: https://redis.io/docs/latest/operate/oss_and_stack/management/security/
    title: "Redis: Security"
  - id: acl
    resource: https://redis.io/docs/latest/operate/oss_and_stack/management/security/acl/
    title: "Redis: ACL"
  - id: info
    resource: https://redis.io/docs/latest/commands/info/
    title: "Redis: INFO"
  - id: slowlog
    resource: https://redis.io/docs/latest/commands/slowlog-get/
    title: "Redis: SLOWLOG GET"
  - id: monitor
    resource: https://redis.io/docs/latest/commands/monitor/
    title: "Redis: MONITOR"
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

# 전체 정리

## 시작하기: 띄우고 말 걸기

내 컴퓨터에서는 컨테이너로 띄우고 `redis-cli`로 말을 거는 것이 가장 빠르다.[^docker]

```bash
docker run -d --name redis -p 127.0.0.1:6379:6379 redis:8
docker exec -it redis redis-cli
```

```text
127.0.0.1:6379> SET product:1 keyboard EX 60
OK
127.0.0.1:6379> GET product:1
"keyboard"
127.0.0.1:6379> TTL product:1
(integer) 60
```

`EX 60`은 60초 뒤에 지우라는 뜻이다. 앞에 `127.0.0.1:`을 붙여 포트를 열면 내 컴퓨터에서만 들어올 수 있다.

Python에서는 `redis-py`를 쓴다. 답은 기본이 바이트라서, 문자열로 받으려면 `decode_responses=True`를 켠다.[^py]

```python
import redis

r = redis.Redis(host="localhost", port=6379, decode_responses=True)
r.set("product:1", "keyboard", ex=60)
print(r.get("product:1"))  # keyboard
```

## 자료형 전체: 하려는 일로 고르기

자료형을 고르는 기준은 "값을 꺼내서 고치지 않고, Redis 안에서 한 번에 끝낼 수 있는가"다.[^types]

| 하려는 일 | 자료형 | 대표 명령 |
|---|---|---|
| 값 하나 기억, 횟수 세기 | String | `SET` `GET` `INCR` |
| 항목이 여러 개인 물건 하나 | Hash | `HSET` `HINCRBY` `HGETALL` |
| 순서대로 쌓기, 간단한 대기열 | List | `RPUSH` `LPOP` `BLPOP` |
| 겹치지 않게 모으기, 들어 있는지 확인 | Set | `SADD` `SISMEMBER` |
| 점수로 줄 세우기, 순위표 | Sorted Set | `ZADD` `ZREVRANGE` |
| 여러 일꾼이 나눠 처리하는 기록 | Stream | `XADD` `XREADGROUP` `XACK` |
| 가까운 곳 찾기 | Geospatial | `GEOADD` `GEOSEARCH` |
| 출석처럼 예/아니오를 아주 작게 | Bitmap | `SETBIT` `BITCOUNT` |
| 겹치지 않는 방문자 수를 대략 | HyperLogLog | `PFADD` `PFCOUNT` |
| "본 적 있나"를 대략 | Bloom filter | `BF.ADD` `BF.EXISTS` |
| 문서의 일부만 읽고 고치기 | JSON | `JSON.SET` `JSON.GET` |
| 시간에 따른 측정값 | Time series | `TS.ADD` `TS.RANGE` |
| 뜻이 비슷한 것 찾기 | Vector set | `VADD` `VSIM` |

장바구니와 순위표는 이렇게 끝난다.

```text
> HSET cart:7 sku1 2 sku2 1
(integer) 2
> HINCRBY cart:7 sku1 1
(integer) 3
> ZADD rank 120 a 95 b 300 c
(integer) 3
> ZREVRANGE rank 0 1 WITHSCORES
1) "c"
2) "300"
3) "a"
4) "120"
```

HyperLogLog와 Bloom filter는 **틀릴 수 있는 대신 아주 작다**. 정산처럼 정확해야 하는 수에는 Set이나 DB를 쓴다.

## 키 이름과 수명

키 이름은 `종류:번호:속성`처럼 콜론으로 나누는 관례를 쓴다. `user:123:cart`처럼 적으면 누가 봐도 무엇인지 안다. Redis가 콜론을 특별하게 다루는 것은 아니다.

수명에서 자주 놓치는 것은 **`SET`으로 덮어쓰면 남은 수명이 지워진다**는 점이다.[^set]

```text
> SET s 1 EX 60
OK
> SET s 2
OK
> TTL s
(integer) -1
```

`-1`은 수명 없음, `-2`는 키 없음이다. 남은 수명을 지키려면 `SET s 2 KEEPTTL`을 쓴다.

- 같은 시각에 만든 키는 같은 시각에 사라진다. 요청이 한꺼번에 DB로 몰리지 않게 수명에 몇 초씩 무작위 값을 더한다.
- 큰 값은 `DEL` 대신 `UNLINK`로 지운다. 이름만 바로 떼고 메모리는 뒤에서 치운다.[^unlink]
- 전체 키를 훑을 때는 `KEYS` 대신 `SCAN`을 쓴다. 명령줄에서는 `redis-cli --scan --pattern 'cart:*'`이다.[^cli]

## 여러 명령을 한 번에: 파이프라인, 트랜잭션, 스크립트

셋은 이름이 비슷해서 헷갈리지만 푸는 문제가 다르다.

| 방법 | 푸는 문제 | 다른 명령이 끼어드나 |
|---|---|---|
| 파이프라인 | 왕복이 많아서 느리다 | 끼어들 수 있다 |
| `MULTI` / `EXEC` | 한 묶음으로 실행하고 싶다 | 못 끼어든다 |
| `WATCH` + `MULTI` | 읽은 값이 그대로일 때만 쓰고 싶다 | 값이 바뀌었으면 실행 자체가 취소된다 |
| Lua 스크립트, 함수 | 읽은 값을 보고 판단해서 쓰고 싶다 | 못 끼어든다 |

**파이프라인(Pipelining)**은 답을 기다리지 않고 명령을 이어 보낸다. 왕복이 1ms인 곳에서 1,000번을 하나씩 보내면 기다리는 시간만 1초다. 묶어 보내면 왕복은 한 번이다. 대신 서버가 답을 메모리에 쌓으므로 1만 개 정도씩 끊어 보낸다.[^pipe]

```python
with r.pipeline(transaction=False) as p:
    for i in ids:
        p.get(f"product:{i}")
    rows = p.execute()
```

`redis-py`의 `pipeline()`은 기본이 `MULTI`로 감싸는 것이라, 왕복만 줄이고 싶으면 `transaction=False`를 준다.[^pypipe]

**트랜잭션은 되돌리지 않는다.** 가운데 명령이 실패해도 나머지는 실행된다.[^tx]

```text
> MULTI
> SET a x
> INCR a
> SET b y
> EXEC
1) OK
2) (error) ERR value is not an integer or out of range
3) OK
```

Redis 7부터는 스크립트를 서버에 이름 붙여 올려 두는 **함수(Redis Functions)**도 있다.[^prog]

## 소식 전하기: Pub/Sub와 Stream

**Pub/Sub**은 지금 듣고 있는 사람에게만 말한다. 전달은 많아야 한 번(at-most-once)이다. 듣는 쪽이 잠깐 끊긴 사이의 말은 사라진다.[^pubsub] 화면 새로고침 알림처럼 놓쳐도 되는 소식에 쓴다.

**Stream**은 말을 기록으로 남긴다. **소비자 그룹(Consumer Group)**을 만들면 여러 일꾼이 겹치지 않게 나눠 가져가고, 끝냈다고 `XACK`를 보낼 때까지 "처리 중" 목록에 남는다.[^stream]

```text
> XGROUP CREATE orders pay $ MKSTREAM
OK
> XADD orders * id 100
"1798101748000-0"
> XREADGROUP GROUP pay w1 COUNT 1 STREAMS orders >
(w1이 주문 100을 받는다)
> XACK orders pay 1798101748000-0
(integer) 1
```

- 일꾼이 `XACK` 전에 죽으면 `XAUTOCLAIM`으로 다른 일꾼이 넘겨받는다. 그래서 **같은 일이 두 번 올 수 있다**. 처리하는 쪽을 두 번 해도 괜찮게 만든다.
- 기록은 저절로 줄지 않는다. `XADD orders MAXLEN ~ 100000 * ...`처럼 길이를 묶는다.
- 메모리에 쌓이므로 며칠치를 오래 보관하는 일은 Kafka 같은 전용 도구가 낫다.

## 애플리케이션에서 연결하기

연결을 새로 맺는 비용이 명령 하나보다 비싸다. 그래서 두 가지 방법으로 연결을 다시 쓴다.[^pool]

- **연결 풀(Connection Pool)**: 미리 열어 둔 연결을 빌려 쓰고 돌려준다. `redis-py`, Jedis가 쓴다.
- **다중화(Multiplexing)**: 연결 하나에 여러 요청을 섞어 보낸다. Lettuce가 쓴다.

지켜야 할 것은 세 가지다.

1. 요청마다 클라이언트를 만들지 않는다. 앱이 켜질 때 하나 만들어 함께 쓴다.
2. 시간 제한을 짧게 준다. Redis가 느려졌을 때 앱까지 멈추지 않게 한다.
3. `서버 수 × 프로세스 수 × 풀 크기`가 `maxclients`(기본 10,000)를 넘지 않는지 계산한다.[^conf]

```python
r = redis.Redis(
    host="localhost", decode_responses=True,
    socket_connect_timeout=0.2, socket_timeout=0.5, max_connections=50,
)
```

`BLPOP`이나 `SUBSCRIBE`처럼 기다리는 명령은 연결을 붙잡는다. 보통 명령과 연결을 나눠 쓴다.

## 디스크에 저장하기

메모리는 꺼지면 비워진다. 저장 방법은 두 가지고 함께 켤 수 있다.[^persist]

| | RDB | AOF |
|---|---|---|
| 하는 일 | 전체를 가끔 사진처럼 찍는다 | 쓰기 명령을 차례로 적는다 |
| 잃는 양 | 마지막 사진 뒤의 전부 | 기본 설정에서 약 1초 |
| 다시 켤 때 | 빠르다 | 더 오래 걸린다 |
| 좋은 곳 | 백업, 잃어도 되는 캐시 | 세션, 대기열 |

```text
> CONFIG GET save
1) "save"
2) "3600 1 300 100 60 10000"
```

위 답은 "1시간에 1건, 5분에 100건, 1분에 10,000건이 바뀌면 찍는다"는 뜻이다. 순수한 캐시라면 저장을 꺼서 디스크 문제에 휘말리지 않게 하는 선택도 있다. RDB를 찍는 순간에는 자식 프로세스를 만들기 때문에 쓰기가 많으면 메모리가 더 필요하다.

백업은 RDB 파일을 **다른 서버로** 복사하는 것이다. 그리고 가끔 그 파일로 실제로 되살려 본다.

## 죽어도 버티기: 복제, Sentinel, Cluster

| 구성 | 해결하는 것 | 해결하지 못하는 것 |
|---|---|---|
| 복제(Replication) | 읽기 나누기, 사본 | 주 서버가 죽었을 때 자동으로 넘기기 |
| Sentinel | 자동으로 넘기기 | 한 대 메모리에 안 들어가는 양 |
| Cluster | 나눠 담기 + 자동으로 넘기기 | 여러 칸에 걸친 명령 |

복제는 기본이 비동기다. 그래서 **"저장됐다"는 답을 받은 쓰기도 넘어가는 순간 사라질 수 있다**.[^repl] `WAIT`로 확률을 줄일 수 있지만 0이 되지는 않는다.

Sentinel은 서로 따로 고장 나는 곳에 최소 3대를 둔다. 몇 대가 "죽었다"고 동의해야 하는지를 정족수(quorum)라 하고, 실제로 넘기려면 과반의 표가 필요하다.[^sentinel]

Cluster는 키를 16,384칸 중 하나에 넣고, 칸을 서버들이 나눠 맡는다.[^cluster] 여러 키를 한 명령으로 다루려면 같은 칸에 있어야 한다. 중괄호 안의 글자로만 칸을 정하게 하는 **해시 태그(Hash Tag)**를 쓴다.[^scaling]

```text
user:{7}:cart     ← 둘 다 "7"로만 칸을 정하므로
user:{7}:info     ← 같은 칸에 들어간다
```

## 메모리: 얼마나 쓰고, 차면 무엇을 버리나

가장 먼저 `maxmemory`를 정한다. 기본은 제한 없음이라, 서버 메모리를 다 쓰면 운영체제가 Redis를 강제로 끌 수 있다.

| 쓰임 | 정책 | 이유 |
|---|---|---|
| 순수한 캐시 | `allkeys-lru` | 최근에 안 쓴 것부터 버린다 |
| 꾸준히 인기 있는 것이 정해져 있다 | `allkeys-lfu` | 적게 쓴 것부터 버린다 |
| 캐시와 원본이 섞여 있다 | `volatile-lru` | 수명이 있는 키만 버린다 |
| 잃으면 안 된다 | `noeviction` | 버리지 않고 쓰기를 거절한다 |

`volatile-`로 시작하는 정책은 수명이 있는 키가 하나도 없으면 `noeviction`처럼 동작한다. LRU는 정확한 순서가 아니라 몇 개를 뽑아 비교하는 근사다. 뽑는 수는 `maxmemory-samples`(기본 5)다.[^evict]

작은 Hash, Set, Sorted Set은 촘촘한 형식(listpack)으로 저장되어 훨씬 작다. Hash는 512개, Set과 Sorted Set은 128개를 넘거나 값 하나가 64바이트를 넘으면 큰 형식으로 바뀐다.[^mem]

```text
> OBJECT ENCODING cart:7
"listpack"
> MEMORY USAGE cart:7
(integer) 48
```

## 보안

Redis는 믿을 수 있는 네트워크 안에서 쓰도록 만들어졌다. 인터넷에 직접 열지 않는 것이 첫째다.[^sec]

1. **네트워크를 막는다.** 필요한 서버에서만 6379 포트에 닿게 한다. 비밀번호 없이 기본 설정으로 띄우면 보호 모드(protected mode)가 다른 컴퓨터의 요청을 거절한다. 이 모드를 끄는 글을 따라 하지 않는다.
2. **사용자를 나눈다.** 6.0부터 ACL로 사용자마다 쓸 수 있는 명령과 키를 정한다.[^acl]
3. **구간을 암호화한다.** TLS는 선택 기능이다. 네트워크를 넘어가면 켠다.

```text
> ACL SETUSER shop on >pw ~cart:* +@read +@write -@dangerous
OK
(shop으로 접속한 뒤)
> GET product:1
(error) NOPERM No permissions to access a key
> KEYS *
(error) NOPERM User shop has no permissions to run the 'keys' command
```

Lua 스크립트에 사용자 입력을 이어 붙이지 않는다. 값은 `KEYS`와 `ARGV`로 넘긴다.

## 상태 보기와 느릴 때 찾는 순서

평소에는 `INFO`의 숫자 네 가지를 지켜본다.[^info]

| 숫자 | 무엇을 말하나 |
|---|---|
| `keyspace_hits` / `keyspace_misses` | 캐시가 얼마나 맞히나 |
| `used_memory` | `maxmemory`에 얼마나 가까운가 |
| `evicted_keys` | 메모리가 모자라 버리고 있나 |
| `rejected_connections` | 연결이 한도에 걸렸나 |

느려졌을 때는 이 순서로 좁힌다.

1. `redis-cli --latency`: 네트워크와 서버를 합친 왕복 시간을 본다.
2. `SLOWLOG GET 10`: 10ms(기본값)를 넘긴 명령을 본다.[^conf] 여기 적힌 시간은 실행만 잰 것이라 네트워크 시간은 빠져 있다.[^slowlog]
3. `redis-cli --bigkeys`: 지나치게 큰 값을 찾는다.[^cli]
4. RDB 저장이나 AOF 정리가 도는 시각과 겹치는지 본다.

`MONITOR`는 모든 명령을 보여 주지만, 하나만 켜도 처리량이 절반 넘게 떨어질 수 있다.[^monitor] 운영에서는 잠깐만 쓰거나 쓰지 않는다.

## 더 깊이

- **검색과 질의(Redis Search)**: Hash와 JSON에 색인을 만들어 조건으로 찾는다. [공식 문서](https://redis.io/docs/latest/develop/ai/search-and-query/)
- **키 변화 알림(Keyspace Notifications)**: 키가 바뀌거나 만료되면 Pub/Sub으로 알린다. 놓칠 수 있다. [공식 문서](https://redis.io/docs/latest/develop/pubsub/keyspace-notifications/)
- **클라이언트 쪽 캐시(Client-side Caching)**: 앱 메모리에 한 번 더 기억하고, 바뀌면 서버가 알려 준다. [공식 문서](https://redis.io/docs/latest/develop/reference/client-side-caching/)
- **통신 규약(RESP)**: 클라이언트와 서버가 주고받는 글자 형식. [공식 문서](https://redis.io/docs/latest/develop/reference/protocol-spec/)
- **전체 명령 목록**: 명령마다 시간 복잡도가 적혀 있다. 새 명령을 쓰기 전에 본다. [공식 문서](https://redis.io/docs/latest/commands/)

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
[^docker]: Redis: Run Redis on Docker
[^py]: Redis: redis-py guide
[^pypipe]: Redis: redis-py Pipelines and transactions
[^cli]: Redis: Redis CLI
[^pipe]: Redis: Pipelining
[^prog]: Redis: Redis programmability
[^pubsub]: Redis: Pub/Sub
[^stream]: Redis: Streams
[^pool]: Redis: Connection pools and multiplexing
[^scaling]: Redis: Scale with Redis Cluster
[^mem]: Redis: Memory optimization
[^sec]: Redis: Security
[^acl]: Redis: ACL
[^info]: Redis: INFO
[^slowlog]: Redis: SLOWLOG GET
[^monitor]: Redis: MONITOR
