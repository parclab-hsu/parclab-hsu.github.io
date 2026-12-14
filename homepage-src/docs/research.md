# 연구 분야 (Research Areas)

PARC Lab은 AI 지능, 실시간 제어, 산업용 통신, 로봇 플랫폼을 하나의 엔지니어링 파이프라인으로 다룹니다. 디지털 트윈에서 설계·검증한 결과를 실제 하드웨어에서 동작하는 시스템으로 옮기는 것이 목표입니다.

---

## :material-robot-outline: 01 · Physical AI

로봇이 물리 환경과 상호작용하며 학습하고 판단하는 체화 지능(Embodied Intelligence)을 연구합니다.

<div class="grid cards" markdown>

-   __Robot Foundation Models__

    VLA 등 로봇 파운데이션 모델의 fine-tune·평가. 제조 작업의 실패 재현과 복구 데이터로 성능을 검증합니다.

-   __Reinforcement & Imitation Learning__

    시뮬레이션 기반 강화학습과 ACT·Diffusion Policy 기반 모방학습. 로봇 손 조작, 능동 서스펜션 정책 학습.

-   __Physics-Grounded Data__

    접촉·변형·손상 이력을 계산해 학습용 Ground Truth를 생성하는 데이터 증강(Manufacturing Deformation Engine).

-   __Multi-modal Perception__

    카메라·LiDAR·F/T 센서·IMU·촉각 데이터의 실시간 통합과 인식-계획-제어 연계.

</div>

---

## :material-flash: 02 · Real-Time Control

결정론적 제어 루프와 안전을 고려한 임베디드 제어 아키텍처를 개발합니다.

<div class="grid cards" markdown>

-   __Deterministic Control Loop__

    RTOS·Linux RT 기반 제어 주기 설계, 지터 최소화와 타이밍 보장.

-   __Motor Drive__

    BLDC FOC 전류·속도·위치 제어, CiA 402(DS402) 프로파일 드라이브 구현.

-   __Safety-Critical Design__

    IEC 61508 / ISO 26262를 참고한 고장 검출·보호 동작 설계와 검증.

-   __Admittance / Impedance Control__

    외력 기반 인간-로봇 협조 제어와 유연한 접촉 제어.

</div>

---

## :material-lan-connect: 03 · EtherCAT & Fieldbus

EtherCAT·CANopen 기반 다축 동기 네트워크를 마스터부터 슬레이브까지 다룹니다.

<div class="grid cards" markdown>

-   __EtherCAT Master__

    SOEM / IgH 기반 마스터 개발과 Linux RT 환경 최적화.

-   __Distributed Clock Synchronization__

    DC 모드 기반 다축 동기화와 분산 I/O 통합.

-   __CANopen & Emulation__

    CANopen 마스터 소프트웨어와 드라이버 에뮬레이터 기반 프로토콜 시험.

-   __Network Diagnosis__

    버스 토폴로지 분석, frame loss 감시, 오류 검출과 복구 절차.

</div>

---

## :material-car-electric: 04 · Mobility

탐사 로버부터 보행 보조까지 다양한 모빌리티 플랫폼의 구동·주행 제어를 연구합니다.

<div class="grid cards" markdown>

-   __Lunar Rover__

    4륜 독립조향·액티브 서스펜션 12축 로버의 구동계 제어와 지형 주행.

-   __Autonomous Mobile Robot__

    SLAM·Nav2 기반 자율주행과 이동형 매니퓰레이터 통합.

-   __Assistive Mobility__

    로드셀 기반 어드미턴스 제어 스마트 카트, 차동 구동 플랫폼.

-   __Wearable Robotics__

    착용형 보행 보조 로봇의 노인 대상 임상 효과 검증.

</div>

---

## :material-robot-industrial: 05 · Robotics

고정밀·고신뢰 조작이 필요한 로봇 시스템과 계측 기술을 연구합니다.

<div class="grid cards" markdown>

-   __Manipulator & Robot Hand__

    협동로봇·다지 로봇 손의 기구학·제어, 힘·촉각 기반 쥐기.

-   __Medical & Surgical Robotics__

    수술로봇용 3D Vision Sensor·Actuator의 기술 적합성 평가.

-   __Optical Measurement & Calibration__

    적외선 광학 추적(OTS) 기반 로봇 캘리브레이션, ArUco 기반 동작 계측.

-   __Force-based Quality Inspection__

    F/T 센서 기반 감촉 품질 평가와 햅틱 파라미터 분석.

</div>

---

## :material-cube-scan: 06 · Digital Twin & HILS

시뮬레이션과 실제 하드웨어를 연결해 개발 주기를 단축하고 검증 신뢰도를 높입니다.

<div class="grid cards" markdown>

-   __NVIDIA Isaac Sim__

    물리 기반 로봇 시뮬레이션과 합성 데이터 생성.

-   __Hardware-in-the-Loop__

    실제 제어 보드와 가상 플랜트를 폐루프로 연결한 검증 플랫폼.

-   __ROS 2 Integration__

    micro-ROS·ROS 2 기반 시뮬레이션–실제 로봇 간 데이터 브리지.

-   __Sim-to-Real Transfer__

    도메인 랜덤화와 실계측 보정을 통한 학습 정책의 실환경 적용.

</div>
