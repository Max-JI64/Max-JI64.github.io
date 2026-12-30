---
title: "2025 성남시 공공데이터 공모전 - 장려상 수상"
description: "성남시 고령층의 소비 특성을 분석해 성남사랑상품권 연계 정책을 먼저 적용할 전통시장 4곳을 선정한 프로젝트입니다."
publishedAt: 2026-09-01
category: "공모전"
period: "2025. 03. 12. - 2025. 05. 14."
role: "2인 팀 · 데이터 분석"
award: "장려상"
stack: ["Python", "웹 크롤링", "탐색적 요인분석", "K-means++", "Folium"]
outcome: "분당구 33개 상권을 5개 요인과 4개 군집으로 구조화하고, 시범 전통시장 4곳을 선정해 장려상을 수상했습니다."
keywords: ["성남시 공공데이터", "고령층 소비", "성남사랑상품권", "상권 분석", "탐색적 요인분석", "K-means++", "Folium", "정책 제안"]
thumbnail: "/projects/2025-seongnam-public-data-contest/award-photo.png"
heroImage: "/projects/2025-seongnam-public-data-contest/award-photo.png"
heroImageAlt: "얼굴을 비식별 처리한 2025 성남시 공공데이터 활용·분석 아이디어 공모전 장려상 수상 사진"
featured: false
homeRecent: false
draft: false
repository: "https://github.com/Seungwoo-JI64/Seongnam_publicdata_2025"
---

## 프로젝트 한눈에 보기

성남시의 카드 매출과 지역상권 데이터를 결합해 고령층 소비 특성을 분석하고, 성남사랑상품권 연계 정책을 먼저 적용할 전통시장 4곳을 선정했다. 매출 규모만으로 후보를 고르지 않고 연령, 성별, 업종, 시간대와 점포 규모를 함께 비교했다.

이 프로젝트에서 맡은 역할은 <strong>데이터 분석</strong>이다. 여러 기관과 웹페이지에 흩어진 자료를 상권 단위로 결합하고, 29개 변수를 탐색적 요인분석과 K-means++로 구조화했다. 분석 결과는 Folium 지도와 시장별 비교 자료로 정리했으며, 프로젝트는 <strong>2025년 성남시 공공데이터 활용·분석 아이디어 공모전 장려상</strong>을 수상했다.

| 구분 | 내용 |
| --- | --- |
| 과제명 | 지역상품권·지역상권 연계 노인 소비자 지원방안, 시범 상권 선정을 중심으로 |
| 기간 | 2025. 03. 12. - 2025. 05. 14. |
| 참여 형태 | DATA TADA, 2인 팀 |
| 담당 | 데이터 수집, 전처리, 통계 분석, 군집화와 공간 시각화 |
| 분석 결과 | 분당구 33개 상권을 5개 요인과 4개 군집으로 구분하고 시범 전통시장 4곳 선정 |
| 외부 성과 | 장려상 수상 |

## 해결하려던 문제

고령층은 생필품 구매에서 지역 상점과 같은 오프라인 채널을 많이 이용하지만, 성남시 카드 이용 금액과 지역상품권 결제 횟수 및 객단가는 다른 연령대보다 낮게 나타났다. 막연히 고령층 소비를 늘리자는 제안보다, 정책을 어디에서 먼저 시험할지 정하는 기준이 필요했다.

분석 질문은 두 가지로 좁혔다.

1. 성남시에서 고령층 소비 특성이 두드러지는 상권은 어디인가?
2. 지역상품권 이용 장벽을 낮추는 정책을 어느 상권에 먼저 적용할 것인가?

## 담당 역할과 데이터 구성

- 신한카드의 2023년 및 2024년 성남시 카드 매출 자료를 분석했다.
- 한국조폐공사의 지역사랑상품권 결제 자료를 수집했다.
- 성남시상권활성화재단과 경기도 상권영향분석서비스에서 상권별 매출, 점포와 업종 구성 자료를 수집했다.
- 웹에 흩어진 자료를 크롤링하고 상권명을 기준으로 결합했다.
- 탐색적 요인분석, K-means++ 군집분석과 Folium 공간 시각화를 수행했다.
- 군집과 요인 점수를 결합한 선별 규칙을 만들고 정책안을 정리했다.

성남시 3개 구를 비교한 자료에서 분당구의 카드 및 지역상품권 매출 규모가 수정구와 중원구보다 최소 3배 이상 높았다. 상권별 소비 특성을 구체적으로 비교하기 위해 분석 범위를 분당구로 좁히고, <strong>2024년 2분기 상권 단위 데이터셋</strong>을 구성했다.

## 전통시장을 분석 대상으로 좁히기

분당구 상권은 발달상권, 골목상권과 전통시장으로 나뉜다. 유형별 연령대 평균 매출 비율을 비교했을 때 전통시장에서 40대부터 60대의 매출 비율이 상대적으로 높았다. 생활권과 가까운 입지도 함께 고려해 정책 시범 상권의 유형을 전통시장으로 한정했다.

이는 성남시 전체 상권을 평가한 결과가 아니다. 정책 후보를 구체적인 시장 단위까지 좁히기 위한 분석 범위 설정이다.

## 29개 변수를 5개 상권 특성으로 축약하기

요일별 매출은 평일과 주말로, 시간대별 매출은 주간, 저녁과 야간으로 재구성했다. 분포의 왜도와 첨도가 큰 서비스업, 소매업과 음식업 점포 수에는 `log(1+x)` 변환을 적용했다. 단위가 다른 변수는 평균 0, 표준편차 1로 표준화했다.

### 구현 사례 1. 낮은 KMO와 연령대별 매출 비율 재계산

상권별 소비 특성을 몇 가지 공통요인으로 묶을 수 있을지 확인하려고 변수 간 상관관계가 요인분석에 적합한지 나타내는 KMO를 계산했다. 전체 KMO가 0.423에 그쳐 변수별 값을 낮은 순으로 정렬했다.

| KMO가 가장 낮은 세 변수 | 변수별 KMO |
| --- | ---: |
| 소매업 10대 매출 비율 | 0.152 |
| 서비스업 10대 매출 비율 | 0.222 |
| 음식업 40대 매출 비율 | 0.246 |

가장 낮은 두 값이 모두 10대 매출 비율이었다. 세 업종에서 10대를 공통으로 제외하고, 상권별로 각 업종의 20대 이상 매출을 새 분모로 삼았다. 예를 들어 10대가 10%, 20대가 18%였다고 가정하면 재계산한 20대 비율은 18 ÷ 90 × 100으로 20%다. 이렇게 하면 업종마다 남은 연령대의 비율을 합쳤을 때 다시 100%가 된다.

<details class="implementation-details">
<summary>변수별 KMO와 서비스업 매출 비율을 계산한 Python 코드</summary>

[공모전 분석 노트북](https://github.com/Seungwoo-JI64/Seongnam_publicdata_2025/blob/main/분석소스파일/분석소스파일.ipynb)의 1차, 2차 KMO 검정 부분에서 발췌했다. `temp1`은 업종별 연령대 비율을 모은 표로, 한 행이 상권 하나다. 소매업과 음식업에도 같은 행 단위 계산을 적용했다.

```python
kmo_all, kmo_model = calculate_kmo(scale_data)
kmo_df = pd.DataFrame({
    '변수명': scale_data.columns,
    'KMO': kmo_all
}).sort_values(by='KMO')
print(kmo_df.head(10))

cols_service = [
    '서비스업-20대비율', '서비스업-30대비율', '서비스업-40대비율',
    '서비스업-50대비율', '서비스업-60대이상비율'
]
subset_service = temp1[cols_service]
row_sum_service = subset_service.sum(axis=1)
normalized_service = subset_service.div(row_sum_service, axis=0) * 100
```

</details>

변수를 다시 표준화한 뒤 전체 KMO는 <strong>0.423에서 0.475로</strong> 올랐다. 여전히 통상적인 판단 기준인 0.5를 밑돌았고, 상권 33개에 비해 남은 변수도 29개로 많았다. 이 때문에 요인점수는 시범 시장 후보의 특성을 탐색하고 비교하는 데만 사용했다.

요인 수를 정하기 위해 회전 전 누적 설명 분산을 확인했다. 다섯 번째 요인에서 처음 80%를 넘어 5개 요인을 선택했다. 이어 Varimax 회전을 적용하고 절댓값 0.5 이상의 요인적재량을 중심으로 의미를 해석했다.

<figure style="width: 80%; margin-inline: auto; text-align: center;">
  <img src="/projects/2025-seongnam-public-data-contest/analysis-workflow.png" alt="점포 수와 매출 비율 29개 변수를 탐색적 요인분석으로 5개 요인으로 줄인 뒤 K-means 군집분석으로 연결하는 흐름" width="2400" height="1350" loading="lazy" />
  <figcaption>29개 변수를 5개 공통요인으로 줄인 뒤 상권 군집을 구성했다.</figcaption>
</figure>

| 요인 | 양의 방향 | 음의 방향 |
| --- | --- | --- |
| Fa1 | 중장년층 및 여성의 생필품 소비 중심 | 30대 남성 직장인 중심 |
| Fa2 | 젊은 남성 및 야간 음식 소비 중심 | 중장년 여성 및 주간 소비 중심 |
| Fa3 | 주말 및 저녁 소비 중심 | 평일 및 주간 오피스 소비 중심 |
| Fa4 | 고령층 대상 서비스업 중심 | 40대 중심 소비 |
| Fa5 | 대규모 복합상권 | 소규모 상권 |

## 33개 상권을 4개 군집으로 구분하기

한 상권에서 여러 요인 점수가 동시에 높게 나왔다. 가장 높은 점수 하나로 상권을 분류하면 소비 시간대나 업종 구성의 차이를 놓칠 수 있어, 다섯 점수의 조합이 비슷한 상권을 K-means++로 묶었다.

### 구현 사례 2. 군집 3개와 4개의 실루엣 점수 비교

군집을 늘릴수록 군집 안의 상권들이 중심에 얼마나 더 가까워지는지 살펴보니, 그 변화가 완만해지는 지점은 3개와 4개 부근이었다. 두 후보를 비교하기 위해 각 상권이 이웃 군집보다 자기 군집에 얼마나 더 가까운지 나타내는 실루엣 점수를 확인했다.

| 군집 수 | 평균 실루엣 점수 |
| ---: | ---: |
| 2 | 0.5452 |
| 3 | 0.5554 |
| 4 | 0.4725 |
| 5 | 0.4310 |

<strong>분리도는 3개에서 가장 높았다.</strong> 공모전에서는 4개로 나눈 결과를 채택하고, 각 군집의 요인점수 분포를 비교해 중장년층 소비가 두드러진 군집 3과 군집 0을 추가로 살폈다. 이 분석만으로는 군집을 3개로 나눴을 때보다 4개로 나눴을 때 정책 후보를 더 잘 고를 수 있다고 판단하기 어렵다.

<details class="implementation-details">
<summary>요인점수로 군집 수 2 ~ 9개를 비교한 Python 코드</summary>

분석 노트북의 요인점수 계산과 실루엣 점수 비교 부분을 발췌했다. `fa`는 5개 요인으로 적합한 모형이다. 군집 수를 바꿀 때마다 초기화 방식과 난수 시드, 초기화 횟수를 동일하게 설정했다.

```python
factor_scores_df = pd.DataFrame(
    fa.transform(scale_data),
    columns=[f"FA{i+1}" for i in range(fa.n_factors)],
    index=scale_data.index
)
data = factor_scores_df
k_range = range(2, 10)
silhouette_scores = []

for k in k_range:
    kmeans = KMeans(
        n_clusters=k, random_state=42, n_init=10, init="k-means++"
    )
    cluster_labels = kmeans.fit_predict(data)
    silhouette_avg = silhouette_score(data, cluster_labels)
    silhouette_scores.append({
        'k': k,
        'silhouette_score': silhouette_avg
    })

silhouette_df = pd.DataFrame(silhouette_scores)
```

군집이 6개일 때 평균 점수는 0.4231, 7개는 0.3557, 8개는 0.3259, 9개는 0.3292였다.

</details>

<figure style="width: 80%; margin-inline: auto; text-align: center;">
  <img src="/projects/2025-seongnam-public-data-contest/cluster-validation.png" alt="Elbow Method와 실루엣 점수로 네 개 군집을 선택하고 군집별 상권 수를 확인한 결과" width="2400" height="1350" loading="lazy" />
  <figcaption>Elbow Method와 실루엣 점수 비교 결과, 최종 4개 군집에 속한 상권 수.</figcaption>
</figure>

| 군집 | 상권 수 | 해석 |
| --- | ---: | --- |
| 0 | 8개 | 중장년층 여성 중심의 대규모 복합상권 |
| 1 | 13개 | 20대 및 30대 남성 중심 복합상권과 고령층 여성 의원 상권이 섞인 유형 |
| 2 | 6개 | 특정 연령대에 치우치지 않은 전 연령층 복합상권 |
| 3 | 6개 | 중장년층 소비 비중이 높은 지역상권 |

<figure style="width: 80%; margin-inline: auto; text-align: center;">
  <img src="/projects/2025-seongnam-public-data-contest/market-cluster-map.png" alt="군집별 색상 마커로 표시한 분당구 지역상권 Folium 지도" width="1074" height="768" loading="lazy" />
  <figcaption>Folium 지도에서 상권의 위치, 유형과 군집을 함께 비교할 수 있도록 구성했다.</figcaption>
</figure>

## 시범 전통시장 4곳을 고른 기준

고령층 소비 특성이 두드러진 군집 3의 상권 6곳 중 전통시장 3곳을 먼저 골랐다. 군집 0에도 중장년 여성의 생활용품 구매와 주간 소비가 함께 나타나는 전통시장이 있는지 살폈다.

### 구현 사례 3. 요인점수로 돌고래시장을 추가한 기준

군집 0에서는 <strong>Fa1이 양수이고 Fa2가 음수</strong>인 전통시장을 찾았다. 두 조건을 모두 충족한 돌고래시장이 네 번째 후보가 됐다. 군집 3의 전통시장에는 이 점수 조건을 적용하지 않았다.

| 시장 | 군집 | Fa1 | Fa2 |
| --- | ---: | ---: | ---: |
| 금호시장 | 3 | 4.61 | 0.00 |
| 분당우성시장 | 3 | 3.51 | 2.54 |
| 미래타운제2종합시장 | 3 | 2.53 | 1.86 |
| 돌고래시장 | 0 | 0.92 | -3.49 |

<details class="implementation-details">
<summary>군집별로 전통시장 후보를 추출한 Python 코드</summary>

분석 노트북의 시범 상권 선정 부분에서 두 셀을 발췌했다. `store_clust`에는 상권 정보와 소수 둘째 자리까지 반올림한 요인점수, 군집 번호가 들어 있다.

```python
store_clust[
    (store_clust["cluster"] == 3)
    & (store_clust["상권종류"] == "전통시장")
].sort_values(by="cluster")

store_clust[
    (store_clust["cluster"] == 0)
    & (store_clust["FA1"] > 0)
    & (store_clust["FA2"] < 0)
    & (store_clust["상권종류"] == "전통시장")
]
```

</details>

<figure style="width: 80%; margin-inline: auto; text-align: center;">
  <img src="/projects/2025-seongnam-public-data-contest/pilot-market-selection-rule.png" alt="군집 3과 군집 0의 상권 위치, 군집 0의 조건 중 Fa1 양수만 표시된 발표 자료" width="2400" height="1350" loading="lazy" />
  <figcaption>발표 자료에는 군집 0의 Fa1 조건만 표시했다. 실제 분석 코드와 보고서에는 Fa2가 음수라는 조건도 포함했다.</figcaption>
</figure>

후보를 고른 뒤 2024년 2분기 매출총액과 매출건수를 상권 유형별로 나눠 내림차순으로 순위를 매겼다. 전통시장 9곳 중 분당우성시장과 금호시장은 두 지표 모두 각각 1위와 9위였다. 같은 군집에 속해도 거래 규모가 크게 달라 점포 구성과 매출을 시장별로 함께 확인했다.

| 시장 | 분석 자료에서 확인한 특성 |
| --- | --- |
| 금호시장 | 점포 수 220개로 분당구 9개 전통시장 중 가장 크지만 매출총액과 매출건수는 모두 9위 |
| 돌고래시장 | 점포 수 112개로 소매업 점포가 많고 모든 업종에서 고령층 매출 비율이 높음. 매출총액 6위, 매출건수 3위 |
| 분당우성시장 | 매출총액과 매출건수가 모두 1위이며 소매업에서 60대 이상 여성의 매출 비율이 높음 |
| 미래타운제2종합시장 | 점포 수 39개로 가장 작지만 매출총액 3위, 매출건수 4위이며 소매업에서 60대 이상 여성 소비가 활발함 |

<figure style="width: 80%; margin-inline: auto; text-align: center;">
  <img src="/projects/2025-seongnam-public-data-contest/pilot-market-retail-composition.png" alt="돌고래시장, 금호시장, 분당우성시장과 미래타운제2종합시장의 소매업 점포 구성 비교" width="2400" height="1350" loading="lazy" />
  <figcaption>후보 시장의 소매업 점포에서 식료품점과 의류점 등 생활밀착형 업종 구성을 비교했다.</figcaption>
</figure>

네 시장 반경 200m 안의 65세 이상 인구는 총 <strong>15,029명</strong>으로 추산했다. 이 수치는 실제 정책 수혜자 수가 아니라 후보 시장 주변의 잠재 이용 인구를 살펴보기 위한 추정치다.

## 분석 결과를 정책안으로 연결하기

1. 전통시장에 지류형 성남사랑상품권 수령 창구를 설치한다.
2. 공공근로와 연계한 무료 배달로 이동이 불편한 고령층의 접근성을 보완한다.
3. 상품권 잔액 환급 기준을 완화해 소액 구매의 부담을 낮춘다.

2025년 4월 분당구 60대 이상 이용자의 결제량 자료에서는 지류형 상품권이 카드형보다 약 14배 많았다. 이 비교는 해당 시점과 연령대의 결제량에 한정되며, 모든 기간의 선호를 뜻하지 않는다.

## 결과와 확인된 한계

- 분당구 상권 33개를 5개 공통요인과 4개 군집으로 구조화했다.
- 군집과 요인 방향을 함께 사용하는 선별 규칙으로 시범 전통시장 4곳을 선정했다.
- 분석 결과를 Folium 지도와 후보 시장 비교 자료로 시각화했다.
- 성남사랑상품권 수령, 배달과 환급 기준에 관한 정책안 3가지를 제안했다.
- 최종 결과물은 공모전에서 장려상을 수상했다.

이 분석은 정책 시범 운영 후보를 정한 결과다. 정책을 실제로 시행하거나 매출 증가, 고령층 복지 개선과 비용 절감 효과를 검증하지 않았다. 15,029명도 실제 수혜자 수가 아니며, 요인과 군집은 작은 분석 단위에서 만든 탐색적 분류다. 따라서 인과관계나 절대적인 상권 등급으로 해석하지 않는다.

## 판단과 시행착오

<details class="decision-log-disclosure">
  <summary><span>의사결정 기록 보기</span><small>1개 사례</small></summary>
  <div class="decision-log-list">
    <article class="decision-log-item" data-step="01">
      <p class="decision-log-eyebrow">해석 가능한 결과 만들기</p>
      <h3>계산이 끝난 EFA 결과를 그대로 사용하지 않았다</h3>
      <p><strong>상황</strong> 첫 탐색적 요인분석은 설명력이 낮고 요인의 의미도 불분명했다. 의미가 다른 변수들이 같은 방향으로 나타나거나 한 상권에서 여러 성격의 점수가 함께 높아, 계산은 완료됐지만 정책 후보를 설명하기 어려웠다.</p>
      <p><strong>판단과 행동</strong> 어떤 변수들이 한 요인으로 묶였는지 적재량을 다시 읽고, 그 요인에 붙인 이름으로 실제 상권의 소비 패턴을 설명할 수 있는지 살폈다. 해석을 흐리는 변수를 정리하며 분석을 반복했다.</p>
      <p><strong>결과와 한계</strong> 같은 군집에 속한 금호시장과 분당우성시장도 거래 규모는 크게 달랐다. 군집으로 후보를 좁힌 뒤에는 각 시장의 점포 구성과 매출을 다시 살펴야 하는 이유가 분명해졌다.</p>
    </article>
  </div>
</details>

## 관련 자료

- [발표 자료 PDF](/projects/2025-seongnam-public-data-contest/presentation.pdf)
- [분석보고서 PDF, 개인정보 포함 앞 4페이지 제거본](/projects/2025-seongnam-public-data-contest/analysis-report.pdf)
- [분석 데이터 및 소스 코드](https://github.com/Seungwoo-JI64/Seongnam_publicdata_2025)
