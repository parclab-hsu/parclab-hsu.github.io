---
title: HSU RFM HUB
description: PARC Lab의 제조 로봇 데이터팩토리, 실환경–가상환경 연계형 데이터 증강 및 로봇 파운데이션 모델 평가 연구
noindex: true
hide:
  - toc
---

[PARC Lab](../index.md) / [프로젝트](../projects.md) / HSU RFM HUB

<div class="rfm-hub" markdown="1">

<section class="rfm-hub-hero" markdown="1">

<p class="parc-eyebrow">PARC Lab · Manufacturing Physical AI</p>

# HSU RFM HUB

<p class="rfm-hub-lead">실제 로봇의 실패를 재현하고, 복구 행동을 학습 데이터로 만듭니다.</p>

제조 현장의 로봇 작업을 기록하고, 디지털 트윈에서 접촉·변형과 실패 조건을 재현해 학습 데이터를 증강합니다. 증강 데이터가 로봇 파운데이션 모델(RFM)의 실제 작업 성능에 미치는 영향을 검증합니다.

<p class="rfm-hub-status">과제 선정 · 협약 준비 및 진행 중 <small>2026년 12월 8일 기준</small></p>

[데이터팩토리 개발 현황](robot-data-factory-development.md){ .md-button .md-button--primary }
[최신 RFM 모델 비교](#latest-rfm-models){ .md-button }

</section>

## RFM 평가 진행 현황 { #rfm-progress }

- [T0 종이컵 잡기](hsu-rfm-hub/progress.md#cloid-t0)
- [P01 토트 이송](hsu-rfm-hub/progress.md#cloid-p01) · [P02 토트 적재](hsu-rfm-hub/progress.md#cloid-p02) · [P03 종이컵 분류](hsu-rfm-hub/progress.md#cloid-p03) · [P04 상자 포장](hsu-rfm-hub/progress.md#cloid-p04)
- [P05 Bin Picking](hsu-rfm-hub/progress.md#cloid-p05) · [P06 Kitting](hsu-rfm-hub/progress.md#cloid-p06)
- 보조 트랙 A · [T0](hsu-rfm-hub/progress.md#cloid-t0-track-a) · [P05](hsu-rfm-hub/progress.md#cloid-p05-track-a) · [P06](hsu-rfm-hub/progress.md#cloid-p06-track-a)

- **데이터 파이프라인 검증** — 2026년 12월 10일 개발 환경에서 합성 MCAP으로 통합시험 62건을 통과했습니다. 등록·품질 검수, 대표 카메라 프레임 미리보기, 원본·증강 에피소드의 동일 데이터 분할 배정, LeRobot 변환 후 원본 해시·부모 에피소드 ID 보존을 확인했습니다. 변환기와 품질 검수 시험 51건도 통과했습니다. [합성 데이터 검증 결과](robot-data-factory-development/validation.md#synthetic-check)
- **16 GB GPU 모델 실측** — 공개 RFM 61종을 확보·무결성 검증하고, RTX 5080 16 GB에서 π0.5·GR00T N1.7·SmolVLA·X-VLA·π0-FAST의 추론과 fine-tune 경로를 시험했습니다. 합성 데이터 결과라 학습·평가 경로와 자원 사용의 검증이며 모델 성능 비교는 아닙니다. π0.5의 LIBERO 재현은 공개 평가 설정에서 평균 성공률 96.75%를 기록했습니다. [실측 진행 현황](hsu-rfm-hub/progress.md) · [모델별 fine-tune 매뉴얼](hsu-rfm-hub/finetune-manual.md)
- **L5 정책 서버 연결 확인** — 합성 입력으로 학습한 CPU 시험 모델을 저장하고, 정책 서버에서 다시 적재해 16차원 행동 반환을 확인했습니다. [학습·적재 검증 결과](hsu-rfm-hub/progress.md#l5-policy-server)
- **실로봇 검증 예정** — 실측 MCAP의 시간 동기와 필수 관측값을 확인하고, 대표 제조 작업에서 동일한 조건으로 모델을 평가할 계획입니다. 모델별 작업 성공률과 실패 후 복구율은 현장 시험에서 계측합니다. [다음 검증 항목](robot-data-factory-development.md#next-validation)

## 최신 RFM 모델 비교 { #latest-rfm-models }

**2026년 12월 10일 기준.** Hugging Face의 Robotics 최신 등록 목록에서 출발해 제작사 모델 카드, 공개 체크포인트, LeRobot 연동 문서를 확인했습니다. 아래는 제조 조작·실패 복구 평가에 참고할 후보입니다. [Robotics 모델 목록](https://huggingface.co/models?p=0&pipeline_tag=robotics&sort=created) · [LeRobot v0.7.0 릴리스](https://huggingface.co/blog/lerobot/lerobot-release-v070)

| 모델 | 공개 자료에서 확인한 특징 | 평가 항목 |
| --- | --- | --- |
| **LingBot-VLA 2.0** | 6B VLA. 여러 로봇의 상태와 행동을 공통 표현으로 매핑하며 LeRobot용 기본 체크포인트가 공개돼 있습니다. [모델 카드](https://huggingface.co/lerobot/lingbot_vla_v2_base) · [연동 문서](https://huggingface.co/docs/lerobot/v0.7.0/lingbot_vla_v2) | 카메라 순서와 관절·그리퍼 채널을 맞춘 후 미학습 배치에서 전이 성능을 확인합니다. |
| **Wall-OSS-0.5** | 4B VLA. 행동과 텍스트를 생성하며 LeRobot에서 작업 중 장면 질의와 하위 작업 지시를 지원합니다. [모델 카드](https://huggingface.co/lerobot/wall-oss-0.5) · [연동 문서](https://huggingface.co/docs/lerobot/main/en/wall_oss_05) | 실패 이벤트 뒤 하위 작업을 다시 지시했을 때 복구 성공률과 응답 지연을 함께 측정합니다. |
| **GR00T N1.7** | 3B VLA. 영상·언어·로봇 상태로 연속 행동을 예측하며 실측 또는 합성 데이터로 후학습할 수 있습니다. [NVIDIA 모델 카드](https://huggingface.co/nvidia/GR00T-N1.7-3B) | 양팔 조작 후보입니다. 각 팔과 그리퍼의 행동 채널을 먼저 검증하고 동일 조건에서 실측 데이터와 증강 데이터의 기여도를 비교합니다. |
| **FLUX 3 Action** | 7B World Action Model(WAM). 영상·지시로 행동 구간을 생성하며, DROID와 SO-101용 체크포인트가 제공되며, SO-101 가중치 접근에는 라이선스 동의가 필요합니다. [제작사 발표](https://huggingface.co/blog/black-forest-labs/flux-3-action) · [SO-101 모델 카드](https://huggingface.co/black-forest-labs/flux-3-action-so101) | SO-101 환경에서 WAM 비교 기준을 확보할 후보입니다. 행동 구간 길이와 추론 지연이 접촉 작업에 미치는 영향을 확인합니다. |
| **Cosmos 3 Edge Policy (DROID)** | DROID 조작 데이터로 후학습한 4B WAM입니다. Cosmos 3 계열은 행동과 그에 따른 시각적 변화를 예측할 수 있습니다. [NVIDIA 모델 카드](https://huggingface.co/nvidia/Cosmos3-Edge-Policy-DROID) · [제작사 발표](https://huggingface.co/blog/nvidia/cosmos3edge) | 예측된 장면과 Physics Twin·실측 결과를 비교해 접촉 시점, 미끄럼, 물체 상태 변화가 일치하는지 확인합니다. |
| **SenseNova-RoboRSI-27B** | 11월 25일 공개 발표. VLA가 제안한 행동을 검토하고, 필요한 구간에서 코드 기반 제어를 호출하는 상위 판단 모델입니다. 제작사는 Piper와 Piper X에서 소규모 실로봇 시험을 보고했습니다. [모델 카드](https://huggingface.co/sensenova/SenseNova-RoboRSI-27B) · [실험 보고](https://huggingface.co/blog/sensenova/roborsi) | 복구 전략과 재시도 판단을 검토할 때 참고합니다. 저수준 정책과 상위 판단의 성능을 각각 기록합니다. |

**비교 기준.** 같은 제조 작업·초기 상태·판정 규칙을 적용하고, 모델 체크포인트와 카메라·행동 매핑을 기록합니다. 증강 효과를 볼 때는 같은 모델과 학습 예산으로 실측만 사용한 경우와 실측에 증강을 더한 경우를 비교합니다. 제작사 벤치마크의 점수는 평가 환경과 로봇 조건이 달라 실증 결과와 별도로 다룹니다.

## 실세계와 시뮬레이션을 잇는 데이터 순환 { #data-loop }

<ol class="rfm-hub-loop">
  <li><strong>실로봇 기록</strong><span>센서·행동·실패 이벤트 수집</span></li>
  <li><strong>물리 보정</strong><span>접촉·변형을 실측에 맞춰 재현</span></li>
  <li><strong>증강과 검수</strong><span>실패·복구 에피소드 생성과 품질 확인</span></li>
  <li><strong>모델 평가</strong><span>재학습 후 실제 로봇에서 재검증</span></li>
</ol>

실로봇에서 다시 관찰한 실패는 다음 수집과 시뮬레이션 조건에 반영합니다.

## 연구 범위 { #research-scope }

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

**HSU-PAC**은 Physical AI 교육·실습 환경입니다. 시뮬레이션과 실로봇 검증에 사용하는 연산 환경의 구성은 [HSU-PAC 소개](hsu-pac.md)에서 확인할 수 있습니다.

[PARC Lab 프로젝트 목록](../projects.md){ .md-button }
[연구 협력 문의](../contact.md){ .md-button }

</div>
