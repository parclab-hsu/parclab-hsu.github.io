---
description: NVIDIA GR00T 2 World-Action Model의 구조, 공개 평가 결과와 PARC RFM·MDE 비교 관점
---

# NVIDIA GR00T 2 분석

**분석 기준일 2026-12-27** · NVIDIA GEAR 연구 페이지와 GR00T 2 백서 기준

!!! note "GR00T 2와 GR00T N1.7"
    GR00T 2는 사람·다른 로봇의 경험을 영상과 행동의 공동 예측으로 연결하는 연구용 World-Action Model(WAM)입니다. NVIDIA의 현재 공개 배포 저장소는 별도 제품 계열인 Isaac GR00T N1.7 VLA입니다. N1.7 배포 결과를 GR00T 2의 결과로 간주하지 않습니다.

## 모델 구조

GR00T 2는 로봇의 최근 영상, 자연어 작업 지시, proprioceptive state를 입력받아 **미래 카메라 영상과 로봇 행동 chunk를 함께 예측**합니다. 로봇은 chunk를 실행하면서 다음 chunk를 계산합니다. NVIDIA 백서는 최대 4개 카메라의 0.8초 영상 이력, 5 fps 입력, 224×320 영상 크기를 설명합니다.

모델은 Cosmos-Predict2.5 기반 2B diffusion transformer를 중심으로 영상·상태·행동 token을 함께 처리합니다. 언어 인코더와 영상 VAE, embodiment별 상태·행동 MLP를 사용합니다. 미래 장면을 행동과 공동으로 예측해 물체와 접촉의 변화가 동작 계획에 반영되도록 하는 것이 WAM 설계의 핵심입니다.

## 데이터와 전이 결과

| 사전학습 데이터 | NVIDIA 공개량 |
|---|---:|
| 인간 egocentric 작업 영상 | 402,730시간 |
| UMI 휴대형 그리퍼 시연 | 10,184시간 · 2,897개 과제 |
| 로봇 teleoperation | 23,500시간 |

대상 로봇 Dexter가 시연하지 않은 50개 과제에서 평균 성공률은 zero-shot 40%, 과제당 시연 1개로 71%, 5개로 95%였습니다. 5개 시연은 로봇 데이터 3분 미만, NVIDIA 보고 기준 RTX 5090에서 약 30분 LoRA fine-tuning입니다. 이는 특정 bimanual Dexter benchmark의 결과입니다.

인간 영상 사전학습 비율을 0%에서 100%로 높인 72개 Dexter task 연구에서는 영상 rollout task progress가 64%에서 77%, 실물 task progress가 50%에서 70%로 상승했다고 보고합니다. 로봇 시연을 대체한다기보다 인간 영상·타 로봇 데이터와 target embodiment 데이터를 결합하는 전이 자원으로 해석할 수 있습니다.

## 조작·에이전트·온보드 결과

- 두 Sharpa 손을 쓰는 Dexter에서 GB300 메모리 장착 85%, 장난감 트럭 조립 65%를 보고했습니다.
- 실물 contact-rich insertion 세 작업에서 task-level RL 후 성공률 88–96%를 보고했습니다.
- 상위 reasoning agent와 결합한 YAM 장난감 조립은 세 과제 합계 300회 중 292회 성공했습니다. agent는 단계 분해·검증·복구를 맡고 GR00T 2는 정밀 조작을 수행합니다.
- planner가 영상에 집기·놓기 위치를 표시하는 visual steering은 짧은 what-and-where instruction 성공률을 YAM 40→92%, Dexter 30→70%로 높였습니다. Dexter의 긴 trash-sorting 전체 과제는 여전히 잘 완수하지 못했다고 페이지가 밝힙니다.
- GR00T 2 Lightning은 Unitree G1과 SONIC 전신 제어기용 경량 변형입니다. NVIDIA는 Jetson Thor에서 예측 124 ms, 1.6초 동작 chunk, SONIC 50 Hz 실행을 제시합니다.

## 시뮬레이션과 실물 연계

NVIDIA는 영상·3D scan·사진으로 실물 작업의 geometry, appearance, collision model을 복원하고, demo replay·stability test·전문가 검토를 거쳐 digital twin을 다듬는 agent-assisted Real-to-Sim 절차를 설명합니다. 평가 범위에는 변형 물체, 정밀 조립, 입자 조작도 포함됩니다.

25개 YAM 과제에서 14개 GR00T 2 정책의 matched-task 실물 성공률과 시뮬레이션 성공률 간 Pearson 0.92, Spearman 0.89를 보고했습니다. 이는 지정된 과제·정책 집합의 상관 결과입니다. 다른 robot·재료·접촉 조건에서 동일 상관을 보장하지 않으므로 우리 환경에서는 task와 시드를 맞춘 자체 검증이 필요합니다.

## PARC RFM·MDE 적용 관점

| GR00T 2에서 확인한 접근 | PARC RFM·MDE 평가에 적용할 항목 |
|---|---|
| 사람 영상·타 로봇·대상 로봇 시연의 혼합 | 데이터 출처별 분리 평가와 동일 target embodiment few-shot 예산 비교 |
| 미래 영상과 행동 chunk 공동 예측 | 행동 성공과 함께 예측 장면의 접촉·변형 일관성 점검 |
| 상위 agent의 단계 분해·복구와 저수준 조작 정책 | 단계별 성공, 재시도, 복구 후 완료율, 정책 호출 수를 함께 기록 |
| Real-to-Sim scene reconstruction과 matched-task 상관 분석 | 원본 시연 replay, 물성·충돌 안정성, sim-real 성공률 상관을 task별로 검증 |
| 언어와 시각 mark를 통한 집기·놓기 steering | instruction-only와 grasp/release mark 입력을 동일 시드·예산으로 비교 |

MDE는 정책 성공률과 별도로 재료 profile, 접촉, 최대 변형, 잔류 변형 및 손상 기준을 평가하는 데 쓸 수 있습니다. GR00T 2 benchmark의 성공률을 MDE-Bench 점수와 직접 등치하지 말고, 같은 episode에서 두 판정 결과를 각각 보존해야 합니다.

## 공개 자료와 재현 범위

GR00T 2 페이지·백서는 연구 수치와 시스템 설명을 제공하고, GR00T N1.7 GitHub는 모델 코드·체크포인트·LeRobot 경로를 제공합니다. 이 분석은 홈페이지 자료 검토이며, GR00T 2 checkpoint를 내려받아 PARC 환경에서 실행한 결과는 아닙니다.

- [GR00T 2 공식 연구 페이지](https://research.nvidia.com/labs/gear/gr00t-2/)
- [GR00T 2 백서](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf)
- [Isaac GR00T N1.7 코드·배포 안내](https://github.com/NVIDIA/Isaac-GR00T)
- [PARC RFM 평가와 MDE-Bench](parc-rfm.md)
- [RFM 데이터팩토리 진행 현황](hsu-rfm-hub.md)
