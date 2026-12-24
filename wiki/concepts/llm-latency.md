---
type: Concept
title: LLM 응답 속도 줄이기
description: 느린 LLM 응답을 TTFT와 E2E latency로 재고, reasoning effort, 병렬 호출, prompt caching, streaming, LLM 호출 줄이기로 빠르게 만드는 순서.
tags: [ai, llm, performance, backend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: llm-latency.lesson.json
sources:
  - id: nng
    resource: https://www.nngroup.com/articles/response-times-3-important-limits/
    title: "Nielsen Norman Group: Response Times, The 3 Important Limits"
  - id: oai-reasoning
    resource: https://developers.openai.com/api/docs/guides/reasoning
    title: "OpenAI: Reasoning models guide"
  - id: oai-latency
    resource: https://developers.openai.com/api/docs/guides/latency-optimization
    title: "OpenAI: Latency optimization guide"
  - id: oai-latency-2025
    resource: https://web.archive.org/web/20251219035503/https://platform.openai.com/docs/guides/latency-optimization
    title: "OpenAI: Latency optimization guide (2025-12-19 보관본)"
  - id: oai-cache
    resource: https://developers.openai.com/api/docs/guides/prompt-caching
    title: "OpenAI: Prompt caching guide"
  - id: oai-changelog
    resource: https://developers.openai.com/api/docs/changelog
    title: "OpenAI: API changelog"
  - id: anth-cache
    resource: https://platform.claude.com/docs/en/build-with-claude/prompt-caching
    title: "Anthropic: Prompt caching"
  - id: anth-fast
    resource: https://platform.claude.com/docs/en/build-with-claude/fast-mode
    title: "Anthropic: Fast mode"
  - id: anth-release
    resource: https://platform.claude.com/docs/en/release-notes/overview
    title: "Anthropic: Claude Platform release notes"
  - id: py-asyncio
    resource: https://docs.python.org/3/library/asyncio-task.html
    title: "Python: Coroutines and Tasks"
  - id: nim
    resource: https://docs.nvidia.com/nim/benchmarking/llm/latest/metrics.html
    title: "NVIDIA: LLM inference metrics"
  - id: anth-effort
    resource: https://platform.claude.com/docs/en/build-with-claude/effort
    title: "Anthropic: Effort"
  - id: oai-pred
    resource: https://developers.openai.com/api/docs/guides/predicted-outputs
    title: "OpenAI: Predicted Outputs"
  - id: oai-ultra
    resource: https://developers.openai.com/api/docs/guides/ultrafast-mode
    title: "OpenAI: Ultrafast mode"
  - id: oai-py
    resource: https://github.com/openai/openai-python#readme
    title: "openai-python README"
  - id: redisvl
    resource: https://redis.io/docs/latest/develop/ai/redisvl/user_guide/how_to_guides/llmcache/
    title: "RedisVL: Semantic caching for LLMs"
  - id: tail
    resource: https://www.barroso.org/publications/TheTailAtScale.pdf
    title: "The Tail at Scale (Dean, Barroso, CACM 2013)"
  - id: spec
    resource: https://arxiv.org/abs/2211.17192
    title: "Speculative Decoding 논문 (Leviathan et al., 2022)"
  - id: vllm
    resource: https://arxiv.org/abs/2309.06180
    title: "vLLM, PagedAttention 논문 (Kwon et al., 2023)"
  - id: orca
    resource: https://www.usenix.org/conference/osdi22/presentation/yu
    title: "Orca 논문 (Yu et al., OSDI 2022)"
  - id: vllm-spec
    resource: https://github.com/vllm-project/vllm/blob/main/docs/features/speculative_decoding/README.md
    title: "vLLM: Speculative Decoding"
  - id: vllm-dis
    resource: https://github.com/vllm-project/vllm/blob/main/docs/features/disagg_prefill.md
    title: "vLLM: Disaggregated Prefilling"
---

# 한 줄 정의

호출마다 latency와 토큰을 재서 가장 긴 곳부터 reasoning effort를 낮추고, 의존 관계가 없는 호출은 병렬로 보내고, 규칙으로 되는 일은 LLM을 부르지 않게 바꾼 뒤, 같은 test set으로 품질이 그대로인지 확인한다.

# 핵심 용어

- **토큰(Token)**: LLM이 글을 읽고 쓰는 단위. Output 토큰은 하나씩 차례로 만들어진다.
- **TTFT(Time To First Token)**: 요청을 보내고 첫 글자가 올 때까지의 시간. 사람이 느끼는 속도에 가깝다.
- **TPOT(Time Per Output Token)**: 첫 토큰 뒤로 토큰 하나를 만드는 데 드는 평균 시간. ITL(Inter-Token Latency)이라고도 한다.
- **E2E latency**: 요청부터 답이 끝날 때까지의 시간.
- **p50 / p95**: 요청의 50%, 95%가 이 시간 안에 끝난다는 값.
- **Reasoning 토큰(Reasoning Token)**: 답을 쓰기 전에 모델이 만드는 보이지 않는 토큰. 시간과 요금이 든다.
- **Reasoning Effort**: 모델이 얼마나 생각할지 정하는 값. 호출마다 정할 수 있다.
- **Streaming**: 답이 다 만들어지기 전에 만들어진 만큼 바로 보내는 방식.
- **Prompt Caching**: 앞부분(prefix)이 같은 요청이면 이미 계산한 결과를 다시 쓰는 기능.
- **Hedging**: 응답이 늦으면 같은 요청을 하나 더 보내고 먼저 온 것을 쓰는 방식.

# 외워둘 숫자

- 반응 시간의 세 기준: 0.1초(즉시), 1초(생각이 이어짐), 10초(주의의 한계)[^nng]
- Reasoning 모델에 남겨 둘 여유: 처음 실험할 때 reasoning과 output을 합쳐 25,000토큰 이상 (OpenAI 권장)[^oai-reasoning]
- Prompt caching이 되는 최소 길이: OpenAI는 1,024토큰(GPT-5.6 이후 모델),[^oai-cache] Claude는 모델에 따라 512~4,096토큰[^anth-cache]
- Claude prompt cache의 기본 TTL: 5분, 선택하면 1시간[^anth-cache]
- OpenAI Python SDK의 기본값: timeout 10분, retry 2번[^oai-py]

# 전체 정리

## 지표와 측정: TTFT, TPOT, E2E latency, p95

LLM은 두 단계로 일한다. input을 한꺼번에 읽는 **prefill**과, output 토큰을 하나씩 만드는 **decode**다. 지표도 여기서 갈린다.

| 지표 | 재는 것 | 길어지는 이유 | 중요한 화면 |
|---|---|---|---|
| TTFT | 요청 → 첫 토큰 | 대기열, 긴 input, reasoning | 챗봇 |
| TPOT (ITL) | 토큰 하나당 시간 | 큰 모델, 붐비는 서버 | 긴 글 |
| E2E latency | 요청 → 마지막 토큰 | 긴 output, 순차 호출 | JSON을 받는 중간 호출 |
| Throughput | 초당 처리한 토큰이나 요청 | (높을수록 좋다) | batch, 직접 운영하는 서버 |

NVIDIA의 정의로 `E2E = TTFT + 생성 시간`이고, `TPOT = (E2E - TTFT) ÷ (output 토큰 수 - 1)`이다. 도구마다 TTFT를 평균에 넣는지가 다르니 숫자를 견주기 전에 정의를 본다.[^nim]

**평균은 믿지 않는다.** 100번 중 5번만 8~12초로 튀는 가짜 데이터로 본다.

```python
lat = [random.gauss(2, 0.3) for _ in range(95)] + [random.uniform(8, 12) for _ in range(5)]
q = statistics.quantiles(lat, n=100)
print(f"평균 {statistics.mean(lat):.1f}  p50 {q[49]:.1f}  p95 {q[94]:.1f}  p99 {q[98]:.1f}")
```

```text
평균 2.4  p50 2.0  p95 7.9  p99 11.2
```

평균 2.4초만 보면 멀쩡하다. p95와 p99를 봐야 스무 명 중 한 명이 겪는 일이 보인다. 호출을 여러 번 하는 서비스일수록 그중 하나가 튈 확률이 커진다.

재는 요령은 이렇다.

- TTFT는 streaming으로 받아야 잴 수 있다. 토큰 수는 event 수가 아니라 응답의 `usage`로 센다. Event 하나에 토큰이 여럿 담길 수 있다.
- 호출마다 모델, reasoning effort, input·cached·output·reasoning 토큰, retry 횟수, trace id를 함께 남긴다. Retry가 숨어 있으면 이유 없이 두 배로 보인다.
- TTFT는 좋은데 화면이 비어 있으면 LLM을 부르기 **전**이나 화면을 그리는 쪽이 느린 것이다.[^oai-latency]

기록하는 표준 방법은 [OpenTelemetry](../entities/opentelemetry.md)에 있다.

## 모델, Reasoning Effort, 비용

가장 크게 바뀌는 손잡이다. 품질 기준을 먼저 정하고, 그것을 넘는 **가장 빠른 조합**을 고른다.

| 일 | 출발점 | 확인할 것 |
|---|---|---|
| 분류, routing, 추출 | 작은 모델, effort 낮게 | 헷갈리는 질문에서의 정확도 |
| 규칙이 여러 개인 변환 | 작은 모델 effort 중간, 또는 큰 모델 낮게 | "이상/이하" 같은 조건 |
| 근거를 모아 쓰는 답 | 중간 모델 | 근거에 없는 말 |
| 계획, 코드, 긴 추론 | 큰 모델, 기본값 이상 | 기다릴 만한 일인지 |

```python
response = client.responses.create(
    model="gpt-6-luna",
    reasoning={"effort": "low"},
    input=question,
)
```

(API key가 필요해 실행하지 않았다.)

- **항상 값을 적는다.** 기본값이 모델마다 다르다. Claude도 Sonnet 5.5는 `high`, Sonnet 5.6은 `medium`이 기본이다.[^anth-effort]
- 같은 `low`라도 모델이 바뀌면 생각하는 양이 다르다. 모델을 바꿀 때마다 다시 잰다.[^anth-effort]
- Effort를 최저로 내린 작은 모델이 틀리기 시작하면, 큰 모델을 낮게 쓰는 편이 빠를 때도 있다. 둘 다 재 본다. (추론)

속도와 비용이 늘 맞바뀌는 것은 아니다. **둘 다 좋아지는 것**부터 한다.

| 방법 | Latency | 비용 |
|---|---|---|
| Effort 낮추기, output 줄이기, 작은 모델 | 준다 | 준다 |
| Prompt caching | TTFT가 준다 | 자주 맞으면 준다 |
| 병렬 호출 | 준다 | 그대로 |
| Fast mode, hedging | 준다 | 는다 |
| Batch API | 크게 는다 | 준다 |

값과 조건은 [OpenAI API](../entities/openai-api.md)에 있다.

## Output 줄이기

Output 토큰은 하나씩 만들어지므로 **길이가 곧 시간**이다. 토큰 하나에 10ms인 모델이라면 1,000토큰은 10초, 200토큰은 2초다.

| 방법 | 예 |
|---|---|
| 길이를 구체적으로 시킨다 | "짧게" 대신 "두 문장으로" |
| JSON field를 줄인다 | 화면에 안 쓰는 `reason`, `confidence`를 뺀다 |
| 아는 값은 코드로 채운다 | 상품명을 쓰게 하지 말고 id만 받는다 |
| 바뀐 부분만 받는다 | 문서 전체 대신 고칠 곳만 |

추천 목록이라면 이렇게 줄어든다.

```json
[{"id": 21, "why": "방수라 비 오는 산길에 맞는다"}]
```

상품명, 가격, 링크는 DB에서 붙인다. 빨라지고, LLM이 가격을 틀리게 적을 일도 없어진다.

- `max_output_tokens`는 길이를 줄이는 손잡이가 **아니다**. 넘으면 잘라 버린다.
- 이유를 먼저 쓰게 하면 정확해지는 일이 있다. Field를 빼기 전과 후의 정확도를 본다.
- 파일 하나를 조금만 고쳐 다시 쓰는 일이라면 OpenAI Chat Completions의 Predicted Outputs를 볼 만하다. 지원하는 모델이 정해져 있다.[^oai-pred]

## Input과 Prompt Caching

Input은 한꺼번에 읽으므로 E2E latency에 주는 영향이 output보다 작다. 하지만 아주 길면 **TTFT**가 는다. Prompt caching은 이 prefill을 건너뛰게 해 준다.

| | OpenAI (GPT-5.6 이후) | Claude |
|---|---|---|
| 켜는 법 | 기본으로 켜져 있다 | `cache_control`을 적는다 |
| 최소 길이 | 1,024토큰 | 모델에 따라 512~4,096토큰 |
| 유지 시간 | 30분, 선택하면 12시간 | 5분, 선택하면 1시간 |
| 쓰기 요금 (기본) | input의 1.25배 | input의 1.25배 |
| 맞았는지 보는 곳 | `cached_tokens` | `cache_read_input_tokens` |

값은 두 회사의 문서에서 확인했다.[^oai-cache][^anth-cache]

순서는 **안 바뀌는 것 → 덜 바뀌는 것 → 매번 바뀌는 것**이다. Tool 정의, 규칙, 예시, 지난 대화, 이번 질문 순으로 둔다.

Cache miss의 흔한 원인은 이렇다.

- 앞부분에 시각, 사용자 이름, request id가 들어 있다.
- JSON의 key 순서나 tool 순서가 요청마다 다르다.
- 짧아서 최소 길이에 못 미친다. 이때 오류는 나지 않는다.
- 요청이 드물어 그 사이 TTL이 지난다.

캐시된 비율을 지표로 남긴다. 배포 뒤 갑자기 0이 되면 누군가 prompt 앞부분을 바꾼 것이다.

## 병렬 호출과 Rate Limit

의존 관계가 없는 호출을 함께 보낸다. LLM을 기다리는 일은 I/O bound라 `asyncio`로 충분하다. 지킬 것은 동시 요청 수 제한, 호출마다 timeout, **부분 실패 허용**이다.

```python
async def reasons(items, limit=2, deadline=0.5):
    sem = asyncio.Semaphore(limit)
    async def one(args):
        async with sem:
            return await asyncio.wait_for(call(*args), deadline)
    return await asyncio.gather(*(one(i) for i in items), return_exceptions=True)
```

`call`은 정한 시간만큼 기다리는 가짜 함수다. 0.2초짜리 셋(B는 실패)과 2초짜리 하나를 넣었다.

```text
'A 이유'
RuntimeError('529 overloaded')
'C 이유'
TimeoutError()
0.7초
```

성공한 둘은 살고, 느린 하나는 0.5초에 끊겼다.

| 방법 | 언제 |
|---|---|
| 병렬 (fan-out) | 서로의 결과를 쓰지 않을 때 |
| 호출 합치기 | 작은 판단 여럿을 한 번에 물을 수 있을 때 |
| Speculative 실행 | 거의 늘 필요한 검색을 분류와 동시에 시작한다. 틀리면 버린다 |

Speculative 실행은 **읽기 작업에만** 쓴다. 환불처럼 되돌릴 수 없는 일은 판단이 끝난 뒤에 한다. 흐름이 복잡하면 [LangGraph](../entities/langgraph.md)로 그린다.

## Response Cache와 Semantic Cache

답을 통째로 저장해 두고 LLM을 부르지 않는 방법이다. Prompt caching은 읽기만 줄이고 답은 새로 만들지만, response cache는 호출 자체를 없앤다.

| | 맞는 조건 | 위험 |
|---|---|---|
| Exact cache | 다듬은 질문이 글자까지 같다 | 적게 맞는다 |
| Semantic cache | 질문의 임베딩이 가깝다 | **다른 질문의 답**이 나간다 |
| 미리 만들기 (precompute) | 상품 설명처럼 대상이 정해져 있다 | 원본이 바뀌면 낡는다 |

Semantic cache는 거리의 한계값(threshold)이 전부다. "10만 원 이하"와 "10만 원 이상"은 임베딩이 아주 가깝지만 답은 반대다. RedisVL 문서도 맞는 값은 임베딩 모델과 업무에 따라 다르다고 적는다.[^redisvl]

Key는 이런 모양이다. (뼈대만 적었다)

```python
key = sha256(json.dumps({
    "q": normalize(question), "tenant": tenant_id, "docs": index_version,
    "model": model, "prompt": prompt_version,
}, sort_keys=True).encode()).hexdigest()
```

- Key에 **권한과 버전**을 넣는다. 빠뜨리면 남의 답이 보이거나 옛 문서의 답이 나온다.
- 개인 정보가 든 답, 재고와 가격처럼 바로 바뀌는 답은 넣지 않는다.
- TTL을 정하고, 문서가 바뀌면 `index_version`을 올린다.
- 실패한 답이나 빈 답은 저장하지 않는다.

## Timeout, Retry, Hedging, Fallback

느린 5%를 다루는 방법이다. 먼저 **SDK의 기본값**을 바꾼다. OpenAI Python SDK는 10분을 기다리고 2번 다시 보낸다.[^oai-py] 화면 앞의 사용자에게는 너무 길다.

| 방법 | 하는 일 | 조심할 것 |
|---|---|---|
| Timeout | 정한 시간에 끊는다 | 전체 deadline을 단계에 나눠 준다 |
| Retry | `429`, `5xx`를 기다렸다 다시 보낸다 | 붐빌 때 부하를 더한다. backoff와 jitter |
| Hedging | 늦으면 하나 더 보내고 먼저 온 것을 쓴다 | 요금과 rate limit을 더 쓴다 |
| Fallback | 다른 모델, 캐시된 답, 정해진 안내 | 품질이 다르다. 미리 test set으로 잰다 |

5%가 8~15초로 튀는 가짜 호출 10,000번에, 3.5초가 지나면 하나 더 보내 봤다.

```text
그대로      p50 2.1  p95 8.4  p99 13.6
hedging  p50 2.1  p95 4.6  p99 6.2
더 보낸 요청 5.3%
```

요청을 5% 더 보내 p99를 절반 아래로 줄였다. Google의 글도 늦은 요청에만 하나 더 보내는 방식으로 p99.9를 1,800ms에서 74ms로 줄이면서 요청은 2%만 늘었다고 적었다.[^tail] LLM에서는 요청 하나의 값이 비싸므로 짧은 호출에 쓴다. (추론)

이 결과는 느린 이유가 **요청마다 우연**일 때만 맞다. Prompt가 길어서 느린 것이라면 하나 더 보내도 똑같이 느리다.

## Streaming과 UX

E2E latency를 못 줄여도 기다림은 줄일 수 있다.

| 기다리는 시간 | 보여줄 것 |
|---|---|
| 1초 안 | 특별한 표시가 없어도 된다 |
| 1~10초 | 글자를 streaming하거나 지금 하는 일을 적는다 |
| 10초 넘게 | 진행 상황과 취소 버튼. 떠났다 와도 되게 background로 |

- **먼저 온 것부터** 그린다. 상품 카드는 검색이 끝나면 바로, 추천 이유는 나중에 채운다.
- "생각 중"보다 "후기 32개를 읽는 중"이 낫다. 실제로 하는 일만 적는다.
- 취소하면 서버의 호출도 끊는다. 안 그러면 아무도 안 볼 답에 요금이 나간다.

서버에서 막히는 곳이 있으면 다 만든 뒤 한꺼번에 도착한다. SSE라면 proxy의 buffering을 끈다.

```nginx
location /chat {
    proxy_pass http://app;
    proxy_buffering off;
    proxy_read_timeout 120s;
}
```

Streaming 도중 오류가 나면 상태 코드는 이미 `200`으로 나간 뒤다. 오류 event를 따로 정하고, 화면은 "여기서 끊겼다"를 보여준다. 답을 검증해야 하면 문장 단위로 모아 검사한 뒤 내보낸다. Proxy 설정은 [Nginx](../entities/nginx.md)에 있다.

## Batching과 서버 쪽 기법

모델을 직접 운영할 때(vLLM 등) 만지는 것들이다. API를 쓰면 provider가 대신 한다. 그래도 알아 두면 TTFT와 TPOT이 왜 흔들리는지 설명할 수 있다.

| 기법 | 하는 일 | 좋아지는 것 |
|---|---|---|
| Continuous batching | 답 하나가 끝나면 그 자리에 새 요청을 바로 넣는다[^orca] | Throughput, 대기 시간 |
| KV cache 관리 (PagedAttention) | 토큰마다 쌓이는 계산 결과의 메모리 낭비를 줄인다[^vllm] | 동시에 받는 요청 수 |
| Prefix caching | 같은 앞부분의 KV cache를 다시 쓴다 | TTFT |
| Speculative decoding | 작은 모델이 몇 토큰을 미리 쓰고 큰 모델이 한 번에 확인한다[^spec] | TPOT |
| Quantization | 숫자의 정밀도를 낮춰 가볍게 한다 | 메모리, 속도 |
| Disaggregated prefill | Prefill과 decode를 다른 서버에 맡긴다 | TTFT와 TPOT을 따로 조절 |

- **Batch를 키우면 throughput은 늘고 한 사람의 속도는 느려진다.** 목표를 "p95 TTFT 1초를 지키며 최대 throughput"처럼 정한다.
- Speculative decoding은 요청이 적거나 보통일 때 효과가 크다. 추측이 자주 틀리는 글에서는 이득이 준다.[^vllm-spec]
- Disaggregated prefill은 throughput을 올리지 않는다. 긴 input이 남의 decode를 막는 일을 줄이는 것이 목적이다.[^vllm-dis]

여기의 batching은 서버 안에서 요청을 묶는 일이다. 하루 안에 싸게 받는 **Batch API**와는 다르다. 그쪽은 사람이 기다리지 않는 일에 쓴다.

## 더 깊이

- **요금표**: 토큰, cache, Batch API, Fast mode의 값. [OpenAI](https://developers.openai.com/api/docs/pricing)
- **Latency 최적화 7원칙**: 단계별 예시가 있다. [OpenAI](https://developers.openai.com/api/docs/guides/latency-optimization)
- **WebSocket mode**: tool 호출이 많은 agent에서 연결을 다시 쓴다. [OpenAI](https://developers.openai.com/api/docs/guides/websocket-mode)
- **Claude에서 줄이기**: 모델, prompt, streaming의 순서로 다룬다. [Anthropic](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency)
- **직접 운영하는 서버의 튜닝**: 메모리, chunked prefill, 병렬화. [vLLM](https://github.com/vllm-project/vllm/blob/main/docs/configuration/optimization.md)
- **Hedging 설정**: 몇 번, 얼마 뒤에 보낼지와 부하 제한. [gRPC](https://grpc.io/docs/guides/request-hedging/)

# 면접 질문

## AI 답변이 너무 느리다는 불만이 왔습니다. 어디부터 보나요?

먼저 잰다. 질문 하나를 처리하는 동안 일어난 LLM 호출과 검색마다 시작, 끝, input, output, reasoning 토큰을 남긴다. 같은 질문을 여러 번 보내 p50과 p95를 본다.

그다음 가장 긴 호출부터 네 가지를 차례로 묻는다. Reasoning effort를 낮춰도 되는가, 병렬로 부를 수 있는가, input에 필요 없는 것이 있는가, 아예 안 불러도 되는가.

한 번에 하나만 바꾸고 매번 정답이 있는 test set으로 품질을 함께 본다. 여러 개를 한꺼번에 바꾸면 빨라진 이유도, 틀려진 이유도 알 수 없다.

## 비용을 아끼려고 max_output_tokens를 줄였더니 빈 답이 옵니다. 왜 그런가요?

Reasoning 모델에서는 보이지 않는 reasoning 토큰도 `max_output_tokens`에 들어간다. Reasoning이 한도를 다 쓰면 보이는 글자가 나오기 전에 멈춘다.[^oai-reasoning]

한도가 아니라 reasoning effort를 낮춰야 한다. 한도는 넉넉히 두고 사고를 막는 안전장치로만 쓴다. 그리고 응답의 `status`를 확인해, `incomplete`인 답을 "해당 없음"으로 읽지 않게 한다.

## Reasoning effort를 전부 최저로 낮추면 안 되나요?

일에 따라 다르다. 정해진 몇 가지 중 하나를 고르는 분류는 낮춰도 잘 된다. "이하"와 "이상"을 구분하고 형식까지 지켜야 하는 일은 낮추면 틀리기 시작한다.

그래서 호출마다 따로 정하고, 한 단계씩 낮추며 확인하고, 깨지면 한 단계 올린다. 값을 적지 않으면 모델의 기본값을 따르는데, 기본값은 모델마다 다르다.[^oai-changelog] 모델을 바꾸는 순간 속도와 품질이 함께 달라질 수 있으니 항상 적어 둔다.

## 여러 호출을 병렬로 보낼 때 무엇을 조심하나요?

첫째, 앞의 결과가 필요한 호출은 병렬로 보낼 수 없다. 의존 관계부터 그린다.

둘째, 순간 요청 수가 늘어 provider의 rate limit에 걸릴 수 있다. Semaphore로 동시에 보내는 수를 제한한다.

셋째, 하나가 실패했을 때를 정한다. 파이썬의 `asyncio.gather`는 기본으로 첫 예외를 바로 올려 보내고, 나머지 작업은 취소되지 않고 계속 돈다.[^py-asyncio] 추천 이유 셋 중 하나만 실패했다면 둘은 보여주는 편이 낫다.

## Streaming을 하면 빨라지나요?

E2E latency는 그대로고 **TTFT로 느끼는 시간**이 준다. 사용자가 기다리는 느낌은 크게 준다.

단점은 답을 다 본 뒤에 검증하거나 고칠 수 없다는 점이다. 이미 화면에 나갔기 때문이다. 검증이 필요하면 조금씩 모아서 내보낸다. JSON으로 받아 다음 단계에 넘기는 중간 호출에는 효과가 없다.

## 평균 응답 시간은 좋은데 느리다는 불만이 계속 옵니다. 왜 그런가요?

평균이 느린 소수를 가린다. p95와 p99를 본다. 요청 하나가 LLM을 여러 번 부르면 그중 하나만 튀어도 전체가 느려지므로, 호출이 많을수록 tail latency가 중요하다.

느린 요청만 모아 공통점을 찾는다. Input이 길거나 reasoning이 길면 그것을 줄인다. 공통점 없이 가끔 튄다면 timeout을 짧게 잡고 retry나 hedging을 쓴다. Hedging은 요금을 더 쓰므로 늦은 요청에만 건다.

# 최신 동향

- **Reasoning effort가 기본 기능이 됐다**: OpenAI는 2025년 8월에 `minimal`을 넣었고, 11월의 GPT-5.1은 기본값이 `none`, 2026년 4월의 GPT-5.5는 다시 `medium`이다.[^oai-changelog] Anthropic도 2026년 2월에 effort를 정식으로 내놓아, 토큰 예산을 직접 정하던 방식을 대신한다.[^anth-release]
- **속도를 따로 판다**: OpenAI는 2026년 7월에 Fast mode를 내놓았다. GPT-5.6 Sol 기준 최대 2.5배 빠르고 가격은 2배다.[^oai-changelog] 그 위에 더 비싼 Ultrafast mode도 생겼다. 연결을 유지하는 WebSocket과 함께 쓰라고 권한다.[^oai-ultra] Anthropic의 fast mode(2026년 2월 research preview로 시작)도 최대 2.5배인데, output 속도에만 해당하고 TTFT는 대상이 아니다.[^anth-fast]
- **Prompt cache가 길어지고 자동이 됐다**: OpenAI는 2026년 10월에 12시간 캐시를 넣었고,[^oai-changelog] Anthropic은 2026년 2월에 자동 캐싱을 내놓았다.[^anth-release] 같은 지시문을 반복해서 보내는 서비스일수록 prompt의 순서가 중요해졌다. (추론)

# 이어지는 레슨

## 먼저

- [문서가 AI 답변이 되기까지](rag-pipeline.md): LLM 호출이 서비스 전체의 어디에 있는지

## 다음

- [키워드 검색과 벡터 검색](hybrid-search.md): LLM에게 건넬 글을 찾는 방법
- [캐싱](caching.md): 같은 질문의 답을 다시 쓰는 방법
- [LLM 출력 검증](llm-output-validation.md): 빈 답과 틀린 형식을 걸러내는 방법
- [Python](../entities/python.md): 여러 호출을 병렬로 보내는 원리와 서버가 멈추는 코드
- [LangGraph](../entities/langgraph.md): 여러 호출의 순서를 그래프로 그리는 방법
- [OpenAI API](../entities/openai-api.md): 요금, rate limit, streaming을 실제로 쓰는 방법
- [Nginx](../entities/nginx.md): streaming이 `proxy_buffering`에서 막히는 이유

[^nng]: Nielsen Norman Group: Response Times, The 3 Important Limits
[^oai-reasoning]: OpenAI: Reasoning models guide
[^oai-latency]: OpenAI: Latency optimization guide
[^oai-latency-2025]: OpenAI: Latency optimization guide (2025-12-19 보관본)
[^oai-cache]: OpenAI: Prompt caching guide
[^oai-changelog]: OpenAI: API changelog
[^anth-cache]: Anthropic: Prompt caching
[^anth-fast]: Anthropic: Fast mode
[^anth-release]: Anthropic: Claude Platform release notes
[^py-asyncio]: Python: Coroutines and Tasks
[^nim]: NVIDIA: LLM inference metrics
[^anth-effort]: Anthropic: Effort
[^oai-pred]: OpenAI: Predicted Outputs
[^oai-ultra]: OpenAI: Ultrafast mode
[^oai-py]: openai-python README
[^redisvl]: RedisVL: Semantic caching for LLMs
[^tail]: The Tail at Scale (Dean, Barroso, CACM 2013)
[^spec]: Speculative Decoding 논문 (Leviathan et al., 2022)
[^vllm]: vLLM, PagedAttention 논문 (Kwon et al., 2023)
[^orca]: Orca 논문 (Yu et al., OSDI 2022)
[^vllm-spec]: vLLM: Speculative Decoding
[^vllm-dis]: vLLM: Disaggregated Prefilling
