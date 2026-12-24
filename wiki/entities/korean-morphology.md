---
type: Entity
title: 한국어 형태소 분석과 BM25
description: 한국어 키워드 검색이 0건이 되는 이유와 고치는 방법. 형태소 분석과 Viterbi, 사용자 사전과 decompound, BM25의 TF·IDF·문서 길이, KoNLPy·Kiwi·nori 비교, 평가까지.
tags: [korean, nlp, search, bm25, python]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: korean-morphology.lesson.json
sources:
  - id: kiwi
    resource: https://github.com/bab2min/kiwipiepy
    title: "kiwipiepy README"
  - id: kiwicore
    resource: https://github.com/bab2min/Kiwi
    title: "Kiwi README"
  - id: kiwirel
    resource: https://github.com/bab2min/kiwipiepy/releases
    title: "kiwipiepy 릴리스"
  - id: konlpy
    resource: https://github.com/konlpy/konlpy
    title: "KoNLPy 저장소"
  - id: konlpybench
    resource: https://github.com/konlpy/konlpy/blob/master/docs/morph.rst
    title: "KoNLPy 문서: 형태소 분석과 품사 tagging"
  - id: konlpyinst
    resource: https://github.com/konlpy/konlpy/blob/master/docs/install.rst
    title: "KoNLPy 문서: 설치"
  - id: konlpythread
    resource: https://github.com/konlpy/konlpy/blob/master/docs/examples/multithreading.rst
    title: "KoNLPy 문서: Multithreading"
  - id: nori
    resource: https://www.elastic.co/docs/reference/elasticsearch/plugins/analysis-nori-tokenizer
    title: "Elasticsearch: nori_tokenizer"
  - id: noripos
    resource: https://www.elastic.co/docs/reference/elasticsearch/plugins/analysis-nori-speech
    title: "Elasticsearch: nori_part_of_speech"
  - id: sim
    resource: https://www.elastic.co/docs/reference/elasticsearch/index-settings/similarity
    title: "Elasticsearch: Similarity"
  - id: ngram
    resource: https://www.elastic.co/docs/reference/text-analysis/analysis-ngram-tokenizer
    title: "Elasticsearch: N-gram tokenizer"
  - id: lucene
    resource: https://github.com/apache/lucene/blob/main/lucene/core/src/java/org/apache/lucene/search/similarities/BM25Similarity.java
    title: "Lucene BM25Similarity 소스"
  - id: crf
    resource: https://aclanthology.org/W04-3230/
    title: "CRF를 형태소 분석에 적용한 논문 (EMNLP 2004)"
  - id: mecab
    resource: https://taku910.github.io/mecab/
    title: "MeCab 문서"
  - id: bpe
    resource: https://arxiv.org/abs/1508.07909
    title: "BPE subword 논문"
  - id: bm25s
    resource: https://github.com/xhluca/bm25s
    title: "bm25s README"
  - id: rank
    resource: https://github.com/dorianbrown/rank_bm25
    title: "rank_bm25 README"
  - id: variants
    resource: https://cs.uwaterloo.ca/~jimmylin/publications/Kamphuis_etal_ECIR2020_preprint.pdf
    title: "BM25 변형 8가지 재현 연구 (ECIR 2020)"
  - id: trgm
    resource: https://www.postgresql.org/docs/current/pgtrgm.html
    title: "PostgreSQL: pg_trgm"
  - id: miracl
    resource: https://arxiv.org/abs/2210.09984
    title: "MIRACL 논문"
---

# 한 줄 정의

형태소 분석은 한국어 문장에서 조사와 어미를 떼어 내 "운동화를"과 "운동화"를 같은 token으로 만드는 일이고, BM25는 그 token이 얼마나 드물고 자주 나오는지로 문서의 순서를 정하는 계산식이다.

# 핵심 용어

- **Token**: 검색에서 비교하는 가장 작은 단위. 글자까지 같아야 일치한다.
- **형태소(Morpheme)**: 뜻을 가진 가장 작은 말의 단위.
- **품사 tag(POS tag)**: 형태소의 종류. `NNG` 일반 명사, `JKO` 목적격 조사, `VV` 동사.
- **Lattice**: 사전에서 찾은 단어 후보를 이은 그래프.
- **Viterbi**: lattice에서 비용이 가장 낮은 경로를 찾는 dynamic programming 알고리즘.
- **Decompound**: 복합명사를 부분 명사로 나누는 것.
- **IDF(Inverse Document Frequency)**: 드문 term일수록 큰 값.
- **TF Saturation**: term이 많이 나올수록 점수가 덜 오르는 성질. `k1`이 정한다.
- **Analyzer**: 글을 token으로 바꾸는 과정 전체. 색인과 검색에 같은 것을 쓴다.
- **OOV(Out Of Vocabulary)**: 사전에 없는 말.

# 외워둘 숫자

- Lucene과 Elasticsearch의 BM25 기본값: `k1=1.2`, `b=0.75`[^sim]
- `rank_bm25`와 `bm25s`의 기본값: `k1=1.5`, `b=0.75`[^rank][^bm25s]
- Kiwi의 정확도(자체 측정): 웹 글 약 87%, 문어 약 94%[^kiwicore]
- KoNLPy 문서의 100,000자 분석 시간: Mecab 0.28초, Okt 2.47초, Kkma 35.7초[^konlpybench]
- 확인한 버전: kiwipiepy 0.26.0(2026-12-14), KoNLPy 0.6.0(2022-01-02), bm25s 0.3.17[^kiwirel][^konlpy][^bm25s]

# 전체 정리

## 시작하기: Kiwi와 BM25

Python에서는 `kiwipiepy`와 `rank_bm25`만으로 한국어 키워드 검색을 만들 수 있다. 설치는 `pip install kiwipiepy rank-bm25`다.

```python
from kiwipiepy import Kiwi
from rank_bm25 import BM25Okapi

kiwi = Kiwi()
KEEP = ("N", "V", "SL", "SN", "XR", "MA")

def tok(s):
    return [t.form for t in kiwi.tokenize(s) if t.tag.startswith(KEEP)]

docs = ["가벼운 운동화를 새로 샀다", "운동화가 물에 젖었을 때 말리는 법", "가죽 구두 닦는 법"]
bm25 = BM25Okapi([tok(d) for d in docs])
print(tok(docs[0]))   # ['가볍', '운동화', '새로', '사']
print(bm25.get_top_n(tok("운동화를"), docs, n=2))
```

`tok()` 하나를 색인과 검색에 함께 쓰는 것이 핵심이다. `Kiwi()`는 모델을 읽느라 시간이 걸리므로 **프로세스마다 한 번만** 만든다. 요청마다 만들면 그 시간이 응답에 더해진다.

문서가 수만 건 이하이고 자주 바뀌지 않으면 이 구성으로 충분하다. 문서가 계속 늘거나 필터, 권한, 정렬이 필요하면 [Elasticsearch](elasticsearch.md) 같은 검색 엔진으로 옮긴다.

## 형태소와 품사 tag

한국어 분석기는 대부분 **세종 품사 태그**를 바탕으로 한 tag를 쓴다. 이름이 조금씩 다르므로 분석기를 바꾸면 필터도 고쳐야 한다.[^kiwi]

| tag | 뜻 | 예 | 검색에 쓰나 |
|---|---|---|---|
| `NNG` `NNP` | 일반 명사, 고유 명사 | 운동화, 제주 | 쓴다 |
| `NNB` `NR` | 의존 명사, 수사 | 원, 만 | 숫자와 함께면 쓴다 |
| `VV` `VA` | 동사, 형용사 | 사(다), 가볍(다) | 쓴다 |
| `XR` | 어근 | 깨끗(하다) | 쓴다 |
| `MAG` | 일반 부사 | 안, 새로 | 부정 표현은 남긴다 |
| `J*` | 조사 | 를, 가, 에서 | 버린다 |
| `E*` | 어미 | 었, 다, 는 | 버린다 |
| `SL` `SN` | 영문, 숫자 | iPhone, 15 | 쓴다 |

동사는 어간만 남는다. "샀다"는 `사/VV 었/EP 다/EF`가 되므로 "사는 법"과도 이어진다. 한 글자 어간은 다른 뜻과 겹치기 쉬워서, Kiwi는 `lemma`로 `사다` 같은 기본형을 따로 준다.

같은 글자라도 문장에 따라 tag가 다르다. "환불되나요"의 `되`는 접미사(`XSV`)이고 "환불 안 되나요"의 `되`는 동사(`VV`)다. 그래서 필터를 만들면 실제 검색어 여러 개를 넣어 남은 token을 눈으로 확인한다.

## 분석기의 원리: Lattice와 Viterbi

형태소 분석은 세 단계다.

1. **사전 검색**: 문장의 각 위치에서 시작하는 단어를 모두 찾아 lattice를 만든다.
2. **비용**: 단어 비용과 연결 비용을 더한다. 비용은 말뭉치에서 학습한다. MeCab은 CRF(Conditional Random Field)를 쓴다.[^mecab][^crf]
3. **Viterbi**: 위치마다 가장 싼 경로만 남긴다.

원리만 보여 주는 작은 코드다. 비용은 예시다.

```python
WORD = {("아버지", "N"): 3, ("가", "J"): 1, ("가방", "N"): 4, ("방", "N"): 4, ("에", "J"): 1}
LINK = {("BOS", "N"): 0, ("N", "J"): 0, ("J", "N"): 1, ("N", "N"): 6}

def viterbi(text):
    best = {0: {"BOS": (0, [])}}              # 위치 -> 품사 -> (누적 비용, 경로)
    for i in range(len(text)):
        for prev, (cost, path) in best.get(i, {}).items():
            for (w, tag), wc in WORD.items():
                if text.startswith(w, i) and (prev, tag) in LINK:
                    total = cost + wc + LINK[prev, tag]
                    cell = best.setdefault(i + len(w), {})
                    if tag not in cell or total < cell[tag][0]:
                        cell[tag] = (total, path + [w])
    return min(best[len(text)].values())

print(viterbi("아버지가방에"))   # (10, ['아버지', '가', '방', '에'])
```

명사와 명사의 연결 비용을 6에서 0으로 바꾸면 결과가 `(8, ['아버지', '가방', '에'])`로 바뀐다. 분석기마다 답이 다른 이유가 이것이다. 규칙이 아니라 **학습한 비용**이 답을 정한다.

사전에 없는 말(OOV)은 글자 종류와 주변을 보고 추측한다. 새 상품명과 신조어에서 자주 틀린다.

## 분석기 비교: KoNLPy, Kiwi, nori

**KoNLPy**는 여러 분석기를 같은 API로 부르는 Python wrapper다. 같은 문장을 직접 넣어 봤다.

| 분석기 | "아버지가방에들어가신다" | "무선청소기" | 실행 환경 |
|---|---|---|---|
| Okt | 아버지 / 가방 / 에 / 들어가신다 | 무선 / 청소기 | JVM |
| Komoran | 아버지 / 가방 / 에 / 들어가 / 시 / ㄴ다 | 무선 / 청소 / 이 / 기 | JVM |
| Hannanum | 아버지가방에들어가 / 이 / 시ㄴ다 | 무선청소기 | JVM |
| Kkma | 아버지 / 가방 / 에 / 들어가 / 시 / ㄴ다 | 무선 / 청소기 | JVM |
| Mecab-ko | 아버지 / 가 / 방 / 에 / 들어가 / 신다 | 무선 / 청소기 | C++ |
| Kiwi | 아버지 / 가 / 방 / 에 / 들어가 / 시 / ᆫ다 | 무선 / 청소기 | C++ |

- **Okt**(Open Korean Text): 옛 이름이 twitter-korean-text다. 어미를 떼지 않고 동사를 한 덩어리로 둔다.
- **Kkma**: 자세하게 나누지만 가장 느리다.
- **Mecab-ko**: 빠르다. KoNLPy 문서는 Windows를 지원하지 않는다고 적는다.[^konlpyinst]
- **Kiwi**: JVM이 필요 없고 띄어쓰기와 오타 교정이 있다. KoNLPy에 들어 있지 않고 따로 설치한다.
- **nori**: Lucene에 들어 있는 분석기다. Elasticsearch와 OpenSearch에서 plugin으로 쓴다.

띄어쓰기를 하지 않은 한 문장으로 우열을 정할 수는 없다. 자기 데이터로 만든 정답 세트로 비교한다.

## 사용자 사전과 복합명사

기본 사전은 새 상품명, 회사 용어, 줄임말을 모른다. 분석기마다 넣는 방법이 다르다.

| 분석기 | 방법 |
|---|---|
| Kiwi | `kiwi.add_user_word("무선청소기", "NNG")`, `load_user_dictionary(파일)` |
| nori | `user_dictionary_rules`에 `무선청소기 무선 청소기` |
| Komoran, Okt | KoNLPy의 `userdic` 인자(Komoran) 등 분석기마다 다르다 |

앞에서 본 것처럼 한 덩어리로 넣으면 "청소기"로는 못 찾는다. nori는 `무선청소기 무선 청소기`처럼 나누는 방법까지 적을 수 있고, `mixed`와 함께 쓰면 `무선청소기`, `무선`, `청소기`가 모두 색인된다.[^nori]

운영에서는 네 가지를 지킨다.

1. 검색 log에서 **0건 검색어**를 모아 후보를 만든다. 생각나는 대로 넣지 않는다.
2. 사전을 git에 두고 버전을 붙인다.
3. 짧은 단어는 조심한다. 한두 글자 단어를 넣으면 다른 말의 일부까지 잘라 낸다.
4. 사전을 바꾸면 **재색인**한다. 새 인덱스를 만들고 alias를 바꾸면 검색을 멈추지 않는다.

## 정규화, 불용어, 동의어

token으로 나누기 전후에 다듬는 과정이다. 순서가 중요하다.

| 순서 | 하는 일 | 예 |
|---|---|---|
| 1. Unicode 정규화 | NFC로 맞춘다 | macOS 파일 이름의 자모 분리 |
| 2. 문자 정규화 | 전각을 반각으로, 영문은 소문자로 | `ＡＢＣ` → `abc` |
| 3. 형태소 분석 | token과 tag | 운동화 / 를 |
| 4. 품사 필터 | 조사와 어미 제거 | 운동화 |
| 5. 불용어(Stopwords) | 의미가 약한 말 제거 | 것, 수, 등 |
| 6. 동의어(Synonym) | 같은 뜻 추가 | 신발 → 신발, 운동화 |

NFD로 저장된 한글은 화면에서 같아 보여도 다른 문자열이다. `unicodedata.normalize("NFC", s)`를 가장 먼저 한다.

**불용어**는 적게 쓴다. BM25의 IDF가 흔한 말의 영향을 이미 줄인다. Kiwi에는 100개짜리 기본 목록이 있고 `kiwi.tokenize(s, stopwords=Stopwords())`로 쓴다. nori는 `nori_part_of_speech` filter로 품사째 뺀다.[^noripos]

**동의어**는 검색어에만 적용하는 편이 다루기 쉽다. 목록을 고쳐도 재색인이 필요 없다. 대신 넓은 말을 넣으면 정확도가 떨어진다. "신발 → 운동화"는 되지만 "운동화 → 신발"은 구두까지 끌고 온다. 방향을 정해서 넣는다.

## 오타와 띄어쓰기

```python
kiwi.space("운동화를샀는데사이즈가작아요")
# '운동화를 샀는데 사이즈가 작아요'
kiwi.tokenize("운동화가 외 비싸게 됬어요", typos="basic")
# 외 → 왜, 됬어요 → 되 / 었 / 어요
```

두 결과 모두 직접 돌려 확인했다. 형태소 분석기는 띄어쓰기가 틀려도 어느 정도 맞게 나누므로 `space()`를 색인 전에 꼭 돌릴 필요는 없다. 화면에 보여 줄 글을 고칠 때 쓴다.

| 문제 | 맞는 방법 |
|---|---|
| 흔한 맞춤법 오류 | Kiwi의 `typos="basic"` |
| 이름, 상품 코드의 오타 | N-gram, edit distance(fuzzy) |
| 자모가 빠진 입력 | 자모로 풀어서 N-gram |
| 영문 자판으로 친 한글 | 변환해서 한 번 더 검색 |

조심할 것은 두 가지다. 오타 교정은 맞는 말을 틀리게 바꿀 수도 있다. 원래 검색어로 먼저 찾고 결과가 적을 때만 교정해서 다시 찾는다. 그리고 교정을 켜면 분석이 느려지므로 문서 전체보다 **검색어에만** 쓰는 것부터 시작한다.

## N-gram 대안

**N-gram**은 사전 없이 N글자씩 자른다. 형태소 분석과 경쟁하기보다 서로 부족한 곳을 채운다.

| | 형태소 | N-gram (N=2) |
|---|---|---|
| 사전에 없는 말 | 틀릴 수 있다 | 찾는다 |
| noise | 적다 | 많다. "운동화"로 "운동장"이 걸린다 |
| 인덱스 크기 | 작다 (예시 문서 41 token) | 크다 (74 token) |
| 한 글자 검색 | 된다 | 안 된다 |
| 사전 관리 | 필요하다 | 필요 없다 |

직접 잰 작은 세트에서는 두 방법의 recall@2가 0.875로 같았다. 문서가 8개뿐이라 noise가 드러나지 않은 결과다. 문서가 늘면 `운동` 하나만 맞은 글이 위로 섞인다.

실무에서는 두 field를 함께 색인하고 형태소 field의 가중치를 높인다. Elasticsearch는 `ngram` tokenizer를 쓴다. `min_gram`과 `max_gram`의 차이가 클수록 인덱스가 빠르게 커진다.[^ngram] [PostgreSQL](postgresql.md)만 있으면 3글자 단위의 `pg_trgm`과 GIN 인덱스로 `LIKE '%운동화%'`를 빠르게 만들 수 있다.[^trgm] 두 글자 검색어는 trigram이 온전히 만들어지지 않아 효과가 작다.

## BM25와 변형

점수 식은 단계에서 봤다. parameter 두 개의 역할만 다시 적는다.

| parameter | 0에 가까우면 | 크면 |
|---|---|---|
| `k1` | 있다/없다만 본다 | TF가 늘수록 계속 오른다 |
| `b` (0~1) | 문서 길이를 무시한다 | 긴 글을 많이 깎는다 |

제목처럼 길이가 비슷한 field는 `b`를 낮추고, 길이가 제각각인 본문은 기본값에서 시작한다. 정답 세트 없이 값을 만지지 않는다. **tokenizer를 고치는 효과가 훨씬 크다.**

"BM25"라고 불러도 구현마다 식이 조금 다르다. Lucene은 IDF에 `log(1 + …)`를 써서 음수가 나오지 않게 한다.[^lucene] `rank_bm25`의 `BM25Okapi`는 음수 IDF를 `epsilon`으로 바꾼다. BM25+와 BM25L은 긴 문서가 지나치게 깎이는 것을 고친 변형이다. 뉴스 문서로 변형 8가지를 비교한 연구에서는 품질 차이가 유의미하지 않았다.[^variants] 그래서 변형을 고르는 일보다 시스템을 옮길 때 점수가 달라진다는 점을 더 신경 쓴다.

BM25는 단어 순서를 보지 않는다. "환불 안 되는 상품"과 "상품 환불되는"은 거의 같은 점수다. 순서와 뜻은 벡터 검색이나 reranking이 맡는다.

## Python 구현: rank_bm25와 bm25s

| | rank_bm25 0.2.2 | bm25s 0.3.17 |
|---|---|---|
| 방식 | 검색할 때 모든 문서를 계산 | 색인할 때 점수를 미리 계산해 sparse matrix로 저장 |
| 저장 | pickle 등 직접 | `save()`, `load()`, 메모리 매핑 |
| 변형 | Okapi, BM25L, BM25+ | Lucene(기본), Robertson, ATIRE, BM25L, BM25+[^bm25s] |
| 의존성 | NumPy | NumPy |
| 라이선스 | Apache-2.0 | MIT |

```python
import bm25s

r = bm25s.BM25()                       # method="lucene", k1=1.5, b=0.75
r.index([tok(d) for d in docs])
ids, scores = r.retrieve([tok("운동화")], k=2)
hits = [(i, s) for i, s in zip(ids[0], scores[0]) if s > 0]
```

마지막 줄이 필요하다. `retrieve(k=3)`은 맞는 문서가 두 개뿐이어도 **0점짜리를 채워서** 3개를 준다. 그대로 LLM에 넘기면 관계없는 글이 근거로 들어간다.

두 라이브러리 모두 문서를 추가하는 실시간 색인에는 맞지 않는다. IDF와 평균 길이가 전체 문서에서 나오기 때문이다. 변경이 잦으면 주기적으로 다시 만들거나 검색 엔진을 쓴다. 벡터 검색 결과와 합치는 방법은 [Hybrid Search](../concepts/hybrid-search.md)에서 다룬다.

## Subword tokenizer(BPE)와의 차이

LLM과 embedding 모델도 글을 token으로 나누지만 목적이 다르다. **BPE**(Byte Pair Encoding)는 자주 붙어 나오는 글자를 합쳐서 정해진 크기의 어휘를 만드는 방법이다. 사전에 없는 말이 생기지 않게 하려고 쓴다.[^bpe]

| 입력 | `o200k_base` (BPE) | Kiwi |
|---|---|---|
| 운동화 | 운 / 동 / 화 | 운동화 |
| 운동화를 | 운 / 동 / 화를 | 운동화 / 를 |
| 운동화가 | 운 / 동 / 화 / 가 | 운동화 / 가 |
| 무선청소기 | 무 / 선 / 청 / 소 / 기 | 무선 / 청소기 |

BPE는 뜻의 경계를 모른다. "운동화를"에서 `화를`이 한 token이 됐다. 모델은 앞뒤 문맥으로 뜻을 계산하므로 괜찮지만, BM25는 token이 같은지만 비교하므로 **BPE token으로 BM25를 만들면 noise가 크다**.

반대로 LLM이나 embedding 모델에 넣기 전에 형태소로 나누고 조사를 버릴 필요는 없다. 모델은 자연스러운 문장으로 학습했다. 형태소 분석은 키워드 인덱스에만 쓰고, 벡터는 원문으로 만든다. embedding 쪽은 [Embedding 모델](embedding-models.md)에서 다룬다.

## 평가: 정확도와 recall@k

분석기의 정확도와 검색 품질은 다른 지표다.

| 지표 | 무엇을 재나 |
|---|---|
| 분석 정확도 | 형태소와 tag가 정답과 같은 비율 |
| recall@k | 정답 문서 중 상위 k개에 들어온 비율 |
| MRR | 첫 정답 순위의 역수 평균 |
| 0건 비율 | 결과가 없는 검색의 비율. 정답 없이도 잴 수 있다 |

검색에서는 recall@k를 먼저 본다. 조사를 잘못 붙여도 색인과 검색이 **똑같이 틀리면** 찾을 수 있다. 반대로 정확도가 높아도 복합명사를 한 덩어리로 두면 놓친다.

```python
def recall_at_k(queries, search, k):
    return sum(len(set(search(q)[:k]) & gold) / len(gold) for q, gold in queries) / len(queries)
```

문서 8개, 질문 8개로 잰 값은 공백 0, bigram 0.875, Kiwi 0.875였다. 놓친 하나는 "신발 세탁"이다. 문서에는 "운동화"만 있어서 동의어나 벡터 검색이 필요하다. 실제로는 검색 log에서 질문 50~100개를 고르고 정답 문서를 사람이 적는다. 공개 데이터로는 한국어가 들어 있는 MIRACL이 있다.[^miracl]

## 속도, 병렬 처리, JVM, 라이선스

Kiwi의 `num_workers`를 바꿔 직접 잰 값이다. 문장 list를 한 번에 넘겨야 여러 스레드로 나눠 처리한다.[^kiwi]

| `num_workers` | 초당 글자 수 |
|---|---|
| 1 | 약 25만 |
| 4 | 약 97만 |
| 8 | 약 153만 |

KoNLPy의 JVM 분석기는 조심할 것이 많다.

- **JVM이 필요하다.** container 이미지에 JDK를 넣고 `JAVA_HOME`을 맞춘다. 테스트할 때 JDK 8에서는 JVM이 `SIGSEGV`로 죽었고 JDK 21에서는 돌았다.
- heap 크기는 분석기를 만들 때 `max_heap_size`로 준다. 기본값은 1024MB다. 스레드에서 쓰는 방법은 문서에 따로 있다.[^konlpythread]
- 처음 만드는 시간이 0.25~1.5초였다(JDK 21, Mac). worker를 띄울 때 미리 한 번 부른다.

| 라이브러리 | 라이선스 |
|---|---|
| kiwipiepy 0.26.0 | Apache-2.0 (0.23.2 이하는 LGPL)[^kiwicore] |
| KoNLPy | GPL v3 이상[^konlpy] |
| Lucene nori | Apache-2.0 |

GPL은 프로그램을 **배포**할 때 소스 공개 조건이 붙는다. 설치형 제품에 넣는다면 확인이 필요하다. 의존성 라이선스를 점검하는 방법은 [의존성 보안](../concepts/dependency-security.md)에서 다룬다.

## 더 깊이

- [kiwipiepy README](https://github.com/bab2min/kiwipiepy): 문장 분리, 방언, 신조어 추출, tag 전체 목록.
- [nori_tokenizer](https://www.elastic.co/docs/reference/elasticsearch/plugins/analysis-nori-tokenizer): 사용자 사전 형식과 `discard_punctuation`.
- [KoNLPy 형태소 분석 비교](https://github.com/konlpy/konlpy/blob/master/docs/morph.rst): 분석기별 시간과 결과.
- [CRF 형태소 분석 논문](https://aclanthology.org/W04-3230/): 비용을 학습하는 방법.
- [BM25 변형 비교](https://cs.uwaterloo.ca/~jimmylin/publications/Kamphuis_etal_ECIR2020_preprint.pdf): 구현마다 다른 식 8가지.
- [BM25Similarity 소스](https://github.com/apache/lucene/blob/main/lucene/core/src/java/org/apache/lucene/search/similarities/BM25Similarity.java): 실제로 도는 식.

# 면접 질문

## 한국어 검색에서 공백으로 나누면 왜 안 되나요?

한국어는 명사 뒤에 조사가 붙어서 "운동화를", "운동화가"가 모두 다른 token이 됩니다. 검색은 token이 똑같은지만 비교하므로 "운동화"로 찾으면 0건이 나옵니다. 그래서 형태소 분석으로 조사와 어미를 떼고 색인합니다. 대신 사전에 없는 새 상품명은 잘못 나뉠 수 있어서 사용자 사전을 관리하거나 N-gram field를 함께 둡니다.

## 형태소 분석기는 어떻게 답을 고르나요?

사전에서 가능한 단어를 모두 찾아 lattice를 만들고, 단어 비용과 앞뒤 품사의 연결 비용을 더해 가장 싼 경로를 고릅니다. 모든 경로를 다 계산하면 너무 많아서 Viterbi로 위치마다 최선만 남깁니다. 비용은 말뭉치에서 학습하므로 학습한 글과 다른 분야에서는 정확도가 떨어집니다. 그래서 분석기는 자기 데이터로 비교하고 고릅니다.

## BM25를 설명해 주세요.

검색어의 term마다 점수를 구해서 더하는 식입니다. 드문 term일수록 점수가 크고, 문서에 많이 나올수록 크지만 점점 덜 오르고, 문서가 길면 깎습니다. 덜 오르는 정도가 k1, 길이를 깎는 정도가 b입니다. 학습 없이도 잘 되고 왜 이 순서인지 설명할 수 있는 것이 장점입니다. 단점은 단어가 다르면 뜻이 같아도 못 찾는다는 점이라, 벡터 검색과 함께 쓰는 경우가 많습니다.

## 사용자 사전에 단어를 추가했는데 검색 결과가 나빠졌습니다. 왜일까요?

복합명사를 한 덩어리로 넣으면 부분 단어로 못 찾게 됩니다. "무선청소기"를 넣으면 "청소기" token이 사라집니다. nori라면 나누는 방법까지 적고 decompound_mode를 mixed로 바꿔서 전체와 부분을 모두 색인합니다. 다른 원인으로는 재색인을 빼먹어서 색인은 옛 사전, 검색은 새 사전을 쓰는 경우가 있습니다. analyze API나 로그로 양쪽 token을 찍어 비교합니다.

## 벡터 검색이 있는데 형태소 분석과 BM25가 왜 필요한가요?

상품 코드, 사람 이름, 정확한 용어는 키워드 검색이 더 잘 찾습니다. 벡터 검색은 뜻이 비슷한 글을 잘 찾지만 모델이 모르는 이름은 놓치고, 왜 나왔는지 설명하기도 어렵습니다. 그래서 두 결과를 순위로 합치는 hybrid search를 씁니다. 인덱스를 두 개 관리하는 비용이 드니, 정답 세트로 재서 이득이 있을 때 합칩니다.

# 최신 동향

- **Kiwi의 라이선스가 Apache-2.0으로 바뀌었다** (0.24 이후, 2026년): 0.23.2 이하는 LGPL로 남는다. 상용 제품에 넣기가 쉬워졌다.[^kiwicore]
- **Kiwi에 새 OOV 처리 방식이 들어왔다** (0.23.0, 2026-03-17): 글자 모델과 빈도로 사전에 없는 말에 점수를 준다. `oov_handling`으로 고른다. 추론: 방식이나 버전을 바꾸면 token이 달라질 수 있으므로 재색인을 함께 계획한다.[^kiwirel]
- **형태소 경계를 지키는 BPE 학습 도구** (Kiwi 0.24.0, 2026-09-25): 형태소 분석과 subword tokenizer를 합치려는 시도다.[^kiwirel]
- **bm25s가 GIL 없는 동시 실행을 지원한다** (0.3.12, 2026-10-02): free-threading Python에서 여러 스레드로 검색할 수 있게 하는 변경이 들어갔다. Kiwi도 0.22.0(2025-11-16)에서 같은 방향의 대응을 했다.[^bm25s][^kiwirel]

# 이어지는 레슨

## 먼저

- [Python](python.md): 프로세스, 스레드, 패키지 설치
- [RAG 파이프라인](../concepts/rag-pipeline.md): 검색이 답변 생성에서 맡는 자리

## 다음

- [Elasticsearch](elasticsearch.md): nori analyzer를 인덱스에 설정하고 운영하기
- [Hybrid Search](../concepts/hybrid-search.md): BM25와 벡터 검색 결과를 합치기
- [Embedding 모델](embedding-models.md): 단어가 달라도 뜻으로 찾기
- [PyMuPDF와 문서 parsing](pymupdf.md): 색인할 텍스트를 PDF에서 꺼내기
- [벡터 DB](vector-db.md): 단어가 달라도 뜻이 같은 문서 찾기

[^kiwi]: kiwipiepy README
[^kiwicore]: Kiwi README
[^kiwirel]: kiwipiepy 릴리스
[^konlpy]: KoNLPy 저장소
[^konlpybench]: KoNLPy 문서: 형태소 분석과 품사 tagging
[^konlpyinst]: KoNLPy 문서: 설치
[^konlpythread]: KoNLPy 문서: Multithreading
[^nori]: Elasticsearch: nori_tokenizer
[^noripos]: Elasticsearch: nori_part_of_speech
[^sim]: Elasticsearch: Similarity
[^ngram]: Elasticsearch: N-gram tokenizer
[^lucene]: Lucene BM25Similarity 소스
[^crf]: CRF를 형태소 분석에 적용한 논문 (EMNLP 2004)
[^mecab]: MeCab 문서
[^bpe]: BPE subword 논문
[^bm25s]: bm25s README
[^rank]: rank_bm25 README
[^variants]: BM25 변형 8가지 재현 연구 (ECIR 2020)
[^trgm]: PostgreSQL: pg_trgm
[^miracl]: MIRACL 논문
