---
noindex: true
---

# 한성대학교 Physical AI 교육·연구 플랫폼 (HSU-PAC)

> **⚠ 내부용 자료 — 외부 복사·배포 금지**

<span class="parc-status on">개발 중</span> · Hansung University Physical AI Computing Platform

!!! abstract "HSU-PAC — 배우고, 시뮬레이션하고, 실물로 증명하는 Physical AI 캠퍼스"
    HSU-PAC는 **AI 학습 → 시뮬레이션 → 실물 로봇 검증 → 데이터 재학습**을 한 공간·한 네트워크에서
    순환시키는 한성대학교의 Physical AI 교육·연구 플랫폼입니다.
    학생은 노트북 하나로 교내 GPU 서버에 접속해 Isaac Sim에서 로봇을 학습시키고, 같은 학기 안에
    가정·제조·자율주행 실증 공간에서 실물 로봇으로 결과를 확인합니다.
    공학관 B1 AI 빅데이터 실습실과 상상파크플러스를 연결해 **2027-1학기 정규 운영을 목표로 구축하고 있습니다.**

> **한 학기 안에, 시뮬레이션에서 학습한 로봇이 실제 공간에서 움직인다.**

<figure markdown>
  [![HSU-PAC 대표 개념도 — 생각하는 공간과 움직이는 공간을 잇는 Physical AI 루프](../assets/hsu-pac-concept-ko.webp){ loading=lazy }](../assets/hsu-pac-concept-ko.webp){ target=_blank title="크게 보기" }
  <figcaption>대표 개념도 — AI 실습실에서 학습하고, LG전자 CLOiD 등 실물 로봇으로 검증하고, 실물 데이터로 다시 학습합니다. 실선은 1차년도 구축 범위, 점선은 2차년도 이후 확장과 CLOiD 배치 후 항목입니다.</figcaption>
</figure>

[:material-cube-outline: 3D 공간 모델 둘러보기](../assets/hsu-pac-3d/index.html){ .md-button .md-button--primary target=_blank } [:material-robot-outline: LG전자 CLOiD 가정 실증 장면 (3D)](../assets/hsu-pac-3d/index.html?scen=S3&view=cloid){ .md-button target=_blank }

---

## 핵심 강점

<div class="grid cards" markdown>

-   :material-sync:{ .lg .middle } __데이터가 순환하는 교육__

    ---

    학습 → 시뮬레이션 → 실물 검증 → 재학습. 학생이 Physical AI 개발의 전 과정을 직접 돌려 봅니다.

-   :material-home-city-outline:{ .lg .middle } __3개 산업을 한 공간에서__

    ---

    가정·제조·자율주행 환경을 모듈로 전환하는 **가변형 실증 공간** — 9개 운영 시나리오(S1~S9).

-   :material-server-network:{ .lg .middle } __교육용 GPU 인프라__

    ---

    RTX PRO 6000 Blackwell(GPU당 96GB) 서버 2대와 공용 NAS를 **100GbE** 코어망으로 묶고, 30명이 노트북으로 접속합니다.

-   :material-robot-industrial:{ .lg .middle } __실물 제어까지 연결__

    ---

    Jetson Orin · STM32H723 HILS 보드 · EPOS4 12축 — 같은 제어 코드로 시뮬레이션과 실물을 오갑니다.

-   :material-account-group:{ .lg .middle } __30명 동시 교육 설계__

    ---

    6인 × 5개 조, Mission 1~5 존, 조별 GPU 격리 세션 — 이산사건 시뮬레이션으로 운영 구조를 검증했습니다.

-   :material-handshake-outline:{ .lg .middle } __산업 현장과 함께__

    ---

    현대자동차 · LG전자 산학 과제 수행, LG전자 주관 로봇 데이터팩토리·RFM 국책과제 참여, **LG전자 CLOiD 교육·연구 거점 추진**.

</div>

| 30명 | 5개 조 · 5개 Mission | 9개 실증 시나리오 | 3개 산업 환경 | 100GbE | 15주 커리큘럼 |
|:---:|:---:|:---:|:---:|:---:|:---:|
| 정규 실습 정원 | 6인 1조 | S1~S9 | 가정·제조·자율주행 | 서버·NAS 코어망 | 기초 → 시뮬레이션 → 실물 → 캡스톤 |

구축계획 기준 수치이며, 2027-1학기 정규 운영을 목표로 합니다.

---

## 왜 필요한가

**Physical AI는 노트북만으로 배울 수 없습니다.** Isaac Sim 5.0은 GPU 메모리 16GB 이상을 요구하지만,
일반적인 학생 노트북(RTX 4060급)은 8GB입니다. HSU-PAC에서는 무거운 연산을 교내 플랫폼이 맡고 학생 노트북은
개발·접속 단말로 써서, **모든 학생이 같은 환경에서** 실습합니다.

| 구분 | 학생 노트북 | HSU-PAC 플랫폼 |
|---|---|---|
| 역할 | 코드 작성 · ROS 2 · 원격 접속 | 시뮬레이션 · 학습 · 추론 · 렌더링 |
| GPU 메모리 | 약 8GB | RTX PRO 6000 Blackwell **96GB** · DGX Spark 128GB 통합 메모리(2차년도) |
| 다중 사용자 | 개인 단말 | 계정 · 컨테이너 · 예약제로 30명 공유 |
| 실물 연계 | 없음 | 실증 공간 · HILS · 센서 스튜디오 |

---

## 시스템 아키텍처

**학생 노트북 – GPU 서버 – 스토리지 – 실물 로봇을 하나의 고속망으로.**

<figure markdown>
  ![HSU-PAC 시스템 구성도 (v6 구축계획 기준)](../assets/hsu-pac-architecture-v6-ko.png){ loading=lazy }
  <figcaption>시스템 구성도 — 학생 30명은 집선·코어 스위치를 거쳐 GPU 서버에 접속하고, 학습한 정책은 HILS 제어망을 거쳐 실증 공간의 로봇으로 갑니다. 점선은 2·3차년도 확장 항목입니다.</figcaption>
</figure>

| 계층 | 구성 | 역할 |
|---|---|---|
| 연산 | RTX PRO 6000 Blackwell GPU 서버 2대, DGX Spark(2차년도) | Isaac Sim · Isaac Lab 강화학습 · 합성데이터 / VLM·VLA·대형 모델 |
| 네트워크 | Nexus 코어 · C9300X 집선(40/100G), 서버·NAS 각 100GbE, VLAN 분리 | 대용량 데이터는 코어망으로, 무선 AP 6대는 2차년도 확장 |
| 데이터 | 공용 NAS + 백업 스토리지(2차년도) | 데이터셋 · 체크포인트 · 실증 로그를 한곳에 |
| 실물 | HILS 제어망, 로봇, 센서 | 정책 배포와 실증 데이터 회수 |
| 클라우드 | AWS GPU 버스트 | 학기말 대형 학습만 일시 확장 |

> **운영 원칙** — 상시 수업은 온프레미스, 대형 모델 실험은 DGX Spark, 일시적 최대부하만 AWS.

---

## 공간 구성 — 생각하는 공간과 움직이는 공간

**공학관 B1 AI 빅데이터 실습실(학습)과 상상파크플러스(실물 검증)를 동선·통신·데이터로 연결합니다.**

<figure markdown>
  ![전체 공간 및 시스템 구성](../assets/hsu-pac-v6/s-03.jpg){ loading=lazy }
  <figcaption>AI 빅데이터 실습실 · Mission 5존 · 가변형 실증 공간 · 센서 스튜디오 · 서버실</figcaption>
</figure>

| 구역 | 구성 | 역할 |
|---|---|---|
| AI 빅데이터 실습실 | 30명, 6인 1조 × 5개 조, 전자칠판 | 모델 개발 · 학습 |
| Mission 5존 | M1 이동·주행 · M2 비전·인식 · M3 센서 캘리브레이션 · M4 조작·매니퓰레이션 · M5 통합·협업 | 조별 미션 · 프로젝트 |
| 가변형 실증 공간 | 공통 주행 트랙 + 가정·제조·자율주행 환경 전환 | 실물 로봇 검증 |
| 센서 스튜디오 | 카메라·LiDAR 캘리브레이션, 데이터 수집 | 데이터 수집 |
| 서버실 | GPU 서버 · NAS · 기자재실 | 분석 · 재학습 |

**지금 있는 공간에서 시작합니다.** 기존 실습실과 상상파크플러스의 벽체·출입구·가구·설비를 그대로 살리고, 실증 장비와 통신·연산 인프라를 단계적으로 더합니다.

<figure markdown>
  ![기존 공간 현황 및 활용 방향](../assets/hsu-pac-v6/s-04.jpg){ loading=lazy }
  <figcaption>기존 공간 현황 — AI 빅데이터 실습실 · 상상파크플러스(개방형 공간 · 팀 프로젝트 구역) · 공학관 B1 출입구</figcaption>
</figure>

!!! tip "3D로 둘러보기"
    도면을 바탕으로 만든 3D 개념 모델에서 운영 시나리오 S1–S9를 바꿔 가며 공간을 둘러볼 수 있습니다.
    LG전자 CLOiD는 가정 실증(S3), 발표(S8), 전시·관람(S9) 장면에 들어 있습니다.
    치수는 도면 기준 근사값이고, 로봇은 일반 형상으로 표현했습니다(실제 제품 외형이 아닙니다).

    [:material-cube-outline: 3D 공간 모델 열기](../assets/hsu-pac-3d/index.html){ .md-button target=_blank }

---

## 가변형 실증 공간 — 하나의 공간, 아홉 개의 시나리오

**트랙과 인프라는 고정하고, 환경 모듈만 바꿔 가정·제조·자율주행 현장을 재현합니다.**

<figure markdown>
  ![가변형 실증 환경 구조 S1~S9](../assets/hsu-pac-v6/s-06.jpg){ loading=lazy }
  <figcaption>운영 시나리오 S1~S9 — 기본 · 실증 · 수업 · 발표·관람</figcaption>
</figure>

| 실증 | 수업 | 공유 |
|---|---|---|
| S2 제조 실증 · S3 가정 실증 · S4 자율주행 실증 · S5 제조·가정 복합 | S6 자율주행 교육 · S7 이론 수업 | S1 기본 운영 · S8 발표·성과 공유 · S9 전시·관람 |

=== "가정 — 가사 조작 · HRI"

    <figure markdown>
      ![가정환경 실증공간](../assets/hsu-pac-v6/s-08.jpg){ loading=lazy }
      <figcaption>구축 후 예상도는 AI로 생성한 사진풍 이미지입니다(로봇은 LG전자 CLOiD 모습을 참고). 실제 촬영 사진이 아닙니다. 참고 사례 그림은 실제 사례를 바탕으로 다시 그린 것입니다.</figcaption>
    </figure>

    냉장고 문 개폐·물품 인출, 생활물품 집기·이동, 세탁기·가전 조작, 사람–로봇 상호작용.
    XR·글러브 원격조작으로 시연 데이터를 모읍니다. 휴머노이드 실습의 무대입니다.

=== "제조 — 이동형 매니퓰레이터"

    <figure markdown>
      ![제조환경 실증공간](../assets/hsu-pac-v6/s-09.jpg){ loading=lazy }
      <figcaption>구축 후 예상도는 AI로 생성한 사진풍 이미지입니다(로봇은 LG전자 CLOiD 모습을 참고). 실제 촬영 사진이 아닙니다. 참고 사례 그림은 실제 사례를 바탕으로 다시 그린 것입니다.</figcaption>
    </figure>

    이동형 양팔 로봇의 판재 인식·집기·걸기·적재, 작업대·컨베이어 반복 조작,
    제조공정 Digital Twin과 실물 비교.

=== "자율주행 — 공통 트랙 · HILS"

    <figure markdown>
      ![자율주행환경 실증공간](../assets/hsu-pac-v6/s-10.jpg){ loading=lazy }
      <figcaption>구축 후 예상도는 AI로 생성한 사진풍 이미지입니다(로봇은 LG전자 CLOiD 모습을 참고). 실제 촬영 사진이 아닙니다.</figcaption>
    </figure>

    SLAM 지도 작성·경로 추종, 차선·정지선·표지 인식, 장애물 회피, 도킹·복귀,
    Sim-to-Real 성능 비교. 미래모빌리티학과 교육과정과 연계합니다.

---

## 네트워크와 HILS — 시뮬레이션과 실물을 같은 제어기로

<figure markdown>
  ![네트워크 인프라 및 HILS 시스템 연계](../assets/hsu-pac-v6/s-05.jpg){ loading=lazy }
  <figcaption>전체 실습망(40/100G 코어 · 집선)과 HILS 제어망</figcaption>
</figure>

| 실습망 | HILS 제어망 |
|---|---|
| Nexus N9K 코어 · C9300X 집선, 코어–집선 40/100G | Isaac Sim Digital Twin ↔ Jetson Orin(ROS 2) 상위 제어 |
| GPU 서버 · 공용 NAS 각 100GbE | STM32H723 HILS 보드 — **SIM / 실물 출력 전환**, 명령이 끊기면 자동 정지 |
| 무선 컨트롤러 · AP 확장(2차년도) | CANopen · EPOS4 × 12축 구동·조향·서스펜션 |

현대자동차 L-Project에서 개발한 로버 HILS를 교육용으로 재구성해, 학생이 같은 제어 코드로
시뮬레이션과 실물을 오갑니다. (현재 시뮬레이션 모드로 동작을 확인했고, 실물 구동은 실증 공간 구축과 함께 진행합니다.)

---

## 30명 동시 교육 운영 모델

**모두가 동시에 무거운 시뮬레이션을 돌리지 않도록, 개인·조·공용 자원을 나눕니다.**

| 실습 | 단위 | 운영 |
|---|---|---|
| Python · ROS 2 · Git | 개인 30명 | 노트북 · 경량 컨테이너 |
| Isaac Sim | 조별 | GPU 분할(MIG) 격리 세션 · 예약제 |
| Isaac Lab 강화학습 | 조별 | GPU 작업 큐 |
| GR00T · VLA | 조별 순환 | DGX Spark 예약 |
| 대규모 파인튜닝 | 프로젝트 | AWS 버스트 |

```mermaid
sequenceDiagram
    participant S as 학생 노트북
    participant H as JupyterHub
    participant Q as GPU Scheduler
    participant R as GPU 서버
    participant N as NAS
    S->>H: 학교 계정 로그인
    H->>S: 개인·조별 개발환경
    S->>Q: 시뮬레이션·학습 Job 제출
    Q->>R: 조별 세션 배정
    R->>N: 로그·데이터·체크포인트 저장
```

!!! success "운영 구조 사전 검증 — 이산사건 시뮬레이션 (수업 3시간 × 30회)"
    | 질문 | 결과 |
    |---|---|
    | 30명 동시 접속 | 가능 — 서버 CPU 48코어 이상 권장 |
    | 조별 Isaac Sim 세션 | 가능 — 예약제 기준 P95 대기 30분 미만 |
    | 네트워크 부하 | 피크 약 1.2 Gbps — 10G 링크의 12% 수준, 40/100G 코어에서는 충분한 여유 |

    <figure markdown>
      ![DGX Spark 대수별 대형 모델 작업 대기시간](../assets/hsupac_sim_spark_wait.png){ loading=lazy }
      <figcaption>DGX Spark 대수별 대형 모델 작업 대기시간 — 30회 반복 시뮬레이션, 도입 대수 결정의 근거</figcaption>
    </figure>

---

## 소프트웨어 플랫폼

`JupyterHub` · `VS Code Remote` · `Docker` · `NVIDIA Container Toolkit` · `Slurm/Kubernetes` ·
`Isaac Sim` · `Isaac Lab` · `LeRobot` · `ROS 2` · `MLflow/W&B` · `DCGM · Prometheus · Grafana` · `AWS S3·EC2`

학기마다 컨테이너 이미지를 고정해 **모든 학생이 같은 환경에서 시작**하고, 학생에게는 관리자 권한을
주지 않습니다. 서버·학생·로봇·스토리지망은 VLAN으로 분리하고, 기업 과제 데이터는 교내에 보관합니다.

---

## 하이브리드 운영 — 비용은 낮게, 연산은 넉넉하게

=== "상시 수업 — 온프레미스"

    매주 반복되는 수업은 교내 GPU 서버가 맡습니다. 클라우드 종량 과금이 쌓이지 않고,
    수업 시간의 자원이 항상 확보됩니다.

=== "대형 모델 — DGX Spark"

    GPU 메모리를 넘는 VLM·VLA·GR00T 모델은 128GB 통합 메모리 노드(2차년도 도입)에서 적재·양자화·LoRA 실습을 합니다.

=== "학기말 피크 — AWS"

    캡스톤 대형 학습만 같은 Docker 이미지로 AWS에 올렸다가, 끝나면 결과를 회수하고 인스턴스를 종료합니다.

---

## 15주 커리큘럼

**기초 → 시뮬레이션 → 강화학습 → 실물 → 캡스톤.** 매 단계가 Mission 존과 실증 공간에 연결됩니다.

| 주차 | 교육 내용 | 자원 · 공간 | Mission |
|---|---|---|---|
| 1~3주 | Linux · Git · Docker · ROS 2 기초 | 학생 노트북 · JupyterHub | — |
| 4~5주 | USD/URDF, Isaac Sim, Digital Twin | GPU 서버 | M1 |
| 6~8주 | Isaac Lab 강화학습, 병렬 환경 | GPU 서버 | — |
| 9~10주 | 센서 인식·캘리브레이션, 모방학습 데이터 수집 | 센서 스튜디오 | M2 · M3 |
| 11~13주 | VLM/VLA, 실물 조작 · Sim-to-Real | 가정 · 제조 환경, HILS | M4 · M1 |
| 14~15주 | 조별 캡스톤 · 시연 | 전체 플랫폼, 대형 LCD 벽 시연 | M5 |

---

## 2027 Physical AI 인재양성 부트캠프 {#bootcamp}

**HSU-PAC를 기반으로, 기업과 함께 만드는 Physical AI 부트캠프를 추진합니다.**

> **시뮬레이션에서 학습한 정책을 가정·제조·자율주행 3개 실증 환경에서 실물로 검증하고,
> 그 데이터로 다시 학습하는 과정을 학생이 직접 돌려 보는 교육.**

```mermaid
flowchart LR
    A["① 기초 집중<br/>ROS 2 · Python · Linux"] --> B["② 정규 15주<br/>Digital Twin → RL → 실물 Mission"]
    B --> C["③ 기업협업 프로젝트<br/>문제해결형 · 다분야 현장 문제"]
    C --> D["④ 채용연계<br/>인턴십 · 포트폴리오 시연"]
    E["참여기업"] -->|"교육과정 공동 개발 · 현직자 강의"| B
    E -->|"문제 출제 · 멘토링"| C
    D -->|"수료생"| E
    C -->|"현장 데이터"| F["HSU-PAC 데이터 · 재학습"]
    F -->|"교재 · Mission 갱신"| B
```

### 왜 한성대 부트캠프인가 — 여덟 가지 강점 {#bootcamp-strengths}

<div class="grid cards" markdown>

-   :material-sync:{ .lg .middle } __① 한 학기 안에 닫히는 순환__

    ---

    시뮬레이션 학습 → HILS 검증 → 실물 로봇 → 데이터 재학습을 **한 학기 안에 직접** 돌립니다.
    시뮬레이션만 하거나 실물 키트만 다루는 교육과 달리, 두 세계의 차이(Sim-to-Real gap)를 학생이 직접 겪고 줄여 봅니다.

-   :material-home-city-outline:{ .lg .middle } __② 세 개 산업 현장을 한 공간에__

    ---

    트랙과 인프라는 고정하고 환경 모듈만 바꿔 **가정 · 제조 · 자율주행** 현장을 재현합니다(S1~S9).
    참여기업마다 자기 현장의 과제를 그대로 가져와 학생 팀에게 낼 수 있습니다.

-   :material-briefcase-check-outline:{ .lg .middle } __③ 실제 산학 과제에서 나온 교재__

    ---

    현대자동차 로버 HILS, LG전자 로봇 손 모터 드라이버, 로봇 데이터팩토리 · RFM 과제, 접촉·변형 엔진(MDE) —
    **연구실이 실제 과제에서 만든 도구와 문제**가 실습 교재가 됩니다.

-   :material-human-handsup:{ .lg .middle } __④ 휴머노이드까지 다루는 트랙__

    ---

    AMR · 이동형 매니퓰레이터에 더해 **LG전자 CLOiD 휴머노이드** 트랙을 추진합니다.
    산업이 찾는 최신 기종을 시뮬레이션부터 실물까지 다뤄 본 수료생을 길러냅니다.

-   :material-check-decagram-outline:{ .lg .middle } __⑤ 운영까지 검증한 설계__

    ---

    30명 동시 수업 구조를 이산사건 시뮬레이션으로 미리 검증했고, 개강 전 9단계 사전 검증 게이트(P0~P8)를 통과한 뒤 수업에 투입합니다.
    「장비는 있는데 수업이 안 돌아가는」 위험을 줄입니다.

-   :material-account-arrow-right-outline:{ .lg .middle } __⑥ 교육에서 채용까지 한 줄로__

    ---

    기초 집중 → 정규 15주(학점) → 기업 프로젝트 → 인턴십 · 채용이 하나의 과정으로 이어지고,
    기업 현직자가 교육과정 설계 · 강의 · 멘토링 · 평가에 직접 참여합니다.

-   :material-book-open-page-variant-outline:{ .lg .middle } __⑦ 교과를 만들고 운영해 온 연구실__

    ---

    Physical AI(ROS 2 · 시뮬레이션 15주), 모빌리티 전자제어유닛 실습, C 프로그래밍(로봇 캡스톤) 등 정규 교과를
    **주차별 강의 자료와 실습 프로젝트까지 직접 만들어** 운영하고 있습니다. 부트캠프 교육과정도 같은 방식으로 만듭니다.

-   :material-school-outline:{ .lg .middle } __⑧ 대학 교육 체계와 연결__

    ---

    지도교수가 교육혁신 부처장을 맡고 있어 교과 개설 · 학점 인정 · 계절학기 · 비교과를
    **대학 체계 안에서 바로 설계**할 수 있습니다.

</div>

| 일반적인 로봇 교육 | 한성대 Physical AI 부트캠프 |
|---|---|
| 시뮬레이션 실습 또는 교육용 키트 중 하나 | **시뮬레이션 → HILS → 실물 → 재학습** 전 과정 |
| 강의실 안의 정해진 예제 | 가정 · 제조 · 자율주행 **실증 공간의 기업 현장 과제** |
| 개인 노트북 성능에 따라 달라지는 실습 | 교내 GPU 서버 · 표준 컨테이너로 **모두 같은 환경** |
| 교육용으로 만든 예제 코드 | **실제 산학 · 국책과제에서 나온 도구와 데이터** |
| 단발성 특강 · 외부 위탁 과정 | **정규 교과를 운영해 온 연구실이 학점 · 학사 체계 안에서 설계** |
| 수료 후 개별 구직 | 참여기업 공동 설계 · 멘토링 → **인턴십 · 채용 연계** |

| 수료생이 갖게 되는 것 | 내용 |
|---|---|
| 기술 역량 | ROS 2 · Isaac Sim · Isaac Lab 강화학습 · 모방학습 · VLA, 센서 캘리브레이션, 실물 로봇 제어 |
| 포트폴리오 | 시뮬레이션 정책 → 실물 로봇 시연 영상과 성능 비교 데이터, 기업 과제 결과물 |
| 현장 경험 | 가정 · 제조 · 자율주행 실증 공간의 기업 과제, 현직자 멘토링 |
| 진로 | 참여기업 인턴십 · 채용 연계, 성과 발표회 · 포트폴리오 시연 |

| 과정 | 역할 |
|---|---|
| 역량 교육 (집중 과정 + 정규 15주) | Physical AI 핵심 역량을 **가르친다** |
| 기업협업 프로젝트 (문제해결형) | 기업·기관이 낸 **여러 분야의** 현장 문제에 역량을 **쓴다** |
| 데이터 순환 | 프로젝트에서 나온 현장 데이터로 교재와 Mission을 **갱신한다** |

### 기업협업 프로젝트 문제해결형 — 폭넓게 여는 트랙 {#bootcamp-company-projects}

**2027 첨단산업 인재양성 부트캠프에 「기업협업 프로젝트 문제해결형」 트랙이 신설되었습니다.**
HSU-PAC는 이 트랙을 로봇 실습에만 묶지 않고, **드라이버·제어부터 AI 모델까지 Physical AI 전 주기에서 나오는
기업·기관의 현장 문제**를 폭넓게 받아 학생 팀 프로젝트로 풀어 내는 통로로 운영합니다.

| 문제 분야 | 이런 문제를 받습니다 | HSU-PAC에서 쓰는 자원 |
|---|---|---|
| 가전 · 서비스 로봇 | 가전 조작, 물품 전달, 사람 곁에서 일하는 로봇 동작 | 가정 실증 환경(S3), 휴머노이드·이동형 매니퓰레이터 |
| 제조 자동화 | 부품 집기·걸기·운반, 변형되는 소재 다루기, 공정 검사 | 제조 실증 환경(S2), 접촉·변형 시뮬레이션(MDE) |
| 자율주행 · 모빌리티 | 실내 자율주행, 센서 융합·캘리브레이션, 주행 시나리오 검증 | 공통 주행 트랙(S4), HILS |
| 비전 · AI 데이터 | 데이터 수집·라벨링·품질 관리, 인식 모델 학습·평가 | GPU 서버, 데이터 저장소 |
| 임베디드 · 실시간 제어 | 모터 드라이버, 제어 펌웨어, EtherCAT·CAN 통신 | 드라이버·HILS 보드 |
| 디지털 트윈 · 시뮬레이션 | 공간·공정 디지털 트윈, 로봇 정책 사전 검증 | Isaac Sim · Isaac Lab, 표준 컨테이너 |

- **1학기 대학주도형** — 대학이 발굴한 현장 문제로 팀을 꾸려 프로젝트를 시작합니다.
- **2학기 기업·기관주도형** — 기업·기관이 낸 문제를 정규 교과(학점)로 한 학기 동안 해결합니다.
- **여러 학과에 열린 팀** — 로봇 전공이 아니어도 소프트웨어·데이터·디자인 역량으로 함께할 수 있게 팀을 짭니다.
- **역량 교육과 한 흐름** — 역량 교육 수료생이 팀을 이끌고, 프로젝트에서 나온 데이터로 교재와 Mission을 다시 갱신합니다.

!!! tip "현장 문제를 함께 풀 기업·기관을 찾습니다"
    분야와 규모에 관계없이 풀고 싶은 문제를 제시해 주시면, 학생 팀이 HSU-PAC에서 시뮬레이션부터 실물 검증까지 함께 풀어 갑니다.
    [연구 협력 문의](../contact.md)

---

## 산학 협력 — LG전자 CLOiD 교육·연구 거점 {#lg-cloid}

**HSU-PAC를 LG전자 휴머노이드 CLOiD의 교육·연구 핵심 거점으로 만드는 협력을 추진하고 있습니다.**

<div class="grid cards" markdown>

-   :material-school-outline:{ .lg .middle } __교육·실습 거점__

    ---

    가정 실증 환경(S3)에서 CLOiD로 가사 조작을 실습하고, Digital Twin으로 30명이 동시에 시뮬레이션합니다. 접촉·변형 쥐기와 원격조작 데이터 연구에도 씁니다.

-   :material-rocket-launch-outline:{ .lg .middle } __부트캠프 공동 운영__

    ---

    CLOiD 휴머노이드 트랙 공동 설계, [기업협업 프로젝트 문제해결형](#bootcamp-company-projects) 가전·가사 과제, 현직자 강의·멘토링, 수료생 인턴십·채용 연계를 함께 추진합니다.

-   :material-account-school-outline:{ .lg .middle } __CLOiD 확산 교육__

    ---

    CLOiD를 도입하는 대학·연구기관을 위한 실무 교육과정 · 학습 자료 · 교강사 양성을 한성대가 맡습니다.

</div>

[:octicons-arrow-right-24: LG전자 CLOiD 교육·연구 거점 자세히 보기](hsu-pac-lg-cloid.md) · [:material-cube-outline: CLOiD 가정 실증 장면 3D로 보기](../assets/hsu-pac-3d/index.html?scen=S3&view=cloid){ target=_blank }

---

## 구축 로드맵

<figure markdown>
  ![단계별 구축 및 향후 활용계획](../assets/hsu-pac-v6/s-11.jpg){ loading=lazy }
  <figcaption>연차별 구축 범위와 Phase별 완료 기준 — 1차년도 2026.10 ~ 2027.06</figcaption>
</figure>

| 단계 | 구축 | 목표 |
|---|---|---|
| 1차년도 | GPU 서버 2대 · 공용 NAS · 100GbE 유선망 · XR · 센서, 교육 플랫폼 | **2027-1학기 정규 운영** |
| 2차년도 | 무선 접속망(AP 6대), DGX Spark, 백업 스토리지 | 연산 · 저장 확장 |
| 3차년도 | 실증 구역 배선 · 설치 · 시험 | 실증 운영 안정화 |
| 2027~ | 로봇 · 환경 모듈, 휴머노이드 실습 | 부트캠프 · 산학 협력과 함께 확장 |

---

## 기대 효과

- **교육 격차 해소** — 노트북 성능과 관계없이 30명이 같은 표준 환경에서 실습
- **전 과정 경험** — 시뮬레이션 – 학습 – 실물 배포 – 재학습의 Physical AI 파이프라인을 직접 수행
- **산업 맞춤 인재** — 가정 · 제조 · 자율주행 현장 과제와 기업 멘토링으로 채용까지 연결
- **연구 플랫폼** — 실증 데이터가 쌓여 캡스톤 · 대학원 · 산학 과제에 재사용
- **효율적 투자** — 상시 수업은 교내 자원, 피크만 클라우드로 처리해 과잉 투자 방지

---

## 자주 묻는 질문

??? question "학생이 따로 준비할 것이 있나요?"
    없습니다. 브라우저와 교내망 접속만 있으면 됩니다. 개발환경은 서버의 컨테이너로 제공되며,
    첫 수업에서 계정을 받으면 바로 실습을 시작합니다.

??? question "왜 클라우드로만 운영하지 않나요?"
    매주 반복되는 수업은 종량제 클라우드에 불리한 사용 패턴입니다. 학기말에만 필요한 대형 학습만
    클라우드로 보내는 하이브리드가 비용과 안정성 모두에서 유리합니다.

??? question "다른 수업·연구에도 쓸 수 있나요?"
    네. 수업 시간 외(야간·주말·방학)에는 연구용 학습 큐와 실증 공간으로 전환해 캡스톤·대학원·산학
    과제에 공동 활용합니다.

---

## 참고자료

- [NVIDIA RTX PRO 6000 Blackwell](https://www.nvidia.com/en-us/data-center/rtx-pro-6000-blackwell-server-edition/)
- [NVIDIA DGX Spark Hardware Overview](https://docs.nvidia.com/dgx/dgx-spark/hardware.html)
- [NVIDIA Isaac Sim Requirements](https://docs.isaacsim.omniverse.nvidia.com/latest/installation/requirements.html)
- [AWS EC2 G6e Instances](https://aws.amazon.com/ec2/instance-types/g6e/)

---

`Physical AI` · `Isaac Sim` · `Isaac Lab` · `HILS` · `RTX PRO 6000 Blackwell` · `가변형 실증 공간` · `Sim-to-Real` · `ROS 2` · `인재양성 부트캠프` · `LG CLOiD`

[:octicons-arrow-right-24: LG전자 CLOiD 교육·연구 거점](hsu-pac-lg-cloid.md) · [:octicons-arrow-left-24: 프로젝트 목록으로](https://parclab-hsu.github.io/projects/)
