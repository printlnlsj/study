---
type: Entity
title: Spring Batch
description: 대량 작업을 chunk로 나눠 commit하고 실패한 곳부터 restart하는 batch 프레임워크. Job과 JobRepository, Skip과 Retry, Paging의 함정, Partitioning, Spring Batch 6까지.
tags: [spring-batch, spring, java, batch, backend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: spring-batch.lesson.json
sources:
  - id: domain
    resource: https://docs.spring.io/spring-batch/reference/domain.html
    title: "Spring Batch: The Domain Language of Batch"
  - id: repo
    resource: https://docs.spring.io/spring-batch/reference/job/configuring-repository.html
    title: "Spring Batch: Configuring a JobRepository"
  - id: running
    resource: https://docs.spring.io/spring-batch/reference/job/running.html
    title: "Spring Batch: Running a Job"
  - id: adv
    resource: https://docs.spring.io/spring-batch/reference/job/advanced-meta-data.html
    title: "Spring Batch: Advanced Metadata Usage"
  - id: tasklet
    resource: https://docs.spring.io/spring-batch/reference/step/tasklet.html
    title: "Spring Batch: TaskletStep"
  - id: commit
    resource: https://docs.spring.io/spring-batch/reference/step/chunk-oriented-processing/commit-interval.html
    title: "Spring Batch: The Commit Interval"
  - id: restart
    resource: https://docs.spring.io/spring-batch/reference/step/chunk-oriented-processing/restart.html
    title: "Spring Batch: Configuring a Step for Restart"
  - id: skip
    resource: https://docs.spring.io/spring-batch/reference/step/chunk-oriented-processing/configuring-skip.html
    title: "Spring Batch: Configuring Skip Logic"
  - id: retry
    resource: https://docs.spring.io/spring-batch/reference/step/chunk-oriented-processing/retry-logic.html
    title: "Spring Batch: Configuring Retry Logic"
  - id: flow
    resource: https://docs.spring.io/spring-batch/reference/step/controlling-flow.html
    title: "Spring Batch: Controlling Step Flow"
  - id: late
    resource: https://docs.spring.io/spring-batch/reference/step/late-binding.html
    title: "Spring Batch: Late Binding of Job and Step Attributes"
  - id: db
    resource: https://docs.spring.io/spring-batch/reference/readers-and-writers/database.html
    title: "Spring Batch: Database"
  - id: impl
    resource: https://docs.spring.io/spring-batch/reference/readers-and-writers/item-reader-writer-implementations.html
    title: "Spring Batch: Item Reader and Writer Implementations"
  - id: ind
    resource: https://docs.spring.io/spring-batch/reference/readers-and-writers/process-indicator.html
    title: "Spring Batch: Preventing State Persistence"
  - id: scale
    resource: https://docs.spring.io/spring-batch/reference/scalability.html
    title: "Spring Batch: Scaling and Parallel Processing"
  - id: test
    resource: https://docs.spring.io/spring-batch/reference/testing.html
    title: "Spring Batch: Unit Testing"
  - id: schema
    resource: https://docs.spring.io/spring-batch/reference/schema-appendix.html
    title: "Spring Batch: Meta-Data Schema"
  - id: micro
    resource: https://docs.spring.io/spring-batch/reference/spring-batch-observability/micrometer.html
    title: "Spring Batch: Micrometer support"
  - id: jfr
    resource: https://docs.spring.io/spring-batch/reference/spring-batch-observability/jfr.html
    title: "Spring Batch: Java Flight Recorder support"
  - id: new
    resource: https://docs.spring.io/spring-batch/reference/whatsnew.html
    title: "Spring Batch: What's new in Spring Batch 6"
  - id: mig
    resource: https://github.com/spring-projects/spring-batch/wiki/Spring-Batch-6.0-Migration-Guide
    title: "Spring Batch 6.0 Migration Guide"
  - id: rel
    resource: https://github.com/spring-projects/spring-batch/releases
    title: "Spring Batch: GitHub releases"
  - id: builder
    resource: https://raw.githubusercontent.com/spring-projects/spring-batch/v6.1.1/spring-batch-core/src/main/java/org/springframework/batch/core/step/builder/ChunkOrientedStepBuilder.java
    title: "Spring Batch 6.1.1 ChunkOrientedStepBuilder.java"
  - id: jpasrc
    resource: https://raw.githubusercontent.com/spring-projects/spring-batch/v6.1.1/spring-batch-infrastructure/src/main/java/org/springframework/batch/infrastructure/item/database/JpaPagingItemReader.java
    title: "Spring Batch 6.1.1 JpaPagingItemReader.java"
  - id: boot
    resource: https://docs.spring.io/spring-boot/reference/io/spring-batch.html
    title: "Spring Boot: Spring Batch"
  - id: howto
    resource: https://docs.spring.io/spring-boot/how-to/batch.html
    title: "Spring Boot: Batch Applications"
  - id: exit
    resource: https://docs.spring.io/spring-boot/reference/features/spring-application.html
    title: "Spring Boot: SpringApplication"
  - id: sched
    resource: https://docs.spring.io/spring-boot/reference/features/task-execution-and-scheduling.html
    title: "Spring Boot: Task Execution and Scheduling"
  - id: quartz
    resource: https://docs.spring.io/spring-boot/reference/io/quartz.html
    title: "Spring Boot: Quartz Scheduler"
  - id: shed
    resource: https://github.com/lukas-krecan/ShedLock
    title: "ShedLock README"
---

# 한 줄 정의

대량 데이터를 chunk 단위로 읽고 가공하고 쓰면서 진행 상황을 DB에 기록해, 중간에 실패해도 마지막 commit 다음부터 다시 시작할 수 있게 해 주는 Java batch 프레임워크다.

# 핵심 용어

- **Job과 Step**: Job은 batch 작업 하나, Step은 그 안의 독립된 단계.
- **JobInstance와 JobExecution**: JobInstance는 Job 이름과 identifying JobParameters로 정해지는 논리적인 실행, JobExecution은 실제로 돌린 시도 하나.
- **JobRepository**: 실행 기록을 저장하는 곳. JDBC면 `BATCH_`로 시작하는 table이다.
- **ExecutionContext**: 읽은 위치처럼 restart에 필요한 값을 저장하는 key-value 저장소.
- **Chunk-oriented processing**: read와 process는 한 건씩, write와 commit은 chunk 단위로 하는 처리 방식.
- **Tasklet**: chunk로 나눌 필요가 없는 작업을 담는 인터페이스.
- **Skip과 Retry**: Skip은 실패한 item을 건너뛰는 것, Retry는 같은 호출을 다시 하는 것.
- **Partitioning**: 데이터를 범위로 나눠 worker Step 여러 개가 따로 처리하게 하는 방식.

# 외워둘 숫자

- 확인한 버전: Spring Batch 6.1.1, Spring Boot 4.2.1. Java는 17 이상[^mig]
- `skipLimit` 기본값: 10. 11번째 skip에서 Step이 실패한다[^builder][^skip]
- `retryLimit` 기본값: 0. 6.0부터 첫 시도를 뺀 **재시도** 횟수다[^builder][^mig]
- Job 이름과 parameter가 같은 Job은 성공하면 끝: 한 JobInstance는 한 번만 `COMPLETED`가 된다[^domain]
- `BATCH_` metadata table: 6개[^schema]
- Spring Boot의 `@Scheduled` 스레드: 기본 1개[^sched]

# 전체 정리

## 시작하기: starter와 첫 Job

Spring Boot 4에서는 starter 이름부터 확인한다. `spring-boot-starter-batch`만 넣으면 실행 기록이 메모리에만 있고, DB에 남기려면 `spring-boot-starter-batch-jdbc`를 쓴다.

| starter | JobRepository | 프로세스를 다시 켠 뒤 restart |
|---|---|---|
| `spring-boot-starter-batch` | `ResourcelessJobRepository` | 안 된다. 기록이 없어 처음부터 한다 |
| `spring-boot-starter-batch-jdbc` | JDBC | 된다 |
| `spring-boot-starter-batch-data-mongodb` | MongoDB | 된다 |

첫째 것으로 1,000건 중 400건까지 저장하고 실패시킨 뒤 새 프로세스로 다시 돌려 봤다. 1번부터 다시 써서 Primary Key 중복으로 실패했다.

```java
@Bean
Step settleStep(JobRepository repo, PlatformTransactionManager tx,
    ItemReader<Order> reader, ItemWriter<Settlement> writer) {
  return new StepBuilder("settleStep", repo)
      .<Order, Settlement>chunk(100).transactionManager(tx)
      .reader(reader)
      .processor(o -> new Settlement(o.id(), o.amount() / 100))
      .writer(writer).build();
}

@Bean
Job settleJob(JobRepository repo, Step settleStep) {
  return new JobBuilder("settleJob", repo).start(settleStep).build();
}
```

Job Bean이 하나면 애플리케이션이 켜질 때 저절로 실행된다. 여러 개면 `spring.batch.job.name`으로 고른다.[^boot] 웹 서버 안에 Job을 함께 두었다면 `spring.batch.job.enabled=false`로 꺼 둔다. 켜 두면 **배포할 때마다 Job이 돈다**.

## JobParameters와 JobInstance

Job 이름과 identifying JobParameters가 "이 실행이 무엇인가"를 정한다.[^domain]

| 상황 | 결과 |
|---|---|
| 새 parameter로 시작 | 새 JobInstance, 새 JobExecution |
| 같은 parameter, 지난번이 `FAILED`나 `STOPPED` | 같은 JobInstance에 JobExecution 추가. 이어서 한다 |
| 같은 parameter, 지난번이 `COMPLETED` | `JobInstanceAlreadyCompleteException` |
| 같은 parameter, 지난번이 `STARTED` | `JobExecutionAlreadyRunningException` |

커맨드라인에서는 `--` 없이 넘긴다. `--`로 시작하면 Spring Boot의 property가 되고 Job은 무시한다.[^howto]

```bash
java -jar settle.jar --spring.batch.job.name=settleJob date=2026-12-24
```

- `name=value,type,identifying` 형식으로 타입과 identifying 여부를 적을 수 있다. 담당자 메모처럼 실행을 구분하지 않는 값은 `memo=rerun,java.lang.String,false`로 넘긴다.[^running]
- restart할 때는 **모든 parameter를 다시 적어야 한다**. non-identifying 값은 지난 실행에서 복사되지 않는다.[^howto]
- Step 안에서 parameter를 쓰려면 Bean에 `@StepScope`를 붙이고 `@Value("#{jobParameters['date']}")`로 받는다. 이렇게 Step이 시작할 때 Bean을 만드는 것을 **late binding**이라고 한다.[^late]
- 오늘 날짜를 코드에서 `LocalDate.now()`로 구하지 않는다. 어제 실패한 Job을 오늘 restart하면 다른 날짜를 처리한다.

## Metadata table

장애가 나면 로그보다 먼저 보는 곳이다. table은 6개다.[^schema]

| table | 담는 것 |
|---|---|
| `BATCH_JOB_INSTANCE` | Job 이름과 `JOB_KEY`(identifying parameter의 hash). 둘을 묶어 unique |
| `BATCH_JOB_EXECUTION` | 시도 하나의 시작, 끝, `STATUS`, `EXIT_MESSAGE` |
| `BATCH_JOB_EXECUTION_PARAMS` | 넘긴 parameter |
| `BATCH_STEP_EXECUTION` | Step의 read, write, skip, commit, rollback 횟수 |
| `BATCH_JOB_EXECUTION_CONTEXT` | Job의 ExecutionContext |
| `BATCH_STEP_EXECUTION_CONTEXT` | Step의 ExecutionContext. 읽은 위치가 여기 있다 |

최근 실패한 Step을 찾는 쿼리는 이렇다.

```sql
select i.job_name, s.step_name, s.status, s.read_count, s.write_count,
       s.rollback_count, s.exit_message
from batch_step_execution s
join batch_job_execution e on e.job_execution_id = s.job_execution_id
join batch_job_instance i on i.job_instance_id = e.job_instance_id
where s.status = 'FAILED'
order by s.start_time desc;
```

- `EXIT_MESSAGE`는 2,500자에서 잘린다. 전체 stack trace는 애플리케이션 로그에 남긴다.
- 운영 DB에는 `initialize-schema`에 맡기지 말고 jar 안의 DDL을 [Flyway](flyway.md) 같은 migration 도구로 넣는다.
- table은 실행할 때마다 늘어난다. 오래된 row를 지우는 정책을 세우되, **성공하지 못한 JobInstance는 지우지 않는다**. 지우면 새 Job으로 보고 처음부터 시작한다.[^schema]
- 인덱스는 기본 DDL에 거의 없다. 공식 문서에 자주 쓰는 `WHERE` 컬럼 목록이 있다.[^schema]

## Tasklet과 Chunk 고르기

**Tasklet**은 `execute()` 메서드 하나로 된 인터페이스다. `RepeatStatus.FINISHED`를 돌려줄 때까지 반복해서 불리고, 부를 때마다 트랜잭션 하나로 감싼다.[^tasklet] 여기서도 둘째 인자로 `tx`를 넘긴다. 빠뜨리면 chunk와 똑같이 실제 트랜잭션이 없다.

| 작업 | 고를 것 |
|---|---|
| 파일 옮기기, 임시 table 비우기, procedure 호출 | Tasklet |
| `INSERT … SELECT` 하나로 끝나는 집계 | Tasklet |
| 한 건씩 읽어 바꾸고 저장 | Chunk |
| 건수가 많아 중간부터 다시 해야 한다 | Chunk |

```java
@Bean
Step cleanupStep(JobRepository repo, PlatformTransactionManager tx, JdbcTemplate jdbc) {
  return new StepBuilder("cleanupStep", repo)
      .tasklet((contribution, ctx) -> {
        jdbc.update("delete from settlement");
        return RepeatStatus.FINISHED;
      }, tx).build();
}
```

SQL 한 문장으로 되는 일을 굳이 chunk로 만들지 않는다. DB 안에서 끝나는 집계는 데이터를 애플리케이션으로 가져오지 않는 쪽이 보통 빠르다.

반대로 Tasklet 하나에서 100만 건을 for 문으로 돌면 트랜잭션도 하나다. 첫 단계에서 본 문제로 돌아간다.

restart할 때 `COMPLETED`인 Step은 건너뛴다. 위의 정리 Step처럼 **매번 다시 돌아야 하는 Step**에는 `.allowStartIfComplete(true)`를 준다.[^restart] 다만 뒤 Step이 중간부터 이어서 한다면, 앞에서 지운 데이터까지 다시 만들지는 않는다. 둘을 함께 쓸 때 조심한다.

## ItemReader와 ItemWriter: Cursor와 Paging

직접 만들기 전에 이미 있는 구현을 찾는다. DB, 파일, JSON, XML, Kafka, MongoDB용이 있다.

| | Cursor | Paging |
|---|---|---|
| 동작 | 쿼리 한 번, `ResultSet`을 한 row씩 넘긴다 | page마다 쿼리를 새로 실행한다 |
| 대표 구현 | `JdbcCursorItemReader`, `JpaCursorItemReader` | `JdbcPagingItemReader`, `JpaPagingItemReader` |
| 커넥션 | Step이 끝날 때까지 하나를 잡는다 | page를 읽을 때만 쓴다 |
| 조심할 것 | 긴 작업에서 커넥션이 끊긴다 | 처리하며 조건이 바뀌면 row가 빠진다 |

`JdbcPagingItemReader`는 `sortKeys`로 다음 page의 조건을 만든다. unique한 컬럼이어야 한다.[^db] JPA의 fetch join, N+1은 [JPA와 Hibernate](jpa-hibernate.md)에서 다룬다.

쓰기는 `JdbcBatchItemWriter`가 기본 선택이다. chunk 하나를 JDBC batch 하나로 보낸다.

```java
new JdbcBatchItemWriterBuilder<Settlement>()
    .dataSource(dataSource)
    .sql("insert into settlement(order_id, fee) values (:orderId, :fee)")
    .beanMapped()
    .build();
```

- 파일은 `FlatFileItemReader`(CSV)와 `FlatFileItemWriter`를 쓴다. **thread-safe하지 않다.**[^impl]
- 한 item을 여러 곳에 쓸 때는 `CompositeItemWriter`, 종류에 따라 나눌 때는 `ClassifierCompositeItemWriter`를 쓴다.
- reader를 다른 객체로 감쌌다면 안쪽 것을 `.stream(reader)`로 등록한다. 빠뜨리면 `open()`이 불리지 않아 위치가 저장되지 않는다.
- 외부 API를 부르는 writer는 rollback되지 않는다. chunk가 실패하면 같은 요청이 다시 나가므로 [멱등성](../concepts/duplicate-save.md)이 필요하다.

## Fault Tolerance: Skip, Retry, Listener

Skip과 Retry를 고르는 기준은 단계에서 다뤘다. 여기서는 설정과 부작용을 본다.

```java
.<Order, Settlement>chunk(100).transactionManager(tx)
.reader(reader).processor(processor).writer(writer)
.faultTolerant()
.skip(InvalidOrderException.class).skipLimit(100)
.retry(ResourceAccessException.class).retryLimit(3)
.build();
```

실제로 1,000건 중 3건이 잘못된 데이터를 돌려 비교했다.

| 실패한 곳 | 저장 | rollback | processor 호출 |
|---|---|---|---|
| `ItemProcessor` | 997건 | 0번 | 1,000번 |
| `ItemWriter` | 997건 | 6번 | 1,300번 |

writer에서 실패하면 chunk를 item 하나씩 다시 쓴다. 이때 **processor도 다시 불린다**. processor 안에서 메일을 보내거나 외부 API를 부르면 두 번 나간다. 부작용은 processor에 두지 않는다. 피할 수 없으면 결과를 기억하는 `processorNonTransactional()`을 검토한다.

- skip한 item은 반드시 남긴다. `SkipListener`에서 별도 table에 적고, 사람이 다시 처리할 길을 만든다.
- `skip(Exception.class)`은 쓰지 않는다. 프로그램 버그까지 조용히 건너뛰고 `COMPLETED`가 된다.
- 6.0부터 listener가 던진 exception은 skip이나 retry 대상이 아니다. Step이 바로 실패한다.[^mig]

## Flow와 Decider

Step의 결과에 따라 다음 Step을 고를 때 쓴다. 기본은 앞 Step이 성공해야 다음으로 간다.

`.on()`은 `BatchStatus`가 아니라 **`ExitStatus`**를 비교한다.[^flow] 둘은 보통 같지만 다르다. `BatchStatus`는 프레임워크가 정하는 enum이고, `ExitStatus`는 직접 바꿀 수 있는 문자열이다.

Step의 결과가 아닌 조건으로 나누려면 `JobExecutionDecider`를 쓴다.

```java
@Bean
JobExecutionDecider hasOrders(JdbcTemplate jdbc) {
  return (job, step) -> new FlowExecutionStatus(
      jdbc.queryForObject("select count(*) from orders", Integer.class) > 0 ? "YES" : "NO");
}

@Bean
Job dailyJob(JobRepository repo, Step cleanupStep, JobExecutionDecider hasOrders, Step partitionedStep) {
  return new JobBuilder("dailyJob", repo)
      .start(cleanupStep).next(hasOrders)
      .on("YES").to(partitionedStep)
      .from(hasOrders).on("NO").end("NOOP")
      .end().build();
}
```

주문이 있을 때와 없을 때의 `BatchStatus`와 `ExitStatus`다.

```text
COMPLETED COMPLETED
COMPLETED NOOP
```

| 끝내는 방법 | BatchStatus | restart |
|---|---|---|
| `.end()` | `COMPLETED` | 안 된다 |
| `.fail()` | `FAILED` | 된다 |
| `.stopAndRestart(step)` | `STOPPED` | 지정한 Step부터 된다 |

`.on("FAILED").to(alertStep)`처럼 실패를 받아 다른 Step으로 보내면, 뒤 Step이 성공해 **Job 전체가 `COMPLETED`가 될 수 있다**. 알림은 `JobExecutionListener`로 보내는 편이 안전하다. 분기가 많아지면 Job을 나누고 순서는 Scheduler에 맡긴다.

## Scaling: Multi-threaded Step과 Partitioning

먼저 한 스레드로 잰다. 인덱스와 JDBC batch만 고쳐도 충분할 때가 많다.

| 방식 | 병렬로 도는 것 | 맞는 경우 |
|---|---|---|
| Multi-threaded Step | 6부터는 `process`만 | processor가 느리다(외부 API) |
| Parallel Steps (`split`) | 서로 상관없는 Step | 주문 정산과 회원 집계를 함께 |
| Partitioning | Step 전체 | 데이터를 범위로 나눌 수 있다 |
| Remote chunking, remote partitioning | 다른 서버 | 한 대로 부족하다 |

`.taskExecutor()`를 붙인 Step에서 스레드 이름을 찍었다.

```text
read=[main] process=[w-1, w-2, w-3, w-4] write=[main]
```

5까지는 chunk마다 스레드가 달라 reader를 thread-safe하게 감싸야 했다. 6에서는 read와 write가 한 스레드다.[^scale] 대신 **읽기나 쓰기가 느리면 multi-threaded Step으로 빨라지지 않는다**. 그때는 partitioning을 쓴다.

```java
@Bean
Step partitionedStep(JobRepository repo, Partitioner idRange, Step workerStep) {
  return new StepBuilder("partitionedStep", repo)
      .partitioner("workerStep", idRange).step(workerStep)
      .gridSize(4).taskExecutor(new SimpleAsyncTaskExecutor("part-")).build();
}

@Bean
@StepScope
JdbcCursorItemReader<Order> partReader(DataSource ds,
    @Value("#{stepExecutionContext['from']}") Long from,
    @Value("#{stepExecutionContext['to']}") Long to) {
  return new JdbcCursorItemReaderBuilder<Order>().name("partReader").dataSource(ds)
      .sql("select id, amount from orders where id between ? and ? order by id")
      .queryArguments(from, to).dataRowMapper(Order.class).build();
}
```

`Partitioner`가 id 범위를 넷으로 나눠 ExecutionContext에 넣고, worker Step 넷이 250건씩 처리했다. 실패하면 **실패한 partition만** 다시 돈다. id가 한쪽에 몰려 있으면 한 worker만 오래 돈다. worker 수만큼 DB 커넥션이 필요하므로 커넥션 풀 크기도 함께 본다.

## Scheduler 연동

Spring Batch는 Scheduler가 아니다. 언제 시작할지는 밖에서 정한다.

| 방법 | 맞는 경우 | 조심할 것 |
|---|---|---|
| `@Scheduled` | 서버 한 대, 단순한 주기 | 서버가 둘이면 두 번 돈다 |
| `@Scheduled` + ShedLock | 서버 여러 대 | lock만 한다. 놓친 실행을 채워 주지 않는다[^shed] |
| Quartz | 주기를 DB에 저장하고 여러 서버가 나눠 실행 | table과 설정이 늘어난다[^quartz] |
| cron, Kubernetes CronJob, workflow 도구 | batch를 별도 프로세스로 띄운다 | exit code를 돌려줘야 한다 |

```java
@Scheduled(cron = "0 0 2 * * *", zone = "Asia/Seoul")
@SchedulerLock(name = "settleJob", lockAtMostFor = "3h", lockAtLeastFor = "5m")
void settle() throws Exception {
  var params = new JobParametersBuilder()
      .addLocalDate("date", LocalDate.now(ZoneId.of("Asia/Seoul")).minusDays(1))
      .toJobParameters();
  jobOperator.start(settleJob, params);
}
```

- `lockAtMostFor`는 서버가 죽었을 때 lock이 풀리는 시간이다. 평소 실행 시간보다 **넉넉히 길게** 잡는다. 짧으면 도는 중에 lock이 풀려 다른 서버가 또 시작한다.[^shed]
- `date`가 같으면 JobInstance도 같다. lock이 뚫려도 JobRepository가 두 번째 실행을 거절하는 두 번째 방어선이 된다.
- `@Scheduled`의 스레드는 기본 하나다.[^sched] 긴 Job이 돌면 다른 `@Scheduled`가 모두 밀린다. `spring.task.scheduling.pool.size`를 늘리거나 Job을 비동기로 시작한다.
- 별도 프로세스라면 `main`에서 `System.exit(SpringApplication.exit(SpringApplication.run(App.class, args)))`로 끝낸다.[^exit] 빠뜨린 채 Job을 실패시켜 보니 Job은 `FAILED`인데 **exit code는 0**이었다. 넣으니 5가 나왔다. Scheduler는 exit code만 보고 성공을 판단한다.

## Test

Job 전체를 돌리는 test와, processor처럼 로직만 보는 unit test를 나눈다. 규칙은 대부분 processor에 있으므로 unit test가 많아야 한다. test에는 `spring-boot-starter-batch-jdbc-test`를 넣는다.

```java
@SpringBatchTest
@SpringBootTest(properties = "spring.batch.job.enabled=false")
class DailyJobTest {
  @Autowired JobOperatorTestUtils utils;
  @Autowired JobRepositoryTestUtils repository;
  @Autowired JdbcTemplate jdbc;

  @BeforeEach
  void setUp(@Autowired @Qualifier("dailyJob") Job dailyJob) {
    repository.removeJobExecutions();
    utils.setJob(dailyJob);
    jdbc.update("delete from orders");
    jdbc.update("insert into orders values (1, 'READY', 10000), (2, 'READY', 25000)");
  }

  @Test
  void settlesEveryOrder() throws Exception {
    var execution = utils.startJob();
    assertThat(execution.getStatus()).isEqualTo(BatchStatus.COMPLETED);
    assertThat(jdbc.queryForList("select fee from settlement order by order_id", Integer.class))
        .containsExactly(100, 250);
  }
}
```

- `@SpringBatchTest`가 `JobOperatorTestUtils`와 `JobRepositoryTestUtils`를 Bean으로 넣어 준다.[^test] `startStep("settleStep")`으로 Step 하나만 돌릴 수도 있다.
- test 메서드에 `@Transactional`을 붙이지 않는다. Step은 스스로 commit한다. 데이터는 `@BeforeEach`에서 직접 정리한다.
- `COMPLETED`만 확인하지 않는다. Paging 단계에서 봤듯 **절반만 처리해도 `COMPLETED`다**. 건수와 합계를 확인한다.
- chunk 크기보다 많은 데이터, 중간 실패 뒤 restart를 한 번씩 test한다. JUnit 작성법은 [JUnit과 Mockito](junit-mockito.md)에 있다.

## Monitoring과 장애 대응

Micrometer metrics는 기본으로 꺼져 있다. `ObservationRegistry` Bean을 넣어야 기록한다.[^micro]

| metric | 보는 것 |
|---|---|
| `spring.batch.job` | Job 실행 시간과 상태 |
| `spring.batch.step` | Step 실행 시간 |
| `spring.batch.item.process` | item 하나의 처리 시간 |
| `spring.batch.chunk.write` | chunk 쓰기 시간 |

짧게 살다 끝나는 프로세스는 Prometheus가 수집하러 오기 전에 사라진다. push 방식으로 보내거나 metadata table을 조회해 알린다. 어디서 시간을 쓰는지 볼 때는 JFR event도 쓸 수 있다.[^jfr]

알림은 세 가지를 건다.

1. **실패했다**: `JobExecutionListener.afterJob()`에서 상태를 본다.
2. **시작하지 않았다**: 정해진 시각이 지났는데 오늘 날짜의 `COMPLETED`가 없다. 실패 알림만으로는 못 잡는다.
3. **건수가 이상하다**: `READ_COUNT`가 0이거나 평소와 크게 다르다.

장애가 나면 이 순서로 본다.

1. `BATCH_JOB_EXECUTION`에서 상태를 본다. `FAILED`면 원인을 고치고 같은 parameter로 다시 시작한다.
2. `STARTED`인데 프로세스가 없으면, 정말 죽었는지 확인하고 `recover()`한다.[^adv]
3. 다시 돌리면 안 되는 실행은 `abandon()`으로 `ABANDONED` 표시를 한다. restart 대상에서 빠진다.

멈춰야 할 때는 `jobOperator.stop()`을 쓴다. 바로 끊지 않고 도는 chunk를 마친 뒤 `STOPPED`가 된다.

## Spring Batch 5에서 6으로

Spring Boot 4로 올리면 Spring Batch도 6이 된다. 컴파일 오류로 드러나는 것보다 **조용히 바뀌는 것**이 위험하다.[^mig]

| 바뀐 것 | 5 | 6 |
|---|---|---|
| 기본 JobRepository | JDBC | `ResourcelessJobRepository` |
| Job 시작 | `JobLauncher` | `JobOperator` |
| 조회 | `JobExplorer` | `JobRepository`가 함께 맡는다 |
| chunk 설정 | `chunk(100, tx)` | `chunk(100).transactionManager(tx)` |
| `retryLimit(3)` | 처음 포함 3번 | 처음 1번 + 재시도 3번 |
| retry하는 곳 | rollback하고 새 트랜잭션에서 | 같은 트랜잭션 안에서 |
| multi-threaded Step | chunk마다 다른 스레드 | process만 병렬 |
| sequence 이름 | `BATCH_JOB_SEQ` | `BATCH_JOB_INSTANCE_SEQ` |
| 패키지 | `org.springframework.batch.item` | `org.springframework.batch.infrastructure.item` |

DB는 jar 안의 `migration/6.0` 스크립트로 바꾼다. PostgreSQL은 한 줄이다.

```sql
ALTER SEQUENCE BATCH_JOB_SEQ RENAME TO BATCH_JOB_INSTANCE_SEQ;
```

올리기 전에 할 일은 세 가지다. 돌고 있거나 실패한 채 남은 Job을 모두 끝낸다. starter를 `-batch-jdbc`로 바꾼다. 일부러 중간에 실패시켜 **rollback된 건수와 restart 결과**를 test로 확인한다.

## 더 깊이

- **Remote chunking과 remote partitioning**: 메시지 브로커로 다른 서버에 일을 나눈다. [공식 문서](https://docs.spring.io/spring-batch/reference/spring-batch-integration.html)
- **파일 형식**: 고정 길이, 구분자, 여러 row로 된 record를 읽는 방법. [공식 문서](https://docs.spring.io/spring-batch/reference/readers-and-writers/flat-files.html)
- **ItemReader와 ItemWriter 전체 목록**: 직접 만들기 전에 확인한다. thread-safe 여부도 적혀 있다. [공식 문서](https://docs.spring.io/spring-batch/reference/appendix.html)
- **Process Indicator 패턴**: 처리 표시 컬럼으로 읽을 때의 restart. [공식 문서](https://docs.spring.io/spring-batch/reference/readers-and-writers/process-indicator.html)
- **Metadata schema**: 컬럼 하나하나의 뜻과 인덱스 권장 사항. [공식 문서](https://docs.spring.io/spring-batch/reference/schema-appendix.html)

# 면접 질문

## Chunk-oriented processing을 설명해 주세요

item을 한 건씩 읽고 가공해 chunk 크기만큼 모은 뒤, 한 번에 쓰고 commit하는 방식이다. 트랜잭션 경계가 chunk다. 그래서 중간에 실패하면 그 chunk만 rollback되고 앞의 chunk는 남는다.

진행 위치를 담은 ExecutionContext도 chunk와 함께 commit된다. 1,000건을 100건씩 처리하다 457번째에서 실패하면 400건이 남고, 같은 JobParameters로 다시 시작하면 401번부터 한다.

## JobInstance와 JobExecution은 어떻게 다른가요?

JobInstance는 "12월 24일 정산"이라는 논리적인 실행이고, JobExecution은 그것을 실제로 돌린 시도다. 한 번 실패하고 다시 해서 성공했다면 JobInstance는 하나, JobExecution은 둘이다.

구분은 Job 이름과 identifying JobParameters로 한다.[^domain] 그래서 parameter에는 `date`처럼 업무 의미가 있는 값을 넣는다. 현재 시각을 넣으면 매번 새 JobInstance가 되어 restart도, 중복 실행 방지도 잃는다.

## batch가 오류 없이 끝났는데 절반만 처리됐습니다. 왜 그럴까요?

Paging reader가 읽는 조건을 처리하면서 바꾸고 있는지 본다. `status = 'READY'`로 읽어 `DONE`으로 바꾸면, 첫 page를 처리한 뒤 결과가 줄어드는데 OFFSET은 그대로 늘어난다. 그만큼 건너뛴다.

마지막으로 읽은 key 다음부터 읽는 `JdbcPagingItemReader`나 cursor 방식으로 바꾼다. 처리 표시로 읽는다면 `saveState(false)`도 준다.[^ind] 그리고 끝날 때 남은 `READY` 건수를 확인한다.

## 서버가 여러 대인데 batch가 두 번 돌지 않게 하려면요?

두 겹으로 막는다. 먼저 ShedLock 같은 lock으로 한 서버만 시작하게 한다. lock은 시간이 지나면 풀리므로 이것만 믿지 않는다.[^shed]

다음은 JobRepository다. 모든 서버가 같은 DB를 쓰고 `date`를 identifying parameter로 넘기면, 같은 JobInstance가 이미 돌고 있거나 끝났을 때 거절된다. 그래도 결과 table에는 Unique 제약을 둔다.

## batch가 느립니다. 어디부터 보나요?

read, process, write 중 어디가 느린지부터 잰다. read가 느리면 인덱스와 쿼리, write가 느리면 JDBC batch와 chunk 크기, process가 느리면 외부 호출을 본다.

그다음이 병렬화다. process만 느리면 multi-threaded Step, 전체가 느리고 범위로 나눌 수 있으면 partitioning을 쓴다. 6에서는 multi-threaded Step이 read와 write를 병렬로 하지 않는다는 점을 확인한다.[^scale]

## Spring Batch를 쓰지 말아야 할 때는요?

SQL 하나로 끝나는 집계, 몇 초면 끝나고 처음부터 다시 해도 되는 작업에는 과하다. table 6개와 개념이 따라온다. `@Scheduled` 메서드 하나로 충분하다.

들어오는 즉시 처리해야 하는 이벤트에는 메시지 브로커가 맞다. Spring Batch는 양이 많고, 중간 실패가 비싸고, 실행 이력이 필요한 작업에 쓴다.

# 최신 동향

- **Spring Batch 6.0**: 2025년 11월에 나왔다. 기본 JobRepository가 `ResourcelessJobRepository`로 바뀌었고, chunk 처리를 새로 구현했다. `JobOperator.recover()`와 정상 종료용 shutdown hook도 들어왔다.[^new]
- **Spring Batch 6.1**: 2026년 11월에 나왔다. JobParameters를 바로 주입받는 `@JobParameter`가 생겼다. chunk 처리를 여러 스레드에 나눠 주는 local chunking이 core로 옮겨 왔다.[^new] 12월 24일 기준 최신은 6.1.1이다.[^rel]
- **MongoDB JobRepository 자동 설정**: RDB 없이도 실행 기록을 남길 수 있다. Spring Boot가 전용 starter로 지원한다.[^boot]

# 이어지는 레슨

## 먼저

- [배치 처리](../concepts/batch-processing.md): chunk, restart, 멱등성을 프레임워크 없이 이해하기
- [Spring Boot](spring-boot.md): Bean, 자동 설정, starter

## 다음

- [JPA와 Hibernate](jpa-hibernate.md): 대량 처리에서 영속성 컨텍스트가 커지는 문제
- [중복 저장 막기](../concepts/duplicate-save.md): 같은 item이 두 번 처리돼도 안전하게
- [JUnit과 Mockito](junit-mockito.md): processor의 규칙을 unit test로 확인하기
- [전자정부 표준프레임워크](egovframe.md): `bat-core`로 확장한 Spring Batch와 Center Cut

[^domain]: Spring Batch: The Domain Language of Batch
[^repo]: Spring Batch: Configuring a JobRepository
[^running]: Spring Batch: Running a Job
[^adv]: Spring Batch: Advanced Metadata Usage
[^tasklet]: Spring Batch: TaskletStep
[^commit]: Spring Batch: The Commit Interval
[^restart]: Spring Batch: Configuring a Step for Restart
[^skip]: Spring Batch: Configuring Skip Logic
[^retry]: Spring Batch: Configuring Retry Logic
[^flow]: Spring Batch: Controlling Step Flow
[^late]: Spring Batch: Late Binding of Job and Step Attributes
[^db]: Spring Batch: Database
[^impl]: Spring Batch: Item Reader and Writer Implementations
[^ind]: Spring Batch: Preventing State Persistence
[^scale]: Spring Batch: Scaling and Parallel Processing
[^test]: Spring Batch: Unit Testing
[^schema]: Spring Batch: Meta-Data Schema
[^micro]: Spring Batch: Micrometer support
[^jfr]: Spring Batch: Java Flight Recorder support
[^new]: Spring Batch: What's new in Spring Batch 6
[^mig]: Spring Batch 6.0 Migration Guide
[^rel]: Spring Batch: GitHub releases
[^builder]: Spring Batch 6.1.1 ChunkOrientedStepBuilder.java
[^jpasrc]: Spring Batch 6.1.1 JpaPagingItemReader.java
[^boot]: Spring Boot: Spring Batch
[^howto]: Spring Boot: Batch Applications
[^exit]: Spring Boot: SpringApplication
[^sched]: Spring Boot: Task Execution and Scheduling
[^quartz]: Spring Boot: Quartz Scheduler
[^shed]: ShedLock README
