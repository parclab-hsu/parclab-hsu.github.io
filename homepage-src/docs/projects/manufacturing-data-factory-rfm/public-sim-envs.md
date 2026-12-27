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

공개 저장소와 공식 문서에서 찾은 시뮬레이션 환경을 공정별로 정리했다. 2026-12-27에 각 저장소의 커밋 하나를 받아 연구실 저장소에 보관했고, 저장소 페이지와 README로 라이선스와 실행 환경을 확인했다.

!!! note "이 목록의 범위"
    검증 지표는 연구 제안이다. 각 프로젝트가 이 지표로 검증을 마쳤다는 뜻이 아니다. 받아 둔 환경을 Isaac Sim에서 직접 열어 보는 일과 프로젝트 간 통합 시험은 아직 하지 않았다.

## 공정별 환경

| 공정 | 환경 | 실행 환경 | 라이선스 | 제안 검증 지표 |
|---|---|---|---|---|
| 01 토트 박스 이송 | [NVIDIA Policy-Gated Factory Robot Orchestrator](https://github.com/NVIDIA-AI-IOT/Policy-Gated-Factory-Robot-Orchestrator-Reference) + A | Isaac Sim 6.0.1 | Apache-2.0 | 토트 이송 성공률, 이송 중 기울기, 낙하율, 선반 안착 오차 |
| 02 토트 박스 적층 | [Isaac Sim UR10 Bin Stacking(Cortex 예제)](https://docs.isaacsim.omniverse.nvidia.com/6.1.0/cortex_tutorials/tutorial_cortex_5_ur10_bin_stacking.html) + B | Isaac Sim 설치본에 포함 | NVIDIA Isaac Sim 이용 조건 | 정렬 오차, 적층 성공률, 충돌 횟수, 적층 후 흔들림 |
| 03 비전 불량검사 | [NVIDIA CDF Simulation](https://github.com/NVIDIA/cdf-simulation) | Isaac Sim 6.1.0, Docker | 코드 Apache-2.0, 샘플 PCB 데이터 CC BY 4.0 | 결함 검출 정밀도·재현율, 미검출률, 조명별 성능 변화 |
| 04 박스 포장 마감 | [RLBench Close Box](https://github.com/stepjam/RLBench/blob/master/rlbench/tasks/close_box.py) | CoppeliaSim | Imperial College 라이선스: 비상업·연구용만, 상업 이용은 별도 계약 | 닫힘 각도, 벌어진 틈, 내용물 간섭, 포장 손상률 |
| 05 Bin Picking | [Franka Panda Isaac Sim](https://github.com/pathik2595/Franka_Panda) + C | Isaac Sim(버전 미기재) | LICENSE 파일 없음 | 목표물 선택률, 가림 정도별 파지 성공률, 오파지율, 재시도 횟수 |
| 06 Kitting | 01과 같은 NVIDIA Factory 장면의 구획별 분류 | Isaac Sim 6.0.1 | Apache-2.0 | 구획별 배치 정확도, 누락·중복률, 키트 완성률, 오류 복구율 |
| 공통 평가 | [IsaacLabEvalTasks](https://github.com/isaac-sim/IsaacLabEvalTasks) (GR00T 폐루프 평가) | Isaac Lab | Apache-2.0 | 6대 공정에 관측 형식·행동 명령·종료 조건 연결 |

## 대표 이미지

각 저장소가 문서에 넣어 둔 화면을 크기만 줄여 실었다. 우리가 직접 실행해 얻은 화면이 아니다. 라이선스가 재게시를 허용하는 저장소(Apache-2.0)의 이미지만 실었고, 02·04·05·C는 원 페이지 링크로 대신한다.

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

## 추가 물류 작업 환경 3종

| 환경 | 구성 | 실행 환경 | 라이선스 |
|---|---|---|---|
| A. [Telekinesis Material Handling](https://github.com/telekinesis-ai/isaacsim-examples) | 물류 선반, 휴머노이드, 물류 컨테이너, 안전 펜스 | Isaac Sim 5.1.0 | Apache-2.0. 선반·CNC 에셋은 제공처 조건 별도 |
| B. Telekinesis Palletizing (A와 같은 저장소) | 컨베이어, 박스, 광전 센서, 작업대형·바닥형 로봇 설치 | Isaac Sim 5.1.0 | Apache-2.0 |
| C. [HerrTejas Isaac Sim Palletizing](https://github.com/HerrTejas/isaac-sim-palletizing) | UR5, 컨베이어 2개, 박스 감지, 2×2×2 적재, ROS 2 Jazzy | Isaac Sim 5.1.0 | README에 BSD 표기, LICENSE 파일 없음 |

## 확인하면서 바로잡은 점

1. **Isaac Sim 버전이 하나로 맞지 않는다.** 01·06은 6.0.1, 03은 6.1.0, A·B·C는 5.1.0을 쓴다. 공정을 한 버전에서 함께 돌리려면 버전 이식이 필요하다.
2. **01의 이송 주체.** 저장소 설명은 고정형 Franka 두 대가 물체를 토트에 분류하고, AMR이 스크립트 제어로 토트를 수령 선반까지 옮기는 구성이다. 이동형 매니퓰레이터가 토트를 집어 올리는 장면은 아니다.
3. **01·06 장면은 NVIDIA 에셋 서버를 참조한다.** 장면 파일이 Isaac 6.0 에셋 서버의 USD 8건을 인터넷 주소로 불러온다. 오프라인 실행에는 Isaac Sim 에셋 팩이 따로 필요하다.
4. **03의 샘플 PCB.** 코드 저장소에는 없고, Hugging Face 데이터셋 [nvidia/cdf-pcb-usd-dataset](https://huggingface.co/datasets/nvidia/cdf-pcb-usd-dataset)(Artix DC-SCM, ICT Baseboard)으로 따로 공개되어 있다. 포장재 손상 검사에는 별도 박스 형상과 손상 데이터가 필요하다.
5. **라이선스.** 05와 C는 LICENSE 파일이 없어 내부 시험에만 쓴다. 04(RLBench)는 Imperial College 라이선스로 비상업 연구에만 쓸 수 있고, 상업 목적 사용에는 별도 계약이 필요하다. 코드 라이선스와 모델·학습 데이터의 이용 조건은 따로 확인한다.
6. **02의 Cortex.** Isaac Sim 6.0부터 사용 중단 예정으로 분류되어 있다. 최신 버전에서 제어 코드를 다시 쓰려면 호환성을 확인한다.
7. **04는 CoppeliaSim 모델이다.** Isaac Sim에서 쓰려면 모델과 관절을 변환하거나 다시 만들어야 하고, 골판지 날개 접기와 테이핑은 들어 있지 않다.

## GR00T 2

NVIDIA는 2026년 11월 CoRL에서 GR00T 2(미래 영상과 로봇 행동을 함께 예측하는 world-action model)를 발표했다. 2026-12-27 기준 [연구 페이지](https://research.nvidia.com/labs/gear/gr00t-2)는 코드를 "Available in December"로 표기하고 있고, NVIDIA Hugging Face에는 아직 GR00T 2 가중치가 없다(최신 공개 모델은 GR00T N1.7-3B). 백서와 사전학습 데이터셋 [PhysicalAI-Human-1M-100K](https://huggingface.co/datasets/nvidia/PhysicalAI-Human-1M-100K)는 공개되어 있다. 가중치가 공개되면 받아서 위 환경의 공통 평가 후보에 넣는다. 같은 날 17시에 다시 확인했을 때도 상태는 같았다(Isaac-GR00T 저장소의 최신 배포 태그는 n1.7-release). 모델 구조와 공개 평가 결과는 [GR00T 2 분석](../gr00t-2-analysis.md)에 정리했다.

## 적용 전 확인

- 토트 치수, 질량, 마찰, 카메라 위치는 실제 공정 실측값으로 보정한다.
- 작업 성공과 물체 손상을 따로 기록한다. Deformation Engine 연동은 추가 개발 범위다.

[← 과제 개요로 돌아가기](index.md)
