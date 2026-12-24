---
type: Entity
title: OpenAI API
description: 기억이 없는 모델을 HTTP로 부르면서 대화, 비용, Streaming, Function Calling, Structured Outputs, 429를 앱이 책임지는 방법.
tags: [openai, llm, ai, api]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: openai-api.lesson.json
sources:
  - id: quick
    resource: https://developers.openai.com/api/docs/quickstart
    title: "OpenAI: Developer quickstart"
  - id: keys
    resource: https://developers.openai.com/api/docs/guides/api-keys
    title: "OpenAI: API keys and service accounts"
  - id: prod
    resource: https://developers.openai.com/api/docs/guides/production-best-practices
    title: "OpenAI: Production best practices"
  - id: spend
    resource: https://developers.openai.com/api/docs/guides/spend-limits
    title: "OpenAI: Spend limits"
  - id: node
    resource: https://github.com/openai/openai-node
    title: "OpenAI: openai-node README"
  - id: migrate
    resource: https://developers.openai.com/api/docs/guides/migrate-to-responses
    title: "OpenAI: Migrate to the Responses API"
  - id: text
    resource: https://developers.openai.com/api/docs/guides/text
    title: "OpenAI: Text generation"
  - id: state
    resource: https://developers.openai.com/api/docs/guides/conversation-state
    title: "OpenAI: Conversation state"
  - id: ref
    resource: https://developers.openai.com/api/reference/resources/responses/methods/create
    title: "OpenAI: Create a model response (API reference)"
  - id: models
    resource: https://developers.openai.com/api/docs/models
    title: "OpenAI: Models"
  - id: sol
    resource: https://developers.openai.com/api/docs/models/gpt-6.2-sol
    title: "OpenAI: GPT-6.2 Sol"
  - id: reason
    resource: https://developers.openai.com/api/docs/guides/reasoning
    title: "OpenAI: Reasoning models"
  - id: stream
    resource: https://developers.openai.com/api/docs/guides/streaming-responses
    title: "OpenAI: Streaming API responses"
  - id: fc
    resource: https://developers.openai.com/api/docs/guides/function-calling
    title: "OpenAI: Function calling"
  - id: so
    resource: https://developers.openai.com/api/docs/guides/structured-outputs
    title: "OpenAI: Structured Outputs"
  - id: vision
    resource: https://developers.openai.com/api/docs/guides/images-vision
    title: "OpenAI: Images and vision"
  - id: file
    resource: https://developers.openai.com/api/docs/guides/file-inputs
    title: "OpenAI: File inputs"
  - id: audio
    resource: https://developers.openai.com/api/docs/guides/audio
    title: "OpenAI: Audio and voice"
  - id: emb
    resource: https://developers.openai.com/api/docs/guides/embeddings
    title: "OpenAI: Vector embeddings"
  - id: embref
    resource: https://developers.openai.com/api/reference/resources/embeddings/methods/create
    title: "OpenAI: Create embeddings (API reference)"
  - id: mcp
    resource: https://developers.openai.com/api/docs/guides/tools-connectors-mcp
    title: "OpenAI: MCP servers"
  - id: cache
    resource: https://developers.openai.com/api/docs/guides/prompt-caching
    title: "OpenAI: Prompt caching"
  - id: prefix
    resource: https://developers.openai.com/api/docs/guides/keep-prefix-unchanged
    title: "OpenAI: Keep the prefix unchanged"
  - id: pricing
    resource: https://developers.openai.com/api/docs/pricing
    title: "OpenAI: Pricing"
  - id: count
    resource: https://developers.openai.com/api/docs/guides/token-counting
    title: "OpenAI: Counting tokens"
  - id: batch
    resource: https://developers.openai.com/api/docs/guides/batch
    title: "OpenAI: Batch API"
  - id: bg
    resource: https://developers.openai.com/api/docs/guides/background
    title: "OpenAI: Background mode"
  - id: flex
    resource: https://developers.openai.com/api/docs/guides/flex-processing
    title: "OpenAI: Flex processing"
  - id: fast
    resource: https://developers.openai.com/api/docs/guides/fast-mode
    title: "OpenAI: Fast mode"
  - id: rl
    resource: https://developers.openai.com/api/docs/guides/rate-limits
    title: "OpenAI: Rate limits"
  - id: err
    resource: https://developers.openai.com/api/docs/guides/error-codes
    title: "OpenAI: Error codes"
  - id: evalbp
    resource: https://developers.openai.com/api/docs/guides/evaluation-best-practices
    title: "OpenAI: Evaluation best practices"
  - id: evals
    resource: https://developers.openai.com/api/docs/guides/evals
    title: "OpenAI: Migrate from OpenAI Evals"
  - id: safe
    resource: https://developers.openai.com/api/docs/guides/safety-best-practices
    title: "OpenAI: Safety best practices"
  - id: data
    resource: https://developers.openai.com/api/docs/guides/your-data
    title: "OpenAI: Data controls"
  - id: claude
    resource: https://platform.claude.com/docs/en/cli-sdks-libraries/libraries/openai-sdk
    title: "Claude API: OpenAI SDK compatibility"
  - id: claudemsg
    resource: https://platform.claude.com/docs/en/build-with-claude/working-with-messages
    title: "Claude API: Using the Messages API"
  - id: gemini
    resource: https://ai.google.dev/gemini-api/docs/openai
    title: "Gemini API: OpenAI compatibility"
  - id: dep
    resource: https://developers.openai.com/api/docs/deprecations
    title: "OpenAI: Deprecations"
  - id: log
    resource: https://developers.openai.com/api/docs/changelog
    title: "OpenAI: Changelog"
  - id: pypi
    resource: https://pypi.org/project/openai/
    title: "PyPI: openai"
---

# 한 줄 정의

GPT 모델을 HTTP로 부르는 API이며, 모델은 요청 하나만 보고 답하므로 대화 이어 주기, 토큰 비용, Function Calling의 실행, 429 처리는 부르는 앱이 책임진다.

# 핵심 용어

- **Responses API**: `POST /v1/responses`. 새 프로젝트에 권하는 기본 API.
- **Stateless**: 서버가 앞 요청을 기억하지 않는 성질. 대화는 매번 다시 보낸다.
- **토큰(Token)**: 모델이 글을 읽고 쓰는 단위. 요금과 한도의 기준이다.
- **Context Window**: 요청 하나에 담을 수 있는 input, output, reasoning 토큰의 합.
- **TTFT(Time To First Token)**: 요청을 보내고 첫 토큰이 올 때까지의 시간. Streaming이 줄이는 값.
- **Function Calling(Tool Calling)**: 모델이 부를 함수와 `arguments`를 적어 주고, 실행은 앱이 하는 방식.
- **Structured Outputs**: 답이 JSON Schema를 따르게 강제하는 기능.
- **Reasoning Effort**: 답하기 전에 얼마나 생각할지 정하는 값.
- **Prompt Caching**: 앞부분(prefix)이 같은 요청의 계산을 다시 쓰는 기능.
- **Rate Limit**: RPM, TPM 같은 분당 한도. 넘으면 429가 온다.

# 외워둘 숫자

2026-12-24에 공식 문서에서 확인했다.

- GPT-6.2 Sol 가격: 100만 토큰에 input 2달러, cached input 0.1달러, output 10달러[^pricing]
- GPT-6 계열 네 모델의 Context Window: 1,050,000 토큰, output은 최대 128,000 토큰[^sol]
- Long context 요금: input이 272,000 토큰을 넘으면 요청 **전체**의 input이 2배, output이 1.5배[^sol]
- Prompt Caching 최소 길이: 1,024 토큰(GPT-5.6 이후). 기본 유지 시간은 30분[^cache]
- 공식 Python SDK의 자동 retry: 2번(최대 3번 시도)[^rl]
- Batch API: 50% 할인, 24시간, batch 하나에 최대 50,000건·200MB[^batch]
- Responses 저장 기간: 기본 30일. `store: false`로 끈다[^state]
- 정식 모델의 종료 예고: 최소 6개월 전[^dep]
- 확인한 SDK: openai(Python) 3.76.1, tiktoken 0.14.0[^pypi]

# 전체 정리

## 시작하기와 API key

SDK를 설치하고 환경 변수에 key를 넣으면 끝이다. SDK가 `OPENAI_API_KEY`를 알아서 읽는다.[^quick]

```bash
pip install openai
export OPENAI_API_KEY="sk-..."
```

```python
from openai import OpenAI

client = OpenAI()
r = client.responses.create(model="gpt-6.2-sol", input="반품 규정을 한 문장으로 알려 줘")
print(r.output_text)
```

key가 없으면 요청을 보내기도 전에 `OpenAIError: Missing credentials`로 멈춘다.

key는 쓰는 주체에 맞춰 나눈다.[^keys]

| 쓰는 곳 | 인증 |
|---|---|
| 내 컴퓨터에서 개발 | 내 계정의 project API key |
| 배포한 앱, CI | 그 project의 **service account** key |
| AWS, GitHub Actions처럼 신원 증명이 되는 곳 | Workload Identity Federation. 오래 사는 key를 저장하지 않는다 |
| project와 key를 만드는 자동화 | Admin API key. 앱에 넣지 않는다 |

- 개발과 운영은 **project를 나눈다**. 한도와 비용이 따로 잡힌다.[^prod]
- key에 만료일을 주고, 새 key가 도는 것을 본 뒤 옛 key를 revoke한다.[^prod]
- spend alert는 알리기만 하고, **hard spend limit**은 429로 막는다. 막히는 데 시간이 걸려 조금 넘을 수 있다.[^spend]

## Responses API와 Chat Completions

Chat Completions도 계속 지원하지만 새로 만들 때는 Responses API를 권한다.[^migrate] 예전 코드를 읽으려면 둘 다 알아야 한다.

| | Chat Completions | Responses API |
|---|---|---|
| 주소 | `/v1/chat/completions` | `/v1/responses` |
| 입력 | `messages` | `input` (문자열이나 item 배열) |
| 답 꺼내기 | `choices[0].message.content` | `output_text` |
| 대화 잇기 | 앱이 전부 다시 보낸다 | 같은 방법, `previous_response_id`, Conversations API |
| 형식 강제 | `response_format` | `text.format` |
| Reasoning Effort | `reasoning_effort` | `reasoning.effort` |
| output 한도 | `max_completion_tokens` | `max_output_tokens` |
| Built-in tools, Remote MCP | 거의 없음 | 있음 |
| `strict` 기본값 | 꺼짐 | 가능하면 켜짐 |
| 응답 저장 | project 설정을 따름 | **기본으로 저장** |

Chat Completions의 message 하나에는 글과 tool call이 뭉쳐 있다. Responses는 이것을 `message`, `function_call`, `reasoning` 같은 **item**으로 나눈다.

옮길 때 자주 놓치는 것은 두 가지다. 저장 기본값이 다르다는 점, 그리고 GPT-6.2 계열처럼 **Function Calling을 Responses에서만** 지원하는 모델이 있다는 점이다.[^log]

## Message Role과 instructions

role은 말의 우선순위다. `developer`가 `user`보다 먼저고, `assistant`는 모델이 한 말이다.[^text] 예전의 `system` 자리가 `developer`라고 보면 된다.

```python
r = client.responses.create(
    model="gpt-6.2-sol",
    input=[
        {"role": "developer", "content": "쇼핑몰 상담원이다. 규정에 없는 것은 모른다고 답한다."},
        {"role": "user", "content": "개봉한 신발도 반품되나요?"},
    ],
    instructions="이번 답은 두 문장으로 쓴다.",
)
```

`instructions`도 developer 지시지만 **그 요청에만** 적용된다. `previous_response_id`로 이어도 따라가지 않는다. GPT-6.2부터는 `input` 뒤에 붙고 Prompt Caching 할인도 받지 못한다.[^cache] 그래서 늘 쓰는 규칙은 첫 `developer` message에, 이번 답에만 필요한 말은 `instructions`에 둔다.

- 우선순위는 **부탁의 세기**일 뿐 보안 장치가 아니다. 사용자가 뒤집을 수 있다고 보고 권한은 코드로 막는다.
- prompt는 코드 저장소에 두고 review와 test를 거친다. 화면에서 저장하던 Prompt object는 2026년 11월 30일에 종료됐다.[^dep]

## 모델 고르기와 Reasoning Effort

지금의 GPT-6 계열은 크기로 이름이 나뉜다.[^models] 가격은 100만 토큰당 Standard 요금이다.[^pricing]

| 모델 | input / cached / output | 맡길 일 |
|---|---|---|
| `gpt-6.3-astra` | $8 / $0.40 / $40 | 어려운 코딩, 조사, 설계 |
| `gpt-6.2-sol` | $2 / $0.10 / $10 | 대부분의 API 작업의 출발점 |
| `gpt-6.1-terra` | $1 / $0.05 / $5 | 화면, 도면, 차트 읽기 |
| `gpt-6-luna` | $0.10 / $0.01 / $0.50 | 분류, 값 뽑기처럼 작고 많은 일 |

**Reasoning Effort**는 `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max` 중 모델이 지원하는 값을 고른다. GPT-6 계열의 기본값은 `medium`이다. `gpt-6.2-sol`과 `gpt-6.3-astra`는 `none`을 받지 않는다.[^reason]

- **Reasoning 토큰**은 보이지 않지만 output 요금으로 계산된다. `max_output_tokens`에도 포함되어, 한도가 작으면 글이 한 자도 없는 `incomplete`가 온다.[^reason]
- 고르는 순서: 정답을 아는 질문 묶음을 만들고, `gpt-6.2-sol` + `medium`에서 시작해, 통과하는 한 더 작은 쪽으로 내린다.
- effort를 낮춰 속도를 줄이는 과정은 [LLM 응답 속도 줄이기](../concepts/llm-latency.md)에 있다.

## 요청 매개변수

자주 쓰는 것만 모았다. 기본값은 API reference 기준이다.[^ref]

| 매개변수 | 기본값 | 뜻과 주의 |
|---|---|---|
| `max_output_tokens` | 모델 한도 | reasoning을 포함한 output의 상한. 비용 안전장치로 넉넉히 준다 |
| `temperature`, `top_p` | 1 | 답의 무작위성. reasoning 모델은 거절하기도 한다. 필요 없으면 **빼고 보낸다** |
| `text.verbosity` | `medium` | 답을 짧게(`low`), 자세히(`high`) |
| `tool_choice` | `auto` | `required`는 꼭 부르게, `none`은 못 부르게 |
| `parallel_tool_calls` | `true` | 한 번에 여러 call을 허용할지 |
| `store` | `true` | 응답 저장 여부 |
| `truncation` | `disabled` | Context Window를 넘으면 400. `auto`면 **앞 대화를 조용히 버린다** |
| `service_tier` | `auto` | `default`, `fast`, `flex` 등 |
| `metadata` | 없음 | 요청에 붙이는 key-value. 나중에 찾을 때 쓴다 |
| `safety_identifier` | 없음 | 최종 사용자를 가리키는 값. 이메일은 hash해서 넣는다 |

모델을 바꿨더니 400이 난다면 `unsupported_parameter`부터 본다. 새 모델이 받지 않는 매개변수를 그대로 보낸 경우가 많다.[^err]

## Image·File·Audio input과 Embeddings

`content`를 배열로 바꾸면 글 옆에 이미지와 파일을 나란히 넣을 수 있다.

```python
r = client.responses.create(model="gpt-6.2-sol", input=[{
    "role": "user",
    "content": [
        {"type": "input_text", "text": "이 영수증의 합계를 읽어 줘"},
        {"type": "input_image", "image_url": "https://example.com/receipt.png", "detail": "high"},
    ],
}])
```

| 종류 | 기억할 것 |
|---|---|
| Image | URL, Base64, file ID. PNG·JPEG·WEBP·움직이지 않는 GIF. 이미지도 input 토큰이다[^vision] |
| PDF | 글과 페이지 그림을 **둘 다** 넣어 토큰이 많이 든다[^file] |
| docx, pptx | 글만 읽는다. 안의 그림과 차트는 빠지므로 PDF로 바꿔 넣는다[^file] |
| xlsx, csv | sheet마다 앞 1,000 row까지만 읽는다[^file] |
| 파일 크기 | 파일 하나 50MB 미만, 요청 전체 50MB[^file] |
| Audio | 녹음 듣고 답하기는 `gpt-6.3-astra`, 받아쓰기는 `gpt-transcribe`, 실시간 대화는 GPT-Live[^audio] |

**Embeddings**는 답 대신 벡터를 준다. `text-embedding-3-small`은 1,536차원, `-large`는 3,072차원이고 `dimensions`로 줄일 수 있다.[^emb] 한 번에 2,048개까지, input 하나는 8,192 토큰까지다.[^embref] 가격은 100만 토큰에 0.02달러와 0.13달러다.[^pricing] 모델을 고르고 바꾸는 문제는 [임베딩 모델](embedding-models.md)에서 다룬다.

## Built-in Tools와 Remote MCP

직접 만든 function은 우리 코드가 돌린다. **Built-in tool**은 OpenAI가 자기 서버에서 돌려 결과까지 붙여 준다.

| tool | 하는 일 | 추가 요금[^pricing] |
|---|---|---|
| `web_search` | 웹을 찾고 출처를 단다 | 1,000번에 $10 + 읽은 토큰 |
| `file_search` | 올려 둔 파일에서 찾는다 | 1,000번에 $2.50, 저장 GB당 하루 $0.10 |
| `code_interpreter` | Python을 돌린다 | container 시간 |
| `image_generation` | 그림을 만든다 | 이미지 요금 |
| `mcp` | 바깥 MCP server의 tool을 부른다 | 토큰만 |

```python
r = client.responses.create(
    model="gpt-6.2-sol",
    input="지난주에 등록된 배송 지연 문의를 찾아 줘",
    tools=[{
        "type": "mcp", "server_label": "helpdesk",
        "server_url": "https://mcp.example.com/mcp",
        "allowed_tools": ["search_tickets"], "require_approval": "always",
    }],
)
```

- `allowed_tools`로 필요한 것만 연다. tool 정의도 input 토큰이고, 많으면 고르는 정확도도 떨어진다. 문서는 시작할 때 20개 아래를 권한다.[^fc]
- `require_approval`은 기본이 승인 요청이다. 믿는 server의 읽기 tool만 `never`로 푼다.[^mcp]
- 웹 검색과 사내 자료 tool을 한 요청에 같이 켜면, 웹 페이지에 숨은 지시문이 사내 자료를 URL에 실어 내보낼 수 있다. 요청을 나눈다.[^mcp]

규격 자체는 [MCP](mcp.md)에서 다룬다.

## Prompt Caching과 비용 계산

**Prompt Caching**은 앞부분이 같은 요청이면 이미 계산한 것을 다시 쓴다. 지원 모델에서 저절로 켜져 있다. GPT-5.6부터는 cache에 쓰는 값이 1.25배(30분) 또는 2.5배(12시간)이고, 읽는 값은 0.1배, `gpt-6.2-sol`과 `gpt-6.3-astra`는 0.05배다.[^cache]

맞으려면 **첫 글자부터** 같아야 한다. 그래서 순서를 지킨다.

1. 안 바뀌는 것: `tools`, `developer` 규칙, 참고 문서
2. 뒤에 붙기만 하는 것: 지난 대화
3. 매번 바뀌는 것: 지금 시각, 이번 질문

중간의 대화를 고치거나 tool 순서를 바꾸면 그 뒤가 전부 빗나간다. 새 모델에서는 뒤따르는 reasoning item까지 버려진다.[^prefix]

비용은 응답의 `usage`로 계산한다. 아래는 input 3,000, output 500 토큰인 요청을 한 달에 10,000번 보낼 때다.

```python
PRICE = {  # 100만 토큰당 달러: input, cached input, output (2026-12-24, Standard)
    "gpt-6.3-astra": (8, 0.40, 40),
    "gpt-6.2-sol": (2, 0.10, 10),
    "gpt-6-luna": (0.10, 0.01, 0.50),
}

def cost(model, fresh, cached, out):
    i, c, o = PRICE[model]
    return (fresh * i + cached * c + out * o) / 1_000_000

for m in PRICE:
    print(m, round(cost(m, 3000, 0, 500) * 10_000, 2),
             round(cost(m, 1000, 2000, 500) * 10_000, 2))
```

```text
gpt-6.3-astra 440.0 288.0
gpt-6.2-sol 110.0 72.0
gpt-6-luna 5.5 3.7
```

오른쪽은 2,000 토큰이 cache에서 읽혔을 때다. cache 쓰기 요금은 뺐다. reasoning 토큰이 길면 output이 몇 배가 되므로, 예상하지 말고 실제 `usage`를 기록한다.

## Batch API, Background, Fast mode

사람이 기다리지 않는 일은 싸게 돌린다. 가격과 시간의 비교는 11단계의 표에 있다.

**Batch API**는 요청을 JSONL 파일로 올리고 24시간 안에 받는다.[^batch]

```json
{"custom_id": "review-1", "method": "POST", "url": "/v1/responses", "body": {"model": "gpt-6-luna", "input": "이 후기를 긍정/부정으로 분류: 배송이 빨라요"}}
```

- **결과의 순서는 입력과 다를 수 있다.** `custom_id`로 짝을 맞춘다.
- 성공은 `output_file_id`, 실패는 `error_file_id`에 따로 담긴다. 둘 다 읽어야 빠진 것을 안다.
- 시간을 넘기면 `expired`가 된다. 끝난 것은 받을 수 있으니 나머지만 다시 올린다.

**Background mode**는 요청 하나를 오래 돌릴 때 쓴다. `background=True`로 보내고 id로 polling하거나 webhook을 받는다. `background_options.completion_window`에 `2h`나 `8h`를 주면 30%, 40% 싸진다(public beta).[^bg]

**Fast mode**는 `service_tier="fast"`다. 2026년 7월 30일까지 Priority processing이라 불렀다. 트래픽을 갑자기 올리면 조용히 Standard로 처리될 수 있어 응답의 `service_tier`를 확인한다.[^fast]

**Flex processing**은 정리 중이다. 새 모델은 지원하지 않는다.[^flex] 새로 만드는 코드에는 Background window를 쓴다.

## Rate Limit과 오류 처리

한도는 조직과 project 단위로 걸리고, 결제 누적액에 따라 Build, Launch, Grow로 오른다. Build에서 `gpt-6.2-sol`은 분당 5,000 요청, 100만 토큰이다.[^rl] key를 여러 개 만들어도 한도는 늘지 않는다.

| 상태 | 뜻 | 할 일 |
|---|---|---|
| 400 | 요청이 틀렸다 | `error.param`을 고친다. retry 금지 |
| 401, 403 | key나 권한, 지역 | 설정을 고친다 |
| 404 `model_not_found` | 모델 이름, 권한, 종료 | 모델 상태를 확인한다 |
| 429 | 한도 또는 결제 | `error.code`로 나눈다 |
| 500, 503 | OpenAI 쪽 문제 | backoff로 retry |

SDK는 연결 오류, 429, 5xx를 알아서 2번 더 시도한다. mock server로 확인한 결과다.

```text
계속 429        → 요청 3번 뒤 RateLimitError (rate_limit_exceeded)
x-should-retry: false 인 429 → 요청 1번 뒤 RateLimitError (credit_balance_exhausted)
```

직접 고칠 것은 timeout이다. Python SDK의 기본값은 **10분**이라 사용자가 기다리는 요청에는 너무 길다.

```python
client = OpenAI(timeout=30, max_retries=2)
```

Streaming은 따로 본다. 중간에 끊겨도 예외가 안 날 수 있어 끝 event를 직접 확인한다.[^stream]

```python
text, done = "", False
for ev in client.responses.create(model=MODEL, input=question, stream=True):
    if ev.type == "response.output_text.delta":
        text += ev.delta
    elif ev.type == "response.completed":
        done = True
print(repr(text), "완성" if done else "중간에 끊겼다")
```

```text
'안녕하세요' 중간에 끊겼다
```

이미 화면에 내보낸 stream은 자동으로 다시 보내지 않는다. 답이 두 번 보인다.

## Evals, Prompt Injection, Data Retention

**Evals**는 같은 질문 묶음으로 prompt나 모델을 바꾸기 전과 후를 재는 테스트다. 실제 질문, 드문 경우, 공격하는 질문을 섞고, 정답 비교나 분류처럼 자동으로 채점되는 것부터 만든다.[^evalbp] OpenAI의 Evals API와 화면은 2026년 11월 30일에 종료됐고, 문서는 Promptfoo로 옮기는 길을 안내한다.[^evals]

**Prompt Injection**은 사용자 글이나 웹 페이지, 문서에 섞인 지시문을 모델이 따르는 공격이다. prompt로 완전히 막을 수 없다고 보고 **당해도 피해가 작게** 만든다.

- tool의 권한을 좁히고, 환불과 삭제는 사람이 승인한다.
- `user_id` 같은 값은 모델이 채우게 두지 않고 서버의 로그인 정보로 넣는다.
- 모델이 쓴 HTML, SQL, URL을 그대로 실행하거나 화면에 끼워 넣지 않는다.
- 유해한 글을 거르는 Moderation API는 무료다.[^safe]

**Data Retention**은 보낸 데이터가 어디에 얼마나 남는가다.[^data]

| 남는 것 | 기간 | 줄이는 법 |
|---|---|---|
| 모델 학습에 사용 | 기본은 안 씀 | 따로 동의하지 않는다 |
| Abuse monitoring log | 최대 30일 | 승인받아 Zero Data Retention |
| Responses 응답 | 30일 | `store=False` |
| Conversations, vector store | 지울 때까지 | 삭제 작업을 만든다 |

`store=False`여도 abuse monitoring log는 남는다. 개인정보는 보내기 전에 지우거나 가린다.

## 다른 회사 API로 바꿔 쓰기

Claude와 Gemini도 OpenAI SDK로 부를 수 있는 호환 주소를 준다. `base_url`, `api_key`, `model` 세 줄을 바꾼다.[^gemini]

| | OpenAI | Claude | Gemini |
|---|---|---|---|
| 자기 API | Responses | Messages | Gemini API |
| 대화 상태 | 앱 또는 `previous_response_id` | 기본은 앱이 전부 보낸다[^claudemsg] | 호환 주소에서는 앱이 보낸다 |
| OpenAI SDK 호환 | 원래 것 | Chat Completions만[^claude] | 있음[^gemini] |
| Reasoning Effort | `reasoning.effort` | `output_config.effort` | `thinking_level` |

호환 주소는 **비교 테스트용**으로 보는 편이 안전하다. Claude 문서도 대부분의 경우 장기 운영용은 아니라고 적는다. Responses API가 없고, `strict`와 `reasoning_effort`가 무시되며, Prompt Caching도 안 된다.[^claude] 오류 없이 무시되는 매개변수가 가장 위험하다.

바꾸기 쉽게 만드는 방법은 이렇다.

1. 앱이 부르는 함수를 `answer(messages) -> Answer`처럼 하나로 모은다.
2. 대화 원본은 우리 DB에 우리 형식으로 둔다. `previous_response_id`에만 기대지 않는다.
3. 같은 Evals로 두 모델을 재고 바꾼다. prompt는 모델마다 다시 다듬는다.

여러 회사를 자주 오가면 [LangChain](langchain.md) 같은 공통 층을 검토한다.

## Deprecation과 모델 버전

모델은 끝나는 날이 있다. 예고 기간은 정식 모델 6개월, chat·Codex 같은 특수 변형 3개월, `preview`가 붙은 것은 2주처럼 짧을 수 있다.[^dep]

2026-12-24 기준으로 곧 끝나는 것 중 일부다.[^dep]

| 종료일 | 모델·API | 권하는 대체 |
|---|---|---|
| 2027-01-06 | `tts-1`, `gpt-4o-mini-tts` | `gpt-realtime-2.1-mini` |
| 2027-01-14 | `gpt-4o`, `gpt-4o-mini`, `gpt-4.1`, `gpt-4.1-mini` | `gpt-6-luna` |
| 2027-02-26 | `whisper-1`, `gpt-4o-transcribe` | `gpt-transcribe`, `gpt-live-transcribe` |
| 2027-04-01 | `gpt-5.1`, `gpt-5.4-nano` | `gpt-6.2-sol`, `gpt-6-luna` |
| 이미 종료 | Assistants API (2026-08-26), 셀프 fine-tuning (2026-12-15) | Responses API |

- 모델 이름을 코드 여기저기에 적지 않고 설정 한 곳에 둔다.
- 날짜가 붙은 snapshot이 있으면 그것을 써서 답이 조용히 바뀌지 않게 한다.[^text]
- 모델 조회 API의 `shutdown_date`를 CI에서 확인한다.[^dep] 메일 공지만 기다리지 않는다.
- 바꿀 때는 Evals, 비용, 속도를 함께 비교하고 일부 트래픽부터 옮긴다.

## 더 깊이

- **Agents API와 Agents SDK**: 반복과 상태를 맡길지 직접 돌릴지 고른다. [공식 문서](https://developers.openai.com/api/docs/guides/agents)
- **Decisions API**: 정해진 선택지에서 고르거나 기준표로 점수를 매긴다. [공식 문서](https://developers.openai.com/api/docs/guides/decisions)
- **Compaction**: 길어진 대화를 줄여 이어 간다. [공식 문서](https://developers.openai.com/api/docs/guides/compaction)
- **GPT-Live와 Realtime API**: 음성으로 주고받는 대화. [공식 문서](https://developers.openai.com/api/docs/guides/audio)
- **Image generation**: 그림을 만들고 고친다. [공식 문서](https://developers.openai.com/api/docs/guides/image-generation)
- **Webhooks**: Background와 Batch가 끝났을 때 알림을 받는다. [공식 문서](https://developers.openai.com/api/docs/guides/webhooks)
- **WebSocket mode**: tool을 여러 번 오가는 흐름을 연결 하나로 줄인다. [공식 문서](https://developers.openai.com/api/docs/guides/websocket-mode)

# 면접 질문

## LLM API는 stateless인데 챗봇은 어떻게 앞말을 기억하나요?

앱이 지난 대화를 매번 다시 보낸다. 모델은 받은 input만 보고 답한다. Responses API의 `previous_response_id`를 쓰면 OpenAI가 저장된 응답을 이어 주지만, 요금은 이어진 전체 input으로 계산된다.[^state]

그래서 대화가 길어질수록 누적 비용이 제곱에 가깝게 는다. 앞부분을 고정해 Prompt Caching을 받고, 오래된 대화는 요약하고, 원본은 우리 DB에 남긴다.

## Function Calling에서 모델이 함수를 실행하나요?

아니다. 모델은 함수 이름과 `arguments`를 JSON으로 적어 줄 뿐이다. 우리 코드가 실행하고, `call_id`를 붙인 결과를 다시 보내면 모델이 최종 답을 쓴다.[^fc] Built-in tool만 예외로 OpenAI가 실행한다.

그래서 책임도 우리에게 있다. `strict: true`로 형식을 맞추고, 값은 사용자 입력처럼 검증한다. 회원 번호는 모델에게 받지 않고 로그인 정보에서 넣는다. 반복 횟수와 전체 시간도 직접 제한한다.

## Structured Outputs를 쓰면 답을 검증하지 않아도 되나요?

형식 검증은 거의 맡길 수 있다. 하지만 거절하면 schema와 상관없는 refusal이 오고, 한도에 걸리면 잘린 답이 온다.[^so] 이 둘을 먼저 확인한다.

값은 여전히 틀릴 수 있다. 가격이 음수인지, 추천한 상품이 실제로 있는지는 우리 코드로 본다. 입력에 없는 정보를 지어내지 않게 `null`을 허용하고 "없으면 null"이라고 적는다.

## 429가 계속 납니다. 어떻게 하나요?

`error.code`부터 본다. 잔액이나 spend limit이면 retry를 멈추고 설정을 고친다.[^err] `rate_limit_exceeded`면 RPM과 TPM 중 어느 쪽인지 header로 확인한다.

기다리면 되는 경우에는 `Retry-After`를 따르고, 없으면 exponential backoff에 jitter를 섞는다. SDK가 이미 retry하므로 층이 겹치지 않게 한다. 근본적으로는 동시 요청 수를 queue로 제한하고, 급하지 않은 일은 Batch API로 뺀다.

## Streaming을 쓰면 무엇이 좋아지고 무엇이 어려워지나요?

첫 토큰까지의 시간이 줄어 기다리는 느낌이 준다. 전체 시간은 같다.

어려워지는 것은 검사다. 답을 다 보기 전에 화면에 나가므로 유해한 글이나 틀린 형식을 막기 어렵다.[^stream] 중간에 끊긴 것도 직접 알아채야 한다. 다음 코드에 넘길 JSON이라면 Streaming의 이득이 적다.

## 외부 LLM API에 고객 데이터를 보내도 되나요?

보내기 전에 세 가지를 확인한다. 학습에 쓰이는가, 얼마나 저장되는가, 어느 지역에서 처리되는가. OpenAI API는 기본으로 학습에 쓰지 않지만 abuse monitoring log는 최대 30일 남는다.[^data]

그래서 필요한 필드만 보내고 개인정보는 가린다. `store=False`를 주고, 요구가 엄격하면 Zero Data Retention과 data residency를 신청한다. Remote MCP server에 넘어간 데이터는 그 회사의 정책을 따른다는 점도 따로 본다.

# 최신 동향

- **GPT-6 계열이 빠르게 바뀐다**: 2026년 11월 17일에 GPT-6.2 Astra와 Sol이, 12월 11일에 GPT-6.3 Astra가 나왔다. 6.3 Astra는 녹음을 글로 바꾸지 않고 바로 듣고, 최대 24시간 매달리는 persistent reasoning(beta)이 생겼다.[^log]
- **대화의 앞부분을 고치면 손해가 커졌다**: GPT-6.2부터 앞 대화를 고치면 reasoning item이 버려지고, `instructions`는 `input` 뒤에 붙는다.[^cache][^prefix] 덧붙이기만 하는 설계가 기본이 됐다. (추론)
- **할인 방식이 바뀌었다**: 2026년 11월 17일에 `2h`·`8h` completion window가 나왔고, 새 모델은 Flex를 지원하지 않는다.[^log] 10월 20일에는 12시간 Prompt Caching이 추가됐다.[^log]
- **옛 기능이 정리됐다**: 2026년에 Assistants API(8월 26일), Evals와 Prompt object(11월 30일), 셀프 fine-tuning(12월 15일)이 차례로 끝났다.[^dep]

# 이어지는 레슨

## 먼저

- [요청 한 번의 여정](../concepts/request-journey.md): HTTP 요청 하나가 서버에 닿기까지

## 다음

- [LLM 응답 속도 줄이기](../concepts/llm-latency.md): 호출마다 재고 줄이는 순서
- [LangChain](langchain.md): 여러 회사의 API를 한 모양으로 부르는 프레임워크
- [MCP](mcp.md): tool을 표준 규격으로 연결하는 방법
- [임베딩 모델](embedding-models.md): Embeddings를 고르고 직접 돌리는 방법

[^quick]: OpenAI: Developer quickstart
[^keys]: OpenAI: API keys and service accounts
[^prod]: OpenAI: Production best practices
[^spend]: OpenAI: Spend limits
[^node]: OpenAI: openai-node README
[^migrate]: OpenAI: Migrate to the Responses API
[^text]: OpenAI: Text generation
[^state]: OpenAI: Conversation state
[^ref]: OpenAI: Create a model response (API reference)
[^models]: OpenAI: Models
[^sol]: OpenAI: GPT-6.2 Sol
[^reason]: OpenAI: Reasoning models
[^stream]: OpenAI: Streaming API responses
[^fc]: OpenAI: Function calling
[^so]: OpenAI: Structured Outputs
[^vision]: OpenAI: Images and vision
[^file]: OpenAI: File inputs
[^audio]: OpenAI: Audio and voice
[^emb]: OpenAI: Vector embeddings
[^embref]: OpenAI: Create embeddings (API reference)
[^mcp]: OpenAI: MCP servers
[^cache]: OpenAI: Prompt caching
[^prefix]: OpenAI: Keep the prefix unchanged
[^pricing]: OpenAI: Pricing
[^count]: OpenAI: Counting tokens
[^batch]: OpenAI: Batch API
[^bg]: OpenAI: Background mode
[^flex]: OpenAI: Flex processing
[^fast]: OpenAI: Fast mode
[^rl]: OpenAI: Rate limits
[^err]: OpenAI: Error codes
[^evalbp]: OpenAI: Evaluation best practices
[^evals]: OpenAI: Migrate from OpenAI Evals
[^safe]: OpenAI: Safety best practices
[^data]: OpenAI: Data controls
[^claude]: Claude API: OpenAI SDK compatibility
[^claudemsg]: Claude API: Using the Messages API
[^gemini]: Gemini API: OpenAI compatibility
[^dep]: OpenAI: Deprecations
[^log]: OpenAI: Changelog
[^pypi]: PyPI: openai
