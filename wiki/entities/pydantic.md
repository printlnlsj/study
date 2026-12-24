---
type: Entity
title: Pydantic
description: Trust Boundary에서 값을 검사하는 Pydantic의 Validation 순서, 조용한 Type Coercion과 strict mode, PATCH의 null과 unset, LLM Structured Output 검증.
tags: [pydantic, python, validation, backend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: pydantic.lesson.json
sources:
  - id: models
    resource: https://pydantic.dev/docs/validation/latest/concepts/models/
    title: "Pydantic: Models"
  - id: arch
    resource: https://pydantic.dev/docs/validation/latest/internals/architecture/
    title: "Pydantic: Architecture"
  - id: fields
    resource: https://pydantic.dev/docs/validation/latest/concepts/fields/
    title: "Pydantic: Fields"
  - id: types
    resource: https://pydantic.dev/docs/validation/latest/concepts/types/
    title: "Pydantic: Types"
  - id: validators
    resource: https://pydantic.dev/docs/validation/latest/concepts/validators/
    title: "Pydantic: Validators"
  - id: strict
    resource: https://pydantic.dev/docs/validation/latest/concepts/strict_mode/
    title: "Pydantic: Strict Mode"
  - id: conv
    resource: https://pydantic.dev/docs/validation/latest/concepts/conversion_table/
    title: "Pydantic: Conversion Table"
  - id: serial
    resource: https://pydantic.dev/docs/validation/latest/concepts/serialization/
    title: "Pydantic: Serialization"
  - id: alias
    resource: https://pydantic.dev/docs/validation/latest/concepts/alias/
    title: "Pydantic: Alias"
  - id: unions
    resource: https://pydantic.dev/docs/validation/latest/concepts/unions/
    title: "Pydantic: Unions"
  - id: errors
    resource: https://pydantic.dev/docs/validation/latest/errors/errors/
    title: "Pydantic: Error Handling"
  - id: config
    resource: https://pydantic.dev/docs/validation/latest/concepts/config/
    title: "Pydantic: Configuration"
  - id: adapter
    resource: https://pydantic.dev/docs/validation/latest/concepts/type_adapter/
    title: "Pydantic: Type Adapter"
  - id: schema
    resource: https://pydantic.dev/docs/validation/latest/concepts/json_schema/
    title: "Pydantic: JSON Schema"
  - id: json
    resource: https://pydantic.dev/docs/validation/latest/concepts/json/
    title: "Pydantic: JSON"
  - id: settings
    resource: https://pydantic.dev/docs/validation/latest/concepts/pydantic_settings/
    title: "Pydantic: Settings Management"
  - id: dataclass
    resource: https://pydantic.dev/docs/validation/latest/concepts/dataclasses/
    title: "Pydantic: Dataclasses"
  - id: perf
    resource: https://pydantic.dev/docs/validation/latest/concepts/performance/
    title: "Pydantic: Performance tips"
  - id: migration
    resource: https://pydantic.dev/docs/validation/latest/get-started/migration/
    title: "Pydantic: Migration Guide"
  - id: policy
    resource: https://pydantic.dev/docs/validation/latest/get-started/version-policy/
    title: "Pydantic: Version Policy"
  - id: changelog
    resource: https://pydantic.dev/docs/validation/latest/get-started/changelog/
    title: "Pydantic: Changelog"
  - id: fastapi
    resource: https://fastapi.tiangolo.com/tutorial/handling-errors/
    title: "FastAPI: Handling Errors"
  - id: v214
    resource: https://pydantic.dev/articles/pydantic-v2-14-release
    title: "Pydantic: v2.14 release"
---

# 한 줄 정의

Python Type Hint로 데이터의 모양을 선언하면 실행 중에 Validation, 형 변환, Serialization, JSON Schema 생성을 해 주는 라이브러리다.

# 핵심 용어

- **Validation**: 입력을 선언한 타입과 Constraint에 맞는 객체로 만드는 일. 못 맞추면 `ValidationError`를 낸다.
- **Type Coercion**: `"7"`을 `7`로 바꾸는 것 같은 자동 형 변환.
- **lax mode / strict mode**: 바꿀 수 있으면 바꾸는 기본 동작과, 타입이 다르면 거절하는 동작.
- **Validator**: 타입 검사 앞뒤에 끼우는 내 규칙. `before`, `after`, `wrap`, `plain`이 있다.
- **Serialization**: 객체를 dict나 JSON으로 내보내는 일. `model_dump()`.
- **unset**: 입력에 아예 없던 상태. `null`과 다르다.
- **Discriminated Union**: `kind` 같은 필드 값으로 어느 Model인지 정하는 Union.
- **TypeAdapter**: `list[Item]`처럼 Model이 아닌 타입에 Validation을 붙이는 도구.

# 외워둘 숫자

- FastAPI가 `ValidationError`를 바꿔 주는 상태 코드: 422[^fastapi]
- `BaseModel`의 모르는 필드: 기본은 `extra="ignore"`(버림)[^config]
- `BaseSettings`의 모르는 필드: 기본은 `extra="forbid"`(`.env`에 적으면 오류)[^settings]
- 이미 타입이 맞춰진 뒤에 도는 Validator의 기본 mode: `after`[^validators]
- 확인한 버전: Pydantic 2.14.4, pydantic-settings 2.16.4 (2026년 12월). 2.14부터 Python 3.10 이상[^changelog]

# 전체 정리

## 시작하기: BaseModel과 model_validate

```bash
uv add pydantic
```

```python
from pydantic import BaseModel

class Order(BaseModel):
    product_id: int
    qty: int = 1

order = Order.model_validate({"product_id": "7"})
print(repr(order))   # Order(product_id=7, qty=1)
```

들어오는 모양에 따라 부르는 Method가 다르다.[^models]

| 가진 것 | 부르는 것 |
|---|---|
| dict나 객체 | `Order.model_validate(data)` |
| JSON 문자열, bytes | `Order.model_validate_json(raw)` |
| 값을 직접 적는다 | `Order(product_id=7)` |
| 이미 검사한 값이고 속도가 급하다 | `Order.model_construct(...)` |

`model_construct()`는 **검사하지 않는다**. `Order.model_construct(product_id="x")`도 그대로 만들어진다. 바깥에서 온 값에는 절대 쓰지 않는다.

Model의 동작은 `model_config = ConfigDict(...)`로 바꾼다.[^config]

| 설정 | 하는 일 |
|---|---|
| `extra="forbid"` | 모르는 필드가 있으면 거절한다. `qyt` 같은 오타를 잡는다 |
| `frozen=True` | 만든 뒤 바꾸지 못한다 |
| `validate_assignment=True` | 필드에 새 값을 넣을 때도 검사한다 |
| `strict=True` | strict mode |
| `from_attributes=True` | 객체의 속성에서 읽는다. ORM에 쓴다 |
| `hide_input_in_errors=True` | 오류 문구에 입력값을 넣지 않는다 |

## Field와 Constraint

**Constraint**는 타입만으로 모자란 범위와 길이 규칙이다. `Annotated`에 적으면 이름을 붙여 다시 쓸 수 있다.[^fields]

```python
Sku = Annotated[str, StringConstraints(strip_whitespace=True, pattern=r"^[A-Z0-9]{6}$")]
Price = Annotated[Decimal, Field(ge=0, max_digits=10, decimal_places=2)]

class Product(BaseModel):
    sku: Sku
    price: Price
    tags: list[str] = Field(default_factory=list, max_length=10)
```

| 대상 | Constraint |
|---|---|
| 숫자 | `gt` `ge` `lt` `le` `multiple_of` |
| 문자열 | `min_length` `max_length` `pattern` |
| list, set | `min_length` `max_length` (항목 수) |
| Decimal | `max_digits` `decimal_places` |

필수인지 선택인지는 `None` 허용과 **별개**다.[^migration]

| 선언 | 안 보내면 | `null`을 보내면 |
|---|---|---|
| `x: str` | 오류 | 오류 |
| `x: str = "a"` | `"a"` | 오류 |
| `x: str \| None` | **오류** | `None` |
| `x: str \| None = None` | `None` | `None` |
| `x: str \| MISSING = MISSING` | `MISSING` | 오류 |

- `to_upper=True`는 `pattern` 검사 **뒤에** 적용된다. `"sale10"`을 대문자로 바꿔 통과시키려면 `before` Validator를 쓴다.
- 기본값은 검사하지 않는다. `qty: int = "abc"`도 그냥 만들어진다. 검사하려면 `Field(validate_default=True)`다.[^fields]
- 돈은 `float` 대신 `Decimal`을 쓴다. JSON으로는 문자열 `"9000.50"`으로 나간다.
- `list[str]`의 항목마다 규칙을 걸려면 `list[Sku]`처럼 **안쪽 타입에** 붙인다.

`EmailStr`, `HttpUrl`, `SecretStr`, `UUID` 같은 준비된 타입도 많다. `SecretStr`은 출력과 로그에서 `**********`로 가려진다.

## Validator: before, after, wrap, model

순서는 단계에서 봤다. 고르는 기준은 이렇다.[^validators]

| mode | 받는 값 | 쓰는 곳 |
|---|---|---|
| `after` (기본) | 타입이 맞춰진 값 | 대부분의 규칙 |
| `before` | 날것. 무엇이든 올 수 있다 | 공백 제거, `"a,b"`를 list로 |
| `wrap` | 날것 + 안쪽 검사 함수 | 검사가 실패했을 때 대신할 값 |
| `plain` | 날것 | 내장 검사를 통째로 대신할 때. 타입 보장이 사라진다 |

```python
class Coupon(BaseModel):
    code: Annotated[str, Field(pattern=r"^[A-Z0-9]{6}$")]
    starts: date
    ends: date

    @field_validator("code", mode="before")
    @classmethod
    def clean(cls, value: Any) -> Any:
        return value.strip().upper() if isinstance(value, str) else value

    @model_validator(mode="after")
    def check_period(self) -> Self:
        if self.ends < self.starts:
            raise ValueError("ends가 starts보다 빠르다")
        return self
```

- **값을 꼭 돌려준다.** `return`을 빠뜨리면 필드가 `None`이 된다.
- 실패는 `ValueError`나 `AssertionError`로 던진다. `TypeError`는 `ValidationError`로 바뀌지 않고 그대로 터진다.[^migration]
- Validator 안에서 DB를 조회하지 않는다. 객체를 만들 때마다 조회가 나가고 `await`도 쓸 수 없다. "재고가 있는가"는 Service의 일이다.
- 바깥 값이 필요하면 `model_validate(data, context={"stock": 3})`로 넘기고 `info.context`에서 읽는다.

## Serialization: model_dump와 model_dump_json

내보낼 때는 `model_dump()`(dict)나 `model_dump_json()`(문자열)을 쓴다.[^serial]

```python
class Product(BaseModel):
    product_id: int
    unit_price: Decimal
    created_at: datetime
    cost: int = Field(default=0, exclude=True)

    @computed_field
    @property
    def label(self) -> str:
        return f"#{self.product_id}"

    @field_serializer("created_at")
    def to_day(self, value: datetime) -> str:
        return value.date().isoformat()

p = Product(product_id=1, unit_price="9000.50", created_at="2026-12-24T09:00:00Z")
print(p.model_dump_json())
```

```text
{"product_id":1,"unit_price":"9000.50","created_at":"2026-12-24","label":"#1"}
```

| 옵션 | 빼는 것 |
|---|---|
| `exclude_unset=True` | 입력에 없던 필드 |
| `exclude_none=True` | 값이 `None`인 필드 |
| `exclude_defaults=True` | 기본값과 같은 필드 |
| `include=`, `exclude=` | 이름으로 고른다 |

- `model_dump()`에는 `datetime`, `Decimal` 객체가 그대로 들어 있다. `json.dumps`에 넣으려면 `model_dump(mode="json")`이다.
- **선언한 타입만큼만 나간다.** 필드가 `user: User`인데 `Admin(User)`를 넣으면 `Admin`에만 있는 `password`는 빠진다. v2가 비밀값이 새는 것을 막으려고 바꾼 동작이다.[^serial]
- 전부 내보내려면 `SerializeAsAny[User]`라고 따로 적어야 한다.

## Alias: 바깥 이름과 안쪽 이름

JavaScript는 `productId`, Python은 `product_id`를 쓴다. **Alias**는 바깥에서 쓰는 이름을 따로 두는 기능이다.[^alias]

```python
class ApiModel(BaseModel):
    model_config = ConfigDict(
        alias_generator=to_camel,
        validate_by_name=True,
        validate_by_alias=True,
    )

class Product(ApiModel):
    product_id: int

Product.model_validate({"productId": 1}).model_dump(by_alias=True)  # {'productId': 1}
```

| 선언 | 읽을 때 | 내보낼 때 |
|---|---|---|
| `alias="A"` | `A` | `A` |
| `validation_alias="A"` | `A` | 원래 이름 |
| `serialization_alias="A"` | 원래 이름 | `A` |
| `AliasChoices("b", "bee")` | 둘 중 있는 것 | — |
| `AliasPath("info", 0)` | `info[0]` | — |

- `alias`를 쓰면 기본은 **alias로만** 받는다. Python 코드에서 `Product(product_id=1)`로도 만들려면 `validate_by_name=True`가 필요하다.
- 내보낼 때는 `by_alias=True`를 줘야 alias가 나온다. FastAPI의 응답은 기본이 `by_alias=True`다.
- `AliasChoices`는 필드 이름을 바꾸는 동안 옛 이름과 새 이름을 함께 받을 때 쓴다.

## Nested Model, Generic, Discriminated Union

Model 안에 Model을 넣으면 안쪽까지 검사한다. 여러 응답이 같은 겉모양을 쓰면 **Generic Model**로 만든다.

```python
class Page[T](BaseModel):
    items: list[T]
    total: int

Page[Item](items=[{"sku": "a", "qty": "2"}], total=1)
```

결제 수단처럼 모양이 여럿이면 Union이다. 그냥 `Card | Bank`로 두면 **smart mode**가 전부 맞춰 보고 가장 잘 맞는 것을 고른다.[^unions] 실패하면 모든 후보의 오류가 쏟아진다. `Field(discriminator=...)`로 **Discriminated Union**을 만들면 하나만 검사한다.

```python
class Card(BaseModel):
    kind: Literal["card"]
    number: str

class Bank(BaseModel):
    kind: Literal["bank"]
    account: str

class Payment(BaseModel):
    method: Card | Bank = Field(discriminator="kind")
```

`{"kind": "card"}`만 보냈을 때의 오류를 견주면 차이가 분명하다.

| | 오류 수 | 내용 |
|---|---|---|
| `Card \| Bank` | 3개 | `Card.number` 없음, `Bank.kind` 틀림, `Bank.account` 없음 |
| `discriminator="kind"` | 1개 | `card.number` 없음 |

- 더 빠르고, OpenAPI 문서에도 `discriminator`가 적혀 Client 코드가 깔끔하게 생성된다.[^unions]
- 기본 타입 Union인 `int | str`은 정확히 맞는 타입을 먼저 고른다. `"1"`은 `str`로 남는다.
- 서로를 가리키는 Model은 타입을 따옴표로 적는다: `children: list["Category"] = []`.

## ValidationError 다루기

`ValidationError`는 오류를 모두 모은 것이다. 화면에 보일 때는 문자열을 자르지 말고 `errors()`를 쓴다.[^errors]

```python
try:
    Cart.model_validate(data)
except ValidationError as e:
    for error in e.errors(include_url=False):
        print(error["loc"], error["type"])
```

```text
('items', 1, 'qty') greater_than
('items', 2, 'sku') missing
('items', 2, 'qty') int_parsing
```

| 키 | 뜻 | 쓰는 곳 |
|---|---|---|
| `loc` | 위치. `items`의 두 번째, `qty` | 화면에서 어느 칸을 빨갛게 할지 |
| `type` | 오류의 종류 | **코드에서 분기할 때** |
| `msg` | 사람이 읽는 문장 | 개발자 로그 |
| `input` | 들어온 값 | 디버깅 |

- `msg`는 버전이 오르면 바뀔 수 있다. 바뀌지 않는다고 약속한 것은 `type`이다.[^policy] 한국어 문구도 `type`으로 바꿔 만든다.
- `input`에 비밀번호가 들어갈 수 있다. 로그에는 `errors(include_input=False)`를 쓰거나 `hide_input_in_errors=True`를 켠다. 이 설정은 오류 문자열에만 적용된다.
- 테스트에서도 문장 대신 `e.errors()[0]["type"]`을 확인한다.

## TypeAdapter와 validate_call

최상위가 list인 JSON처럼 **Model이 아닌 타입**은 `TypeAdapter`로 검사한다.[^adapter]

```python
items_adapter = TypeAdapter(list[Item])   # 모듈에서 한 번만 만든다

items = items_adapter.validate_json('[{"sku": "a", "qty": 1}]')
items_adapter.dump_json(items)            # b'[{"sku":"a","qty":1}]'
```

만들 때마다 검사기를 새로 조립하므로 함수 안에서 만들지 않는다. 직접 재면 다시 쓸 때 0.5µs, 매번 만들 때 20µs였다.

`@validate_call`은 함수의 인자를 검사한다.

```python
@validate_call
def buy(qty: Annotated[int, Field(gt=0)]) -> int:
    return qty

buy("3")   # 3
buy(0)     # ValidationError: greater_than
```

| 도구 | 쓰는 곳 |
|---|---|
| `BaseModel` | 이름 있는 객체 |
| `TypeAdapter` | `list[Item]`, `dict[str, int]`, Union, dataclass, TypedDict |
| `RootModel` | list에 Method와 이름을 붙이고 싶을 때 |
| `@validate_call` | 스크립트, 작업 큐의 함수처럼 밖에서 인자가 오는 함수 |

`validate_call`을 안쪽 함수마다 붙이지는 않는다. 부를 때마다 검사 비용이 든다.

## JSON Schema와 Structured Output

`model_json_schema()`는 Model을 **JSON Schema**로 바꾼다. FastAPI의 OpenAPI 문서와 LLM의 Structured Output이 모두 이것을 쓴다.[^schema]

```python
class Review(BaseModel):
    """상품 후기에서 뽑은 정보"""
    sentiment: Literal["positive", "negative", "neutral"] = Field(description="전체 감정")
    score: int = Field(ge=1, le=5)
    reasons: list[str]
```

```text
"sentiment": {"description": "전체 감정", "enum": ["positive", "negative", "neutral"], "type": "string"}
"score":     {"maximum": 5, "minimum": 1, "type": "integer"}
"required":  ["sentiment", "score", "reasons"]
(줄인 예시)
```

docstring과 `description`이 Schema에 들어가므로 LLM에게는 이것이 곧 지시문이다.

| LLM의 답 | 결과 | 대응 |
|---|---|---|
| `"score": 7` | `less_than_equal` | 오류를 붙여 다시 묻는다 |
| 앞뒤에 ```` ```json ```` 이 붙음 | `json_invalid` | JSON만 내는 모드를 켠다 |
| 중간에 잘림 | `json_invalid` | 출력 길이 한도를 올린다. 다시 물어도 또 잘린다 |

- Streaming 중에 미리 보여 주려면 `pydantic_core.from_json(text, allow_partial=True)`로 덜 온 JSON을 읽는다.[^json]
- LLM 서비스마다 지원하는 Schema 범위가 다르다. 보내기 전에 확인하고, 받은 뒤에는 Pydantic으로 다시 검사한다. 부르는 방법은 [OpenAI API](openai-api.md)에서 다룬다.

## pydantic-settings: 환경 변수와 설정

v2에서 `BaseSettings`는 별도 패키지다. 설정이 빠졌을 때 **앱이 켜질 때** 실패하게 만드는 것이 목적이다.[^settings]

```python
class Database(BaseModel):
    host: str
    port: int = 5432

class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_prefix="SHOP_", env_nested_delimiter="__", env_file=".env", extra="ignore",
    )
    db: Database
    page_size: int = 20
    api_key: SecretStr
```

```text
환경 변수  SHOP_DB__HOST=db.local  SHOP_PAGE_SIZE=50
.env      SHOP_API_KEY=k-123      SHOP_PAGE_SIZE=30
결과      db=Database(host='db.local', port=5432) page_size=50 api_key=SecretStr('**********')
```

이기는 순서는 이렇다.

1. 생성자에 직접 준 값
2. 환경 변수
3. `.env` 파일
4. Secret 디렉터리의 파일
5. 필드 기본값

- **이름을 틀린 환경 변수는 조용히 무시된다.** `SHOP_PAGESIZE`는 오류 없이 버려지고 기본값이 쓰인다. 꼭 필요한 값에는 기본값을 두지 않는다.[^settings]
- `.env`는 반대다. 기본 `extra="forbid"`라 모르는 이름이 있으면 오류가 난다. 다른 도구와 함께 쓰는 파일이면 `extra="ignore"`로 둔다.
- `PYDANTIC_SETTINGS_DEBUG=1`로 값이 어디서 왔는지 로그로 볼 수 있다.

## ORM 연결과 dataclass, TypedDict 비교

ORM 객체를 응답으로 바꿀 때는 `from_attributes=True`를 켠다. dict의 키 대신 객체의 속성을 읽는다.[^models]

```python
class MemberOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str

MemberOut.model_validate(row)
```

설정이 없으면 `model_type` 오류가 난다. 조심할 것은 **Lazy Loading**이다. 응답 Model에 `orders: list[OrderOut]`이 있으면 Pydantic이 `row.orders`를 읽는 순간 쿼리가 나간다. 목록이면 N+1이 되고, 비동기 세션이면 오류가 난다. [SQLAlchemy](sqlalchemy.md)에서 다룬다.

| | 실행 중 검사 | 만드는 비용 | 어울리는 곳 |
|---|---|---|---|
| `BaseModel` | 한다 | 가장 크다 | API, 설정, LLM 출력 |
| `pydantic.dataclasses.dataclass` | 한다 | 크다 | 이미 있는 dataclass에 검사 붙이기[^dataclass] |
| 표준 `dataclass` | 안 한다 | 작다 | 안쪽 업무 객체 |
| `TypedDict` | 안 한다(`TypeAdapter`로는 가능) | dict와 같다 | dict를 그대로 다루는 코드 |
| ORM Model | 안 한다 | 크다 | DB row |

DB Model과 API Model을 하나로 합치면 컬럼을 추가하는 순간 API에 새 나간다. 귀찮아도 나눈다.

## 성능

대부분 Pydantic은 병목이 아니다. DB와 네트워크를 먼저 본다.[^perf] 큰 JSON을 많이 받는 곳이라면 이 순서로 줄인다.

| 할 일 | 이유 |
|---|---|
| `model_validate_json(raw)` | `json.loads` 뒤 `model_validate`보다 dict를 만드는 단계가 준다 |
| `TypeAdapter`를 모듈에서 한 번 | 검사기를 다시 조립하지 않는다 |
| Discriminated Union | 후보를 다 맞춰 보지 않는다 |
| `Sequence` 대신 `list` | 확인할 종류가 준다 |
| `wrap` Validator 줄이기 | Rust와 Python을 오가는 비용이 든다 |

```text
항목 1,000개짜리 JSON 하나 (노트북에서 잰 값)
model_validate_json            0.31 ms
json.loads + model_validate    0.52 ms
json.loads만                   0.27 ms
```

- 숫자는 기기와 버전에 따라 다르다. 비율만 본다.
- 이미 검사한 객체를 다시 dict로 바꿔 또 검사하지 않는다. FastAPI에서 Service와 Router가 같은 값을 여러 번 검사하는 코드가 흔하다.
- 검사는 CPU를 쓴다. 수십 MB JSON을 `async def` 안에서 검사하면 Event Loop가 그동안 멈춘다.

## v1에서 v2로 Migration

v2(2023년)는 안쪽을 Rust로 새로 썼고 이름과 동작이 바뀌었다. 자동으로 고쳐 주는 도구는 `bump-pydantic`이다.[^migration]

| v1 | v2 |
|---|---|
| `.dict()`, `.json()` | `.model_dump()`, `.model_dump_json()` |
| `parse_obj()`, `parse_raw()` | `model_validate()`, `model_validate_json()` |
| `from_orm()`, `orm_mode` | `model_validate()`, `from_attributes` |
| `@validator`, `@root_validator` | `@field_validator`, `@model_validator` |
| `class Config:` | `model_config = ConfigDict(...)` |
| `Field(regex=, min_items=)` | `Field(pattern=, min_length=)` |
| `update_forward_refs()` | `model_rebuild()` |
| `pydantic.BaseSettings` | `pydantic_settings.BaseSettings` |

이름보다 **조용히 바뀐 동작**이 더 위험하다.

1. `Optional[str]`만 적으면 v1은 기본값이 `None`이었다. v2는 **필수**다.
2. 숫자를 `str` 필드에 넣으면 v1은 바꿔 줬다. v2는 오류다. 급하면 `coerce_numbers_to_str=True`로 되돌린다.
3. 하위 클래스의 추가 필드는 응답에서 빠진다.

한 번에 못 옮기면 `from pydantic.v1 import BaseModel`로 옛 코드를 남긴다. v1과 v2 Model을 서로 안에 넣을 수는 없으니 파일 단위가 아니라 **서로 물린 Model 묶음 단위**로 옮긴다.

## 더 깊이

- **Custom Type**: 내가 만든 클래스에 검사 방법을 가르친다. [공식 문서](https://pydantic.dev/docs/validation/latest/concepts/types/)
- **Dynamic Model**: `create_model()`로 실행 중에 Model을 만든다. [공식 문서](https://pydantic.dev/docs/validation/latest/examples/dynamic_models/)
- **Forward Annotation과 순환 참조**: 서로를 가리키는 Model. [공식 문서](https://pydantic.dev/docs/validation/latest/concepts/forward_annotations/)
- **Experimental 기능**: Pipeline API, Partial Validation. 예고 없이 바뀔 수 있다. [공식 문서](https://pydantic.dev/docs/validation/latest/concepts/experimental/)
- **Settings의 CLI 지원**: 설정 Model로 명령줄 도구를 만든다. [공식 문서](https://pydantic.dev/docs/validation/latest/concepts/pydantic_settings/)
- **Code Generation**: JSON Schema나 OpenAPI에서 Model 코드를 만든다. [공식 문서](https://pydantic.dev/docs/validation/latest/integrations/dev-tools/datamodel_code_generator/)
- **Mypy Plugin**: 생성자 인자까지 정적으로 확인한다. [공식 문서](https://pydantic.dev/docs/validation/latest/integrations/dev-tools/mypy/)

# 면접 질문

## Type Hint가 있는데 왜 Pydantic이 필요한가요?

Type Hint는 실행할 때 검사하지 않는다. mypy가 보는 것은 내 코드 안의 흐름이고, 네트워크로 들어온 JSON은 실행 중에야 생긴다.

Pydantic은 그 경계에서 값을 검사하고 타입을 맞춘 객체를 돌려준다. 보장하는 것은 입력이 아니라 결과의 타입이다.[^models] 그래서 안쪽 코드는 Type Hint를 믿을 수 있고, mypy의 검사도 비로소 의미가 생긴다.

## "1"이 1로 바뀌는 것은 좋은 동작인가요?

들어오는 곳에 따라 다르다. Query Parameter, 폼, 환경 변수는 원래 모두 문자열이라 필요하다. 서버끼리 주고받는 JSON에서는 보내는 쪽의 버그를 숨긴다. `True`도 수량 `1`이 된다.[^conv]

그래서 기본은 lax mode로 두고 돈, 수량, 권한처럼 틀리면 안 되는 필드에 strict mode를 건다. 이미 도는 API에 켤 때는 되던 요청이 실패할 수 있으니 먼저 로그로 얼마나 걸리는지 본다.

## PATCH API에서 null과 "안 보냄"을 어떻게 구별하나요?

`model_fields_set`에 실제로 온 필드 이름이 남는다. `model_dump(exclude_unset=True)`로 보낸 것만 꺼내 그 필드만 고친다. `exclude_none`을 쓰면 값을 지우라는 `null`까지 사라지므로 틀린 방법이다.[^serial]

`null`을 받으면 안 되는 필드도 있다. v2.14부터는 `nickname: str | MISSING = MISSING`으로 적으면 안 보내는 것은 되고 `null`은 거절된다.[^types]

## LLM이 만든 JSON은 어떻게 믿고 쓰나요?

먼저 Model에서 JSON Schema를 뽑아 LLM에 넘겨 형식을 맞추게 한다. 돌아온 글자는 `model_validate_json()`으로 검사한다. 실패하면 오류 내용을 붙여 정해진 횟수만 다시 묻고, 그래도 안 되면 실패로 처리한다.

형식 검사는 사실 확인이 아니다. 답에 나온 상품 번호가 실제로 있는지, 권한이 있는 데이터인지는 코드로 확인한다. 잘린 답은 다시 물어도 또 잘리므로 출력 길이부터 본다.

## before Validator와 after Validator는 언제 쓰나요?

기본은 `after`다. 타입이 이미 맞춰진 값을 받으므로 짧고 안전하다. `before`는 공백 제거나 `"a,b"`를 list로 바꾸는 것처럼 **변환 전에** 손봐야 할 때만 쓴다. 무엇이 올지 모르므로 타입부터 확인한다.[^validators]

필드 둘을 견주면 `model_validator(mode="after")`다. DB 조회가 필요한 규칙은 Validator에 넣지 않고 Service에서 한다. 객체를 만드는 일이 네트워크에 묶이면 테스트도 어렵다.

# 최신 동향

- **MISSING 정식 기능**: 2026년 10월의 2.14에서 `from pydantic import MISSING`이 정식이 됐다. 2.12에서 실험 기능으로 들어온 것이다.[^v214]
- **Python 3.15 지원**: 2.14가 `lazy import`와 `TypeForm`을 지원하고 Python 3.9를 뺐다. 서로를 가리키는 Model을 다른 파일에 두기 쉬워졌다.[^v214]
- **pydantic-core가 한 저장소로**: 2026년 4월의 2.13부터 Rust 코드가 본체 저장소에 합쳐졌다. v3에서는 별도 패키지로 내지 않을 계획이다.[^policy]
- **v3 예고**: v2에서 deprecated된 것은 v3에서야 지운다. v1에서 v2만큼 큰 변화는 다시 없다고 밝혔다.[^policy] `.dict()` 같은 옛 이름을 지금 정리해 두면 v3가 쉬워진다. (추론)

# 이어지는 레슨

## 먼저

- [Python](python.md): Type Hint가 실행 중에 검사되지 않는 이유

## 다음

- [FastAPI](fastapi.md): Model 하나에서 422 응답과 OpenAPI 문서가 나오는 곳
- [SQLAlchemy](sqlalchemy.md): `from_attributes`가 읽는 ORM 객체와 Lazy Loading
- [OpenAI API](openai-api.md): Structured Output을 실제로 요청하는 방법
- [LangChain](langchain.md): Model로 LLM의 출력을 받는 틀

[^models]: Pydantic: Models
[^arch]: Pydantic: Architecture
[^fields]: Pydantic: Fields
[^types]: Pydantic: Types
[^validators]: Pydantic: Validators
[^strict]: Pydantic: Strict Mode
[^conv]: Pydantic: Conversion Table
[^serial]: Pydantic: Serialization
[^alias]: Pydantic: Alias
[^unions]: Pydantic: Unions
[^errors]: Pydantic: Error Handling
[^config]: Pydantic: Configuration
[^adapter]: Pydantic: Type Adapter
[^schema]: Pydantic: JSON Schema
[^json]: Pydantic: JSON
[^settings]: Pydantic: Settings Management
[^dataclass]: Pydantic: Dataclasses
[^perf]: Pydantic: Performance tips
[^migration]: Pydantic: Migration Guide
[^policy]: Pydantic: Version Policy
[^changelog]: Pydantic: Changelog
[^fastapi]: FastAPI: Handling Errors
[^v214]: Pydantic: v2.14 release
