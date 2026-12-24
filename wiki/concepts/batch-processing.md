---
type: Concept
title: 배치 처리
description: 파일 수천 개를 밤새 처리하면서 하나의 실패를 가두고, 다시 돌려도 안전하고, 조용한 실패를 찾아내는 방법.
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
---

# 한 줄 정의

서로 상관없는 일은 트랜잭션을 나눠 실패를 가두고, 내용의 지문과 상태를 기록해 다시 돌려도 한 번만 처리되게 하고, 받은 수와 처리한 수를 맞춰 조용한 실패를 찾는다.

# 핵심 용어

- **배치 처리(Batch Processing)**: 일을 모아 두었다가 정한 시각에 한꺼번에 하는 방식.
- **청크(Chunk)**: 한 트랜잭션으로 묶어 커밋하는 묶음.
- **멱등성(Idempotency)**: 여러 번 실행해도 한 번 실행한 것과 결과가 같은 성질.
- **지문(Fingerprint)**: 내용으로 계산한 해시값. 이름이 달라도 내용이 같으면 같다.
- **지수 백오프(Exponential Backoff)**: 다시 시도하는 간격을 점점 늘리는 방법. 무작위로 조금 어긋나게 하는 것은 지터(Jitter)라고 한다.
- **데드 레터 큐(Dead Letter Queue)**: 여러 번 실패한 메시지를 따로 모아 두는 곳.
- **종료 코드(Exit Code)**: 프로그램이 끝나며 남기는 숫자. 0이면 성공, 아니면 실패.

# 외워둘 숫자

- 종료 코드 0은 성공, 0이 아니면 실패. 쿠버네티스 Job도 이것으로 실패를 안다[^k8s-job]
- 쿠버네티스 Job의 재시도 기본값: 6번 (`backoffLimit`)[^k8s-job]
- 쿠버네티스 CronJob의 겹침 기본값: 허용 (`Allow`)[^k8s-cron]
- APScheduler 3.x 기본값: 동시에 1개, 1초 넘게 늦으면 건너뜀[^apsched]

# 면접 질문

## 파일 1,000개 중 하나가 실패하면 어떻게 되어야 하나요?

나머지 999개는 저장되고, 실패한 하나는 이유와 함께 남아야 한다. 파일마다 트랜잭션을 나누면 된다.

다만 한 파일에서 여러 표에 쓰는 것은 한 트랜잭션으로 묶는다. 기준은 "함께 있어야 뜻이 통하는 최소 단위"다.

실패가 너무 많으면 계속하지 않고 멈춘다. Spring Batch의 건너뛰기 한도가 그런 장치다. 한도가 10이면 11번째에서 단계가 실패한다.[^sb-skip]

## 배치를 두 번 돌리면 어떻게 되나요?

결과가 같아야 한다. 파일 내용으로 SHA-256 지문을 만들고, 처리 기록에 지문과 상태를 남긴다. 이미 SUCCESS인 지문은 건너뛴다. 지문에 유니크 인덱스를 걸면 두 배치가 동시에 돌아도 하나만 들어간다.

데이터 저장과 SUCCESS 표시를 같은 트랜잭션에 넣는 것이 중요하다. 따로 하면 그 사이에 꺼졌을 때 저장은 됐는데 기록이 없어 또 처리한다.

## 어떤 실패를 다시 시도하나요?

시간이 지나면 나아질 실패만이다. 연결 끊김, 시간 초과, 잠금 충돌이 그렇다. 깨진 파일이나 빠진 필수 값은 다시 해도 같으니 바로 실패함으로 보낸다. Spring Batch 문서도 이렇게 나눈다.[^sb-retry]

다시 시도할 때는 간격을 늘리고 무작위로 어긋나게 한다. 모두가 같은 순간에 다시 몰리면 겨우 살아난 서버가 또 쓰러진다.[^aws-backoff]

## 배치가 성공했다는데 데이터가 없습니다. 무엇을 의심하나요?

오류를 삼킨 코드다. 예외를 잡아 로그만 남기고 0을 돌려주면, 부른 쪽은 "처리할 것이 없었다"로 읽는다.

막는 방법은 세 가지다. 잡은 예외는 다시 던지거나 실패로 기록한다. 받은 수와 성공·실패의 합을 비교한다. 올 시간이 지났는데 기록이 없으면 알린다. 마지막 것이 있어야 스케줄러가 아예 돌지 않은 경우까지 잡는다.

## 빠르게 하려고 프로세스를 늘릴 때 무엇을 조심하나요?

DB 연결을 나눠 쓰지 않는다. SQLAlchemy 문서는 풀에 있는 연결을 포크된 프로세스와 공유하면 안 된다고 한다. 프로세스마다 새로 만든다.[^sa-pool]

로그도 여러 프로세스가 파일 하나에 직접 쓰는 것은 지원되지 않는다. 큐에 모아 한 곳에서 쓴다.[^py-log]

그리고 늘린 수만큼 DB 연결이 는다. 일꾼 수의 한계는 대개 CPU가 아니라 DB가 정한다.

# 최신 동향

- **Spring Batch 6.0 (2025년 11월 19일)**: 실행 기록을 저장하지 않는 저장소가 기본이 됐다.[^sb-6] 설정은 가벼워졌지만, 실패한 곳부터 다시 시작하려면 저장되는 저장소를 직접 설정해야 한다. (추론)
- **Python 3.14 (2025년 10월 7일)**: macOS를 뺀 유닉스에서 새 프로세스를 만드는 기본 방식이 fork에서 forkserver로 바뀌었다.[^py-314] 부모의 DB 연결을 물려받는 사고가 줄지만, 전역 변수가 그대로 넘어온다고 기대한 코드는 깨질 수 있다. (추론)
- **Airflow 3 (2025년 4월 22일)**: 여러 배치의 순서와 의존 관계를 관리하는 도구 Airflow의 큰 버전이 나왔고, 2026년 12월 현재 3.4까지 왔다.[^airflow]

# 이어지는 레슨

## 먼저

- [중복 저장 막기](duplicate-save.md): 같은 데이터를 한 번만 넣는 유니크 인덱스와 멱등성

## 다음

- [문서가 AI 답변이 되기까지](rag-pipeline.md): 배치로 넣은 문서가 쓰이는 곳
- [데이터 이관](data-migration.md): 한 번만 하는 큰 배치, 빠진 데이터를 세는 방법
- [커넥션 풀](connection-pool.md): 일꾼을 늘릴 때 먼저 닿는 한계
- [대량 쓰기](batch-insert.md): 많은 행을 빠르게 넣는 방법
- [Python](../entities/python.md): 스레드, 프로세스, asyncio를 고르는 기준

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
