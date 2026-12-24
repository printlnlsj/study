---
type: Entity
title: Apache Superset
description: SQL로 답할 수 있는 질문을 chart와 dashboard로 만드는 오픈 소스 BI 도구. dataset이 SQL이 되는 과정, cache와 Celery, Row Level Security, guest token 임베딩까지.
tags: [bi, dashboard, sql, security]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: superset.lesson.json
sources:
  - id: arch
    resource: https://superset.apache.org/admin-docs/6.1.0/installation/architecture
    title: "Superset: Architecture"
  - id: conf
    resource: https://superset.apache.org/admin-docs/6.1.0/configuration/configuring-superset
    title: "Superset: Configuring Superset"
  - id: config
    resource: https://github.com/apache/superset/blob/6.1.0/superset/config.py
    title: "Superset 6.1.0: config.py"
  - id: build
    resource: https://superset.apache.org/admin-docs/6.1.0/installation/docker-builds
    title: "Superset: Docker builds"
  - id: methods
    resource: https://superset.apache.org/admin-docs/6.1.0/installation/installation-methods
    title: "Superset: Installation methods"
  - id: cache
    resource: https://superset.apache.org/admin-docs/6.1.0/configuration/cache
    title: "Superset: Caching"
  - id: celery
    resource: https://superset.apache.org/admin-docs/6.1.0/configuration/async-queries-celery
    title: "Superset: Async Queries via Celery"
  - id: sec
    resource: https://superset.apache.org/admin-docs/6.1.0/security/
    title: "Superset: Security Configurations"
  - id: harden
    resource: https://superset.apache.org/admin-docs/6.1.0/security/securing_superset
    title: "Superset: Securing for Production"
  - id: cves
    resource: https://superset.apache.org/admin-docs/6.1.0/security/cves
    title: "Superset: CVEs fixed by release"
  - id: jinja
    resource: https://superset.apache.org/admin-docs/6.1.0/configuration/sql-templating
    title: "Superset: SQL Templating"
  - id: net
    resource: https://superset.apache.org/admin-docs/6.1.0/configuration/networking-settings
    title: "Superset: Network and Security Settings"
  - id: embed
    resource: https://superset.apache.org/user-docs/6.1.0/using-superset/embedding
    title: "Superset: Embedding"
  - id: alerts
    resource: https://superset.apache.org/admin-docs/6.1.0/configuration/alerts-reports
    title: "Superset: Alerts and Reports"
  - id: impexp
    resource: https://superset.apache.org/admin-docs/6.1.0/configuration/importing-exporting-datasources
    title: "Superset: Importing and Exporting"
  - id: upg
    resource: https://superset.apache.org/admin-docs/6.1.0/installation/upgrading-superset
    title: "Superset: Upgrading"
  - id: tz
    resource: https://superset.apache.org/admin-docs/6.1.0/configuration/timezones
    title: "Superset: Timezones"
  - id: flags
    resource: https://superset.apache.org/admin-docs/6.1.0/configuration/feature-flags
    title: "Superset: Feature Flags"
  - id: mcp
    resource: https://superset.apache.org/admin-docs/6.1.0/configuration/mcp-server
    title: "Superset: MCP Server"
  - id: faq
    resource: https://superset.apache.org/user-docs/6.1.0/faq
    title: "Superset: FAQ"
  - id: howto
    resource: https://superset.apache.org/developer-docs/6.1.0/contributing/howtos
    title: "Superset: Development How-tos"
  - id: updating7
    resource: https://github.com/apache/superset/blob/7.0.0rc3/UPDATING.md
    title: "Superset 7.0.0rc3: UPDATING"
  - id: rel
    resource: https://github.com/apache/superset/releases
    title: "Superset: Releases"
  - id: pypi
    resource: https://pypi.org/project/apache-superset/
    title: "PyPI: apache-superset"
  - id: mbperm
    resource: https://www.metabase.com/docs/latest/permissions/row-and-column-security
    title: "Metabase: Row and column security"
  - id: lookml
    resource: https://docs.cloud.google.com/looker/docs/what-is-lookml
    title: "Looker: Introduction to LookML"
  - id: tabext
    resource: https://help.tableau.com/current/pro/desktop/en-us/extracting_data.htm
    title: "Tableau: Extract Your Data"
---

# 한 줄 정의

Apache Superset은 DB에 연결해 dataset과 metric을 정의해 두면 화면에서 고른 조건을 SQL로 바꿔 chart와 dashboard로 보여 주는 오픈 소스 BI 도구다.

# 핵심 용어

- **BI(Business Intelligence)**: 쌓인 데이터를 집계해 의사 결정에 쓰는 일과 그 도구.
- **dataset**: chart가 읽는 대상. table·view를 가리키는 physical과 SQL로 정의한 virtual이 있다.
- **metric**: 이름을 붙인 집계식. `SUM(amount)` 같은 SQL이다.
- **semantic layer**: 물리 table과 사용자 사이에서 지표와 컬럼의 뜻을 정해 두는 층.
- **metadata DB**: chart, dashboard, 사용자, 권한을 저장하는 Superset 자신의 DB.
- **SQL Lab**: SQL을 직접 쓰고 실행하는 화면.
- **Row Level Security(RLS)**: role과 dataset에 걸어 둔 조건을 `WHERE`에 더하는 기능.
- **guest token**: 계정 없는 사용자가 임베딩한 dashboard를 볼 때 쓰는 짧은 JWT.
- **feature flag**: 기능을 켜고 끄는 설정. `FEATURE_FLAGS`에 적는다.

# 외워둘 숫자

- chart 데이터 cache의 기본값: `NullCache`, 즉 꺼져 있다[^config]
- `CACHE_DEFAULT_TIMEOUT`: 기본 1일[^config]
- `GUEST_TOKEN_JWT_EXP_SECONDS`: 기본 300초[^config]
- `ROW_LIMIT` 50,000, SQL Lab 기본 limit 1,000, `SQL_MAX_ROW` 100,000[^config]
- `SQLLAB_TIMEOUT` 30초, async는 `SQLLAB_ASYNC_TIME_LIMIT_SEC` 6시간[^config]
- session 만료 시간: 기본 31일. 운영에서는 8시간 같은 짧은 값을 권한다[^harden]
- 확인한 버전: 6.1.0 (2026-05-13)[^pypi]

# 전체 정리

## 시작하기: 설치와 Architecture

처음 보는 용도라면 Docker Compose가 빠르다. 다만 공식 문서는 운영에는 Kubernetes(Helm)를 권한다.[^methods] 운영 이미지는 공식 이미지에 **driver를 더해** 직접 만든다. 6.1.0의 기본 이미지에는 DB driver가 하나도 없다. metadata DB용도 없다.[^build]

```dockerfile
FROM apache/superset:6.1.0
USER root
RUN . /app/.venv/bin/activate && uv pip install psycopg2-binary
COPY --chown=superset superset_config.py /app/pythonpath/
USER superset
```

컨테이너 안에서 처음 한 번 실행할 명령이다.

```bash
superset db upgrade          # metadata DB의 table을 만든다
superset fab create-admin    # 관리자 계정
superset init                # 기본 role과 권한을 맞춘다
```

- `latest` 태그를 쓰지 않는다. 재시작이 업그레이드가 되면 migration이 맞지 않는다.
- driver는 `/app/.venv`에 넣는다. 시스템 Python에 설치하면 Superset이 찾지 못한다.
- `examples` 데이터는 운영에 올리지 않는다.
- 상태 확인 endpoint는 `/health`다. 살아 있으면 `OK`를 돌려준다.[^conf]

띄울 부품은 여섯이다. 단계에서 본 부품을 한 표로 정리한다.[^arch]

| 부품 | 하는 일 | 없으면 |
|---|---|---|
| web (Flask, Gunicorn) | 화면, API, SQL 생성 | 아무것도 안 된다 |
| metadata DB | chart·dashboard·사용자·권한 | 시작하지 못한다 |
| Redis | cache, Celery broker | cache와 async가 없다 |
| Celery worker | async query, report, thumbnail | SQL Lab이 동기로만 돈다 |
| Celery beat | 예약 실행 | alert와 report가 없다 |
| 분석할 DB | 실제 데이터 | chart가 비어 있다 |

metadata DB의 기본값은 SQLite다. 운영에서는 **PostgreSQL이나 MySQL**로 바꾼다.[^conf] web과 worker가 여러 대면 SQLite 파일을 함께 쓸 수 없다.

worker와 web은 **같은 이미지와 같은 설정**을 쓴다. 한쪽에만 driver나 `SECRET_KEY`가 있으면 "SQL Lab에서만 실패"하는 문제가 생긴다. beat는 **하나만** 띄운다. 둘이면 같은 report가 두 번 나간다.[^celery]

## superset_config.py: SECRET_KEY, 한글, feature flag

설정은 Python 파일이다. `config.py`를 고치지 않고 `superset_config.py`에 바꿀 값만 적는다. `PYTHONPATH`에 두거나 `SUPERSET_CONFIG_PATH`로 가리킨다.[^conf]

```python
import os

SECRET_KEY = os.environ["SUPERSET_SECRET_KEY"]
SQLALCHEMY_DATABASE_URI = os.environ["SUPERSET_METADATA_URI"]
ROW_LIMIT = 5000
FEATURE_FLAGS = {"DASHBOARD_RBAC": True}
```

`SECRET_KEY`는 두 가지에 쓰인다. **session cookie의 서명**과 metadata DB에 저장한 **DB 비밀번호의 암호화**다.[^harden] 기본값이면 시작을 거부한다.

```text
Refusing to start due to insecure SECRET_KEY
```

키가 새면 공격자가 관리자 cookie를 만들 수 있다. 키를 잃으면 저장한 DB 비밀번호를 풀지 못한다. 다른 키로 켜 보니 `ValueError: Invalid decryption key`가 났다.

교체는 `PREVIOUS_SECRET_KEY`에 옛 키를 적고 `superset re-encrypt-secrets`를 실행하는 것이 공식 절차다.[^conf] 그런데 직접 돌린 **6.1.0에서는 `All tables processed`만 찍히고 비밀번호가 다시 암호화되지 않았다**. 새 키로는 연결 정보를 풀 수 없었다. 먼저 백업하고, 테스트 환경에서 새 키로 DB 연결이 되는지 확인한 뒤에 바꾼다.

**한글 화면**도 설정으로 켠다. 화면 언어를 고르는 메뉴는 기본으로 없다. `config.py`가 번역이 부족하다는 이유로 `LANGUAGES = {}`로 비워 두었다.[^config]

```python
BABEL_DEFAULT_LOCALE = "ko"
LANGUAGES = {
    "ko": {"flag": "kr", "name": "Korean"},
    "en": {"flag": "us", "name": "English"},
}
```

설정만으로는 부족하다. 6.1.0 공식 이미지에는 번역 원본(`messages.po`)만 있고 build한 파일이 없었다. 이미지를 `BUILD_TRANSLATIONS=true`로 직접 build해야 한다.[^build] 번역률도 낮다. 6.1.0의 한국어는 4,598개 문구 가운데 1,604개, **약 35%**만 번역돼 있다. 섞여 나오는 것이 싫으면 영어로 두고 dataset의 label만 한글로 쓴다.

자주 켜는 flag다. 상태는 6.1.0의 `config.py` 기준이다.[^config]

| flag | 기본 | 상태 |
|---|---|---|
| `EMBEDDED_SUPERSET` | 꺼짐 | stable |
| `DASHBOARD_RBAC` | 꺼짐 | stable |
| `ENABLE_TEMPLATE_PROCESSING` | 꺼짐 | stable. 보안을 이해하고 켠다 |
| `ALERT_REPORTS` | 꺼짐 | testing |
| `GLOBAL_ASYNC_QUERIES` | 꺼짐 | testing |
| `RLS_IN_SQLLAB` | 꺼짐 | testing |

flag는 버전마다 생기고 사라진다. 목록은 공식 문서에서 확인한다.[^flags]

## DB 연결

SQLAlchemy URI로 연결한다. 지원하는 DB는 driver만 설치하면 된다.

| DB | driver | URI |
|---|---|---|
| PostgreSQL | `psycopg2-binary` | `postgresql://user:pw@host/db` |
| MySQL | `mysqlclient` | `mysql://user:pw@host/db` |
| BigQuery | `sqlalchemy-bigquery` | `bigquery://project` |
| SQL Server | `pymssql` | `mssql+pymssql://user:pw@host/db` |

- **읽기 전용 계정**을 따로 만든다. 필요한 schema에만 `SELECT`를 준다.
- 운영 DB에 직접 붙이지 않는다. 분석 SQL은 길고 무겁다. replica나 분석용 DB를 쓴다.
- `Allow DML`은 끈다. 기본도 꺼져 있다. SQL Lab에서 `UPDATE`를 실행하니 `This database does not allow for DDL/DML`로 막혔다. 이것도 parser의 판단이므로 DB 권한이 마지막 방어다.
- `Impersonate logged in user`는 로그인한 사용자의 이름으로 DB에 접속한다. DB의 권한을 그대로 쓰고 싶을 때 켠다. 지원하는 DB가 정해져 있다.
- BigQuery처럼 스캔한 만큼 돈을 내는 DB는 dashboard를 여는 것이 비용이다. [BigQuery](bigquery.md)의 partition filter와 cache를 함께 쓴다.

## Dataset과 Semantic Layer

physical과 virtual의 차이는 단계에서 다뤘다. dataset에는 이런 것을 정의한다.

| 항목 | 예 | 쓰임 |
|---|---|---|
| metric | `SUM(amount) FILTER (WHERE status = 'PAID')` | 여러 chart가 함께 쓴다 |
| calculated column | `CASE WHEN amount >= 50000 THEN '고액' ELSE '일반' END` | row 단위 계산 |
| main datetime column | `ordered_at` | 기간 filter의 기준 |
| certified | 확인한 사람과 설명 | 공식 지표 표시 |
| cache timeout | 300 | dataset마다 다르게 |

- 비율은 metric 안에서 나눈다. `SUM(a) / NULLIF(SUM(b), 0)`처럼 쓴다. 지역별 비율을 다시 평균 내면 틀린다.
- 한 dataset에서 여러 dataset을 JOIN하는 기능은 없다. 필요하면 view나 virtual dataset을 쓴다.[^faq]
- 정의가 화면에만 있으면 누가 언제 바꿨는지 모른다. **공식 지표는 DB의 view나 dbt 모델**로 두고 Superset에는 얇은 dataset을 둔다.
- **시간대**: DB와 Superset backend를 모두 UTC로 맞추는 것이 권장이다.[^tz] 한국 날짜로 집계하려면 DB의 view에서 `Asia/Seoul`로 바꾼 컬럼을 만든다. 안 그러면 "하루"가 오전 9시에 시작한다.

## Chart와 Dashboard Filter

chart는 Explore 화면에서 만든다. dataset, chart 종류, metric, dimension, 기간을 고르면 SQL이 만들어진다. **View query**로 SQL을 볼 수 있다. 숫자가 이상하면 여기부터 본다.

| filter | 하는 일 | 조심할 것 |
|---|---|---|
| native filter | dashboard 전체에 값·기간 filter | 적용할 chart의 범위를 정한다 |
| cross-filter | chart를 누르면 다른 chart가 걸러진다 | 컬럼 이름이 같아야 통한다 |
| drill by / drill to detail | 더 나눠 보거나 원본 row 보기 | 원본 row에 개인정보가 있는지 |

- 기간 filter는 **기본값을 준다**. 비워 두면 처음 열 때 전체 기간을 읽는다.
- 값 filter의 목록도 SQL로 만든다. 종류가 수십만 개인 컬럼에 걸면 느리다. 앞의 filter로 줄어들게 묶는다.
- `row limit`에 걸리면 합계가 조용히 작아진다. 합계는 DB에서 집계하고, 원본 row를 받아 더하지 않는다.
- dashboard 하나에 chart를 20개 넘게 두지 않는다. 탭으로 나누면 열린 탭의 chart만 불러온다.

chart 자체의 문법이 궁금하면 [ECharts](echarts.md)를 본다. Superset의 chart 대부분이 그 위에 있다.

## Cache와 Async query 설정

원리는 단계에서 다뤘다. cache는 네 가지이고 용도가 다르다.[^cache]

| 설정 | 담는 것 | 기본값 |
|---|---|---|
| `DATA_CACHE_CONFIG` | chart의 결과 | 꺼짐 |
| `CACHE_CONFIG` | table·컬럼 같은 metadata | 꺼짐 |
| `FILTER_STATE_CACHE_CONFIG` | dashboard의 filter 상태 | metadata DB에 저장 |
| `EXPLORE_FORM_DATA_CACHE_CONFIG` | 편집 중인 chart | metadata DB에 저장 |

```python
class CeleryConfig:
    broker_url = "redis://redis:6379/0"
    result_backend = "redis://redis:6379/0"
    imports = ("superset.sql_lab", "superset.tasks.scheduler")

CELERY_CONFIG = CeleryConfig

from flask_caching.backends.rediscache import RedisCache
RESULTS_BACKEND = RedisCache(host="redis", port=6379, key_prefix="superset_results")
```

- worker를 띄웠는데 여전히 동기로 돈다면 database 설정의 **Asynchronous query execution**을 확인한다. 켜야 한다.[^celery]
- cache를 켜면 Redis가 **필수 부품**이 된다. Redis가 죽으면 조용히 넘어가지 않고 실패한다.[^cache]
- dashboard의 chart를 async로 받는 것은 다른 기능이다. `GLOBAL_ASYNC_QUERIES`이고 기본은 꺼져 있다. 7.0에서 구조가 바뀌므로 지금 새로 붙인다면 버전을 확인한다.[^updating7]
- 아침에 몰린다면 **cache warmup**으로 미리 채운다.

## Role과 권한

기본 role에 데이터 권한을 담은 role을 **더하는** 방식이다. 기본 role은 고치지 않는다. `superset init`이 원래 값으로 되돌린다.[^sec]

| role | 할 수 있는 것 |
|---|---|
| Admin | 전부. 신뢰하는 소수만 |
| Alpha | 모든 데이터 보기, dataset 만들기 |
| Gamma | 허락받은 dataset의 chart 보기와 만들기 |
| sql_lab | SQL Lab. Gamma에 더해 준다 |
| Public | 로그인하지 않은 사람 |

직접 확인한 결과다. 사용자 role은 `Gamma` + `SellerSeoul`(dataset 권한과 RLS)이다.

| 경로 | RLS |
|---|---|
| chart (physical dataset) | 적용 |
| chart (virtual dataset) | 적용. 안쪽 table에도 들어간다 |
| SQL Lab, `sql_lab` role 없음 | 403 |
| SQL Lab, `sql_lab` role 있음 | **적용 안 됨** |

- RLS의 **Base** 유형은 적은 role을 **뺀 모두**에게 적용한다. `1 = 0`을 Base로 걸고 관리자만 빼면 "기본은 안 보임"이 된다. role을 빠뜨려도 새지 않는다.[^sec]
- **`DASHBOARD_RBAC`**는 dashboard에 role을 붙인다. dataset 권한 없이도 그 dashboard의 데이터를 볼 수 있게 되므로 이름만 보고 "더 엄격하다"고 오해하지 않는다.[^sec]
- `Database access`는 그 DB의 모든 dataset을 연다. 되도록 dataset 단위로 준다.

role을 설계하는 원칙은 [RBAC](../concepts/rbac.md)에서 다룬다. 운영에서는 자체 비밀번호 대신 OAuth나 LDAP으로 회사 계정과 잇는다.[^harden] SSO의 원리는 [SAML SSO](../concepts/saml-sso.md)에서 다룬다.

## SQL Lab과 Jinja template

SQL Lab은 schema를 보며 SQL을 쓰고, 결과를 virtual dataset으로 저장하는 화면이다. 위험한 함수는 `DISALLOWED_SQL_FUNCTIONS`가 막는다. PostgreSQL의 `pg_sleep`, `pg_read_file`, `version`이 기본 목록에 있다.[^config]

**Jinja template**은 dataset의 SQL에 filter 값이나 사용자 이름을 넣는 기능이다. 기본은 꺼져 있다. 서버에서 template을 실행하므로 dataset을 고칠 수 있는 사람을 **전부 믿을 때만** 켠다.[^jinja]

값을 넣는 방법에 따라 SQL Injection이 된다. filter 값으로 `서울' OR '1'='1`을 보내고 만들어진 SQL을 봤다.

```sql
-- LIKE '{{ f.get('val') }}'  값을 그대로 붙였다
region LIKE '서울' OR '1'='1'

-- IN {{ filter_values('region')|where_in }}
region IN ('서울', '서울'' OR ''1''=''1')
```

위쪽은 조건이 참이 되어 모든 row가 나온다. 아래쪽은 따옴표가 escape되어 그냥 이상한 이름일 뿐이다.

- 목록은 `|where_in`을 쓴다. 하나짜리 값은 `replace("'", "''")`로 escape한다.
- `url_param()`은 주소창에서 온 값이다. **허용할 값의 목록**과 비교하고 쓴다.
- filter가 비었을 때도 돌아가는 SQL이어야 한다. `{% if filter_values('region') %}…{% endif %}`로 감싼다. 안 그러면 dataset을 저장할 때부터 실패한다.
- `current_username()`은 cache key에 들어간다. 직접 만든 macro는 `cache_key_wrapper()`로 감싸지 않으면 **다른 사람의 결과**가 cache에서 나올 수 있다.

## Embedding

흐름과 구멍은 단계에서 다뤘다. 켜는 순서는 이렇다.

1. `FEATURE_FLAGS = {"EMBEDDED_SUPERSET": True}`
2. `GUEST_TOKEN_JWT_SECRET`을 새 값으로 바꾼다. **기본값은 소스에 공개돼 있다.**
3. dashboard의 **Embed dashboard**에서 Allowed Domains를 적고 UUID를 받는다. 비우면 모든 사이트가 허용된다.[^embed]
4. guest가 쓸 role(`GUEST_ROLE_NAME`)을 만들고 읽기 권한만 준다. 이 role에는 dataset 권한을 주지 않는다. 토큰의 dashboard로만 접근하게 한다.
5. 서버에 토큰을 받아 오는 API를 만든다.

```js
import { embedDashboard } from "@superset-ui/embedded-sdk";

embedDashboard({
  id: "4945fad4-2fbb-43f8-bb5d-162a3e47aa33",
  supersetDomain: "https://bi.example.com",
  mountPoint: document.getElementById("dashboard"),
  fetchGuestToken: () => fetch("/api/bi-token", { method: "POST" }).then((r) => r.json()).then((d) => d.token),
});
```

- 토큰의 JWT는 암호화가 아니라 서명이다. **RLS 조건을 브라우저에서 읽을 수 있다.** 조건에 비밀을 적지 않는다.
- 브라우저가 보내는 요청은 사용자가 고칠 수 있다. Superset이 저장된 chart와 견주는 검사를 하지만 범위는 버전마다 다르다. **보이면 안 되는 컬럼은 임베딩용 dataset에서 뺀다.** chart에 안 그렸다고 숨긴 것이 아니다.
- 로그인 화면째로 iframe에 넣으려면 `SESSION_COOKIE_SAMESITE = "None"`과 `SESSION_COOKIE_SECURE = True`가 필요하다. CSRF 방어가 약해진다.[^harden] guest token 방식을 먼저 본다.

## REST API와 CSRF

화면에서 하는 일은 REST API로도 된다. Swagger 문서가 `/swagger/v1`에 있다. dashboard 배포와 사용자 등록을 자동화할 때 쓴다.

순서는 로그인 → CSRF 토큰 → 요청이다. JWT만 보내면 쓰기 요청이 막힌다.

```text
400 Bad Request: The CSRF token is missing.
```

```python
import requests

s = requests.Session()   # CSRF 토큰은 session cookie와 짝이다
r = s.post(f"{BASE}/api/v1/security/login",
           json={"username": U, "password": P, "provider": "db", "refresh": True})
s.headers["Authorization"] = "Bearer " + r.json()["access_token"]
s.headers["X-CSRFToken"] = s.get(f"{BASE}/api/v1/security/csrf_token/").json()["result"]
s.headers["Referer"] = BASE

s.post(f"{BASE}/api/v1/chart/data", json=payload)
```

`Session`을 쓰지 않고 요청마다 따로 보내면 토큰을 넣어도 실패한다. cookie가 이어지지 않기 때문이다. **`WTF_CSRF_ENABLED = False`로 끄는 답이 많지만 하지 않는다.** 브라우저로 쓰는 모든 관리자가 위험해진다.

자동화 계정은 사람 계정과 나누고 필요한 role만 준다. 사용자와 role을 관리하는 `/security/users/`, `/security/roles/`는 관리자 권한이 필요하다. 목록 API의 `q` 파라미터는 JSON이 아니라 Rison 형식이다.

## Alert, Report, chart plugin

**report**는 정해진 시각에 dashboard를 이미지나 CSV로 보낸다. **alert**는 SQL의 결과가 조건을 넘을 때 보낸다. 기본은 꺼져 있다.[^alerts] 필요한 것이 많다.

| 필요한 것 | 이유 |
|---|---|
| `ALERT_REPORTS` flag | 기능 켜기 |
| Celery beat와 worker | 예약과 실행 |
| headless browser | 화면을 찍는다. worker에만 있으면 된다 |
| `WEBDRIVER_BASEURL` | worker가 web에 접속할 내부 주소 |
| SMTP, Slack 토큰 | 보내기 |

- report는 **만든 사람의 권한**으로 그린다. 받는 사람의 RLS가 적용되지 않는다. 받는 사람이 봐도 되는 내용인지 만든 사람이 책임진다.
- 한글이 네모로 나오면 worker 이미지에 한글 font를 설치한다.
- 1분마다 확인하는 장애 알림에는 Grafana나 metric backend가 맞다. SQL alert는 "어제 주문이 0건" 같은 업무 조건에 쓴다.

없는 chart는 **plugin**으로 만든다. React와 TypeScript로 쓰고 frontend를 다시 build한다.[^howto] 업그레이드 때마다 맞춰야 하므로 먼저 기존 chart의 설정, Handlebars chart, CSS로 되는지 본다. 6.x에는 core를 고치지 않고 기능을 더하는 extension이 들어왔지만, flag의 상태가 development다.[^config]

## 운영: 백업, 업그레이드, 성능, 보안

**백업**할 것은 metadata DB와 `SECRET_KEY`다. 둘이 짝이다. 키 없이 DB만 복원하면 연결 비밀번호를 풀지 못한다.

**환경 사이의 이동**은 export와 import로 한다. dashboard, chart, dataset, database가 YAML로 나오고 UUID로 짝을 맞춘다.[^impexp]

```bash
superset export-dashboards -f dash.zip
```

파일에서 DB 비밀번호는 `XXXXXXXXXX`로 가려진다. 처음 import할 때 다시 넣어야 한다. YAML을 Git에 두면 변경 이력이 남는다.

**업그레이드** 순서는 metadata DB 백업 → 테스트 환경에서 `superset db upgrade`, `superset init` → 주요 dashboard 확인 → 운영이다. 바뀐 점은 `UPDATING.md`에 있다.[^upg] 여러 major를 한 번에 건너뛰지 않는다.

| 느리다 | 확인 |
|---|---|
| chart 하나 | View query의 SQL을 `EXPLAIN`한다. index, partition |
| dashboard 전체 | chart 수, cache hit, DB의 동시 실행 수 |
| 모두가 느림 | Gunicorn worker와 thread 수. 6.1.0 이미지의 기본은 worker 1개, thread 20개다 |
| 60초에 끊김 | Superset, Gunicorn, proxy의 timeout을 함께 본다 |

**보안**은 [의존성 보안](../concepts/dependency-security.md)의 대상이기도 하다. 권한 우회와 SQL Injection CVE가 꾸준히 나온다. 6.0.0에서만 네 건을 고쳤다. PostgreSQL에서 SQL Lab의 읽기 전용을 우회하는 CVE-2026-23984가 그중 하나다.[^cves]

- 인터넷에 직접 열지 않는다. SSO와 HTTPS 뒤에 둔다.
- 기본 관리자 계정을 지우고, session 만료 시간을 줄이고, 서버 쪽 session을 쓴다.[^harden] iframe이나 외부 이미지를 허용할 때는 CSP에 필요한 도메인만 더한다.[^net]
- 비밀 키 세 개(`SECRET_KEY`, guest token, async query)를 모두 바꾼다. 6.1.0이 시작할 때 검사하는 것은 `SECRET_KEY`뿐이다.

## 다른 BI 도구와 비교

| | 강한 곳 | 조심할 것 |
|---|---|---|
| Superset | SQL 중심, 많은 DB, 임베딩과 RLS가 무료 | 운영 부품이 많다. 보안 업데이트 |
| Metabase | 처음 쓰는 사람도 쉽다 | row·column 권한은 유료 플랜[^mbperm] |
| Tableau | 표현이 풍부하다. extract로 빠르다[^tabext] | 사용자마다 비용. extract는 복사본이다 |
| Looker | LookML로 지표를 코드로 관리한다[^lookml] | LookML을 쓰는 사람이 필요하다 |
| Grafana | 시계열과 alert | 업무 데이터 탐색에는 덜 맞는다 |
| [Streamlit](streamlit-plotly.md) | Python으로 자유롭게 | 권한과 관리를 직접 만든다 |

고르는 질문은 세 개다. **누가 만드나**(분석가, 기획자, 개발자), **누가 보나**(내부, 고객), **지표의 정의를 어디서 관리하나**(도구, DB, 코드).

도구를 바꿔도 남는 것은 DB 쪽의 view와 집계 table이다. 지표의 정의를 도구 안에 깊이 넣을수록 옮기기 어렵다. 그래서 어떤 도구를 고르든 정의는 DB나 dbt 쪽에 두는 편이 안전하다.

## 더 깊이

- **지원하는 DB 목록**: driver와 URI 형식. [공식 문서](https://superset.apache.org/user-docs/6.1.0/databases/)
- **MCP server**: AI assistant가 dataset을 찾고 chart를 만든다. 사용자의 권한으로 돈다. [공식 문서](https://superset.apache.org/admin-docs/6.1.0/configuration/mcp-server)
- **Theming**: 색과 logo를 설정으로 바꾼다. [공식 문서](https://superset.apache.org/admin-docs/6.1.0/configuration/theming)
- **Kubernetes 설치**: Helm chart의 값과 worker 구성. [공식 문서](https://superset.apache.org/admin-docs/6.1.0/installation/kubernetes)
- **Extension 개발**: core를 고치지 않고 기능 더하기. [공식 문서](https://superset.apache.org/developer-docs/6.1.0/extensions/overview)
- **Event logging**: 누가 무엇을 봤는지 남기기. [공식 문서](https://superset.apache.org/admin-docs/6.1.0/configuration/event-logging)
- **REST API 전체 목록**: [공식 문서](https://superset.apache.org/developer-docs/6.1.0/api)

# 면접 질문

## Superset은 데이터를 어디에 저장하나요?

분석할 데이터는 저장하지 않는다. chart를 열 때마다 연결한 DB에 SQL을 보낸다. 자기 metadata DB에는 chart와 dashboard의 정의, 사용자, 권한만 있다.

그래서 속도는 DB가 정한다. 느리면 SQL과 집계 table을 고치고, 반복되는 SQL은 Redis cache로 줄인다. cache를 켜면 TTL 동안은 옛 값을 본다.

## dashboard가 느립니다. 어떻게 접근하나요?

먼저 chart 하나가 느린지 전체가 느린지 나눈다. 하나라면 View query로 SQL을 꺼내 `EXPLAIN`한다. virtual dataset의 무거운 JOIN이 흔한 원인이라 집계 table이나 materialized view로 옮긴다.

전체가 느리면 SQL의 수를 센다. chart 수 × 여는 사람 수다. cache를 켜고, 기간 filter에 기본값을 주고, chart를 탭으로 나눈다. 60초를 넘는 분석은 Celery로 보낸다.

## 고객마다 자기 데이터만 보여 주려면 어떻게 하나요?

임베딩이라면 서버가 로그인한 고객을 확인하고 그 고객의 조건을 `rls`에 넣어 guest token을 받는다. Superset이 `WHERE`에 조건을 더한다.

구멍은 세 곳이다. `rls`가 비어도 오류가 나지 않으므로 validator hook으로 거절한다. 토큰의 비밀 키를 기본값에서 바꾼다. 보이면 안 되는 컬럼은 dataset에서 뺀다. 정말 중요한 데이터라면 DB의 view와 계정으로 한 번 더 막는다.

## Row Level Security만으로 충분한가요?

아니다. chart에는 적용되지만 SQL Lab에는 기본으로 적용되지 않는다. `sql_lab` role이 있는 사용자는 같은 table을 조건 없이 조회할 수 있다.

Superset의 권한은 화면의 권한이다. DB 계정이 전체를 읽을 수 있으면 우회 경로가 하나만 있어도 샌다. 읽기 전용 계정에 필요한 view만 허락하고, SQL Lab 권한은 따로 관리한다.

## virtual dataset을 언제 쓰고 언제 피하나요?

테스트해 보는 분석이나 가벼운 JOIN에는 편하다. DB 권한 없이 화면에서 바로 만든다.

자주 보는 dashboard에는 피한다. 결과를 저장하는 것이 아니라 chart마다 subquery로 다시 실행한다. SQL이 Superset 안에 흩어져 review와 이력 관리도 어렵다. 자리를 잡은 지표는 DB의 view나 집계 table로 옮기고 physical dataset으로 등록한다.

# 최신 동향

- **MCP server (6.1.0, 2026-05)**: AI assistant가 Superset의 dataset, chart, SQL을 쓰게 하는 server가 정식 기능으로 문서화됐다. web과 따로 띄우고, 운영에서는 JWT 인증을 켠다.[^mcp]
- **보안 수정이 계속된다**: 6.0.0(2025-12)이 SQL Injection과 권한 우회를 포함해 CVE 네 건을 고쳤다. 5.0.0(2025-06)도 세 건이다.[^cves]
- **7.0.0 후보 버전 (rc3, 2026-11-19)**: 기본 Docker 이미지에 PostgreSQL·MySQL driver와 headless browser가 들어가고, 지금의 작은 이미지는 `-lean` 태그로 옮긴다. `GLOBAL_ASYNC_QUERIES`는 구조가 바뀌어 설정이 호환되지 않는다.[^updating7] 12월 현재 정식 버전은 6.1.0이다.[^rel]
- **임베딩의 문이 좁아지는 중**: 7.0 문서에 guest token의 사용자 이름 검사와, 기본 비밀 키로는 시작하지 않는 규칙이 적혀 있다.[^updating7]

# 이어지는 레슨

## 먼저

- [SQL](sql.md): chart가 만드는 `GROUP BY`와 `WHERE`를 읽는 힘
- [RBAC](../concepts/rbac.md): role을 나누는 원칙

## 다음

- [ECharts](echarts.md): 표준 chart로 부족할 때 직접 그리기
- [BigQuery](bigquery.md): 큰 데이터를 분석용 DB에 두고 연결하기
- [Streamlit과 Plotly](streamlit-plotly.md): Python으로 만드는 데이터 화면

[^arch]: Superset: Architecture
[^conf]: Superset: Configuring Superset
[^config]: Superset 6.1.0: config.py
[^build]: Superset: Docker builds
[^methods]: Superset: Installation methods
[^cache]: Superset: Caching
[^celery]: Superset: Async Queries via Celery
[^sec]: Superset: Security Configurations
[^harden]: Superset: Securing for Production
[^cves]: Superset: CVEs fixed by release
[^jinja]: Superset: SQL Templating
[^net]: Superset: Network and Security Settings
[^embed]: Superset: Embedding
[^alerts]: Superset: Alerts and Reports
[^impexp]: Superset: Importing and Exporting
[^upg]: Superset: Upgrading
[^tz]: Superset: Timezones
[^flags]: Superset: Feature Flags
[^mcp]: Superset: MCP Server
[^faq]: Superset: FAQ
[^howto]: Superset: Development How-tos
[^updating7]: Superset 7.0.0rc3: UPDATING
[^rel]: Superset: Releases
[^pypi]: PyPI: apache-superset
[^mbperm]: Metabase: Row and column security
[^lookml]: Looker: Introduction to LookML
[^tabext]: Tableau: Extract Your Data
