---
noindex: true
---

<style>
.md-typeset table,
.md-nav__link {
  word-break: keep-all;
  overflow-wrap: normal;
}

.md-typeset table {
  display: block;
  max-width: 100%;
  overflow-x: auto;
}
.env-gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1rem;
  margin: 1rem 0 1.5rem;
}
.env-gallery figure {
  margin: 0;
}
.env-gallery img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border-radius: 4px;
  border: 1px solid var(--md-default-fg-color--lightest);
}
.env-gallery figcaption {
  font-size: 0.72rem;
  line-height: 1.4;
  text-align: left;
  margin-top: 0.3rem;
}
</style>

# 제조 6대 대표공정 RFM 검증용 공개 시뮬레이션 환경

이 과제는 6대 대표공정(토트 박스 이송 · 토트 박스 적층 · 비전 불량검사 · 박스 포장 마감 · Bin Picking · Kitting)의 디지털 트윈을 연차별로 쌓아 갑니다. 트윈을 처음부터 만들기 전에, 공정마다 출발점으로 쓸 수 있는 공개 시뮬레이션 환경이 있는지 찾았습니다. 이 페이지는 그 조사 결과입니다.

읽는 순서는 다음과 같습니다.

1. [공정별 후보 환경](#by-process): 공정마다 어떤 환경이 있고 어떤 지표로 검증할지
2. [화면으로 보기](#gallery): 각 저장소가 공개한 대표 화면
3. [보조 물류 환경 A · B · C](#extra): 01 · 02 · 05 공정을 보완할 물류 셀 예제
4. [바로 쓰기 전에 걸리는 점](#caveats): 버전, 에셋, 라이선스, 변환
5. [공통 평가 모델 후보: GR00T 2](#gr00t2)
6. [다음 단계](#next)

!!! note "이 목록의 범위"
    2026-12-27에 각 저장소의 커밋 하나를 받아 연구실 저장소에 보관했고, 저장소 페이지와 README로 라이선스와 실행 환경을 확인했습니다. 받아 둔 환경을 Isaac Sim에서 직접 열어 보는 일과 프로젝트 간 통합 시험은 아직 하지 않았습니다. 표의 검증 지표는 우리가 제안하는 것이며, 각 프로젝트가 이 지표로 검증을 마쳤다는 뜻이 아닙니다.

## 한눈에 보기

- **여섯 공정 모두 출발점이 있습니다.** 다만 바로 Isaac Sim에서 쓸 수 있는 것은 01 · 03 · 06이고, 02는 사용 중단 예정 예제, 04는 CoppeliaSim 모델, 05는 라이선스가 없는 개인 저장소입니다.
- **Isaac Sim 버전이 셋으로 갈립니다**(6.0.1 · 6.1.0 · 5.1.0). 여러 공정을 한 환경에서 돌리려면 버전을 맞추는 일이 먼저입니다.
- **01과 06은 같은 NVIDIA 공장 장면**을 씁니다. 장면 하나를 갖추면 두 공정을 함께 시험할 수 있습니다.
- 공정 환경과 별도로, 여러 공정에 같은 방식으로 모델을 평가하는 틀(IsaacLabEvalTasks)을 공통 평가 후보로 둡니다.

## 1. 공정별 후보 환경 { #by-process }

표의 "+ A", "+ B", "+ C"는 그 공정을 보완할 [보조 물류 환경](#extra)입니다.

| 공정 | 환경 | 실행 환경 | 라이선스 | 제안 검증 지표 |
|---|---|---|---|---|
| 01 토트 박스 이송 | [NVIDIA Policy-Gated Factory Robot Orchestrator](https://github.com/NVIDIA-AI-IOT/Policy-Gated-Factory-Robot-Orchestrator-Reference) + A | Isaac Sim 6.0.1 | Apache-2.0 | 토트 이송 성공률, 이송 중 기울기, 낙하율, 선반 안착 오차 |
| 02 토트 박스 적층 | [Isaac Sim UR10 Bin Stacking(Cortex 예제)](https://docs.isaacsim.omniverse.nvidia.com/6.1.0/cortex_tutorials/tutorial_cortex_5_ur10_bin_stacking.html) + B | Isaac Sim 설치본에 포함 | NVIDIA Isaac Sim 이용 조건 | 정렬 오차, 적층 성공률, 충돌 횟수, 적층 후 흔들림 |
| 03 비전 불량검사 | [NVIDIA CDF Simulation](https://github.com/NVIDIA/cdf-simulation) | Isaac Sim 6.1.0, Docker | 코드 Apache-2.0, 샘플 PCB 데이터 CC BY 4.0 | 결함 검출 정밀도 · 재현율, 미검출률, 조명별 성능 변화 |
| 04 박스 포장 마감 | [RLBench Close Box](https://github.com/stepjam/RLBench/blob/master/rlbench/tasks/close_box.py) | CoppeliaSim | Imperial College 라이선스: 비상업 · 연구용만, 상업 이용은 별도 계약 | 닫힘 각도, 벌어진 틈, 내용물 간섭, 포장 손상률 |
| 05 Bin Picking | [Franka Panda Isaac Sim](https://github.com/pathik2595/Franka_Panda) + C | Isaac Sim(버전 미기재) | LICENSE 파일 없음 | 목표물 선택률, 가림 정도별 파지 성공률, 오파지율, 재시도 횟수 |
| 06 Kitting | 01과 같은 NVIDIA Factory 장면의 구획별 분류 | Isaac Sim 6.0.1 | Apache-2.0 | 구획별 배치 정확도, 누락 · 중복률, 키트 완성률, 오류 복구율 |
| 공통 평가 | [IsaacLabEvalTasks](https://github.com/isaac-sim/IsaacLabEvalTasks) (GR00T 폐루프 평가) | Isaac Lab | Apache-2.0 | 6대 공정에 관측 형식 · 행동 명령 · 종료 조건 연결 |

## 2. 화면으로 보기 { #gallery }

각 저장소가 문서에 넣어 둔 화면을 크기만 줄여 실었습니다. 우리가 직접 실행해 얻은 화면은 아닙니다. 재게시를 허용하는 라이선스(Apache-2.0)의 이미지만 실었고, 02 · 04 · 05 · C는 위 표의 원 페이지 링크로 대신합니다.

<div class="env-gallery" markdown>
<figure markdown>
![01 토트 박스 이송: 창고형 셀 전체](sim-envs/env01-cell-overview.jpg){ loading=lazy }
<figcaption><b>01 토트 박스 이송</b>: 선반, 분류 작업대, 토트를 옮기는 AMR이 있는 셀 전체. 출처 NVIDIA-AI-IOT/Policy-Gated-Factory-Robot-Orchestrator-Reference, Apache-2.0</figcaption>
</figure>
<figure markdown>
![06 Kitting: 색 구획 토트로 분류하는 Franka 두 대](sim-envs/env06-sorting-stations.jpg){ loading=lazy }
<figcaption><b>06 Kitting</b>: 같은 장면의 분류 작업대. Franka 두 대가 물체를 색 구획 토트에 나눠 담는다. 출처 같은 저장소, Apache-2.0</figcaption>
</figure>
<figure markdown>
![03 비전 불량검사: PCB 결함 렌더 확대](sim-envs/env03-defect-closeups.jpg){ loading=lazy }
<figcaption><b>03 비전 불량검사</b>: ICT Baseboard 샘플의 결함 렌더(납 과다, 부품 세워짐 등)를 조명별로 확대한 화면. 출처 NVIDIA/cdf-simulation, Apache-2.0</figcaption>
</figure>
<figure markdown>
![A 자재 운반: 물류 선반과 컨테이너가 있는 안전 펜스 구역](sim-envs/envA-material-handling.jpg){ loading=lazy }
<figcaption><b>A. Material Handling</b>: 물류 선반, 물류 컨테이너, 안전 펜스가 있는 작업 구역. 출처 telekinesis-ai/isaacsim-examples, Apache-2.0</figcaption>
</figure>
<figure markdown>
![B 팔레타이징: 컨베이어와 팔레트가 있는 로봇 셀](sim-envs/envB-palletizing.jpg){ loading=lazy }
<figcaption><b>B. Palletizing</b>: 컨베이어로 들어온 박스를 팔레트에 쌓는 로봇 셀. 출처 같은 저장소, Apache-2.0</figcaption>
</figure>
<figure markdown>
![공통 평가: GR-1 휴머노이드 폐루프 평가 장면](sim-envs/common-evaltasks.jpg){ loading=lazy }
<figcaption><b>공통 평가</b>: IsaacLabEvalTasks의 GR-1 휴머노이드 폐루프 평가(배기관 분류 과제) 장면. 원본 GIF의 한 프레임. 출처 isaac-sim/IsaacLabEvalTasks, Apache-2.0</figcaption>
</figure>
</div>

## 3. 보조 물류 환경 A · B · C { #extra }

01 · 02 · 05 공정의 환경을 보완하려고 물류 셀을 갖춘 공개 예제 세 가지를 함께 받아 두었습니다(공정 표의 + A · + B · + C).

| 환경 | 구성 | 실행 환경 | 라이선스 |
|---|---|---|---|
| A. [Telekinesis Material Handling](https://github.com/telekinesis-ai/isaacsim-examples) | 물류 선반, 휴머노이드, 물류 컨테이너, 안전 펜스 | Isaac Sim 5.1.0 | Apache-2.0. 선반 · CNC 에셋은 제공처 조건 별도 |
| B. Telekinesis Palletizing (A와 같은 저장소) | 컨베이어, 박스, 광전 센서, 작업대형 · 바닥형 로봇 설치 | Isaac Sim 5.1.0 | Apache-2.0 |
| C. [HerrTejas Isaac Sim Palletizing](https://github.com/HerrTejas/isaac-sim-palletizing) | UR5, 컨베이어 2개, 박스 감지, 2×2×2 적재, ROS 2 Jazzy | Isaac Sim 5.1.0 | README에 BSD 표기, LICENSE 파일 없음 |

## 4. 바로 쓰기 전에 걸리는 점 { #caveats }

저장소를 받아 확인하면서, 설명만 보고는 알 수 없던 점을 정리했습니다.

**버전과 실행 환경**

- **Isaac Sim 버전이 하나로 맞지 않습니다.** 01 · 06은 6.0.1, 03은 6.1.0, A · B · C는 5.1.0을 씁니다. 공정을 한 버전에서 함께 돌리려면 버전 이식이 필요합니다.
- **02의 Cortex**는 Isaac Sim 6.0부터 사용 중단 예정으로 분류되어 있습니다. 최신 버전에서 제어 코드를 다시 쓰려면 호환성을 확인해야 합니다.
- **04는 CoppeliaSim 모델입니다.** Isaac Sim에서 쓰려면 모델과 관절을 변환하거나 다시 만들어야 하고, 골판지 날개 접기와 테이핑은 들어 있지 않습니다.

**장면과 데이터**

- **01의 이송 주체.** 저장소 설명은 고정형 Franka 두 대가 물체를 토트에 분류하고, AMR이 스크립트 제어로 토트를 수령 선반까지 옮기는 구성입니다. 이동형 매니퓰레이터가 토트를 집어 올리는 장면은 아닙니다.
- **01 · 06 장면은 NVIDIA 에셋 서버를 참조합니다.** 장면 파일이 Isaac 6.0 에셋 서버의 USD 8건을 인터넷 주소로 불러오므로, 오프라인 실행에는 Isaac Sim 에셋 팩이 따로 필요합니다.
- **03의 샘플 PCB**는 코드 저장소에 없고, Hugging Face 데이터셋 [nvidia/cdf-pcb-usd-dataset](https://huggingface.co/datasets/nvidia/cdf-pcb-usd-dataset)(Artix DC-SCM, ICT Baseboard)으로 따로 공개되어 있습니다. 포장재 손상 검사에는 별도 박스 형상과 손상 데이터가 필요합니다.

**라이선스**

- 05와 C는 LICENSE 파일이 없어 내부 시험에만 씁니다.
- 04(RLBench)는 Imperial College 라이선스로 비상업 연구에만 쓸 수 있고, 상업 목적 사용에는 별도 계약이 필요합니다.
- 코드 라이선스와 별개로, 모델 · 학습 데이터의 이용 조건은 따로 확인합니다.

## 5. 공통 평가 모델 후보: GR00T 2 { #gr00t2 }

NVIDIA는 2026년 11월 CoRL에서 GR00T 2(미래 영상과 로봇 행동을 함께 예측하는 world-action model)를 발표했습니다. 가중치가 공개되면 받아서 위 환경의 공통 평가 후보에 넣을 계획입니다.

- **공개된 것:** 백서, 사전학습 데이터셋 [PhysicalAI-Human-1M-100K](https://huggingface.co/datasets/nvidia/PhysicalAI-Human-1M-100K)
- **아직 공개되지 않은 것:** 코드와 가중치. 2026-12-27 기준 [연구 페이지](https://research.nvidia.com/labs/gear/gr00t-2)는 코드를 "Available in December"로 표기하고 있으나, NVIDIA Hugging Face에는 GR00T 2 가중치가 없고(최신 공개 모델은 GR00T N1.7-3B) Isaac-GR00T 저장소의 최신 배포 태그도 n1.7-release입니다. 공개되면 바로 받을 수 있도록 계속 확인하고 있습니다.

모델 구조와 공개된 평가 결과는 [GR00T 2 분석](../gr00t-2-analysis.md)에 정리했습니다.

## 6. 다음 단계 { #next }

1. **Isaac Sim에서 직접 열어 보기:** 01 · 03 · 06부터 받아 둔 환경을 실행해, 장면이 설명대로 동작하는지와 필요한 에셋을 확인합니다.
2. **버전 정하기:** 공정을 함께 돌릴 Isaac Sim 버전 하나를 정하고, 나머지 환경을 그 버전으로 옮기는 범위를 가늠합니다.
3. **실측 보정:** 토트 치수, 질량, 마찰, 카메라 위치를 실제 공정 실측값으로 맞춥니다.
4. **손상 따로 기록:** 작업 성공과 물체 손상을 따로 기록합니다. Deformation Engine 연동은 추가 개발 범위입니다.

[← 과제 개요로 돌아가기](index.md)
