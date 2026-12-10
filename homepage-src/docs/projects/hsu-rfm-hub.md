---
title: HSU RFM HUB
description: 한성대학교 PARC Lab의 제조 로봇 데이터팩토리, 실환경–가상환경 연계형 데이터 증강 및 로봇 파운데이션 모델 평가 연구
noindex: true
hide:
  - toc
---

[PARC Lab](../index.md) / [프로젝트](../projects.md) / HSU RFM HUB

<div class="rfm-hub" markdown="1">

<section class="rfm-hub-hero" markdown="1">

<p class="parc-eyebrow">한성대학교 PARC Lab · Manufacturing Physical AI</p>

# HSU RFM HUB

<p class="rfm-hub-lead">실제 로봇의 실패를 재현하고, 복구 행동을 학습 데이터로 만듭니다.</p>

한성대학교는 제조 현장의 로봇 작업을 기록하고, 디지털 트윈에서 접촉·변형과 실패 조건을 재현해 학습 데이터를 증강합니다. 증강 데이터가 로봇 파운데이션 모델(RFM)의 실제 작업 성능에 미치는 영향을 검증합니다.

<p class="rfm-hub-status">과제 선정 · 협약 준비 및 진행 중 <small>2026년 12월 8일 기준</small></p>

[데이터팩토리 개발 현황](robot-data-factory-development.md){ .md-button .md-button--primary }
[연구 범위 살펴보기](#research-scope){ .md-button }

</section>

## 실세계와 시뮬레이션을 잇는 데이터 순환 { #data-loop }

<ol class="rfm-hub-loop">
  <li><strong>실로봇 기록</strong><span>센서·행동·실패 이벤트 수집</span></li>
  <li><strong>물리 보정</strong><span>접촉·변형을 실측에 맞춰 재현</span></li>
  <li><strong>증강과 검수</strong><span>실패·복구 에피소드 생성과 품질 확인</span></li>
  <li><strong>모델 평가</strong><span>재학습 후 실제 로봇에서 재검증</span></li>
</ol>

실로봇에서 다시 관찰한 실패는 다음 수집과 시뮬레이션 조건에 반영합니다.

## 한성대학교 연구 범위 { #research-scope }

<div class="grid cards" markdown="1">

-   **Real-to-Sim-to-Real**

    제조 셀의 형상에 접촉·마찰·변형 모델을 더하고 실측값으로 보정합니다. [Manufacturing Deformation Engine](mde.md)

-   **Zero-shot Transfer**

    미학습 작업 조건에서 모델의 성능을 평가하고, 전이가 어려운 조건에 대해 적응 전후 결과를 비교합니다. [전이 평가와 기술 상세](manufacturing-data-factory-rfm/technical.md)

-   **엣지 케이스 시뮬레이션**

    작업·상태·이벤트 정보를 연결해 재현할 실패 조건을 찾고, 원격조작 시연을 포함한 복구 데이터를 생성합니다. [연구 개요](manufacturing-data-factory-rfm/index.md)

-   **학술 연구와 기술 자문**

    시험 절차와 데이터 품질 기준을 문서화하고, 컨소시엄의 실증 및 표준화에 활용합니다. [연차별 연구 계획](manufacturing-data-factory-rfm/roadmap.md)

</div>

<details markdown="1">
<summary>시스템 아키텍처 도식 보기</summary>

![실로봇 데이터 수집, 품질 검수, 물리 기반 데이터 증강, 학습 데이터와 실로봇 평가를 연결하는 RFM 데이터팩토리 아키텍처](../assets/manufacturing-rfm-data-factory-system-architecture-v6.png){ loading=lazy }

</details>

## 데이터팩토리와 검증 환경 { #testbed }

**Robot Data Factory**는 MCAP 에피소드 등록, 품질 검수, Foxglove 재생 및 LeRobot 학습 데이터 구성 흐름을 개발하고 있습니다. 실물 Pilot과 모델 비교의 단계별 상태는 [개발 현황](robot-data-factory-development.md#status)에서 확인할 수 있습니다.

**HSU-PAC**은 한성대의 Physical AI 교육·실습 환경입니다. 시뮬레이션과 실로봇 검증에 사용하는 연산 환경의 구성은 [HSU-PAC 소개](hsu-pac.md)에서 확인할 수 있습니다.

[PARC Lab 프로젝트 목록](../projects.md){ .md-button }
[연구 협력 문의](../contact.md){ .md-button }

</div>
