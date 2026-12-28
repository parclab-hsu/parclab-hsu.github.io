---
title: Robot Data Factory 대시보드 — 소개 · 동영상 · 사용 설명서
description: 한성대학교 PARC Lab Robot Data Factory 운영 대시보드의 화면 구성과 사용 방법
noindex: true
---

[PARC Lab 프로젝트](../../projects.md) / [HSU RFM HUB](../hsu-rfm-hub.md) / [Robot Data Factory](../robot-data-factory-development.md) / 대시보드

# Robot Data Factory 대시보드

로봇이 한 번 작업을 시도한 기록(**Episode**)이 수집에서 검수, 학습 데이터 배포, 모델 평가까지 어디에 와 있는지 한 화면에서 보는 운영 화면입니다. 기록된 데이터를 보는 화면이며, 로봇을 움직이는 기능은 없습니다.

[동영상 보기](#video){ .md-button .md-button--primary }
[화면 구성](#layout){ .md-button }
[사용 설명서](#manual){ .md-button }
[자주 묻는 것](#faq){ .md-button }

## 무엇을 하는 화면인가 { #intro }

| 묻는 것 | 보는 곳 |
| --- | --- |
| 지금 얼마나 모였고 품질은 어떤가 | 수집 지표, Collection cells, Quality breakdown |
| 지금 누가 봐야 할 일이 있는가 | Review now (급한 순서) |
| 이 Episode에서 언제 무슨 일이 있었는가 | Episode 분석 작업대 (카메라 · CoC 타임라인 · 신호 · QC) |
| 학습에 쓸 묶음은 어떻게 나뉘는가 | Training datasets (Split 미리 보기 · 사전검사 · Release) |
| 모델 실행과 판정은 어떻게 끝났는가 | Model runs (실행 상태와 판정을 따로 표시) |
| 어느 공정을 어디서 어떻게 모아 어느 모델로 실험할 것인가 | Experiment map (공정 · 환경 · 데이터 수집 · RFM 선택) |

핵심 원칙은 세 가지입니다.

- **사실과 판정을 나눕니다.** 기록된 사실(Evidence), 규칙에 따른 판정(QC), 운영 조건 분류(ODD)는 서로 다른 탭입니다. 실행이 끝났다는 것(SUCCEEDED)과 모델 품질 판정도 다른 칸입니다.
- **모든 그림이 같은 시각을 가리킵니다.** 카메라, CoC(Chain-of-Causation) 타임라인, 신호 그래프가 하나의 시각 커서를 씁니다.
- **없는 것을 통과로 보이지 않습니다.** QC 결과가 없으면 "통과"가 아니라 "아직 없음"으로 표시합니다.

!!! note "이 페이지의 그림과 동영상"
    그림 대부분은 개발 플랫폼의 Pilot 프로젝트에 **실제로 저장된 Episode 14건**으로 2026-12-27에 다시 찍었습니다(예시 데이터 모드 아님). 실로봇 CLOiD 기록 1건(2026-12-17, 분석 작업대 화면), 원격조작 시험 기록, Isaac Sim 기록 1건이 들어 있습니다. 화면 속 수치는 시험 단계의 개발 플랫폼 값이며 운영 수치가 아닙니다. 로그인한 계정 이름과 수집 PC의 저장 경로가 나오는 Save data 구역은 가렸습니다.

    소개 동영상, Split 미리 보기, Experiment map 그림은 아직 대시보드의 **예시 데이터(합성)** 화면입니다. Pilot 프로젝트에는 아직 학습 데이터 묶음이 없어 Training datasets 그림은 빈 상태로 보입니다.

## 소개 동영상 { #video }

화면 흐름을 1분 44초로 따라갑니다(소리 없음, 자막 포함).

<video controls preload="metadata" muted playsinline width="100%" poster="../../../assets/robot-data-factory-dashboard/dashboard-tour.jpg" src="../../../assets/robot-data-factory-dashboard/dashboard-tour.mp4"></video>

순서: 수집 현황 → Collection cells로 범위 좁히기 → Review now → Live → Episode 목록 → 분석 작업대(재생, CoC 타임라인, Evidence · QC · ODD · Review 탭, 다음 문제로 이동) → Processing · System → Training datasets → Edge cases → Experiment map(공정 · 환경 · 데이터 수집 · RFM 선택과 구성안).

## 화면 구성 { #layout }

![수집 현황](../../assets/robot-data-factory-dashboard/01-overview.jpg)

| 위치 | 이름 | 하는 일 |
| --- | --- | --- |
| 왼쪽 | 단계 메뉴 | Overview → Live → Save data → Episodes → Processing → Datasets → Edge cases → Retention → Robots & tasks → System. 점 색과 글자로 상태를 알립니다 |
| 위 | 도구 줄 | Project, Task, Robot, 기간(Window), 자동 갱신 |
| 그 아래 | 상태 줄 | 데이터 종류, DB 스키마, 대기 작업, 24시간 실패, QC 규칙 판, 고른 범위 |
| 가운데 | 지표 | 수집 Episode 수, 원시 수집 시간, QC 통과율, 업로드 실패 |
| | Collection cells | 로봇 × Task 표 |
| | Review now | 지금 볼 일, 급한 순서 |
| 아래 | 구역들 | Live, Episodes, Processing · System, Datasets · Model runs, Edge cases, Retention, Robots & tasks |

밝은 화면은 관리용, 어두운 화면은 Episode 분석용입니다. 좁은 화면(태블릿 · 휴대폰)에서는 메뉴가 위에 한 줄로 붙고 내용이 한 열로 바뀝니다.

<div class="grid" markdown>

![휴대폰 — 수집 현황](../../assets/robot-data-factory-dashboard/12-phone-overview.jpg){ width="280" }

![휴대폰 — 분석 작업대](../../assets/robot-data-factory-dashboard/13-phone-workbench.jpg){ width="280" }

</div>

키보드만으로도 씁니다. 페이지 처음에서 `Tab`을 누르면 본문으로 건너뛰는 링크가 나오고, 모든 버튼은 `Tab` · `Enter`로 누르며, 작업대는 `Esc`로 닫습니다.

## 사용 설명서 { #manual }

### 1. 범위 좁히기 — Collection cells

![Collection cells에서 범위를 고른 화면](../../assets/robot-data-factory-dashboard/02-scope.jpg)

- 행은 로봇, 열은 Task, 칸은 고른 기간의 그 조합입니다.
- 칸의 큰 숫자는 Episode 수, 막대는 QC 상태 비율(Valid · Warning · Rejected · Pending)이고, 그 아래 **글자**로 가장 나쁜 상태(`4 rejected`, `3 upload failed`, `all valid`)와 마지막 수집 시각(UTC)을 적습니다. 색을 구분하기 어려우면 글자를 봅니다.
- `—`는 0이 아니라 "그 기간에 수집 없음"입니다.
- 칸을 누르면 그 로봇 · Task로, 로봇 이름이나 Task 이름을 누르면 그 전체로 대시보드가 좁혀집니다. 다시 누르거나 **Show all**을 누르면 풀립니다.
- 범위는 주소에 남습니다. 주소를 보내면 받는 사람도 같은 범위로 엽니다(받는 사람의 권한 안에서만 보입니다).

### 2. 지금 할 일 — Review now

급한 순서로 최대 6개가 나옵니다. 범위를 고르면 그 범위만 셉니다.

| 항목 | 뜻 | 버튼을 누르면 |
| --- | --- | --- |
| failure, safety or data intervals | 실패 · 안전 · 데이터 이상 구간이 있는 Episode | 첫 Episode의 작업대 |
| rejected by QC | QC 반려 | 반려된 Episode만 목록에 |
| upload failures | 업로드 실패 | 해당 Episode 목록 (재업로드는 수집 PC에서) |
| failed jobs in 24 h | QC · 미리보기 작업 실패 (범위와 무관한 전체 수) | Processing 구역 |
| unlabeled CoC | CoC 구간이 빈 곳이나 결정 지점이 남음 | 여러 Episode의 CoC 보드 |
| QC warnings / waiting for QC | 경고 / QC 대기 | 해당 Episode만 목록에 |

### 3. Episode 목록과 Live

![Episode 목록](../../assets/robot-data-factory-dashboard/05-episodes.jpg)

목록의 한 줄이 Episode 하나입니다. 수집 방식(실로봇 · 원격조작 · 시뮬레이션), 처리 상태, QC, CoC가 얼마나 채워졌는지를 함께 봅니다. ID를 누르면 분석 작업대가 열립니다. **CoC timeline** 버튼은 여러 Episode의 CoC 막대를 목록 위에 나란히 보여 줍니다.

![Live](../../assets/robot-data-factory-dashboard/04-live.jpg)

Live 구역은 녹화 중인 로봇과 Topic 수신 상태를 보입니다. 구독만 하며 로봇에 명령을 보내지 않습니다.

### 4. Episode 분석 작업대

![분석 작업대](../../assets/robot-data-factory-dashboard/06-workbench.jpg)

| 위치 | 내용 |
| --- | --- |
| 위 | Episode ID, QC 상태, Task · Robot · 수집 방식 · 처리 상태 |
| 왼쪽 Data sources | 영상과 Topic별 주기(Hz) · 메시지 수 · 문제 수. ⚠ 표시 Topic은 **Go to first issue**로 바로 갑니다 |
| 가운데 | 카메라 재생(▶ Play, ↺ 현재 구간 다시, ⏮ 처음부터, 속도, 카메라 선택), CoC 타임라인, 신호 그래프 |
| 오른쪽 | **CoC** 현재 구간 · **Evidence** 기록된 사실 · **QC** 규칙별 판정 · **ODD** 운영 조건 · **Review** 검수 · **Details** 원본과 정정 이력 |
| 아래 | `− step` / `+ step`(10 ms · 100 ms · 1 s), 시각 입력 + **Go**, **Previous issue** / **Next issue** |

- 열면 커서가 첫 번째 **미라벨 구간**(CoC가 없는 시간)에 놓이고, 아래 줄에 문제가 몇 개 남았는지 알려 줍니다.
- **Next issue**는 시간 순서로 다음 문제(실패 · 안전 · 데이터 이상 · CoC 빈 곳 · 결정 지점 · 신호 문제)로 갑니다.
- CoC 구간, 그래프, 신호 띠를 누르면 그 **정확한 시각**으로 커서가 갑니다.
- 재생 영상은 빠르게 보려고 줄인 것입니다. 원본 확인은 Details 탭의 원본 보기 링크(권한이 있을 때)로 합니다.

![CoC 타임라인](../../assets/robot-data-factory-dashboard/07-timeline.jpg)

**CoC 타임라인**은 기록 전체를 "로봇이 무엇을 했고 왜 그랬는가"의 구간으로 덮습니다. 빗금 칸은 아직 설명이 없는 시간입니다. 긴 기록에서 이름이 잘리면 구간에 마우스를 올리거나 구간을 눌러 오른쪽 카드에서 전체 이름을 봅니다.

<div class="grid" markdown>

![QC 탭](../../assets/robot-data-factory-dashboard/08-tab-qc.jpg)

![ODD 탭](../../assets/robot-data-factory-dashboard/08-tab-odd.jpg)

</div>

- **QC 탭**: 실패 → 경고 → 통과 순서로, 규칙 · 대상 · 측정값 · 기준값을 보입니다. 결과가 없으면 "통과"가 아닙니다.
- **Review 탭**: 학생 검수는 추천으로 남고, 최종 승인 · 반려는 전문가 검수자가 합니다. 자기가 만든 Episode는 스스로 승인할 수 없고, 이력은 지우거나 고칠 수 없습니다.
- **CoC 정정**: 업로드 뒤의 구간 정정은 데이터 관리자 권한으로 하고, 사유와 이전 값이 이력에 남습니다. Release된 Episode는 고칠 수 없습니다.

### 5. Processing · System

![Processing과 System](../../assets/robot-data-factory-dashboard/09-processing.jpg)

Processing은 Checksum · QC · 미리보기 작업의 대기 · 실행 · 실패를 보입니다. System은 서버가 기대하는 판과 마지막으로 실행된 판(DB 스키마, QC 규칙)을 나란히 보이며, 서로 다르면 그 줄이 강조됩니다.

### 6. 학습 데이터 묶음 — Training datasets

![Datasets](../../assets/robot-data-factory-dashboard/10-datasets.jpg)

순서는 **후보 저장 → Split 확인 → 사전검사 → Release**입니다. Release된 판은 바뀌지 않으며, 고칠 일이 있으면 새 판을 만듭니다.

Split(train · validation · test)은 **같은 작업자, 같은 원천 기록, 같은 반사실 실험**에서 나온 Episode를 한쪽에만 두도록 나눕니다. 같은 입력 · 같은 seed · 같은 비율이면 언제나 같은 배정이 나옵니다. 학습한 것과 같은 출처로 평가하지 않기 위한 규칙이며 끌 수 없습니다. 그래서 Episode 수가 많아도 독립된 그룹이 적으면 validation · test가 빕니다.

![Split 미리 보기](../../assets/robot-data-factory-dashboard/14-split-preview.jpg){ width="640" }

판을 만들기 전에 **Preview splits**를 누르면 같은 규칙으로 계산한 독립 그룹 수와 Split별 실제 개수, 비는 Split과 이유를 보여 줍니다. 판을 만들지 않고 보기만 합니다. 선택이나 비율을 바꾸면 결과가 사라지므로 다시 눌러 지금 입력에 대한 결과를 봅니다. 기본 비율(80 : 10 : 10)에서 같은 크기의 독립 그룹 수에 따른 배정은 다음과 같습니다.

| 그룹 수 | 3 | 4 | 5 | 6 | 7 | 8 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| train / validation / test | 3/0/0 | 3/1/0 | 4/1/0 | 5/1/0 | 5/1/1 | 6/1/1 | 8/1/1 |

그룹 크기가 다르면 필요한 수가 달라지므로 표보다 미리 보기로 확인합니다. 비율에 0을 넣으면 그 Split을 쓰지 않는다는 뜻이고, 다른 Split에 비해 지나치게 작은 값은 반올림에서 사라지지 않도록 사유와 함께 거절됩니다.

**Model runs**는 학습 · 평가 · 판정 실행을 보입니다. 실행 상태(SUCCEEDED · FAILED)와 판정(REPORT · INVALID 등)은 서로 다른 칸입니다. 실행이 끝났다는 것이 모델 품질이 좋다는 뜻은 아닙니다.

### 7. 실험 구성 고르기 — Experiment map

[로컬 대시보드에서 Experiment map 열기](http://127.0.0.1:8000/dashboard#experiment){ .md-button .md-button--primary target="_blank" rel="noopener" }

!!! info "링크가 열리는 곳"
    위 버튼은 **로컬 대시보드가 켜져 있는 PC**(주소 `http://127.0.0.1:8000/dashboard`)에서만 열립니다. 다른 PC에서는 연결되지 않습니다.
    개발 서버 대시보드에서는 그 주소 뒤에 `#experiment`를 붙이거나 왼쪽 메뉴의 **◆ Experiment map**을 누릅니다.

![Experiment map](../../assets/robot-data-factory-dashboard/15-experiment-map.jpg)

왼쪽에서 오른쪽으로 네 가지를 고릅니다: ① 공정(6대 대표공정) ② 환경(Isaac Sim 시뮬레이션 · 실제 셀의 디지털 트윈 · 실제 로봇 셀) ③ 데이터 수집 방법 ④ 학습할 RFM.

선택지마다 배지가 붙습니다.

| 배지 | 뜻 |
| --- | --- |
| Available | 이 플랫폼에서 끝까지 써 본 것 |
| Provisional | 있지만 한계가 있는 것 — 한계는 아래 구성안에 나옵니다 |
| Planned | 선택지로 두었을 뿐 아직 만들지 않은 것 |

- 고른 환경에서 쓸 수 없는 수집 방법은 흐리게 나오고 눌리지 않습니다.
- 아래 **구성안**에 준비 여부, 준비를 막는 것, 알아야 할 한계, 다음 할 일이 나오고, **Download plan (JSON)**으로 내려받습니다.
- 디지털 트윈처럼 아직 만들지 않은 선택도 고를 수 있습니다. 그러면 구성안이 「준비 안 됨」과 이유를 말합니다.
- 공정 칸에는 그 공정이 플랫폼의 Task로 등록됐는지와 기록 수가 함께 보입니다. Task가 등록되지 않은 공정은 「준비 안 됨」입니다.
- **Environment setup**: Isaac Sim을 고르면 기록 수, seed, 렌더할 카메라, 기록 사이의 변화를 정합니다. 시뮬레이션이 실제로 모델하지 않는 변화는 잠겨 있어 켤 수 없습니다.
- **장면(Scene)**: 시뮬레이터가 읽는 장면 설정이 플랫폼에 등록되어 있어, 고른 공정에 놓이는 물체와 성공 조건이 Environment setup에 보입니다. 장면 설정을 따로 파일로 관리하지 않습니다.
- **Scene file**: 저장한 구성마다 시뮬레이터가 그대로 읽는 실행 파일을 내려받습니다. 내려받은 뒤 고친 파일은 시뮬레이터가 거절합니다.
- **Save setup**: 구성을 이름과 함께 저장하면 그때의 구성안과 함께 남습니다. 저장한 구성은 고치거나 지우지 않고, 바꾸려면 새 이름으로 저장합니다.

![디지털 트윈을 고른 구성안](../../assets/robot-data-factory-dashboard/16-experiment-map-twin.jpg)

이 화면은 아무것도 시작하지 않습니다. 장면을 띄우거나 학습을 예약하지 않고, 무엇을 고를 수 있고 그것이 어디까지 만들어져 있는지를 보여 줍니다.

### 8. 업무별 순서

**현장 운영자 — "이 로봇에 무슨 문제가 있나"**

1. Collection cells에서 로봇 이름을 누릅니다.
2. Review now의 **Show rejected**를 누릅니다.
3. Episode를 열고 **QC** 탭에서 맨 위 실패 규칙과 측정값 · 기준값을 봅니다.

**데이터 관리자 — CoC 빈 곳 채우기**

1. Review now의 **Show CoC board**로 빈 곳이 있는 Episode를 찾습니다.
2. Episode를 열면 커서가 첫 빈 구간에 있습니다. 그 시간에 로봇이 한 일과 이유를 구간으로 채웁니다.
3. **Next issue**로 남은 문제를 차례로 확인합니다.

**연구자 — 어떤 시각의 근거 확인**

1. Episode를 열고 아래 시각 칸에 초를 넣어 이동합니다.
2. Evidence 탭에서 그 시각을 덮는 CoC 구간과 신호 값을 보고, `± step`으로 앞뒤를 봅니다.

**데이터 관리자 — 학습 데이터 배포**

1. Datasets에서 후보를 고르고 **Preview splits**로 비는 Split이 없는지 확인합니다.
2. 판을 만들고 사전검사(품질 · 권한 · 중복 · 누설 · 필수 항목)를 봅니다.
3. 통과하면 Release합니다.

## 자주 묻는 것 { #faq }

| 증상 | 원인과 조치 |
| --- | --- |
| 숫자와 목록이 비어 있다 | 로그인 전입니다. 로그인하면 자기 Project의 데이터가 보입니다 |
| 다른 기관의 Episode가 안 보인다 | 정상입니다. 소유 기관이 아니면 공개 등급의 기록만 보입니다 |
| 칸에 `—` | 그 기간에 수집이 없습니다. 기간을 늘립니다 |
| QC 탭이 비어 있다 | QC 대기 중이거나 아직 실행 전입니다. 통과가 아닙니다 |
| 범위를 골랐는데 실패 작업 수가 그대로다 | 작업 실패는 범위와 무관한 전체 수입니다 |
| Episode가 많은데 validation · test가 비어 있다 | 독립 그룹(작업자 · 원천)이 적습니다. 같은 작업자의 기록을 더 모아도 독립 그룹은 늘지 않습니다. 결과는 그룹의 크기에도 달려 있으므로 미리 보기로 확인합니다 |
| 카메라 재생이 흐리다 | 재생용 영상은 줄인 것입니다. 원본은 Details 탭에서 엽니다 |
| 신호가 "unverified"로 나온다 | 요약을 만든 뒤 원본이 바뀌었거나 권한 등급 때문에 보이지 않는 경우입니다. 틀린 값을 보이는 대신 숨깁니다 |

## 아직 없는 기능 { #limits }

- 로봇 예약 · 제어권, 원격 조작 시작은 이 화면에 없습니다.
- Experiment map에서 고른 구성으로 시뮬레이션이나 학습을 바로 시작하는 연결은 아직 없습니다.
- 여러 사람이 같은 구간을 동시에 고칠 때의 충돌 처리, 모델 간 비교 화면은 준비 중입니다.
- 비는 Split이 있어도 Release를 막지는 않고 경고로 알립니다.
- 자동 시험과 예시 화면은 실제 운영 인수를 대신하지 않습니다. 실로봇 수집, 여러 사용자 · 여러 로봇의 동시 운영, 모델 품질 평가는 별도로 확인합니다.

[Robot Data Factory 개발 현황](../robot-data-factory-development.md){ .md-button .md-button--primary }
[요구사항 명세(SRS)](../manufacturing-data-factory-rfm/srs.md){ .md-button }
[개발 계획(SDP)](../manufacturing-data-factory-rfm/sdp.md){ .md-button }
