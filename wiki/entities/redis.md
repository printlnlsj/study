---
type: Entity
title: Redis
description: 여러 서버가 함께 쓰는 in-memory data store. Data Type과 TTL, Lost Update와 atomic command, Persistence, Eviction, Replication까지.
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

데이터를 메모리에 두고 여러 서버가 네트워크로 함께 쓰는 in-memory data store로, 캐시, 카운터, 세션, Leaderboard처럼 빨라야 하고 다시 만들 수 있는 데이터를 맡긴다.

# 핵심 용어

- **Cache-Aside**: 먼저 캐시에 묻고, 없으면 DB에서 읽어 캐시에 넣는 방식.
- **TTL(Time To Live)**: 키가 expire될 때까지 남은 시간. 지나면 저절로 지워진다.
- **Cache Stampede**: 많은 키가 한꺼번에 expire되어 요청이 DB로 몰리는 현상.
- **Atomic**: 실행 중간에 다른 명령이 끼어들 수 없는 성질. Redis 명령 하나하나는 atomic하다.
- **Lost Update**: 둘이 같은 옛 값을 읽고 차례로 써서 먼저 쓴 것이 사라지는 일.
- **RDB와 AOF**: Persistence 방식 두 가지. RDB는 특정 시점의 snapshot, AOF는 쓰기 명령의 로그.
- **Eviction**: 메모리가 `maxmemory`에 닿았을 때 정책에 따라 키를 지우는 동작.
- **Replication Lag**: replica가 master보다 뒤처진 정도.

# 외워둘 숫자

- 메모리 한도 `maxmemory` 기본값: 0, 64비트에서는 제한 없음[^evict]
- 기본 Eviction 정책: `noeviction`(새로 쓰면 오류, 읽기는 정상)[^evict]
- RDB snapshot 기본 조건: 1시간에 1건, 5분에 100건, 1분에 10,000건이 바뀌면[^conf]
- AOF: 기본은 꺼짐. 켜면 1초마다 fsync(`everysec`)[^conf]
- Cluster의 hash slot 수: 16,384개[^cluster]
- Sentinel 최소 대수: 3대[^sentinel]

# 전체 정리

## 시작하기: 설치와 redis-cli

로컬에서는 컨테이너로 띄우고 `redis-cli`로 접속하는 것이 가장 빠르다.[^docker]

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

`EX 60`은 TTL을 60초로 준다는 뜻이다. 포트를 `127.0.0.1:`에 바인딩하면 로컬에서만 접속할 수 있다.

Python에서는 `redis-py`를 쓴다. 응답은 기본이 `bytes`라서, 문자열로 받으려면 `decode_responses=True`를 켠다.[^py]

```python
import redis

r = redis.Redis(host="localhost", port=6379, decode_responses=True)
r.set("product:1", "keyboard", ex=60)
print(r.get("product:1"))  # keyboard
```

## Data Type 전체

고르는 기준은 "read-modify-write 없이 명령 하나로 끝낼 수 있는가"다.[^types]

| 용도 | Data Type | 대표 명령 |
|---|---|---|
| 단순 캐시, 카운터 | String | `SET` `GET` `INCR` |
| field가 여러 개인 객체 | Hash | `HSET` `HINCRBY` `HGETALL` |
| 순서 있는 목록, 간단한 queue | List | `RPUSH` `LPOP` `BLPOP` |
| 중복 없는 집합, 포함 여부 확인 | Set | `SADD` `SISMEMBER` |
| score 순 정렬, Leaderboard | Sorted Set | `ZADD` `ZREVRANGE` |
| 여러 consumer가 나눠 처리하는 이벤트 로그 | Stream | `XADD` `XREADGROUP` `XACK` |
| 위치 기반 반경 검색 | Geospatial | `GEOADD` `GEOSEARCH` |
| 출석 같은 boolean 값을 bit로 | Bitmap | `SETBIT` `BITCOUNT` |
| unique count의 근삿값 | HyperLogLog | `PFADD` `PFCOUNT` |
| 포함 여부의 근사 판정 | Bloom filter | `BF.ADD` `BF.EXISTS` |
| JSON 문서의 일부만 읽고 수정 | JSON | `JSON.SET` `JSON.GET` |
| 시계열 데이터 | Time series | `TS.ADD` `TS.RANGE` |
| 벡터 유사도 검색 | Vector set | `VADD` `VSIM` |

장바구니와 Leaderboard는 이렇게 만든다.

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

HyperLogLog와 Bloom filter는 probabilistic data structure다. **오차가 있는 대신 메모리를 아주 적게 쓴다**. 정산처럼 정확해야 하는 값에는 Set이나 DB를 쓴다.

## Key Naming과 TTL

키 이름은 `object-type:id:field`처럼 콜론으로 namespace를 나누는 관례를 쓴다. 예를 들면 `user:123:cart`다. Redis가 콜론을 특별하게 처리하는 것은 아니다.

자주 놓치는 것은 **`SET`으로 덮어쓰면 남은 TTL이 지워진다**는 점이다.[^set]

```text
> SET s 1 EX 60
OK
> SET s 2
OK
> TTL s
(integer) -1
```

`-1`은 TTL 없음, `-2`는 키 없음이다. 남은 TTL을 유지하려면 `SET s 2 KEEPTTL`을 쓴다.

- 같은 시각에 만든 키는 같은 시각에 expire된다. Cache Stampede를 막으려면 TTL에 jitter(몇 초의 랜덤 값)를 더한다.
- Big Key는 `DEL` 대신 `UNLINK`로 지운다. keyspace에서만 바로 제거하고 메모리는 백그라운드에서 해제한다.[^unlink]
- 전체 키를 훑을 때는 `KEYS` 대신 `SCAN`을 쓴다. 명령줄에서는 `redis-cli --scan --pattern 'cart:*'`이다.[^cli]

## Pipelining, Transaction, Lua Script

셋은 이름이 비슷해서 헷갈리지만 푸는 문제가 다르다.

| 방법 | 푸는 문제 | atomic한가 |
|---|---|---|
| Pipelining | RTT가 누적되어 느리다 | 아니다. 다른 명령이 끼어들 수 있다 |
| `MULTI` / `EXEC` | 여러 명령을 묶어서 실행하고 싶다 | 그렇다. 단, rollback은 없다 |
| `WATCH` + `MULTI` | 읽은 값이 그대로일 때만 쓰고 싶다 (optimistic locking) | 그렇다. 값이 바뀌었으면 실행이 취소된다 |
| Lua Script, Redis Functions | 읽은 값으로 분기해서 쓰고 싶다 | 그렇다 |

**Pipelining**은 응답을 기다리지 않고 명령을 연속으로 보내는 방식이다. RTT(Round Trip Time)가 1ms인 환경에서 명령 1,000개를 하나씩 보내면 네트워크 대기만 1초다. Pipelining으로 묶으면 RTT는 한 번이다. 대신 서버가 응답을 메모리에 쌓으므로 1만 개 정도의 batch로 나눠 보낸다.[^pipe]

```python
with r.pipeline(transaction=False) as p:
    for i in ids:
        p.get(f"product:{i}")
    rows = p.execute()
```

`redis-py`의 `pipeline()`은 기본이 `MULTI`로 감싸는 것이라, RTT만 줄이고 싶으면 `transaction=False`를 준다.[^pypipe]

**Redis Transaction에는 rollback이 없다.** 중간 명령이 실패해도 나머지는 실행된다.[^tx]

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

Redis 7부터는 스크립트를 라이브러리로 서버에 등록해 두고 부르는 **Redis Functions**도 있다.[^prog]

## Pub/Sub와 Streams

**Pub/Sub**은 publisher가 channel에 보낸 메시지를 지금 구독 중인 subscriber에게 전달한다. 전달 보장은 at-most-once다. subscriber의 연결이 끊긴 동안의 메시지는 사라진다.[^pubsub] 화면 갱신 알림처럼 유실돼도 되는 메시지에 쓴다.

**Stream**은 메시지를 append-only log로 저장한다. **Consumer Group**을 만들면 여러 consumer가 메시지를 겹치지 않게 나눠 받는다. 받은 메시지는 `XACK`를 보낼 때까지 PEL(Pending Entries List)에 남는다.[^stream]

```text
> XGROUP CREATE orders pay $ MKSTREAM
OK
> XADD orders * id 100
"1798101748000-0"
> XREADGROUP GROUP pay w1 COUNT 1 STREAMS orders >
(consumer w1이 id 100을 받는다)
> XACK orders pay 1798101748000-0
(integer) 1
```

- consumer가 `XACK` 전에 죽으면 다른 consumer가 `XAUTOCLAIM`으로 가져온다. 그래서 전달 보장은 at-least-once이고 **같은 메시지가 두 번 올 수 있다**. consumer를 idempotent하게 만든다.
- Stream은 저절로 줄지 않는다. `XADD orders MAXLEN ~ 100000 * ...`처럼 trimming을 건다.
- 메모리에 쌓이므로 retention이 길어야 하면 Kafka 같은 전용 메시지 브로커가 낫다.

## Client와 Connection Pool

커넥션을 새로 맺는 비용이 명령 하나보다 비싸다. 그래서 두 가지 방법으로 커넥션을 재사용한다.[^pool]

- **커넥션 풀(Connection Pool)**: 미리 열어 둔 커넥션을 빌려 쓰고 반납한다. `redis-py`, Jedis가 쓴다.
- **Multiplexing**: 커넥션 하나로 여러 요청을 함께 보낸다. Lettuce가 쓴다.

지켜야 할 것은 세 가지다.

1. 요청마다 클라이언트를 만들지 않는다. 앱이 켜질 때 하나 만들어 함께 쓴다.
2. timeout을 짧게 준다. Redis가 느려졌을 때 애플리케이션까지 멈추지 않게 한다.
3. `서버 수 × 프로세스 수 × 풀 크기`가 `maxclients`(기본 10,000)를 넘지 않는지 계산한다.[^conf]

```python
r = redis.Redis(
    host="localhost", decode_responses=True,
    socket_connect_timeout=0.2, socket_timeout=0.5, max_connections=50,
)
```

`BLPOP`이나 `SUBSCRIBE` 같은 blocking 명령은 커넥션을 점유한다. 일반 명령과 커넥션을 분리한다.

## Persistence: RDB와 AOF

프로세스가 종료되면 메모리의 데이터는 사라진다. Persistence 방식은 두 가지고 함께 켤 수 있다.[^persist]

| | RDB | AOF |
|---|---|---|
| 방식 | 특정 시점의 전체 snapshot | 쓰기 명령을 append |
| 유실 범위 | 마지막 snapshot 뒤의 전부 | `everysec`에서 약 1초 |
| 재시작 속도 | 빠르다 | 더 느리다 |
| 적합한 용도 | 백업, 유실돼도 되는 캐시 | 세션, queue |

```text
> CONFIG GET save
1) "save"
2) "3600 1 300 100 60 10000"
```

위 답은 "1시간에 1건, 5분에 100건, 1분에 10,000건이 바뀌면 snapshot을 만든다"는 뜻이다. 순수한 캐시라면 Persistence를 꺼서 디스크 장애의 영향을 없애는 선택도 있다. RDB는 `fork()`로 자식 프로세스를 만들어 저장한다. 그동안 쓰기가 많으면 Copy-on-Write 때문에 메모리가 더 필요하다.

백업은 RDB 파일을 **다른 서버로** 복사하는 것이다. 그리고 주기적으로 그 파일로 restore를 해 본다.

## Replication, Sentinel, Cluster

| 구성 | 해결하는 것 | 해결하지 못하는 것 |
|---|---|---|
| Replication | 읽기 분산, 사본 유지 | 자동 failover |
| Sentinel | 자동 failover | 한 대의 메모리를 넘는 데이터 |
| Cluster | sharding + 자동 failover | 여러 slot에 걸친 multi-key 명령 |

Replication은 기본이 비동기(asynchronous)다. 그래서 **OK 응답을 받은 쓰기도 failover 순간에 유실될 수 있다**.[^repl] `WAIT`로 확률을 줄일 수 있지만 0이 되지는 않는다.

Sentinel은 동시에 장애가 나지 않는 서버에 최소 3대를 둔다. master가 죽었다고 판단하는 데 필요한 Sentinel 수가 **quorum**이다. 실제 failover에는 과반(majority)의 투표가 필요하다.[^sentinel]

Cluster는 키마다 16,384개의 **hash slot** 중 하나를 계산하고, node들이 slot을 나눠 맡는다.[^cluster] multi-key 명령을 쓰려면 키들이 같은 slot에 있어야 한다. 이때 중괄호 안의 문자열로만 slot을 계산하게 하는 **Hash Tag**를 쓴다.[^scaling]

```text
user:{7}:cart     ← 둘 다 "7"만 해싱하므로
user:{7}:info     ← 같은 hash slot에 들어간다
```

## maxmemory와 Eviction

가장 먼저 `maxmemory`를 정한다. 기본은 제한 없음이라, 서버 메모리를 다 쓰면 OOM Killer가 Redis를 종료할 수 있다.

| 쓰임 | 정책 | 이유 |
|---|---|---|
| 순수한 캐시 | `allkeys-lru` | LRU(Least Recently Used). 가장 오래 안 쓴 키부터 지운다 |
| hot key가 뚜렷한 캐시 | `allkeys-lfu` | LFU(Least Frequently Used). 가장 적게 쓴 키부터 지운다 |
| 캐시와 원본이 섞여 있다 | `volatile-lru` | TTL이 있는 키만 지운다 |
| 유실되면 안 되는 데이터 | `noeviction` | 지우지 않고 쓰기를 거절한다 |

`volatile-`로 시작하는 정책은 TTL이 있는 키가 하나도 없으면 `noeviction`처럼 동작한다. LRU는 정확한 순서가 아니라 키를 샘플링해 비교하는 approximated LRU다. 샘플 수는 `maxmemory-samples`(기본 5)다.[^evict]

작은 Hash, Set, Sorted Set은 `listpack` encoding으로 저장되어 메모리를 훨씬 적게 쓴다. Hash는 512개, Set과 Sorted Set은 128개를 넘거나 값 하나가 64바이트를 넘으면 일반 encoding으로 바뀐다.[^mem]

```text
> OBJECT ENCODING cart:7
"listpack"
> MEMORY USAGE cart:7
(integer) 48
```

## 보안: ACL, protected mode, TLS

Redis는 신뢰할 수 있는 내부 네트워크에서 쓰도록 설계됐다. 인터넷에 직접 노출하지 않는 것이 첫째다.[^sec]

1. **네트워크 접근 제한.** 방화벽으로 필요한 서버만 6379 포트에 접근하게 한다. 비밀번호 없이 기본 설정으로 띄우면 **protected mode**가 외부 요청을 거절한다. `protected-mode no`로 끄지 않는다.
2. **ACL(Access Control List).** 6.0부터 사용자마다 쓸 수 있는 명령과 키 패턴을 정할 수 있다.[^acl]
3. **TLS.** 선택 기능이다. 신뢰할 수 없는 네트워크를 지나면 켠다.

```text
> ACL SETUSER shop on >pw ~cart:* +@read +@write -@dangerous
OK
(shop으로 접속한 뒤)
> GET product:1
(error) NOPERM No permissions to access a key
> KEYS *
(error) NOPERM User shop has no permissions to run the 'keys' command
```

Lua Script에 사용자 입력을 문자열로 이어 붙이지 않는다(script injection). 값은 `KEYS`와 `ARGV`로 넘긴다.

## Monitoring과 Latency 진단

평소에는 `INFO`의 지표 네 가지를 모니터링한다.[^info]

| 지표 | 의미 |
|---|---|
| `keyspace_hits` / `keyspace_misses` | cache hit ratio |
| `used_memory` | `maxmemory` 대비 사용량 |
| `evicted_keys` | Eviction 발생 여부 |
| `rejected_connections` | `maxclients` 초과 여부 |

latency가 올랐을 때는 이 순서로 좁힌다.

1. `redis-cli --latency`: 네트워크를 포함한 RTT를 본다.
2. `SLOWLOG GET 10`: 10ms(기본값)를 넘긴 slow query를 본다.[^conf] 여기 적힌 시간은 실행만 잰 것이라 네트워크 시간은 빠져 있다.[^slowlog]
3. `redis-cli --bigkeys`: Big Key를 찾는다.[^cli]
4. `BGSAVE`나 AOF rewrite 시각과 겹치는지 본다.

`MONITOR`는 모든 명령을 보여 주지만, 하나만 켜도 처리량이 절반 넘게 떨어질 수 있다.[^monitor] 운영 환경에서는 잠깐만 쓰거나 쓰지 않는다.

## 더 깊이

- **Redis Search**: Hash와 JSON에 인덱스를 만들어 조건으로 검색한다. [공식 문서](https://redis.io/docs/latest/develop/ai/search-and-query/)
- **Keyspace Notifications**: 키가 바뀌거나 expire되면 Pub/Sub으로 이벤트를 보낸다. at-most-once라 유실될 수 있다. [공식 문서](https://redis.io/docs/latest/develop/pubsub/keyspace-notifications/)
- **Client-side Caching**: 애플리케이션 메모리에 한 번 더 캐시하고, 키가 바뀌면 서버가 invalidation 메시지를 보낸다. [공식 문서](https://redis.io/docs/latest/develop/reference/client-side-caching/)
- **RESP(Redis Serialization Protocol)**: 클라이언트와 서버의 통신 프로토콜. [공식 문서](https://redis.io/docs/latest/develop/reference/protocol-spec/)
- **전체 명령 목록**: 명령마다 시간 복잡도가 적혀 있다. 새 명령을 쓰기 전에 본다. [공식 문서](https://redis.io/docs/latest/commands/)

# 면접 질문

## Redis는 왜 빠른가요? Single Thread인데 괜찮나요?

디스크 대신 메모리를 읽고, 명령 하나하나가 짧다. 명령을 single thread로 실행하니 lock contention도 없다.

단점도 거기서 나온다. O(N) 명령 하나가 뒤의 모든 명령을 blocking한다.[^latency] 그래서 운영에서 `KEYS`를 쓰지 않고 `SCAN`으로 나눠 훑는다. Big Key를 통째로 읽고 쓰는 일도 피한다. 네트워크 I/O를 여러 스레드로 처리하는 `io-threads` 설정이 있지만 기본은 꺼져 있다.[^conf]

## 캐시에 있는 값이 DB와 달라지면 어떻게 하나요?

DB를 수정한 뒤 캐시를 **지운다**(cache invalidation). 새 값을 써 넣는 것보다 안전하다. 동시에 온 두 요청의 순서가 뒤바뀌어 stale data를 써 넣는 race condition이 줄기 때문이다.

그래도 틈은 남는다. DB는 고쳤는데 캐시를 지우기 전에 서버가 죽을 수 있다. 그래서 모든 키에 TTL을 둬서 stale data가 오래 남지 못하게 한다. 1초도 틀리면 안 되는 값은 캐시하지 않는다.

## 동시에 두 요청이 같은 값을 고치면요?

read-modify-write로 처리하면 Lost Update가 생긴다. 그래서 atomic command를 쓴다. 카운터는 `INCR`, 목록은 `RPUSH`다.

여러 명령이 필요하면 Lua Script로 묶는다. 스크립트가 도는 동안 다른 명령은 끼어들지 못한다. 대신 그동안 서버 전체가 기다리므로 짧게 쓴다.[^lua] `MULTI`는 묶어서 실행하지만 **rollback은 없다**.[^tx]

## Redis로 Distributed Lock을 만들 때 무엇을 조심하나요?

`SET key 랜덤값 NX PX 30000` 한 명령으로 잡는다. 키가 없을 때만 넣고 30초 뒤 저절로 풀린다. TTL이 없으면 락을 잡은 서버가 죽었을 때 영영 안 풀린다.

풀 때는 **내가 넣은 값인지 확인하고** 지운다. 그냥 지우면, 내 시간이 지난 뒤 다른 서버가 잡은 락을 풀어 버린다.[^lock]

작업이 30초를 넘기면 두 서버가 동시에 실행할 수 있다. 결제처럼 중요한 작업은 락만 믿지 않고 DB의 Unique Index로 한 번 더 막는다.

## Redis가 꺼지면 서비스는 어떻게 되나요?

용도에 따라 다르다. 캐시였다면 DB에서 읽으면 된다. 다만 요청이 한꺼번에 DB로 몰린다. 장애가 DB까지 번지지 않게 timeout을 짧게 두고 circuit breaker로 끊는다.

세션이었다면 모두 로그아웃된다. Persistence를 켜고 replica를 둔다. Replication은 기본이 비동기라 failover 순간의 쓰기는 유실될 수 있다.[^repl] 그래서 유실되면 안 되는 원본은 DB에 둔다.

# 최신 동향

- **다시 오픈 소스 라이선스를 넣었다**: 2025년 5월의 Redis 8부터 AGPLv3를 고를 수 있다.[^agpl] 2024년의 라이선스 변경 때 갈라져 나온 Valkey(BSD)도 계속 나온다.[^valkey] 2026년 12월 기준 최신은 Redis 8.12.2, Valkey 9.2.2다.[^releases][^valkey-dl] 클라우드의 "Redis 호환" 서비스가 어느 쪽인지 확인한다.
- **Rate Limit을 명령 하나로**: 2026년 5월의 8.8에 들어온 `INCREX`는 증가와 expire 설정을 한 번에 처리한다.[^increx] `INCR`와 `EXPIRE` 사이의 race condition을 Lua Script 없이 없앤다.
- **원소 단위 TTL**: 2026년 11월의 8.12는 Set의 member마다 TTL을 줄 수 있게 했다.[^releases]

# 이어지는 레슨

## 먼저

- [요청 한 번의 여정](../concepts/request-journey.md): 캐시가 서버와 DB 사이 어디에 있는지

## 다음

- [캐싱](../concepts/caching.md): 무엇을 얼마나 오래 기억할지 정하는 방법
- [중복 저장 막기](../concepts/duplicate-save.md): 락만 믿지 않고 DB로 한 번 더 막는 방법
- [Python](python.md): worker 프로세스마다 따로인 전역 변수를 Redis로 옮기는 이유
- [Java](java.md): singleton 객체의 필드에서 생기는 race condition
- [Spring Cache와 Caffeine](spring-cache.md): Cache-Aside를 `@Cacheable`로 쓰는 방법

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
