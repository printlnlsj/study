---
type: Concept
title: 배치 처리
description: Batch Job의 트랜잭션을 나누고, rerun해도 안전하게 만들고, silent failure를 찾아내는 방법과 scheduling, retry, 병렬화, rate limit, exactly-once, 도구 비교까지.
tags: [backend, batch, database, operations]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: batch-processing.lesson.json
sources:
  - id: sb-chunk
    resource: https://docs.spring.io/spring-batch/reference/step/chunk-oriented-processing.html
    title: "Spring Batch: Chunk-oriented Processing"
  - id: sb-skip
    resource: https://docs.spring.io/spring-batch/reference/step/chunk-oriented-processing/configuring-skip.html
    title: "Spring Batch: Configuring Skip Logic"
  - id: sb-retry
    resource: https://docs.spring.io/spring-batch/reference/step/chunk-oriented-processing/retry-logic.html
    title: "Spring Batch: Configuring Retry Logic"
  - id: sb-6
    resource: https://docs.spring.io/spring-batch/reference/6.0/whatsnew.html
    title: "Spring Batch 6.0: What's new"
  - id: k8s-cron
    resource: https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/
    title: "Kubernetes: CronJob"
  - id: k8s-job
    resource: https://kubernetes.io/docs/concepts/workloads/controllers/job/
    title: "Kubernetes: Jobs"
  - id: aws-backoff
    resource: https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter
    title: "Amazon: Timeouts, retries, and backoff with jitter"
  - id: sqs-dlq
    resource: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html
    title: "Amazon SQS: Dead-letter queues"
  - id: sa-pool
    resource: https://docs.sqlalchemy.org/en/20/core/pooling.html
    title: "SQLAlchemy 2.0: Connection Pooling"
  - id: py-log
    resource: https://docs.python.org/3/howto/logging-cookbook.html
    title: "Python: Logging Cookbook"
  - id: py-314
    resource: https://docs.python.org/3/whatsnew/3.14.html
    title: "What's New In Python 3.14"
  - id: apsched
    resource: https://github.com/agronholm/apscheduler/blob/3.x/src/apscheduler/schedulers/base.py
    title: "APScheduler 3.x: 스케줄러 기본값"
  - id: airflow
    resource: https://airflow.apache.org/docs/apache-airflow/stable/release_notes.html
    title: "Apache Airflow: Release Notes"
  - id: crontab
    resource: https://man7.org/linux/man-pages/man5/crontab.5.html
    title: "Linux: crontab(5)"
  - id: systemd
    resource: https://www.freedesktop.org/software/systemd/man/latest/systemd.timer.html
    title: "systemd: systemd.timer"
  - id: sre-cron
    resource: https://sre.google/sre-book/distributed-periodic-scheduling/
    title: "Google SRE Book: Distributed Periodic Scheduling with Cron"
  - id: sb-restart
    resource: https://docs.spring.io/spring-batch/reference/step/chunk-oriented-processing/restart.html
    title: "Spring Batch: Configuring a Step for Restart"
  - id: sb-scale
    resource: https://docs.spring.io/spring-batch/reference/scalability.html
    title: "Spring Batch: Scaling and Parallel Processing"
  - id: aws-jitter
    resource: https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/
    title: "AWS: Exponential Backoff And Jitter"
  - id: sre-cascade
    resource: https://sre.google/sre-book/addressing-cascading-failures/
    title: "Google SRE Book: Addressing Cascading Failures"
  - id: pg-skip
    resource: https://www.postgresql.org/docs/current/sql-select.html#SQL-FOR-UPDATE-SHARE
    title: "PostgreSQL: SELECT, SKIP LOCKED"
  - id: rfc6585
    resource: https://www.rfc-editor.org/rfc/rfc6585.html
    title: "RFC 6585: 429 Too Many Requests"
  - id: kafka
    resource: https://kafka.apache.org/41/design/design/
    title: "Apache Kafka: Design, Message Delivery Semantics"
  - id: flink
    resource: https://nightlies.apache.org/flink/flink-docs-stable/docs/learn-flink/fault_tolerance/
    title: "Apache Flink: Fault Tolerance"
  - id: pushgw
    resource: https://prometheus.io/docs/practices/pushing/
    title: "Prometheus: When to use the Pushgateway"
  - id: healthchecks
    resource: https://healthchecks.io/docs/
    title: "Healthchecks.io: Documentation"
  - id: sre-pipeline
    resource: https://sre.google/workbook/data-processing/
    title: "Google SRE Workbook: Data Processing Pipelines"
  - id: af-backfill
    resource: https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/backfill.html
    title: "Apache Airflow: Backfill"
  - id: af-best
    resource: https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html
    title: "Apache Airflow: Best Practices"
---

# 한 줄 정의

Batch Job은 서로 상관없는 일의 트랜잭션을 chunk로 나누고, content hash와 상태를 기록해 rerun해도 한 번만 처리되게 하고, read count와 처리 count를 맞춰 silent failure를 찾는다.

# 핵심 용어

- **배치 처리(Batch Processing)**: 일을 모아 두었다가 정한 시각에 한꺼번에 하는 방식.
- **Chunk**: 한 트랜잭션으로 묶어 커밋하는 단위. 크기는 chunk size나 commit interval이라고 한다.
- **멱등성(Idempotency)**: 여러 번 실행해도 한 번 실행한 것과 결과가 같은 성질.
- **Content Hash**: 내용으로 계산한 해시값. 이름이 달라도 내용이 같으면 같다.
- **Transient / Permanent failure**: retry하면 나아질 실패와 몇 번을 해도 같은 실패.
- **Exponential Backoff와 Jitter**: retry 간격을 점점 늘리는 것과, 그 간격을 무작위로 어긋나게 하는 것.
- **Dead Letter Queue(DLQ)**: 여러 번 실패한 메시지를 따로 모아 두는 곳.
- **Silent Failure**: 실패했는데 성공으로 보이거나 아무 신호가 없는 것.
- **Exit Code**: process가 끝나며 남기는 숫자. 0이면 성공, 아니면 실패.
- **Backfill**: 지난 기간의 데이터를 나중에 채워 넣는 실행.

# 외워둘 숫자

- exit code 0은 성공, 0이 아니면 실패. Kubernetes Job도 이것으로 실패를 안다[^k8s-job]
- Kubernetes Job의 retry 기본값: 6번 (`backoffLimit`), 간격은 10초, 20초, 40초로 늘어 최대 10분[^k8s-job]
- Kubernetes CronJob의 `concurrencyPolicy` 기본값: `Allow`(overlap 허용)[^k8s-cron]
- APScheduler 3.x 기본값: `max_instances` 1개, `misfire_grace_time` 1초[^apsched]
- 10만 row `INSERT`: chunk size 1이면 10.9초, 100이면 0.26초. 로컬 PostgreSQL 17에서 잰 값이다

# 전체 정리

## Scheduling: cron, CronJob, Orchestrator

| 도구 | 맞는 곳 | 조심할 것 |
|---|---|---|
| cron | 서버 한 대, 단순한 작업 | 서버가 꺼져 있던 동안의 실행은 건너뛴다. 실패를 알려 주지 않는다 |
| systemd timer | 서버 한 대, 놓친 실행이 필요할 때 | `Persistent=true`면 켜질 때 놓친 것을 실행한다[^systemd] |
| 앱 안의 scheduler (APScheduler, `@Scheduled`) | 앱과 함께 배포하고 싶을 때 | 서버가 3대면 **3번 돈다** |
| Kubernetes CronJob | 컨테이너 환경 | 겹침과 시간대를 직접 설정한다[^k8s-cron] |
| **Orchestrator** (Airflow, Prefect, Dagster) | 작업끼리 순서와 의존이 있을 때 | 운영할 시스템이 하나 더 는다 |

cron 식은 `분 시 일 월 요일`이다. `0 2 * * *`은 매일 2시다.

```yaml
apiVersion: batch/v1
kind: CronJob
metadata: { name: receipt-import }
spec:
  schedule: "0 2 * * *"
  timeZone: "Asia/Seoul"
  concurrencyPolicy: Forbid
  startingDeadlineSeconds: 3600
  jobTemplate:
    spec:
      backoffLimit: 2
      activeDeadlineSeconds: 7200
      template:
        spec:
          restartPolicy: Never
          containers: [{ name: job, image: "shop/receipt-import:1.4" }]
```

- **시간대**를 적지 않으면 controller의 시간대를 따른다. UTC면 오전 2시가 아니라 11시에 돈다.
- summer time이 있는 시간대에서는 cron 작업이 빠지거나 두 번 돌 수 있다.[^crontab]
- 정각 0시를 피한다. 모든 batch가 몰린다.

**두 번 도는 것과 한 번 빠지는 것 중 무엇이 나은가**를 작업마다 정한다. 임시 파일 정리는 두 번 돌아도 되지만, 안내 메일 발송은 빠지는 편이 낫다.[^sre-cron]

## Chunk, Checkpoint, Restart

chunk size는 11단계에서 봤다. 실제로 재면 양쪽 끝의 차이가 크다. PostgreSQL 17에서 10만 row를 넣은 시간이다.

| chunk size | 시간 |
|---|---|
| 1 | 10.9초 |
| 100 | 0.26초 |
| 1,000 | 0.19초 |
| 100,000 (전부 하나로) | 0.16초 |

100을 넘으면 거의 빨라지지 않는다. 수백에서 1,000 정도로 시작하고 재 본다.

**Checkpoint**는 어디까지 했는지를 저장한 값이다. **데이터와 같은 트랜잭션**에 저장해야 어긋나지 않는다. 핵심만 남기면 이렇다(줄인 예시).

```python
db.execute("BEGIN")
db.executemany("INSERT INTO receipt VALUES (?, ?)", rows)
db.executemany("INSERT INTO dead_letter VALUES (?, ?)", dead)
db.execute("INSERT OR REPLACE INTO checkpoint VALUES ('receipt', ?)", (part[-1],))
db.execute("COMMIT")
```

1,000건을 650번째에서 죽인 뒤 다시 돌린 결과다. 601번부터 이어 간다.

```text
killed, checkpoint = 600
read=400 success=399 fail=1
```

- 정렬 기준이 되는 key로 읽어야 한다. 순서가 바뀌면 checkpoint가 뜻을 잃는다.
- 처리하면서 조회 조건이 바뀌면(`WHERE status='PENDING'` + `OFFSET`) row를 건너뛴다. `id > last_id`로 읽는다.
- Spring Batch는 끝난 step을 건너뛰고 실패한 곳부터 다시 시작한다(**restart**).[^sb-restart]

## Retry, Backoff, Dead Letter Queue

6단계의 원리를 코드로 옮기면 이렇다. `base * 2 ** n`까지의 범위에서 무작위로 고르는 방식이 **full jitter**다.[^aws-jitter]

```python
def with_retry(fn, tries=3, base=0.1, cap=2.0):
    for n in range(tries):
        try:
            return fn()
        except Transient:
            if n == tries - 1:
                raise
            time.sleep(random.uniform(0, min(cap, base * 2 ** n)))
```

| 응답 | 분류 | 할 일 |
|---|---|---|
| timeout, connection reset | transient | retry. 상대가 이미 처리했을 수 있으니 idempotent해야 한다 |
| 429, 503 | transient | `Retry-After`가 있으면 그만큼 기다린다 |
| 500 | 모호하다 | 적은 횟수만 |
| 400, 401, 404 | permanent | 바로 Dead Letter. 401이 이어지면 전체를 멈춘다 |
| deadlock, `40001` | transient | 트랜잭션 전체를 다시 |

- **retry는 한 층에서만** 한다. HTTP client, 함수, Job이 각각 3번이면 27번이 된다.[^sre-cascade]
- Dead Letter에는 원본의 위치, 이유, 시각, 시도 횟수를 남긴다. **아무도 보지 않는 DLQ는 삭제와 같다.** 쌓인 개수에 alert를 걸고, 고친 뒤 다시 넣는 명령(redrive)을 만들어 둔다.
- SQS에서는 받은 횟수가 `maxReceiveCount`를 넘으면 DLQ로 간다.[^sqs-dlq]

## 병렬화: Partitioning과 SKIP LOCKED

| 방법 | 어떻게 나누나 | 맞는 곳 |
|---|---|---|
| **Static partitioning** | id 범위, 날짜, `hash(id) % N` | 양이 고르고 미리 나눌 수 있을 때 |
| **Work queue** | 비는 worker가 다음 것을 가져간다 | 하나하나 걸리는 시간이 다를 때 |
| Multi-threaded step | 한 process 안의 스레드 | I/O bound |
| Kubernetes Indexed Job | Pod마다 번호를 받는다[^k8s-job] | 컨테이너로 나눌 때 |

Spring Batch도 같은 갈래를 multi-threaded step, partitioning, remote chunking이라는 이름으로 준다.[^sb-scale]

한쪽 partition에 일이 몰리는 것이 **data skew**다. 매장 하나가 전체의 절반이면 worker를 늘려도 그 worker가 끝날 때까지 기다린다.

queue를 따로 두지 않고 DB table로 work queue를 만들 때는 **`FOR UPDATE SKIP LOCKED`**를 쓴다. 다른 worker가 잠근 row는 기다리지 않고 건너뛴다.[^pg-skip]

```sql
UPDATE job_item SET status = 'RUNNING', worker = 'w1', started_at = now()
WHERE id IN (SELECT id FROM job_item WHERE status = 'PENDING'
             ORDER BY id LIMIT 3 FOR UPDATE SKIP LOCKED);
```

세 worker가 동시에 실행한 결과다. 겹치지 않는다.

```text
 worker |   ids   
--------+---------
 w1     | {4,5,6}
 w2     | {1,2,3}
 w3     | {7,8,9}
```

worker 수의 한계는 대개 DB 커넥션이나 상대 API가 정한다. Python의 스레드와 process 고르기는 [Python](../entities/python.md)에 있다.

## Backpressure와 외부 API Rate Limit

읽는 쪽이 쓰는 쪽보다 빠르면 메모리에 쌓이다가 OOM으로 죽는다. 느린 쪽이 빠른 쪽을 늦추는 것이 **backpressure**다. 가장 쉬운 방법은 **크기가 정해진 queue**다.

```python
q = asyncio.Queue(maxsize=5)     # 꽉 차면 producer가 기다린다

async def producer():
    for i in range(20):
        await q.put(i)
```

외부 API는 초당 횟수(**rate limit**)를 정해 둔다. 넘으면 **429 Too Many Requests**가 오고, `Retry-After`로 기다릴 시간을 알려 주기도 한다.[^rfc6585]

| 방법 | 하는 일 |
|---|---|
| **Concurrency limit** | 동시에 N개까지. `Semaphore`. 응답이 빨라지면 초당 횟수가 늘 수 있다 |
| **Token bucket** | 1초에 N개씩 채워지는 token을 써야 부른다. 잠깐의 burst를 허용한다 |
| 공용 limiter (Redis) | worker가 여러 대일 때 합계를 지킨다 |
| **Circuit breaker** | 실패가 이어지면 한동안 부르지 않는다 |

계산부터 한다. 1만 건에 초당 5건이면 **33분**이 바닥이다. worker를 늘려도 줄지 않는다. 여러 건을 한 번에 받는 bulk API가 있는지, 바뀐 것만 부를 수 있는지 먼저 찾는다. LLM 호출을 줄이는 방법은 [LLM 응답 속도 줄이기](llm-latency.md)에 있다.

## Exactly-once의 의미

전달 보장은 셋이다.[^kafka] 차이는 **처리와 checkpoint 저장의 순서**에서 나온다.

| 보장 | 순서 | 죽으면 |
|---|---|---|
| **At-most-once** | 위치 저장 → 처리 | 빠질 수 있다 |
| **At-least-once** | 처리 → 위치 저장 | 두 번 할 수 있다 |
| **Exactly-once** | 결과와 위치를 함께 저장 | 결과에 한 번만 반영된다 |

exactly-once는 **코드가 한 번만 실행된다는 뜻이 아니다**. Flink 문서도 이벤트마다 정확히 한 번 처리한다는 뜻이 아니라, 상태에 정확히 한 번 반영된다는 뜻이라고 설명한다. 끝까지 그렇게 하려면 source를 다시 읽을 수 있어야 하고, 쓰는 쪽이 트랜잭션을 지원하거나 idempotent해야 한다.[^flink]

그래서 실무의 공식은 이것이다.

```text
at-least-once + idempotent write = effectively once
```

| 부작용 | 한 번만 만드는 방법 |
|---|---|
| DB 저장 | checkpoint와 같은 트랜잭션, 또는 Unique Index + UPSERT |
| 파일 쓰기 | 임시 이름으로 쓰고 끝나면 rename |
| 외부 API | Idempotency Key |
| 메일, 문자 | 완전히 막을 수 없다. 보내기 전에 기록하고 빠지는 쪽을 고른다 |

구현은 [중복 저장 막기](duplicate-save.md)에 있다.

## Monitoring과 Alert

9단계의 count 비교와 heartbeat가 기본이다. 무엇을 재는지 정리하면 이렇다.

| 지표 | 잡는 것 |
|---|---|
| 마지막 **성공** 시각 | 실행 안 됨, 계속 실패 |
| read, success, fail, skip count | 조용한 누락 |
| 실행 시간 | 데이터 증가, slow query. 다음 실행과 겹치기 전에 안다 |
| **data freshness** | 결과 데이터가 얼마나 오래됐나. 사용자가 느끼는 값이다[^sre-pipeline] |
| Dead Letter 개수 | 쌓이는 실패 |

heartbeat는 끝날 때 신호를 보내고, 신호가 제때 안 오면 바깥에서 알리는 방식이다. 전용 서비스도 있다.[^healthchecks]

```bash
python import_receipts.py && curl -fsS -m 10 --retry 3 https://hc.example.com/ping/receipt-import
```

- Prometheus는 값을 가져가는(pull) 방식이라 금방 끝나는 batch를 놓친다. 이때 **Pushgateway**에 밀어 넣는다.[^pushgw]
- alert는 **사람이 할 일이 있을 때만** 보낸다. 매일 오는 "3건 실패"는 한 달이면 아무도 읽지 않는다. 비율과 어제와의 차이로 건다.
- "0건 처리"를 의심한다. 평소 1,000건이던 작업이 0건이면 성공이 아니라 alert다.
- 로그 한 줄마다 `run_id`를 넣는다. 어느 실행의 로그인지 바로 찾는다.

## Rerun과 Backfill 운영

| 상황 | 할 일 |
|---|---|
| 도중에 실패 | **restart**. checkpoint부터 이어서 |
| 결과가 틀렸다 | **rerun**. 그날 것을 지우고 다시 |
| 지난 석 달을 새 규칙으로 | **backfill**. 날짜별로 나눠서 |

세 가지가 모두 되려면 **날짜를 parameter로 받아야** 한다. 코드 안에서 `now()`를 부르면 어제 것을 다시 만들 수 없다.

```bash
python daily_sales.py --date 2026-12-23
```

```sql
BEGIN;
DELETE FROM daily_sales WHERE sales_date = '2026-12-23';
INSERT INTO daily_sales
SELECT '2026-12-23', product_id, sum(amount) FROM orders
WHERE ordered_at >= '2026-12-23' AND ordered_at < '2026-12-24'
GROUP BY product_id;
COMMIT;
```

지우고 넣기를 한 트랜잭션으로 묶어서 몇 번을 돌려도 같다. Airflow 문서도 task가 retry돼도 같은 결과를 내도록 `INSERT` 대신 UPSERT를 쓰라고 한다.[^af-best]

- backfill은 평소 실행과 자원을 다툰다. 동시 실행 수를 낮춘다. Airflow에서는 backfill의 `max_active_runs`로 조절한다.[^af-backfill]
- 메일 발송처럼 **부작용이 있는 step은 빼고** 돌린다.
- 늦게 도착한 데이터(late data)를 위해 최근 며칠을 매일 다시 계산하는 방법도 많이 쓴다.
- batch마다 **runbook**을 둔다: 무엇을 하나, 다시 돌려도 되나, 명령, 실패하면 누가 영향을 받나.

## Batch와 Stream, 도구 비교

| | Batch | Micro-batch | Stream |
|---|---|---|---|
| 처리 단위 | 하루, 한 시간 | 몇 초~몇 분 | 이벤트 하나 |
| 결과가 보이는 때 | 다음 실행 뒤 | 몇 분 안 | 바로 |
| 다시 처리 | 쉽다 | 쉽다 | 로그를 되감는다 |
| 어려운 것 | 실행 시간대에 몰림 | 겹침 | 순서, 늦은 데이터, 24시간 운영 |
| 예 | 정산, 통계 | 색인 갱신 | 이상 거래 감지, 알림 |

"실시간"을 요구받으면 **몇 분까지 늦어도 되는지** 묻는다. 5분이면 5분마다 도는 batch로 충분한 경우가 많다.

| 도구 | 성격 | 맞는 곳 |
|---|---|---|
| 스크립트 + CronJob | 직접 만든다 | 작업 몇 개, 의존 없음 |
| Spring Batch | chunk, restart, skip, retry를 주는 라이브러리 | Java 프로젝트의 대량 처리 |
| Celery, SQS worker | task queue | 사용자 요청에서 떼어 낸 작업 |
| Airflow | workflow orchestrator. DAG로 순서를 정한다 | 여러 시스템을 잇는 데이터 파이프라인 |
| Spark | 분산 처리 엔진 | 서버 한 대로 안 되는 양 |
| Flink, Kafka Streams | stream 처리 | 이벤트를 바로 처리 |

둘은 층이 다르다. Airflow는 **언제 무엇을 돌릴지**, Spring Batch는 **한 작업을 어떻게 처리할지**를 맡으므로 함께 쓰기도 한다. 하룻밤에 끝나는 양이면 가장 단순한 것에서 시작한다. Spring Batch의 Job과 Step 구조는 [Spring Batch](../entities/spring-batch.md)에 있다.

## 더 깊이

- **SRE Workbook, Data Processing Pipelines**: freshness와 correctness로 SLO를 정하는 방법. [Google SRE](https://sre.google/workbook/data-processing/)
- **Windowing과 Watermark**: stream에서 늦은 이벤트를 다루는 개념. [Apache Beam](https://beam.apache.org/documentation/basics/)
- **Visibility Timeout**: SQS가 처리 중인 메시지를 숨기는 시간. 10단계의 timeout 회수와 같은 문제다. [AWS 문서](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html)
- **Reactive Streams**: backpressure를 표준 인터페이스로 만든 것. [공식 사이트](https://www.reactive-streams.org/)
- **Kubernetes Job 패턴**: work queue와 Indexed Job의 예. [공식 문서](https://kubernetes.io/docs/concepts/workloads/controllers/job/#job-patterns)

# 면접 질문

## 파일 1,000개 중 하나가 실패하면 어떻게 되어야 하나요?

나머지 999개는 커밋되고, 실패한 하나는 이유와 함께 남아야 한다. 파일마다 트랜잭션을 나누면 된다.

다만 한 파일에서 여러 table에 쓰는 것은 한 트랜잭션으로 묶는다. 기준은 "함께 있어야 뜻이 통하는 최소 단위"다.

실패가 너무 많으면 계속하지 않고 멈춘다. Spring Batch의 skip limit이 그런 장치다. 한도가 10이면 11번째 skip에서 step이 실패한다.[^sb-skip]

## Batch를 두 번 돌리면 어떻게 되나요?

결과가 같아야 한다(idempotent). 파일 내용으로 SHA-256 content hash를 만들고, 처리 이력에 hash와 상태를 남긴다. 이미 SUCCESS인 hash는 건너뛴다. hash에 Unique Index를 걸면 batch 두 개가 동시에 돌아도 하나만 들어간다.

데이터 저장과 SUCCESS 표시를 같은 트랜잭션에 넣는 것이 중요하다. 따로 하면 그 사이에 죽었을 때 저장은 됐는데 기록이 없어 또 처리한다.

## 어떤 실패를 retry하나요?

시간이 지나면 나아질 transient failure만이다. 연결 끊김, timeout, lock 충돌이 그렇다. 깨진 파일이나 빠진 필수 값은 다시 해도 같으니 바로 Dead Letter로 보낸다. Spring Batch 문서도 이렇게 나눈다.[^sb-retry]

retry할 때는 exponential backoff로 간격을 늘리고 jitter로 어긋나게 한다. 모두가 같은 순간에 다시 몰리면 겨우 살아난 서버가 또 쓰러진다.[^aws-backoff]

## Batch가 성공했다는데 데이터가 없습니다. 무엇을 의심하나요?

exception을 삼킨 코드(swallowed exception)다. exception을 잡아 로그만 남기고 0을 돌려주면, 부른 쪽은 "처리할 것이 없었다"로 읽는다.

막는 방법은 세 가지다. 잡은 exception은 다시 던지거나 FAILED로 기록한다. read count와 success + fail을 비교한다. 올 시간이 지났는데 기록이 없으면 알린다(heartbeat). 마지막 것이 있어야 Scheduler가 아예 돌지 않은 경우까지 잡는다.

## 빠르게 하려고 process를 늘릴 때 무엇을 조심하나요?

DB 커넥션을 나눠 쓰지 않는다. SQLAlchemy 문서는 풀에 있는 커넥션을 fork된 process와 공유하면 안 된다고 한다. process마다 새로 만든다.[^sa-pool]

로그도 여러 process가 파일 하나에 직접 쓰는 것은 지원되지 않는다. queue에 모아 한 곳에서 쓴다.[^py-log]

그리고 늘린 수만큼 DB 커넥션이 는다. worker 수의 한계는 대개 CPU가 아니라 DB가 정한다.

## Exactly-once는 가능한가요?

코드가 정확히 한 번 실행되게 할 수는 없다. 처리와 기록 사이에 언제든 죽을 수 있기 때문이다. 가능한 것은 **결과에 한 번만 반영되게** 하는 것이다.

결과와 checkpoint를 같은 트랜잭션에 저장하거나, at-least-once로 받고 idempotent하게 쓴다. 메일처럼 되돌릴 수 없는 부작용은 끝까지 보장할 수 없다는 점도 함께 말한다.

# 최신 동향

- **Spring Batch 6.0 (2025년 11월 19일)**: 실행 이력을 저장하지 않는 `ResourcelessJobRepository`가 기본이 됐다.[^sb-6] 설정은 가벼워졌지만, 실패한 곳부터 restart하려면 저장되는 JobRepository를 직접 설정해야 한다. (추론)
- **Python 3.14 (2025년 10월 7일)**: macOS를 뺀 Unix에서 `multiprocessing`의 기본 start method가 fork에서 forkserver로 바뀌었다.[^py-314] 부모의 DB 커넥션을 물려받는 사고가 줄지만, 전역 변수가 그대로 넘어온다고 기대한 코드는 깨질 수 있다. (추론)
- **Airflow 3 (2025년 4월 22일)**: orchestrator Airflow의 major version이 나왔고, 2026년 12월 11일 3.4.1까지 왔다. 3.0부터 `catchup_by_default`가 `False`라서 놓친 지난 실행을 저절로 채우지 않는다.[^airflow]

# 이어지는 레슨

## 먼저

- [중복 저장 막기](duplicate-save.md): 같은 데이터를 한 번만 넣는 Unique Index와 멱등성

## 다음

- [Spring Batch](../entities/spring-batch.md): chunk, restart, skip, retry를 주는 프레임워크
- [문서가 AI 답변이 되기까지](rag-pipeline.md): batch로 넣은 문서가 쓰이는 곳
- [데이터 이관](data-migration.md): 한 번만 하는 큰 batch, 누락된 데이터를 세는 방법
- [커넥션 풀](connection-pool.md): worker를 늘릴 때 먼저 닿는 한계
- [대량 쓰기](batch-insert.md): 많은 row를 빠르게 넣는 방법
- [Python](../entities/python.md): 스레드, process, asyncio를 고르는 기준
- [MyBatis](../entities/mybatis.md): 대량 INSERT의 parameter 한도와 `ExecutorType.BATCH`
- [BigQuery](../entities/bigquery.md): 다시 돌려도 안전하게 적재하는 방법
- [Apache POI](../entities/apache-poi.md): 대용량 엑셀을 만들고 읽을 때의 메모리 문제

[^sb-chunk]: Spring Batch: Chunk-oriented Processing
[^sb-skip]: Spring Batch: Configuring Skip Logic
[^sb-retry]: Spring Batch: Configuring Retry Logic
[^sb-6]: Spring Batch 6.0: What's new
[^k8s-cron]: Kubernetes: CronJob
[^k8s-job]: Kubernetes: Jobs
[^aws-backoff]: Amazon: Timeouts, retries, and backoff with jitter
[^sqs-dlq]: Amazon SQS: Dead-letter queues
[^sa-pool]: SQLAlchemy 2.0: Connection Pooling
[^py-log]: Python: Logging Cookbook
[^py-314]: What's New In Python 3.14
[^apsched]: APScheduler 3.x: 스케줄러 기본값
[^airflow]: Apache Airflow: Release Notes
[^crontab]: Linux: crontab(5)
[^systemd]: systemd: systemd.timer
[^sre-cron]: Google SRE Book: Distributed Periodic Scheduling with Cron
[^sb-restart]: Spring Batch: Configuring a Step for Restart
[^sb-scale]: Spring Batch: Scaling and Parallel Processing
[^aws-jitter]: AWS: Exponential Backoff And Jitter
[^sre-cascade]: Google SRE Book: Addressing Cascading Failures
[^pg-skip]: PostgreSQL: SELECT, SKIP LOCKED
[^rfc6585]: RFC 6585: 429 Too Many Requests
[^kafka]: Apache Kafka: Design, Message Delivery Semantics
[^flink]: Apache Flink: Fault Tolerance
[^pushgw]: Prometheus: When to use the Pushgateway
[^healthchecks]: Healthchecks.io: Documentation
[^sre-pipeline]: Google SRE Workbook: Data Processing Pipelines
[^af-backfill]: Apache Airflow: Backfill
[^af-best]: Apache Airflow: Best Practices
