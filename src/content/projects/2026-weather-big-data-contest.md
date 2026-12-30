---
title: "2026 날씨 빅데이터 콘테스트 - 우수상 수상"
description: "기상·공간 데이터를 결합해 강원도 전신주 138만 개의 상대적 산불 취약도를 산출하고, 점검 우선순위를 대시보드로 구현한 프로젝트입니다."
publishedAt: 2026-05-01
updatedAt: 2026-09-01
category: "공모전"
period: "2026. 05. 01. - 2026. 08. 05."
award: "우수상(기상청장상)"
stack: ["Python", "GeoPandas", "LightGBM", "SHAP", "QGIS"]
outcome: "전신주 1,387,831개 중 118,805개를 고위험 점검 대상으로 선별하고, 기상셀별 점검 우선순위를 제안했습니다."
keywords: ["날씨 빅데이터", "산불 위험 예측", "전신주 점검", "공간 분석", "LightGBM", "F2 Score", "SHAP", "기상셀"]
thumbnail: "/projects/2026-weather-big-data-contest/images/award-photo.jpg"
heroImage: "/projects/2026-weather-big-data-contest/images/contest-poster.png"
heroImageAlt: "2026 날씨 빅데이터 콘테스트 공고문"
featured: true
draft: false
---

## 프로젝트 한눈에 보기

기상 조건만으로 산불 위험을 설명하면 같은 강원도 안에서도 크게 달라지는 해안, 내륙, 산간 지역의 특성을 놓칠 수 있다. 이 프로젝트에서는 기상 관측값과 캐나다 산불기상지수, 지형, 토지피복, 도로 및 생활권 접근성을 결합해 산불 발생 조건을 분석했다. 분석 결과는 LightGBM 모델로 이어졌고, 모델이 산출한 상대적 위험도를 강원도 전신주 <strong>1,387,831개</strong>에 적용했다.

F2 Score로 정한 운영 기준에 따라 <strong>118,805개</strong>, 전체의 <strong>8.56%</strong>를 고위험 점검 대상으로 선별했다. 여기서 고위험은 산불 발생이 확정됐다는 뜻이 아니다. 실제 기상 조건과 주변 공간의 취약성을 함께 고려했을 때 먼저 점검할 필요가 있는 전신주를 뜻한다. 분석 결과와 점검 순서는 대시보드로 구현했으며, 프로젝트는 <strong>2026 날씨 빅데이터 콘테스트 우수상(기상청장상)</strong>을 수상했다.

<figure class="weather-award-figure">
  <img src="/projects/2026-weather-big-data-contest/images/award-photo.jpg" alt="2026 날씨 빅데이터 콘테스트 우수상 수상 현장" width="3024" height="4032" loading="eager" />
  <figcaption>3인 팀으로 참가해 문제 정의, 분석, 모델링, 대시보드 구현과 본선 발표를 진행했다. 사진의 맨 왼쪽이 Max.JI이다.</figcaption>
</figure>

### 담당 역할

- 산불 예방과 전신주 점검을 연결한 문제 정의 및 선행연구 검토
- 산불, 기상, 공간, 지형, 토지피복 데이터의 수집과 결합
- 기상셀과 비발생 대조군 설계, 탐색적 데이터 분석
- 파생변수 생성, 학습 데이터 구축, 후보 모델 비교와 LightGBM 선정
- F2 Score 운영 임계값 설정, SHAP 분석, 전신주 점검 우선순위 산출
- 산불 위험 경보 대시보드 기획과 구현
- 분석보고서와 발표자료 작성, 본선 발표와 대시보드 시연

### 대회 정보

| 구분 | 내용 |
| --- | --- |
| 대회명 | 2026 날씨 빅데이터 콘테스트 |
| 주최 | 기상청 |
| 프로젝트 기간 | 2026. 05. 01. - 2026. 08. 05. |
| 공모 분야 | 재난·안전 분야 |
| 공모 주제 | 기상 데이터 및 공간정보 기반 전력설비 인근 화재 위험도 분석 |
| 팀 구성 | 3명(본인 포함) |
| 대회 홈페이지 | https://bd.kma.go.kr/contest/ |

---

## 최종 산출물

최종 분석보고서에는 데이터 구성, EDA, 모델 비교, 운영 임계값과 전신주 예측 결과를 담았다. 본선 발표자료는 같은 내용을 문제 정의부터 현장 활용까지 15쪽으로 정리했다. 두 자료는 아래에서 바로 열어볼 수 있다.

<div class="weather-artifact-list">
  <details class="weather-artifact-viewer">
    <summary><span>최종 분석보고서</span><small>PDF 6쪽</small></summary>
    <div class="weather-embed-frame weather-pdf-frame">
      <iframe src="/projects/2026-weather-big-data-contest/analysis-report.pdf#view=FitH&amp;toolbar=1&amp;navpanes=0" title="기상·공간 기반 강원도 전신주 산불 위험 예측 최종 분석보고서" loading="lazy"></iframe>
    </div>
  </details>
  <details class="weather-artifact-viewer">
    <summary><span>본선 발표자료</span><small>PDF 15쪽</small></summary>
    <div class="weather-embed-frame weather-pdf-frame">
      <iframe src="/projects/2026-weather-big-data-contest/presentation.pdf#view=FitH&amp;toolbar=1&amp;navpanes=0" title="2026 날씨 빅데이터 콘테스트 본선 발표자료" loading="lazy"></iframe>
    </div>
  </details>
</div>

### 전신주 위험 경보 대시보드

강원도 전신주 약 138만 개를 지도에 한꺼번에 표시하면 위험이 집중된 지역과 점검 순서를 읽기 어렵다. 대시보드에서는 지역별 위험 집중도를 먼저 확인한 뒤, 선택한 지역의 기상 상태와 대표 고위험 전신주를 단계적으로 살펴볼 수 있도록 구성했다.

상단에는 전체 전신주 수와 해당 시각의 위험 전신주 수를 요약했다. 지도에서는 건조, 강풍, 영동 서풍계열, 강수 부족과 같은 현재 기상 조건과 위험 전신주 비율을 함께 확인할 수 있다. 상세 패널에서는 선택한 지역의 전체 전신주 수, 위험 전신주 수, 위험 비율, 현재 기상 상태와 대표 위험 전신주 목록을 제공한다.

<section class="weather-dashboard-viewer" aria-labelledby="weather-dashboard-title">
  <div class="weather-dashboard-heading">
    <h3 id="weather-dashboard-title">대시보드 직접 체험</h3>
    <p>지도 확대·축소, 기상 시점 변경, 지역 선택 기능을 페이지 안에서 사용할 수 있다.</p>
  </div>
  <div class="weather-embed-frame weather-dashboard-frame">
    <iframe src="/projects/2026-weather-big-data-contest/wildfire-risk-dashboard.html" title="강원도 전신주 산불 위험 경보 대시보드" loading="lazy" sandbox="allow-scripts allow-same-origin"></iframe>
  </div>
</section>

대시보드에서는 다음 순서로 점검 대상을 좁힌다.

1. 날짜별 위험 전신주 비율과 수량이 높은 지역을 확인한다.
2. 선택한 지역에서 위험점수가 높은 대표 전신주를 살펴본다.
3. 건조·강풍·강수 조건과 습도, 도로·WUI 정보를 함께 확인한다.
4. 가용 인력과 예산에 맞춰 상위 10% 또는 F2 기준으로 점검 대상을 정한다.

---

## 해결하려던 문제

강원도는 건조하고 강한 바람이 자주 발생해 산불 위험이 높은 지역이다. 특히 영동 지역에서는 양간지풍의 영향으로 겨울철 서풍계열 강풍이 두드러진다. 그러나 산불 위험을 하나의 기상지수나 행정구역 평균만으로 판단하면 지역마다 다른 건조와 바람의 조건, 사람의 접근이 많은 도로와 생활권 접경을 함께 설명하기 어렵다.

이 프로젝트의 목표는 기상과 공간 조건을 함께 분석해 상대적으로 취약한 전신주를 찾고, 제한된 인력과 비용 안에서 실제로 사용할 점검 우선순위를 만드는 것이었다.

### 출발점이 된 선행연구와 한계

박흥석 외(2009)는 강원도 5년간의 기상자료와 산불 발생자료를 분석하고, 10일 평균 미세연료수분지수(FFMC)를 이용한 로지스틱 산불발생확률모형을 제시했다. 캐나다 산불기상지수를 국내 산불 분석에 적용할 수 있다는 가능성을 보여준 연구였다.

재현 실험의 분류 정확도는 <strong>63.6%</strong>였다. 논문은 지역별 기상자료를 더 세밀하게 분류할 필요가 있다고 설명했다. 또한 10일 평균 FFMC를 중심으로 구성한 모형만으로는 강원도 내부의 해안·내륙·산간 차이와 지형, 토지피복, 도로, 생활권 조건까지 다루기 어려웠다.

이번 프로젝트는 FFMC가 포착한 연료 건조 상태를 출발점으로 삼았다. 여기에 여섯 개 산불기상지수와 시간 단위 기상자료, 공간정보를 더하고 분석 단위를 전신주까지 확장했다.

| 선행연구에서 남은 과제 | 이번 프로젝트의 확장 |
| --- | --- |
| 10일 평균 FFMC 중심의 모형 | FFMC, DMC, DC, ISI, BUI, FWI와 시간 단위 기상자료를 함께 사용했다. |
| 지역별 기상자료의 세분화 필요 | 관측소의 영향권을 기준으로 강원도를 나누고 ASOS·AWS 관측값을 보간했다. |
| 기상 조건 중심의 설명 | 지형, 토지피복, 도로와 생활권-WUI 접근성을 결합했다. |
| 산불 위험과 설비 점검의 연결 부족 | 모델 점수를 약 138만 개 전신주에 적용해 점검 우선순위로 바꿨다. |

<details>
<summary>캐나다 산불기상지수 6종의 의미</summary>

캐나다 산불기상지수 시스템(Canadian Forest Fire Weather Index System)은 기온, 상대습도, 풍속, 최근 24시간 강수량을 이용해 산림 연료의 건조 상태와 예상 산불 행동을 계산한다.

| 구분 | 지수 | 의미 |
| --- | --- | --- |
| 연료 수분 코드 | FFMC | 낙엽과 가는 표층 연료의 수분 상태로, 빠르게 변하는 발화 가능성과 관련된다. |
| 연료 수분 코드 | DMC | 느슨하게 쌓인 중간층 유기물의 수분 상태를 나타낸다. |
| 연료 수분 코드 | DC | 깊고 치밀한 유기층의 장기 건조 상태를 나타낸다. |
| 산불 행동 지수 | ISI | FFMC와 풍속을 결합해 초기 확산 가능성을 나타낸다. |
| 산불 행동 지수 | BUI | DMC와 DC를 결합해 연소에 이용될 수 있는 연료량을 나타낸다. |
| 산불 행동 지수 | FWI | ISI와 BUI를 결합해 예상 산불 강도를 나타낸다. |

이 지수들은 각각 위험등급으로 사용하지 않고 기상, 공간, 지형, 토지피복 변수와 함께 모델에 입력했다.

</details>

> <strong>선행연구 출처</strong>
>
> 박흥석·이시영·채희문·이우균(2009), 「캐나다 산불 기상지수를 이용한 산불발생확률모형 개발: 강원도 지역 산불발생을 중심으로」, 『한국방재학회논문집』, 9(3), 95-100.

> <strong>캐나다 산불기상지수 출처</strong>
>
> Van Wagner, C. E. (1987), *Development and Structure of the Canadian Forest Fire Weather Index System*, Forestry Technical Report 35, Canadian Forestry Service, Ottawa.

### 분석 결과를 점검 기준으로 바꾸기

실제 산불은 최종 학습 데이터의 9.11%였다. 대부분을 비산불로 예측해도 정확도가 높게 나올 수 있으므로 모델은 AUPRC로 비교했다. 운영 단계에서는 산불을 놓치지 않는 재현율과 점검 대상 수를 함께 고려하기 위해 F2 Score로 임계값을 정했다.

모델 점수는 발생확률이 아니라 전신주 사이의 상대적인 취약도를 비교하는 기준으로 사용했다. 분석의 목표는 위험이 높은 설비와 주변 구간에 점검 자원을 먼저 배분하는 데 있었다.

---

## 데이터 구성과 분석 설계

산불, 기상, 공간, 산불기상지수 데이터는 공간과 시간의 단위가 서로 다르다. 산불과 전신주는 점 좌표이고, 기상자료는 관측소와 시각을 기준으로 쌓인다. 먼저 이 단위를 맞춘 다음, 산불이 발생한 조건과 비교할 비발생 대조군을 구성했다.

<div id="행정구역-대신-92개-기상셀-사용" aria-hidden="true"></div>

### 구현 사례 1. 산불 좌표에 발생 시각의 기상을 연결하기

강원도는 넓고 지형이 복잡해 같은 시군 안에서도 고도와 해안·내륙 조건에 따라 날씨가 달라진다. 행정구역 평균을 사용하면 산불 현장의 기상 조건이 희석될 수 있어, 관측지점의 영향권을 반영하는 Voronoi 기반 셀을 구축했다.

각 셀의 기상값은 주변 ASOS·AWS 관측값에 거리의 역제곱 가중치를 적용하는 IDW 방식으로 보간했다. 이 과정을 거쳐 강원도를 92개 기상셀로 나눴다. 산불, 대조군, 전신주는 좌표에 따라 셀에 배정하고, 소속 셀과 기준시각에 맞는 시간별 기상을 연결했다.

<figure class="weather-wide-figure" style="width: 80%; margin-inline: auto; text-align: center;">
  <img src="/projects/2026-weather-big-data-contest/images/weather-cell-idw.png" alt="기상 관측지점에서 92개 기상셀과 IDW 보간값을 생성하는 과정" width="3600" height="2025" loading="lazy" />
  <figcaption>관측지점의 영향권을 나누고 IDW로 시간별 기상을 보간한 과정.</figcaption>
</figure>

기상셀은 산불 특성을 비교하기 위한 세 가지 기후지형유형으로 다시 구분했다. 기존 영동 지역의 21개 셀은 <strong>영동 해안형</strong>으로 유지했다. 영서 지역에서는 고도, 기온, 일교차, 풍속, 습도를 비교해 동쪽 고고도 산지축의 27개 셀을 <strong>고지·산간형</strong>으로 분리했고, 나머지 44개 셀을 <strong>영서 내륙형</strong>으로 구분했다. 이 유형은 위험등급이 아니라 강원도 안의 기후와 지형 차이를 나눠 해석하기 위한 기준이다.

| 기후지형유형 | 셀 수 | 보고서에서 확인한 배경 특성 |
| --- | ---: | --- |
| 영동 해안형 | 21 | 중심고도 91m, 평균기온 12.66°C, 평균습도 67.60%의 저고도·저습·강풍성 해안 기후 |
| 영서 내륙형 | 44 | 평균 일교차 10.85°C, 평균풍속 1.38m/s로 일교차가 크고 바람이 약한 내륙 기후 |
| 고지·산간형 | 27 | 중심고도 709m, 평균기온 9.26°C로 고도가 높고 기온이 낮은 산지 기후 |

산불이 난 지점과 관측소의 좌표가 달라 두 자료를 좌표로 바로 합칠 수 없었다. 먼저 산불 지점을 포함하는 기상셀을 찾고, <strong>기상셀 ID와 발생일시</strong>가 모두 일치하는 시간별 기상값을 가져왔다. 같은 셀이라도 오전과 오후의 풍속이 다르고, 같은 시각이라도 셀마다 습도가 다르기 때문이다.

<details class="implementation-details"><summary>산불 좌표를 기상셀에 배정하고 시간별 관측값을 연결한 코드</summary>

강원도 산불과 날씨를 탐색한 노트북에서 두 단계를 발췌했다. 먼저 산불 지점을 왼쪽에 두고 공간 결합해 어느 셀에도 속하지 않는 기록까지 확인했다.

```python
fire_gdf = gpd.GeoDataFrame(
    fire,
    geometry=gpd.points_from_xy(fire["경도"], fire["위도"]),
    crs="EPSG:4326",
)
joined = gpd.sjoin(
    fire_gdf,
    grid[["기상셀ID", "기후권역", "geometry"]],
    how="left",
    predicate="within",
).drop(columns=["index_right"])
unmatched = joined[joined["기상셀ID"].isna()].copy()
matched = joined[joined["기상셀ID"].notna()].copy()
```

초기 공간 결합에서 산불 기록 3,405건 중 4건은 셀이 배정되지 않아 제외했다. 남은 3,401건에 대해 발생 시점의 기상과 직전 24시간의 기상 특성을 연결했다.

```python
fire_hourly = fire_cells.merge(
    hourly24.add_prefix("발생시각_"),
    left_on=["기상셀ID", "발생일시"],
    right_on=["발생시각_기상셀ID", "발생시각_일시"],
    how="left",
)
```

3,401건은 초기 탐색 단계에서 위치를 연결한 건수다. 아래 모델 학습에 사용한 산불 표본은 1,553건이다. 같은 셀 안에서는 같은 시각의 기상값을 공유하므로 개별 산불 지점의 국지적인 바람 차이까지 구분할 수는 없다.

</details>

<div id="산불과-세-종류의-비발생-대조군-비교" aria-hidden="true"></div>

### 구현 사례 2. 산불이 나지 않은 시점과 장소를 고르는 기준

산불이 난 장소에서 시각만 바꿔 비교하면 습도와 바람의 차이는 볼 수 있지만 도로까지의 거리나 경사는 그대로다. 그래서 같은 장소의 다른 시점, 비슷한 계절 조건의 다른 장소, 일반적인 배경 조건을 나누어 비발생 표본을 만들었다.

| 표본 | 건수 | 구성 방식 | 비교 목적 |
| --- | ---: | --- | --- |
| `Target 1` 산불 | 1,553 | 실제 산불이 발생한 위치와 시각 | 발생 당시의 기상과 공간 조건을 확인한다. |
| `Target 0A` 시간 대조군 | 7,738 | 산불 위치는 유지하고 다른 비발생 시점의 기상을 연결 | 같은 장소에서 기상 조건의 차이를 비교한다. |
| `Target 0B1` 공간 대조군 | 4,652 | 기후지형유형과 공간층을 고려한 비발생 위치에 산불의 월별, 시간대별 분포를 적용 | 비슷한 계절 조건에서 위치에 따른 차이를 비교한다. |
| `Target 0B2` 배경 대조군 | 3,102 | 다른 위치와 2020년부터 2021년까지의 시각을 층별로 무작위 추출 | 일반적인 비발생 조건을 학습한다. |

최종 학습 데이터는 산불 1,553건과 비발생 15,492건을 합쳐 17,045건이다. 산불 비율 9.11%는 대조군을 이렇게 뽑았을 때의 표본 구성비다. 강원도에서 임의의 지점과 시각에 산불이 날 확률로 해석할 수는 없다.

<details class="implementation-details"><summary>산불과 같은 위치의 시간 대조군을 함께 분할하고 검증한 코드</summary>

산불 한 건과 그 위치에서 뽑은 시간 대조군은 도로 접근성 등 여러 공간 특성이 같다. 행을 무작위로 나누면 같은 산불에서 만든 표본이 학습과 검증 양쪽에 들어갈 수 있다. 그래서 이 표본들에 같은 그룹 ID를 부여하고 그룹 단위로 5개 검증 묶음(fold)을 구성했다.

아래는 모델 튜닝 코드에서 학습과 검증 양쪽에 등장하는 그룹 수를 세는 함수다.

```python
def check_group_leakage(data: pd.DataFrame, splits: list[tuple[int, np.ndarray, np.ndarray]]) -> int:
    groups = data[GROUP_COL].astype(str).to_numpy()
    leakage = 0
    for _, train_idx, valid_idx in splits:
        leakage += len(set(groups[train_idx]).intersection(set(groups[valid_idx])))
    return leakage
```

최종 검증 예측 기록을 그룹별로 다시 집계한 결과, 9,307개 그룹 가운데 두 개 이상의 검증 묶음에 걸쳐 나타난 그룹은 0개였다. 이 확인은 같은 그룹의 분리 여부에 한정된다. 새로운 지역이나 다른 연도에서의 성능은 별도로 검증해야 한다.

</details>

### 사용한 데이터와 학습 파이프라인

| 데이터 | 주요 내용 | 분석에서의 역할 |
| --- | --- | --- |
| 산불 발생자료 | 2020~2021년 강원도 산불의 위치와 발생 시각 | 실제 산불 표본과 발생 시기 분석 |
| 기상 관측자료 | ASOS·AWS의 기온, 습도, 풍속, 강수량, 기압 | 시점 기상과 직전 24·48시간, D-1~D-3 조건 생성 |
| 공간자료 | DEM, 토지피복, 도로, 임도, 등산로 | 고도·경사와 접근성, 산림·생활권 접경 조건 산출 |
| 캐나다 산불기상지수 | FFMC, DMC, DC, ISI, BUI, FWI | 연료 건조도, 초기 확산 가능성, 예상 화재 강도 반영 |
| 전신주 공간자료 | Pole ID, 경도, 위도 | 전신주별 위험점수와 점검 우선순위 산출 |

거리 변수는 한쪽으로 긴 분포를 완화하기 위해 `log(1+x)`로 변환했다. 풍향과 사면방향은 0도와 360도가 이어지는 원형 변수이므로 sin과 cos 값으로 바꿨다. 시간, 기상, 공간·지형, 산불기상지수, 토지피복을 조합해 후보 변수군을 구성했다.

<figure class="weather-wide-figure" style="width: 80%; margin-inline: auto; text-align: center;">
  <img src="/projects/2026-weather-big-data-contest/images/model-training-pipeline.png" alt="산불과 세 종류의 대조군을 기상·공간·산불기상지수·토지피복 변수와 연결한 모델 학습 파이프라인" width="3600" height="2025" loading="lazy" />
  <figcaption>학습 표본 구성부터 후보 모델 비교와 최종 LightGBM 선정까지의 흐름.</figcaption>
</figure>

---

## 핵심 EDA

EDA에서는 산불이 언제, 어떤 기상과 공간 조건에서 집중되는지 확인했다. 단순 발생 건수만 비교하지 않고, 산불 고유 노출 1,150건마다 동일 기상셀, 연도, 월, 시각 조건을 갖는 비발생 후보를 최대 5개씩 연결했다. 이를 바탕으로 산불 시점의 습도, 강수, 바람, 산불기상지수가 평소와 어떻게 달랐는지 비교했다.

여기서 <strong>비발생 대조군</strong>은 산불이 발생한 지역과 같은 기상셀에서 동일한 연도·월·시간대에 산불이 발생하지 않은 시점을 골라 만든 비교 표본이다. 계절, 지역, 시간대 조건을 맞춘 뒤 산불 발생 여부에 따라 기상 차이를 비교했다.

### 2월과 10월, 낮 시간대에 집중된 산불

월별 발생 건수는 10월부터 이듬해 5월 사이에 집중됐고, 2월과 10월에 큰 피크가 나타났다. 영동 해안형과 고지·산간형은 2월 집중도가 두드러졌다. 영서 내륙형은 2월과 10월뿐 아니라 3월부터 5월까지 발생이 이어져 산불 발생 기간이 상대적으로 길었다.

시간대별로는 전체 산불의 약 88%가 오전 9시부터 오후 4시 사이에 발생했다. 야간 발생은 상대적으로 적었다. 이 분포만으로 인간 활동이 산불의 원인이라고 단정할 수는 없지만, 계절적 건조 조건과 낮 시간대의 활동이 함께 작용했을 가능성은 확인할 수 있었다.

<figure class="weather-wide-figure" style="width: 80%; margin-inline: auto; text-align: center;">
  <img src="/projects/2026-weather-big-data-contest/images/eda-month-hour.png" alt="기후지형유형별 월별·시간대별 산불 발생 건수" width="4769" height="1469" loading="lazy" />
  <figcaption>기후지형유형별 월별·시간대별 산불 발생 분포.</figcaption>
</figure>

### 발생 순간보다 길게 이어진 저습 상태

습도는 비발생 대조군과 비교했을 때 가장 일관된 차이를 보였다. 산불 발생 전 직전 24시간 최저습도는 34.70%로 대조군보다 4.76%포인트 낮았다. 직전 24시간 평균습도는 59.35%로 4.14%포인트 낮았고, 전날 최저습도는 36.31%로 5.11%포인트 낮았다.

발생 시점과 직전 24시간, 48시간의 최저·평균습도는 모두 대조군보다 약 3~5%포인트 낮았다. 세 기후지형유형에서 같은 방향의 차이가 나타났으며, 고지·산간형에서는 직전 24시간 최저습도가 6.83%포인트, 전날 최저습도가 8.39%포인트 낮아 하강 폭이 가장 컸다.

산불과 관련된 건조 신호는 발생 순간에만 나타난 일시적 저습이 아니었다. 발생 전날부터 이어진 낮은 습도가 더 안정적으로 관찰됐다.

<figure class="weather-wide-figure" style="width: 80%; margin-inline: auto; text-align: center;">
  <img src="/projects/2026-weather-big-data-contest/images/eda-humidity-control.png" alt="산불 발생 시점과 매칭 비발생 대조군의 습도 비교" width="2310" height="1590" loading="lazy" />
  <figcaption>산불 발생 시점과 같은 조건으로 매칭한 비발생 대조군의 습도 비교.</figcaption>
</figure>

### 강수 부족은 누적 건조의 배경이었다

산불 발생 전에는 단기 강수량뿐 아니라 마지막 유효 강수 이후의 경과시간에서도 차이가 나타났다.

<figure class="weather-wide-figure" style="width: 65%; margin-inline: auto; text-align: center;">
  <img src="/projects/2026-weather-big-data-contest/images/eda-rain.png" alt="산불 발생 시점과 매칭 비발생 대조군의 강수량 비교" width="2310" height="1590" loading="lazy" />
  <figcaption>영서에서 72시간 강수 결핍 최대</figcaption>
</figure>

강수 차이는 습도만큼 직접적이지 않았지만, 산불 발생 전에는 단기·누적 강수 부족이 함께 나타났다. 연료를 충분히 적실 만한 강수가 오래 없었고, 마지막 강수 이후 더 긴 시간이 지난 뒤 습도가 크게 낮아지는 경향도 확인됐다. 

산불 발생지의 강수 결핍은 세 권역에서 공통적으로 나타났으며, 영서 내륙형에서 72시간 누적 강수량이 대조군 대비 3.74mm 낮게 나타났다.


### 영동 해안형에서 두드러진 바람의 영향

강원도 전체를 묶으면 산불과 대조군의 직전 24시간 평균풍속 차이는 0.11m/s였고 신뢰구간은 0을 포함했다. 바람은 습도처럼 전 지역에서 일관되게 나타난 선행 신호가 아니었다.

<figure class="weather-wide-figure" style="width: 65%; margin-inline: auto; text-align: center;">
  <img src="/projects/2026-weather-big-data-contest/images/eda-wind-speed.png" alt="산불 발생 시점과 매칭 비발생 대조군의 풍속 비교" width="2310" height="1590" loading="lazy" />
  <figcaption>양간지풍은 영동, 특히 겨울에 증폭</figcaption>
</figure>

권역을 나누면 다른 양상이 보였다. 영동 해안형에서는 산불 발생 전 직전 24시간 평균풍속이 대조군보다 0.36m/s, 최대풍속은 0.49m/s 높았다. 서풍계열 강풍 조건의 비율도 산불 29.10%, 대조군 19.15%로 9.94%포인트 차이가 났다. 겨울에는 이 차이가 16.49%포인트까지 커졌다.

반면 영서 내륙형에서는 직전 24시간 평균풍속과 최대풍속이 대조군보다 각각 0.02m/s, 0.06m/s 낮아 차이가 거의 없었다. 고지·산간형도 풍속보다 저습과 누적 건조가 더 뚜렷했다. 바람은 강원도 전체의 공통 위험 신호가 아니라 영동 해안형에서 산불 확산 가능성을 높이는 조건으로 해석했다.

### 발생 순간을 가장 일관되게 구분한 FFMC

캐나다 산불기상지수는 기온, 습도, 풍속, 강수량을 이용해 계산한 파생지표다. 산불 없이 배경 분포만 보더라도 영동 해안형은 겨울에, 영서 내륙형과 고지·산간형은 봄에 FWI가 상대적으로 높았다. 따라서 산불 시점의 지수를 연중 전체 비발생 시점과 단순 비교하면 계절과 권역의 차이가 산불 신호처럼 섞일 수 있다.

<figure class="weather-wide-figure" style="width: 80%; margin-inline: auto; text-align: center;">
  <img src="/projects/2026-weather-big-data-contest/images/eda-canada-ffmc.png" alt="산불 발생 시점과 매칭 비발생 대조군의 캐나다 산불 기상지수 비교" width="2310" height="1590" loading="lazy" />
  <figcaption>앞선 권역별 EDA와 캐나다 산불 기상지수의 경향이 동일하다</figcaption>
</figure>

동일 기상셀, 연도, 월, 시각으로 맞춘 비발생 대조군과 비교한 결과, 낙엽과 가는 표층 연료의 단기 건조 상태를 나타내는 FFMC가 가장 안정적인 공통 신호였다. 산불 시점의 FFMC 평균은 82.81, 대조군은 78.51로 산불 시점이 4.30 높았다. 반면 장기 누적 건조를 나타내는 DMC, DC, BUI는 전체 지역에서 발생 순간을 일관되게 구분하지 못했다. 따라서 산불 발생 순간의 단독 신호보다 누적 건조의 배경을 설명하는 지표로 해석했다.

권역별 수치도 모두 같은 조건으로 맞춘 비발생 대조군과 비교한 차이다. 영동 해안형에서는 초기 확산 가능성을 나타내는 ISI가 1.03, 예상 산불 강도를 나타내는 FWI가 1.74 높았다. 서풍계열 강풍이 두드러진 영동에서는 확산과 화재 강도 신호가 함께 커진 것이다. 영서 내륙형에서는 깊은 유기층의 장기 건조 상태를 나타내는 DC가 3.36, 연소에 이용될 수 있는 누적 연료량을 나타내는 BUI가 2.04 높아 누적 건조의 배경이 드러났다. 고지·산간형에서는 표층 연료의 단기 건조 상태를 나타내는 FFMC가 4.04 높아 단기 저습 신호가 우선했다.

### 생활권-WUI와 도로 접경에 치우친 발생지

<figure class="weather-wide-figure" style="width: 80%; margin-inline: auto; text-align: center;">
  <img src="/projects/2026-weather-big-data-contest/images/eda-wui-spatial.png" alt="생활권 WUI와 도로 주변에 집중된 산불 발생지의 공간 특성" width="2000" height="1200" loading="lazy" />
  <figcaption>생활권-WUI, 도로 접근성, 토지피복과 지형을 함께 비교한 공간 분석 결과.</figcaption>
</figure>

WUI(Wildland-Urban Interface)는 산림과 주거지 같은 인간 생활공간이 맞닿는 경계 지역을 뜻한다. 이 프로젝트에서는 공간 분석을 위해 도로·시가화·농업지역에서 100m 이내에 있거나 산림·초지·나지가 맞닿는 지점을 생활권-WUI로 분류했다.

토지피복과 도로 접근성을 이 기준으로 분석한 결과, 산불 발생지는 깊은 산림 내부보다 생활권과 산림이 맞닿는 지역에 집중됐다. 전체 발생지의 93.97%가 생활권-WUI에 포함됐고, WUI 발생지의 71.24%는 도로에서 10m 이내에 있었다. 같은 WUI 안에서도 산불 발생지는 대조군보다 도로에 평균 48.60m 가까웠다.

시가화·건조지역은 토지피복도에서 주거지, 상업·공업시설, 도로와 같은 건축물 및 인공 구조물이 자리한 지역을 묶은 분류다. 산불 발생지의 34.70%는 시가화·건조지역, 23.19%는 초지였고 산림지역은 17.05%였다. 대조군의 산림 비율은 약 59%였다. 발생지는 산림 피복 내부보다 사람의 활동 공간과 맞닿은 비산림 접경 피복에 더 많이 분포했다.

---

## 모델 구축과 선정

### 기상과 공간 조건을 함께 학습하는 후보 구성

입력 변수는 시간과 기후지형유형, 기상, 공간·지형, 산불기상지수, 토지피복으로 구성했다. 기상 변수는 습도와 강수 중심의 기본 조합과 기온, 풍속, 풍향, 기압까지 포함한 전체 조합을 비교했다. 산불기상지수는 FFMC·ISI·FWI 중심의 단기 조합, DMC·DC·BUI 중심의 장기 조합, 여섯 지수 전체 조합으로 나눴다. 토지피복 변수의 포함 여부도 별도로 비교했다.

HistGradientBoosting, LightGBM, XGBoost, CatBoost, RandomForest, ExtraTrees의 여섯 개 트리 기반 분류 알고리즘에 변수군과 불균형 처리 설정을 달리해 192개 후보를 구성했다. 후보 모델은 5-fold 교차검증으로 평가했고, 성능이 높은 모델의 하이퍼파라미터는 Optuna로 최적화했다.

### 정확도보다 AUPRC를 우선한 이유

최종 학습 데이터에서 실제 산불은 9.11%에 불과했다. 이런 데이터에서는 대부분을 비산불로 예측해도 정확도가 높게 나올 수 있다. 따라서 전체 정답률보다 실제 산불이 위험점수 상위에 얼마나 잘 모이는지를 봐야 했고, 정밀도와 재현율의 관계를 평가하는 AUPRC를 기준으로 사용하였다.

| 모델 | AUPRC | AUROC | Brier Score | Log Loss |
| --- | ---: | ---: | ---: | ---: |
| LightGBM | <strong class="weather-best-score">0.6932</strong> | 0.9121 | 0.0491 | 0.2443 |
| XGBoost | 0.6834 | <strong class="weather-best-score">0.9132</strong> | <strong class="weather-best-score">0.0478</strong> | 0.1829 |
| CatBoost | 0.6821 | 0.9105 | <strong class="weather-best-score">0.0478</strong> | <strong class="weather-best-score">0.1770</strong> |
| RandomForest | 0.6618 | 0.9045 | 0.0561 | 0.2063 |
| ExtraTrees | 0.6555 | 0.9000 | 0.0520 | 0.1958 |
| HistGradientBoosting | 0.6470 | 0.9082 | 0.0508 | 0.1802 |

XGBoost는 AUROC, CatBoost는 Log Loss에서 더 좋은 결과를 보였다. 그러나 산불 표본을 상위 위험군으로 선별하는 목적에 가장 가까운 AUPRC는 LightGBM이 0.6932로 가장 높았다. 이에 따라 LightGBM을 최종 모델로 선정했다.

---

## 점검을 위한 운영 기준과 성능

### 재현율과 점검 부담을 함께 본 F2 Score

산불 대응에서는 실제 산불을 낮은 위험으로 판단하는 오류가 초기 대응 기회를 놓치는 결과로 이어질 수 있다. 반대로 임계값을 지나치게 낮추면 비산불 표본까지 대량으로 고위험 대상에 포함돼 현장 점검 부담이 커진다.

이 두 조건을 함께 반영하기 위해 재현율에 정밀도보다 두 배의 가중치를 주는 F2 Score로 운영 임계값을 정했다. Fβ Score의 일반식은 다음과 같다.

<math display="block" style="font-size: 1.5rem;">
  <msub>
    <mi>F</mi>
    <mi>β</mi>
  </msub>
  <mo>=</mo>
  <mfrac>
    <mrow>
      <mo>(</mo>
      <mn>1</mn>
      <mo>+</mo>
      <msup>
        <mi>β</mi>
        <mn>2</mn>
      </msup>
      <mo>)</mo>
      <mo>×</mo>
      <mi>Precision</mi>
      <mo>×</mo>
      <mi>Recall</mi>
    </mrow>
    <mrow>
      <msup>
        <mi>β</mi>
        <mn>2</mn>
      </msup>
      <mo>×</mo>
      <mi>Precision</mi>
      <mo>+</mo>
      <mi>Recall</mi>
    </mrow>
  </mfrac>
</math>

여기서 Precision은 고위험으로 선별한 표본 중 실제 산불의 비율이고, Recall은 전체 산불 중 고위험군이 포착한 비율이다. β에 2를 대입하면 다음 식이 된다.

<math display="block" style="font-size: 1.5rem;">
  <msub>
    <mi>F</mi>
    <mn>2</mn>
  </msub>
  <mo>=</mo>
  <mfrac>
    <mrow>
      <mn>5</mn>
      <mo>×</mo>
      <mi>Precision</mi>
      <mo>×</mo>
      <mi>Recall</mi>
    </mrow>
    <mrow>
      <mn>4</mn>
      <mo>×</mo>
      <mi>Precision</mi>
      <mo>+</mo>
      <mi>Recall</mi>
    </mrow>
  </mfrac>
</math>

### 구현 사례 3. 재현율을 90%로 높이면 얼마나 더 선별해야 할까?

각 표본을 학습에서 제외한 모델로 예측한 뒤, 5개 검증 묶음의 예측값(OOF)을 모아 임계값을 바꿔 가며 비교했다. F2 Score가 가장 높은 임계값은 `0.019979`였다. 이때 산불 1,553건 중 1,118건을 포착했고 전체 검증 표본의 14.67%를 고위험으로 선별했다.

| 기준 | 재현율 | 정밀도 | 고위험 선별 | 산불 포착 | 오탐 |
| --- | ---: | ---: | ---: | ---: | ---: |
| F2 최대 | 71.99% | 44.72% | 2,500건 | 1,118건 | 1,382건 |
| 재현율 90% 이상 | 90.08% | 23.90% | 5,854건 | 1,399건 | 4,455건 |

재현율을 90% 이상으로 높이면 <strong>산불 281건을 더 포착하는 대신 오탐이 3,073건 늘었다.</strong> 고위험으로 분류하는 표본도 전체의 34.34%까지 늘어났다. 산불을 놓치는 위험과 선별 부담을 함께 고려해 F2가 가장 높은 지점을 기본 기준으로 택했다.

<details class="implementation-details"><summary>임계값을 고른 코드와 대조군별 오탐 결과</summary>

임계값 탐색 함수에서 발췌했다. F2가 같을 때는 재현율이 높은 쪽을, 재현율도 같으면 선별 비율이 낮은 쪽을 우선했다.

```python
curve = step2.threshold_curve(y_true, score)
if curve.empty:
    raise RuntimeError("threshold curve가 비어 있습니다.")
best_f2 = curve.sort_values(
    ["f2", "recall", "selected_rate", "threshold"],
    ascending=[False, False, True, False],
).iloc[0]
thresholds = {"best_f2": float(best_f2["threshold"])}
```

F2 최대 기준의 오탐 1,382건을 다시 나눠 보니 시간 대조군이 1,289건, 공간 대조군이 64건, 배경 대조군이 29건이었다. 실제 산불과 위치가 같은 표본에서 오탐이 집중됐다. 같은 장소에서 산불이 난 시점과 나지 않은 시점을 구분하는 일이 특히 어려웠다.

임계값을 선택하고 성능을 요약하는 데 같은 OOF 예측값을 사용했다. 따라서 이 표만으로 다른 연도의 산불 포착률이나 실제 현장 점검 건수를 확정할 수 없다.

</details>

<figure class="weather-wide-figure" style="width: 80%; margin-inline: auto; text-align: center;">
  <img src="/projects/2026-weather-big-data-contest/images/model-f2-operating-point.png" alt="선별 비율에 따른 F2 Score, 재현율, 정밀도 변화" width="2550" height="1560" loading="lazy" />
  <figcaption>선별 범위가 넓어질수록 재현율은 높아지고 정밀도는 낮아진다. F2 Score가 가장 높은 지점을 기본 운영 기준으로 사용했다.</figcaption>
</figure>

위험점수 `0.019979`는 산불 발생확률 1.9979%를 뜻하지 않는다. 모델 점수에서 고위험과 저위험을 나누는 운영 기준이다.

선별 물량을 제한하는 경우도 비교했다. 검증 표본 중 위험점수 상위 10%인 1,705건에는 실제 산불 969건이 포함돼 전체 산불 1,553건의 62.40%를 포착했다. 선별 구간 안의 산불 비율은 56.83%로, 전체 검증 표본의 산불 비율 9.11%의 <strong>6.24배</strong>였다.

### SHAP으로 확인한 모델의 판단 근거

SHAP은 각 변수가 모델의 예측값에 얼마나 기여했는지 계산하는 방법이다. 최종 LightGBM이 어떤 조건을 이용해 위험순위를 정했는지 확인하기 위해 사용했다.

가장 중요한 변수는 전체 중요도의 10.24%를 차지한 생활권-WUI 접경이었다. 도로 접근성과 산림 접경을 더한 상위 3개 공간 변수의 중요도 합은 <strong>26.15%</strong>였다. 모델이 생활권과 산림이 맞닿고 도로에서 가까운 곳을 우선적인 공간 위험 신호로 사용했다는 뜻이다.

장기·누적 연료 건조를 나타내는 변수군은 전체 중요도의 <strong>12.26%</strong>를 차지했다. 세부적으로는 DC 4.99%, BUI 4.38%, FFMC 10일 평균 2.89%였다. 최근 기상 신호의 중요도 합은 <strong>9.47%</strong>였으며, 직전 48시간·24시간 강수 부족과 1일 전·2일 전 최저습도가 여기에 포함됐다.

최종 모델은 공간적 취약성을 중심에 두고 장기 건조와 최근 강수·습도 조건을 함께 반영했다. 이는 EDA에서 확인한 산불 발생지의 공간 구조와 발생 전 기상 조건과도 이어진다. 다만 SHAP 값은 인과관계가 아니라, 학습된 모델 안에서 각 변수가 예측에 기여한 정도를 나타낸다.

<figure class="weather-wide-figure weather-compact-figure" style="width: 65%; margin-inline: auto; text-align: center;">
  <img src="/projects/2026-weather-big-data-contest/images/model-shap-importance.png" alt="최종 LightGBM의 SHAP 중요도 상위 변수" width="1800" height="1440" loading="lazy" />
  <figcaption>공간적 취약성과 장기·최근 건조 조건이 함께 나타난 SHAP 중요도 상위 변수.</figcaption>
</figure>

### 최종 모델링 결과 요약

최종 LightGBM은 F2 Score가 가장 높은 임계값을 적용했을 때 검증 표본 17,045건 중 2,500건, 즉 <strong>14.67%</strong>를 고위험으로 판정했다. 이 안에 실제 산불 1,553건 중 1,118건이 포함돼 <strong>재현율 71.99%</strong>와 <strong>정밀도 44.72%</strong>를 기록했다.

점검 범위를 위험점수 상위 10%로 더 좁혀도 1,705건에서 실제 산불 969건을 찾아 전체 산불의 <strong>62.40%</strong>를 포착했다. 같은 수량을 무작위로 뽑을 때와 비교한 산불 선별 효율은 <strong>6.24배</strong>였다. 학습 단계에서 정한 F2 운영 임계값을 강원도 전신주 1,387,831개에 적용한 결과, 118,805개가 고위험 Pole로 분류됐다. 전체의 <strong>8.56%</strong>다.

---

## 전신주 점검 우선순위와 대시보드

### 여러 기상 시점에서 반복된 위험을 전신주별로 요약

최종 예측에서는 전신주 위치에 공간, 지형, 토지피복 변수와 실제 과거 기상 조건을 새로 연결했다. 예측 단위는 `Pole × 기준시각`이며, 산불 발생이 집중된 10월부터 5월, 오전 9시부터 오후 4시의 기상 조건에 LightGBM을 적용했다.

전신주 1,387,831개에 각각 소속 기상셀의 3,872개 시점을 적용하면 약 53.7억 건의 점수가 나온다. 기상셀별로 전신주와 시점을 나눠 계산하고, 한 묶음의 전신주에 대해 모든 시점의 점수가 모이면 전신주별로 요약했다. 실행 기록의 계산 완료 건수는 예상한 5,373,681,632건과 일치했다.

전신주별 최종 위험점수는 3,872개 점수의 95분위수인 `p95_score`로 정했다. 평균은 고위험 시점의 신호를 희석할 수 있고, 최댓값은 한 번의 극단값에 지나치게 민감하다. 95분위수는 여러 고위험 조건에서 반복해서 높은 점수를 받은 전신주를 선별하기 위한 기준이다.

| 항목 | 비위험 Pole | 위험 Pole |
| --- | ---: | ---: |
| Pole 수 | 1,269,026 | <strong>118,805</strong> |
| 전체 비율 | 91.44% | <strong>8.56%</strong> |
| 최종 위험점수 중앙값 | 0.000668 | 0.092548 |
| 반복 고위험 비율 중앙값 | 0.000517 | 0.23502 |

전체 1,387,831개 전신주 가운데 118,805개가 F2 운영 기준을 넘었다. 8.56%라는 비율은 사전에 상위 비율을 정해 놓은 결과가 아니라, 학습 단계에서 선택한 운영 임계값을 모든 전신주에 동일하게 적용해 얻은 값이다.

기후지형유형별로는 고지·산간형의 위험 전신주 비율이 10.63%로 가장 높았다. 영동 해안형은 8.37%, 영서 내륙형은 7.60%였다. 절대 수는 전신주가 가장 많은 영서 내륙형이 54,384개로 가장 많았다. 점검 계획에서는 유형 안의 취약 비율과 실제 작업 물량을 함께 봐야 한다.

### 위험지역에서 점검 대상까지 이어지는 대시보드

대시보드는 모델 결과를 지역과 전신주 단위의 점검 순서로 바꾼다. 지도에서 건조, 강풍, 영동 서풍계열, 강수 부족과 같은 기상 조건을 확인하고, 위험 전신주 비율이 높은 지역을 선택하면 전체 전신주 수, 위험 전신주 수, 위험 비율과 대표 고위험 전신주 목록을 볼 수 있다.

서로 다른 기상 시점을 선택하면 위험 분포도 달라진다. 영서의 건조·강풍 조건에서는 위험 전신주 수가 늘어나는 경향을 보였고, 영동의 서풍계열 조건에서는 동해안 축을 중심으로 위험 분포가 두드러졌다. 최근 강수가 있는 조건에서는 위험 전신주 수가 크게 줄었다. 위험 분포에는 공간 취약성과 시점별 기상 변화가 모두 반영됐다.

최종 위험점수는 보정된 산불 발생확률이 아니다. 위험 전신주에서 반드시 산불이 발생한다는 의미도 아니다. 산불 위험관리 기간의 기상 조건과 주변 공간의 취약성을 고려했을 때 먼저 확인할 필요가 있는 상대적 고위험 대상이다.

### 현장에서 활용할 수 있는 범위

점검 대상은 위험점수와 현장 여건을 함께 보고 정한다. 위험 전신주와 주변 구간에서는 가연물 제거, 수목 접촉 여부 확인, 예방 순찰 경로 설정과 취약지역 예찰을 우선할 수 있다. 산불이 집중된 계절과 시간대에 건조, 강풍, 강수 부족 조건이 나타난 지역을 먼저 살피는 방식이다.

현재 대시보드는 대표 기상 시점에 따른 위험 변화를 보여준다. 향후 실시간 기상자료를 연결하면 시점별 위험도를 갱신하는 경보 체계로 확장할 수 있다.

---

## 본선 발표 질의응답

발표 후 질의응답에서는 지역 구분의 모델 반영 여부, 캐나다 산불기상지수의 산출 방식, 전신주 점검 우선순위의 활용 범위와 한계를 설명했다.

### 1. 지역 구분을 실제 모델에도 반영했는가?

<div class="weather-qa-block weather-qa-question">
  <div class="weather-qa-mark" aria-label="질문">Q</div>
  <div class="weather-qa-copy">
    <p>EDA에서는 강원도를 영동 해안형, 영서 내륙형, 고지·산간형의 세 지역으로 구분했고, 지역에 따라 주요 변수가 다를 수 있다고 설명했다. 실제 모델 학습에도 이러한 지역 구분을 변수로 반영했는가?</p>
  </div>
</div>

<div class="weather-qa-block weather-qa-answer">
  <div class="weather-qa-mark" aria-label="답변">A</div>
  <div class="weather-qa-copy">
    <p>영동 해안형, 영서 내륙형, 고지·산간형으로 구분한 <strong>기후·지형 유형은 모델에도 반영</strong>했다. 다만 SHAP 분석 결과, 지역 유형 변수 자체의 영향력은 크지 않았다.</p>
    <p>EDA에서 확인했듯 지역마다 날씨 분포는 달랐다. 이러한 지역별 차이는 지역 구분 변수 그 자체보다 <strong>날씨 변수, 공간 변수, 캐나다 산불기상지수 관련 변수</strong>에 반영돼 모델이 활용한 것으로 해석할 수 있다.</p>
  </div>
</div>

### 2. 캐나다 산불기상지수는 어떻게 산출했으며, 강원도에 그대로 적용할 수 있는가?

<div class="weather-qa-block weather-qa-question">
  <div class="weather-qa-mark" aria-label="질문">Q</div>
  <div class="weather-qa-copy">
    <p>캐나다 산불기상지수는 기존에 계산된 값을 가져온 것인가, 아니면 직접 계산한 것인가? 또한 캐나다와 강원도는 환경 특성이 다른데, 이 차이는 어떻게 고려했는가?</p>
  </div>
</div>

<div class="weather-qa-block weather-qa-answer">
  <div class="weather-qa-mark" aria-label="답변">A</div>
  <div class="weather-qa-copy">
    <p>캐나다 산불기상지수는 1987년 Van Wagner가 발표한 지수다. 외부에서 계산된 값을 그대로 가져온 것이 아니라, <strong>수집한 강원도 기상데이터를 이용해 직접 계산</strong>했다.</p>
    <p>캐나다에서 개발된 지수를 강원도에 그대로 적용하는 데에는 한계가 있다고 판단했다. 따라서 이 지수만을 단독 기준으로 사용하지 않고 모델에 투입되는 <strong>파생변수</strong>로 활용했다. 강원도에서의 유효성은 EDA와 모델 검증을 통해 추가로 확인했다.</p>
  </div>
</div>

<div class="weather-qa-block weather-qa-question">
  <div class="weather-qa-mark" aria-label="추가 질문">Q</div>
  <div class="weather-qa-copy">
    <p>“파생변수로 활용했다”는 말은 지수 자체를 다른 형태로 변환했다는 뜻인가?</p>
  </div>
</div>

<div class="weather-qa-block weather-qa-answer">
  <div class="weather-qa-mark" aria-label="추가 답변">A</div>
  <div class="weather-qa-copy">
    <p>여기서 파생변수라는 표현은 지수를 다시 변형했다는 뜻이 아니라, <strong>수집한 기상데이터로 해당 지수를 직접 계산해 새 변수를 만들었다</strong>는 의미다.</p>
  </div>
</div>

### 3. 산림 특성은 어떻게 반영했고, 모델의 위험점수는 대시보드의 점검 순위로 어떻게 연결했는가?

<div class="weather-qa-block weather-qa-question">
  <div class="weather-qa-mark" aria-label="질문">Q</div>
  <div class="weather-qa-copy">
    <p>모델의 주요 요인으로 기상·공간 변수가 제시됐는데, 지역마다 산림 특성과 분포도 다를 수 있다. 이러한 산림 특성은 모델에 어떻게 반영했는가?</p>
    <p>또한 발표에서는 모델의 포착 성능과 위험점수를 설명한 뒤 곧바로 전신주 위험도 대시보드를 제시했다. 모델의 위험점수가 실제 대시보드의 점검 우선순위로 이어지는 중간 과정은 무엇인가?</p>
  </div>
</div>

<div class="weather-qa-block weather-qa-answer">
  <div class="weather-qa-mark" aria-label="답변">A</div>
  <div class="weather-qa-copy">
    <p class="weather-qa-subtitle">산림 특성의 반영</p>
    <p>기후·지형 유형을 구분해 모델에 넣었지만, 해당 변수의 영향력은 크지 않았다. 따라서 <strong>산림 특성 자체를 세밀하게 반영한 분석은 부족</strong>하다는 한계가 있다.</p>
    <p>대신 생활권과 산림이 얼마나 가까운지를 나타내는 접근성 및 경계 관련 공간지표를 사용해, 산림과 시가지가 맞닿는 특성을 간접적으로 반영했다.</p>
  </div>
</div>

<div class="weather-qa-block weather-qa-answer">
  <div class="weather-qa-mark" aria-label="답변">A</div>
  <div class="weather-qa-copy">
    <p class="weather-qa-subtitle">모델에서 대시보드까지의 연결</p>
    <p>제공받은 전신주별 위치정보에 각 위치와 시점에 해당하는 기상정보 등 모델 입력변수를 결합한 뒤, 학습된 모델로 각 전신주의 위험점수를 산출했다.</p>
    <p>이 점수는 <strong>해당 전신주에서 산불이 발생할 절대확률</strong>이라기보다 어느 전신주를 먼저 점검해야 하는지 비교하기 위한 <strong>상대적 위험도</strong>다. 대시보드는 전신주를 위험점수가 높은 순서대로 나열해 점검 우선순위를 보여준다.</p>
    <p>전신주 데이터에는 모델 학습데이터보다 정보가 적고, 실제 결과를 확인할 정답 데이터도 충분하지 않아 정확도에 한계가 있다. 그럼에도 동일한 모델 변수를 적용해 산출한 상대적 위험도를 이용하면 점검 순서를 정하는 참고자료로 활용할 수 있다고 판단했다.</p>
    <p>대시보드에서는 선택한 기상조건에 따라 위험지역이 달라진다. 예를 들어 건조하거나 강풍이 부는 조건을 설정하면 위험도가 높은 전신주의 위치, 핀의 크기와 색상이 함께 바뀌어 해당 조건에서 우선 확인할 대상을 보여준다.</p>
  </div>
</div>

### 4. 영동과 영서에서 중요하게 나타난 기상요인이 다른 이유는 무엇인가?

<div class="weather-qa-block weather-qa-question">
  <div class="weather-qa-mark" aria-label="질문">Q</div>
  <div class="weather-qa-copy">
    <p>영동에서는 풍속의 영향이 크고 영서에서는 강수량의 영향이 크다고 설명했다. 이러한 결론은 어떤 분석 결과를 근거로 한 것인가?</p>
  </div>
</div>

<div class="weather-qa-block weather-qa-answer">
  <div class="weather-qa-mark" aria-label="답변">A</div>
  <div class="weather-qa-copy">
    <p>EDA 결과, <strong>영서에서는 산불 발생 시점의 강수량 결핍이 다른 지역보다 크게 나타났고</strong>, <strong>영동에서는 특히 겨울철 강풍의 차이가 크게 나타났다.</strong></p>
    <p>강수량 결핍은 건조 상태로 해석할 수 있다. 캐나다 산불기상지수 분석에서도 영서 지역은 DMC와 BUI 등 누적 건조 상태와 관련된 변수에서 같은 경향을 보였다. 따라서 영서는 강수 부족과 누적 건조, 영동은 강풍의 영향이 상대적으로 중요하다고 해석했다.</p>
  </div>
</div>

### 5. 점검 우선순위가 실제 현장 효율 향상으로 이어진다고 볼 수 있는가?

<div class="weather-qa-block weather-qa-question">
  <div class="weather-qa-mark" aria-label="질문">Q</div>
  <div class="weather-qa-copy">
    <p>위험 전신주의 점검 우선순위를 제시한다는 활용 방안은 다소 막연하게 느껴질 수 있다. 실제로 무엇을 점검할 수 있으며, 이 방식이 비용과 인력 운영에 얼마나 영향을 줄 수 있는가?</p>
    <p>또한 사용한 데이터만으로 전신주의 실제 화재 발생확률이나 고장 가능성을 충분히 설명하기 어렵다. 점검을 하더라도 기상데이터나 현재의 전신주 상태를 직접 바꾸기는 어려운데, 이러한 활용상의 한계를 어떻게 보는가?</p>
  </div>
</div>

<div class="weather-qa-block weather-qa-answer">
  <div class="weather-qa-mark" aria-label="답변">A</div>
  <div class="weather-qa-copy">
    <p>모델이 정한 위험비율 또는 위험점수 상위 10%와 같은 기준으로 대상을 선별해 우선 대응하는 방식은 무작위로 점검하는 것보다 합리적이라고 판단했다. 위험순위를 근거로 점검 대상을 정할 수 있다는 점에 의의가 있다.</p>
    <p>다만 이 방식으로 <strong>예산을 얼마나 절감할 수 있는지, 인력을 얼마나 최적화할 수 있는지까지는 계산하지 못했다.</strong> 따라서 현 단계에서 비용 절감이나 운영 효율의 크기를 수치로 확정할 수는 없다.</p>
    <p>또한 연구에는 <strong>전신주 자체의 화재 발생 또는 고장 이력 데이터가 없었다.</strong> 그러므로 모델의 결과는 전신주 자체의 고장·발화 확률이 아니다. 전신주 주변이 산불 발생에 얼마나 취약한 환경인지를 나타내는 상대적 위험도로 보고, 이를 바탕으로 점검 우선순위를 제안한 것이다.</p>
  </div>
</div>

### 질의응답 핵심 정리

- 지역 유형은 모델에 포함했지만, 유형 변수 자체의 영향력은 크지 않았다.
- 캐나다 산불기상지수는 강원도 기상데이터로 직접 계산해 파생변수로 활용했다.
- 대시보드의 위험점수는 절대적인 산불 발생확률이 아니라 전신주 간 상대적 점검 우선순위다.
- 영서는 강수 부족과 누적 건조, 영동은 겨울철 강풍의 영향이 상대적으로 크게 나타났다.
- 비용·인력 절감 효과는 수치로 검증하지 못했으며, 전신주 자체의 화재·고장 이력도 없다는 한계가 있다.

## 판단과 시행착오

기술적인 분석 과정과 별개로, 팀 운영과 문제 정의에서 계획을 수정해야 했던 두 장면을 정리했다.

<details class="decision-log-disclosure">
  <summary><span>의사결정 기록 보기</span><small>2개 사례</small></summary>
  <div class="decision-log-list">
    <article class="decision-log-item" data-step="01">
      <p class="decision-log-eyebrow">팀 운영 재설계</p>
      <h3>균등한 역할 분담이 작동하지 않자 분석 공백을 직접 맡았다</h3>
      <p><strong>상황</strong> 3인 팀이 데이터 수집부터 발표까지 고르게 나누려 했지만 실제 진행에서는 분석 업무가 한쪽에 집중됐다. 초기 역할표를 유지하면 데이터 수집·EDA·모델링과 전신주 예측이 멈출 가능성이 컸다.</p>
      <p><strong>판단과 행동</strong> 팀장으로서 분석 전반을 맡되 혼자 결정한 완성본을 전달하는 방식은 피했다. 작은 프로토타입과 중간 결과를 먼저 만들고 팀원들과 방향을 확인했으며, 발표자료에서는 결과와 한계를 함께 정리했다.</p>
      <p><strong>결과와 한계</strong> 프로젝트를 기한 안에 완성하고 3인 팀으로 기상청장상인 우수상을 받았다. 다만 이 사례를 이상적인 균등 협업이나 한 사람의 성과로 포장하지 않고, 역할 계획이 무너졌을 때 분석을 이어간 책임과 조정 경험으로 기록한다.</p>
    </article>
    <article class="decision-log-item" data-step="02">
      <p class="decision-log-eyebrow">검증 가능한 문제 선택</p>
      <h3>주제에 더 가까운 질문보다 데이터로 답할 수 있는 질문을 택했다</h3>
      <p><strong>상황</strong> 전신주 자체의 고장이나 발화로 인한 산불을 예측하는 편이 대회 주제에는 더 직접적이라는 의견이 있었다. 그러나 전신주 파손·화재 이력이 없어 정답을 만들거나 결과를 독립적으로 검증할 수 없었다.</p>
      <p><strong>판단과 행동</strong> 해당 의견의 타당성은 인정하되 판단 기준을 주제의 자연스러움에서 데이터 존재 여부와 검증 가능성으로 바꿨다. 확보한 산불·기상·공간 자료로 답할 수 있는 전신주 주변의 산불환경 취약도와 점검 우선순위로 범위를 정했다.</p>
      <p><strong>결과와 한계</strong> 데이터 수집부터 모델링과 대시보드까지 일관된 분석을 완성했다. 최종 결과도 전신주 고장·발화 확률이 아니라 주변 환경의 상대적 취약도라는 한계를 발표와 질의응답에 명시했다.</p>
    </article>
  </div>
</details>
