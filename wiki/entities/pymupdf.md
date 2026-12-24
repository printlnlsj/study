---
type: Entity
title: PyMuPDF와 문서 parsing
description: PDF에서 텍스트와 table을 꺼내 RAG에 넘기는 방법. 좌표만 있는 PDF, 다단과 reading order, table 추출, OCR, chunking, hidden text, AGPL 라이선스까지.
tags: [pymupdf, pdf, rag, ocr, python]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: pymupdf.lesson.json
sources:
  - id: pypi
    resource: https://pypi.org/project/PyMuPDF/
    title: "PyPI: PyMuPDF"
  - id: text
    resource: https://github.com/pymupdf/PyMuPDF/blob/main/docs/recipes-text.rst
    title: "PyMuPDF 문서: Text recipes"
  - id: app1
    resource: https://github.com/pymupdf/PyMuPDF/blob/main/docs/app1.rst
    title: "PyMuPDF 문서: Details on Text Extraction"
  - id: tables
    resource: https://github.com/pymupdf/PyMuPDF/blob/main/docs/classes/page/tables.rst
    title: "PyMuPDF 문서: Page.find_tables"
  - id: conv
    resource: https://github.com/pymupdf/PyMuPDF/blob/main/docs/classes/document/conversion.rst
    title: "PyMuPDF 문서: Document 변환 메서드"
  - id: ocr
    resource: https://github.com/pymupdf/PyMuPDF/blob/main/docs/ocr/index.rst
    title: "PyMuPDF 문서: OCR"
  - id: chunk
    resource: https://github.com/pymupdf/PyMuPDF/blob/main/docs/chunking/index.rst
    title: "PyMuPDF 문서: Chunking"
  - id: secu
    resource: https://github.com/pymupdf/PyMuPDF/blob/main/docs/classes/document/security.rst
    title: "PyMuPDF 문서: Document 암호와 권한"
  - id: tools
    resource: https://github.com/pymupdf/PyMuPDF/blob/main/docs/classes/tools.rst
    title: "PyMuPDF 문서: Tools"
  - id: mp
    resource: https://github.com/pymupdf/PyMuPDF/blob/main/docs/recipes-multiprocessing.rst
    title: "PyMuPDF 문서: Multiprocessing"
  - id: open
    resource: https://github.com/pymupdf/PyMuPDF/blob/main/docs/how-to-open-a-file.rst
    title: "PyMuPDF 문서: Opening files"
  - id: office
    resource: https://github.com/pymupdf/PyMuPDF/blob/main/docs/pymupdf-office/index.rst
    title: "PyMuPDF 문서: PyMuPDF Office"
  - id: changes
    resource: https://github.com/pymupdf/PyMuPDF/blob/main/changes.txt
    title: "PyMuPDF 변경 기록"
  - id: agpl
    resource: https://github.com/pymupdf/PyMuPDF/blob/main/COPYING
    title: "GNU AGPL v3 전문 (PyMuPDF COPYING)"
  - id: artifex
    resource: https://artifex.com/licensing
    title: "Artifex: Licensing"
  - id: pypdf
    resource: https://github.com/py-pdf/pypdf/blob/main/docs/user/extract-text.md
    title: "pypdf 문서: Extract Text from a PDF"
  - id: plumber
    resource: https://github.com/jsvine/pdfplumber
    title: "pdfplumber README"
  - id: docling
    resource: https://docling-project.github.io/docling/usage/supported_formats/
    title: "Docling: Supported formats"
  - id: unst
    resource: https://github.com/Unstructured-IO/unstructured
    title: "Unstructured README"
  - id: markitdown
    resource: https://github.com/microsoft/markitdown
    title: "MarkItDown README"
  - id: docai
    resource: https://cloud.google.com/document-ai/docs/processors-list
    title: "Google Cloud: Document AI processor 목록"
  - id: azure
    resource: https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/prebuilt/layout
    title: "Microsoft Learn: Document Intelligence layout model"
  - id: llm01
    resource: https://genai.owasp.org/llmrisk/llm01-prompt-injection/
    title: "OWASP LLM01: Prompt Injection"
  - id: upload
    resource: https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html
    title: "OWASP File Upload Cheat Sheet"
  - id: omni
    resource: https://arxiv.org/abs/2412.07626
    title: "OmniDocBench 논문"
  - id: teds
    resource: https://arxiv.org/abs/1911.10683
    title: "PubTabNet과 TEDS 논문"
  - id: tess
    resource: https://tesseract-ocr.github.io/tessdoc/ImproveQuality.html
    title: "Tesseract: Improving the quality of the output"
  - id: hwpx
    resource: https://pypi.org/project/python-hwpx/
    title: "PyPI: python-hwpx"
  - id: pyhwp
    resource: https://pypi.org/project/pyhwp/
    title: "PyPI: pyhwp"
---

# 한 줄 정의

PyMuPDF는 C 라이브러리 MuPDF를 Python에서 쓰게 한 문서 처리 라이브러리로, PDF의 글자, 좌표, 이미지, table을 빠르게 꺼내 검색과 RAG의 입력을 만든다.

# 핵심 용어

- **Parsing**: 파일에서 글자와 구조를 꺼내는 일.
- **Span**: 글꼴, 크기, 색이 같은 글자 묶음. `bbox` 좌표를 갖는다.
- **bbox**: 글자나 영역을 둘러싼 사각형. `(x0, y0, x1, y1)`로 적는다.
- **Reading Order**: 사람이 읽는 순서. PDF에 저장된 순서와 다를 수 있다.
- **Layout 분석**: page를 제목, 문단, 단, table 같은 영역으로 나누는 일.
- **OCR(Optical Character Recognition)**: 이미지에서 글자를 알아내는 기술.
- **Chunk**: 검색과 LLM에 넘기는 텍스트 조각.
- **Hidden Text**: 화면에는 보이지 않지만 추출하면 나오는 글자.
- **AGPL-3.0**: 네트워크로 서비스하는 경우까지 소스 공개 조건을 넓힌 라이선스.

# 외워둘 숫자

- 확인한 버전: PyMuPDF 2.3(2026-12-18), Python 3.11 이상[^pypi]
- `to_markdown()`의 OCR 기본값: `ocr_dpi=150`, `ocr_language="eng"`[^ocr]
- Tesseract가 권하는 해상도: 300 DPI 이상[^tess]
- `to_chunks()` 기본값: `max_tokens=400`, `min_tokens=120`, tokenizer가 없으면 4글자를 1 token으로 계산[^chunk]
- MuPDF 내부 캐시(store)의 최대 크기: 256MB[^tools]
- 암호가 걸린 문서의 `authenticate()` 반환값: 실패 0, user 암호 2, owner 암호 4[^secu]

# 전체 정리

## 시작하기: Document와 Page

설치는 `pip install pymupdf`다. import 이름도 `pymupdf`다. 예전 코드의 `import fitz`는 같은 라이브러리의 옛 이름이다. `fitz`라는 이름의 관계없는 패키지가 PyPI에 따로 있으므로 설치 이름으로 쓰지 않는다.

```python
import pymupdf

with pymupdf.open("two.pdf") as doc:
    print(doc.page_count, doc.metadata["format"])
    page = doc[0]
    print(page.rect)
    print(page.get_text())
```

```text
1 PDF 1.7
Rect(0.0, 0.0, 420.0, 300.0)
1. 배송 안내
2. 반품 안내
주문 후 이틀 안에
받은 날부터 7일 안에
도착한다.
신청한다.
상품 안내서
```

`Document`가 파일, `Page`가 한 쪽이다. page 번호는 0부터 시작한다. 화면에 보여 줄 때는 1을 더한다. 좌표의 원점은 왼쪽 위이고 단위는 point(1/72 inch)다.

메모리에 있는 파일은 `pymupdf.open(stream=data, filetype="pdf")`로 연다. 업로드된 파일을 디스크에 쓰지 않고 처리할 때 쓴다. `with`를 쓰거나 `doc.close()`를 불러야 파일과 메모리가 풀린다.

PDF 외에도 XPS, EPUB, MOBI, CBZ, SVG, TXT, 이미지 파일을 같은 방법으로 연다.[^open]

## 텍스트 추출 옵션

텍스트는 page → block → line → span → char 순으로 묶여 있다.[^app1] `get_text()`의 첫 인자로 어느 수준까지 받을지 고른다.

| 옵션 | 돌려주는 것 | 언제 쓰나 |
|---|---|---|
| `"text"` (기본값) | 문자열 | 단순한 문서, 전체 텍스트 검색 |
| `"blocks"` | `(x0, y0, x1, y1, text, 번호, 종류)` | 문단 후보와 위치가 필요할 때 |
| `"words"` | 단어마다 좌표 | 특정 단어 근처의 값을 찾을 때 |
| `"dict"` | span의 글꼴, 크기, 색까지 | 제목 구분, hidden text 검사 |
| `"rawdict"` | 글자 하나마다 좌표 | 자간이 이상한 문서를 고칠 때 |

자주 쓰는 인자는 두 가지다.

- `clip=Rect(...)`: 그 영역의 글자만 꺼낸다. 양식이 고정된 송장, 신청서에 맞다.
- `sort=True`: 왼쪽 위에서 오른쪽 아래로 정렬한다. **다단 문서는 여전히 섞인다**.[^text]

block이 곧 문단은 아니다. 2단 예시에서는 두 단의 같은 높이 글자가 block 하나로 묶였다. block을 문단으로 믿고 chunk를 만들면 두 단이 섞인다.

글자가 이상한 기호로 나오면 글꼴에 문자 매핑이 없는 PDF일 수 있다. 화면에는 정상으로 보여도 추출은 안 된다. 이런 page도 OCR 대상이다.

## Layout 분석과 Markdown

`Document.to_markdown()`은 page를 영역으로 나누고 reading order를 맞춰 Markdown으로 돌려준다. 예전에는 PyMuPDF4LLM이라는 별도 패키지였고, 2.0부터 본체에 들어왔다.[^changes] 함께 들어온 메서드가 더 있다.[^conv]

| 메서드 | 결과 | 쓰는 곳 |
|---|---|---|
| `to_markdown()` | 제목, 목록, table이 있는 Markdown | LLM 입력, 사람이 검토 |
| `to_json()` | 영역마다 종류와 좌표 | 화면 강조, 직접 만든 후처리 |
| `to_text()` | 구조 표시가 없는 텍스트 | 키워드 검색 |
| `to_chunks()` | metadata가 붙은 chunk | RAG 인덱싱 |

```python
md = doc.to_markdown(header=False, footer=False)
```

`header=False`, `footer=False`를 주면 page마다 반복되는 머리글과 page 번호가 빠진다. 기본값은 남기는 쪽이다. 직접 만든 3쪽 문서에서는 "상품 안내서 2026"과 "- 1 -"이 사라졌다.

조심할 것은 두 가지다. 첫째, `get_text()`보다 훨씬 느리다. 둘째, 결과는 모델의 추측이라 버전을 올리면 달라질 수 있다. 버전을 고정하고, 올릴 때는 정답 세트로 비교한다.

## Table 추출: find_tables

`page.find_tables()`는 table 목록을 돌려주고, 각 table은 `extract()`로 2차원 list가 된다. `to_pandas()`로 DataFrame도 만든다.[^tables]

| 상황 | 방법 | 직접 돌린 결과 |
|---|---|---|
| 테두리가 있다 | 기본값(`strategy="lines"`) | 3개 row가 모두 맞음 |
| 테두리가 없다 | 기본값 | 빈 결과 `[]` |
| 테두리가 없다 | `strategy="text", use_layout=False` | 찾지만 사이에 빈 row가 생김 |
| 위치를 안다 | `vertical_lines`, `horizontal_lines` 지정 | 3개 row가 모두 맞음 |

`use_layout=True`가 기본값이라, Layout 분석이 table이 아니라고 본 영역은 후보에서 빠진다. `strategy="text"`만 바꿨는데 여전히 비어 있으면 이 값을 본다.

실무에서 자주 틀리는 것은 합쳐진 cell, 두 page에 걸친 table, table 바로 위의 제목이다. 직접 만든 예시에서도 `Table.to_markdown()`이 위에 있던 제목을 header로 가져갔다. **컬럼 수가 row마다 같은지, 숫자 컬럼이 숫자로 바뀌는지**를 코드로 검사하면 대부분 잡힌다.

LLM에 넘길 때는 Markdown table이나 `상품: 키보드, 수량: 2, 금액: 120,000`처럼 컬럼 이름을 row마다 반복한 문장으로 바꾼다. 긴 table을 자를 때 header가 떨어지지 않게 하기 위해서다.

## OCR

스캔 page는 `get_text()`가 빈 문자열이다. page마다 판단해서 OCR로 보낸다.

```python
def needs_ocr(page, min_chars=20):
    return len(page.get_text().strip()) < min_chars and bool(page.get_images())

if needs_ocr(page):
    tp = page.get_textpage_ocr(language="kor+eng", dpi=300, full=True, tessdata="tessdata")
    text = page.get_text(textpage=tp)
```

직접 만든 파일로 돌리면 글자가 있는 `two.pdf`는 `False`, `scan.pdf`는 `True`다.

- **언어 데이터**가 있어야 한다. `tessdata` 폴더에 `kor.traineddata`와 `eng.traineddata`를 둔다. 위 코드는 Tesseract 프로그램을 설치하지 않고 이 두 파일만으로 돌았다.
- `to_markdown()`은 글자가 없는 page를 알아서 OCR한다. 기본 언어가 `eng`이므로 `ocr_language="kor+eng"`를 준다. RapidOCR을 설치하면 그 엔진도 쓸 수 있다.[^ocr]
- `full=True`는 page 전체를 다시 읽는다. 글자와 이미지가 섞인 page에서 `False`면 이미지 부분만 OCR한다.
- 기울어진 스캔, 도장, 손글씨는 결과가 크게 나빠진다. 이런 문서가 많으면 상용 Document AI와 비교해 본다.

OCR은 page를 이미지로 그려야 해서 텍스트 추출보다 훨씬 느리다. 결과를 저장해 두고 같은 파일을 다시 처리하지 않는다. 파일 hash를 키로 쓰면 된다.

## Chunking과 RAG 연결

`to_chunks()`는 heading과 문단 경계에서 자르고, 출처를 찾는 데 필요한 값을 붙인다.[^chunk]

| metadata | 쓰는 곳 |
|---|---|
| `page_start`, `page_end` | "p.12 참고"처럼 출처 표시 |
| `section_path` | chunk가 속한 제목. 검색할 때 텍스트 앞에 붙인다 |
| `bboxes` | 원본 PDF 화면에서 근거를 강조 |
| `types`, `table_ids` | table만 따로 처리 |
| `ocr` | OCR 결과인지 표시. 신뢰도를 다르게 본다 |

바꿔야 하는 기본값이 두 개다.

1. `tokenizer`: 주지 않으면 4글자를 1 token으로 센다. 한글은 실제보다 적게 나온다. 179자 chunk가 43으로 나왔지만 `o200k_base`로는 111이었다. embedding 모델의 입력 한도를 넘을 수 있다. `tokenizer="o200k_base"`처럼 tiktoken encoding 이름이나 직접 만든 함수를 넘긴다.
2. `sentence_splitter`: 기본은 영어용이다. 한글 문서는 `"multilingual"`을 준다.

table은 기본이 `table_mode="preserve"`라서 중간에 잘리지 않는다. 대신 `max_tokens`보다 큰 chunk가 나올 수 있다.

chunk 크기, overlap, 검색과 답변 생성은 [RAG 파이프라인](../concepts/rag-pipeline.md)에서, chunk를 벡터로 바꾸는 모델은 [Embedding 모델](embedding-models.md)에서 다룬다.

## 이미지, 링크, Metadata, 검색

텍스트 말고도 꺼낼 것이 많다.

| 할 일 | API |
|---|---|
| page를 이미지로 (썸네일, Vision 모델 입력) | `page.get_pixmap(dpi=150)` |
| 들어 있는 이미지 꺼내기 | `page.get_images()` → `doc.extract_image(xref)` |
| 이미지가 놓인 위치 | `page.get_image_rects(xref)` |
| 링크와 위치 | `page.get_links()` |
| 목차 | `doc.get_toc()` → `[[level, 제목, page], …]` |
| 제목, 작성자, 날짜 | `doc.metadata` |
| 단어 위치 찾기 | `page.search_for("환불")` → `Rect` 목록 |

`search_for()`로 찾은 위치에 `page.add_highlight_annot(rect)`를 더하면 근거를 표시한 PDF를 만들 수 있다. 2.2부터는 오타를 허용하는 `Page.search_for_fuzzy`도 있다.[^changes]

- `get_toc()`가 있으면 chunk의 section을 정하는 가장 정확한 근거다. 없는 PDF가 많으니 빈 list를 처리한다.
- `metadata`의 작성자와 제목은 비어 있거나 틀린 경우가 많다. 화면에 그대로 보여 주지 않는다.
- `get_pixmap()`의 `dpi`를 두 배로 하면 픽셀은 네 배다. 메모리와 Vision 모델 비용이 함께 는다.

## 성능, 병렬 처리, 메모리

Mac에서 직접 잰 값이다. 글자만 있는 단순한 문서라 실제 문서는 더 느리다.

| 작업 | 대상 | 시간 |
|---|---|---|
| `get_text()` | 1,000 page | 1.85초 |
| `get_text("dict")` | 1,000 page | 4.31초 |
| `to_markdown()` | 50 page | 3.07초 |
| `find_tables()` | 50 page | 3.12초 |
| `get_text()`, 프로세스 4개 | 1,000 page | 0.56초 |

**스레드로 나누면 안 된다.** 공식 문서는 multithreading을 지원하지 않으며 잘못된 결과나 crash가 날 수 있다고 적는다. 대신 multiprocessing을 쓴다.[^mp] `Document` 객체는 프로세스 사이로 넘길 수 없으므로 경로를 넘기고 각자 연다.

```python
from concurrent.futures import ProcessPoolExecutor
import pymupdf

def read(args):
    path, start, stop = args
    with pymupdf.open(path) as doc:
        return "".join(doc[i].get_text() for i in range(start, stop))

if __name__ == "__main__":
    jobs = [("big.pdf", s, s + 250) for s in range(0, 1000, 250)]
    with ProcessPoolExecutor(4) as pool:
        text = "".join(pool.map(read, jobs))
```

[FastAPI](fastapi.md)의 `def` endpoint는 스레드 풀에서 돈다. 요청 두 개가 동시에 PyMuPDF를 쓰면 위 조건에 걸린다. 처리를 worker 프로세스로 옮긴다.

메모리는 MuPDF 내부 캐시가 256MB까지 쓴다. 오래 도는 worker에서는 `pymupdf.TOOLS.store_shrink(100)`으로 비운다.[^tools]

## 암호, 깨진 파일

업로드를 받는 서비스는 여는 순간부터 네 가지 경우를 나눠야 한다.

```python
def open_pdf(data: bytes, max_pages=500):
    try:
        doc = pymupdf.open(stream=data, filetype="pdf")
    except pymupdf.EmptyFileError:
        raise ValueError("empty")
    except pymupdf.FileDataError:
        raise ValueError("broken")
    if doc.needs_pass:
        raise ValueError("encrypted")
    if doc.page_count > max_pages:
        raise ValueError("too many pages")
    return doc, doc.is_repaired
```

```text
ok repaired = False 61 chars
half repaired = True 18 chars
hello -> broken
empty -> empty
enc -> encrypted
```

`EmptyFileError`는 `FileDataError`의 하위 클래스라서 먼저 잡는다. `half`는 파일을 절반만 넣은 것이다. 오류 없이 열리고 글자만 줄었다. `is_repaired`가 `True`면 사용자에게 다시 올려 달라고 하거나 검토 대상으로 표시한다.

암호가 있는 문서는 `doc.authenticate(password)`로 푼다. 0이 돌아오면 틀린 암호다. 암호를 풀지 않고 `get_text()`를 부르면 `ValueError: document closed or encrypted`가 난다. PDF의 인쇄 금지, 복사 금지 같은 permission flag는 PyMuPDF가 강제하지 않는다.[^secu] 지킬지는 애플리케이션이 정한다.

## 보안과 개인정보

신뢰할 수 없는 문서는 두 방향으로 위험하다. parser를 공격하는 파일과, LLM을 속이는 내용이다.

| 위험 | 막는 방법 |
|---|---|
| 아주 큰 파일, page 수 폭증 | 크기, page 수, 처리 시간을 제한한다 |
| parser 취약점을 노린 파일 | 권한이 적은 별도 프로세스나 컨테이너에서 열고, 버전을 자주 올린다 |
| 확장자를 속인 파일 | 확장자와 실제 형식을 함께 확인한다[^upload] |
| hidden text로 넣은 지시 | span의 색, 투명도, 크기를 검사하고 LLM의 권한을 줄인다[^llm01] |
| 문서 속 개인정보 | 인덱스에 넣기 전에 마스킹하고, 원본 접근 권한을 검색에도 적용한다 |

`to_markdown()`은 기본값에서 hidden text를 걸러 냈지만, `invisible_text="IGNORE"`에서는 흰 글자가 남았다. 옵션 이름만 믿지 말고 직접 만든 파일로 확인한다.

PDF에서 개인정보를 지울 때 **검은 사각형을 그리는 것은 삭제가 아니다**. 글자는 그대로 남아 추출된다. redaction을 써야 실제로 지워진다.

```python
for rect in page.search_for("010-1234-5678"):
    page.add_redact_annot(rect)
page.apply_redactions()
```

사각형만 그린 page에서는 `phone 010-1234-5678 order 42`가 그대로 나왔고, 위 코드를 거친 page에서는 번호가 사라졌다. 저장한 뒤 다시 열어 추출해 보는 것까지가 검증이다.

## DOCX, PPTX, HWP 등 다른 형식

DOCX, PPTX, XLSX, HWPX는 안에 문단과 table이 **구조로 들어 있는** 압축된 XML이다. PDF로 바꿔서 읽으면 그 구조를 버리게 된다. 원본 형식을 직접 읽는 편이 낫다.

| 형식 | 도구 | 참고 |
|---|---|---|
| DOCX | `python-docx` | 문단 style로 제목을 구분한다 |
| PPTX | `python-pptx` | 발표자 노트도 꺼낸다 |
| XLSX | `openpyxl` | Java에서는 [Apache POI](apache-poi.md) |
| HWPX | `python-hwpx` | XML 기반의 새 한글 형식[^hwpx] |
| HWP | `pyhwp` | 예전 바이너리 형식. AGPLv3+[^pyhwp] |
| 여러 형식을 Markdown으로 | MarkItDown, Docling | Docling 지원 목록에는 HWP가 없다[^markitdown][^docling] |

PyMuPDF도 DOCX, XLSX, PPTX, HWPX를 열지만 HTML로 바꿔서 읽기 때문에 원래의 page 배치는 사라진다.[^open] 예전 바이너리인 DOC, XLS, PPT, HWP는 상용 제품인 **PyMuPDF Office**가 맡는다. 키가 없으면 앞의 3 page만 나온다.[^office]

한글 문서가 많으면 LibreOffice 같은 도구로 PDF로 바꾸는 방법도 있다. 이때는 글꼴이 바뀌고 table이 깨질 수 있으니 실제 문서로 비교하고 정한다.

## 도구 비교와 라이선스

| 도구 | 라이선스 | 강점 | 약점 |
|---|---|---|---|
| PyMuPDF | AGPL-3.0 또는 상용[^artifex] | 빠르다. 렌더링, 편집, Layout까지 | 라이선스 |
| pypdf | BSD-3 | 순수 Python, 병합과 분할 | Layout 분석이 없다[^pypdf] |
| pdfplumber | MIT | 좌표와 table 디버깅 | 느리다[^plumber] |
| Docling | MIT | Layout과 table 모델, 여러 형식 | 모델 때문에 무겁다 |
| Unstructured | Apache-2.0 | 여러 형식을 element로 통일 | 고급 기능은 유료 서비스[^unst] |
| Google Document AI | 유료 API | OCR, 양식, Layout Parser[^docai] | 비용, 문서를 외부로 보냄 |
| Azure Document Intelligence | 유료 API | Markdown 출력, table은 HTML[^azure] | 비용, 문서를 외부로 보냄 |

같은 100 page 문서에서 텍스트를 꺼내는 시간은 PyMuPDF 0.09초, pypdf 0.28초, pdfplumber 3.02초였다.

**AGPL-3.0**에는 네트워크로 프로그램과 상호작용하는 사용자에게도 소스를 제공하라는 조항(13조)이 있다.[^agpl] Artifex는 자기 소스 전체를 공개하지 않으면서 서버 애플리케이션에 배포하려면 상용 라이선스가 필요하다고 안내한다.[^artifex] 사내 도구인지, 외부 서비스인지, 코드를 고쳤는지에 따라 판단이 달라지므로 법무 검토를 받는다. 의존성 라이선스를 자동으로 검사하는 방법은 [의존성 보안](../concepts/dependency-security.md)과 이어진다.

## Test와 품질 평가

parser는 오류 없이 틀리기 때문에 눈으로 한 번 보고 끝내면 안 된다. 실제 문서에서 30~50 page를 고르고 정답을 직접 만든다. 단순한 문서, 다단, table, 스캔을 골고루 넣는다.

| 볼 것 | 재는 방법 |
|---|---|
| 글자가 맞나 | CER(Character Error Rate) = 고쳐야 할 글자 수 / 정답 글자 수 |
| 순서가 맞나 | 정답 문장이 정답 순서대로 나오는 비율 |
| table이 맞나 | cell 단위 일치율. 논문에서는 **TEDS**를 쓴다[^teds] |
| 검색에 도움이 되나 | 정해 둔 질문의 recall@k |

TEDS(Tree-Edit-Distance-based Similarity)는 table을 HTML tree로 보고 두 tree가 얼마나 다른지 재는 지표다. 공개 benchmark로는 여러 문서 종류를 모은 OmniDocBench가 있다.[^omni] 공개 점수는 도구 후보를 추리는 데만 쓴다. 한글 문서와 자기 양식의 결과는 직접 재야 안다.

CI에는 작은 회귀 테스트를 둔다. 직접 만든 PDF 몇 개로 추출 결과를 저장해 두고, 버전을 올렸을 때 달라진 곳을 본다. 운영에서는 **page당 글자 수, 빈 page 비율, `is_repaired` 비율, OCR 비율**을 지표로 남긴다. 갑자기 변하면 새 양식이 들어왔다는 신호다.

## 더 깊이

- [Text recipes](https://github.com/pymupdf/PyMuPDF/blob/main/docs/recipes-text.rst): 제목 구분, 특정 위치의 글자 꺼내기 예제.
- [Details on Text Extraction](https://github.com/pymupdf/PyMuPDF/blob/main/docs/app1.rst): 추출 옵션별 자료 구조와 flag.
- [Chunking](https://github.com/pymupdf/PyMuPDF/blob/main/docs/chunking/index.rst): `to_chunks()`의 모든 인자와 자르는 순서.
- [OCR](https://github.com/pymupdf/PyMuPDF/blob/main/docs/ocr/index.rst): 엔진 선택 규칙과 직접 만든 OCR 함수 연결.
- [Tools](https://github.com/pymupdf/PyMuPDF/blob/main/docs/classes/tools.rst): 내부 캐시, 경고 메시지, 전역 설정.
- [OmniDocBench](https://arxiv.org/abs/2412.07626): 문서 parsing 평가 항목을 어떻게 나누는지.

# 면접 질문

## PDF에서 텍스트를 꺼내는 일이 왜 어려운가요?

PDF에는 글자와 좌표만 있고 문단, table, 읽는 순서라는 정보가 없기 때문입니다. 그래서 도구가 좌표를 보고 추측합니다. 2단 문서를 위에서 아래로 정렬하면 두 단이 한 줄로 섞이고, 테두리 없는 table은 아예 못 찾기도 합니다. 문제는 틀려도 오류가 나지 않는다는 점입니다. 그래서 Layout 분석을 쓰고, 실제 문서로 만든 정답 세트로 품질을 잽니다.

## 스캔 PDF가 섞여 있으면 어떻게 처리하나요?

page 단위로 나눕니다. 텍스트를 먼저 꺼내 보고 글자가 거의 없는데 이미지가 있으면 OCR로 보냅니다. 한글이면 언어를 kor+eng로, 해상도를 300 DPI로 줍니다. 전부 OCR하면 단순하지만 느리고, 멀쩡한 글자까지 틀리게 만들 수 있습니다. OCR로 얻은 chunk에는 표시를 남겨서 금액이나 날짜를 따로 검증합니다.

## PyMuPDF를 상용 서비스에 써도 되나요?

라이선스를 먼저 확인해야 합니다. PyMuPDF는 AGPL-3.0과 상용 라이선스 중에서 고르는 방식입니다. AGPL은 네트워크로 서비스하는 경우에도 소스 제공 의무가 생길 수 있습니다. 소스를 공개하지 않을 계획이면 상용 라이선스를 사거나 pypdf, pdfplumber, Docling 같은 도구를 씁니다. 대신 속도나 기능을 일부 포기합니다. 최종 판단은 법무 검토를 받습니다.

## PDF 처리량을 늘리려면 스레드를 늘리면 되나요?

안 됩니다. PyMuPDF는 multithreading을 지원하지 않아서 결과가 틀리거나 프로세스가 죽을 수 있습니다. multiprocessing을 쓰고, 프로세스마다 문서를 직접 열게 합니다. 직접 재 보니 1,000 page가 1.85초에서 프로세스 4개로 0.56초가 됐습니다. 대신 프로세스마다 메모리를 따로 쓰므로 개수를 메모리에 맞춰 정합니다.

## 사용자가 올린 문서를 LLM에 넣을 때 무엇을 조심하나요?

문서의 글자는 신뢰할 수 없는 입력으로 봅니다. 흰 글자나 아주 작은 글자로 지시를 숨기면 화면에는 안 보여도 추출됩니다. span의 색, 투명도, 크기로 검사하지만 완전히 막지는 못합니다. 그래서 LLM이 호출할 수 있는 tool과 볼 수 있는 데이터를 줄이는 것이 핵심입니다. 파일 자체는 크기와 page 수를 제한하고 별도 프로세스에서 엽니다.

# 최신 동향

- **2.0에서 Layout과 Markdown 변환이 본체로** (2026-10-19): 따로 설치하던 PyMuPDF4LLM과 Layout이 기본으로 들어오고, `Document.to_markdown()`, `to_json()`, `to_text()`, `to_chunks()`가 생겼다.[^changes]
- **chunking과 검색 기능 추가** (2.2, 2026-11-26): 오타를 허용하는 `Page.search_for_fuzzy`가 들어왔다. 추론: PDF 라이브러리가 텍스트 추출을 넘어 RAG 전처리 도구로 넓어지고 있다.[^changes]
- **chart를 table로** (2.3, 2026-12-18): chart 이미지에서 값을 꺼내는 기능이 추가됐다. 기본은 꺼져 있고 `pymupdf-chart` 패키지와 GPU(CUDA 또는 MPS)가 필요하다.[^changes]
- **free-threading Python용 wheel** (1.27.2, 2026-03-10): Linux에서 GIL이 없는 Python 3.14용 wheel이 나왔다. 그래도 한 프로세스 안의 multithreading 제한은 문서에 그대로 있다.[^changes][^mp]

# 이어지는 레슨

## 먼저

- [Python](python.md): 프로세스와 스레드, 패키지 설치
- [RAG 파이프라인](../concepts/rag-pipeline.md): parsing이 전체에서 맡는 자리

## 다음

- [Embedding 모델](embedding-models.md): chunk를 벡터로 바꾸는 단계
- [한국어 형태소 분석과 BM25](korean-morphology.md): 꺼낸 한글 텍스트를 키워드로 검색하기
- [Apache POI](apache-poi.md): Excel과 Office 파일을 Java에서 다루기
- [의존성 보안](../concepts/dependency-security.md): 라이선스와 취약점 검사

[^pypi]: PyPI: PyMuPDF
[^text]: PyMuPDF 문서: Text recipes
[^app1]: PyMuPDF 문서: Details on Text Extraction
[^tables]: PyMuPDF 문서: Page.find_tables
[^conv]: PyMuPDF 문서: Document 변환 메서드
[^ocr]: PyMuPDF 문서: OCR
[^chunk]: PyMuPDF 문서: Chunking
[^secu]: PyMuPDF 문서: Document 암호와 권한
[^tools]: PyMuPDF 문서: Tools
[^mp]: PyMuPDF 문서: Multiprocessing
[^open]: PyMuPDF 문서: Opening files
[^office]: PyMuPDF 문서: PyMuPDF Office
[^changes]: PyMuPDF 변경 기록
[^agpl]: GNU AGPL v3 전문 (PyMuPDF COPYING)
[^artifex]: Artifex: Licensing
[^pypdf]: pypdf 문서: Extract Text from a PDF
[^plumber]: pdfplumber README
[^docling]: Docling: Supported formats
[^unst]: Unstructured README
[^markitdown]: MarkItDown README
[^docai]: Google Cloud: Document AI processor 목록
[^azure]: Microsoft Learn: Document Intelligence layout model
[^llm01]: OWASP LLM01: Prompt Injection
[^upload]: OWASP File Upload Cheat Sheet
[^omni]: OmniDocBench 논문
[^teds]: PubTabNet과 TEDS 논문
[^tess]: Tesseract: Improving the quality of the output
[^hwpx]: PyPI: python-hwpx
[^pyhwp]: PyPI: pyhwp
