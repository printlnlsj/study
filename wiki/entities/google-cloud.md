---
type: Entity
title: Google Cloud (Storage, IAM)
description: Google Cloud의 권한과 파일 저장. principal·role·resource와 policy 상속, key 파일 없는 인증, signed URL, generation precondition을 다룬다.
tags: [google-cloud, iam, cloud-storage, signed-url, cloud]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: google-cloud.lesson.json
sources:
  - id: iam
    resource: https://docs.cloud.google.com/iam/docs/overview
    title: "Google Cloud: IAM overview"
  - id: roles
    resource: https://docs.cloud.google.com/iam/docs/roles-overview
    title: "Google Cloud: IAM roles"
  - id: cond
    resource: https://docs.cloud.google.com/iam/docs/conditions-overview
    title: "Google Cloud: IAM Conditions"
  - id: deny
    resource: https://docs.cloud.google.com/iam/docs/deny-overview
    title: "Google Cloud: Deny policies"
  - id: iamrel
    resource: https://docs.cloud.google.com/iam/docs/release-notes
    title: "Google Cloud: IAM release notes"
  - id: sa
    resource: https://docs.cloud.google.com/iam/docs/service-account-types
    title: "Google Cloud: Types of service accounts"
  - id: sakeys
    resource: https://docs.cloud.google.com/iam/docs/best-practices-for-managing-service-account-keys
    title: "Google Cloud: Best practices for service account keys"
  - id: wif
    resource: https://docs.cloud.google.com/iam/docs/workload-identity-federation
    title: "Google Cloud: Workload Identity Federation"
  - id: wifgh
    resource: https://docs.cloud.google.com/iam/docs/workload-identity-federation-with-deployment-pipelines
    title: "Google Cloud: Workload Identity Federation with deployment pipelines"
  - id: ghauth
    resource: https://github.com/google-github-actions/auth
    title: "GitHub: google-github-actions/auth"
  - id: adc
    resource: https://docs.cloud.google.com/docs/authentication/application-default-credentials
    title: "Google Cloud: How Application Default Credentials works"
  - id: hier
    resource: https://docs.cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy
    title: "Google Cloud: Resource hierarchy"
  - id: orgsec
    resource: https://docs.cloud.google.com/resource-manager/docs/secure-by-default-organizations
    title: "Google Cloud: Secure by default organizations"
  - id: objects
    resource: https://docs.cloud.google.com/storage/docs/objects
    title: "Cloud Storage: Objects"
  - id: quotas
    resource: https://docs.cloud.google.com/storage/quotas
    title: "Cloud Storage: Quotas and limits"
  - id: consistency
    resource: https://docs.cloud.google.com/storage/docs/consistency
    title: "Cloud Storage: Consistency"
  - id: reqrate
    resource: https://docs.cloud.google.com/storage/docs/request-rate
    title: "Cloud Storage: Request rate guidelines"
  - id: classes
    resource: https://docs.cloud.google.com/storage/docs/storage-classes
    title: "Cloud Storage: Storage classes"
  - id: lifecycle
    resource: https://docs.cloud.google.com/storage/docs/lifecycle
    title: "Cloud Storage: Object Lifecycle Management"
  - id: softdelete
    resource: https://docs.cloud.google.com/storage/docs/soft-delete
    title: "Cloud Storage: Soft delete"
  - id: versioning
    resource: https://docs.cloud.google.com/storage/docs/object-versioning
    title: "Cloud Storage: Object Versioning"
  - id: ubla
    resource: https://docs.cloud.google.com/storage/docs/uniform-bucket-level-access
    title: "Cloud Storage: Uniform bucket-level access"
  - id: pap
    resource: https://docs.cloud.google.com/storage/docs/public-access-prevention
    title: "Cloud Storage: Public access prevention"
  - id: resumable
    resource: https://docs.cloud.google.com/storage/docs/resumable-uploads
    title: "Cloud Storage: Resumable uploads"
  - id: signed
    resource: https://docs.cloud.google.com/storage/docs/access-control/signed-urls
    title: "Cloud Storage: Signed URLs"
  - id: signhelp
    resource: https://docs.cloud.google.com/storage/docs/access-control/signing-urls-with-helpers
    title: "Cloud Storage: Create signed URLs"
  - id: xmlh
    resource: https://docs.cloud.google.com/storage/docs/xml-api/reference-headers
    title: "Cloud Storage: XML API headers"
  - id: cors
    resource: https://docs.cloud.google.com/storage/docs/cross-origin
    title: "Cloud Storage: CORS"
  - id: precond
    resource: https://docs.cloud.google.com/storage/docs/request-preconditions
    title: "Cloud Storage: Request preconditions"
  - id: retry
    resource: https://docs.cloud.google.com/storage/docs/retry-strategy
    title: "Cloud Storage: Retry strategy"
  - id: pubsub
    resource: https://docs.cloud.google.com/storage/docs/pubsub-notifications
    title: "Cloud Storage: Pub/Sub notifications"
  - id: storagerel
    resource: https://docs.cloud.google.com/storage/docs/release-notes
    title: "Cloud Storage: Release notes"
  - id: pychangelog
    resource: https://raw.githubusercontent.com/googleapis/google-cloud-python/main/packages/google-cloud-storage/CHANGELOG.md
    title: "google-cloud-storage (Python): Changelog"
  - id: secretbp
    resource: https://docs.cloud.google.com/secret-manager/docs/best-practices
    title: "Secret Manager: Best practices"
  - id: secret
    resource: https://docs.cloud.google.com/secret-manager/docs/overview
    title: "Secret Manager: Overview"
  - id: run
    resource: https://docs.cloud.google.com/run/docs/overview/what-is-cloud-run
    title: "Cloud Run: What is Cloud Run"
  - id: runquota
    resource: https://docs.cloud.google.com/run/quotas
    title: "Cloud Run: Quotas and limits"
  - id: audit
    resource: https://docs.cloud.google.com/logging/docs/audit
    title: "Cloud Logging: Cloud Audit Logs"
  - id: staudit
    resource: https://docs.cloud.google.com/storage/docs/audit-logging
    title: "Cloud Storage: Audit logs"
  - id: billing
    resource: https://docs.cloud.google.com/billing/docs/how-to/budgets
    title: "Cloud Billing: Budgets and alerts"
  - id: pricing
    resource: https://cloud.google.com/storage/pricing
    title: "Cloud Storage: Pricing"
  - id: aws
    resource: https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison
    title: "Google Cloud: AWS and Azure service comparison"
---

# 한 줄 정의

Google Cloud에서는 IAM이 "누가 어떤 resource에 무엇을 할 수 있는지"를 정하고, Cloud Storage가 파일을 object로 저장한다. 실무의 핵심은 key 파일 없이 인증하고, 파일은 signed URL로 직접 주고받는 것이다.

# 핵심 용어

- **Project**: resource, 권한, 비용을 묶는 기본 단위. API와 quota도 project마다 따로다.
- **IAM(Identity and Access Management)**: 누가 어떤 resource에 무엇을 할 수 있는지 정하는 서비스.
- **Principal**: 권한을 받는 주체. 사람, group, service account가 있다.
- **Role**: permission의 묶음. permission은 직접 줄 수 없고 role로만 준다.
- **Allow policy**: resource에 붙은 "principal과 role" 목록. 위에서 아래로 상속된다.
- **Service account**: 사람이 아니라 프로그램이 쓰는 계정.
- **Service account key**: service account로 인증하는 private key 파일. 유출 위험이 크다.
- **ADC(Application Default Credentials)**: client library가 정해진 순서로 credential을 찾는 방식.
- **Workload Identity Federation**: 다른 곳이 발급한 신원 증명을 Google Cloud token으로 바꾸는 기능.
- **Bucket**: object를 담는 통. 이름은 전 세계에서 하나뿐이다.
- **Object**: 이름, 내용, metadata로 이루어진 파일 하나. 고칠 수 없고 통째로 바꾼다.
- **Generation**: object 내용이 바뀔 때마다 새로 붙는 번호.
- **Precondition**: 조건이 맞을 때만 요청을 실행하게 하는 옵션. 맞지 않으면 412다.
- **Signed URL**: 정한 시간 동안 정한 작업만 허용하는 서명된 URL.
- **Egress**: Google Cloud 밖이나 다른 지역으로 나가는 트래픽. 요금이 붙는다.

# 외워둘 숫자

- object 하나의 최대 크기: 5 TiB. 이름은 1,024 byte까지다.[^quotas]
- 같은 이름의 object 쓰기: 초당 1번. 넘으면 429가 올 수 있다.[^quotas]
- signed URL의 최대 기간: 7일 (604,800초).[^signed]
- resumable upload의 session: 최대 1주. chunk는 256 KiB의 배수다.[^resumable]
- soft delete 기본 보관: 7일. 3~90일로 바꾸거나 끌 수 있다.[^softdelete]
- 최소 저장 기간: Nearline 30일, Coldline 90일, Archive 365일.[^classes]
- precondition 실패: 412.[^precond]
- Cloud Run 요청 timeout: 최대 60분.[^runquota]
- 인터넷 egress: GiB당 0.12달러부터 (2026-12 확인).[^pricing]

# 전체 정리

## 시작하기: project와 gcloud

모든 resource는 **project** 안에 있다. Resource는 네 단계로 놓인다.[^hier]

| 단계 | 쓰는 법 |
|---|---|
| Organization | 회사 하나. 전체 규칙(Organization Policy)을 건다 |
| Folder | 팀이나 환경 묶음 |
| Project | 서비스 × 환경마다 하나. 예: `shop-dev`, `shop-prod` |
| Resource | bucket, Cloud Run 서비스, secret |

개발과 운영은 **project를 나눈다**. 권한, 비용, quota가 함께 나뉘고, 개발에서 한 실수가 운영에 닿지 않는다.

`gcloud`는 명령줄 도구다. 환경마다 configuration을 만들어 바꿔 쓴다.

```bash
gcloud auth login
gcloud config configurations create shop-dev
gcloud config set project shop-dev

gcloud storage buckets create gs://demo-receipts \
  --location=asia-northeast3 --uniform-bucket-level-access
gcloud storage cp receipt.png gs://demo-receipts/orders/42/
gcloud storage ls gs://demo-receipts/orders/
```

- Bucket 이름은 전 세계에서 겹칠 수 없고 공개된 이름이라고 생각한다. 비밀스러운 정보를 넣지 않는다.
- Location은 만든 뒤 쉽게 바꾸지 못한다. 앱과 같은 region을 고른다.
- 지우는 명령 앞에서는 `gcloud config list`로 project를 확인한다. 엉뚱한 환경에 실행하는 사고가 가장 흔하다.
- 예전 도구 `gsutil` 대신 `gcloud storage`를 쓴다.

## IAM role, Conditions, deny policy

Role은 세 종류다.[^roles]

| 종류 | 예 | 쓸 때 |
|---|---|---|
| Basic | `roles/admin`, `roles/writer`, `roles/reader`와 옛 Owner, Editor, Viewer | 실험용 project. 운영에서는 피한다 |
| Predefined | `roles/storage.objectViewer` | 기본 선택 |
| Custom | 직접 고른 permission | predefined가 너무 넓을 때 |

Cloud Storage에서 자주 쓰는 role이다.

| Role | 할 수 있는 일 |
|---|---|
| `storage.objectViewer` | 읽기, 목록 |
| `storage.objectCreator` | 새로 만들기. 덮어쓰기와 삭제는 못 한다 |
| `storage.objectUser` | 읽기, 만들기, 덮어쓰기, 삭제 |
| `storage.admin` | bucket 설정까지 전부 |

```bash
gcloud storage buckets add-iam-policy-binding gs://demo-receipts \
  --member=serviceAccount:app@shop-prod.iam.gserviceaccount.com \
  --role=roles/storage.objectUser
```

- 사람에게는 직접 주지 않고 **group**에 준다. 입사와 퇴사 때 group만 바꾼다.
- **IAM Conditions**는 조건이 맞을 때만 role을 준다. 시간이나 object 이름 앞부분을 조건으로 쓴다.[^cond]
- **Deny policy**는 allow보다 먼저 검사한다. 상속된 권한을 빼야 할 때 쓴다.[^deny]
- 바꾼 권한은 바로 반영되지 않는다. 보통 1분 안팎이고 더 걸리기도 한다.[^consistency]

역할 기반 권한의 일반 원리는 [RBAC](../concepts/rbac.md)에 있다.

## Service account와 인증

서비스마다 **전용 service account**를 만든다. Compute Engine 등의 기본 service account에는 project 전체의 Editor role이 자동으로 붙어 있을 수 있다.[^sa] 앱 하나가 뚫리면 project 전체가 뚫린다.

단계에서 본 ADC 순서 때문에 생기는 문제가 많다.

| 증상 | 확인할 것 |
|---|---|
| 로컬에서 credential을 못 찾음 | `gcloud auth application-default login`을 했는가 |
| 운영인데 다른 계정으로 동작 | `GOOGLE_APPLICATION_CREDENTIALS`가 남아 있는가 |
| 403 | principal이 누구인지 먼저 확인하고 role을 본다 |
| 로컬에서만 quota 오류 | ADC의 quota project 설정 |

GitHub Actions에서 key 없이 인증하는 설정이다.[^wifgh]

```bash
gcloud iam workload-identity-pools create ci --location=global
gcloud iam workload-identity-pools providers create-oidc github \
  --location=global --workload-identity-pool=ci \
  --issuer-uri="https://token.actions.githubusercontent.com/" \
  --attribute-mapping="google.subject=assertion.sub,attribute.repository_id=assertion.repository_id" \
  --attribute-condition="assertion.repository_owner_id=='123456'"
```

```yaml
permissions:
  contents: read
  id-token: write
steps:
  - uses: google-github-actions/auth@v3
    with:
      project_id: shop-prod
      workload_identity_provider: projects/123/locations/global/workloadIdentityPools/ci/providers/github
```

`id-token: write`가 없으면 OIDC token을 받지 못한다.[^ghauth] 조건에는 이름 대신 숫자 id를 쓴다. 이름은 지운 뒤 다른 사람이 다시 만들 수 있다.

## Object 이름, consistency, 성능

이름 공간은 평평하다. `/`는 이름에 들어가는 글자일 뿐이다.[^objects] 목록을 볼 때 prefix와 delimiter로 폴더처럼 보여준다. 로컬 emulator에 object 세 개를 넣고 확인했다.

```text
전체 목록:            config/price.json, orders/1/a.png, orders/2/b.png
delimiter "/" 사용:   config/, orders/
```

| 동작 | Consistency |
|---|---|
| 쓴 뒤 읽기, 목록 | strong. 바로 보인다 |
| 지운 뒤 읽기 | strong. 바로 404다 |
| IAM 변경 | eventual. 분 단위 |
| 공개 object의 cache | `Cache-Control`만큼 옛 것이 보인다. 기본 60분 |

표에서 보듯 공개 이미지를 같은 이름으로 바꾸면 한동안 옛 이미지가 보인다.[^consistency] 내용 hash를 이름에 넣어 새 이름으로 올린다.

성능에서 조심할 것은 두 가지다.

- **같은 object에 자주 쓰지 않는다.** 초당 1번이 기준이다. log를 한 object에 이어 쓰거나 counter로 쓰는 설계는 맞지 않는다. 그런 용도는 DB나 [BigQuery](bigquery.md)다.
- **이름이 시각 순서로 이어지면 몰린다.** 새 bucket은 초당 쓰기 1,000번, 읽기 5,000번 정도에서 시작해 자동으로 늘어난다.[^reqrate] 요청이 아주 많다면 이름 앞에 hash를 붙여 흩는다.

파일이 많으면 폴더 이름 바꾸기가 비싸다. 진짜 폴더가 필요하면 bucket을 만들 때 **hierarchical namespace**를 고른다.

## Storage class와 lifecycle

자주 읽지 않는 object는 보관이 싼 class로 옮긴다. 모든 class가 바로 읽힌다. 대신 꺼내는 요금과 최소 저장 기간이 있다.[^classes]

| Class | 최소 저장 기간 | 쓸 때 |
|---|---|---|
| Standard | 없음 | 자주 읽는 파일 |
| Nearline | 30일 | 한 달에 한 번쯤 읽음 |
| Coldline | 90일 | 분기에 한 번쯤 읽음 |
| Archive | 365일 | 거의 읽지 않는 보관용 |

**Object Lifecycle Management**는 조건이 맞는 object를 자동으로 지우거나 class를 바꾼다.[^lifecycle]

```json
{
  "lifecycle": {
    "rule": [
      { "action": { "type": "SetStorageClass", "storageClass": "NEARLINE" },
        "condition": { "age": 60, "matchesPrefix": ["receipts/"] } },
      { "action": { "type": "Delete" },
        "condition": { "age": 7, "matchesPrefix": ["tmp/"] } }
    ]
  }
}
```

```bash
gcloud storage buckets update gs://demo-receipts --lifecycle-file=lifecycle.json
```

- 새 설정은 기존 설정을 **통째로 바꾼다**. rule을 하나만 적으면 나머지가 사라진다.
- 반영까지 최대 24시간이 걸린다. 정확한 시각에 지워야 하는 일에는 쓰지 않는다.
- 최소 저장 기간 전에 지우면 남은 기간의 요금을 낸다. 금방 지울 파일을 Coldline에 넣으면 더 비싸다.
- 읽는 주기를 모르면 **Autoclass**가 접근 기록을 보고 옮긴다.

## 데이터 보호: soft delete, versioning, 공개 차단

실수와 유출을 막는 bucket 설정이다.

| 기능 | 막는 것 | 기본값 |
|---|---|---|
| Soft delete | 실수로 지우거나 덮어쓴 object를 되살린다 | 켜짐, 7일[^softdelete] |
| Object Versioning | 덮어쓴 이전 내용을 계속 보관한다 | 꺼짐[^versioning] |
| Retention policy | 정한 기간 동안 아무도 지우지 못한다 | 없음 |
| Uniform bucket-level access | object마다 다른 ACL을 없애고 IAM만 쓴다 | 켜기를 권장[^ubla] |
| Public access prevention | `allUsers`에게 공개하는 설정을 막는다 | 조직 설정을 따른다[^pap] |

```bash
gcloud storage buckets update gs://demo-receipts \
  --public-access-prevention --soft-delete-duration=14d
```

- Soft delete와 versioning 모두 **보관하는 동안 저장 요금이 붙는다**. 임시 파일이 많은 bucket은 soft delete를 줄이거나 끈다.
- 실수 복구가 목적이면 soft delete가 단순하다. 이전 version을 계속 읽어야 할 때만 versioning을 켜고, lifecycle로 오래된 것을 지운다.
- Uniform bucket-level access는 켜고 90일이 지나면 되돌릴 수 없다. ACL을 쓰던 bucket이면 먼저 IAM으로 옮긴다.
- Public access prevention을 켜도 signed URL은 동작한다. 그래서 "공개 이미지가 아니면 모두 막고 signed URL로 준다"가 안전한 기본이다.
- 개인정보 삭제 요청을 받으면 soft delete와 이전 version에 남은 것까지 확인한다.

## Upload와 download 방식

| 방식 | 쓸 때 | 조심할 것 |
|---|---|---|
| 한 번에 upload | 작은 파일 | 끊기면 처음부터 |
| Resumable upload | 큰 파일, 불안한 network | session URI가 곧 권한이다[^resumable] |
| Signed URL | 브라우저가 직접 주고받음 | 시간, 크기, type 제한 |
| 서버 경유 | 내용을 바로 검사하거나 변환 | 메모리에 올리지 말고 streaming |

서명은 network 없이 계산된다. Python에서 크기 제한까지 넣은 PUT URL을 만드는 코드다.

```python
url = blob.generate_signed_url(
    version="v4", method="PUT", expiration=timedelta(minutes=15),
    content_type="image/png",
    headers={
        "x-goog-if-generation-match": "0",          # 이미 있으면 거절
        "x-goog-content-length-range": "0,10485760", # 10 MiB까지
    },
)
```

- 브라우저는 서명할 때 쓴 header를 **똑같이** 보내야 한다. 하나라도 다르면 서명이 맞지 않는다. 크기가 범위를 벗어나면 400이다.[^xmlh]
- 기간을 8일로 주면 `Max allowed expiration interval is seven days 604800` 오류가 난다.
- 붙여 둔 service account에는 private key가 없다. Python에서 그대로 서명하면 `you need a private key to sign credentials` 오류가 난다. IAM의 `signBlob`으로 서명하게 하고, `roles/iam.serviceAccountTokenCreator`를 준다.[^signhelp]
- 브라우저에서 쓰려면 bucket에 **CORS** 설정이 필요하다.[^cors]
- 서명한 service account가 그 작업의 권한을 가지고 있어야 한다.[^signed] 서명은 맞는데 403이면 이 권한을 본다.
- 사용자가 올린 HTML이나 SVG를 서비스와 같은 domain에서 열지 않는다. [XSS](thymeleaf.md)가 된다.

## Client library: precondition과 retry

Client library는 429, 408, 5xx를 **exponential backoff**로 다시 시도한다.[^retry] 문제는 재시도해도 되는 요청인가다.

| 요청 | 두 번 실행되면 |
|---|---|
| 읽기, 목록 | 문제없다 |
| `ifGenerationMatch`가 있는 쓰기와 삭제 | 두 번째는 412. 안전하다 |
| 조건 없는 쓰기와 삭제 | 그사이 다른 사람이 쓴 것을 덮거나 지울 수 있다 |

기본 동작이 언어마다 다르다. **Java**는 idempotent한 요청만 재시도한다. **Python**은 조건 없는 쓰기와 삭제도 재시도한다.[^retry] 어느 쪽이든 generation을 넣는 것이 답이다.

```java
Blob current = storage.get(id);
byte[] next = change(current.getContent());
try {
    storage.create(BlobInfo.newBuilder(id).build(), next,
        BlobTargetOption.generationMatch(current.getGeneration()));
} catch (StorageException e) {
    if (e.getCode() != 412 && e.getCode() != 404) throw e;
    // 다른 쪽이 먼저 바꿨다. 다시 읽고 시도한다
}
```

404도 잡는 이유가 있다. `getContent()`는 처음 읽은 generation을 지정해 내용을 가져온다. 그사이 object가 바뀌면 옛 generation이 없어 여기서 먼저 404가 난다. emulator에서 확인했다.

확인한 최신 버전은 Python `google-cloud-storage` 3.18.2[^pychangelog], Java `google-cloud-storage` 2.82.0이다. Client 객체는 connection과 token을 재사용하므로 요청마다 만들지 않고 앱에서 하나를 쓴다.

자주 바뀌는 데이터에 412가 반복되면 object storage가 맞지 않는 것이다. transaction이 있는 DB로 옮긴다.

## Pub/Sub notification으로 후처리

Upload가 끝난 뒤 thumbnail이나 바이러스 검사를 하려면 bucket의 변경을 **Pub/Sub** message로 받는다. Pub/Sub은 메시지를 topic에 넣고 여러 구독자가 가져가는 서비스다.

```bash
gcloud storage buckets notifications create gs://demo-receipts \
  --topic=receipt-uploaded --event-types=OBJECT_FINALIZE --object-prefix=orders/
```

| Event | 언제 |
|---|---|
| `OBJECT_FINALIZE` | 새 object가 만들어지거나 덮어써졌다 |
| `OBJECT_METADATA_UPDATE` | metadata만 바뀌었다 |
| `OBJECT_DELETE` | 지워졌다 |
| `OBJECT_ARCHIVE` | versioning에서 이전 version이 됐다 |

세 가지를 전제로 만든다.[^pubsub]

- **At-least-once**: 같은 message가 두 번 올 수 있다. bucket, 이름, generation을 묶어 처리 기록의 unique key로 쓴다. 원리는 [중복 저장 막기](../concepts/duplicate-save.md)와 같다.
- **순서가 없다**: 늦게 온 message가 옛 것일 수 있다. message의 generation과 현재 object의 generation을 비교한다.
- **무한 반복**: 결과를 같은 bucket의 같은 prefix에 쓰면 다시 event가 생긴다. 결과용 bucket을 나누는 것이 가장 안전하다.

브라우저의 "완료 알림"은 오지 않을 수 있다. 반드시 처리해야 하는 일은 notification을 기준으로 삼고, 브라우저 알림은 화면을 빨리 바꾸는 데만 쓴다.

## Secret Manager

DB 비밀번호와 외부 API key를 저장하는 서비스다. **secret** 안에 **version**이 쌓인다. 값을 바꾸면 새 version이 생기고 이전 것은 그대로 남는다.[^secret]

```bash
gcloud secrets create db-password --replication-policy=automatic
gcloud secrets versions access 3 --secret=db-password
```

| 읽는 방법 | 장점 | 조심할 것 |
|---|---|---|
| 앱에서 API 호출 | 노출되는 곳이 가장 적다. 권장 방식[^secretbp] | 시작할 때 읽어 메모리에 둔다 |
| 파일로 mount | 코드가 단순하다 | 경로 탐색 취약점으로 읽힐 수 있다 |
| 환경 변수 | 가장 간단하다 | log, 오류 보고, debug 화면에 찍히기 쉽다 |

- 운영에서는 `latest` 대신 **version 번호를 고정**한다. 잘못된 값을 넣었을 때 모든 instance가 한꺼번에 깨지는 일을 막고, 이전 번호로 돌아가기 쉽다.
- 권한은 project가 아니라 secret 하나하나에 준다. role은 `roles/secretmanager.secretAccessor`다.
- 교체는 새 version 추가 → 앱 배포 → 옛 version disable → 문제없으면 destroy 순서로 한다.
- Google Cloud API에 접근하는 데는 secret이 필요 없다. 붙여 둔 service account가 한다.

## 실행 서비스 고르기: Cloud Run, GKE, Compute Engine

| | Cloud Run | GKE | Compute Engine |
|---|---|---|---|
| 맡기는 단위 | container | Kubernetes Pod | VM |
| 직접 관리 | 거의 없음 | cluster 설정, 버전 | OS 전체 |
| 요청이 없을 때 | instance 0개까지 줄어든다 | node 비용이 남는다 | VM 비용이 남는다 |
| 맞는 일 | HTTP API, 짧은 작업 | 서비스가 많고 세밀한 제어 | 특수한 OS·장비, 옛 시스템 |

HTTP 서비스라면 **Cloud Run에서 시작**하고, 부족한 점이 분명할 때 옮긴다. container image를 그대로 쓰므로 옮기기 쉽다. image를 만드는 법은 [Docker](docker.md)에 있다.

Cloud Run에서 자주 부딪히는 것이다.[^runquota]

- **Cold start**: 0개에서 새로 뜨는 동안 첫 요청이 느리다. minimum instances를 1 이상으로 둔다.[^run]
- **DB connection**: instance 수 × connection pool 크기만큼 연결이 생긴다. maximum instances와 pool 크기를 함께 정한다.
- **파일 쓰기**: 기본 파일 시스템은 메모리다. 큰 임시 파일이 OOM이 된다.
- **응답 뒤 작업**: 요청이 끝나면 CPU가 줄어들 수 있다. 뒤에 남는 일은 Cloud Run job이나 Pub/Sub으로 넘긴다.
- **한도**: 요청 timeout 최대 60분, instance마다 동시 요청 최대 1,000개, 메모리 최대 32 GiB.

## 감사 log와 비용

**Cloud Audit Logs**는 누가 무엇을 했는지 남긴다.[^audit]

| Log | 내용 | 기본값 |
|---|---|---|
| Admin Activity | 권한 변경, bucket 생성 | 늘 켜짐 |
| Data Access | object 읽기, 쓰기, 삭제 | 꺼짐. BigQuery는 예외 |
| Policy Denied | 정책에 막힌 접근 | 켜짐 |

"누가 이 파일을 지웠나"를 물을 때 Data Access log가 꺼져 있으면 답할 수 없다. 개인정보가 있는 bucket은 미리 켠다. log 양만큼 요금이 붙는다. 공개 object의 접근은 여기에 남지 않는다.[^staudit]

비용은 네 갈래로 본다.[^pricing]

- **저장**: class × 크기 × 기간. soft delete와 이전 version도 포함된다.
- **요청**: 쓰기와 목록(Class A)이 읽기(Class B)보다 비싸다. 작은 파일 수백만 개를 매일 목록으로 훑으면 저장보다 비쌀 수 있다.
- **꺼내기**: Nearline, Coldline, Archive를 읽을 때.
- **Egress**: 단계에서 움직여 본 것. 같은 location 안은 무료다.

Budget을 만들면 정한 금액에서 알림이 온다. **알림만 있는 budget은 사용을 멈추지 않는다.**[^billing] project를 만드는 날 budget부터 건다.

## AWS와 Azure 이름 대응표

기능이 완전히 같지는 않다. 처음 찾아볼 이름을 고르는 용도다.[^aws]

| 하는 일 | Google Cloud | AWS | Azure |
|---|---|---|---|
| Object storage | Cloud Storage | S3 | Blob Storage |
| 권한 | IAM | IAM | Entra ID, RBAC |
| Container 실행 | Cloud Run | Fargate, App Runner | Container Apps |
| 함수 실행 | Cloud Run functions | Lambda | Functions |
| Kubernetes | GKE | EKS | AKS |
| VM | Compute Engine | EC2 | Virtual Machines |
| Messaging | Pub/Sub | SNS, SQS | Service Bus |
| 비밀 저장 | Secret Manager | Secrets Manager | Key Vault |
| Container image | Artifact Registry | ECR | Container Registry |
| Data warehouse | [BigQuery](bigquery.md) | Redshift | Synapse |
| 감사 log | Cloud Audit Logs | CloudTrail | Activity log |

개념이 다른 곳을 알아 두면 헷갈리지 않는다.

- **Project와 account**: Google Cloud의 project는 가볍게 여러 개 만든다. AWS에서 같은 역할은 account다.
- **Role의 뜻**: Google Cloud의 role은 **permission 묶음**이고 principal에게 준다. AWS의 IAM role은 잠시 맡는 **신원**이다. Google Cloud에서 그에 가까운 것은 service account다.
- **이름만 바꾼 URL**: presigned URL(S3)과 signed URL, SAS(Azure)가 같은 목적이다.
- **Precondition**: S3와 Azure는 ETag로, Cloud Storage는 generation으로 비교한다.

## 더 깊이

- [BigQuery](bigquery.md): 분석용 data warehouse
- [Principal access boundary와 policy 종류](https://docs.cloud.google.com/iam/docs/policy-types): allow와 deny 말고 다른 policy
- [VPC와 network 요금](https://cloud.google.com/storage/pricing): 지역 사이 전송
- [Hierarchical namespace](https://docs.cloud.google.com/storage/docs/hns-overview): 진짜 폴더가 있는 bucket
- [XML API와 S3 호환](https://docs.cloud.google.com/storage/docs/interoperability): S3 도구로 접근
- [Cloud Storage 모범 사례](https://docs.cloud.google.com/storage/docs/best-practices): 이름, 보안, 성능
- [GKE 개요](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/kubernetes-engine-overview): Kubernetes 실행 환경

# 면접 질문

## Service account key를 쓰지 말라는 이유와 대안은?

key 파일은 가진 사람이 다른 확인 없이 그 service account가 될 수 있고, 기본으로 만료되지 않습니다. Git이나 image에 복사되면 추적하기도 어렵습니다. Google Cloud 안에서는 서비스에 service account를 붙여 metadata server에서 짧은 token을 받습니다. GitHub Actions나 다른 cloud에서는 Workload Identity Federation을 씁니다. 로컬에서는 ADC 로그인과 impersonation을 씁니다. 코드는 ADC를 쓰므로 어디서나 같습니다.

## Project에는 넓은 role, bucket에는 좁은 role을 주면 어떻게 되나?

실제 권한은 위아래 allow policy의 합집합이라 넓은 role이 그대로 적용됩니다. 아래에서 권한을 줄일 수 없습니다. 그래서 처음부터 필요한 가장 낮은 resource에 좁은 predefined role을 줍니다. 상속된 권한을 꼭 빼야 하면 deny policy를 씁니다.

## 큰 파일 upload를 어떻게 설계하나?

파일이 서버를 거치지 않게 signed URL을 씁니다. 서버는 로그인과 권한을 확인하고 object 이름을 직접 정한 뒤, 짧은 기간의 PUT URL을 만듭니다. 크기 제한과 content type을 서명에 넣습니다. 브라우저가 직접 올리고, 서버는 Pub/Sub notification을 받아 크기와 내용을 검사한 뒤 사용 가능 상태로 바꿉니다. 아주 큰 파일은 resumable upload로 끊긴 곳부터 이어 보냅니다.

## Signed URL이 유출되면 어떻게 되고, 어떻게 대비하나?

만료될 때까지 누구나 그 작업을 할 수 있습니다. URL 하나만 취소하는 기능이 없으므로 기간을 분 단위로 짧게 줍니다. method와 object를 하나로 좁히고, log와 Referer에 남지 않게 합니다. 급하면 object를 다른 이름으로 옮기고 원래 것을 지웁니다.

## 두 서버가 같은 object를 고치면 무슨 일이 생기고 어떻게 막나?

object는 통째로 바뀌므로 늦게 쓴 쪽이 먼저 쓴 내용을 지우는 Lost Update가 생깁니다. 읽을 때 generation을 기억하고, 쓸 때 `ifGenerationMatch`로 보냅니다. 그사이 바뀌었으면 412가 오고, 다시 읽어 합친 뒤 재시도합니다. DB의 optimistic lock과 같은 방식입니다. 충돌이 잦으면 object storage 대신 DB를 씁니다.

## Google Cloud 비용이 갑자기 늘었습니다. 어디부터 보나?

billing report에서 서비스와 SKU별로 나눠 봅니다. Cloud Storage라면 저장, 요청, 꺼내기, egress 중 무엇이 늘었는지 확인합니다. egress면 큰 파일의 download가 늘었거나 다른 region과 통신하는지 봅니다. 저장이면 soft delete와 이전 version이 쌓였는지 봅니다. 재발을 막으려고 budget 알림과 lifecycle rule을 둡니다.

# 최신 동향

- **새 basic role 정식 출시 (2026-10-29)**: Admin, Writer, Reader가 나왔다. 옛 Owner, Editor, Viewer도 남아 있다. 운영에서 피해야 하는 것은 똑같다.[^iamrel]
- **Rapid Bucket 정식 출시 (2026-03-10)**: zone 하나에 두고 아주 빠르게 읽고 쓰는 bucket이다. AI 학습처럼 I/O가 많은 작업용이다.[^storagerel]
- **lifecycle에 크기 조건 추가 (2026-07-20)**: object 크기로 class를 옮기거나 지울 수 있다.[^storagerel]
- **Key 생성 기본 차단**: 2024-05-03 이후에 만든 organization은 service account key 생성과 upload가 기본으로 막혀 있다.[^orgsec] key를 쓰는 옛 예제가 새 환경에서 바로 실패하는 이유다.

# 이어지는 레슨

## 먼저

- [Docker](docker.md): Cloud Run에 올릴 image 만들기
- [RBAC](../concepts/rbac.md): role로 권한을 나누는 원리

## 다음

- [BigQuery](bigquery.md): 같은 IAM을 쓰는 분석용 저장소
- [GitHub Actions](github-actions.md): key 없이 배포하는 workflow
- [중복 저장 막기](../concepts/duplicate-save.md): 두 번 오는 message 처리

[^iam]: Google Cloud: IAM overview
[^roles]: Google Cloud: IAM roles
[^cond]: Google Cloud: IAM Conditions
[^deny]: Google Cloud: Deny policies
[^iamrel]: Google Cloud: IAM release notes
[^sa]: Google Cloud: Types of service accounts
[^sakeys]: Google Cloud: Best practices for service account keys
[^wif]: Google Cloud: Workload Identity Federation
[^wifgh]: Google Cloud: Workload Identity Federation with deployment pipelines
[^ghauth]: GitHub: google-github-actions/auth
[^adc]: Google Cloud: How Application Default Credentials works
[^hier]: Google Cloud: Resource hierarchy
[^orgsec]: Google Cloud: Secure by default organizations
[^objects]: Cloud Storage: Objects
[^quotas]: Cloud Storage: Quotas and limits
[^consistency]: Cloud Storage: Consistency
[^reqrate]: Cloud Storage: Request rate guidelines
[^classes]: Cloud Storage: Storage classes
[^lifecycle]: Cloud Storage: Object Lifecycle Management
[^softdelete]: Cloud Storage: Soft delete
[^versioning]: Cloud Storage: Object Versioning
[^ubla]: Cloud Storage: Uniform bucket-level access
[^pap]: Cloud Storage: Public access prevention
[^resumable]: Cloud Storage: Resumable uploads
[^signed]: Cloud Storage: Signed URLs
[^signhelp]: Cloud Storage: Create signed URLs
[^xmlh]: Cloud Storage: XML API headers
[^cors]: Cloud Storage: CORS
[^precond]: Cloud Storage: Request preconditions
[^retry]: Cloud Storage: Retry strategy
[^pubsub]: Cloud Storage: Pub/Sub notifications
[^storagerel]: Cloud Storage: Release notes
[^pychangelog]: google-cloud-storage (Python): Changelog
[^secretbp]: Secret Manager: Best practices
[^secret]: Secret Manager: Overview
[^run]: Cloud Run: What is Cloud Run
[^runquota]: Cloud Run: Quotas and limits
[^audit]: Cloud Logging: Cloud Audit Logs
[^staudit]: Cloud Storage: Audit logs
[^billing]: Cloud Billing: Budgets and alerts
[^pricing]: Cloud Storage: Pricing
[^aws]: Google Cloud: AWS and Azure service comparison
