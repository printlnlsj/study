---
type: Entity
title: 임베딩 모델
description: 글을 벡터로 바꾸는 모델. Prompt·max_seq_length·Re-indexing에서 조용히 나는 사고와 Reranker, Quantization, 모델 고르기까지.
tags: [embedding, search, llm, ai]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: embedding-models.lesson.json
sources:
  - id: install
    resource: https://sbert.net/docs/installation.html
    title: "Sentence Transformers: Installation"
  - id: mig
    resource: https://sbert.net/docs/migration_guide.html
    title: "Sentence Transformers: Migration Guide"
  - id: strel
    resource: https://github.com/huggingface/sentence-transformers/releases
    title: "Sentence Transformers: Releases"
  - id: sts
    resource: https://sbert.net/docs/sentence_transformer/usage/semantic_textual_similarity.html
    title: "Sentence Transformers: Semantic Textual Similarity"
  - id: compute
    resource: https://sbert.net/examples/sentence_transformer/applications/computing-embeddings/README.html
    title: "Sentence Transformers: Computing Embeddings"
  - id: eff
    resource: https://sbert.net/docs/sentence_transformer/usage/efficiency.html
    title: "Sentence Transformers: Speeding up Inference"
  - id: quant
    resource: https://sbert.net/examples/sentence_transformer/applications/embedding-quantization/README.html
    title: "Sentence Transformers: Embedding Quantization"
  - id: mrl
    resource: https://sbert.net/examples/sentence_transformer/training/matryoshka/README.html
    title: "Sentence Transformers: Matryoshka Embeddings"
  - id: rerank
    resource: https://sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html
    title: "Sentence Transformers: Retrieve & Re-Rank"
  - id: ce
    resource: https://sbert.net/docs/cross_encoder/usage/usage.html
    title: "Sentence Transformers: Cross Encoder Usage"
  - id: sparse
    resource: https://sbert.net/docs/sparse_encoder/usage/usage.html
    title: "Sentence Transformers: Sparse Encoder Usage"
  - id: loss
    resource: https://sbert.net/docs/sentence_transformer/loss_overview.html
    title: "Sentence Transformers: Loss Overview"
  - id: train
    resource: https://sbert.net/docs/sentence_transformer/training_overview.html
    title: "Sentence Transformers: Training Overview"
  - id: mteb
    resource: https://github.com/embeddings-benchmark/mteb
    title: "MTEB: Massive Text Embedding Benchmark"
  - id: kure
    resource: https://github.com/nlpai-lab/KURE
    title: "KURE: Korea University Retrieval Embedding"
  - id: kurev
    resource: https://huggingface.co/nlpai-lab/KURE-v3
    title: "KURE-v3 model card"
  - id: e5
    resource: https://huggingface.co/intfloat/multilingual-e5-small
    title: "multilingual-e5-small model card"
  - id: bgem
    resource: https://huggingface.co/BAAI/bge-m3
    title: "BGE-M3 model card"
  - id: qwen
    resource: https://huggingface.co/Qwen/Qwen3-Embedding-0.6B
    title: "Qwen3-Embedding-0.6B model card"
  - id: jina
    resource: https://huggingface.co/jinaai/jina-embeddings-v3
    title: "jina-embeddings-v3 model card"
  - id: gemma
    resource: https://huggingface.co/google/embeddinggemma-2
    title: "EmbeddingGemma 2 model card"
  - id: cache
    resource: https://huggingface.co/docs/huggingface_hub/guides/manage-cache
    title: "Hugging Face Hub: Manage the cache"
  - id: tf
    resource: https://huggingface.co/docs/transformers/custom_models
    title: "Transformers: Customizing models"
  - id: pickle
    resource: https://huggingface.co/docs/hub/security-pickle
    title: "Hugging Face Hub: Pickle Scanning"
  - id: tei
    resource: https://huggingface.co/docs/text-embeddings-inference/index
    title: "Text Embeddings Inference"
  - id: teiquick
    resource: https://huggingface.co/docs/text-embeddings-inference/quick_tour
    title: "Text Embeddings Inference: Quick Tour"
  - id: teicli
    resource: https://huggingface.co/docs/text-embeddings-inference/cli_arguments
    title: "Text Embeddings Inference: CLI arguments"
  - id: teirel
    resource: https://github.com/huggingface/text-embeddings-inference/releases
    title: "Text Embeddings Inference: Releases"
  - id: hfjoin
    resource: https://huggingface.co/blog/sentence-transformers-joins-hf
    title: "Hugging Face: Sentence Transformers is joining Hugging Face"
---

# 한 줄 정의

임베딩 모델은 글을 고정된 길이의 벡터로 바꿔 뜻이 비슷한 글끼리 가깝게 놓는 모델이고, 질문과 문서를 같은 모델·같은 Prompt로 바꿔야 검색이 된다.

# 핵심 용어

- **임베딩(Embedding)**: 글을 나타내는 실수 배열. 뜻이 비슷하면 방향이 비슷하다.
- **차원(Dimension)**: 벡터 하나에 든 숫자의 개수. 384, 1024처럼 모델마다 정해져 있다.
- **Cosine Similarity**: 두 벡터의 방향이 비슷한 정도. 절댓값보다 순서를 본다.
- **Prompt(접두어)**: `query: `처럼 질문과 문서를 구분해 앞에 붙이는 글.
- **max_seq_length**: 모델이 읽는 최대 토큰 수. 넘으면 조용히 잘린다.
- **Bi-Encoder**: 질문과 문서를 따로 벡터로 만드는 모델. 빠르다.
- **Cross-Encoder(Reranker)**: 질문과 문서를 함께 읽고 점수를 내는 모델. 정확하지만 느리다.
- **Matryoshka(MRL)**: 벡터의 앞부분만 잘라 써도 쓸 만하게 학습하는 방식.
- **Quantization**: 숫자 하나를 int8이나 1비트로 줄이는 것.
- **Sparse Embedding**: 어휘 사전 크기의 벡터에서 대부분이 0인 임베딩. SPLADE가 대표다.
- **MTEB**: 임베딩 모델을 여러 과제로 견주는 공개 benchmark.

# 외워둘 숫자

2026-12-24에 공식 문서, model card, PyPI에서 확인했다. "직접 측정"은 이 레슨에서 돌린 값이다.

- multilingual-e5-small: 384차원, 최대 512 토큰, MIT[^e5]
- BGE-M3: 1,024차원, 최대 8,192 토큰, MIT[^bgem]
- Qwen3-Embedding-0.6B: 1,024차원, 최대 32K 토큰, Apache 2.0[^qwen]
- KURE-v3: 2,048차원, 최대 8,192 토큰, Apache 2.0[^kurev]
- float32 벡터 하나: 차원 × 4바이트. 1,024차원 5,000만 개면 약 200GB[^quant]
- 줄어드는 비율: int8 4분의 1, binary 32분의 1[^quant]
- Reranker에 넘기는 후보: 보통 100개 안팎[^rerank]
- TEI의 기본값: 요청 하나에 최대 32개, `--auto-truncate`는 `true`[^teicli]
- 확인한 버전: sentence-transformers 6.3.0(Python 3.10 이상, transformers 5 이상),[^install] TEI 1.10.1[^teirel]

# 전체 정리

## 설치와 모델의 구조

```bash
uv add sentence-transformers        # PyTorch까지 함께 깔린다
```

모델은 처음 부를 때 Hugging Face Hub에서 내려받아 캐시에 둔다. `device`를 안 적으면 `cuda`, `mps`, `cpu` 순으로 쓸 수 있는 것을 고른다.[^eff] `print(model)`을 하면 안이 보인다. multilingual-e5-small은 세 층이다.

| 층 | 하는 일 |
|---|---|
| **Transformer** | 글을 토큰으로 나누고, 토큰마다 벡터를 만든다 |
| **Pooling** | 토큰 벡터 여러 개를 글 하나의 벡터로 합친다. 이 모델은 `mean`(평균) |
| **Normalize** | 벡터의 길이를 1로 맞춘다 |

- **Pooling은 모델마다 다르다**: 평균(mean), 첫 토큰(CLS), 마지막 토큰(last token)이 있다. Sentence Transformers는 저장소의 설정을 읽어 맞춘다. `transformers`의 `AutoModel`로 직접 만들면 Pooling도 직접 맞춰야 한다. 틀려도 오류는 없고 정확도만 떨어진다.
- **네 가지 class**: `SentenceTransformer`(dense), `CrossEncoder`(reranker), `SparseEncoder`(SPLADE류), `MultiVectorEncoder`(ColBERT류, 6.0부터)다.[^mig]
- **LLM과의 차이**: 글을 이어 쓰지 않는다. 글을 받아 벡터 하나를 낸다. 그래서 같은 크기의 LLM보다 훨씬 빠르고 싸다.
- **메모리**: 0.6B 모델은 float16으로 약 1.2GB다. "파라미터 수 × 숫자 하나의 바이트"로 어림한다.

`SentenceTransformer()`는 비싼 생성자다. 요청마다 만들지 말고 서버가 뜰 때 한 번만 만든다. [FastAPI](fastapi.md)라면 lifespan에 둔다.

## 모델 고르기: MTEB, 한국어, 라이선스

**MTEB**는 검색, 분류, 군집 같은 과제로 모델을 견주는 benchmark다.[^mteb] 전체 평균이 아니라 **내 언어의 내 과제**를 본다. 아래는 고려대 KURE 저장소가 공개한 한국어 Retrieval 9개 과제의 평균 nDCG@10이다.[^kure] 만든 쪽이 올린 표이니 후보를 추리는 데만 쓴다.

| 모델 | 크기 | 차원 | nDCG@10 | 라이선스 |
|---|---|---|---|---|
| KURE-v3 | 1.1B | 2,048 | 0.803 | Apache 2.0 |
| KURE-v1 | 0.57B | 1,024 | 0.762 | MIT |
| BGE-M3 | 0.57B | 1,024 | 0.751 | MIT |
| Qwen3-Embedding-8B | 7.6B | 4,096 | 0.783 | Apache 2.0 |
| Qwen3-Embedding-0.6B | 0.6B | 1,024 | 0.714 | Apache 2.0 |

고르는 순서는 이렇다.

1. **쓸 수 있는 것만 남긴다**: 라이선스를 먼저 본다. `jina-embeddings-v3`는 CC-BY-NC 4.0이라 상업적으로 쓰려면 따로 계약해야 한다.[^jina]
2. **돌릴 수 있는 것만 남긴다**: 1B 이하면 CPU로 테스트할 수 있다. 8B는 GPU가 있어야 한다.
3. **길이와 차원을 맞춘다**: chunk 크기와 vector DB가 받는 최대 차원을 본다.
4. **내 질문으로 잰다**: 남은 두세 개를 직접 견준다.

큰 모델이 늘 이기지 않는다. 표에서 1.1B인 KURE-v3가 7.6B인 Qwen3-Embedding-8B보다 높다. 한국어로 더 학습한 쪽이 이긴 것이다.

## Prompt: 질문과 문서를 다르게 표시하기

모델마다 약속이 다르다. model card에서 확인한다.

| 모델 | 질문 | 문서 | 저장소에 설정이 있나 |
|---|---|---|---|
| multilingual-e5 | `query: ` | `passage: ` | 없다. 직접 붙인다 |
| Qwen3-Embedding | `Instruct: …\nQuery:` | 없음 | 있다 |
| KURE-v3 | `query: ` | `passage: ` | 있다 |
| BGE-M3 | 없음 | 없음 | 필요 없다 |

```python
model = SentenceTransformer(
    "intfloat/multilingual-e5-small",
    prompts={"query": "query: ", "document": "passage: "},
)
q = model.encode_query("며칠까지 반품돼요?")      # 이제 "query: "가 붙는다
d = model.encode_document(["환불은 7일 안에 신청한다."])
```

- **질문끼리 견줄 때**: 중복 질문 찾기처럼 양쪽의 성격이 같으면 e5는 둘 다 `query: `를 쓴다.[^e5]
- **Instruction**: Qwen3는 "어떤 검색인지"를 한 문장으로 적는다. 만든 쪽은 대부분의 과제에서 1~5% 좋아지고, 지시문은 영어로 쓰는 편이 낫다고 적었다.[^qwen]
- **서빙할 때**: TEI는 `--default-prompt`를 주지 않으면 아무것도 붙이지 않는다.[^teicli] 질문과 문서가 같은 서버를 쓰면 부르는 쪽에서 붙이는 것이 안전하다.
- **측정의 교훈**: 같은 데이터에서 Qwen3-Embedding-0.6B는 질문의 Prompt를 빼자 nDCG@10이 0.766에서 0.717로 떨어졌다. e5-small은 둘 다 빼도 거의 그대로였고, 뒤바꾸면 크게 떨어졌다. "빼면 큰일 난다"도 "안 붙여도 된다"도 재 보기 전에는 모른다.

## 길이: max_seq_length와 chunk

사람이 보는 길이와 모델이 보는 길이는 다르다. 모델은 자기 tokenizer로 자른 토큰을 센다.

```python
def token_len(text: str) -> int:
    return len(model.tokenizer(text)["input_ids"])

too_long = [t for t in chunks if token_len(t) > model.max_seq_length]
assert not too_long, f"{len(too_long)}개 chunk가 잘린다"
```

- **`max_seq_length`를 늘려도 되나**: 모델이 지원하는 최대보다 크게는 안 된다. 짧은 글로 학습한 모델은 한도 안이라도 긴 글에 약하다.[^compute]
- **길이의 비용**: attention 계산은 토큰 수의 제곱으로 는다. 길이를 두 배로 늘리면 그 부분은 네 배가 된다.
- **잘림을 막는 설정**: TEI는 요청에 `"truncate": false`를 넣거나 서버를 `--auto-truncate false`로 띄운다. 서버에서 끄면, 모델의 최대 길이가 `--max-batch-tokens`보다 클 때 서버가 아예 뜨지 않는다.[^teicli] 요청에 넣는 쪽을 해 보니 422와 `` `inputs` must have less than 512 tokens. Given: 903 ``이 돌아왔다.
- **제목을 붙인다**: chunk만 떼어 놓으면 "이 경우 3일 안에"가 무엇의 3일인지 모른다. 문서 제목과 절 제목을 chunk 앞에 넣고 함께 임베딩한다.

나누는 방법과 부모 chunk를 함께 넘기는 방법은 [RAG](../concepts/rag-pipeline.md)에 있다.

## 거리 함수와 정규화

| 함수 | 재는 것 | 벡터 길이의 영향 |
|---|---|---|
| **Cosine** | 방향 | 없다 |
| **Dot Product** | 방향 × 길이 | 있다 |
| **L2(Euclidean)** | 떨어진 거리 | 있다 |

**정규화(Normalization)**는 벡터의 길이를 1로 맞추는 것이다. 정규화하면 셋의 **순서가 모두 같아진다**. 그때는 계산이 가장 싼 Dot Product를 쓴다.

정규화하지 않은 벡터에 다른 함수를 쓰면 순서가 바뀐다. 길이가 1.7~4.9로 제각각인 모델(paraphrase-multilingual-MiniLM-L12-v2)로 재 보니, 질문 34개 중 21개에서 Cosine과 Dot Product의 1위가 달랐다. 정규화한 뒤에는 하나도 다르지 않았다.

- **어디서 고르나**: 모델이 학습한 함수를 쓴다. `model.similarity_fn_name`으로 본다. 기본은 `cosine`이다.[^sts]
- **vector DB와 맞춘다**: index를 만들 때 고른 함수와 질의할 때의 연산자가 같아야 한다. pgvector라면 `vector_cosine_ops`와 `<=>`가 짝이다. [PostgreSQL](postgresql.md)과 [Vector DB](vector-db.md)에서 다룬다.
- **안전한 습관**: `encode(..., normalize_embeddings=True)`로 만들 때 정규화한다.
- **자른 뒤에도 다시**: Matryoshka로 앞부분만 쓰면 길이가 1이 아니다. 다시 정규화한다.

## Matryoshka와 Quantization

둘은 다른 것을 줄인다. **Matryoshka**는 숫자의 **개수**를, **Quantization**은 숫자 하나의 **크기**를 줄인다. 함께 쓸 수도 있다.

```python
small = SentenceTransformer("Qwen/Qwen3-Embedding-0.6B", truncate_dim=256)

from sentence_transformers.util.quantization import quantize_embeddings
binary = quantize_embeddings(vectors, precision="ubinary")   # 1024차원 → 128바이트
```

| 방법 | 1,024차원 벡터 하나 | 조심할 것 |
|---|---|---|
| float32 | 4,096바이트 | 기준 |
| int8 | 1,024바이트 | 값의 범위를 정할 calibration 데이터가 많아야 한다 |
| binary | 128바이트 | 후보를 넉넉히 뽑아 rescoring한다 |
| 256차원 + float32 | 1,024바이트 | Matryoshka로 학습한 모델만 |

같은 한국어 데이터(Ko-StrategyQA, 문서 9,251개, 질문 592개)로 직접 잰 nDCG@10이다.

| 모델 | 전체 | 256차원 | 128차원 | 64차원 | binary | binary + rescoring |
|---|---|---|---|---|---|---|
| Qwen3-Embedding-0.6B (Matryoshka로 학습) | 0.766 | 0.724 | 0.697 | 0.638 | 0.743 | 0.755 |
| multilingual-e5-small (학습하지 않음) | 0.752 | 0.731 | 0.660 | 0.455 | 재지 않음 | 재지 않음 |

이 데이터에서는 binary(128바이트)가 256차원 float32(1,024바이트)보다 작으면서 점수도 높았다.

- **rescoring**: binary로 후보를 뽑고 float32 질문 벡터로 다시 점수를 매긴다. 공식 문서는 이 방식이 검색 성능의 약 96%까지 지킨다고 적었다.[^quant]
- **모델이 빨라지지는 않는다**: Matryoshka로 잘라도 모델의 계산은 그대로다. 줄어드는 것은 저장과 검색이다.[^mrl]
- **언제 하나**: 벡터가 수백만 개를 넘어 메모리가 부담일 때다. 그 전에는 손대지 않는다.

## Batch·GPU·ONNX로 빠르게 만들기

임베딩에는 두 가지 일이 있다. 색인은 **양**(초당 몇 개)이 중요하고, 검색은 **지연**(하나에 몇 ms)이 중요하다. 설정도 다르게 한다.

길이가 섞인 글 300개를 multilingual-e5-small로 바꿔 본 속도다. Apple Silicon 노트북 한 대의 값이니 비율만 본다.

| `batch_size` | CPU | GPU(`mps`) |
|---|---|---|
| 1 | 초당 151개 | 초당 140개 |
| 8 | 초당 311개 | 초당 399개 |
| 32 | 초당 360개 | 초당 943개 |
| 128 | 초당 293개 | 초당 1,035개 |

하나씩 넣으면 GPU가 CPU보다 빠르지 않다. GPU는 batch로 묶어야 값을 한다. CPU는 32를 넘기자 오히려 느려졌다.

- **batch**: 여러 글을 한 번에 넣는다. `batch_size` 기본은 32다. Sentence Transformers는 긴 글부터 정렬해 비슷한 길이끼리 묶는다. padding의 낭비를 줄이려는 것이다.
- **GPU**: `model_kwargs={"dtype": "float16"}`으로 반 크기로 돌린다. 공식 문서는 정확도 손해가 아주 작다고 적었다.[^eff] 여러 장이면 `device=["cuda:0", "cuda:1"]`을 준다.[^compute]
- **CPU**: **ONNX**는 모델을 다른 실행기에서 돌리게 바꾼 형식이다. `backend="onnx"`로 켠다. int8로 양자화한 ONNX 파일까지 쓰면 더 빨라진다.[^eff] 이득은 CPU 종류마다 다르니 재 본다.
- **메모리가 터질 때**: `batch_size`를 줄이거나 긴 글을 먼저 자른다. 글 하나가 길면 batch 전체가 그 길이에 맞춰 늘어난다.
- **이미 만든 것은 다시 만들지 않는다**: 글과 모델 이름, Prompt의 hash를 key로 벡터를 저장해 둔다. 문서 갱신 때 바뀐 chunk만 새로 만든다. 큰 색인 작업을 나누는 방법은 [배치 처리](../concepts/batch-processing.md)에 있다.

## Reranker(Cross-Encoder) 붙이기

```python
from sentence_transformers import CrossEncoder

reranker = CrossEncoder("BAAI/bge-reranker-v2-m3")
for hit in reranker.rank("돈은 언제 돌려받나요?", candidates, top_k=3):
    print(hit["score"], candidates[hit["corpus_id"]])
```

쇼핑몰 안내문 40개와 말투가 다른 질문 34개로 잰 결과다. 후보 10개를 다시 매겼다.

| 첫 검색 | 1위가 정답 | Reranker 뒤 | 후보 10개 안에 정답 |
|---|---|---|---|
| multilingual-e5-small | 19개 | **28개** | 30개 |
| Qwen3-Embedding-0.6B | 24개 | **29개** | 32개 |

작은 모델 + Reranker가 큰 모델 하나보다 나았다. 다만 34개는 작은 표본이다. 내 데이터에서도 그런지 확인한다.

- **후보 수**: 늘리면 정답이 들어올 확률이 오르고 시간도 그만큼 는다. 10쌍에 CPU로 약 0.3초였다. 100쌍이면 GPU가 필요하다.
- **길이**: 질문과 문서를 합쳐 최대 길이를 센다. 긴 chunk는 여기서도 잘린다.
- **점수**: 어떤 모델은 0~1, 어떤 모델은 -10~10의 logit을 낸다.[^ce] 모델을 바꾸면 기준값도 다시 정한다.
- **언제 안 붙이나**: 1위가 이미 정답이거나, 정답이 후보에 아예 없을 때다. 후자라면 첫 검색을 고친다.

모델과 문서 말고 답변을 만드는 LLM에게 순서를 맡기는 방법도 있다. 더 느리고 비싸서 후보가 적을 때 쓴다.

## Sparse Embedding과 Multi-Vector

지금까지의 벡터는 **Dense**다. 다른 두 갈래가 있다.

| | Dense | Sparse(SPLADE류) | Multi-Vector(ColBERT류) |
|---|---|---|---|
| 모양 | 글 하나에 벡터 하나 | 어휘 크기, 대부분 0 | **토큰마다** 벡터 하나 |
| 잘하는 것 | 다른 말, 같은 뜻 | 상품명, 코드 같은 정확한 낱말 | 세밀한 일치 |
| 왜 맞았나 | 설명하기 어렵다 | 어떤 낱말 때문인지 보인다 | 토큰 쌍을 볼 수 있다 |
| 비용 | 작다 | 작다. inverted index를 쓴다 | 크다. 벡터가 토큰 수만큼 |

- **SPLADE**: 글에 없는 관련 낱말에도 무게를 준다. "환불"이라는 글에 "반품"의 무게가 생길 수 있다. 낱말만 세는 BM25와 다른 점이다. 같은 class로 쓴다: `SparseEncoder(...).encode_query(...)`.[^sparse]
- **한국어라면**: 영어로 학습한 SPLADE 모델은 한국어에 쓸모가 없다. 2026년 10월에 나온 KURE-Sparse 같은 한국어 모델이 있다.[^kure]
- **BGE-M3**: 모델 하나가 dense, sparse, multi-vector를 함께 낸다.[^bgem] Sentence Transformers의 `SentenceTransformer`로 부르면 dense만 나온다.
- **먼저 해 볼 것**: BM25 + dense 하이브리드다. 새 모델 없이 정확한 낱말을 잡는다. 합치는 방법은 [하이브리드 검색](../concepts/hybrid-search.md)에, 한국어 낱말 나누기는 [한국어 형태소 분석](korean-morphology.md)에 있다.

## Fine-tuning

내 분야의 말을 모델이 모를 때 쓴다. 사내 약어, 부품 번호, 업계 은어가 그렇다. chunk, 하이브리드 검색, Reranker를 다 해 보고 나서 한다.

필요한 것은 **(질문, 정답 문서) 쌍**이다. 가장 많이 쓰는 loss는 `MultipleNegativesRankingLoss`다. 같은 batch에 있는 다른 질문의 정답을 오답으로 삼아 배운다.[^loss] 그래서 오답을 따로 만들지 않아도 된다.

```python
from datasets import Dataset
from sentence_transformers import SentenceTransformer, SentenceTransformerTrainer
from sentence_transformers.sentence_transformer.losses import MultipleNegativesRankingLoss

model = SentenceTransformer("intfloat/multilingual-e5-small")
train = Dataset.from_dict({"anchor": questions, "positive": answers})
trainer = SentenceTransformerTrainer(
    model=model, train_dataset=train, loss=MultipleNegativesRankingLoss(model))
trainer.train()
```

- **Hard Negative**: 비슷하지만 정답이 아닌 문서를 섞으면 더 세밀해진다. 첫 검색에서 상위에 나온 오답을 쓴다. 사실은 정답인 것이 섞이지 않았는지 사람이 본다.
- **데이터 만들기**: 문서마다 LLM으로 질문을 지어내 쌍을 만들 수 있다. 평가에 쓸 질문은 **실제 사용자 질문**으로 따로 둔다. 같은 LLM이 만든 질문으로 재면 점수가 부풀려진다.
- **Prompt도 함께**: 쓸 때 붙일 Prompt를 학습할 때도 붙인다.
- **비용**: 학습보다 그 뒤가 크다. 모델이 바뀌었으니 전부 re-indexing하고, 이제 모델 파일을 직접 보관하고 서빙해야 한다.

작은 데이터라면 임베딩 모델 대신 Reranker만 fine-tuning하는 길도 있다. 벡터를 다시 만들지 않아도 된다.

## Hugging Face Hub: 캐시·오프라인·보안

모델은 `~/.cache/huggingface/hub`에 쌓인다.[^cache] 같은 파일은 다시 받지 않는다. 다만 부를 때마다 새 버전이 있는지 Hub에 묻는다.

| 환경 변수 | 하는 일 |
|---|---|
| `HF_HOME` | 캐시와 token을 두는 폴더 |
| `HF_HUB_OFFLINE=1` | Hub에 묻지 않고 캐시만 쓴다. 없으면 오류 |
| `HF_TOKEN` | 접근 허가가 필요한(gated) 모델을 받을 때 |

- **배포할 때**: 서버가 뜰 때 내려받게 두지 않는다. Hub가 느리거나 막히면 서버도 못 뜬다. Docker image를 만들 때 받아 두거나 volume에 두고 `HF_HUB_OFFLINE=1`로 돌린다.
- **revision을 고정한다**: `main`은 언제든 바뀐다. `SentenceTransformer(name, revision="<commit hash>")`로 고정한다. 모델이 조용히 바뀌면 index와 어긋난다.
- **`trust_remote_code=True`**: 저장소에 든 **남의 Python 코드를 내 서버에서 실행**하겠다는 뜻이다. 없이 부르면 `Importing it executes third-party code`라는 오류로 막아 준다. 꼭 필요하면 코드를 읽고 revision을 고정한다.[^tf]
- **파일 형식**: 옛 `.bin` 파일은 pickle이라 여는 것만으로 코드가 돌 수 있다.[^pickle] `.safetensors`는 숫자만 담는다. 가능하면 이쪽을 쓴다.

남의 코드를 들여오는 문제이므로 [의존성 보안](../concepts/dependency-security.md)의 원칙이 그대로 통한다.

## Serving: TEI와 API형 임베딩

여러 서비스가 모델을 함께 쓰면 따로 떼어 서버로 띄운다. **TEI(Text Embeddings Inference)**는 Hugging Face가 만든 임베딩 전용 서버다. 들어온 요청을 토큰 수에 맞춰 자동으로 묶는다(dynamic batching).[^tei]

```bash
docker run -p 8080:80 -v $PWD/data:/data \
  ghcr.io/huggingface/text-embeddings-inference:cpu-1.10 \
  --model-id intfloat/multilingual-e5-small --auto-truncate false
curl localhost:8080/embed -H 'Content-Type: application/json' \
  -d '{"inputs": ["query: 며칠까지 반품돼요?"]}'
```

`/embed` 말고도 `/rerank`와 OpenAI 모양의 `/v1/embeddings`가 있다. OpenAI SDK의 `base_url`만 바꿔 쓸 수 있다.[^teiquick] 1.10.1을 메모리 2GB로 띄워 보니 기본 설정에서는 준비가 끝난 직후 메모리 부족으로 죽었고, `--max-batch-tokens 1024 --tokenization-workers 1`로 줄이니 돌았다.

| | 자체 운영 | API형 |
|---|---|---|
| 데이터 | 밖으로 나가지 않는다 | 제공자에게 간다 |
| 비용 | 안 써도 서버 값이 든다 | 쓴 토큰만큼 |
| 모델 교체 | 내가 정한다 | 제공자의 종료 일정을 따른다 |
| 할 일 | GPU, 갱신, 장애 대응 | key, 429, 요금 한도 |

**작게 시작하면 API형, 데이터를 못 내보내거나 양이 많으면 자체 운영**이다. 검색이 LLM 답변보다 먼저 멈추지 않도록, 임베딩 서버의 timeout과 여분을 따로 챙긴다. API형의 모델과 가격은 [OpenAI API](openai-api.md)에 있다.

## 평가와 Re-indexing

모든 선택의 답은 여기서 나온다. **실제 질문 30~50개와 정답 문서**를 표로 만든다. Recall@k와 nDCG의 뜻은 [하이브리드 검색](../concepts/hybrid-search.md)에 있다.

```python
import numpy as np

scores = q_vecs @ doc_vecs.T                       # 정규화한 벡터
rank = (scores > scores[range(len(gold)), gold][:, None]).sum(1) + 1
print("P@1", (rank == 1).mean(), "R@10", (rank <= 10).mean(), "MRR", (1 / rank).mean())
```

- **한 번에 하나만 바꾼다**: 모델과 chunk를 같이 바꾸면 무엇이 좋아졌는지 모른다.
- **틀린 질문을 읽는다**: 평균보다 많이 알려 준다. "포인트"와 "적립금"처럼 말이 다른 것인지, 문서에 답이 없는 것인지가 보인다.
- **작은 차이는 믿지 않는다**: 질문 34개에서 한 개는 3%다. 하나둘의 차이로 모델을 정하지 않는다.

**Re-indexing 순서**

1. 새 index를 만들고 모델, revision, Prompt, 차원을 이름이나 metadata에 적는다.
2. 문서 전체를 새 모델로 채운다. 그동안 바뀐 문서는 양쪽에 쓴다.
3. 같은 질문 세트로 옛 index와 견준다.
4. 질문을 바꾸는 모델과 alias를 **함께** 옮긴다. 하나만 옮기면 결과가 엉망이 되는데 오류는 안 난다.
5. 옛 index는 며칠 두었다가 지운다.

## 더 깊이

- **Late Chunking**: 긴 글을 먼저 통째로 읽고 나중에 chunk별로 Pooling한다. chunk가 앞뒤 문맥을 품는다. 최대 길이가 긴 모델에서만 된다.
- **Multimodal Embedding**: 글, 이미지, 음성을 한 공간에 둔다. Google의 EmbeddingGemma 2가 그 예다.[^gemma] 문서 화면을 이미지째 찾을 때 쓴다.
- **Static Embedding**: Transformer 없이 토큰 벡터를 더하기만 한다. 아주 빠르지만 문맥을 모른다.[^train]
- **Anisotropy**: 관계없는 글도 점수가 0.7을 넘는 까닭이다. 벡터들이 좁은 방향에 몰려 있다. 순서에는 문제가 없다.
- **검색 말고 쓰는 곳**: 비슷한 문의 묶기(clustering), 중복 글 찾기, 적은 예시로 분류하기에도 쓴다. 분류는 벡터를 특징으로 넣은 logistic regression이면 충분할 때가 많다. [scikit-learn](scikit-learn.md)에 있다.

# 면접 질문

## 임베딩 검색이 키워드 검색과 다른 점은?

키워드 검색은 같은 낱말이 있어야 찾는다. 임베딩 검색은 글을 벡터로 바꿔 방향이 가까운 것을 찾으니 "반품"으로 물어도 "환불" 문서가 나온다. 대신 상품 코드나 고유명사처럼 글자가 정확히 맞아야 하는 것에는 약하고, 왜 나왔는지 설명하기 어렵다. 그래서 실무에서는 둘을 합친 하이브리드 검색을 쓴다.

## 임베딩 모델을 바꾸면 왜 전부 re-indexing해야 하나?

모델마다 벡터 공간이 다르기 때문이다. 같은 384차원이라도 숫자의 뜻이 달라 서로 견줄 수 없다. 차원이 같으면 오류도 나지 않아서 더 위험하다. 새 index를 따로 채우고, 같은 질문 세트로 평가한 뒤, 질문 쪽 모델과 alias를 함께 옮긴다. Prompt나 차원을 바꿀 때도 같다.

## Bi-Encoder와 Cross-Encoder는 무엇이 다르고, 왜 함께 쓰나?

Bi-Encoder는 질문과 문서를 따로 벡터로 만든다. 문서 벡터를 미리 만들어 둘 수 있어 수백만 건에서도 빠르다. Cross-Encoder는 둘을 함께 읽어 더 정확하지만 쌍마다 모델을 돌려야 한다. 그래서 Bi-Encoder로 수십 개를 추리고 Cross-Encoder로 순서를 다시 매긴다. 후보에 정답이 없으면 Reranker도 소용이 없으니 Recall@k를 먼저 본다.

## 검색 결과가 갑자기 나빠졌는데 오류 log가 없다. 무엇을 의심하나?

임베딩의 사고는 조용히 난다. 네 가지를 본다. 질문과 문서의 모델이나 revision이 다른가. Prompt가 한쪽에서 빠지거나 바뀌었나. 글이 `max_seq_length`를 넘어 잘렸나. 거리 함수나 정규화가 index와 다른가. 문서 하나를 골라 그 문서의 문장을 그대로 질문해 본다. 1위가 안 나오면 이 넷 중 하나일 가능성이 크다.

## 벡터가 너무 많아 메모리가 모자란다. 어떻게 줄이나?

먼저 필요 없는 chunk와 중복을 지운다. 그다음 숫자의 크기를 줄이는 Quantization을 본다. int8이면 4분의 1, binary면 32분의 1이다. binary는 후보를 넉넉히 뽑고 rescoring을 함께 쓴다. 모델이 Matryoshka로 학습됐다면 차원도 줄인다. 아니라면 자르면 안 된다. 줄일 때마다 질문 세트로 정확도를 확인한다.

## 유사도가 0.8이면 관련 있는 문서라고 봐도 되나?

안 된다. 점수의 분포는 모델마다 다르다. multilingual-e5는 관계없는 글도 0.7을 넘는다. 의미 있는 것은 순서다. "관련 문서 없음"을 판단할 기준이 필요하면, 내 데이터에서 정답과 오답의 점수를 모아 정한다. 모델을 바꾸면 다시 정한다. Reranker 점수를 기준으로 쓰는 방법도 있다.

# 최신 동향

- **2025-10-22**: Sentence Transformers가 독일 다름슈타트 공대 연구실에서 Hugging Face로 옮겨 갔다.[^hfjoin]
- **2026-08-18**: Sentence Transformers 6.0이 나왔다. ColBERT류를 다루는 `MultiVectorEncoder`가 네 번째 class로 들어왔고 `transformers` 5가 필수가 됐다. 직접 만든 module class를 쓰는 모델은 로컬 폴더에 있어도 `trust_remote_code=True`가 필요하다.[^mig][^strel]
- **2026년 9월**: Google이 EmbeddingGemma 2를 냈다. 글, 이미지, 영상, 음성을 768차원 한 공간에 넣는다. 라이선스는 Apache 2.0이다.[^gemma]
- **2026년 하반기**: 한국어 전용 모델이 늘었다. KURE가 8월 multi-vector(v2), 10월 reranker, sparse, dense(v3)를 차례로 공개했다.[^kure]

# 이어지는 레슨

## 먼저

- [하이브리드 검색](../concepts/hybrid-search.md): 벡터 검색과 BM25, 평가 지표의 기본.

## 다음

- [RAG](../concepts/rag-pipeline.md): chunk를 나누고 찾은 문서로 답을 만드는 전체 흐름.
- [Vector DB](vector-db.md): 만든 벡터를 저장하고 빨리 찾는 법.
- [한국어 형태소 분석](korean-morphology.md): 임베딩이 놓치는 정확한 낱말을 잡는 법.
- [OpenAI API](openai-api.md): 모델을 돌리지 않고 API로 임베딩을 받는 법.
- [scikit-learn과 XGBoost](scikit-learn.md): 임베딩을 feature로 써서 분류하는 방법

[^install]: Sentence Transformers: Installation
[^mig]: Sentence Transformers: Migration Guide
[^strel]: Sentence Transformers: Releases
[^sts]: Sentence Transformers: Semantic Textual Similarity
[^compute]: Sentence Transformers: Computing Embeddings
[^eff]: Sentence Transformers: Speeding up Inference
[^quant]: Sentence Transformers: Embedding Quantization
[^mrl]: Sentence Transformers: Matryoshka Embeddings
[^rerank]: Sentence Transformers: Retrieve & Re-Rank
[^ce]: Sentence Transformers: Cross Encoder Usage
[^sparse]: Sentence Transformers: Sparse Encoder Usage
[^loss]: Sentence Transformers: Loss Overview
[^train]: Sentence Transformers: Training Overview
[^mteb]: MTEB: Massive Text Embedding Benchmark
[^kure]: KURE: Korea University Retrieval Embedding
[^kurev]: KURE-v3 model card
[^e5]: multilingual-e5-small model card
[^bgem]: BGE-M3 model card
[^qwen]: Qwen3-Embedding-0.6B model card
[^jina]: jina-embeddings-v3 model card
[^gemma]: EmbeddingGemma 2 model card
[^cache]: Hugging Face Hub: Manage the cache
[^tf]: Transformers: Customizing models
[^pickle]: Hugging Face Hub: Pickle Scanning
[^tei]: Text Embeddings Inference
[^teiquick]: Text Embeddings Inference: Quick Tour
[^teicli]: Text Embeddings Inference: CLI arguments
[^teirel]: Text Embeddings Inference: Releases
[^hfjoin]: Hugging Face: Sentence Transformers is joining Hugging Face
