---
noindex: true
---

# 프로젝트 (Research Projects)

PARC Lab에서 진행 중인 정부과제, 산학협력, 자체 연구 프로젝트입니다. 각 프로젝트는 Physical AI와 실시간 제어의 실용적 적용을 목표로 합니다.

---

## :material-progress-clock: 진행 중인 프로젝트

<div class="grid cards" markdown>

-   :material-circle:{ style="color:#2e9e44" } __진행중 · 달 탐사 로봇 디지털 트윈 및 HILS 플랫폼__

    ---

    Isaac Sim + OmniLRS 기반 달 탐사 로버 디지털 트윈 플랫폼 개발. ROS2 통합, 강화학습(RL) 기반 자율주행 정책 학습, HILS 검증 환경 구축. KASA 연계 탐사 임무 MBSE/Digital Twin 연구 수행.

    `Isaac Sim` · `OmniLRS` · `ROS2` · `HILS` · `Reinforcement Learning` · `SysML` · `Jetson Orin`

-   :material-circle:{ style="color:#2e9e44" } [__진행중 · 현대차 L-Project 달 로버 12축 HILS 시스템__](projects/l-project-hils.md)

    ---

    현대자동차 L-Project팀 과제 — 4륜 독립조향+액티브 서스펜션 12축 로버의 구동계 HILS. Navigation(Jetson)–HILS 보드(STM32H7 micro-ROS)–시뮬레이션 PC 3계층 폐루프, EPOS4 CANopen 에뮬레이터(12축 소프트웨어 프로토콜 시험 통과, 실물 검증 별도), 노드 헬스 모니터링.

    `ROS2` · `micro-ROS` · `STM32H7` · `CANopen` · `4WS` · `EPOS4 Emulator` · `Isaac Sim`

    [:octicons-arrow-right-24: 자세히 보기](projects/l-project-hils.md) · [:octicons-arrow-right-24: 중간 보고](projects/l-project-interim.md) · [:octicons-arrow-right-24: 로버 USD 설명](projects/l-project-usd-asset.md) · [:octicons-arrow-right-24: 지형 변형 엔진 분석](projects/l-project-deformation.md) · [:octicons-arrow-right-24: 차년도 과제 제안](projects/l-project-terramechanics.md) · [:octicons-arrow-right-24: 능동 서스펜션 강화학습](projects/l-project-active-suspension.md)

-   :material-circle:{ style="color:#2e9e44" } [__진행중 · Manufacturing Deformation Engine (MDE)__](projects/mde.md)

    ---

    로봇의 접촉으로 부품이 어떻게 변형되고 무엇을 남기는지를 계산하는 Isaac Sim 기반 엔진. 소재별 Material Profile, 교체형 Response Model, 부품별 누적 이력, 학습용 Ground Truth(접촉·변형·실패 이벤트) 자동 생성. Allegro Hand로 소재 5종 가압·종이컵 쥐기 시뮬레이션 실험, 실계측 보정 준비 중. 특허·논문 준비 중.

    `Isaac Sim` · `Allegro Hand` · `Deformation` · `Contact Mechanics` · `Digital Twin` · `Robot Learning Data`

    [:octicons-arrow-right-24: 자세히 보기](projects/mde.md) · [:octicons-arrow-right-24: 실험 결과(영상·토크)](https://parclab-hsu.github.io/hsu-mde/)

-   :material-circle:{ style="color:#2e9e44" } [__산학협력 · Connecteve 의료·수술로봇 핵심부품 기술협력__](projects/connecteve-shenzhen-partnership.md)

    ---

    Connecteve 의료·수술로봇에 적용할 3D Vision Sensor와 Robot Actuator의 기술 적합성을 검토하는 산학협력 프로젝트. Revopoint POP 3 Plus/POP 4의 광학 특성·대형 물체 스캔 정확도·의료기기 적용과 ZeroErr Actuator의 핵심 구성품·Aging Test·QDD 개발·장기공급을 함께 평가합니다.

    `Surgical Robot` · `3D Scanner` · `Robot Actuator` · `OEM/ODM` · `Medical Robotics` · `Korea Localization`

    [:octicons-arrow-right-24: 미팅 아젠다 보기](projects/connecteve-shenzhen-partnership.md) · [:material-translate: 中文版](projects/connecteve-shenzhen-partnership-zh.md)

-   :material-circle:{ style="color:#2e9e44" } [__진행중 · Mobile Manipulator (AMR + 매니퓰레이터)__](projects/mobile-manipulator.md)

    ---

    자율주행 모바일 베이스 위에 FAIRINO FR16 협동로봇(가반 16kg, 리치 1034mm)을 올려 "이동 + 조작"을 하나의 작업으로 수행하는 플랫폼. Jetson Orin NX 단일 보드에서 Livox Mid-360 기반 FAST-LIO2 오도메트리, slam_toolbox 2D SLAM, Nav2(MPPI) 자율주행, 팔 제어를 기능별 컨테이너로 분리 구동. 전도 안전율 계산으로 베이스를 사이징하고, 주행 중 팔을 접는 순차 실행 정책 적용.

    `ROS2 Jazzy` · `Jetson Orin NX` · `FAIRINO FR16` · `Livox Mid-360` · `FAST-LIO2` · `slam_toolbox` · `Nav2 MPPI` · `MoveIt 2` · `Docker`

    [:octicons-arrow-right-24: 자세히 보기](projects/mobile-manipulator.md)

-   :material-circle:{ style="color:#2e9e44" } __진행중 · EtherCAT 기반 실시간 모션 제어 시스템__

    ---

    EtherCAT 마스터 기반 고속 실시간 제어 시스템 개발. 산업용 서보 드라이브 다축 동기화, DS402 프로파일 구현, 리눅스 RT 환경 최적화. 모빌리티 플랫폼 및 협동 로봇 적용.

    `EtherCAT` · `SOEM` · `Linux RT` · `DS402` · `C/C++` · `ROS2`

-   :material-circle:{ style="color:#2e9e44" } __진행중 · 스마트 모빌리티 보조 시스템 (HSU Smart Cart)__

    ---

    이동약자를 위한 AI 기반 보행 보조 및 자율 모빌리티 시스템. 300kg 듀얼 500W 모터 플랫폼에 완전 어드미턴스 제어 구현. 로드셀 입력, 차동 구동 운동학, PySerial Arduino 통합.

    `Admittance Control` · `Python` · `Arduino` · `Differential Drive` · `Load Cell` · `PySerial`

-   :material-circle:{ style="color:#2e9e44" } __진행중 · 착용형 보행 보조 로봇 임상 효과 검증__

    ---

    성북 시니어 복지관 노인 대상 착용형 보행 보조 로봇 임상 적용 연구. 10MWT 보행 능력 평가, 심리·사회적 수용도 조사, 정부 성과지표 보고서 작성.

    `Wearable Robot` · `Clinical Study` · `10MWT` · `Data Analysis`

-   :material-circle:{ style="color:#2e9e44" } [__진행중 · 가전 도어 속도 측정 (ArUco)__](projects/door-motion-aruco.md)

    ---

    고정 카메라와 쌍 ArUco 마커로 회전 도어·슬라이드 서랍의 위치·속도 profile 을 30 fps 로 계측. 추가 보정 없이 알고리즘만으로 기존 코드 대비 반사 띠·어두움·저대비·모션 블러 조건 확보율 개선(반사 띠 0 → 59~100 %), 고속 위치 오차 2.32 → 0.31 mm, 처리 시간 3.1~3.7 → 2.2~2.5 ms. 결측으로 틀린 stroke 요약값은 표시해 걸러 냄. PC·Jetson Nano 급 CPU 대상 프레임 시간 예산.

    `OpenCV` · `ArUco` · `Pose Estimation` · `Rolling Shutter` · `Jetson Nano`

    [:octicons-arrow-right-24: 결과 보고 보기](projects/door-motion-aruco.md)

</div>

---

## :material-lightbulb-on-outline: 계획 중인 프로젝트

<div class="grid cards" markdown>

-   :material-circle-outline:{ style="color:#e0a800" } [__계획 중 · HD로보틱스 적외선 광학 추적 기반 로봇 캘리브레이션__](projects/hd-robotics-ots-calibration.md)

    ---

    적외선 스테레오 카메라와 로봇 장착형 강체 마커로 로봇 말단의 3차원 위치·자세를 측정하고, 기존 보정 알고리즘과 연계하는 자동 캘리브레이션 시스템 개발 계획. OTS 하드웨어·추적 소프트웨어·로봇 인터페이스를 통합하고, 가려짐 대응과 자동 측정·보정·검증 절차를 확보합니다.

    **개발 목표** — 절대 위치 오차 0.5 mm 이하 · 자세 회전 오차 0.1° 이하 · OTS 공간 분해능 0.05 mm 이하. 목표값이며 달성 실적을 의미하지 않습니다.

    `Infrared Stereo Vision` · `Optical Tracking` · `Rigid Body Marker` · `Robot Calibration` · `In-Line Automation`

    [:octicons-arrow-right-24: 연구개발 계획서 보기](projects/hd-robotics-ots-calibration.md) · [:material-book-open-page-variant-outline: 핵심 논문·기술 동향 분석](projects/hd-robotics-ots-literature.md) · [:material-chart-line: 개발 컨셉·세부 사양·시뮬레이션](projects/hd-robotics-ots-concept.md)

-   :material-circle-outline:{ style="color:#e0a800" } [__컨소시엄 제안 · 실환경–가상환경 연계형 데이터 증강 — Robot RFM 데이터팩토리__](projects/manufacturing-data-factory-rfm/index.md)

    ---

    Genie 3·NVIDIA Cosmos 계열 World Foundation Model을 제조환경 Physics Twin과 연계하고, 생성결과를 물리적으로 검증해 실로봇까지 잇는 Physical AI 전주기 검증 프레임워크. 대규모 모델을 자체 개발하는 대신 **Real-to-Sim-to-Real 고도화 · Zero-shot Transfer 도메인 적응 · 엣지 케이스 시뮬레이션 · 학술 연구와 기술 자문** 네 역할을 맡습니다. World Model은 가능성을 생성하고, Physics Twin은 물리를 검증하며, Real Robot은 현장 유효성을 실증합니다.

    **연차별 개발 산출물** — 1차(9개월) WFM–Physics Twin Reference Architecture · Scene–Action–State–Event 표준 v1 → 2차(10개월) Prompt·Condition Compiler · Physics Consistency Evaluator · Domain Variation Library → 3차(12개월) Transfer Decision Manager · Multi-stage Validation Gate · Sim–HIL–Real 인터페이스 → 4차(12개월) Real-to-Sim-to-Real 운용 가이드라인 · Cross-domain Benchmark · RoboOps Toolchain

    **정량 목표(잠정)** — 비물리 생성결과 자동 검출 ≥ 85 % · 접촉력 재현오차 NRMSE ≤ 20 % · Zero-shot 성능 유지 ≥ 70 %(경량 적응 후 ≥ 90 %) · Edge Case Coverage ≥ 80 % · 절차 재현성 ≥ 90 %

    **성과지표(4년 누계)** — SCI(E)급 논문 3편 · 국내외 학술발표 7건 · 특허 출원 3건·등록 1건 · SW 프로그램 등록 3건 · 표준 제안 1건

    `World Foundation Model` · `Real-to-Sim-to-Real` · `Zero-shot Transfer` · `Edge Case` · `Physics Twin` · `HIL` · `RFM`

    [개발 현황](projects/robot-data-factory-development.md) · [:octicons-arrow-right-24: 자세히 보기](projects/manufacturing-data-factory-rfm/index.md) · [연차별 목표](projects/manufacturing-data-factory-rfm/roadmap.md) · [기술 상세](projects/manufacturing-data-factory-rfm/technical.md)

-   :material-circle-outline:{ style="color:#e0a800" } __계획중 · Lean VLA 제조·물류 로봇 적용 연구__

    ---

    경량화 Vision-Language-Action 모델을 제조·물류 로봇에 적용. LoRA 기반 태스크 전환, Flow Matching Policy Head(π0), Grounding DINO + SAM + FoundationPose 인식 스택 통합.

    `VLA` · `LoRA` · `Diffusion Policy` · `Grounding DINO` · `SAM`

-   :material-circle-outline:{ style="color:#e0a800" } __계획중 · 수술 로봇 정렬 유도 시스템 (Align-Metrics)__

    ---

    6축 IMU 기반 수술 중 정렬 유도 시스템 개발. HJC 추정(SCoRE/LM), LSTM 기반 자기장 없는 관절 각도 추정, 무릎 치환술 적용.

    `IMU` · `LSTM` · `SCoRE` · `Surgical Robot` · `HJC Estimation`

-   :material-circle-outline:{ style="color:#e0a800" } __계획중 · Physical AI 기반 협동 로봇 품질 검사__

    ---

    협동 로봇 + F/T 센서 + Vision을 활용한 가전제품 감촉 품질 자동 평가 시스템. 햅틱 피드백 파라미터 분석(피크 힘, 히스테리시스, DTW, CV%) 및 ML 분류.

    `Collaborative Robot` · `F/T Sensor` · `ArUco` · `ML` · `Quality Inspection`

-   :material-circle-outline:{ style="color:#e0a800" } [__계획중 · 한성대 Physical AI 교육 클러스터 (HSU-PAC)__](projects/hsu-pac.md)

    ---

    30명 규모 Physical AI 실습을 위한 한성대 전용 GPU 클러스터 구축. RTX PRO 6000 Blackwell 공유 학습 서버(MIG 분할) + 조별 전용 DGX Spark 5대(128GB, Isaac Sim/GR00T 공식 지원) + 10G 백본·NAS 구성. Isaac Sim WebRTC 스트리밍과 JupyterHub로 학생 노트북에서 접속하고, 대규모 학습 피크는 AWS 버스트로 처리하는 하이브리드 운영.

    `RTX PRO 6000` · `DGX Spark ×5` · `Isaac Sim` · `GR00T` · `MIG` · `JupyterHub` · `10G Ethernet` · `AWS Hybrid`

    [:octicons-arrow-right-24: 자세히 보기](projects/hsu-pac.md)

-   :material-circle-outline:{ style="color:#e0a800" } __계획중 · AI 기반 대학 교육 인프라 구축__

    ---

    AI-LMS, HSU AI-Hub, AI Scholar(소크라테스식 에이전트) 등 대학 AI 기본교육 인프라 개발. 데이터 거버넌스(Data Owner, RBAC) 프레임워크 적용.

    `AI Education` · `LMS` · `LLM Agent` · `RBAC` · `Data Governance`

</div>

---

## :material-handshake-outline: 산학연 협력

PARC Lab은 정부 기관, 기업 파트너, 연구 기관과의 협력을 통해 연구 성과의 실용화를 추구합니다.

<div class="grid cards" markdown>

-   :material-rocket-launch:{ .lg .middle } __KASA (한국항공우주청)__

    ---

    달 탐사 임무 MBSE/Digital Twin 연구. OmniLRS 시뮬레이션 및 HILS-RL 통합 플랫폼 개발.

-   :material-factory:{ .lg .middle } __현대자동차 (Hyundai Motor)__

    ---

    2026 미래기술챌린지 Isaac Sim/ROS2 기반 달 탐사 로버 HILS-RL 디지털 트윈 플랫폼 제안. [L-Project 12축 HILS 시스템](projects/l-project-hils.md) 개발 진행 중.

-   :material-cellphone:{ .lg .middle } __LG Electronics__

    ---

    Lean VLA 경량화 VLA 모델 제조·물류 로봇 적용 RFP. π0 Flow Matching Policy Head 연구.

</div>
