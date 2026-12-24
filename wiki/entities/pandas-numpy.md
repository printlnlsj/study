---
type: Entity
title: pandas와 NumPy
description: Python에서 table과 배열을 다루는 라이브러리. ndarray와 vectorization, broadcasting, index alignment, Copy-on-Write, merge 검증, dtype과 메모리까지.
tags: [pandas, numpy, python, data]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: pandas-numpy.lesson.json
sources:
  - id: whatnp
    resource: https://numpy.org/doc/stable/user/whatisnumpy.html
    title: "NumPy: What is NumPy?"
  - id: broadcast
    resource: https://numpy.org/doc/stable/user/basics.broadcasting.html
    title: "NumPy: Broadcasting"
  - id: copies
    resource: https://numpy.org/doc/stable/user/basics.copies.html
    title: "NumPy: Copies and views"
  - id: types
    resource: https://numpy.org/doc/stable/user/basics.types.html
    title: "NumPy: Data types"
  - id: rng
    resource: https://numpy.org/doc/stable/reference/random/generator.html
    title: "NumPy: Random Generator"
  - id: solve
    resource: https://numpy.org/doc/stable/reference/generated/numpy.linalg.solve.html
    title: "NumPy: numpy.linalg.solve"
  - id: np20
    resource: https://numpy.org/doc/stable/release/2.0.0-notes.html
    title: "NumPy 2.0.0 Release Notes"
  - id: np25
    resource: https://numpy.org/doc/stable/release/2.5.0-notes.html
    title: "NumPy 2.5.0 Release Notes"
  - id: nppypi
    resource: https://pypi.org/project/numpy/
    title: "PyPI: numpy"
  - id: dsintro
    resource: https://pandas.pydata.org/docs/user_guide/dsintro.html
    title: "pandas: Intro to data structures"
  - id: iterrows
    resource: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.iterrows.html
    title: "pandas: DataFrame.iterrows"
  - id: cow
    resource: https://pandas.pydata.org/docs/user_guide/copy_on_write.html
    title: "pandas: Copy-on-Write"
  - id: merge
    resource: https://pandas.pydata.org/docs/reference/api/pandas.merge.html
    title: "pandas: pandas.merge"
  - id: category
    resource: https://pandas.pydata.org/docs/user_guide/categorical.html
    title: "pandas: Categorical data"
  - id: indexing
    resource: https://pandas.pydata.org/docs/user_guide/indexing.html
    title: "pandas: Indexing and selecting data"
  - id: na
    resource: https://pandas.pydata.org/docs/user_guide/missing_data.html
    title: "pandas: Working with missing data"
  - id: intna
    resource: https://pandas.pydata.org/docs/user_guide/integer_na.html
    title: "pandas: Nullable integer data type"
  - id: io
    resource: https://pandas.pydata.org/docs/user_guide/io.html
    title: "pandas: IO tools"
  - id: groupby
    resource: https://pandas.pydata.org/docs/user_guide/groupby.html
    title: "pandas: Group by"
  - id: reshape
    resource: https://pandas.pydata.org/docs/user_guide/reshaping.html
    title: "pandas: Reshaping and pivot tables"
  - id: sqlcmp
    resource: https://pandas.pydata.org/docs/getting_started/comparison/comparison_with_sql.html
    title: "pandas: Comparison with SQL"
  - id: ts
    resource: https://pandas.pydata.org/docs/user_guide/timeseries.html
    title: "pandas: Time series"
  - id: scale
    resource: https://pandas.pydata.org/docs/user_guide/scale.html
    title: "pandas: Scaling to large datasets"
  - id: afe
    resource: https://pandas.pydata.org/docs/reference/api/pandas.testing.assert_frame_equal.html
    title: "pandas: assert_frame_equal"
  - id: wn30
    resource: https://pandas.pydata.org/docs/whatsnew/v3.0.0.html
    title: "pandas: What's new in 3.0.0"
  - id: wn31
    resource: https://pandas.pydata.org/docs/whatsnew/v3.1.0.html
    title: "pandas: What's new in 3.1.0"
  - id: pdpypi
    resource: https://pypi.org/project/pandas/
    title: "PyPI: pandas"
  - id: policy
    resource: https://pandas.pydata.org/docs/development/policies.html
    title: "pandas: Policies"
  - id: duckdb
    resource: https://duckdb.org/docs/stable/guides/python/sql_on_pandas
    title: "DuckDB: SQL on Pandas"
  - id: polars
    resource: https://docs.pola.rs/user-guide/migration/pandas/
    title: "Polars: Coming from Pandas"
  - id: excel
    resource: https://support.microsoft.com/en-us/office/excel-specifications-and-limits-1672b34d-7043-467e-8e27-269d656771c3
    title: "Microsoft: Excel specifications and limits"
  - id: csvinj
    resource: https://owasp.org/www-community/attacks/CSV_Injection
    title: "OWASP: CSV Injection"
---

# 한 줄 정의

NumPy는 같은 타입의 값을 연속 메모리에 담아 배열 전체를 한 번에 계산하는 라이브러리이고, pandas는 그 위에 컬럼과 index를 얹어 table 데이터를 읽고 합치고 집계하는 라이브러리다.

# 핵심 용어

- **ndarray**: 모든 원소의 dtype이 같은 NumPy의 다차원 배열. 값이 연속 메모리에 놓인다.
- **vectorization**: 반복문 대신 배열 전체에 연산을 적용하는 방식. 반복은 컴파일된 코드 안에서 돈다.
- **broadcasting**: shape이 다른 배열을 규칙에 따라 맞춰 계산하는 것.
- **index alignment**: Series와 DataFrame을 연산할 때 위치가 아니라 index 이름표로 짝을 맞추는 것.
- **view와 copy**: view는 같은 버퍼를 보는 배열, copy는 버퍼를 새로 만든 배열.
- **Copy-on-Write(CoW)**: 버퍼를 함께 쓰다가 한쪽을 고치는 순간에만 복사하는 방식. pandas 3의 기본 동작.
- **dtype**: 컬럼이나 배열의 데이터 타입. 메모리 크기와 결측값 표현을 정한다.
- **category**: 값의 종류를 한 번만 저장하고 row에는 번호를 두는 dtype.

# 외워둘 숫자

- 확인한 버전: pandas 3.1.2(2026-11-30), NumPy 2.5.5(2026-11-15)[^pdpypi][^nppypi]
- 필요한 Python: pandas 3.1은 3.11 이상, NumPy 2.5는 3.12 이상[^pdpypi][^nppypi]
- Excel 시트 하나의 한계: 1,048,576 row × 16,384 컬럼[^excel]
- `assert_frame_equal`의 기본 허용 오차: `rtol=1e-5`, `atol=1e-8`[^afe]
- `read_csv`가 여러 스레드로 읽기 시작하는 크기: 데이터 5MB, 스레드는 최대 6개(3.1부터)[^io]
- `int64`의 최댓값: 9,223,372,036,854,775,807[^types]

# 전체 정리

## 시작하기: 설치와 DataFrame

DB나 파일에서 꺼낸 table을 코드로 다듬고 집계할 때 쓴다. 문자열 저장과 Parquet에 쓰이는 `pyarrow`를 함께 설치한다.

```bash
uv pip install pandas pyarrow openpyxl
```

```python
import pandas as pd

orders = pd.DataFrame({
    "order_id": [1, 2, 3, 4, 5],
    "member": ["kim", "kim", "lee", "lee", "park"],
    "cat": ["키보드", "마우스", "키보드", "키보드", "마우스"],
    "amount": [30000, 12000, 45000, 8000, 15000],
    "day": pd.to_datetime(["2026-11-30", "2026-12-01", "2026-12-01", "2026-12-02", "2026-12-02"]),
})
```

**Series**는 index가 붙은 1차원 배열이고, **DataFrame**은 같은 index를 나눠 쓰는 Series의 묶음이다.[^dsintro] 데이터를 처음 받으면 이 순서로 본다.

| 코드 | 확인할 것 |
|---|---|
| `df.shape` | row와 컬럼 수가 예상과 같은가 |
| `df.dtypes` | 숫자와 날짜가 문자열로 읽히지 않았나 |
| `df.isna().sum()` | 컬럼마다 결측값이 몇 개인가 |
| `df["key"].is_unique` | key라고 믿은 컬럼이 정말 유일한가 |
| `df.describe()` | 음수, 0, 이상하게 큰 값이 있나 |

DB에서 SQL로 줄일 수 있는 일은 SQL로 줄이고 가져온다. 수백만 row를 통째로 가져와 pandas에서 필터하는 것은 네트워크와 메모리 낭비다.

## NumPy: 축, view와 copy

숫자 배열만 다루거나 라이브러리에 행렬을 넘길 때는 NumPy를 바로 쓴다. 헷갈리는 것은 **axis**다. `axis=0`은 row 방향을 없애고 컬럼별 결과를, `axis=1`은 row별 결과를 준다.

slice는 **view**를 만든다. 복사하지 않아 빠르지만, 고치면 원본도 바뀐다. 정수 배열이나 boolean 배열로 고르면(advanced indexing) **copy**가 나온다.[^copies]

```python
a = np.arange(6)
v = a[1:4]          # view
v[0] = 99
c = a[[1, 2]]       # copy
c[0] = 0
print(a)            # [ 0 99  2  3  4  5]
```

pandas와 규칙이 다르다. pandas 3은 CoW라 꺼낸 것을 고쳐도 원본이 그대로지만, **NumPy에는 CoW가 없다**. 두 세계의 경계도 막혀 있다. pandas 3에서 `df["fee"].to_numpy()`로 꺼낸 배열에 값을 쓰면 이런 오류가 난다. 고칠 배열이 필요하면 `.to_numpy(copy=True)`를 쓴다.

```text
ValueError: assignment destination is read-only
```

메모리 배치도 속도에 영향을 준다. 기본 배열은 row 단위로 이어져 있다(C order). 5,000 × 5,000 배열을 row씩 더하면 5.5ms, 컬럼씩 더하면 51.7ms가 걸렸다. broadcasting 규칙은 단계에서 설명했다.

## 읽기와 쓰기: CSV, Excel, Parquet, SQL

CSV에는 타입 정보가 없다. pandas가 추측하고, 그 추측이 조용히 데이터를 망가뜨린다.[^io] 우편번호 `01234`가 `1234`가 되고, `1,200`은 문자열이 되고, 이름이 `NA`인 값은 결측이 된다.

```python
pd.read_csv(
    "members.csv",
    dtype={"zip": "str"},        # 앞의 0을 지킨다
    thousands=",",               # "1,200" → 1200
    parse_dates=["when"],
    keep_default_na=False,       # "NA"를 문자열로 둔다
)
```

Windows의 Excel에서 저장한 한글 CSV는 `cp949`일 때가 많다. `UnicodeDecodeError: 'utf-8' codec can't decode byte ...`가 나면 `encoding="cp949"`로 읽는다. 반대로 Excel에서 열 CSV는 `encoding="utf-8-sig"`로 저장한다.

| 형식 | 타입 보존 | 컬럼만 골라 읽기 | 쓸 곳 |
|---|---|---|---|
| CSV | 안 된다 | 다 읽고 버린다 | 외부와 주고받기 |
| Excel | 일부 | 안 된다 | 사람이 볼 결과물 |
| Parquet | 된다 | 된다 | 중간 저장, 큰 데이터 |

직접 만든 200만 row 파일은 CSV가 61.2MB, Parquet이 16.5MB였다. SQL은 SQLAlchemy 엔진을 넘기고, 값은 반드시 `params`로 준다. f-string으로 이어 붙이면 SQL Injection이다.

```python
pd.read_sql(text("SELECT order_id, amount FROM orders WHERE amount >= :m"),
            engine, params={"m": 50000})
df.to_sql("orders", engine, if_exists="append", index=False, chunksize=1000)
```

`to_sql`의 `if_exists="replace"`는 table을 지우고 다시 만든다. 운영 table에는 쓰지 않는다. 인덱스와 제약 조건까지 사라진다.

## 선택: loc, iloc, query

| 방법 | 기준 | slice의 끝 |
|---|---|---|
| `df.loc[row, col]` | index와 컬럼 **이름표** | 포함한다 |
| `df.iloc[row, col]` | 0부터 세는 **위치** | 포함하지 않는다 |
| `df[mask]` | boolean 조건 | - |
| `df.query("...")` | 문자열로 쓴 조건 | - |

끝을 포함하는지가 다르다.[^indexing] index가 `0, 1, 2, 3`일 때 `df.loc[1:2]`는 두 row, `df.iloc[1:2]`는 한 row다. 정렬하거나 필터한 뒤에는 이름표와 위치가 어긋나므로 어느 쪽을 원하는지 분명히 쓴다.

```python
orders.query("amount >= 10000 and cat == '키보드'")
orders.loc[orders["cat"].isin(["키보드"]) & (orders["amount"] >= 10000), ["order_id", "amount"]]
```

```text
   order_id member  cat  amount        day
0         1    kim  키보드   30000 2026-11-30
2         3    lee  키보드   45000 2026-12-01
```

- 조건은 `and`, `or`가 아니라 `&`, `|`로 잇고, 조건마다 괄호를 친다. 연산자 우선순위 때문이다.
- `query`에서 Python 변수는 `@limit`처럼 `@`를 붙인다. 사용자 입력을 `query` 문자열에 이어 붙이지 않는다.
- 값을 바꿀 때는 언제나 `.loc[조건, 컬럼] = 값` 한 번으로 쓴다.
- 3.1에는 `df.filter(pd.col("a") > 1)`처럼 조건을 식으로 넘기는 방법도 생겼다.[^wn31]

## 결측값과 dtype

결측을 나타내는 값이 dtype마다 다르다.[^na]

| dtype | 결측 표시 | 조심할 것 |
|---|---|---|
| `float64`, `str` | `NaN` | `NaN == NaN`은 `False` |
| `datetime64` | `NaT` | 비교하면 늘 `False` |
| `Int64`, `boolean` (대문자 I) | `pd.NA` | 비교 결과도 `pd.NA` |

**정수 컬럼에 결측이 하나 생기면 통째로 `float64`가 된다.** 회원 번호가 `1.0`으로 보이는 이유다. 결측이 있는 정수는 nullable dtype인 `Int64`로 둔다.[^intna]

```python
s = pd.Series([1, None, 3])
print(s.dtype)                      # float64
print(s.astype("Int64").tolist())   # [1, <NA>, 3]
```

집계도 확인한다. `sum`과 `mean`은 결측을 **조용히 건너뛴다**. 위 Series의 `mean()`은 2.0이다. 0으로 채우면 1.33이 된다. "값이 없다"와 "0이다"는 뜻이 다르므로 채우기 전에 정한다. NumPy의 `np.sum`은 반대로 `nan`을 돌려준다.

결측을 찾을 때는 `== None`이 아니라 `isna()`를 쓴다. 채우기는 `fillna(값)`, 앞의 값으로 잇기는 `ffill()`, 버리기는 `dropna(subset=["key"])`이다.

## groupby: agg, transform, pivot_table, melt

**groupby**는 데이터를 그룹으로 나누고, 그룹마다 계산하고, 다시 합친다. 무엇을 돌려받을지에 따라 메서드를 고른다.[^groupby]

| 메서드 | 결과 크기 | 예 |
|---|---|---|
| `agg` | 그룹마다 한 row | 회원별 합계 |
| `transform` | 원래 row 수 그대로 | 그룹 안에서의 비율 |
| `filter` | 조건에 맞는 그룹의 row | 주문 3건 이상인 회원만 |
| `apply` | 자유 | 다른 것으로 안 될 때만. 느리다 |

```python
orders.groupby("member").agg(orders=("order_id", "count"), total=("amount", "sum"))
orders["share"] = orders["amount"] / orders.groupby("member")["amount"].transform("sum")
```

```text
        orders  total
member               
kim          2  42000
lee          2  53000
park         1  15000
```

**key가 결측인 row는 기본으로 빠진다**. 합계가 안 맞으면 `dropna=False`를 줘 본다.[^groupby] 문자열 이름(`"sum"`)을 넘기면 컴파일된 코드가 돌고, lambda를 넘기면 그룹마다 Python 함수를 부른다.

`pivot_table`은 긴 table을 행렬로 펴고, `melt`는 다시 길게 만든다. `pivot`은 집계하지 않으므로 같은 자리에 값이 둘이면 `Index contains duplicate entries, cannot reshape` 오류가 난다.[^reshape]

```python
p = orders.pivot_table(index="member", columns="cat", values="amount", aggfunc="sum", fill_value=0)
p.reset_index().melt(id_vars="member", value_name="amount")
```

## merge, concat과 SQL 대응표

row가 불어나는 문제와 `validate`는 단계에서 설명했다. SQL로 생각하고 pandas로 옮길 때는 이 표를 본다.[^sqlcmp]

| SQL | pandas |
|---|---|
| `WHERE a = 1` | `df[df["a"] == 1]` |
| `GROUP BY m HAVING SUM(x) > 10` | `groupby("m")["x"].sum().loc[lambda s: s > 10]` |
| `LEFT JOIN` | `a.merge(b, on="k", how="left")` |
| `NOT EXISTS` (anti join) | `a.merge(b, on="k", how="left_anti")` (3.0부터) |
| `UNION ALL` | `pd.concat([a, b], ignore_index=True)` |
| `UNION` | 위의 결과에 `.drop_duplicates()` |
| `ROW_NUMBER() OVER (PARTITION BY m ORDER BY d)` | `sort_values("d").groupby("m").cumcount() + 1` |
| `LAG(x)` | `groupby("m")["x"].shift(1)` |
| `COUNT(DISTINCT x)` | `df["x"].nunique()` |
| `CASE WHEN` | `np.select([조건들], [값들], default=값)` |

조심할 차이가 셋 있다.

1. SQL의 `NULL = NULL`은 참이 아니지만, `merge`는 **null key끼리 짝을 맞춘다**.[^merge]
2. `concat`은 index를 그대로 이어 붙여 `[0, 0]`처럼 중복된다. `ignore_index=True`를 준다.
3. 양쪽에 같은 이름의 컬럼이 있으면 `_x`, `_y`가 붙는다. `suffixes=("_order", "_product")`로 뜻을 적는다.

SQL 문법 자체는 [SQL](sql.md)에서 다룬다.

## 시계열과 timezone

날짜 문자열은 `pd.to_datetime(s, format="%Y-%m-%d")`로 바꾼다. 형식을 적으면 잘못된 값이 바로 드러난다. `errors="coerce"`는 못 읽는 값을 `NaT`로 만드니, 쓴 뒤에는 `isna().sum()`을 꼭 센다.

**resample**은 시간 간격으로 묶는 groupby다. 비어 있는 날도 row로 만들어 준다. 월말 기준 빈도 이름은 `ME`다.[^ts]

```python
orders.set_index("day")["amount"].resample("ME").sum()
```

```text
day
2026-11-30    30000
2026-12-31    80000
Freq: ME, Name: amount, dtype: int64
```

timezone에는 메서드가 둘이고 뜻이 다르다.

| 메서드 | 하는 일 |
|---|---|
| `tz_localize("Asia/Seoul")` | 시각은 두고 timezone 표시만 붙인다 |
| `tz_convert("Asia/Seoul")` | 같은 순간을 다른 timezone의 시각으로 바꾼다 |

DB의 UTC 시각으로 날짜별 매출을 낼 때는 **먼저 `tz_convert`를 하고** 날짜를 뽑는다. UTC `2026-12-01 16:30`은 한국 시각으로 12월 2일 01:30이다. 그냥 뽑으면 하루가 밀린다. timezone이 있는 값과 없는 값을 빼면 `Cannot subtract tz-naive and tz-aware datetime-like objects` 오류가 난다.

그 밖에 `shift(1)`은 직전 값, `rolling(7).mean()`은 이동 평균, `cumsum()`은 누적 합이다. 모두 정렬 순서를 믿으므로 `sort_values`를 먼저 한다.

## 문자열 처리와 method chaining

문자열 컬럼에는 `.str` 뒤에 메서드를 붙인다. 결측은 건너뛴다.

```python
s = pd.Series([" Kim@A.com ", "lee@b.com", None])
s.str.strip().str.lower().str.extract(r"@(?P<domain>.+)$")
```

```text
  domain
0  a.com
1  b.com
2    NaN
```

**method chaining**은 중간 변수 없이 메서드를 이어 붙이는 방식이다. 위에서 아래로 읽히고, 중간 상태를 실수로 다시 쓰는 일이 없다. pandas 3에 생긴 `pd.col("amount")`는 "이 컬럼"을 가리키는 식이라 `lambda d: d["amount"]`를 대신한다.[^wn30]

```python
(orders
 .loc[pd.col("amount") >= 10000]
 .assign(tax=pd.col("amount") * 0.1)
 .groupby("cat", as_index=False)
 .agg(total=("amount", "sum"), tax=("tax", "sum"))
 .sort_values("total", ascending=False))
```

```text
   cat  total     tax
1  키보드  75000  7500.0
0  마우스  27000  2700.0
```

- 이름 있는 함수로 단계를 나누려면 `.pipe(clean_orders)`를 쓴다. 함수마다 테스트할 수 있다.
- 디버깅은 뒤쪽 줄을 주석 처리하며 좁힌다.
- `inplace=True`는 chaining을 끊는다. 쓰지 않는다.
- 정규식은 `regex=True`를 줘야 `str.replace`에서 동작한다. 기본은 글자 그대로 바꾼다.

## 큰 파일: usecols, chunksize, Parquet, DuckDB

메모리가 모자라면 이 순서로 줄인다. 앞의 것일수록 코드를 덜 바꾼다.[^scale]

1. **필요한 컬럼만** 읽는다: `usecols=[...]`, Parquet은 `columns=[...]`.
2. **dtype을 줄인다**: 반복 문자열은 `category`, 작은 정수는 `pd.to_numeric(s, downcast="integer")`.
3. **Parquet으로 바꾼다.**
4. **나눠 읽는다**: `chunksize`. 합계와 건수처럼 부분 결과를 더할 수 있는 계산만 된다. 중앙값과 전체 정렬은 안 된다.
5. **도구를 바꾼다**: DuckDB나 Polars.

```python
total = None
for chunk in pd.read_csv("o.csv", usecols=["status", "amount"], chunksize=200_000):
    part = chunk.groupby("status")["amount"].sum()
    total = part if total is None else total.add(part, fill_value=0)
```

`add(fill_value=0)`가 중요하다. 그냥 `+`를 쓰면 한쪽 chunk에 없는 status가 index alignment 때문에 NaN이 된다.

**DuckDB**는 메모리의 DataFrame과 디스크의 Parquet을 SQL로 바로 조회한다.[^duckdb]

```python
duckdb.sql("""
  SELECT status, sum(amount) AS total
  FROM 'o.parquet' GROUP BY status ORDER BY total DESC
""").df()
```

위의 200만 row 집계가 두 번째 실행부터 약 8ms였다. **Polars**는 여러 코어를 쓰고 index가 없다. `scan_parquet`로 시작하는 lazy API는 필요한 컬럼과 row만 읽도록 쿼리를 최적화한다.[^polars] 서버 한 대를 넘으면 [BigQuery](bigquery.md) 같은 warehouse로 간다.

## NumPy 계산: random, 선형대수, 오차와 overflow

**random**은 `np.random.default_rng(seed)`로 Generator를 만들어 쓴다. 기본 알고리즘은 PCG64다.[^rng] 예전의 `np.random.seed()`는 전역 상태를 바꿔 다른 코드에도 영향을 준다. Generator를 함수의 인자로 넘기면 테스트에서 같은 값을 다시 만들 수 있다.

**선형대수**는 `@`로 행렬을 곱하고, 연립방정식은 역행렬을 만들지 않고 `np.linalg.solve`로 푼다.[^solve]

```python
A = np.array([[2., 1.], [1., 3.]])
b = np.array([3., 5.])
np.linalg.solve(A, b)        # [0.8 1.4]
```

숫자가 조용히 틀리는 경우가 셋이다.

| 경우 | 실제 결과 | 대책 |
|---|---|---|
| 배열의 정수 overflow | `int32`에서 20억 + 20억 = `-294967296` | `int64`를 쓴다 |
| 실수 비교 | `0.1 + 0.2 == 0.3`은 `False` | `np.isclose` |
| `float32`의 정밀도 | `16777217`이 `16777216`이 된다 | 금액과 ID에 쓰지 않는다 |

Python의 `int`는 커지지만 **NumPy 정수는 크기가 고정이라 오류 없이 넘친다**.[^types] 금액은 원 단위 정수로 두거나, DB에서는 `DECIMAL`로 계산해 가져온다.

NumPy 2부터는 값이 아니라 dtype만 보고 결과 타입을 정한다(NEP 50).[^np20] `np.float32(3) + 3.0`의 결과는 `float32`이고, `uint8` 배열에 300을 더하면 `OverflowError`가 난다.

## Excel로 내보내기

사람이 볼 결과물은 Excel로 준다. 서식이 필요하면 `xlsxwriter` 엔진을, 이미 있는 파일을 고치려면 `openpyxl`을 쓴다.

```python
with pd.ExcelWriter("report.xlsx", engine="xlsxwriter") as w:
    df.to_excel(w, sheet_name="요약", index=False, freeze_panes=(1, 0), autofilter=True)
    ws = w.sheets["요약"]
    ws.set_column("B:B", 14, w.book.add_format({"num_format": "#,##0"}))
```

숫자를 `f"{x:,}"`로 만들어 문자열로 넣지 않는다. Excel에서 합계를 낼 수 없다. 값은 숫자로 두고 **표시 형식(num_format)**으로 꾸민다.

| 조심할 것 | 증상 | 대책 |
|---|---|---|
| row 한계 | `This sheet is too large!` | 시트를 나누거나 CSV, Parquet |
| timezone | `Excel does not support datetimes with timezones` | `dt.tz_localize(None)` |
| 수식 실행 | `=`로 시작하는 문자열이 수식이 된다 | `strings_to_formulas: False` |

마지막은 보안 문제다. 회원이 이름 칸에 `=`로 시작하는 수식을 적어 두면, 그 파일을 연 직원의 Excel에서 수식이 실행된다(**CSV Injection**).[^csvinj] 사용자 입력이 섞인 파일은 이렇게 막는다. 돌려 보면 cell 타입이 수식(`f`)에서 문자열(`s`)로 바뀐다.

```python
pd.ExcelWriter("report.xlsx", engine="xlsxwriter",
               engine_kwargs={"options": {"strings_to_formulas": False}})
```

Java 서버에서 만드는 큰 파일은 [Apache POI](apache-poi.md)를 본다.

## 테스트와 버전 변화

변환을 함수로 떼어 내고 작은 DataFrame으로 확인한다. `==`는 결측이 있으면 `False`가 되니 `assert_frame_equal`을 쓴다. index와 dtype까지 비교한다.[^afe]

```python
from pandas.testing import assert_frame_equal

def test_total():
    o = pd.DataFrame({"member": ["kim", "kim", "lee"], "amount": [100, 200, 50]})
    want = pd.DataFrame({"member": ["kim", "lee"], "total": [300, 50]})
    assert_frame_equal(total(o), want)
```

`300`과 `300.0`이 다르다고 실패하면 `Attribute "dtype" are different`라고 나온다. 우연히 실수로 바뀐 컬럼을 잡아 주는 고마운 실패다. row 순서가 상관없으면 양쪽을 정렬해 비교하고, dtype을 무시하려면 `check_dtype=False`를 준다.

pandas 2에서 3으로 올릴 때 깨지는 곳은 정해져 있다.[^wn30]

| 바뀐 것 | 깨지는 코드 |
|---|---|
| Copy-on-Write가 기본 | chained assignment |
| 문자열이 `str` dtype | `df["name"].dtype == object` 검사 |
| 날짜 기본 단위가 마이크로초 | `astype("int64")`로 epoch를 구하던 코드. 값이 1,000배 작아진다 |
| timezone이 `zoneinfo` | `pytz` 객체라고 가정한 코드 |

먼저 2.3으로 올려 경고를 모두 없앤 뒤 3으로 간다. 공식 문서가 권하는 순서다.[^wn30] pandas의 버전 규칙은 "느슨한 semantic versioning"이다.[^policy]

## 더 깊이

- **MultiIndex**: index나 컬럼이 여러 단계인 table. `reset_index()`로 풀 수 있으면 푸는 편이 쉽다. [공식 문서](https://pandas.pydata.org/docs/user_guide/advanced.html)
- **Window 연산**: `rolling`, `expanding`, `ewm`. [공식 문서](https://pandas.pydata.org/docs/user_guide/window.html)
- **Numba와 Cython**: vectorization으로 안 되는 반복문을 컴파일한다. [공식 문서](https://pandas.pydata.org/docs/user_guide/enhancingperf.html)
- **PyArrow dtype**: `dtype_backend="pyarrow"`로 모든 컬럼을 Arrow 타입으로 읽는다. [공식 문서](https://pandas.pydata.org/docs/user_guide/pyarrow.html)
- **Styler**: HTML과 Excel로 나가는 table에 조건부 서식을 넣는다. [공식 문서](https://pandas.pydata.org/docs/user_guide/style.html)
- **NumPy와 스레드**: 여러 스레드가 배열을 함께 쓸 때의 규칙. [공식 문서](https://numpy.org/doc/stable/reference/thread_safety.html)
- **Structured array**: 원소 하나에 field가 여러 개인 배열. [공식 문서](https://numpy.org/doc/stable/user/basics.rec.html)

# 면접 질문

## NumPy가 Python list보다 빠른 이유는 무엇인가요?

list에는 객체의 주소가 들어 있어 원소마다 주소를 따라가고 타입을 확인한다. ndarray는 같은 dtype의 값을 연속 메모리에 두고, 미리 컴파일된 C 코드가 반복문을 돈다.[^whatnp]

그래서 배열을 쓰면서 `for`나 `apply(axis=1)`로 하나씩 꺼내면 장점이 사라진다. 10만 row 곱셈을 재 보니 `iterrows`는 702ms, 컬럼 연산은 0.05ms였다.

## 컬럼을 더했는데 NaN이 생겼습니다. 원인을 어떻게 찾나요?

index alignment부터 의심한다. pandas는 Series끼리 연산할 때 위치가 아니라 index로 짝을 맞춘다.[^dsintro] 필터나 정렬을 거친 DataFrame은 index가 `1, 2, 3`처럼 비어 있거나 섞여 있다.

두 쪽의 `.index`를 출력해 비교한다. 위치로 맞추는 것이 뜻이라면 `.to_numpy()`로 넘기고, 이름표로 맞추는 것이 뜻이라면 `merge`로 key를 분명히 적는다.

## Copy-on-Write로 무엇이 달라졌나요?

pandas 3부터 꺼낸 결과는 항상 copy처럼 동작한다.[^cow] 예전에는 view인지 copy인지가 연산마다 달라 `SettingWithCopyWarning`이 나왔다. 그 경고는 없어졌다.

실제 복사는 쓰는 순간까지 미루므로 읽기만 하면 메모리를 더 쓰지 않는다. 대신 `df[조건]["fee"] = 0` 같은 chained assignment는 이제 언제나 원본을 못 바꾼다. `df.loc[조건, "fee"] = 0`으로 쓴다.

## merge한 뒤 매출 합계가 커졌습니다. 왜 그럴까요?

오른쪽 table의 key가 중복이다. 한 key에 왼쪽이 L개, 오른쪽이 R개면 결과는 L × R개라서 주문이 복제된다.

`validate="many_to_one"`을 주면 중복일 때 `MergeError`로 멈춘다.[^merge] 원인을 고치려면 오른쪽을 `drop_duplicates("sku")`나 `groupby`로 key마다 한 row로 줄인다. merge 앞뒤로 row 수와 합계를 비교하는 습관도 말한다.

## 10GB짜리 CSV를 집계해야 합니다. 어떻게 하시겠어요?

먼저 필요한 컬럼만 `usecols`로 읽고 dtype을 줄인다. 합계나 건수라면 `chunksize`로 나눠 부분 합을 더한다.

반복해서 쓸 데이터라면 Parquet으로 바꾸고 DuckDB나 Polars의 lazy API로 집계한다. 필요한 컬럼만 디스크에서 읽어 메모리를 거의 쓰지 않는다. 데이터가 계속 커지면 warehouse에서 SQL로 줄인 뒤 결과만 pandas로 가져온다.

# 최신 동향

- **pandas 3.0 (2026년 1월)**: Copy-on-Write와 `str` dtype이 기본이 되고, `pd.col()` 식과 anti join이 들어왔다. 날짜의 기본 단위도 나노초에서 마이크로초로 바뀌었다.[^wn30]
- **pandas 3.1 (2026년 10월)**: 로컬의 5MB 이상 CSV를 여러 스레드로 나눠 읽는다. `DataFrame.select()`와 조건으로 거르는 `filter(cond=...)`가 생겼다. `read_csv(dtype="category")`가 숫자를 숫자로 추론하게 바뀌어, 앞에 0이 붙은 번호는 `str`로 읽은 뒤 바꿔야 한다.[^wn31]
- **NumPy 2.5 (2026년 6월)**: `numpy.distutils`를 없애고 내림차순 정렬을 지원한다. 배열의 `shape`과 `dtype` 속성에 직접 대입하는 것은 deprecated가 됐다. 여러 스레드가 나눠 쓰는 배열에서 위험하기 때문이다.[^np25]

# 이어지는 레슨

## 먼저

- [Python](python.md): GIL과 CPU bound. vectorization이 왜 필요한지의 배경
- [SQL](sql.md): JOIN과 GROUP BY를 먼저 알면 merge와 groupby가 쉽다

## 다음

- [scikit-learn과 XGBoost](scikit-learn.md): DataFrame을 모델에 넣고 data leakage를 막는 방법
- [Streamlit과 Plotly](streamlit-plotly.md): 집계 결과를 화면과 차트로 보여주는 방법
- [Apache POI](apache-poi.md): Java에서 큰 Excel 파일을 만드는 방법

[^whatnp]: NumPy: What is NumPy?
[^broadcast]: NumPy: Broadcasting
[^copies]: NumPy: Copies and views
[^types]: NumPy: Data types
[^rng]: NumPy: Random Generator
[^solve]: NumPy: numpy.linalg.solve
[^np20]: NumPy 2.0.0 Release Notes
[^np25]: NumPy 2.5.0 Release Notes
[^nppypi]: PyPI: numpy
[^dsintro]: pandas: Intro to data structures
[^iterrows]: pandas: DataFrame.iterrows
[^cow]: pandas: Copy-on-Write
[^merge]: pandas: pandas.merge
[^category]: pandas: Categorical data
[^indexing]: pandas: Indexing and selecting data
[^na]: pandas: Working with missing data
[^intna]: pandas: Nullable integer data type
[^io]: pandas: IO tools
[^groupby]: pandas: Group by
[^reshape]: pandas: Reshaping and pivot tables
[^sqlcmp]: pandas: Comparison with SQL
[^ts]: pandas: Time series
[^scale]: pandas: Scaling to large datasets
[^afe]: pandas: assert_frame_equal
[^wn30]: pandas: What's new in 3.0.0
[^wn31]: pandas: What's new in 3.1.0
[^pdpypi]: PyPI: pandas
[^policy]: pandas: Policies
[^duckdb]: DuckDB: SQL on Pandas
[^polars]: Polars: Coming from Pandas
[^excel]: Microsoft: Excel specifications and limits
[^csvinj]: OWASP: CSV Injection
