---
noindex: true
hide:
  - navigation
---

# 프로젝트 (Projects)

PARC Lab이 수행하는 정부과제, 산학협력, 자체 연구 프로젝트입니다.

<div class="parc-legend" markdown>
<span class="parc-status on">진행 중</span> 5건
<span class="parc-status plan">계획 중</span> 2건
<span class="parc-status done">완료</span> 6건
</div>

---

## :material-progress-clock: 진행 중인 프로젝트

<div class="grid cards" markdown>

-   <span class="parc-status on">진행 중</span> <span class="parc-kind">국책과제 · 산업통상부</span>

    [__HSU RFM HUB · 제조 로봇 데이터팩토리__](projects/hsu-rfm-hub.md)

    ---

    **산업통상부 국책과제 「로봇 데이터팩토리 구축 및 로봇파운데이션모델(RFM) 개발」** (공고 제2026-549호). 과제 선정 후 협약 준비와 실환경–가상환경 연계형 데이터 증강 연구를 함께 진행하고 있습니다. 대표 제조 작업에서 실제 실패를 재현하고, 복구 에피소드를 증강해 로봇 파운데이션 모델(RFM)의 성능을 평가합니다.

    `RFM` · `VLA` · `MCAP` · `LeRobot` · `Data Augmentation`

    [:octicons-arrow-right-24: RFM 허브](projects/hsu-rfm-hub.md) · [:octicons-arrow-right-24: 개발 현황](projects/robot-data-factory-development.md) · [:octicons-arrow-right-24: 연차별 연구 계획](projects/manufacturing-data-factory-rfm/roadmap.md) · [:octicons-arrow-right-24: 기술 상세](projects/manufacturing-data-factory-rfm/technical.md)

-   <span class="parc-status on">진행 중</span> <span class="parc-kind">자체 연구</span>

    [__Manufacturing Deformation Engine (MDE)__](projects/mde.md)

    ---

    로봇의 접촉으로 부품이 어떻게 변형되고 무엇을 남기는지를 계산하는 Isaac Sim 기반 엔진. 소재별 Material Profile, 교체형 Response Model, 부품별 누적 이력, 학습용 Ground Truth(접촉·변형·실패 이벤트)를 자동 생성합니다. Allegro Hand로 소재 5종 가압·종이컵 쥐기 실험을 수행했으며 실계측 보정을 준비하고 있습니다.

    `Isaac Sim` · `Allegro Hand` · `Deformation` · `Contact Mechanics` · `Robot Learning Data`

    [:octicons-arrow-right-24: MDE 소개](projects/mde.md) · [:octicons-arrow-right-24: 실험 결과(영상·토크)](https://parclab-hsu.github.io/hsu-mde/) · [:octicons-arrow-right-24: Genie Sim 비교](projects/genie-sim-mde-fold.md)

-   <span class="parc-status on">진행 중</span> <span class="parc-kind">자체 연구</span>

    [__PARC RFM v0.1 · 변형 인지 로봇 파운데이션 모델__](projects/parc-rfm.md)

    ---

    공개 로봇 파운데이션 모델(RFM)·VLA에 MDE를 결합해, 작업은 성공하면서 대상물을 망가뜨리지 않는 로봇 조작 모델을 개발합니다. 첫 측정에서 기존 ACT·SmolVLA는 종이컵을 모두 들어 올렸지만(작업 성공 100 %), MDE 기준으로는 모두 찌그러뜨렸습니다(MDE 성공 0 %). 이 격차를 재는 평가 척도 MDE-Bench를 함께 세웁니다. PARC 고유의 MDE 결합 코어는 고정하고 로봇 모델은 교체 가능한 모듈로 두어, 새로 공개되는 모델도 같은 절차로 붙여 검증합니다. 여러 모델에 통하는 결합 방법과 독자 파운데이션 모델은 구분해 평가합니다. 2026년 12월까지 후학습 모델 3종(ACT·SmolVLA·π0.5)을 측정했고, 첫 결합 실험에서는 아직 유의한 개선을 확인하지 못했습니다.

    `RFM` · `VLA` · `MDE` · `Deformation-Aware` · `Benchmark`

    [:octicons-arrow-right-24: 자세히 보기](projects/parc-rfm.md) · [:octicons-arrow-right-24: GR00T 2 분석](projects/gr00t-2-analysis.md)

-   <span class="parc-status on">개발 중</span> <span class="parc-kind">교육 인프라</span>

    [__한성대 Physical AI 교육 클러스터 (HSU-PAC)__](projects/hsu-pac.md)

    ---

    학습 → 시뮬레이션 → 실물 검증 → 재학습을 한 흐름으로 돌리는 30명 규모 Physical AI 교육·연구 플랫폼. RTX PRO 6000 Blackwell GPU 서버 2대와 공용 NAS를 100GbE 코어망으로 묶고, 학생은 JupyterHub로 노트북에서 접속합니다. HILS와 가정·제조·자율주행 가변형 실증 공간(S1~S9)으로 시뮬레이션에서 실물까지 잇고, 학기말 피크만 AWS로 확장합니다. LG전자 CLOiD 교육·연구 거점과 2027 Physical AI 부트캠프를 추진합니다.

    `RTX PRO 6000` · `Isaac Sim` · `HILS` · `가변형 실증 공간` · `인재양성 부트캠프` · `LG CLOiD`

    [:octicons-arrow-right-24: 자세히 보기](projects/hsu-pac.md) · [:octicons-arrow-right-24: LG전자 CLOiD 교육·연구 거점](projects/hsu-pac-lg-cloid.md)

-   <span class="parc-status on">진행 중</span> <span class="parc-kind">자체 연구</span>

    [__Mobile Manipulator (AMR + 매니퓰레이터)__](projects/mobile-manipulator.md)

    ---

    자율주행 모바일 베이스 위에 FAIRINO FR16 협동로봇(가반 16 kg, 리치 1,034 mm)을 올려 이동과 조작을 하나의 작업으로 수행하는 플랫폼. Jetson Orin NX에서 FAST-LIO2 오도메트리, slam_toolbox, Nav2(MPPI), 팔 제어를 기능별 컨테이너로 구동합니다. 전도 안전율 계산으로 베이스를 사이징했습니다.

    `ROS 2 Jazzy` · `Jetson Orin NX` · `FAIRINO FR16` · `Livox Mid-360` · `Nav2` · `MoveIt 2`

    [:octicons-arrow-right-24: 자세히 보기](projects/mobile-manipulator.md)



    ---

    EtherCAT 마스터 기반 고속 실시간 제어 시스템. 산업용 서보 드라이브 다축 동기화, DS402 프로파일 구현, Linux RT 환경 최적화를 수행하며 모빌리티 플랫폼과 협동로봇에 적용합니다.

    `EtherCAT` · `SOEM` · `Linux RT` · `DS402` · `C/C++` · `ROS 2`

</div>

---

## :material-lightbulb-on-outline: 계획 중인 프로젝트

<div class="grid cards" markdown>

-   <span class="parc-status plan">계획 중</span> <span class="parc-kind">산학협력</span>

    [__HD현대로보틱스 · 적외선 광학 추적 기반 로봇 캘리브레이션__](projects/hd-robotics-ots-calibration.md)

    ---

    적외선 스테레오 카메라와 로봇 장착형 강체 마커로 로봇 말단의 3차원 위치·자세를 측정하고, 기존 보정 알고리즘과 연계하는 자동 캘리브레이션 시스템 개발 계획. 가려짐 대응과 자동 측정·보정·검증 절차를 확보합니다.

    **개발 목표** — 절대 위치 오차 0.5 mm 이하 · 자세 회전 오차 0.1° 이하 · OTS 공간 분해능 0.05 mm 이하 (목표값이며 달성 실적이 아닙니다).

    `Optical Tracking` · `Infrared Stereo Vision` · `Robot Calibration` · `In-Line Automation`

    [:octicons-arrow-right-24: 연구개발 계획서](projects/hd-robotics-ots-calibration.md) · [:octicons-arrow-right-24: 핵심 논문·기술 동향](projects/hd-robotics-ots-literature.md) · [:octicons-arrow-right-24: 개발 컨셉·시뮬레이션](projects/hd-robotics-ots-concept.md)

-   :material-circle:{ style="color:#2e9e44" } [__RFM 데이터팩토리 · Genie Sim–MDE 천 접기 비교__](projects/genie-sim-mde-fold.md)

    ---

    Genie Sim의 공개 천 접기 작업을 기준으로 MDE 시험 결과와 공통 재현 절차를 정리했습니다. MDE CPU 결과와 미완료인 동일 조건 비교를 구분해 공개합니다.

    `RFM` · `MDE` · `Genie Sim` · `천 접기`

    [:octicons-arrow-right-24: 비교와 시험 조건](projects/genie-sim-mde-fold.md)


    ---

    협동로봇·F/T 센서·Vision을 활용한 가전제품 감촉 품질 자동 평가 시스템. 피크 힘·히스테리시스·DTW·CV% 등 햅틱 파라미터를 분석하고 ML로 분류합니다.

    `Collaborative Robot` · `F/T Sensor` · `Haptics` · `ML` · `Quality Inspection`

</div>

---

## :material-check-decagram-outline: 완료 프로젝트

<div class="grid cards" markdown>

-   <span class="parc-status done">완료</span> <span class="parc-kind">산학협력</span>

    [__현대자동차 L-Project · 달 로버 12축 HILS 시스템__](projects/l-project-hils.md)

    ---

    현대자동차 L-Project팀 과제. 4륜 독립조향·액티브 서스펜션 12축 로버의 구동계 HILS를 개발했습니다. Navigation(Jetson)–HILS 보드(STM32H7 micro-ROS)–시뮬레이션 PC(Isaac Sim) 3계층 폐루프, EPOS4 CANopen 에뮬레이터(12축 소프트웨어 프로토콜 시험), 노드 헬스 모니터링을 구축했습니다.

    `ROS 2` · `micro-ROS` · `STM32H7` · `CANopen` · `4WS` · `Isaac Sim`

    [:octicons-arrow-right-24: 자세히 보기](projects/l-project-hils.md) · [:octicons-arrow-right-24: 중간 보고](projects/l-project-interim.md) · [:octicons-arrow-right-24: 로버 USD 설명](projects/l-project-usd-asset.md) · [:octicons-arrow-right-24: 지형 변형 엔진 분석](projects/l-project-deformation.md) · [:octicons-arrow-right-24: 차년도 과제 제안](projects/l-project-terramechanics.md) · [:octicons-arrow-right-24: 능동 서스펜션 강화학습](projects/l-project-active-suspension.md)

-   <span class="parc-status done">완료</span> <span class="parc-kind">산학협력</span>

    [__Connecteve · 의료·수술로봇 핵심부품 기술협력__](projects/connecteve-shenzhen-partnership.md)

    ---

    Connecteve 정형외과 수술로봇에 적용할 3D Vision Sensor와 Robot Actuator의 기술 적합성을 검토했습니다. Revopoint POP 3 Plus/POP 4의 광학 특성·대형 물체 스캔 정확도와 ZeroErr Actuator의 핵심 구성품·Aging Test·QDD 개발·장기공급 조건을 평가했습니다.

    `Surgical Robot` · `3D Scanner` · `Robot Actuator` · `OEM/ODM` · `Medical Robotics`

    [:octicons-arrow-right-24: 미팅 아젠다](projects/connecteve-shenzhen-partnership.md) · [:material-translate: 中文版](projects/connecteve-shenzhen-partnership-zh.md)

-   <span class="parc-status done">완료</span> <span class="parc-kind">산학협력</span>

    __LG전자 Hand Project · 10축 로봇 손 모터 드라이버__

    ---

    LG전자와 산학연구로 10축 로봇 손(Hand) 모터 드라이버를 개발했습니다. 드라이버 보드와 CiA 402 프로파일 기반 제어 펌웨어, 결상·과전류 등 고장 보호와 진단 CLI를 구현했습니다.

    `Robot Hand` · `BLDC` · `FOC` · `CiA 402` · `Embedded Firmware` · `Fault Protection`

-   <span class="parc-status done">완료</span> <span class="parc-kind">산업체 수탁</span>

    [__가전 도어 속도 측정 (ArUco)__](projects/door-motion-aruco.md)

    ---

    고정 카메라와 쌍 ArUco 마커로 회전 도어·슬라이드 서랍의 위치·속도 profile을 30 fps로 계측했습니다. 기존 코드 대비 반사 띠 조건 확보율 0 → 59~100 %, 고속 위치 오차 2.32 → 0.31 mm, 처리 시간 3.1~3.7 → 2.2~2.5 ms로 개선했습니다.

    `OpenCV` · `ArUco` · `Pose Estimation` · `Rolling Shutter` · `Jetson Nano`

    [:octicons-arrow-right-24: 결과 보고](projects/door-motion-aruco.md)

-   <span class="parc-status done">완료</span> <span class="parc-kind">자체 연구</span>

    __스마트 모빌리티 보조 시스템 (HSU Smart Cart)__

    ---

    이동약자를 위한 보행 보조 모빌리티 시스템. 300 kg급 듀얼 500 W 모터 플랫폼에 로드셀 입력 기반 어드미턴스 제어와 차동 구동 운동학을 구현했습니다.

    `Admittance Control` · `Differential Drive` · `Load Cell` · `Python` · `Arduino`

-   <span class="parc-status done">완료</span> <span class="parc-kind">임상 연구</span>

    __착용형 보행 보조 로봇 임상 효과 검증__

    ---

    성북 시니어 복지관 노인 대상 착용형 보행 보조 로봇 적용 연구. 10MWT 보행 능력 평가와 심리·사회적 수용도 조사를 수행하고 성과지표 보고서를 작성했습니다.

    `Wearable Robot` · `Clinical Study` · `10MWT` · `Data Analysis`

</div>

---

## :material-handshake-outline: 산학연 협력

<div class="grid cards" markdown>

-   :material-rocket-launch:{ .lg .middle } __KASA (우주항공청)__

    ---

    달 탐사 임무 MBSE/Digital Twin 연구. OmniLRS 기반 달 표면 시뮬레이션과 HILS-RL 통합 플랫폼을 개발하고 있습니다.

    <span class="parc-status on">진행 중</span>

-   :material-car-connected:{ .lg .middle } __현대자동차 (Hyundai Motor Company)__

    ---

    L-Project팀과 달 탐사 로버 12축 구동계 HILS 시스템을 공동 개발했습니다. 3계층 폐루프 검증 환경, EPOS4 CANopen 에뮬레이터, 지형 변형·능동 서스펜션 강화학습 분석을 수행했고, 차년도 테라메카닉스 과제를 제안했습니다.

    <span class="parc-status done">완료</span> [L-Project 12축 HILS](projects/l-project-hils.md)

-   :material-hand-back-right:{ .lg .middle } __LG전자 (LG Electronics)__

    ---

    산학연구로 10축 로봇 손(Hand) 모터 드라이버를 개발했습니다. 드라이버 보드와 CiA 402 기반 제어 펌웨어, 고장 보호·진단 기능을 구현했습니다.

    <span class="parc-status done">완료</span> LG전자 Hand Project

-   :material-robot-industrial:{ .lg .middle } __HD현대로보틱스 (HD Hyundai Robotics)__

    ---

    산업용 로봇의 위치·자세 정밀도 향상을 위한 적외선 광학 추적(OTS) 기반 자동 캘리브레이션 공동 연구를 계획하고 있습니다. 연구개발 계획서, 핵심 논문·기술 동향 분석, 개발 컨셉·설계 시뮬레이션을 공개했습니다.

    <span class="parc-status plan">계획 중</span> [OTS 로봇 캘리브레이션](projects/hd-robotics-ots-calibration.md)

-   :material-medical-bag:{ .lg .middle } __Connecteve__

    ---

    AI 기반 정형외과 수술로봇 기업. PARC Lab은 기술 자문으로 수술로봇 핵심부품(3D Vision Sensor·Robot Actuator)의 적합성과 실현 가능성을 검토하고, 선전 부품사(Revopoint·ZeroErr) 기술 미팅(2026-09-01)을 지원했습니다.

    <span class="parc-status done">완료</span> [의료·수술로봇 기술협력](projects/connecteve-shenzhen-partnership.md)

-   :material-factory:{ .lg .middle } __산업통상부 · 국책과제__

    ---

    「로봇 데이터팩토리 구축 및 로봇파운데이션모델(RFM) 개발」 과제(공고 제2026-549호) 컨소시엄에 참여해 실환경–가상환경 연계형 데이터 증강과 RFM 평가를 담당합니다.

    <span class="parc-status on">진행 중</span> [HSU RFM HUB](projects/hsu-rfm-hub.md)

</div>
