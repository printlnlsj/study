---
type: Entity
title: OpenTelemetry와 LLM Observability
description: log, metric, trace를 만들고 보내는 표준. Context Propagation, Collector, sampling으로 느린 구간을 찾고, LLM 호출의 token·비용·prompt를 안전하게 남기는 법까지.
tags: [observability, tracing, llm, infra]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: opentelemetry.lesson.json
sources:
  - id: prop
    resource: https://opentelemetry.io/docs/concepts/context-propagation/
    title: "OpenTelemetry: Context propagation"
  - id: w3c2
    resource: https://www.w3.org/TR/trace-context-2/
    title: "W3C: Trace Context Level 2"
  - id: traces
    resource: https://opentelemetry.io/docs/concepts/signals/traces/
    title: "OpenTelemetry: Traces"
  - id: metrics
    resource: https://opentelemetry.io/docs/concepts/signals/metrics/
    title: "OpenTelemetry: Metrics"
  - id: logs
    resource: https://opentelemetry.io/docs/concepts/signals/logs/
    title: "OpenTelemetry: Logs"
  - id: baggage
    resource: https://opentelemetry.io/docs/concepts/signals/baggage/
    title: "OpenTelemetry: Baggage"
  - id: profiles
    resource: https://opentelemetry.io/docs/concepts/signals/profiles/
    title: "OpenTelemetry: Profiles"
  - id: sampling
    resource: https://opentelemetry.io/docs/concepts/sampling/
    title: "OpenTelemetry: Sampling"
  - id: tailproc
    resource: https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/processor/tailsamplingprocessor
    title: "OpenTelemetry Collector: Tail Sampling Processor"
  - id: msg
    resource: https://opentelemetry.io/docs/specs/semconv/messaging/messaging-spans/
    title: "OpenTelemetry: Messaging spans"
  - id: genai
    resource: https://github.com/open-telemetry/semantic-conventions-genai/tree/main/docs
    title: "OpenTelemetry: GenAI Semantic Conventions"
  - id: genairel
    resource: https://github.com/open-telemetry/semantic-conventions-genai/releases
    title: "OpenTelemetry: GenAI Semantic Conventions releases"
  - id: svc
    resource: https://opentelemetry.io/docs/specs/semconv/resource/service/
    title: "OpenTelemetry: Service resource"
  - id: env
    resource: https://opentelemetry.io/docs/specs/otel/configuration/sdk-environment-variables/
    title: "OpenTelemetry: SDK environment variables"
  - id: otlp
    resource: https://opentelemetry.io/docs/specs/otlp/
    title: "OpenTelemetry: OTLP specification"
  - id: tracesdk
    resource: https://opentelemetry.io/docs/specs/otel/trace/sdk/
    title: "OpenTelemetry: Tracing SDK specification"
  - id: metricsdk
    resource: https://opentelemetry.io/docs/specs/otel/metrics/sdk/
    title: "OpenTelemetry: Metrics SDK specification"
  - id: card
    resource: https://opentelemetry.io/blog/2026/cardinality-limits-in-opentelemetry/
    title: "OpenTelemetry Blog: Metric cardinality limits"
  - id: jagent
    resource: https://opentelemetry.io/docs/zero-code/java/agent/getting-started/
    title: "OpenTelemetry: Java agent"
  - id: jperf
    resource: https://opentelemetry.io/docs/zero-code/java/agent/performance/
    title: "OpenTelemetry: Java agent performance"
  - id: jmdc
    resource: https://github.com/open-telemetry/opentelemetry-java-instrumentation/blob/main/docs/logger-mdc-instrumentation.md
    title: "OpenTelemetry: Java agent logger MDC"
  - id: jstart
    resource: https://opentelemetry.io/docs/zero-code/java/spring-boot-starter/
    title: "OpenTelemetry: Spring Boot starter"
  - id: pyzero
    resource: https://opentelemetry.io/docs/zero-code/python/
    title: "OpenTelemetry: Python zero-code instrumentation"
  - id: colconf
    resource: https://opentelemetry.io/docs/collector/configuration/
    title: "OpenTelemetry: Collector configuration"
  - id: colres
    resource: https://opentelemetry.io/docs/collector/resiliency/
    title: "OpenTelemetry: Collector resiliency"
  - id: colgw
    resource: https://opentelemetry.io/docs/collector/deploy/gateway/
    title: "OpenTelemetry: Gateway deployment pattern"
  - id: colag
    resource: https://opentelemetry.io/docs/collector/deploy/agent/
    title: "OpenTelemetry: Agent deployment pattern"
  - id: batch
    resource: https://opentelemetry.io/blog/2026/collector-batching-migration/
    title: "OpenTelemetry Blog: Deprecating the Collector Batch Processor"
  - id: memlim
    resource: https://github.com/open-telemetry/opentelemetry-collector/tree/main/processor/memorylimiterprocessor
    title: "OpenTelemetry Collector: Memory Limiter"
  - id: sens
    resource: https://opentelemetry.io/docs/security/handling-sensitive-data/
    title: "OpenTelemetry: Handling sensitive data"
  - id: spanev
    resource: https://opentelemetry.io/blog/2026/deprecating-span-events/
    title: "OpenTelemetry Blog: Deprecating Span Events API"
  - id: grad
    resource: https://opentelemetry.io/blog/2026/otel-graduates/
    title: "OpenTelemetry Blog: CNCF Graduated Project"
  - id: j3
    resource: https://opentelemetry.io/blog/2026/java-agent-3.0-preview/
    title: "OpenTelemetry Blog: Java agent 3.0 preview"
  - id: jrel
    resource: https://github.com/open-telemetry/opentelemetry-java-instrumentation/releases
    title: "OpenTelemetry Java Instrumentation: Releases"
  - id: status
    resource: https://opentelemetry.io/status/
    title: "OpenTelemetry: Status"
  - id: lf
    resource: https://langfuse.com/integrations/native/opentelemetry
    title: "Langfuse: OpenTelemetry"
  - id: ph
    resource: https://arize.com/docs/phoenix/tracing/llm-traces
    title: "Arize Phoenix: Tracing"
  - id: lsm
    resource: https://docs.langchain.com/langsmith/trace-with-opentelemetry
    title: "LangSmith: Trace with OpenTelemetry"
  - id: jaeger
    resource: https://www.jaegertracing.io/docs/latest/
    title: "Jaeger: Documentation"
  - id: tempo
    resource: https://grafana.com/docs/tempo/latest/
    title: "Grafana Tempo: Documentation"
  - id: prom
    resource: https://prometheus.io/docs/guides/opentelemetry/
    title: "Prometheus: Using Prometheus as an OpenTelemetry backend"
  - id: sre
    resource: https://sre.google/workbook/alerting-on-slos/
    title: "Google SRE Workbook: Alerting on SLOs"
---

# 한 줄 정의

OpenTelemetry는 log, metric, trace를 만들고 모아 보내는 방법의 표준이고, 요청 하나를 `trace_id`로 끝까지 이어 어느 구간이 느리고 틀렸는지 찾게 해 준다.

# 핵심 용어

- **trace와 span**: span은 작업 하나, trace는 같은 `trace_id`를 가진 span의 tree.
- **Context Propagation**: `trace_id`와 부모 span id를 다음 서비스로 넘기는 일. HTTP에서는 `traceparent` header를 쓴다.
- **Resource**: 신호를 만든 주체의 정보. `service.name`이 대표다.
- **Semantic Conventions**: span과 속성의 이름을 정한 약속. LLM용은 `gen_ai.*`다.
- **OTLP**: OpenTelemetry의 전송 프로토콜.
- **Collector**: telemetry를 받아 가공하고 내보내는 프로세스.
- **head / tail sampling**: 시작할 때 정하는 sampling과 끝난 뒤 보고 정하는 sampling.
- **cardinality**: metric 속성 조합의 수. 시계열의 수이자 비용이다.
- **instrumentation**: span과 metric을 만드는 코드. zero-code(자동)와 manual이 있다.

# 외워둘 숫자

- OTLP 기본 포트: gRPC 4317, HTTP 4318[^otlp]
- `traceparent`: `버전-trace_id(32자리 16진수)-span_id(16자리)-flags(2자리)`[^w3c2]
- 기본 sampler: `parentbased_always_on`, 즉 부모를 따르고 없으면 전부 남긴다[^env]
- BatchSpanProcessor: 5초마다 또는 512개가 모이면 보낸다. queue 2,048개를 넘으면 버린다[^env]
- metric의 cardinality limit 기본값: 2,000[^metricsdk]
- tail sampling의 `decision_wait` 기본값: 30초[^tailproc]

# 전체 정리

## 시작하기와 Instrumentation

SDK는 네 조각이다. **TracerProvider**(설정의 중심), **Resource**(누가 보냈나), **SpanProcessor**(언제 보내나), **Exporter**(어디로 보내나).[^tracesdk]

```python
from opentelemetry import trace
from opentelemetry.sdk.resources import Resource
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import ConsoleSpanExporter, SimpleSpanProcessor

provider = TracerProvider(resource=Resource.create({"service.name": "order"}))
provider.add_span_processor(SimpleSpanProcessor(ConsoleSpanExporter()))
trace.set_tracer_provider(provider)
tracer = trace.get_tracer("shop")

with tracer.start_as_current_span("POST /orders") as span:
    span.set_attribute("order.id", 7)
```

출력의 일부다(줄인 예시).

```json
{
  "name": "POST /orders",
  "context": { "trace_id": "0xa9e89a66e76a43406b3413d83e1033c3", "span_id": "0x739fac06395a28a4" },
  "parent_id": null,
  "status": { "status_code": "UNSET" },
  "attributes": { "order.id": 7 },
  "resource": { "attributes": { "service.name": "order", "telemetry.sdk.version": "1.46.2" } }
}
```

운영에서는 `SimpleSpanProcessor`를 쓰지 않는다. span마다 전송이 끝날 때까지 기다린다. `BatchSpanProcessor`와 OTLP exporter로 바꾼다.

라이브러리는 **API**만 의존하고 애플리케이션이 **SDK**를 설치한다. SDK가 없으면 API는 아무 일도 하지 않으므로 라이브러리에 넣어도 부담이 작다.

실제 서비스에서는 이렇게 하나씩 만들지 않는다. HTTP, DB, 메시지 라이브러리는 이미 만들어진 instrumentation이 span을 만들어 준다. 먼저 자동으로 붙이고, 업무 의미가 있는 곳만 직접 더한다.

| 방법 | 어떻게 | 맞는 때 |
|---|---|---|
| Java agent | `-javaagent`로 bytecode를 고친다 | Spring Boot의 기본 선택[^jagent] |
| Spring Boot starter | 의존성으로 넣는다 | Native Image, agent를 못 쓸 때[^jstart] |
| Python zero-code | `opentelemetry-instrument`가 라이브러리를 monkey patch한다 | 코드를 못 고칠 때[^pyzero] |
| manual | `start_as_current_span` | 결제 승인, 추천 계산 같은 업무 단위 |

```bash
# Java
java -javaagent:opentelemetry-javaagent.jar -Dotel.service.name=order -jar app.jar

# Python
pip install opentelemetry-distro opentelemetry-exporter-otlp
opentelemetry-bootstrap -a install
OTEL_SERVICE_NAME=assistant opentelemetry-instrument python app.py
```

FastAPI는 코드에서 `FastAPIInstrumentor.instrument_app(app)`, 나가는 요청은 `HTTPXClientInstrumentor().instrument()`로 켠다. 단계의 trace는 이 둘로 얻은 것이다.

- 모든 메서드에 span을 붙이지 않는다. 너무 많으면 읽을 수 없고 overhead도 는다.
- SDK 초기화는 다른 라이브러리를 불러오기 전에 한다. 이미 만들어진 HTTP client와 DB engine에는 instrumentation이 붙지 않는 경우가 있다.
- 짧은 스크립트는 끝나기 전에 `provider.shutdown()`을 부른다. 안 부르면 queue에 남은 span을 잃을 수 있다.


## Signal: trace, metric, log, baggage, profile

세 가지의 역할은 단계에서 다뤘다. 규격에는 두 가지가 더 있다.

| signal | 담는 것 | 상태 |
|---|---|---|
| trace | 요청 하나의 길. span의 tree | Stable |
| metric | 모아 둔 숫자 | API·프로토콜 Stable |
| log | 시각이 있는 기록. `trace_id`로 이어진다 | Stable[^logs] |
| baggage | 서비스 사이로 함께 넘기는 key-value | Stable |
| profile | 코드의 어느 줄이 CPU와 메모리를 쓰나 | Alpha[^profiles] |

span에는 이런 것이 들어 있다.[^traces]

- **kind**: `SERVER`(받은 요청), `CLIENT`(보낸 요청), `PRODUCER`·`CONSUMER`(메시지), `INTERNAL`.
- **status**: `Unset`, `Ok`, `Error`. 오류가 나면 `Error`로 바꿔야 tail sampling과 alert가 알아본다.
- **attribute**: 검색과 집계에 쓰는 key-value.
- **link**: 부모가 아닌 다른 span을 가리키는 참조.

**baggage**는 `tenant.id` 같은 값을 아래 서비스까지 넘긴다. HTTP header에 그대로 실리므로 **비밀값과 개인정보를 넣지 않는다**. 외부 API로도 나갈 수 있다.[^prop] 또 baggage에 넣는다고 span 속성이 되지는 않는다. 읽어서 직접 붙여야 한다.[^baggage]

span event(`add_event`, `record_exception`)는 2026년 3월에 API 폐기가 발표됐다. 새 코드는 log로 남기고 `trace_id`로 잇는다.[^spanev]

## Resource와 Semantic Conventions

같은 뜻의 속성을 서비스마다 `userId`, `user_id`, `uid`로 적으면 한 번에 검색할 수 없다. **Semantic Conventions**는 이름을 하나로 정한 표준이다.

| 영역 | 속성 예 |
|---|---|
| Resource | `service.name`, `service.version`, `deployment.environment.name` |
| HTTP | `http.request.method`, `http.route`, `http.response.status_code` |
| DB | `db.system.name`, `db.query.text` |
| 메시지 | `messaging.system`, `messaging.destination.name` |
| LLM | `gen_ai.operation.name`, `gen_ai.request.model`, `gen_ai.usage.input_tokens` |

**`service.name`은 반드시 준다.** 빼면 `unknown_service:python`처럼 찍혀 모든 서비스가 한 덩어리가 된다.[^svc]

```bash
export OTEL_SERVICE_NAME=order
export OTEL_RESOURCE_ATTRIBUTES=service.version=1.4.2,deployment.environment.name=prod
```

조심할 것은 두 가지다.

- span 이름에는 값이 아니라 **틀**을 쓴다. `GET /orders/7`이 아니라 `GET /orders/{id}`다. 이름의 종류가 끝없이 늘면 묶어 볼 수 없다.
- 규약도 버전이 있다. DB 속성은 `db.system`에서 `db.system.name`으로 바뀌었다. 업그레이드하면 dashboard와 alert의 이름이 어긋날 수 있다. Java agent는 옛 이름과 새 이름을 함께 내보내는 `/dup` 설정을 준다.[^j3]

## OTLP와 Collector 설정

**OTLP(OpenTelemetry Protocol)**는 SDK, Collector, backend 사이의 공통 전송 형식이다. backend가 OTLP를 받으면 전용 agent가 필요 없다.

| 환경 변수 | 뜻 | 기본값 |
|---|---|---|
| `OTEL_EXPORTER_OTLP_ENDPOINT` | 보낼 곳 | gRPC `localhost:4317`, HTTP `localhost:4318` |
| `OTEL_EXPORTER_OTLP_PROTOCOL` | `grpc`, `http/protobuf` | SDK마다 다르다 |
| `OTEL_EXPORTER_OTLP_HEADERS` | 인증 header | 없음 |
| `OTEL_TRACES_SAMPLER` | sampler | `parentbased_always_on`[^env] |
| `OTEL_PROPAGATORS` | 전파 형식 | `tracecontext,baggage`[^env] |
| `OTEL_SDK_DISABLED` | 전부 끄기 | `false`[^env] |

자주 틀리는 것은 **포트와 프로토콜의 짝**이다. HTTP exporter를 gRPC 포트인 4317로 보내면 요청은 정상으로 끝나고 전송만 실패한다. 화면에는 아무 표시가 없고 log에만 남는다. 또 `OTEL_EXPORTER_OTLP_ENDPOINT`에는 `/v1/traces`를 붙이지 않는다. SDK가 붙인다. signal별 변수(`..._TRACES_ENDPOINT`)에는 전체 경로를 적는다.

exporter는 비동기 batch로 보낸다. backend가 멈춰도 요청 처리는 계속되고, queue가 차면 새 span을 버린다. 실험에서도 전송이 느려지자 `Queue full, dropping Span.`이 찍혔다. 이 로그가 보이면 sampling을 하거나 queue를 키운다.

**Collector**를 왜 두는지는 단계에서 다뤘다. Collector 설정은 receiver, processor, exporter를 정의하고 **`service.pipelines`에서 연결**하는 구조다. 정의만 하고 pipeline에 넣지 않으면 아무 일도 하지 않는다.[^colconf] 아래는 0.167.0에서 실제로 돌린 설정에 맞춰 exporter만 바꾼 것이다.

```yaml
receivers:
  otlp:
    protocols:
      grpc: { endpoint: 127.0.0.1:4317 }
      http: { endpoint: 127.0.0.1:4318 }
processors:
  memory_limiter: { check_interval: 1s, limit_mib: 512, spike_limit_mib: 100 }
  tail_sampling:
    decision_wait: 5s
    policies:
      - { name: errors, type: status_code, status_code: { status_codes: [ERROR] } }
      - { name: slow, type: latency, latency: { threshold_ms: 1000 } }
      - { name: rest, type: probabilistic, probabilistic: { sampling_percentage: 10 } }
exporters:
  otlp_grpc:
    endpoint: tempo:4317
    sending_queue: { batch: { enabled: true } }
service:
  pipelines:
    traces:
      receivers: [otlp]
      processors: [memory_limiter, tail_sampling]
      exporters: [otlp_grpc]
```

- **`memory_limiter`를 첫 processor로 둔다.** 넘치면 받기를 거절해 Collector가 OOM으로 죽는 것을 막는다.[^memlim]
- **`batch` processor는 폐기됐다.** 2026년 11월부터는 exporter의 `sending_queue.batch`를 쓴다.[^batch] 예전 글의 설정을 그대로 옮기지 않는다.
- exporter는 실패하면 기본 5분까지 재시도하고, 메모리 queue가 차거나 시간이 지나면 버린다. 재시작에도 남기려면 `file_storage`로 디스크에 둔다.[^colres]

배치는 두 가지다. **agent**는 애플리케이션 옆(같은 host, sidecar)에 두고[^colag], **gateway**는 여러 서비스가 함께 쓰는 중앙 Collector다.[^colgw] 작은 팀은 gateway 하나로 시작하고, tail sampling이나 host metric이 필요할 때 나눈다.

## Sampling 설계

요청이 적으면 sampling하지 않는다. 공식 문서도 초당 trace 1,000개 이상을 고려할 기준으로 들고, 초당 수십 개라면 필요 없을 수 있다고 한다.[^sampling]

| | head | tail |
|---|---|---|
| 정하는 때 | root span이 시작될 때 | trace가 끝난 뒤 |
| 정하는 곳 | SDK | Collector |
| 기준 | 비율 | 오류, latency, 속성 |
| 비용 | 거의 없다 | 메모리, 같은 Collector로 모으기 |
| 1,000개를 10%로 (실험) | 오류 0/10, 느린 것 4/20 | 오류 10/10, 느린 것 20/20 |

head sampling은 **`parentbased_`** 계열을 쓴다. 서비스마다 따로 뽑으면 trace의 중간이 빠진다.

```bash
export OTEL_TRACES_SAMPLER=parentbased_traceidratio
export OTEL_TRACES_SAMPLER_ARG=0.1
```

tail sampling을 여러 대로 늘리려면 두 층이 필요하다. 앞층이 `trace_id`로 나눠 보내는 load-balancing exporter이고, 뒤층이 tail sampling을 한다.[^colgw] 앞에서 head로 이미 줄였다면 tail은 남은 것에서만 고른다. 오류를 전부 잡고 싶다면 head는 100%로 둔다.

**요청 수, 오류율, p95는 sampling한 trace로 세지 않는다.** 그 숫자는 sampling하지 않은 metric에서 얻는다.

## 비동기와 메시지 queue

끊기는 이유와 `inject`·`extract`는 단계에서 다뤘다. 끊기기 쉬운 곳을 정리하면 이렇다.

| 구간 | 자동으로 이어지나 | 할 일 |
|---|---|---|
| `await`, `asyncio.create_task` | 그렇다. `contextvars`가 복사된다 | 없음 |
| Python `ThreadPoolExecutor` | 아니다 | `contextvars.copy_context().run`으로 넘기거나 threading instrumentation을 켠다 |
| Java `ExecutorService` | agent가 처리한다 | agent 없이 쓰면 `Context.taskWrapping` |
| Kafka, RabbitMQ, Celery | instrumentation이 있으면 그렇다 | 양쪽 모두 켰는지 확인 |
| DB table을 queue로 | 아니다 | `traceparent` 컬럼을 하나 둔다 |
| 브라우저 → 서버 | 브라우저 SDK가 있을 때 | CORS에서 `traceparent` header를 허용한다 |

```python
import contextvars

ctx = contextvars.copy_context()
executor.submit(ctx.run, send_mail, order_id)   # trace_id가 이어진다
```

메시지를 batch로 받는 consumer는 부모를 하나 고를 수 없다. 규약은 **span link**를 기본 방법으로 쓴다.[^msg] 주문을 받은 지 한 시간 뒤에 도는 batch도 부모·자식으로 잇기보다 link가 낫다. trace 하나가 한 시간짜리가 되면 읽을 수 없고, tail sampling은 30초를 기다리다 먼저 결정한다.

## Metric, cardinality, log 상관관계

metric은 instrument로 만든다. 고르는 기준은 "값이 어떻게 움직이나"다.[^metrics]

| instrument | 값 | 예 |
|---|---|---|
| Counter | 늘기만 한다 | 요청 수, token 수 |
| UpDownCounter | 늘고 준다 | 처리 중인 요청 수 |
| Gauge | 지금 값 | CPU 온도, queue 길이 |
| Histogram | 분포 | latency, 응답 크기 |

latency는 평균이 아니라 **Histogram**으로 재고 p95, p99를 본다. 평균은 느린 5%를 숨긴다.

시계열 수는 속성 값의 **곱**이다. route 20 × method 4 × status 5 = 400개인데, 여기에 사용자 1만 명을 붙이면 400만 개가 된다. SDK로 1만 명을 재 본 결과다.

```text
route × status        →  6개
user_id (10,000명)    →  2,001개,  {'otel.metric.overflow': True} 에 8,000건
```

limit을 넘은 값은 버리지 않고 overflow 하나로 합친다. 합계는 맞지만 **`status=500`으로 거른 숫자가 틀어진다**. 붙어 있던 다른 속성까지 사라지기 때문이다.[^card]

metric에서 trace로 건너가려면 **exemplar**를 쓴다. Histogram의 값 옆에 그 요청의 `trace_id`를 하나 붙여 둔 것이다.

**log**는 버리고 새로 시작하지 않는다. 쓰던 logging 라이브러리에 `trace_id`를 넣는 것이 첫걸음이다.

```python
from opentelemetry.instrumentation.logging import LoggingInstrumentor

LoggingInstrumentor().instrument(set_logging_format=True)
```

```text
2026-12-24 18:37:13,513 WARNING [order] [log.py:11] [trace_id=33f0e6101e5afdbe8aac925d685f378a span_id=3ac96d0f33cc61c8 resource.service.name=unknown_service:python trace_sampled=True] - coupon lookup slow
```

Java agent는 Logback과 Log4j의 **MDC**에 `trace_id`, `span_id`를 넣어 준다. pattern에 적기만 하면 된다.[^jmdc]

```properties
logging.pattern.level = trace_id=%mdc{trace_id} span_id=%mdc{span_id} %5p
```

- 오류 응답에 `trace_id`를 함께 돌려주면 사용자의 신고에서 바로 trace를 찾는다.
- 구조화된 log(JSON)로 남긴다. 문장에서 값을 뽑는 정규식은 오래 못 간다.
- sampling으로 trace가 버려져도 log는 남는다. `trace_sampled=False`면 trace가 없는 것이 정상이다.
- log의 body에는 바뀌는 값을 섞지 않고 속성으로 뺀다. 그래야 같은 log끼리 묶인다.

## SLO와 Alert

alert는 "CPU 80%"가 아니라 **사용자가 겪는 증상**에 건다.

- **SLI**: 재는 값. 예: 1초 안에 성공한 주문의 비율.
- **SLO**: 목표. 예: 30일 동안 99.9%.
- **error budget**: 허용한 실패. 99.9%면 0.1%다.
- **burn rate**: 그 예산을 쓰는 속도. 1이면 30일 뒤에 정확히 다 쓴다.

Google SRE Workbook이 99.9% SLO의 출발점으로 권하는 값이다.[^sre]

| 알림 | 긴 창 | 짧은 창 | burn rate | 쓴 예산 |
|---|---|---|---|---|
| 호출(page) | 1시간 | 5분 | 14.4 | 2% |
| 호출(page) | 6시간 | 30분 | 6 | 5% |
| 티켓 | 3일 | 6시간 | 1 | 10% |

창을 둘로 두는 이유는, 긴 창이 잠깐의 튐을 거르고 짧은 창이 **회복된 뒤 알림을 빨리 끄기** 때문이다.

LLM 기능의 SLO는 따로 잡는다. 전체 응답 시간보다 **첫 token까지의 시간**, 오류율, 요청당 비용, 답을 거부한 비율이 증상에 가깝다. 답의 품질은 아래의 평가로 본다. 알림에는 그 조건으로 거른 trace 화면의 링크를 넣는다. 받은 사람이 바로 다음 단계로 간다.

## Backend 비교

OpenTelemetry는 저장소가 아니다. 어디에 넣을지는 따로 고른다.

| | 담는 것 | 특징 |
|---|---|---|
| Jaeger | trace | v2부터 Collector framework 위에 만들었다. 혼자 띄워 보기 쉽다[^jaeger] |
| Grafana Tempo | trace | object storage만 있으면 된다. TraceQL로 찾는다[^tempo] |
| Prometheus | metric | OTLP를 직접 받는다. `--web.enable-otlp-receiver`로 켠다[^prom] |
| Grafana Loki, Elasticsearch | log | 전자는 label 중심, 후자는 전문 검색 |
| Datadog, New Relic 같은 상용 | 전부 | 운영이 없다. 양에 따라 비용이 커진다 |

고르는 기준은 세 가지다.

1. **세 signal을 오갈 수 있나.** metric 그래프에서 trace로, trace에서 log로 한 번에 넘어가야 쓸모가 있다.
2. **보관 기간과 비용.** trace는 1~2주, metric은 1년처럼 다르게 잡는다.
3. **나갈 수 있나.** 계측을 OTel로 하고 Collector를 거치면 backend를 바꿔도 코드는 그대로다. 두 곳에 함께 보내며 옮길 수 있다.

상용 제품의 전용 SDK로 계측을 시작하면 이 장점이 사라진다. backend의 전용 기능이 필요할 때만 그 부분에 쓴다.

## LLM Observability: gen_ai 속성과 전용 도구

agent의 trace는 이런 모양이다. 이름은 GenAI Semantic Conventions를 따른다.[^genai]

| span | `gen_ai.operation.name` | 볼 것 |
|---|---|---|
| agent 전체 | `invoke_agent` | 총 시간, 반복 횟수 |
| 문서 검색 | `retrieval` | 찾은 문서 수, 검색 조건 |
| LLM 호출 | `chat` | model, token, finish reason |
| tool 실행 | `execute_tool` | tool 이름, 오류 |

token은 `gen_ai.usage.input_tokens`와 `output_tokens`다. input에는 cache에서 읽은 token도 **포함**되고, 그 몫은 `gen_ai.usage.cache_read.input_tokens`로 따로 적는다.[^genai] 단가가 다르므로 비용을 계산할 때 나눠서 곱한다. 스트리밍이면 `gen_ai.response.time_to_first_chunk`가 체감 속도다. 줄이는 방법은 [LLM 응답 속도](../concepts/llm-latency.md)에서 다룬다.

일반 trace 화면은 긴 prompt와 대화를 읽기 불편하다. 그래서 전용 도구를 함께 쓴다.

| | 형태 | OTel과의 관계 |
|---|---|---|
| Langfuse | 오픈 소스, 클라우드 | `/api/public/otel`로 OTLP를 받는다. SDK도 OTel 위에 있다[^lf] |
| Arize Phoenix | self-host 가능 | OTLP로 받는다. OpenInference 속성을 쓴다[^ph] |
| LangSmith | 상용 | `/otel` endpoint. LangChain은 환경 변수로 켠다[^lsm] |

셋 다 OTLP를 받으므로 **Collector에서 LLM span만 갈라** 보내고, 나머지는 일반 backend로 보낼 수 있다. 다만 LLM 도구에 LLM span만 보내면 "검색이 느렸다"는 사실은 다른 화면에 남는다. 같은 `trace_id`로 찾을 수 있게 한다. [LangChain](langchain.md)과 [LangGraph](langgraph.md)는 callback으로 node마다 span을 만든다.

## 평가(eval)와 연결

LLM은 200을 돌려주면서 틀린다. 그래서 trace에 **품질 점수**를 붙인다. 규약에는 `gen_ai.evaluation.result` 이벤트가 있고, 평가한 span을 부모로 삼거나 `gen_ai.response.id`로 잇는다.[^genai]

| 점수 | 만드는 법 | 조심할 것 |
|---|---|---|
| 사용자 반응 | 좋아요, 다시 질문, 복사 | 누르는 사람이 적고 치우친다 |
| 규칙 | 형식, 금지어, 인용 유무 | 싸고 정확하다. 먼저 만든다 |
| LLM-as-a-judge | 다른 모델이 채점 | 비용과 치우침. 사람 채점과 맞는지 잰다 |
| 사람 | 표본을 골라 채점 | 비싸지만 기준이 된다 |

도는 순서는 이렇다.

1. 점수가 낮은 trace를 고른다.
2. 검색이 틀렸나, prompt가 틀렸나, 모델이 틀렸나를 span에서 가른다.
3. 그 질문을 **평가 데이터셋**에 넣는다.
4. prompt나 모델을 고치고 데이터셋 전체를 다시 돌려 비교한다.
5. 배포한 뒤 prompt 버전(`gen_ai.prompt.version`)별로 점수를 본다.

그러려면 trace에 **prompt 이름과 버전, 모델, 검색 설정의 버전**이 남아 있어야 한다. 지나간 trace에 나중에 붙일 수는 없다.

## 성능 overhead와 버전

계측은 공짜가 아니다. Python SDK로 span 하나를 만들고 닫는 시간을 쟀다. exporter는 한 번 보내는 데 5ms가 걸리게 했다.

| 설정 | span 하나 |
|---|---|
| SDK 없음 (API만) | 1.8µs |
| 1% sampling + `BatchSpanProcessor` | 3.6µs |
| `BatchSpanProcessor` | 12.2µs |
| `SimpleSpanProcessor` | 6,999µs |

요청 하나에 span 20개면 batch로 0.25ms 정도다. `SimpleSpanProcessor`는 같은 요청에 140ms를 더한다. 문제는 대부분 **span의 개수와 전송 방식**이다.

- 반복문 안에서 row마다 span을 만들지 않는다. 묶음 하나에 span 하나를 만들고 개수를 속성으로 적는다.
- Java agent는 필요 없는 instrumentation을 `-Dotel.instrumentation.<name>.enabled=false`로 끈다. 짧게 사는 객체가 늘어 Heap 여유도 필요하다.[^jperf]
- 공식 문서는 일반적인 overhead 숫자를 내지 않는다. 환경마다 다르니 켜기 전과 후를 **직접 부하 테스트로 잰다**.[^jperf]

**버전**도 함께 관리한다. 하나가 아니라 여러 개다. 규격, 언어별 SDK, Collector, Semantic Conventions가 따로 움직인다.

| 조각 | 2026년 12월 | 안정성 |
|---|---|---|
| Python SDK | 1.46.2, contrib는 0.67b2 | trace·metric Stable, instrumentation은 beta[^status] |
| Java agent | 2.34.0 | 3.0 예고[^jrel] |
| Collector | 0.167.0 | 구성 요소마다 다르다[^status] |
| GenAI Semantic Conventions | 0.1.0 | **Development**. 이름이 바뀐다[^genairel] |

- Collector의 processor는 README에 적힌 alpha, beta, stable을 확인하고 쓴다.
- GenAI 속성은 실제로 자주 바뀌었다. 0.1.0에서도 `cache_creation`이 `cache_write`로, token metric의 이름이 통째로 바뀌었다. 속성을 만드는 코드를 **함수 하나에 모아** 바뀔 때 한 곳만 고친다.
- SDK와 contrib 패키지의 버전은 짝을 맞춘다. 1.46과 0.67b가 한 벌이다.

## 보안과 Masking

원칙은 **수집하지 않는 것**이고, masking은 그다음이다.[^sens] 막는 자리는 세 겹이다.

| 자리 | 하는 일 |
|---|---|
| 애플리케이션 | prompt·header·body를 속성에 넣지 않는다. 가장 확실하다 |
| Collector | `redaction`, `attributes`, `transform` processor로 지우고 가린다 |
| backend | 접근 권한, 보관 기간, 삭제 요청 처리 |

- `db.query.text`와 URL의 query string을 확인한다. SQL의 값과 token이 여기로 샌다.
- **숫자 id의 hash는 익명화가 아니다.** 가능한 값을 전부 넣어 보면 되돌릴 수 있다.[^sens]
- LLM의 내용 기록은 `OTEL_INSTRUMENTATION_GENAI_CAPTURE_CONTENT`로 켠다. 기본값은 `NO_CONTENT`다. 운영에서는 내용을 별도 저장소에 두고 span에는 참조(`gen_ai.input.messages_ref`)만 남기는 방식을 권한다.[^genai]
- 외부에서 온 `traceparent`를 그대로 믿지 않는다. 바깥에서 trace를 조작하거나 sampling을 강제할 수 있다. 공개 endpoint에서는 새 trace를 시작하는 것도 방법이다. 반대로 외부 API로 나가는 요청에는 내부 id와 baggage를 싣지 않는다.[^prop]
- Collector의 4317, 4318은 인터넷에 열지 않는다. 누구나 가짜 데이터를 넣고 디스크를 채울 수 있다.

## 더 깊이

- **eBPF Instrumentation(OBI)**: 코드도 agent도 없이 kernel에서 계측한다. [공식 문서](https://opentelemetry.io/docs/zero-code/obi/)
- **Kubernetes Operator**: Collector 배포와 자동 계측 주입. [공식 문서](https://opentelemetry.io/docs/platforms/kubernetes/operator/)
- **Declarative Configuration**: 환경 변수 대신 YAML 하나로 SDK를 설정한다. [공식 문서](https://opentelemetry.io/docs/languages/sdk-configuration/declarative-configuration/)
- **OTTL**: Collector에서 telemetry를 고치는 언어. [GitHub](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/pkg/ottl)
- **브라우저 계측**: 화면에서 시작하는 trace. [공식 문서](https://opentelemetry.io/docs/languages/js/getting-started/browser/)
- **전체 데모**: 여러 언어로 만든 쇼핑몰 예제. [공식 문서](https://opentelemetry.io/docs/demo/)

# 면접 질문

## log, metric, trace는 어떻게 다른가요?

metric은 모아 둔 숫자라 싸고, 문제가 **있는지** 알려 준다. trace는 요청 하나의 길이라 **어디**가 느린지 보여 준다. log는 그 자리의 기록이라 **왜**인지 알려 준다.

중요한 것은 연결이다. metric alert에서 trace를 열고, `trace_id`로 그 순간의 log를 찾는다. 셋이 따로 있으면 다시 시각을 맞춰 보게 된다.

## 분산 환경에서 요청 하나를 어떻게 추적하나요?

처음 받은 서비스가 `trace_id`를 만들고, 다음 서비스로 보낼 때 `traceparent` header에 `trace_id`와 자기 span id를 싣는다. 받는 쪽은 그것을 부모로 삼아 span을 만든다.[^prop]

HTTP는 instrumentation이 자동으로 한다. 메시지 queue와 스레드 풀에서 끊기기 쉽다. 메시지 header에 `inject`하고 consumer에서 `extract`한다. 끊겨도 오류가 없으므로 trace 하나를 열어 끝까지 이어지는지 확인한다.

## head sampling과 tail sampling 가운데 무엇을 쓰나요?

요청이 적으면 sampling하지 않는다. 많으면 무엇을 잃어도 되는지에 따라 고른다.

head는 시작할 때 비율로 정해 싸고 간단하지만 드문 오류를 놓친다. tail은 끝난 뒤 정해 오류와 느린 요청을 전부 남긴다. 대신 Collector가 trace를 메모리에 들고 있고, 같은 trace의 span을 같은 Collector로 모아야 한다.[^tailproc] 요청 수와 오류율은 어느 쪽이든 metric으로 센다.

## LLM 서비스에서는 무엇을 더 봐야 하나요?

200이어도 답이 틀릴 수 있고, 비용이 요청마다 다르다. 그래서 LLM 호출 span에 model, input·output token, cache에서 읽은 token, finish reason을 남긴다. 검색과 tool 실행도 같은 trace에 둬서 틀린 이유를 나눠 본다.

여기에 prompt 버전과 품질 점수를 붙인다. 점수가 낮은 trace를 모아 평가 데이터셋을 만들고, prompt를 고칠 때마다 다시 돌린다.

## trace에 개인정보가 남는 문제는 어떻게 막나요?

먼저 남기지 않는다. prompt, 요청 body, 인증 header는 기본으로 뺀다. GenAI 규약도 내용 기록은 opt-in이다.[^genai]

그다음 Collector의 `redaction` processor로 전화번호, 이메일 같은 형식을 가린다. 정규식은 이름과 주소를 못 잡으므로 이것만 믿지 않는다. 내용이 꼭 필요하면 권한과 보관 기간을 따로 건 저장소에 두고 span에는 참조만 남긴다.

# 최신 동향

- **CNCF Graduated (2026-05-21)**: OpenTelemetry가 CNCF의 최고 단계인 Graduated 프로젝트가 됐다.[^grad]
- **GenAI 규약이 독립했다**: Semantic Conventions 1.42부터 별도 저장소로 옮겼고, 2026년 11월에 첫 버전 0.1.0이 나왔다. 아직 Development 상태라 이름이 바뀔 수 있다.[^genairel]
- **익숙한 설정이 폐기됐다**: Span Events API(2026년 3월 발표)[^spanev]와 Collector의 `batch` processor(2026-11-24)[^batch]가 deprecated가 됐다. 각각 log와 exporter의 `sending_queue.batch`로 옮긴다.
- **Java agent 3.0 예고**: 2.32.0이 후보 버전으로 나왔다. DB 속성 이름을 비롯한 기본값이 바뀐다.[^j3] 12월 현재 최신은 2.34.0이고 3.0은 아직 나오지 않았다.[^jrel]

# 이어지는 레슨

## 먼저

- [요청 한 번의 여정](../concepts/request-journey.md): trace가 따라가는 길 전체
- [LLM 응답 속도](../concepts/llm-latency.md): trace에서 찾은 느린 구간을 줄이는 방법

## 다음

- [LangGraph](langgraph.md): node마다 span이 생기는 agent의 실행 구조
- [RAG 파이프라인](../concepts/rag-pipeline.md): 검색과 생성 가운데 어디가 틀렸는지 나눠 보기
- [Docker](docker.md): Collector와 backend를 컨테이너로 띄우기

[^prop]: OpenTelemetry: Context propagation
[^w3c2]: W3C: Trace Context Level 2
[^traces]: OpenTelemetry: Traces
[^metrics]: OpenTelemetry: Metrics
[^logs]: OpenTelemetry: Logs
[^baggage]: OpenTelemetry: Baggage
[^profiles]: OpenTelemetry: Profiles
[^sampling]: OpenTelemetry: Sampling
[^tailproc]: OpenTelemetry Collector: Tail Sampling Processor
[^msg]: OpenTelemetry: Messaging spans
[^genai]: OpenTelemetry: GenAI Semantic Conventions
[^genairel]: OpenTelemetry: GenAI Semantic Conventions releases
[^svc]: OpenTelemetry: Service resource
[^env]: OpenTelemetry: SDK environment variables
[^otlp]: OpenTelemetry: OTLP specification
[^tracesdk]: OpenTelemetry: Tracing SDK specification
[^metricsdk]: OpenTelemetry: Metrics SDK specification
[^card]: OpenTelemetry Blog: Metric cardinality limits
[^jagent]: OpenTelemetry: Java agent
[^jperf]: OpenTelemetry: Java agent performance
[^jmdc]: OpenTelemetry: Java agent logger MDC
[^jstart]: OpenTelemetry: Spring Boot starter
[^pyzero]: OpenTelemetry: Python zero-code instrumentation
[^colconf]: OpenTelemetry: Collector configuration
[^colres]: OpenTelemetry: Collector resiliency
[^colgw]: OpenTelemetry: Gateway deployment pattern
[^colag]: OpenTelemetry: Agent deployment pattern
[^batch]: OpenTelemetry Blog: Deprecating the Collector Batch Processor
[^memlim]: OpenTelemetry Collector: Memory Limiter
[^sens]: OpenTelemetry: Handling sensitive data
[^spanev]: OpenTelemetry Blog: Deprecating Span Events API
[^grad]: OpenTelemetry Blog: CNCF Graduated Project
[^j3]: OpenTelemetry Blog: Java agent 3.0 preview
[^jrel]: OpenTelemetry Java Instrumentation: Releases
[^status]: OpenTelemetry: Status
[^lf]: Langfuse: OpenTelemetry
[^ph]: Arize Phoenix: Tracing
[^lsm]: LangSmith: Trace with OpenTelemetry
[^jaeger]: Jaeger: Documentation
[^tempo]: Grafana Tempo: Documentation
[^prom]: Prometheus: Using Prometheus as an OpenTelemetry backend
[^sre]: Google SRE Workbook: Alerting on SLOs
