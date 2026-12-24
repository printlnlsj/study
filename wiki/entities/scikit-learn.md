---
type: Entity
title: scikit-learn과 XGBoost
description: table 데이터로 분류, 예측, 군집을 하는 Python 머신러닝 도구. data leakage와 Pipeline, metric과 threshold, cross-validation, gradient boosting, 저장과 운영까지.
tags: [scikit-learn, xgboost, machine-learning, python]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: scikit-learn.lesson.json
sources:
  - id: pitfalls
    resource: https://scikit-learn.org/stable/common_pitfalls.html
    title: "scikit-learn: Common pitfalls and recommended practices"
  - id: compose
    resource: https://scikit-learn.org/stable/modules/compose.html
    title: "scikit-learn: Pipelines and composite estimators"
  - id: prep
    resource: https://scikit-learn.org/stable/modules/preprocessing.html
    title: "scikit-learn: Preprocessing data"
  - id: te
    resource: https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.TargetEncoder.html
    title: "scikit-learn: TargetEncoder"
  - id: threshold
    resource: https://scikit-learn.org/stable/modules/classification_threshold.html
    title: "scikit-learn: Tuning the decision threshold"
  - id: cv
    resource: https://scikit-learn.org/stable/modules/cross_validation.html
    title: "scikit-learn: Cross-validation"
  - id: tts
    resource: https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.train_test_split.html
    title: "scikit-learn: train_test_split"
  - id: ens
    resource: https://scikit-learn.org/stable/modules/ensemble.html
    title: "scikit-learn: Ensembles"
  - id: clus
    resource: https://scikit-learn.org/stable/modules/clustering.html
    title: "scikit-learn: Clustering"
  - id: decomp
    resource: https://scikit-learn.org/stable/modules/decomposition.html
    title: "scikit-learn: Decomposing signals in components"
  - id: metric
    resource: https://scikit-learn.org/stable/modules/model_evaluation.html
    title: "scikit-learn: Metrics and scoring"
  - id: calib
    resource: https://scikit-learn.org/stable/modules/calibration.html
    title: "scikit-learn: Probability calibration"
  - id: grid
    resource: https://scikit-learn.org/stable/modules/grid_search.html
    title: "scikit-learn: Tuning the hyper-parameters"
  - id: perm
    resource: https://scikit-learn.org/stable/modules/permutation_importance.html
    title: "scikit-learn: Permutation feature importance"
  - id: persist
    resource: https://scikit-learn.org/stable/model_persistence.html
    title: "scikit-learn: Model persistence"
  - id: arrayapi
    resource: https://scikit-learn.org/stable/modules/array_api.html
    title: "scikit-learn: Array API support"
  - id: imb
    resource: https://imbalanced-learn.org/stable/common_pitfalls.html
    title: "imbalanced-learn: Common pitfalls"
  - id: hl18
    resource: https://scikit-learn.org/stable/auto_examples/release_highlights/plot_release_highlights_1_8_0.html
    title: "scikit-learn 1.8 Release Highlights"
  - id: hl19
    resource: https://scikit-learn.org/stable/auto_examples/release_highlights/plot_release_highlights_1_9_0.html
    title: "scikit-learn 1.9 Release Highlights"
  - id: hl110
    resource: https://scikit-learn.org/stable/auto_examples/release_highlights/plot_release_highlights_1_10_0.html
    title: "scikit-learn 1.10 Release Highlights"
  - id: pypi
    resource: https://pypi.org/project/scikit-learn/
    title: "PyPI: scikit-learn"
  - id: xmodel
    resource: https://github.com/dmlc/xgboost/blob/v3.5.0/doc/tutorials/model.rst
    title: "XGBoost: Introduction to Boosted Trees"
  - id: xsk
    resource: https://github.com/dmlc/xgboost/blob/v3.5.0/doc/python/sklearn_estimator.rst
    title: "XGBoost: Using the Scikit-Learn Estimator Interface"
  - id: xparam
    resource: https://github.com/dmlc/xgboost/blob/v3.5.0/doc/parameter.rst
    title: "XGBoost: Parameters"
  - id: xtune
    resource: https://github.com/dmlc/xgboost/blob/v3.5.0/doc/tutorials/param_tuning.rst
    title: "XGBoost: Notes on Parameter Tuning"
  - id: xsave
    resource: https://github.com/dmlc/xgboost/blob/v3.5.0/doc/tutorials/saving_model.rst
    title: "XGBoost: Introduction to Model IO"
  - id: xgpu
    resource: https://github.com/dmlc/xgboost/blob/v3.5.0/doc/gpu/index.rst
    title: "XGBoost: GPU Support"
  - id: x33
    resource: https://github.com/dmlc/xgboost/blob/v3.5.0/doc/changes/v3.3.0.rst
    title: "XGBoost 3.3.0 Release Notes"
  - id: x35
    resource: https://github.com/dmlc/xgboost/blob/v3.5.0/doc/changes/v3.5.0.rst
    title: "XGBoost 3.5.0 Release Notes"
  - id: lgb
    resource: https://github.com/microsoft/LightGBM/blob/master/docs/Features.rst
    title: "LightGBM: Features"
  - id: lgbparam
    resource: https://github.com/microsoft/LightGBM/blob/master/docs/Parameters.rst
    title: "LightGBM: Parameters"
  - id: cat
    resource: https://catboost.ai/docs/en/concepts/algorithm-main-stages_cat-to-numberic
    title: "CatBoost: Transforming categorical features"
  - id: optuna
    resource: https://github.com/optuna/optuna
    title: "Optuna: README"
  - id: shap
    resource: https://github.com/shap/shap
    title: "SHAP: README"
  - id: skops
    resource: https://github.com/skops-dev/skops/blob/main/docs/persistence.rst
    title: "skops: Secure persistence"
---

# 한 줄 정의

scikit-learn은 전처리, 모델, 평가를 `fit`과 `predict`라는 같은 모양으로 쓰게 해 주는 Python 머신러닝 라이브러리이고, XGBoost는 table 데이터에서 강한 gradient boosting 모델을 그 모양 그대로 제공하는 라이브러리다.

# 핵심 용어

- **feature와 label**: 모델에 넣는 입력 컬럼(`X`)과 맞혀야 하는 정답(`y`).
- **data leakage**: 예측할 때는 알 수 없는 정보가 학습에 섞여 점수가 부풀려지는 것.
- **Pipeline**: 전처리와 모델을 estimator 하나로 묶어 train에만 `fit`되게 하는 도구.
- **precision과 recall**: 찍은 것 중 맞은 비율, 찾아야 할 것 중 찾은 비율.
- **decision threshold**: 확률을 "맞다/아니다"로 자르는 기준. 기본은 0.5다.
- **cross-validation**: 데이터를 fold로 나눠 돌아가며 검증해 점수의 평균과 흔들림을 보는 방법.
- **overfitting**: 학습 데이터의 잡음까지 외워 새 데이터에서 성능이 떨어지는 것.
- **gradient boosting**: 작은 tree를 차례로 더하며 앞에서 틀린 만큼을 다음 tree가 배우는 방법.
- **drift**: 운영 중 입력의 분포나 입력과 정답의 관계가 학습 때와 달라지는 것.

# 외워둘 숫자

- 확인한 버전: scikit-learn 1.10.0(2026-12-09, Python 3.12 이상), XGBoost 3.5.0(2026년 12월)[^pypi][^x35]
- `train_test_split`의 기본 test 비율: 0.25[^tts]
- 기본 decision threshold: 확률 0.5[^threshold]
- XGBoost 기본값: `learning_rate` 0.3, `max_depth` 6, `lambda` 1, `max_bin` 256[^xparam]
- LightGBM 기본값: `num_leaves` 31, `min_data_in_leaf` 20[^lgbparam]
- `HistGradientBoosting`이 스스로 early stopping을 켜는 크기: 10,000 row 초과[^ens]

# 전체 정리

## 시작하기: 설치와 문제 유형

규칙을 손으로 쓰기 어렵고, 과거의 예시가 많을 때 쓴다. 규칙이 몇 줄로 끝나면 `if`가 낫다.

```bash
uv pip install scikit-learn xgboost pandas
```

macOS에서 XGBoost를 불러올 때 `libomp` 오류가 나면 `brew install libomp`로 OpenMP 런타임을 설치한다.

문제를 먼저 유형으로 바꾼다. 유형이 정해지면 쓸 모델과 metric이 좁혀진다.

| 알고 싶은 것 | 유형 | 처음 쓸 모델 |
|---|---|---|
| 떠날까, 안 떠날까 | binary classification | `LogisticRegression` |
| 문의가 배송, 환불, 상품 중 무엇인가 | multiclass classification | `LogisticRegression` |
| 다음 주에 몇 개 팔릴까 | regression | `Ridge`, `PoissonRegressor` |
| 비슷한 회원끼리 묶기 (정답 없음) | clustering | `KMeans` |
| 평소와 다른 주문 찾기 | anomaly detection | `IsolationForest` |
| 검색 결과의 순서 정하기 | ranking | `XGBRanker` |

시작할 때 꼭 하는 일은 **baseline**이다. `DummyClassifier`(가장 흔한 답만 하는 모델)나 "지난주와 같다"는 규칙의 점수를 먼저 적어 둔다. 이것을 못 이기면 모델이 아니라 데이터나 문제 정의를 다시 본다.

## 전처리와 Feature Engineering

대부분의 모델은 문자열과 결측을 받지 못한다. 그대로 넣으면 `could not convert string to float: 'basic'` 오류가 난다.[^prep]

| 데이터 | 방법 | 조심할 것 |
|---|---|---|
| 숫자, 크기가 제각각 | `StandardScaler` | 이상치에 끌려간다 |
| 숫자, 이상치 있음 | `RobustScaler` | 중앙값과 사분위수를 쓴다 |
| 범주, 종류가 적다 | `OneHotEncoder(handle_unknown="ignore")` | 종류만큼 컬럼이 늘어난다 |
| 범주, 순서가 있다 | `OrdinalEncoder(categories=[...])` | 순서를 직접 적는다 |
| 범주, 종류가 수백 개 | `TargetEncoder` | 정답을 쓰므로 leakage 위험 |
| 결측 | `SimpleImputer(add_indicator=True)` | 비었다는 사실도 정보다 |

**scaling이 필요한 모델이 따로 있다.** 거리나 regularization을 쓰는 선형 모델, SVM, KNN, K-Means는 필요하다. tree 모델은 크기 순서만 보므로 필요 없다.

**Target Encoding**은 범주를 그 범주의 정답 평균으로 바꾼다. `TargetEncoder`의 `fit_transform`은 안에서 데이터를 나눠 자기 정답을 안 보게 한다. 그래서 `fit(X, y).transform(X)`와 결과가 다르다.[^te]

**Feature Engineering**은 모델이 알기 쉬운 컬럼을 만드는 일이다. 모델을 바꾸는 것보다 효과가 큰 때가 많다. 날짜는 "마지막 주문 후 며칠"로, 금액은 log로, 이력은 "최근 30일 주문 수"로 바꾼다. 만든 컬럼마다 예측하는 순간에 알 수 있는 값인지 확인한다.

## split과 cross-validation

나누는 방법은 "운영에서 어떤 새 데이터를 만나는가"를 흉내 내는 것이다.[^cv]

| 상황 | 도구 |
|---|---|
| 일반 분류 | `StratifiedKFold(5, shuffle=True, random_state=0)` |
| 회귀 | `KFold(5, shuffle=True, random_state=0)` |
| 한 회원의 row가 여럿 | `GroupKFold` |
| 시간 순서가 있다 | `TimeSeriesSplit` |

```python
for train, test in TimeSeriesSplit(n_splits=3).split(np.arange(8)):
    print(train, test)
```

```text
[0 1] [2 3]
[0 1 2 3] [4 5]
[0 1 2 3 4 5] [6 7]
```

시계열에서는 `gap`도 쓴다. "7일 뒤"를 예측한다면 학습 끝과 검증 시작 사이를 7일 띄워야 실제와 같다.

```python
cv = cross_validate(model, X_train, y_train, cv=StratifiedKFold(5, shuffle=True, random_state=0),
                    scoring=["average_precision", "roc_auc"])
```

예제 모델의 average precision은 `[0.543 0.503 0.47 0.539 0.532]`, 평균 0.517에 표준편차 0.027이었다. **두 모델의 차이가 이 흔들림보다 작으면 이겼다고 말하지 않는다.**

불균형을 맞추려고 oversampling(SMOTE 등)을 쓴다면 반드시 나눈 **뒤에** train에만 한다. 먼저 늘리면 거의 같은 row가 양쪽에 들어간다.[^imb]

## 모델별 특징

| 모델 | 강한 곳 | 약한 곳 | scaling |
|---|---|---|---|
| Logistic Regression, Ridge | 빠르고 계수로 설명된다. 적은 데이터 | 조건의 조합을 못 찾는다 | 필요 |
| Decision Tree | 규칙을 그림으로 보여준다 | 혼자서는 쉽게 overfitting | 불필요 |
| Random Forest | 튜닝을 거의 안 해도 무난하다 | 모델 파일이 크다 | 불필요 |
| Gradient Boosting | table 데이터에서 대개 가장 정확하다 | parameter를 맞춰야 한다 | 불필요 |
| SVM (RBF kernel) | 작은 데이터의 복잡한 경계 | row가 많으면 느리다 | 필요 |
| KNN | 학습이 없다 | 예측할 때 느리다 | 필요 |

scikit-learn 안에도 gradient boosting이 둘 있다. row가 수만 개를 넘으면 값을 최대 255개 구간으로 묶어 계산하는 `HistGradientBoostingClassifier`가 훨씬 빠르고, 결측과 범주도 그대로 받는다.[^ens]

**tree 모델은 학습에서 본 범위 밖을 예측하지 못한다.** `y = 3x`를 0~99로 가르친 뒤 `x = 200`을 물으면 XGBoost는 297, 선형 회귀는 600이라고 답했다. 계속 늘어나는 매출은 절대값 대신 "지난달 대비 증가율"을 예측하게 바꾼다.

Logistic Regression의 regularization 세기는 1.10부터 `C`가 아니라 `alpha`로 준다. `alpha = 1 / C`이고 클수록 세다. `C`는 1.14에서 없어진다.[^hl110]

## 군집과 차원 축소

정답이 없을 때 쓴다. **K-Means**는 중심점 k개를 정하고 가까운 점끼리 **cluster**(묶음)로 만든다.[^clus]

| 알고리즘 | k를 정해야 하나 | 알맞은 모양 |
|---|---|---|
| `KMeans` | 그렇다 | 둥글고 크기가 비슷한 cluster |
| `DBSCAN` | 아니다. 대신 거리 `eps` | 모양이 제각각, 잡음이 있다 |
| `HDBSCAN` | 아니다 | cluster마다 밀도가 다르다 |

k는 **silhouette score**(자기 cluster에 얼마나 가깝고 옆 cluster와 먼지, −1~1)로 비교한다. 중심 4개로 만든 데이터에서 잰 값이다.

```text
k  inertia  silhouette
2     9253       0.636
3     4375       0.608
4     1205       0.728
5     1106       0.621
```

inertia(중심까지 거리의 제곱합)는 k를 늘리면 늘 줄어드니 혼자 보면 안 된다. 그리고 점수가 좋아도 "이 cluster에 다른 쿠폰을 보낼 이유가 있는가"에 답하지 못하면 쓸모없다. scaling을 빼먹으면 단위가 큰 컬럼 하나가 결과를 정한다.

**PCA**는 컬럼 여러 개를 정보가 가장 많은 방향 몇 개로 줄인다. `PCA(n_components=0.9)`는 분산의 90%를 지키는 만큼만 남긴다. 손글씨 숫자 예제의 64개 컬럼이 21개로 줄었다.[^decomp] 계산은 빨라지지만 컬럼의 뜻이 사라져 설명이 어려워진다.

## metric 고르기

metric은 "무엇이 틀리면 얼마나 아픈가"를 숫자로 옮긴 것이다.[^metric] 모델보다 먼저 정한다.

| metric | 답하는 질문 | 쓸 때 |
|---|---|---|
| accuracy | 전체 중 몇 %를 맞혔나 | 비율이 비슷할 때만 |
| precision | 찍은 것이 맞나 | 헛짚으면 비쌀 때(계정 정지) |
| recall | 놓치지 않았나 | 놓치면 비쌀 때(사기, 질병) |
| F1 | 둘의 조화평균 | 하나의 숫자가 필요할 때 |
| ROC AUC | 순위를 잘 매기나 | 불균형이 심하지 않을 때 |
| average precision | 드문 쪽의 순위를 잘 매기나 | 불균형 데이터 |
| log loss, Brier score | 확률값 자체가 맞나 | 확률로 기댓값을 계산할 때 |
| MAE | 평균 몇 개 틀리나 | 이상치에 덜 흔들리는 회귀 |
| RMSE | 크게 틀린 것에 벌을 더 준다 | 큰 오차가 치명적인 회귀 |
| R² | 평균만 답하는 모델보다 얼마나 낫나 | 회귀 모델끼리 비교 |

**불균형 데이터에서 ROC AUC는 좋아 보이기 쉽다.** 예제 모델은 ROC AUC가 0.89인데 average precision은 0.52다. 정상인 95%를 잘 구분한 것이 점수를 끌어올린 탓이다.

multiclass에서는 평균 내는 방법을 정한다. `average="macro"`는 class마다 똑같이 치고, `"weighted"`는 개수만큼 무게를 준다. 드문 class가 중요하면 macro를 본다.

## threshold와 Probability Calibration

threshold를 비용으로 정하는 이유는 단계에서 설명했다. 코드로는 test를 건드리지 않고 안쪽 cross-validation으로 고른다.[^threshold]

```python
tuned = TunedThresholdClassifierCV(model, scoring="f1", cv=5).fit(X_train, y_train)
tuned.best_threshold_      # 예제에서는 0.22
```

**calibration**은 "확률 0.3이라고 한 100명 중 실제로 30명쯤 떠나는가"를 맞추는 일이다. 순위만 쓰면 필요 없지만, `확률 × 고객 가치`로 예산을 짤 때는 꼭 필요하다.[^calib]

확률이 틀어지는 흔한 원인은 **class weight**다. `class_weight="balanced"`나 `scale_pos_weight`는 드문 쪽에 무게를 줘 recall을 올리지만 확률을 부풀린다. 같은 XGBoost로 잰 결과다.

| | 평균 예측 확률 | Brier score (낮을수록 좋다) | average precision |
|---|---|---|---|
| 실제 이탈 비율 | 0.049 | - | - |
| `scale_pos_weight=19.6` | 0.264 | 0.108 | 0.511 |
| 위에 calibration을 더함 | 0.049 | 0.032 | 0.518 |

순위(average precision)는 거의 같은데 확률은 다섯 배로 부풀어 있었다.

```python
CalibratedClassifierCV(model, method="sigmoid", cv=5).fit(X_train, y_train)
```

`method`는 데이터가 적으면 `sigmoid`, 많으면 `isotonic`, class가 여럿이면 1.8에 들어온 `temperature`를 쓴다.[^hl18] `calibration_curve`로 그림을 그려 확인한다.

## hyperparameter 탐색: Grid, Random, Optuna

**hyperparameter**는 학습으로 배우지 않고 사람이 정하는 값이다. tree 깊이, regularization 세기가 그렇다.

| 방법 | 어떻게 | 언제 |
|---|---|---|
| `GridSearchCV` | 모든 조합을 다 해 본다 | 값이 두세 개뿐일 때 |
| `RandomizedSearchCV` | 분포에서 정한 횟수만 뽑는다 | 기본 선택 |
| `HalvingRandomSearchCV` | 적은 데이터로 추려 가며 키운다 | 후보가 많고 학습이 길 때 |
| Optuna | 앞의 결과를 보고 다음 후보를 고른다 | 학습 한 번이 비쌀 때 |

Grid는 항목이 늘 때마다 횟수가 곱해진다. Random은 예산을 먼저 정할 수 있다.[^grid] Pipeline 안의 값은 `단계이름__parameter`로 쓴다.

```python
search = RandomizedSearchCV(model, {"clf__alpha": loguniform(1e-3, 1e2)},
                            n_iter=20, scoring="average_precision", cv=5, random_state=0)
search.fit(X_train, y_train)
```

Optuna는 `study.optimize(함수, n_trials=20)` 모양이고, 가망 없는 시도를 중간에 끊는 pruning도 있다.[^optuna]

기대는 낮춰 둔다. 예제에서 20번을 찾아 얻은 점수는 0.524, 손으로 적은 값은 0.519였다. **탐색으로 얻은 `best_score_`는 가장 운이 좋았던 점수**라 조금 부풀어 있다. 최종 점수는 한 번도 안 쓴 test로 잰다.

## XGBoost parameter와 LightGBM, CatBoost

XGBoost는 residual의 gradient와 2차 미분값(hessian)을 함께 써서 나눌 자리를 정하고, 목적 함수에 tree의 복잡도에 대한 벌점을 넣는다.[^xmodel] 맞추는 순서는 이렇다.[^xparam]

| 순서 | parameter (기본값) | 하는 일 |
|---|---|---|
| 1 | `learning_rate` (0.3), `n_estimators` | 0.05쯤으로 낮추고 tree 수는 early stopping에 맡긴다 |
| 2 | `max_depth` (6), `min_child_weight` (1) | 복잡도. overfitting이면 깊이를 줄이고 weight를 올린다 |
| 3 | `subsample` (1), `colsample_bytree` (1) | row와 컬럼을 일부만 써 tree끼리 다르게 만든다 |
| 4 | `reg_lambda` (1), `reg_alpha` (0), `gamma` (0) | regularization. 마지막에 조금 |
| 상황 | `scale_pos_weight` (1) | 불균형. 순위만 쓰면 도움이 되지만 확률은 틀어진다[^xtune] |

3.3부터 pandas의 `category` 컬럼을 따로 설정하지 않아도 그대로 받는다.[^x33] `str` 컬럼은 여전히 `astype("category")`로 바꿔야 한다.

| | tree를 키우는 방식 | 특징 |
|---|---|---|
| XGBoost | level-wise(깊이별)가 기본 | 문서와 사용처가 많다. GPU |
| LightGBM | leaf-wise. loss가 가장 줄 leaf부터[^lgb] | 큰 데이터에서 빠르다. 작은 데이터는 `num_leaves`를 줄인다 |
| CatBoost | 좌우 대칭 tree | 범주를 순서를 섞어 가며 정답 통계로 바꿔 준다[^cat] |

셋의 정확도 차이는 대개 작다. 팀이 이미 쓰는 것을 고르고, 시간은 feature에 쓴다.

## 해석: Permutation Importance와 SHAP

"왜 이 회원이 떠난다고 했나"에 답해야 할 때 쓴다. 질문이 둘이라 도구도 둘이다.

| 질문 | 도구 |
|---|---|
| 모델 전체에서 무엇이 중요한가 | `permutation_importance` |
| 이 예측 하나는 왜 이런가 | SHAP |

**Permutation Importance**는 컬럼 하나를 뒤섞고 점수가 얼마나 떨어지는지 본다. tree 모델에 들어 있는 `feature_importances_`는 값의 종류가 많은 컬럼을 부풀리는 편향이 있어 이쪽이 낫다.[^perm] 예제에서는 이렇게 나왔다.

```text
days_since   0.450
channel      0.134
orders       0.009
grade        0.001
amount      -0.005
```

두 컬럼이 거의 같은 정보를 담으면 하나를 섞어도 다른 하나가 대신해 둘 다 안 중요해 보인다.[^perm]

**SHAP**은 게임 이론의 Shapley value로 예측 하나를 컬럼별 기여로 나눈다.[^shap] 230일째 안 온 회원의 예다. 기준값 −3.01에 기여를 모두 더하면 log-odds가 되고, 확률로 바꾸면 0.57이다.

```text
days_since +4.00 · amount +0.17 · grade +0.04 · orders -0.30 · channel -0.61
```

둘 다 **모델이 무엇을 봤는지**를 말할 뿐 원인을 말하지는 않는다. "방문 간격을 줄이면 안 떠난다"는 A/B 테스트로 확인할 일이다.

## 저장과 배포: joblib, skops, ONNX

전처리까지 든 Pipeline을 통째로 저장한다.[^persist]

| 형식 | 불러올 때 필요한 것 | 보안 |
|---|---|---|
| `joblib`, `pickle` | 같은 버전의 라이브러리 | **열기만 해도 코드가 실행될 수 있다** |
| `skops` | 같은 버전의 라이브러리 | 모르는 타입을 거부하고 목록으로 보여준다 |
| ONNX | `onnxruntime`만. Python이 없어도 된다 | 코드가 아니라 계산 그래프 |
| XGBoost `.ubj`, `.json` | XGBoost | 버전이 바뀌어도 읽히는 공식 형식[^xsave] |

joblib의 위험은 다섯 줄이면 재현된다.

```python
class Evil:
    def __reduce__(self):
        return (print, ("이 줄은 load만 해도 실행된다",))

joblib.dump(Evil(), "evil.joblib")
joblib.load("evil.joblib")      # 이 줄은 load만 해도 실행된다
```

그래서 남이 준 `.joblib`은 열지 않는다. 꼭 받아야 하면 `skops`로 받고, 불러오기 전에 `get_untrusted_types`가 알려 주는 타입을 확인한다.[^skops]

**scikit-learn은 다른 버전에서 저장한 모델을 지원하지 않는다.** 경고(`InconsistentVersionWarning`)만 나오고 값이 조용히 달라질 수 있다.[^persist] 모델 파일 옆에 라이브러리 버전, 학습 데이터의 기간, 점수, git commit을 적어 둔다.

ONNX로 바꾼 뒤에는 결과를 비교한다. 예제에서는 1,797건의 답이 모두 같았고 확률 차이는 최대 0.0000005였다. 모든 모델이 변환되지는 않는다. 서버는 앱이 켜질 때 모델을 한 번만 읽는다. API로 여는 방법은 [FastAPI](fastapi.md)를 본다.

## 운영: drift, 재현성, GPU

모델은 배포한 날부터 낡는다. 데이터가 바뀌기 때문이다.

| 이름 | 무엇이 바뀌나 | 찾는 법 |
|---|---|---|
| data drift | 입력의 분포 | 학습 때와 컬럼별로 비교(PSI, KS test) |
| concept drift | 입력과 정답의 관계 | 정답이 모인 뒤 실제 성능을 잰다 |

**PSI(Population Stability Index)**는 두 분포를 구간별 비율로 비교한 값이다. 평균 3만 원인 주문 금액으로 재 보니 분포가 같을 때 0.005, 평균이 3만 3천 원이 되자 0.361이었다. 흔히 0.1을 넘으면 주의, 0.2나 0.25를 넘으면 점검이라고 보지만 관례일 뿐이다. 정답이 늦게 오는 문제(이탈은 한 달 뒤에 안다)에서는 입력과 예측 분포를 먼저 본다.

**재현성**은 `random_state`를 고정하고 라이브러리 버전을 lock 파일에 묶어 지킨다. 버전이 바뀌면 seed가 같아도 결과가 달라질 수 있다.

**GPU**는 XGBoost에서 `device="cuda"` 한 줄이다.[^xgpu] scikit-learn은 일부 estimator가 PyTorch와 CuPy 배열을 그대로 받아 GPU에서 계산한다(Array API). 아직 experimental이고 설정으로 켜야 한다.[^arrayapi] 수만 row라면 CPU로 충분하다.

## 고르는 기준과 버전 변화

| 상황 | 고를 것 |
|---|---|
| table, 숫자와 범주, label이 있다 | Logistic Regression을 baseline으로, 그다음 gradient boosting |
| 글 분류, label이 수천 개 이상 | embedding + Logistic Regression |
| 글 분류, label이 없다 | LLM API로 시작하고 결과를 모은다 |
| 이미지, 음성 | 사전 학습된 딥러닝 모델 |
| 규칙으로 설명된다 | 모델을 쓰지 않는다 |

LLM에 table을 붙여 넣고 이탈 확률을 물으면 숫자가 부를 때마다 달라지고, 근거 있는 확률이 아니다. 반대로 문의 내용에서 "환불을 원하는가"를 뽑아 **feature로 만드는 일**에는 LLM이 좋다. 둘을 섞어 쓴다. 벡터로 바꾸는 방법은 [임베딩 모델](embedding-models.md)에 있다.

scikit-learn은 6개월쯤마다 새 버전이 나온다. 없앨 기능은 미리 `FutureWarning`으로 알린다. 최근에 바뀐 것은 이렇다.

| 버전 | 바뀐 것 |
|---|---|
| 1.8 (2025-12) | `temperature` calibration, Array API로 GPU 계산 확대[^hl18] |
| 1.9 (2026-06) | 학습 진행을 보여주는 callback (experimental)[^hl19] |
| 1.10 (2026-12) | tree와 random forest가 범주를 그대로 받는다. `C` 대신 `alpha`[^hl110] |

CI에서 `python -W error::FutureWarning`으로 테스트를 돌리면 올리기 전에 깨질 곳을 안다.

## 더 깊이

- **Text feature**: `TfidfVectorizer`로 글을 숫자로 바꾼다. [공식 문서](https://scikit-learn.org/stable/modules/feature_extraction.html)
- **Anomaly detection**: `IsolationForest`, `LocalOutlierFactor`. [공식 문서](https://scikit-learn.org/stable/modules/outlier_detection.html)
- **Feature selection**: `RFECV`, `SelectFromModel`. 반드시 Pipeline 안에 넣는다. [공식 문서](https://scikit-learn.org/stable/modules/feature_selection.html)
- **선형 모델 전체**: Lasso, Elastic-Net, GLM, Quantile regression. [공식 문서](https://scikit-learn.org/stable/modules/linear_model.html)
- **Model inspection**: Partial Dependence Plot으로 feature와 예측의 관계를 그린다. [공식 문서](https://scikit-learn.org/stable/inspection.html)
- **모델 고르기 지도**: 데이터 크기와 문제로 따라가는 그림. [공식 문서](https://scikit-learn.org/stable/machine_learning_map.html)
- **XGBoost의 범주형 feature**: 범주를 다루는 방식과 저장. [공식 문서](https://github.com/dmlc/xgboost/blob/v3.5.0/doc/tutorials/categorical.rst)

# 면접 질문

## data leakage가 무엇이고 어떻게 막나요?

예측하는 순간에는 알 수 없는 정보가 학습에 들어가는 것이다. 흔한 경로는 셋이다. 나누기 전에 전체 데이터로 전처리를 `fit`한다. 결과가 나온 뒤에 생기는 컬럼을 feature로 쓴다. 시계열을 무작위로 섞어 나눈다.

전처리와 feature 선택을 Pipeline에 넣고 cross-validation에 통째로 넘겨 막는다.[^pitfalls] 무작위 숫자 1만 컬럼에서 feature를 먼저 고르면 accuracy가 84%까지 나왔고, Pipeline 안에서 고르니 51%였다. 점수가 너무 좋으면 먼저 leakage를 의심한다.

## accuracy가 96%인데 왜 좋은 모델이 아닐 수 있나요?

불균형 데이터에서는 다수만 답해도 accuracy가 높다. 이탈이 4.9%면 "아무도 안 떠난다"가 95%를 맞힌다.

그래서 precision과 recall을 나눠 보고, 확률의 순위는 average precision으로 비교한다. 그다음 놓친 비용과 헛짚은 비용을 정해 threshold를 고른다. 0.5를 그대로 쓰면 recall이 29%였고, 0.2로 낮추니 54%가 됐다.

## Random Forest와 Gradient Boosting은 무엇이 다른가요?

Random Forest는 row와 컬럼을 조금씩 다르게 뽑아 tree를 **따로** 만들고 평균을 낸다. 흔들림(variance)을 줄이는 방식이라 tree를 늘려도 overfitting이 잘 안 된다.

Gradient Boosting은 앞의 예측이 틀린 만큼을 다음 tree가 **이어서** 배운다. 더 정확할 때가 많지만 tree가 많으면 overfitting이 되니 `learning_rate`를 낮추고 early stopping으로 멈춘다.[^xsk]

## 시계열 데이터는 어떻게 검증하나요?

섞지 않는다. 과거로 학습하고 바로 뒤의 미래로 검증하는 `TimeSeriesSplit`을 쓴다.[^cv] 7일 뒤를 예측한다면 `gap`으로 그만큼 띄운다.

feature도 확인한다. "월평균 매출"에 예측하려는 날 이후의 값이 들어가면 leakage다. `shift`로 하루를 민 뒤 이동 평균을 구한다. baseline은 "지난주 같은 요일의 값"으로 둔다.

## 모델을 운영에 올릴 때 무엇을 챙기나요?

전처리까지 든 Pipeline을 통째로 저장하고 라이브러리 버전을 고정한다. scikit-learn은 버전이 다르면 저장한 모델을 지원하지 않는다.[^persist] joblib 파일은 열기만 해도 코드가 실행될 수 있어 출처를 아는 것만 연다. Python 없이 돌려야 하면 ONNX로 바꾼다.

배포한 뒤에는 입력 분포와 예측 분포를 학습 때와 비교하고, 정답이 모이면 실제 성능을 잰다. 떨어지면 다시 학습하고, 옛 모델과 비교해 이길 때만 바꾼다.

# 최신 동향

- **scikit-learn 1.10 (2026년 12월)**: decision tree와 random forest가 `categorical_features="from_dtype"`으로 범주를 그대로 받는다. `LogisticRegression`의 `C`는 `alpha`로 바뀌고 1.14에서 사라진다. 저장해 둔 탐색 범위는 거꾸로 뒤집어야 한다.[^hl110]
- **XGBoost 3.5 (2026년 12월)**: 확률 분포를 예측하는 `reg:normal`이 생기고 범주 분할의 기본이 one-hot으로 바뀌었다. 공식 문서는 이전 버전에서 맞춘 tree 수와 regularization을 다시 확인하라고 권한다.[^x35]
- **XGBoost 3.3 (2026년 6월)**: pandas `category` 컬럼 지원이 기본으로 켜졌다. `enable_categorical=True`를 적지 않아도 된다.[^x33]
- **scikit-learn과 GPU (2025년 12월, 1.8)**: PyTorch와 CuPy 배열을 그대로 받는 estimator가 크게 늘었다. 아직 experimental이다.[^hl18]

# 이어지는 레슨

## 먼저

- [pandas와 NumPy](pandas-numpy.md): 모델에 넣을 DataFrame을 만들고 결측과 dtype을 다루는 방법
- [Python](python.md): 모델 코드가 도는 언어와 가상 환경

## 다음

- [임베딩 모델](embedding-models.md): 글을 벡터로 바꿔 feature로 쓰는 방법
- [FastAPI](fastapi.md): 저장한 모델을 API로 여는 방법
- [Streamlit과 Plotly](streamlit-plotly.md): 예측 결과를 확인하는 화면을 만드는 방법

[^pitfalls]: scikit-learn: Common pitfalls and recommended practices
[^compose]: scikit-learn: Pipelines and composite estimators
[^prep]: scikit-learn: Preprocessing data
[^te]: scikit-learn: TargetEncoder
[^threshold]: scikit-learn: Tuning the decision threshold
[^cv]: scikit-learn: Cross-validation
[^tts]: scikit-learn: train_test_split
[^ens]: scikit-learn: Ensembles
[^clus]: scikit-learn: Clustering
[^decomp]: scikit-learn: Decomposing signals in components
[^metric]: scikit-learn: Metrics and scoring
[^calib]: scikit-learn: Probability calibration
[^grid]: scikit-learn: Tuning the hyper-parameters
[^perm]: scikit-learn: Permutation feature importance
[^persist]: scikit-learn: Model persistence
[^arrayapi]: scikit-learn: Array API support
[^imb]: imbalanced-learn: Common pitfalls
[^hl18]: scikit-learn 1.8 Release Highlights
[^hl19]: scikit-learn 1.9 Release Highlights
[^hl110]: scikit-learn 1.10 Release Highlights
[^pypi]: PyPI: scikit-learn
[^xmodel]: XGBoost: Introduction to Boosted Trees
[^xsk]: XGBoost: Using the Scikit-Learn Estimator Interface
[^xparam]: XGBoost: Parameters
[^xtune]: XGBoost: Notes on Parameter Tuning
[^xsave]: XGBoost: Introduction to Model IO
[^xgpu]: XGBoost: GPU Support
[^x33]: XGBoost 3.3.0 Release Notes
[^x35]: XGBoost 3.5.0 Release Notes
[^lgb]: LightGBM: Features
[^lgbparam]: LightGBM: Parameters
[^cat]: CatBoost: Transforming categorical features
[^optuna]: Optuna: README
[^shap]: SHAP: README
[^skops]: skops: Secure persistence
