---
title: RFM 실측 진행 현황
noindex: true
---

[PARC Lab](../../index.md) / [프로젝트](../../projects.md) / [HSU RFM HUB](../hsu-rfm-hub.md) / RFM 실측 진행 현황

# RFM 실측 진행 현황

**최종 갱신: 2027-01-02 19:41 KST**

CLOiD 공정별 시뮬레이션, LIBERO 공개 벤치마크 재현, 16 GB GPU 학습·추론 검증을 모았습니다. 모델 구조와 학습 설정은 [fine-tune 매뉴얼](finetune-manual.md)에서 확인할 수 있습니다.

## 후속 진행 사항 { #rfm-follow-up }

**1월 2일 갱신**

- **평가 실행 프로그램 비교** · 새 평가 프로그램을 기존 스크립트와 같은 조건에서 실행했습니다. ACT의 성공 횟수는 P01에서 두 쪽 모두 192/192, P02에서 기존 188/192, 새 프로그램 189/192였습니다. [비교 결과](#cloid-eval-program-check)

**12월 20일 갱신**

- **창고 배경 교차 평가** · 두 배경을 반씩 섞어 학습한 ACT는 표준 배경에서 188/192, 창고 배경에서 190/192였습니다. [결과와 영상](#cloid-warehouse-cross-evaluation)

- **P02 토트 적재 π0.5** · 시드 0·7·13에서 각각 64/64로 합계 192/192였습니다. [결과와 영상](#cloid-p02)
- **물류 창고 배경 시험** · P01 토트 이송의 창고 배경 비교 영상과 머리 카메라 화면을 공개했습니다. [시험 장면](#cloid-warehouse-background)

- **π0.5 추가 평가** · P01 토트 이송 188/192, P03 종이컵 분류 표준 시험 191/192, 보조 트랙 A 192/192였습니다. [P01](#cloid-p01) · [P03 표준 시험](#cloid-p03) · [P03 보조 트랙 A](#cloid-p03-track-a)

- **P04 상자 포장 π0.5** · 표준 시험 186/192, 보조 트랙 A 191/192였습니다. [표준 시험](#cloid-p04) · [보조 트랙 A](#cloid-p04-track-a)

- **보조 트랙 A 추가** · [P03 종이컵 분류](#cloid-p03-track-a)와 [P04 상자 포장](#cloid-p04-track-a)의 결과와 비교 영상을 공개했습니다.

- **P01·P02 양팔 토트 작업** · EO-1은 토트 이송 1/192, 토트 적재 26/192였습니다. [P01 결과와 영상](#cloid-p01) · [P02 결과와 영상](#cloid-p02)
- **P04 상자 포장** · WALL-OSS 0.5는 표준 시험에서 183/192였습니다. [결과와 영상](#cloid-p04)
- **P06 Kitting** · π0.5는 표준 시험 189/192, 보조 트랙 A 191/192였습니다. WALL-OSS 0.5는 보조 트랙 A에서 88/192였습니다. [표준 시험](#cloid-p06) · [보조 트랙 A](#cloid-p06-track-a)

## 평가 결과 바로가기

| 평가 | 결과·영상 |
| --- | --- |
| CLOiD 표준 시험 | [T0 오른손 종이컵 잡기](#cloid-t0) · [P01 토트 이송](#cloid-p01) · [P02 토트 적재](#cloid-p02) · [P03 분류](#cloid-p03) · [P04 포장](#cloid-p04) · [P05 Bin Picking](#cloid-p05) · [P06 Kitting](#cloid-p06) |
| CLOiD 보조 트랙 A | [T0](#cloid-t0-track-a) · [P05](#cloid-p05-track-a) · [P06](#cloid-p06-track-a) |
| 재현 및 구현 검증 | [평가 실행 프로그램 비교](#cloid-eval-program-check) · [LIBERO 재현](#libero) · [L5 정책 연결](#l5-policy-server) · [16 GB GPU 추론](#16-gb-gpu) · [16 GB GPU 학습](#16-gb-gpu-fine-tune) |

<span id="cloid-eval-margin"></span>**평가 조건.** 표준 시험은 스크립트 경로 주변의 제한된 보정 범위에서 수행합니다. 보조 트랙 A는 정책이 팔·손 목표를 직접 내는 별도 시험입니다. 표의 수치는 각 시드 64회, 총 192회에 대한 성공 횟수입니다. 같은 모델과 시드로 다시 평가해도 결과가 달라집니다. 시드 0의 64회 시험을 반복했을 때 성공 횟수는 P02 SmolVLA 4~20회(14번), P04 EO-1 17~35회(10번), P06 GR00T N1.7 32~50회(10번), P06 EO-1 53~60회(10번), P05 SmolVLA 54~62회(10번)였습니다. 이 편차를 반영해, 192회 합계의 차이가 성공률 50 % 안팎에서 약 30회, 90 % 안팎에서 약 20회보다 작으면 모델 간 우열을 판단하지 않습니다. 90 % 안팎의 두 모델에서는 편차가 작아 계산한 한계가 약 12회였지만, 반복 횟수가 적어 여유를 두었습니다.

**실로봇 검증 계획.** 실측 데이터의 시간 동기와 관측값을 확인한 뒤 동일한 작업 조건에서 성공률과 실패 후 복구율을 측정합니다.

## CLOiD 핸드 종이컵 잡기 표준 시험 T0 { #cloid-t0 }

시뮬레이션에서 **CLOiD의 오른손**으로 종이컵을 감싸 쥐고 들어 올렸습니다.

<figure>
  <img src="../../../assets/hsu-rfm-hub/cloid_t0_right_hand_grasp.jpg" alt="CLOiD 오른손의 손가락이 종이컵을 감싸 쥔 시뮬레이션 장면" width="270" height="270" loading="lazy">
  <figcaption>ACT, 시드 0 비교 영상에서 CLOiD 오른손이 컵을 쥔 장면을 확대했습니다.</figcaption>
</figure>

CLOiD 표준 시험 규격 v1을 적용했습니다. 입력은 관절 상태 17차원과 머리 카메라 영상(96×160)입니다. 모델은 같은 시연 128개 에피소드로 학습했습니다. 기본 학습 조건은 20,000 step과 배치 32이며, 행동 50개를 예측하고 실행한 뒤 다시 예측합니다. WALL-OSS 0.5는 40,000 step을 학습했습니다(배치 16, 그래디언트 누적 2회로 유효 배치 32). GR00T N1.7은 백본과 사전학습 행동 헤드를 고정하고, 행동 40개를 예측하고 실행한 뒤 다시 예측합니다. 시드 0·7·13에서 각각 64개 환경을 실행했고, 에피소드 끝까지 컵을 쥐고 있으면 성공으로 집계했습니다.

스크립트 경로 주변의 제한된 보정 범위 안에서 정책이 동작하는 시험이며 정책 단독 성능이 아닙니다.

| 모델 | 시드 0 | 시드 7 | 시드 13 | 성공 합계 | 낙하 합계 |
|---|---:|---:|---:|---:|---:|
| ACT | 64/64 | 64/64 | 64/64 | **192/192** | 0 |
| SmolVLA | 64/64 | 64/64 | 63/64 | **191/192** | 1 |
| EO-1 (연구 비교용) | 64/64 | 64/64 | 64/64 | **192/192** | 0 |
| WALL-OSS 0.5 | 64/64 | 64/64 | 64/64 | **192/192** | 0 |
| GR00T N1.7 | 64/64 | 63/64 | 63/64 | **190/192** | 2 |
| π0.5 | 64/64 | 64/64 | 64/64 | **192/192** | 0 |

같은 환경과 시드에서도 결과가 달라질 수 있습니다. P05에서 시드 0을 반복 평가했을 때 스크립트 기준선은 59~62/64, ACT는 62~64/64였습니다. 모델 간 우열은 [평가 조건](#cloid-eval-margin)의 기준으로 판단합니다.

### 시드별 비교 영상

각 패널은 해당 정책의 대표 에피소드를 보여줍니다. 영상의 숫자는 해당 시드에서 실행한 64개 환경의 집계입니다.

**시드 0**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_t0_compare_s0.jpg" src="../../../assets/hsu-rfm-hub/cloid_t0_compare_s0.mp4"></video>

**시드 7**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_t0_compare_s7.jpg" src="../../../assets/hsu-rfm-hub/cloid_t0_compare_s7.mp4"></video>

**시드 13**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_t0_compare_s13.jpg" src="../../../assets/hsu-rfm-hub/cloid_t0_compare_s13.mp4"></video>

### 보조 시험 트랙 A { #cloid-t0-track-a }

트랙 A는 스크립트 경로 없이 정책이 팔·손 목표를 직접 내는 시험입니다. 각 시드 64회씩 평가했습니다. 스크립트 기준선은 같은 과제 조건에서 참고값으로 제시했습니다.

| 방식 | 시드 0 | 시드 7 | 시드 13 | 성공 합계 |
|---|---:|---:|---:|---:|
| 스크립트 기준선 | 64/64 | 64/64 | 64/64 | **192/192** |
| ACT | 64/64 | 64/64 | 64/64 | **192/192** |
| SmolVLA | 63/64 | 62/64 | 62/64 | **187/192** |
| π0.5 | 64/64 | 64/64 | 64/64 | **192/192** |
| GR00T N1.7 | 63/64 | 63/64 | 61/64 | **187/192** |
| WALL-OSS 0.5 | 64/64 | 64/64 | 64/64 | **192/192** |
| EO-1 (연구 비교용) | 58/64 | 58/64 | 57/64 | **173/192** |

영상은 각 시드의 환경 0을 보여주며, 상단 수치는 64회 집계입니다.

**시드 0**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_t0_trackA_compare_s0.jpg" src="../../../assets/hsu-rfm-hub/cloid_t0_trackA_compare_s0.mp4"></video>

[시드 7 영상](../../../assets/hsu-rfm-hub/cloid_t0_trackA_compare_s7.mp4)

[시드 13 영상](../../../assets/hsu-rfm-hub/cloid_t0_trackA_compare_s13.mp4)

## 토트 이송 P01 { #cloid-p01 }

양팔로 토트를 목표 위치에 옮깁니다. 잡기 실패, 낙하, 배치 실패, 기울기 초과, 테이블 접촉을 실패로 집계했습니다. 정책은 스크립트 경로 주변의 제한된 보정 범위에서 동작했습니다.

| 방식 | 시드 0 | 시드 7 | 시드 13 | 성공 합계 |
|---|---:|---:|---:|---:|
| 스크립트 기준선 | 64/64 | 64/64 | 64/64 | **192/192** |
| ACT | 64/64 | 64/64 | 63/64 | **191/192** |
| SmolVLA | 0/64 | 0/64 | 0/64 | **0/192** |
| GR00T N1.7 | 0/64 | 0/64 | 0/64 | **0/192** |
| EO-1 (연구 비교용) | 1/64 | 0/64 | 0/64 | **1/192** |
| π0.5 | 63/64 | 63/64 | 62/64 | **188/192** |
| WALL-OSS 0.5 | — | — | — | 구조상 해당 없음 |

WALL-OSS 0.5의 상태·행동 공간은 각각 26차원으로 고정돼 있습니다. P01·P02 양팔 시험은 상태 34차원과 행동 32차원을 사용합니다.

모델 간 우열은 [평가 조건](#cloid-eval-margin)의 기준으로 판단합니다. 영상은 각 시드의 환경 0을 보여주며, 상단 수치는 64회 집계입니다.

**잡기 실패 분석.** 양쪽 손바닥으로 토트 옆면을 눌러 들어 올립니다. 진단 실행에서 손바닥의 누름 목표는 접촉면보다 약 20 mm 안쪽이었고, EO-1의 명령은 약 12 mm 안쪽에 머물렀습니다. 누르는 힘이 줄면서 토트가 손바닥 사이에서 회전하거나 미끄러지는 사례를 관찰했습니다. 192회 평가에서 잡기 실패는 SmolVLA 192건, EO-1 191건, GR00T N1.7 188건이었습니다.

**시드 0**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_p01_compare_s0.jpg" src="../../../assets/hsu-rfm-hub/cloid_p01_compare_s0.mp4"></video>

**시드 7**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_p01_compare_s7.jpg" src="../../../assets/hsu-rfm-hub/cloid_p01_compare_s7.mp4"></video>

**시드 13**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_p01_compare_s13.jpg" src="../../../assets/hsu-rfm-hub/cloid_p01_compare_s13.mp4"></video>

## 토트 적재 P02 { #cloid-p02 }

양팔로 토트를 목표 토트 위에 쌓습니다. 잡기 실패, 낙하, 배치 실패, 기울기 초과, 테이블 접촉을 실패로 집계했습니다. 정책은 스크립트 경로 주변의 제한된 보정 범위에서 동작했습니다.

| 방식 | 시드 0 | 시드 7 | 시드 13 | 성공 합계 |
|---|---:|---:|---:|---:|
| 스크립트 기준선 | 64/64 | 64/64 | 64/64 | **192/192** |
| ACT | 62/64 | 63/64 | 63/64 | **188/192** |
| SmolVLA | 11/64 | 4/64 | 18/64 | **33/192** |
| GR00T N1.7 | 0/64 | 1/64 | 1/64 | **2/192** |
| EO-1 (연구 비교용) | 6/64 | 5/64 | 15/64 | **26/192** |
| π0.5 | 64/64 | 64/64 | 64/64 | **192/192** |
| WALL-OSS 0.5 | — | — | — | 구조상 해당 없음 |

모델 간 우열은 [평가 조건](#cloid-eval-margin)의 기준으로 판단합니다. 영상은 각 시드의 환경 0을 보여주며, 상단 수치는 64회 집계입니다.

**배치 실패 분석.** 토트를 들어 올린 뒤 아래 토트 위로 옮겨 안정적으로 놓아야 합니다. 192회 평가에서 배치 실패는 SmolVLA 159건, EO-1 166건, GR00T N1.7 137건이었습니다. GR00T N1.7은 잡기 단계에서도 53건 실패했습니다.

**시드 0**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_p02_compare_s0.jpg" src="../../../assets/hsu-rfm-hub/cloid_p02_compare_s0.mp4"></video>

**시드 7**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_p02_compare_s7.jpg" src="../../../assets/hsu-rfm-hub/cloid_p02_compare_s7.mp4"></video>

**시드 13**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_p02_compare_s13.jpg" src="../../../assets/hsu-rfm-hub/cloid_p02_compare_s13.mp4"></video>

## 종이컵 분류 P03 { #cloid-p03 }

종이컵을 지정된 분류함에 넣는 시험입니다. 잡기 실패, 낙하, 잘못된 분류함에 넣기, 배치 실패와 트레이 접촉을 실패로 집계했습니다. 시드 0·7·13에서 각각 64개 환경을 평가했습니다. 정책은 스크립트 경로 주변의 제한된 보정 범위에서 동작했습니다.

| 방식 | 시드 0 | 시드 7 | 시드 13 | 성공 합계 |
|---|---:|---:|---:|---:|
| 스크립트 기준선 | 64/64 | 64/64 | 64/64 | **192/192** |
| ACT | 64/64 | 64/64 | 64/64 | **192/192** |
| SmolVLA | 61/64 | 61/64 | 61/64 | **183/192** |
| GR00T N1.7 | 62/64 | 61/64 | 62/64 | **185/192** |
| EO-1 (연구 비교용) | 64/64 | 59/64 | 64/64 | **187/192** |
| WALL-OSS 0.5 | 63/64 | 64/64 | 64/64 | **191/192** |
| π0.5 | 64/64 | 63/64 | 64/64 | **191/192** |

모델 간 우열은 [평가 조건](#cloid-eval-margin)의 기준으로 판단합니다. 각 영상은 해당 시드의 환경 0을 보여주며, 상단 수치는 64개 환경의 집계입니다.

**시드 0**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_p03_compare_s0.jpg" src="../../../assets/hsu-rfm-hub/cloid_p03_compare_s0.mp4"></video>

**시드 7**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_p03_compare_s7.jpg" src="../../../assets/hsu-rfm-hub/cloid_p03_compare_s7.mp4"></video>

**시드 13**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_p03_compare_s13.jpg" src="../../../assets/hsu-rfm-hub/cloid_p03_compare_s13.mp4"></video>

### 보조 시험 트랙 A { #cloid-p03-track-a }

트랙 A는 스크립트 경로 없이 정책이 팔·손 목표를 직접 내는 연구 비교용 시험입니다. 각 시드에서 64회 평가했습니다.

| 방식 | 시드 0 | 시드 7 | 시드 13 | 성공 합계 |
|---|---:|---:|---:|---:|
| 스크립트 기준선 | 64/64 | 64/64 | 63/64 | **191/192** |
| ACT | 62/64 | 63/64 | 63/64 | **188/192** |
| SmolVLA | 38/64 | 38/64 | 33/64 | **109/192** |
| GR00T N1.7 | 51/64 | 53/64 | 47/64 | **151/192** |
| WALL-OSS 0.5 | 28/64 | 27/64 | 34/64 | **89/192** |
| EO-1 (연구 비교용) | 24/64 | 21/64 | 29/64 | **74/192** |
| π0.5 | 64/64 | 64/64 | 64/64 | **192/192** |

ACT는 188/192를 기록했습니다. 잘못된 분류함에 넣은 사례는 WALL-OSS 99건, EO-1 90건이었습니다.

**시드 0**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_p03_trackA_compare_s0.jpg" src="../../../assets/hsu-rfm-hub/cloid_p03_trackA_compare_s0.mp4"></video>

[시드 7 영상](../../../assets/hsu-rfm-hub/cloid_p03_trackA_compare_s7.mp4)

[시드 13 영상](../../../assets/hsu-rfm-hub/cloid_p03_trackA_compare_s13.mp4)

## 상자 포장 P04 { #cloid-p04 }

종이컵을 상자에 넣고 덮개를 닫는 시험입니다. 종료 시 덮개 각도가 8° 이하여야 하며, 잡기 실패, 낙하, 배치 실패, 덮개 열림과 트레이 접촉을 실패로 집계했습니다. 시드 0·7·13에서 각각 64개 환경을 평가했습니다. 정책은 스크립트 경로 주변의 제한된 보정 범위에서 동작했습니다.

| 방식 | 시드 0 | 시드 7 | 시드 13 | 성공 합계 |
|---|---:|---:|---:|---:|
| 스크립트 기준선 | 64/64 | 64/64 | 64/64 | **192/192** |
| ACT | 64/64 | 64/64 | 63/64 | **191/192** |
| SmolVLA | 37/64 | 44/64 | 44/64 | **125/192** |
| GR00T N1.7 | 29/64 | 45/64 | 48/64 | **122/192** |
| EO-1 (연구 비교용) | 27/64 | 28/64 | 28/64 | **83/192** |
| WALL-OSS 0.5 | 59/64 | 64/64 | 60/64 | **183/192** |
| π0.5 | 63/64 | 63/64 | 60/64 | **186/192** |

모델 간 우열은 [평가 조건](#cloid-eval-margin)의 기준으로 판단합니다. 각 영상은 해당 시드의 환경 0을 보여주며, 상단 수치는 64개 환경의 집계입니다.

**시드 0**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_p04_compare_s0.jpg" src="../../../assets/hsu-rfm-hub/cloid_p04_compare_s0.mp4"></video>

**시드 7**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_p04_compare_s7.jpg" src="../../../assets/hsu-rfm-hub/cloid_p04_compare_s7.mp4"></video>

**시드 13**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_p04_compare_s13.jpg" src="../../../assets/hsu-rfm-hub/cloid_p04_compare_s13.mp4"></video>

### 보조 시험 트랙 A { #cloid-p04-track-a }

트랙 A는 스크립트 경로 없이 정책이 팔·손 목표를 직접 내는 연구 비교용 시험입니다. 각 시드에서 64회 평가했습니다.

| 방식 | 시드 0 | 시드 7 | 시드 13 | 성공 합계 |
|---|---:|---:|---:|---:|
| 스크립트 기준선 | 64/64 | 64/64 | 64/64 | **192/192** |
| ACT | 64/64 | 63/64 | 64/64 | **191/192** |
| SmolVLA | 5/64 | 9/64 | 4/64 | **18/192** |
| GR00T N1.7 | 15/64 | 13/64 | 18/64 | **46/192** |
| WALL-OSS 0.5 | 16/64 | 10/64 | 9/64 | **35/192** |
| EO-1 (연구 비교용) | 1/64 | 0/64 | 2/64 | **3/192** |
| π0.5 | 64/64 | 63/64 | 64/64 | **191/192** |

ACT는 종이컵 배치와 덮개 닫기를 191/192회 완료했습니다. WALL-OSS에서 덮개가 열린 채 끝난 사례는 149건이었고, GR00T N1.7의 배치 실패는 138건이었습니다.

**시드 0**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_p04_trackA_compare_s0.jpg" src="../../../assets/hsu-rfm-hub/cloid_p04_trackA_compare_s0.mp4"></video>

[시드 7 영상](../../../assets/hsu-rfm-hub/cloid_p04_trackA_compare_s7.mp4)

[시드 13 영상](../../../assets/hsu-rfm-hub/cloid_p04_trackA_compare_s13.mp4)

## 상자에서 종이컵 꺼내 놓기 P05 { #cloid-p05 }

컵 하나를 상자에서 꺼내 지정 구역에 똑바로 놓는 시뮬레이션 시험입니다. 시드 0·7·13에서 각각 64개 환경을 실행했습니다. 종료 시 컵이 목표 지점에서 4 cm 이내, 컵 바닥이 테이블 높이에서 1.5 cm 이내, 기울기가 15° 이하이고, 잡기 실패·낙하·다른 물체 동시 집기·상자 벽 접촉이 없으면 성공입니다. 정책은 스크립트 경로 주변의 제한된 보정 범위에서 동작합니다. ACT와 SmolVLA는 성공 시연 127개로 20,000 step을 학습했습니다(batch 32). 두 정책 모두 행동 50개를 예측하고 실행한 뒤 다시 예측합니다.

| 방식 | 시드 0 | 시드 7 | 시드 13 | 성공 합계 |
|---|---:|---:|---:|---:|
| 스크립트 기준선 | 63/64 | 64/64 | 63/64 | **190/192** |
| ACT | 64/64 | 63/64 | 63/64 | **190/192** |
| SmolVLA | 63/64 | 59/64 | 60/64 | **182/192** |
| EO-1 (연구 비교용) | 55/64 | 55/64 | 59/64 | **169/192** |
| GR00T N1.7 | 47/64 | 49/64 | 50/64 | **146/192** |
| WALL-OSS 0.5 | 62/64 | 63/64 | 64/64 | **189/192** |
| π0.5 | 63/64 | 63/64 | 64/64 | **190/192** |

같은 환경과 시드에서도 결과가 달라질 수 있습니다. P05에서 시드 0을 반복 평가했을 때 스크립트 기준선은 59~62/64, ACT는 62~64/64였습니다. 모델 간 우열은 [평가 조건](#cloid-eval-margin)의 기준으로 판단합니다.

EO-1의 실패 23건은 배치 실패 19건과 잡기 실패 4건이었습니다. GR00T N1.7의 실패 46건과 WALL-OSS 0.5의 실패 3건은 모두 배치 실패였습니다. WALL-OSS 0.5는 40,000 step 학습 체크포인트로 평가했습니다.

각 영상은 같은 시드의 환경 0을 보여줍니다. 영상 상단의 성공 횟수는 해당 시드에서 실행한 64개 환경의 집계입니다.

**시드 0**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_p05_compare_s0.jpg" src="../../../assets/hsu-rfm-hub/cloid_p05_compare_s0.mp4"></video>

**시드 7**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_p05_compare_s7.jpg" src="../../../assets/hsu-rfm-hub/cloid_p05_compare_s7.mp4"></video>

**시드 13**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_p05_compare_s13.jpg" src="../../../assets/hsu-rfm-hub/cloid_p05_compare_s13.mp4"></video>

### 보조 시험 트랙 A { #cloid-p05-track-a }

트랙 A는 스크립트 경로 없이 정책이 팔·손 목표를 직접 내는 시험입니다. 각 시드 64회씩 평가했습니다. 스크립트 기준선은 같은 과제 조건에서 참고값으로 제시했습니다. P05에서 ACT는 거의 모두 성공했고, SmolVLA와 EO-1은 대부분 잡기 단계에서 실패했습니다.

| 방식 | 시드 0 | 시드 7 | 시드 13 | 성공 합계 |
|---|---:|---:|---:|---:|
| 스크립트 기준선 | 60/64 | 63/64 | 64/64 | **187/192** |
| ACT | 63/64 | 62/64 | 63/64 | **188/192** |
| SmolVLA | 13/64 | 11/64 | 7/64 | **31/192** |
| GR00T N1.7 | 4/64 | 5/64 | 1/64 | **10/192** |
| WALL-OSS 0.5 | 60/64 | 58/64 | 58/64 | **176/192** |
| EO-1 (연구 비교용) | 10/64 | 15/64 | 8/64 | **33/192** |
| π0.5 | 60/64 | 60/64 | 61/64 | **181/192** |

영상은 각 시드의 환경 0을 보여주며, 상단 수치는 64회 집계입니다.

**시드 0**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_p05_trackA_compare_s0.jpg" src="../../../assets/hsu-rfm-hub/cloid_p05_trackA_compare_s0.mp4"></video>

[시드 7 영상](../../../assets/hsu-rfm-hub/cloid_p05_trackA_compare_s7.mp4)

[시드 13 영상](../../../assets/hsu-rfm-hub/cloid_p05_trackA_compare_s13.mp4)

## 두 칸 트레이의 빈 칸에 종이컵 넣기 P06 { #cloid-p06 }

종이컵을 두 칸 트레이의 빈 칸에 넣는 시뮬레이션 시험입니다. 빈 칸은 에피소드마다 무작위로 정해지며 카메라 영상으로 구분합니다. 컵을 목표 위치에서 3.5 cm 이내에 기울기 15° 이하로 세워 놓으면 성공입니다. 잡기 실패, 낙하, 다른 칸 배치, 기존 부품 이동, 트레이 접촉은 실패로 집계했습니다. 정책은 스크립트 경로 주변의 제한된 보정 범위에서 동작합니다.

| 방식 | 시드 0 | 시드 7 | 시드 13 | 성공 합계 |
|---|---:|---:|---:|---:|
| 스크립트 기준선 | 61/64 | 61/64 | 64/64 | **186/192** |
| ACT | 62/64 | 63/64 | 59/64 | **184/192** |
| SmolVLA | 56/64 | 47/64 | 51/64 | **154/192** |
| GR00T N1.7 | 50/64 | 40/64 | 41/64 | **131/192** |
| WALL-OSS 0.5 | 38/64 | 29/64 | 29/64 | **96/192** |
| EO-1 (연구 비교용) | 56/64 | 57/64 | 58/64 | **171/192** |
| π0.5 | 61/64 | 64/64 | 64/64 | **189/192** |

같은 환경과 시드에서도 결과가 달라질 수 있습니다. 모델 간 우열은 [평가 조건](#cloid-eval-margin)의 기준으로 판단합니다. P06에서 SmolVLA의 실패 38건 중 34건은 기존 부품 이동이었습니다.

각 영상은 같은 시드의 환경 0을 보여줍니다. 영상 상단의 수치는 해당 시드에서 실행한 64개 환경의 집계입니다.

**시드 0**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_p06_compare_s0.jpg" src="../../../assets/hsu-rfm-hub/cloid_p06_compare_s0.mp4"></video>

**시드 7**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_p06_compare_s7.jpg" src="../../../assets/hsu-rfm-hub/cloid_p06_compare_s7.mp4"></video>

**시드 13**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_p06_compare_s13.jpg" src="../../../assets/hsu-rfm-hub/cloid_p06_compare_s13.mp4"></video>

### 보조 시험 트랙 A { #cloid-p06-track-a }

트랙 A는 스크립트 경로 없이 정책이 팔·손 목표를 직접 내는 시험입니다. 각 시드 64회씩 평가했습니다. 스크립트 기준선은 같은 과제 조건에서 참고값으로 제시했습니다.

| 방식 | 시드 0 | 시드 7 | 시드 13 | 성공 합계 |
|---|---:|---:|---:|---:|
| 스크립트 기준선 | 64/64 | 63/64 | 64/64 | **191/192** |
| ACT | 59/64 | 61/64 | 60/64 | **180/192** |
| SmolVLA | 25/64 | 24/64 | 34/64 | **83/192** |
| GR00T N1.7 | 26/64 | 23/64 | 22/64 | **71/192** |
| EO-1 (연구 비교용) | 52/64 | 51/64 | 41/64 | **144/192** |
| π0.5 | 64/64 | 63/64 | 64/64 | **191/192** |
| WALL-OSS 0.5 | 36/64 | 28/64 | 24/64 | **88/192** |

영상은 각 시드의 환경 0을 보여주며, 상단 수치는 64회 집계입니다.

**시드 0**

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_p06_trackA_compare_s0.jpg" src="../../../assets/hsu-rfm-hub/cloid_p06_trackA_compare_s0.mp4"></video>

[시드 7 영상](../../../assets/hsu-rfm-hub/cloid_p06_trackA_compare_s7.mp4)

[시드 13 영상](../../../assets/hsu-rfm-hub/cloid_p06_trackA_compare_s13.mp4)

## 평가 실행 프로그램 비교 { #cloid-eval-program-check }

지금까지의 평가는 셸 스크립트로 실행했습니다. 이를 시험할 수 있는 Python 프로그램으로 옮기고, 같은 결과가 나오는지 2027년 1월 2일에 확인했습니다. 같은 ACT 정책을 P01 토트 이송과 P02 토트 적재에서 시드마다 64회씩 평가했습니다.

| 공정 | 실행 방식 | 시드 0 | 시드 7 | 시드 13 | 성공 합계 |
|---|---|---:|---:|---:|---:|
| P01 토트 이송 | 기존 스크립트 | 64/64 | 64/64 | 64/64 | **192/192** |
| P01 토트 이송 | 새 프로그램 | 64/64 | 64/64 | 64/64 | **192/192** |
| P02 토트 적재 | 기존 스크립트 | 63/64 | 62/64 | 63/64 | **188/192** |
| P02 토트 적재 | 새 프로그램 | 63/64 | 63/64 | 63/64 | **189/192** |

평가 코드, 시뮬레이터 버전, GPU 기종과 드라이버는 두 쪽이 같았습니다. P02의 1회 차이는 같은 정책을 반복 평가할 때 생기는 편차보다 작습니다([평가 조건](#cloid-eval-margin)). 실패는 모두 배치 실패였습니다.

비교를 준비하면서 새 프로그램이 정책 서버용 실행 환경을 시뮬레이터에도 적용하던 문제를 찾아 고쳤습니다. 위 결과는 고친 뒤의 값입니다.

이 비교는 평가 프로그램을 확인하려는 것으로, 위의 공식 평가표에는 합산하지 않았습니다. 성공률이 높은 ACT 한 모델로만 확인했으며, 다른 모델과 P03·P04·P06은 아직 비교하지 않았습니다.

## 물류 창고 배경 시험 { #cloid-warehouse-background }

CLOiD W-1A와 CLOiD 핸드로 P01 토트 이송을 시연했습니다. 배경에 NVIDIA Isaac Sim의 Small Warehouse Digital Twin과 Warehouse Multiple Shelves를 적용했습니다. 창고 배경의 물리 충돌은 비활성화했습니다.

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_env_trial_compare.jpg" src="../../../assets/hsu-rfm-hub/cloid_env_trial_compare.mp4"></video>

<figure>
  <img src="../../../assets/hsu-rfm-hub/cloid_env_trial_headcam.jpg" alt="창고 배경 두 종류에서 본 머리 카메라 화면 네 장" loading="lazy">
  <figcaption>머리 카메라 입력(160×96)을 확대했습니다.</figcaption>
</figure>

Small Warehouse Digital Twin에서 시드 0의 스크립트 시연은 64회 모두 성공했습니다. 기본 장면도 64/64였고, 최종 위치 오차의 최대 차이는 0.8 mm였습니다. 동일한 64개 환경의 평가 시간은 177초에서 270초로 늘었습니다. 이 장면은 복잡한 배경에서 정책의 시각 강건성을 평가하기 위한 준비 단계이며, 위 성공 횟수는 스크립트 시연 수치입니다.

배경 출처는 NVIDIA Isaac Sim 자산(Isaac Sim Additional Software and Materials License)입니다.

### 창고 배경 교차 평가 { #cloid-warehouse-cross-evaluation }

P01 양팔 토트 이송에서 로봇, 토트, 초기 배치와 물리 설정을 유지한 채 배경을 바꿨습니다. 창고 배경의 물리 충돌은 비활성화했습니다. 각 조건은 시드 0·7·13에서 64회씩 평가했습니다.

| 학습 데이터 배경 | 표준 배경 평가 | 창고 배경 평가 |
| --- | ---: | ---: |
| 스크립트 기준선 | 192/192 | 192/192 |
| ACT · 표준 배경만 | 191/192 | 30/192 |
| ACT · 창고 배경만 | 66/192 | 192/192 |
| ACT · 표준과 창고 반반 | 188/192 | 190/192 |
| π0.5 · 표준 배경만 | 188/192 | 186/192 |

ACT는 학습 데이터와 다른 배경에서 성공 횟수가 크게 줄었습니다. 학습 데이터의 총량을 유지하고 두 배경을 반씩 섞은 ACT는 두 평가 배경에서 각각 188회와 190회 성공했습니다. 표준 배경 데이터만 사용한 π0.5는 창고 배경에서도 186회 성공했습니다.

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/hsu-rfm-hub/cloid_env_whE_compare_s0.jpg" src="../../../assets/hsu-rfm-hub/cloid_env_whE_compare_s0.mp4"></video>

영상은 창고 배경에서 시드 0으로 별도 실행한 첫 번째 환경의 장면입니다. 영상의 수치는 그 실행의 64회 집계이며, 위 표는 공식 평가 192회 집계입니다. 배경 출처는 NVIDIA Isaac Sim의 Digital Twin Warehouse 자산입니다.

## LIBERO 시뮬레이터 재현

LeRobot 공개 체크포인트 `lerobot/pi05_libero_finetuned_v044`를 LIBERO 시뮬레이터(MuJoCo, 헤드리스 렌더링)에서 그대로 돌려 성공률을 잽니다. 제작사 보고값은 4개 suite 평균 96.85 %입니다.

| suite | 에피소드 | 성공률 | 비고 |
|---|---|---|---|
| LIBERO-Object (시험 실행) | 작업 10개 × 2회 | **100 %** (20/20) | 첫 작업에 모델 컴파일 약 3.5분, 이후 에피소드당 약 5.5초 |
| ① 기본 설정 — Spatial | 작업 10개 × 10회 | **85 %** | 9개 작업 8–10/10, 「램킨 위의 검은 그릇」 작업만 3/10 |
| ① 기본 설정 — Object | 작업 10개 × 10회 | **93 %** | |
| ① 기본 설정 — Goal | 작업 10개 × 10회 | **89 %** | |
| ① 기본 설정 — Long(LIBERO-10) | 작업 10개 × 10회 | **86 %** | 긴 작업이라 에피소드당 시간이 가장 김 |
| **① 평균** | 400에피소드 | **88.25 %** | OpenPI 보고 평균 96.85 %보다 8.60 %p 낮음 |
| ② 공개 평가 설정 — Spatial | 작업 10개 × 10회 | **99 %** | ①보다 14 %p 높음, OpenPI 보고 98.8 %와 같은 수준 |
| ② 공개 평가 설정 — Object | 작업 10개 × 10회 | **100 %** | |
| ② 공개 평가 설정 — Goal | 작업 10개 × 10회 | **93 %** | |
| ② 공개 평가 설정 — Long | 작업 10개 × 10회 | **95 %** | |
| **② 평균** | 400에피소드 | **96.75 %** | 제작사 보고 96.85 %와 0.1 %p 차이 — **재현 성공** |

**재예측 주기.** 같은 π0.5 체크포인트로 설정별 400개 에피소드를 실행했습니다. 행동 50개마다 재예측했을 때 평균 성공률은 88.25%, 공개 평가 설정과 같이 10개마다 재예측했을 때는 96.75%였습니다. L5 평가에서도 재예측 주기, 초기 시드, 시행 수와 종료 조건을 기록합니다. [LeRobot LIBERO 평가 설정](https://huggingface.co/docs/lerobot/libero)

### 공개 체크포인트 4종 평가 { #libero-model-comparison }

모델별로 Spatial·Object·Goal·Long에서 각각 100회, 총 400회를 실행했습니다. 아래 값은 로컬 평가 로그의 작업별 성공 건수를 합산한 결과입니다.

| 체크포인트 | Spatial | Object | Goal | Long | 전체 | 실행 조건 |
|---|---:|---:|---:|---:|---:|---|
| π0.5 | 99/100 | 100/100 | 93/100 | 95/100 | **387/400 (96.75%)** | 행동 10개마다 재예측 |
| X-VLA | 89/100 | 100/100 | 99/100 | 91/100 | **379/400 (94.75%)** | 절대 위치 제어 |
| SmolVLA | 76/100 | 89/100 | 87/100 | 72/100 | **324/400 (81.00%)** | 학습 시 카메라 키로 매핑 |
| π0 | 71/100 | 87/100 | 81/100 | 43/100 | **282/400 (70.50%)** | 행동 10개마다 재예측 |

같은 벤치마크에서 각 체크포인트의 입력·제어 조건을 적용했습니다. 결과는 해당 체크포인트와 설정의 조합에 해당합니다.

- **X-VLA**는 행동이 절대 말단 목표라 절대 위치 제어로 돌려야 합니다. 환경 기본값(상대 제어)으로 돌리면 성공률이 0 %입니다.
- **π0-FAST**(`lerobot/pi0fast-libero-v044`, 모델 카드 보고 82.5 %)는 측정하지 못했습니다. 이전 LeRobot 버전으로 학습한 체크포인트가 현재 버전의 출력 형식(`Action:` 접두어)과 다른 형식으로 답해 행동을 복원하지 못합니다. 이전 버전 환경이나 재학습으로 다시 잽니다.
- 공개 보고값은 대부분 다른 체크포인트·학습 조건의 값이라, 차이가 곧 재현 실패를 뜻하지는 않습니다.

### 재현 실행 영상

아래 영상은 RTX 5080으로 진행한 재현 평가에서 녹화한 에피소드입니다(시뮬레이터 카메라 360×360, 20 fps).

**② 공개 평가 설정 — suite별 성공 에피소드.** 왼쪽 위부터 Spatial · Object · Goal · Long. 에피소드가 끝나면 마지막 장면에 결과를 표시합니다.

<video controls preload="metadata" muted playsinline loop width="100%" poster="../../../assets/hsu-rfm-hub/libero_pi05_4suites.jpg" src="../../../assets/hsu-rfm-hub/libero_pi05_4suites.mp4"></video>

**같은 작업 · 같은 초기 상태에서 재예측 주기만 다르게.** 「pick up the black bowl on the ramekin and place it on the plate」(Spatial 작업 5, 에피소드 1). ① 행동 50개마다 재예측(왼쪽)은 그릇을 집으려다 램킨 밖으로 밀어 테이블에 기울어지게 했고, 다시 집었지만 제한 시간(280프레임) 안에 접시에 놓지 못했습니다. ② 10개마다 재예측(오른쪽)은 87프레임 만에 성공했습니다. 이 작업의 성공률은 ① 3/10, ② 10/10입니다.

<video controls preload="metadata" muted playsinline loop width="100%" poster="../../../assets/hsu-rfm-hub/libero_pi05_nsteps_compare.jpg" src="../../../assets/hsu-rfm-hub/libero_pi05_nsteps_compare.mp4"></video>

**같은 작업 · 같은 초기 상태에서 모델 4종.** 「put both the alphabet soup and the tomato sauce in the basket」(Long 작업 0, 에피소드 0). 왼쪽 위부터 π0.5 · X-VLA · SmolVLA · π0. π0.5(249프레임)와 X-VLA(252프레임)는 두 물체를 모두 바구니에 넣었습니다. SmolVLA는 캔 위에서 머뭇거리다 집지 못했고, π0는 첫 물체(캔)만 바구니에 넣고 두 번째 물체를 집지 못해 둘 다 제한 시간(520프레임)을 넘겼습니다. 이 작업의 모델별 성공은 π0.5 10/10, X-VLA 10/10, SmolVLA 3/10, π0 1/10입니다.

<video controls preload="metadata" muted playsinline loop width="100%" poster="../../../assets/hsu-rfm-hub/libero_models_compare.jpg" src="../../../assets/hsu-rfm-hub/libero_models_compare.mp4"></video>

[LIBERO 공개 데이터셋 시연 영상 보기](https://huggingface.co/spaces/lerobot/visualize_dataset?path=/HuggingFaceVLA/libero/episode_0){ .md-button }

영상은 Hugging Face가 공개한 LIBERO 데이터셋 시연입니다. 벤치마크 작업을 살펴볼 수 있는 참고 자료입니다.

## L5 시뮬레이션 정책 연결 검증 { #l5-policy-server }

한 팔·한 손으로 컵을 잡는 L5 형식에서 시험용 ACT 모델을 합성 입력으로 CPU에서 학습했습니다. 저장한 체크포인트를 정책 서버에 적재하고, 상태 17차원과 RGB 영상 1개를 보내 유한한 16차원 행동을 받았습니다. 서버 출력은 저장 전 로컬 추론과 일치했고, 초기화 후에도 같은 관측에 같은 행동을 반환했습니다. 학습 때 지정한 절대 TCP 모드와 다른 요청은 서버가 거부했습니다.

후속 CPU 시험에서는 카메라 입력 이름을 시뮬레이터가 보내는 이름으로 되돌린 체크포인트를 내보냈습니다. 원래 카메라 이름으로 관측을 보냈을 때, 정책 서버는 변환 전 모델의 로컬 추론과 같은 16차원 행동을 반환했습니다.

이 시험은 학습한 모델의 저장·적재와 서버 통신을 확인했습니다. Isaac Lab에서의 폐루프 작업 성공률과 실로봇 작업 성공률은 후속 평가 항목입니다.

## CLOiD 기준 RFM 분석

허브의 모델 비교 기준을 **LG CLOiD(이동형 휴머노이드)** 로 옮겼습니다. 지금까지의 SO-101 합성 데이터는 파이프라인 검증용으로 남깁니다.
CLOiD는 몸체 20관절(허리 4 · 목 2 · 팔 7×2)과 손당 구동 10관절의 손 2개, 이동 베이스, RGB 카메라 6대를 가집니다.
행동 차원이 최대 43이라, 대부분의 공개 RFM이 받는 32차원을 넘습니다. 그래서 **어떤 관절을 행동으로 볼지(배치)** 가 쓸 수 있는 모델을 정합니다.
허브 레지스트리의 정책 모델 40종을 상업 이용 가능 조건으로 판정한 결과입니다.

| 배치 | 상태 / 행동 차원 | 16 GB GPU에서 가능 |
|---|---|---|
| 전신(몸체 + 손 + 베이스) | 40 / 43 | GR00T N1.7 계열 3종 · RDT-1B |
| 양팔 + 양손 손가락 | 34 / 34 | 위와 같음 |
| 양팔 + 손당 쥐기 값 1개 | 16 / 16 | 13종(π0 · π0.5 · π0-FAST · SmolVLA · X-VLA · GR00T 계열 · RDT-1B 등) |
| 한 팔 + 한 손 | 17 / 17 | 위와 같음 |

- **손가락까지 학습하려면 GR00T N1.7 계열이 사실상 유일한 상용 후보**입니다(상태·행동 132차원, 로봇별 인코더·디코더).
- π0.5 등 32차원 모델은 손을 쥐기 값 하나로 줄이거나 한 팔만 다룹니다.
- 모든 후보가 카메라를 최대 3대 받으므로 6대 중 **머리 정면 + 양손 카메라**를 씁니다.
### CLOiD 형상 데이터 실측

합성 CLOiD 형상 데이터는 카메라 6대 중 3대(머리 정면 + 양손)를 사용했습니다. 16차원 비교는 학습에 쓰지 않은 동일 릴리스에서 각 모델의 행동 64프레임을 평가했습니다. π0.5·SmolVLA·X-VLA는 1,000 step, GR00T N1.7은 3,000 step 학습본입니다. 현재 상태를 그대로 내보내는 기준선의 행동 MAE는 0.01274였습니다. 표의 결과는 학습 경로와 자원 사용을 확인하는 데 사용했습니다.

| 모델 · 배치 | 학습 방식 | 학습 메모리 | 행동 오차 zero-shot → fine-tune | 추론(병합 후) |
|---|---|---|---|---|
| GR00T N1.7 · 양팔 + 양손 손가락(34) | LoRA r=16 + 행동 인코더·디코더, batch 4 | 14.3 GB | 0.489 → 0.218(1,000 step) → **0.054**(3,000 step) | 104 ms / 11.7 GB |
| π0.5 · 양팔 + 손당 쥐기 값(16) | LoRA r=32(행동 전문가 전체), batch 8 | 13.9 GB | 0.150 → **0.022** | 123 ms / 8.9 GB |
| SmolVLA · 같은 16차원 | 기본(비전 동결), batch 8 | 4.5 GB | 0.303 → 0.036 | 86 ms / 0.9 GB |
| GR00T N1.7 · 같은 16차원 | LoRA r=16 + 행동 인코더·디코더, batch 4 · 3,000 step | 14.8 GB | 0.478 → 0.040 | 108 ms / 11.7 GB |
| X-VLA · 같은 16차원 | VLM 인코더 동결, batch 8 | 10.9 GB | 0.370 → 0.091 | 49 ms / 1.8 GB |

- GR00T는 34차원 상태·행동 인코더·디코더 전체(3.4억 파라미터)를 학습해 batch 8에서 16 GB를 넘었고, batch 4로 학습했습니다. batch를 줄인 만큼 step을 늘려 3,000 step(12분)에서 손실 0.10까지 내려갔습니다.
- 학습한 체크포인트를 시뮬레이션 정책 서버에 바로 붙일 수 있도록 카메라 이름·행동 실행 개수를 맞춰 내보내는 단계를 추가했습니다(원본과 출력 동일 확인).

- 증강 시뮬레이션 데이터의 효과는 같은 모델·같은 학습 예산으로 **실측만 / 실측 + 증강**을 학습해, 학습에 쓰지 않은 실측 실패 사례에서 비교합니다.

## 16 GB GPU 추론 실측

RTX 5080 16 GB, bf16, 모델이 본 적 없는 로봇(SO-101)에서 zero-shot.

| 모델 | 지연 p50 | 피크 VRAM | 비고 |
|---|---|---|---|
| SmolVLA | 90 ms | 0.9 GB | |
| X-VLA | 47 ms | 1.8 GB | |
| WALL-OSS 0.5 | 386 ms | 8.0 GB | |
| π0 | 111 ms | 8.4 GB | |
| π0.5 | 125 ms | 8.9 GB | |
| GR00T N1.7 | 76 ms | 9.4 GB | 새 로봇용 행동 헤드는 학습 전 |
| π0-FAST | — | — | zero-shot 출력 형식이 맞지 않아 측정 불가 → fine-tune 후 측정 |
| DM0.5 | — | 16 GB 초과 | 16 GB GPU로 실행 불가 |

## 16 GB GPU fine-tune

이 절의 행동 오차는 합성 SO-101 데이터에서 실행 전 예측값을 비교한 값입니다. 직전 상태를 그대로 내보내는 기준선의 오차는 약 0.013입니다. 표는 이 데이터에서의 학습 경로와 자원 사용을 확인하는 데 사용합니다.

합성 학습 데이터(6에피소드) 1,000 step(π0-FAST는 3,000 step 학습의 2,000 step 체크포인트), batch 8. 평가는 학습에 쓰지 않은 에피소드에서 합니다.

| 모델 | 학습 방식 | 학습 메모리 | 행동 오차 zero-shot → fine-tune | 추론(병합 후) |
|---|---|---|---|---|
| **π0.5** | LoRA r=32(행동 전문가 전체) | 13.2 GB | 0.391 → **0.021** | 123 ms |
| SmolVLA | 기본(비전 동결) | 3.8 GB | 0.066 → 0.032 | 81 ms |
| GR00T N1.7 | LoRA r=16 + 행동 인코더·디코더 | 15.4 GB | 0.508 → 0.054 | 77 ms |
| X-VLA | VLM 인코더 동결 | 11.2 GB | 0.372 → 0.083 | 45 ms |
| π0-FAST | LoRA r=32 + 상태·행동 MIN_MAX 정규화 | 15.4 GB | 측정 불가 → **0.050**(2,000 step) | 298 ms |

확인한 점:

- **π0.5**: LeRobot 기본 LoRA(파라미터 1.35M)는 1,000 step에 수렴하지 않았습니다(0.201). 학습 대상을 행동 전문가 전체로 넓히고 학습률을 올리자 같은 시간·메모리로 0.021이 됐습니다.
- **π0-FAST**: 상태 정규화를 [-1, 1] 범위로 바꾸고 fine-tune하자 행동 토큰 디코딩이 모든 프레임에서 성공했습니다. 3,000 step 학습에서 1k·2k·3k 체크포인트의 오차는 0.073·0.050·0.055로, 2,000 step 이후에는 줄지 않았습니다. 행동을 토큰으로 하나씩 생성해 추론이 가장 느립니다.
- **LoRA 병합**: 어댑터를 병합하지 않으면 추론이 느려집니다(π0.5 122 → 167 ms). 병합 체크포인트로 저장하면 지연과 메모리가 base 모델과 같아집니다.

## 변경 이력

| 일시 | 내용 |
|---|---|
| 2026-12-10 23:40 | LIBERO 모델 4종 비교 영상 추가(같은 작업·초기 상태), π0-FAST 측정 불가 원인 기록 |
| 2026-12-10 20:00 | CLOiD 34차원 GR00T N1.7 3,000 step 완료(행동 오차 0.054) |
| 2026-12-10 21:00 | CLOiD 16차원 후보 4종 비교 완료(SmolVLA · GR00T N1.7 · X-VLA 추가) |
| 2026-12-10 20:50 | LIBERO 재현 실행 영상 추가(suite별 성공 에피소드, 재예측 주기 비교) |
| 2026-12-10 18:55 | CLOiD 형상 데이터 fine-tune(GR00T N1.7 34차원·π0.5 16차원) 완료, 정책 서버용 체크포인트 내보내기 추가 |
| 2026-12-10 17:35 | LIBERO ② 4개 suite 완료(평균 96.75 %, 공개값 재현), 매뉴얼에 LIBERO 평가 절차 추가 |
| 2026-12-10 17:15 | 분석 기준을 CLOiD로 전환(배치별 호환 모델 판정), LIBERO ② Spatial 99 % |
| 2026-12-10 16:55 | LIBERO ① 기본 설정 4개 suite 완료(평균 88.3 %), ② 공개 평가 설정 실행 시작 |
| 2026-12-10 16:45 | LIBERO-Spatial 85 %(기본 설정), 공개 평가 설정(행동 10개마다 재예측) 재실행 예약 |
| 2026-12-10 16:30 | LIBERO 시험 실행(Object 20/20), 4개 suite 실행 시작 |
| 2026-12-10 16:20 | π0-FAST 3,000 step 학습·체크포인트별 평가(최저 0.050), LIBERO 실행 시작 |
| 2026-12-10 | π0.5 LoRA 개선(0.021), LoRA 병합, π0-FAST fine-tune 디코딩 해소, LIBERO 환경 구축 |
| 2026-12-09 | 모델 61종 수신·검증, π0·π0.5·GR00T N1.7 추론 실측, fine-tune 루프(SmolVLA·X-VLA·GR00T) |
