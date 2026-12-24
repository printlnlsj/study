---
type: Entity
title: Streamlit과 Plotly
description: Python만으로 데이터 화면과 차트를 만드는 도구. rerun 실행 모델, session_state와 cache, race condition, fragment, Plotly 차트, 인증과 배포까지.
tags: [streamlit, plotly, python, dashboard]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: streamlit-plotly.lesson.json
sources:
  - id: arch
    resource: https://docs.streamlit.io/develop/concepts/architecture/architecture
    title: "Streamlit: Client-server architecture"
  - id: run
    resource: https://docs.streamlit.io/develop/concepts/architecture/run-your-app
    title: "Streamlit: Running your app"
  - id: session
    resource: https://docs.streamlit.io/develop/concepts/architecture/session-state
    title: "Streamlit: Session State"
  - id: caching
    resource: https://docs.streamlit.io/develop/concepts/architecture/caching
    title: "Streamlit: Caching overview"
  - id: forms
    resource: https://docs.streamlit.io/develop/concepts/architecture/forms
    title: "Streamlit: Using forms"
  - id: fragment
    resource: https://docs.streamlit.io/develop/concepts/architecture/fragments
    title: "Streamlit: Working with fragments"
  - id: widget
    resource: https://docs.streamlit.io/develop/concepts/architecture/widget-behavior
    title: "Streamlit: Widget behavior"
  - id: threads
    resource: https://docs.streamlit.io/develop/concepts/design/multithreading
    title: "Streamlit: Multithreading"
  - id: mpa
    resource: https://docs.streamlit.io/develop/concepts/multipage-apps/overview
    title: "Streamlit: Multipage apps"
  - id: tabs
    resource: https://docs.streamlit.io/develop/api-reference/layout/st.tabs
    title: "Streamlit: st.tabs"
  - id: pages
    resource: https://docs.streamlit.io/develop/concepts/multipage-apps/page-and-navigation
    title: "Streamlit: Define multipage apps with st.Page and st.navigation"
  - id: dfs
    resource: https://docs.streamlit.io/develop/concepts/design/dataframes
    title: "Streamlit: Dataframes"
  - id: upload
    resource: https://docs.streamlit.io/develop/api-reference/widgets/st.file_uploader
    title: "Streamlit: st.file_uploader"
  - id: stream
    resource: https://docs.streamlit.io/develop/api-reference/write-magic/st.write_stream
    title: "Streamlit: st.write_stream"
  - id: sqlconn
    resource: https://docs.streamlit.io/develop/api-reference/connections/st.connections.sqlconnection
    title: "Streamlit: SQLConnection"
  - id: secrets
    resource: https://docs.streamlit.io/develop/concepts/connections/secrets-management
    title: "Streamlit: Secrets management"
  - id: auth
    resource: https://docs.streamlit.io/develop/concepts/connections/authentication
    title: "Streamlit: User authentication"
  - id: config
    resource: https://docs.streamlit.io/develop/api-reference/configuration/config.toml
    title: "Streamlit: config.toml"
  - id: docker
    resource: https://docs.streamlit.io/deploy/tutorials/docker
    title: "Streamlit: Deploy using Docker"
  - id: scaling
    resource: https://docs.streamlit.io/deploy/concepts/production-scaling
    title: "Streamlit: Scaling and production deployment"
  - id: apptest
    resource: https://docs.streamlit.io/develop/api-reference/app-testing/st.testing.v1.apptest
    title: "Streamlit: AppTest"
  - id: rn26
    resource: https://docs.streamlit.io/develop/quick-reference/release-notes/2026
    title: "Streamlit: 2026 release notes"
  - id: plotly
    resource: https://docs.streamlit.io/develop/api-reference/charts/st.plotly_chart
    title: "Streamlit: st.plotly_chart"
  - id: px
    resource: https://plotly.com/python/plotly-express/
    title: "Plotly: Plotly Express"
  - id: fig
    resource: https://plotly.com/python/figure-structure/
    title: "Plotly: Figure data structure"
  - id: hover
    resource: https://plotly.com/python/hover-text-and-formatting/
    title: "Plotly: Hover text and formatting"
  - id: perf
    resource: https://plotly.com/python/performance/
    title: "Plotly: High performance visualization"
  - id: export
    resource: https://plotly.com/python/static-image-export/
    title: "Plotly: Static image export"
  - id: prel
    resource: https://github.com/plotly/plotly.py/releases
    title: "Plotly.py: GitHub releases"
  - id: dash
    resource: https://dash.plotly.com/basic-callbacks
    title: "Dash: Basic callbacks"
  - id: gradio
    resource: https://www.gradio.app/guides/blocks-and-event-listeners
    title: "Gradio: Blocks and event listeners"
---

# 한 줄 정의

Streamlit은 사용자가 화면을 건드릴 때마다 Python 파일을 처음부터 다시 실행해 웹 화면을 그리는 framework이고, Plotly는 그 안에서 확대하고 선택할 수 있는 차트를 만드는 라이브러리다.

# 핵심 용어

- **rerun**: widget을 건드릴 때마다 script를 위에서 아래로 다시 실행하는 것.
- **session**: 브라우저 탭 하나의 연결. 탭을 새로 열거나 새로고침하면 새 session이다.
- **`st.session_state`**: session마다 따로 있는 dict. rerun 사이에 값을 남긴다.
- **`st.cache_data`**: 함수의 결과를 저장하고 부를 때마다 복사본을 주는 cache.
- **`st.cache_resource`**: 커넥션이나 모델 같은 객체 하나를 모두가 함께 쓰게 하는 cache.
- **callback**: `on_click`, `on_change`에 넘기는 함수. rerun보다 먼저 실행된다.
- **fragment**: 자기 안의 widget을 건드렸을 때 혼자만 다시 실행되는 함수.
- **Figure**: Plotly 차트 하나를 나타내는 객체. trace(데이터)와 layout(모양)으로 이루어진다.

# 외워둘 숫자

- 확인한 버전: Streamlit 1.69.0(2026-12-21), Plotly 7.3.0(2026년 12월)[^rn26][^prel]
- 기본 포트: 8501, health check 경로: `/_stcore/health`[^docker]
- 파일 업로드 한도: 파일 하나에 200MB(`server.maxUploadSize`)[^upload]
- 연결이 끊긴 session을 남겨 두는 시간: 120초[^config]
- `st.login`의 로그인 cookie 만료: 30일, 바꿀 수 없다[^auth]
- cache의 기본 TTL: 없음. 직접 주지 않으면 만료되지 않는다[^caching]
- `AppTest`의 기본 timeout: 3초[^apptest]

# 전체 정리

## 시작하기: 설치와 첫 앱

Python을 아는 사람이 하루 안에 내부용 화면을 만들어야 할 때 쓴다. 설정 파일이나 frontend 빌드가 없다.

```bash
uv pip install streamlit plotly
streamlit run app.py
```

```python
import streamlit as st
import plotly.express as px

st.set_page_config(page_title="매출", layout="wide")
sales = load_sales()                       # DataFrame을 돌려주는 함수
channel = st.selectbox("채널", ["web", "app"])
view = sales[sales["channel"] == channel]
st.metric("합계", f"{view['sales'].sum():,}만원")
st.plotly_chart(px.line(view, x="month", y="sales"))
```

`python app.py`가 아니라 **`streamlit run app.py`**로 실행한다.[^run] 서버가 뜨고 브라우저가 8501 포트를 연다. 파일을 저장하면 화면이 바뀐 코드로 다시 실행된다.

| 하고 싶은 것 | 함수 |
|---|---|
| 글 | `st.title`, `st.markdown`, `st.caption` |
| 데이터 | `st.dataframe`, `st.metric`, `st.json` |
| 입력 | `st.selectbox`, `st.slider`, `st.text_input` |
| 상태 알림 | `st.spinner`, `st.success`, `st.error`, `st.toast` |
| 여기서 멈추기 | `st.stop()` |

`st.write`는 무엇을 넘기든 알맞게 보여준다. 빨리 확인할 때 좋다.

## Widget과 key

widget 함수는 화면을 그리면서 **현재 값을 돌려준다**. `key`를 주면 그 값이 `st.session_state[key]`에도 들어간다.[^widget]

`key`가 필요한 때는 셋이다.

1. 같은 widget이 둘 이상이다. 없으면 `There are multiple button elements with the same auto-generated ID` 오류가 난다. 반복문 안에서는 `key=f"del_{order_id}"`처럼 만든다.
2. callback이나 다른 곳에서 값을 읽어야 한다.
3. 선택지나 이름이 바뀌어도 값을 지키고 싶다. key가 없으면 label이나 기본값이 바뀔 때 새 widget으로 보고 초기화한다.

자주 만나는 함정이 둘 있다.

| 증상 | 이유 | 해결 |
|---|---|---|
| `cannot be modified after the widget with that key is instantiated` | widget을 그린 뒤에 같은 key를 고쳤다 | callback에서 고친다 |
| 숨겼다가 다시 보이면 값이 비어 있다 | 실행에서 안 그려진 widget의 값은 지워진다 | `persist_state="session"` |

텍스트 입력 하나를 checkbox로 숨겼다 다시 보이니 `키보드`라고 쓴 값이 빈 문자열이 됐다. 다른 page로 옮겼다 돌아올 때도 같다. `persist_state`는 최근 버전에 생긴 인자이고, 옛 버전에서는 다른 key에 값을 복사해 둔다.[^widget]

값을 바꿔도 rerun이 필요 없는 입력은 1.63부터 `on_change="ignore"`를 줄 수 있다. 다음 rerun 때 값이 함께 온다.[^rn26]

## Layout과 multipage

```python
with st.sidebar:
    period = st.selectbox("기간", ["7일", "30일"], key="period")

left, right = st.columns([2, 1])
left.plotly_chart(fig)
right.metric("매출", "380만원", "+90만원")

table_tab, chart_tab = st.tabs(["표", "차트"])
with table_tab:
    st.dataframe(sales)
```

| 도구 | 쓸 곳 |
|---|---|
| `st.sidebar` | 화면 전체에 걸리는 필터 |
| `st.columns` | 나란히 견줄 숫자와 차트 |
| `st.tabs`, `st.expander` | 한 번에 다 보일 필요가 없는 것 |
| `st.dialog` | 삭제 확인 같은 modal |
| `st.empty`, `st.container` | 나중에 채울 자리 |

기본 설정의 `st.tabs`와 `st.expander`는 **가려진 내용도 모두 실행한다**. 무거운 조회를 안쪽에 숨긴다고 빨라지지 않는다. 고른 탭만 실행하려면 `on_change="rerun"`을 준다.[^tabs]

page가 여럿이면 `st.Page`와 `st.navigation`을 쓴다. `pages/` 폴더 방식은 예전 방식이다.[^mpa]

```python
pages = [st.Page(home, title="홈")]
if is_admin:
    pages.append(st.Page(report, title="매출"))
st.navigation(pages).run()
```

목록에 넣지 않은 page는 주소로도 열리지 않는다.[^pages] 그래도 관리자 page 안에서 권한을 **한 번 더** 검사한다. 주소로 공유할 필터 값은 `st.query_params`에 둔다. 시작 파일은 page마다 함께 실행되므로 로그인 검사와 공통 sidebar를 여기에 둔다.

## Dataframe과 data_editor

`st.dataframe`은 정렬, 검색, 확대가 되는 table이고 `st.data_editor`는 고칠 수 있는 table이다. 모양은 `column_config`로 바꾼다.[^dfs]

```python
st.dataframe(sales, hide_index=True, column_config={
    "sales": st.column_config.NumberColumn("매출", format="%d만원"),
})

edited = st.data_editor(sales, num_rows="dynamic", disabled=["month"], key="editor")
if st.button("저장"):
    save(edited)
```

- `st.data_editor`는 **고친 DataFrame을 돌려줄 뿐 DB에 저장하지 않는다**. 저장 버튼을 따로 둔다.
- 바뀐 것만 필요하면 `st.session_state["editor"]`를 본다. `edited_rows`, `added_rows`, `deleted_rows`가 들어 있다.
- 여럿이 동시에 고치면 나중에 저장한 사람이 덮어쓴다. `updated_at`이나 version 컬럼으로 바뀌었는지 확인한 뒤 저장한다.
- 숫자를 `"1,200원"` 같은 문자열로 바꿔 넣지 않는다. 정렬이 글자 순서가 된다. `format`으로 꾸민다.

데이터가 크면 화면에 보이는 row만 보내는 lazy loading이 켜진다. pandas DataFrame은 150,000 row를 넘을 때다. 단, `on_select`를 켜거나 Styler를 쓰면 적용되지 않는다.[^dfs]

row를 고르게 하려면 `on_select="rerun"`과 `selection_mode`를 준다. 돌아온 `event.selection.rows`는 위치 번호이므로 `sales.iloc[rows]`로 꺼낸다. 내려받기를 막아야 하는 데이터라면 `client.disableDataExport` 설정이 있다.[^dfs] 다만 화면에 보인 값까지 지켜 주지는 않는다.

## Plotly Express와 Graph Objects

Plotly 차트는 언제나 **Figure**다. Figure는 데이터를 담은 **trace** 목록과 축, 제목, 범례를 담은 **layout**으로 이루어진다.[^fig]

| | Plotly Express (`px`) | Graph Objects (`go`) |
|---|---|---|
| 입력 | DataFrame과 컬럼 이름 | trace를 하나씩 |
| 코드 길이 | 한 줄 | 길다 |
| 쓸 곳 | 대부분의 차트 | 막대와 선을 겹치기, 축 두 개 |

`px`로 시작하고 모자란 부분만 고친다. 둘은 다른 도구가 아니라 같은 Figure를 만든다.

```python
fig = px.line(sales, x="month", y="sales", color="channel", markers=True,
              labels={"sales": "매출(만원)", "month": "월"})
fig.add_hline(y=100, line_dash="dash", annotation_text="목표")
fig.update_layout(hovermode="x unified", legend_title_text="")
fig.update_yaxes(rangemode="tozero")
```

`color="channel"`은 값마다 trace를 하나씩 만든다. 위 그림에는 `web`과 `app` 두 trace가 있다. 회원 ID처럼 값이 수천 개인 컬럼을 `color`에 주면 trace가 수천 개가 되어 느려진다. 상위 몇 개만 남기고 나머지는 "기타"로 묶는다.

`px`에는 **long-form**(한 row에 관측 하나) 데이터가 가장 잘 맞는다. 월이 컬럼으로 펼쳐진 table은 [pandas](pandas-numpy.md)의 `melt`로 길게 만든 뒤 넘긴다. 차트가 이상하면 `print(fig)`로 trace를 직접 본다.

## Plotly: hover, facet, 이미지 저장, 큰 데이터

**hover**는 마우스를 올렸을 때 나오는 말풍선이다. `hover_data`로 컬럼을 더하고, 모양을 다 정하려면 `hovertemplate`을 쓴다.[^hover]

```python
fig.update_traces(hovertemplate="%{x}<br>매출 %{y:,}만원<extra></extra>")
```

`<extra></extra>`는 옆에 붙는 trace 이름을 없앤다. **facet**은 같은 차트를 값마다 나눠 그린다. `facet_col="channel"`이면 채널별로 나란히 나오고 축 범위가 같아 비교하기 쉽다.

| 저장 | 방법 | 조심할 것 |
|---|---|---|
| HTML | `fig.write_html("a.html")` | plotly.js가 들어가 4.7MB였다 |
| 가벼운 HTML | `include_plotlyjs="cdn"` | 9KB. 인터넷이 필요하다 |
| PNG, PDF | `fig.write_image("a.png")` | `kaleido`와 **Chrome**이 필요하다 |

이미지 저장에 쓰는 Kaleido는 1.0부터 Chrome을 포함하지 않는다. 로컬에서는 되는데 컨테이너에서 실패하는 이유다. 이미지에 Chrome을 설치하거나 `plotly_get_chrome`을 실행한다.[^export] 한글이 네모로 나오면 한글 글꼴도 설치한다.

**점이 많으면** 먼저 줄인다. 점 20만 개짜리 scatter는 브라우저로 가는 JSON이 5.4MB였다. 서버에서 50 × 50 bin으로 세어 heatmap으로 그리니 0.03MB가 됐다. `px.density_heatmap`은 원본 점을 그대로 보내므로 크기가 줄지 않는다.

`px.scatter`와 `px.line`은 점이 1,000개를 넘으면 SVG 대신 GPU로 그리는 WebGL trace(`scattergl`)로 바꾼다. 한 화면에 WebGL 차트가 8개를 넘으면 일부가 안 그려질 수 있다.[^perf]

## rerun 제어와 cache 설정

rerun을 줄이는 도구는 좁은 것부터 쓴다.

| 하고 싶은 것 | 도구 |
|---|---|
| 입력 여러 개를 모아 한 번에 | `st.form` |
| 화면 일부만 다시 | `@st.fragment` |
| 일정 시간마다 일부만 갱신 | `@st.fragment(run_every="10s")` |
| 지금 처음부터 다시 | `st.rerun()` |
| 느린 조각 여럿을 동시에 | `@st.fragment(parallel=True)` (1.58부터)[^rn26] |

cache를 쓸 때는 key와 크기를 정한다.[^caching]

```python
@st.cache_data(ttl="10m", max_entries=100, show_spinner="불러오는 중")
def load_orders(_engine, member_id: int, day: str):
    return pd.read_sql(QUERY, _engine, params={"m": member_id, "d": day})
```

- cache key는 **함수의 코드와 인자**다. hash할 수 없는 커넥션은 이름 앞에 `_`를 붙여 key에서 뺀다.
- 결과를 바꾸는 값을 `_`로 빼면 안 된다. 회원 ID를 빼면 남의 주문이 나온다. 함수 안에서 `st.session_state`를 읽어도 마찬가지다. `kim`으로 먼저 연 뒤 `lee`로 여니 화면에 `kim`이 나왔다.
- `ttl`이 없으면 계속 옛 값이다. `max_entries`가 없으면 인자 조합마다 메모리가 쌓인다.
- 만료되는 순간 여럿이 함께 기다리는 문제에는 `refresh_mode="background"`를 쓴다. 옛 값을 먼저 주고 뒤에서 새로 읽는다.
- 저장 버튼 뒤에는 `load_orders.clear()`로 비운다.

몇 분 걸리는 작업은 script 안에서 돌리지 않는다. 그동안 화면이 멈추고, CPU를 쓰는 작업이면 다른 사용자까지 느려진다. queue나 worker에 맡기고 fragment로 상태를 확인한다.[^threads]

## Chat UI와 파일 업로드

LLM 챗봇 화면은 스무 줄이면 된다. 대화 기록은 session_state에 두고, rerun마다 처음부터 다시 그린다.

```python
if "messages" not in st.session_state:
    st.session_state.messages = []

for m in st.session_state.messages:
    with st.chat_message(m["role"]):
        st.markdown(m["content"])

if question := st.chat_input("질문"):
    st.session_state.messages.append({"role": "user", "content": question})
    with st.chat_message("user"):
        st.markdown(question)
    with st.chat_message("assistant"):
        answer = st.write_stream(ask_llm(st.session_state.messages))
    st.session_state.messages.append({"role": "assistant", "content": answer})
```

`st.write_stream`은 generator나 OpenAI 스트림을 받아 조각마다 화면에 붙이고, 끝나면 **전체 문자열을 돌려준다**.[^stream] 기록이 길어질수록 매번 보내는 token도 늘어난다. 최근 몇 개만 보내거나 요약한다. 자세한 내용은 [OpenAI API](openai-api.md)에 있다.

**파일 업로드**는 `st.file_uploader("CSV", type=["csv"])`이다. 돌아온 `UploadedFile`은 `BytesIO`처럼 쓸 수 있어 `pd.read_csv(file)`에 바로 넘긴다.[^upload]

| 조심할 것 | 이유 |
|---|---|
| 확장자만 믿지 않는다 | 이름은 바꿀 수 있다. 내용을 열어 확인한다 |
| 크기를 줄인다 | 업로드한 파일은 **서버 메모리**에 있다. `max_upload_size`로 한도를 낮춘다 |
| `file.name`을 경로에 그대로 쓰지 않는다 | 저장할 이름은 직접 만든다 |
| rerun마다 다시 읽지 않는다 | `file.getvalue()`를 인자로 받는 cache 함수로 만든다 |

LLM이나 사용자가 쓴 글에는 `st.markdown(..., unsafe_allow_html=True)`를 쓰지 않는다. XSS가 된다.

## DB 연결, secrets, 인증

**`st.connection`**은 커넥션을 `cache_resource`로, 조회 결과를 `cache_data`로 관리해 준다. 접속 정보는 `.streamlit/secrets.toml`에서 읽는다.[^sqlconn]

```toml
[connections.shop]
url = "postgresql+psycopg://app:비밀번호@db:5432/shop"
```

```python
conn = st.connection("shop", type="sql")
df = conn.query("SELECT * FROM orders WHERE member = :m", params={"m": member}, ttl="10m")
```

- `query`는 `ttl`을 안 주면 **만료 없이** cache된다.[^sqlconn]
- 값은 f-string이 아니라 `params`로 넘긴다.
- 읽기만 하는 화면이면 DB 계정도 읽기 전용으로 만든다. 가장 확실한 안전장치다.
- `secrets.toml`은 git에 올리지 않는다. `.gitignore`에 넣는다.[^secrets]

**인증**은 `st.login()`이다. OIDC를 지원하는 Google, Microsoft Entra, Okta 등을 쓴다. `Authlib`이 필요하고, 설정은 같은 파일의 `[auth]`에 둔다.[^auth]

```python
if not st.user.is_logged_in:
    st.button("로그인", on_click=st.login)
    st.stop()

if st.user.email not in ADMINS:
    st.error("권한이 없습니다")
    st.stop()
```

두 번째 검사가 중요하다. 로그인은 **인증(Authentication)**이고, 볼 수 있는지는 **인가(Authorization)**다. Google을 붙이기만 하면 Google 계정이 있는 누구나 들어올 수 있다. 로그인 cookie는 30일 유지되고 이 기간은 바꿀 수 없다. 퇴사자는 앱의 허용 목록에서도 빼야 한다. 회사 SSO와 역할 설계는 [RBAC](../concepts/rbac.md)에서 다룬다.

## 배포: Docker와 reverse proxy

```dockerfile
FROM python:3.13-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8501
HEALTHCHECK CMD python -c "import urllib.request as u; u.urlopen('http://localhost:8501/_stcore/health')"
CMD ["streamlit", "run", "app.py", "--server.address=0.0.0.0", "--server.headless=true"]
```

앞에 [nginx](nginx.md)를 둔다면 **WebSocket을 통과시켜야** 한다. 빼먹으면 화면 틀만 나오고 계속 로딩 중이다. 공식 문서의 예에서 핵심만 옮기면 이렇다.[^scaling]

```nginx
location / {
    proxy_pass http://streamlit_replicas;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_read_timeout 3600s;
    client_max_body_size 200M;
}
```

| 설정 | 이유 |
|---|---|
| `proxy_read_timeout` | 짧으면 가만히 있는 탭의 연결이 끊긴다 |
| `client_max_body_size` | nginx의 기본 1MB에 업로드가 막힌다 |
| sticky session | session이 프로세스 메모리에 있다 |
| 모든 replica에 같은 `cookie_secret` | 다르면 로그인이 풀린다 |
| `client.showErrorDetails = "none"` | 기본값은 오류의 코드와 경로를 사용자에게 보여준다[^config] |

경로 아래에 띄우려면 `server.baseUrlPath`를 설정한다. XSRF 보호(`server.enableXsrfProtection`)는 기본으로 켜져 있다. 업로드가 안 된다고 끄지 말고 proxy의 주소와 header를 먼저 고친다.

## 테스트와 성능

**AppTest**는 브라우저 없이 앱을 실행하고 widget을 조작한다. `pytest`로 돌린다.[^apptest]

```python
from streamlit.testing.v1 import AppTest

def test_add():
    at = AppTest.from_file("cart.py").run()
    at.button[0].click().run()
    at.button[0].click().run()
    assert at.markdown[0].value == "장바구니 2개"
    assert not at.exception
```

- 값을 바꾼 뒤 `.run()`을 불러야 rerun이 일어난다.
- 기본 timeout이 3초다. pandas를 처음 불러오는 데 오래 걸리면 넘을 수 있으니 `default_timeout=30`을 준다.
- `at.session_state["user"] = "kim"`으로 상태를 미리 넣는다. 로그인한 뒤의 화면을 볼 때 편하다.
- 계산은 화면에서 떼어 보통 함수로 만든다. 그 함수는 Streamlit 없이 테스트한다.

느릴 때는 이 순서로 본다.

| 순서 | 확인 | 고치기 |
|---|---|---|
| 1 | 서버 로그에서 같은 쿼리가 반복되나 | `cache_data`와 TTL |
| 2 | 모델이나 커넥션을 매번 만드나 | `cache_resource` |
| 3 | 작은 조작에 전체가 도나 | `form`, `fragment` |
| 4 | 브라우저로 가는 데이터가 큰가 | 서버에서 집계, 점 줄이기 |
| 5 | CPU를 오래 쓰나 | worker나 DB로 옮긴다 |

5번이 중요한 이유는 GIL이다. 한 사람의 무거운 계산이 같은 프로세스의 다른 사람까지 느리게 만든다.[^scaling] [Python](python.md)에서 자세히 다룬다.

## 고르는 기준: Dash, Gradio, React

| | 실행 방식 | 알맞은 곳 | 아닌 곳 |
|---|---|---|---|
| Streamlit | script 전체를 다시 실행 | 내부 dashboard, 데이터 도구 | 많은 사람이 쓰는 서비스 화면 |
| Dash | 입력이 바뀌면 연결된 callback만 실행[^dash] | 상호작용이 복잡한 분석 화면 | 하루 만에 만들 화면 |
| Gradio | 이벤트에 연결한 함수만 실행[^gradio] | ML 모델 demo | 여러 page의 업무 화면 |
| React + API | 브라우저에서 상태를 관리 | 고객이 쓰는 제품 | 한 번 쓰고 말 화면 |
| BI 도구 | SQL과 설정 | 정해진 지표를 여럿이 본다 | 계산이나 모델이 필요한 화면 |

Streamlit을 **그만 써야 하는 신호**는 이렇다. 화면 모양을 맞추려고 CSS를 끼워 넣는 일이 늘어난다. session_state가 수십 개다. 클릭마다 즉시 반응해야 한다. 외부 고객이 쓴다. 이때는 계산 함수를 [FastAPI](fastapi.md)로 옮기고 화면을 [React](react.md)로 만든다. 처음부터 계산과 화면을 다른 파일로 나눠 두면 옮기기 쉽다.

버전은 한 달에 한두 번 나온다. `requirements.txt`에 버전을 고정하고, 올릴 때는 release note의 "Breaking change"와 "removed"를 찾아본다. 최근에 사라진 것은 이렇다.

| 버전 | 바뀐 것 |
|---|---|
| Streamlit 1.57 | 웹 서버가 Tornado에서 Starlette, Uvicorn으로[^rn26] |
| Streamlit 1.62 | `st.cache` 제거. `cache_data`, `cache_resource`로 바꾼다[^rn26] |
| Plotly 7.0 | `scatter_mapbox` 같은 mapbox 차트와 Kaleido 1.0 미만 제거[^prel] |

## 더 깊이

- **Custom Component**: 없는 UI를 JavaScript로 만들어 붙인다. [공식 문서](https://docs.streamlit.io/develop/concepts/custom-components)
- **`st.App`과 FastAPI 연결**: Streamlit을 ASGI 앱으로 띄우고 HTTP route와 middleware를 더한다. [공식 문서](https://docs.streamlit.io/develop/concepts/architecture/asgi-and-fastapi)
- **스레드에서 쓰기**: 직접 만든 스레드에서 `st.*`를 부르면 안 되는 이유. [공식 문서](https://docs.streamlit.io/develop/concepts/design/multithreading)
- **Theme과 설정 전체**: `config.toml`의 모든 항목. [공식 문서](https://docs.streamlit.io/develop/api-reference/configuration/config.toml)
- **Kubernetes 배포**: [공식 문서](https://docs.streamlit.io/deploy/tutorials/kubernetes)
- **Plotly 차트 종류 전체**: 지도, 3D, 통계 차트. [공식 문서](https://plotly.com/python/)
- **HTML로 내보내기**: 차트를 다른 웹 page에 넣는다. [공식 문서](https://plotly.com/python/interactive-html-export/)

# 면접 질문

## Streamlit은 버튼을 누르면 내부에서 무슨 일이 일어나나요?

브라우저가 WebSocket으로 widget 값을 보내고, 서버는 그 session의 script를 위에서 아래로 다시 실행한다. 바뀐 화면만 브라우저로 돌아간다.[^arch]

그래서 지역 변수는 남지 않는다. 남길 값은 `st.session_state`에, 다시 하기 비싼 일은 cache에 둔다. 이 모델 덕분에 이벤트 처리 코드가 없지만, 무거운 일을 그냥 두면 클릭마다 반복된다.

## cache_data와 cache_resource는 어떻게 나눠 쓰나요?

데이터는 `cache_data`, 자원은 `cache_resource`다. `cache_data`는 결과를 pickle로 저장하고 부를 때마다 복사본을 준다. 받은 쪽이 고쳐도 안전하다.

`cache_resource`는 객체 하나를 모든 session이 함께 쓴다. DB engine이나 ML 모델처럼 만들기 비싸고 바꾸지 않는 것에 쓴다. 여러 스레드가 동시에 만지므로 thread-safe해야 한다.[^caching]

## cache_resource에 dict를 두고 값을 바꾸면 어떤 문제가 있나요?

모든 사용자가 같은 dict를 본다. 읽고 나서 쓰는 사이에 다른 session이 끼어들면 Lost Update가 난다. 다섯 명이 동시에 +1을 눌렀는데 1이 되는 것을 확인했다.

사용자별 값을 넣으면 남의 데이터가 보이는 보안 사고가 된다. 사용자별 값은 session_state에, 공유해야 하는 숫자는 DB나 Redis의 atomic한 연산에 둔다.

## 한 명이 쓸 때는 빠른데 열 명이 쓰니 느려집니다. 어디를 보나요?

메모리와 CPU를 나눠 본다. session_state에 큰 DataFrame을 넣었다면 탭 수만큼 복사본이 있다. `cache_data`로 옮기고 필터 조건만 남긴다.

CPU라면 GIL 때문이다. 한 프로세스에서 한 사람의 계산이 다른 사람을 막는다. 집계는 DB로 내리고 오래 걸리는 일은 worker로 뺀다. 그래도 모자라면 replica를 늘리고 sticky session을 켠다.[^scaling]

## Streamlit으로 만든 화면을 언제 React로 바꾸나요?

외부 고객이 쓰거나, 클릭마다 바로 반응해야 하거나, 화면 모양을 세밀하게 맞춰야 할 때다. rerun은 언제나 서버를 다녀오므로 그 지연을 없앨 수 없다.

내부 사용자가 적고 요구가 자주 바뀌는 동안에는 Streamlit이 낫다. 계산을 함수로 나눠 두면 나중에 API로 옮기기 쉽다.

# 최신 동향

- **Starlette 전환 (2026년 4월, 1.57)**: 웹 서버가 Tornado에서 Starlette와 Uvicorn으로 바뀌었다. `st.App`으로 HTTP route와 middleware를 더하고 FastAPI와 함께 띄울 수 있다.[^rn26]
- **rerun을 줄이는 기능**: 2026년 5월의 1.58에 fragment를 동시에 돌리는 `parallel=True`가, 9월의 1.63에 rerun 없이 값만 바꾸는 `on_change="ignore"`와 fragment 하나만 골라 다시 돌리는 `st.rerun("이름")`이 들어왔다.[^rn26]
- **Agent API (2026년 11월, 1.67)**: `server.enableAgentApi`를 켜면 AI agent가 HTTP나 MCP로 앱을 조작한다. 아직 experimental이고 기본은 꺼져 있다.[^rn26]
- **Plotly 7.0 (2026년 8월)**: mapbox 차트를 없애고 `scatter_map` 같은 `*_map`으로 모았다. 이미지 저장은 Kaleido 1.0 이상만 지원한다.[^prel]

# 이어지는 레슨

## 먼저

- [pandas와 NumPy](pandas-numpy.md): 화면에 올릴 데이터를 집계하는 방법
- [Python](python.md): 스레드와 GIL. 여러 session이 한 프로세스를 나눠 쓰는 배경

## 다음

- [OpenAI API](openai-api.md): chat UI 뒤에서 답을 만드는 방법
- [nginx](nginx.md): WebSocket을 통과시키는 reverse proxy 설정
- [React](react.md): 고객이 쓰는 화면으로 옮길 때
- [Apache Superset](superset.md): 코드 없이 SQL로 만드는 dashboard
- [Apache ECharts](echarts.md): 서비스 화면에 넣는 JavaScript 차트

[^arch]: Streamlit: Client-server architecture
[^run]: Streamlit: Running your app
[^session]: Streamlit: Session State
[^caching]: Streamlit: Caching overview
[^forms]: Streamlit: Using forms
[^fragment]: Streamlit: Working with fragments
[^widget]: Streamlit: Widget behavior
[^threads]: Streamlit: Multithreading
[^mpa]: Streamlit: Multipage apps
[^tabs]: Streamlit: st.tabs
[^pages]: Streamlit: Define multipage apps with st.Page and st.navigation
[^dfs]: Streamlit: Dataframes
[^upload]: Streamlit: st.file_uploader
[^stream]: Streamlit: st.write_stream
[^sqlconn]: Streamlit: SQLConnection
[^secrets]: Streamlit: Secrets management
[^auth]: Streamlit: User authentication
[^config]: Streamlit: config.toml
[^docker]: Streamlit: Deploy using Docker
[^scaling]: Streamlit: Scaling and production deployment
[^apptest]: Streamlit: AppTest
[^rn26]: Streamlit: 2026 release notes
[^plotly]: Streamlit: st.plotly_chart
[^px]: Plotly: Plotly Express
[^fig]: Plotly: Figure data structure
[^hover]: Plotly: Hover text and formatting
[^perf]: Plotly: High performance visualization
[^export]: Plotly: Static image export
[^prel]: Plotly.py: GitHub releases
[^dash]: Dash: Basic callbacks
[^gradio]: Gradio: Blocks and event listeners
