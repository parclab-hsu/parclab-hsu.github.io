---
noindex: true
---

# LG전자 CLOiD 교육·실습 거점

<span class="parc-status plan">추진 중</span> · 한성대학교 HSU-PAC × LG전자 CLOiD

!!! abstract "휴머노이드를 다룰 줄 아는 인재를, 한성대에서"
    한성대학교는 Physical AI 교육·연구 플랫폼 [HSU-PAC](hsu-pac.md)를 **LG전자 휴머노이드 CLOiD의
    교육·실습 핵심 거점**으로 만드는 협력을 추진하고 있습니다.
    학생은 CLOiD Digital Twin으로 시뮬레이션에서 학습하고, 가정 실증 공간에서 실물 CLOiD로 검증하며,
    그 데이터로 다시 학습합니다. 이 과정을 **2027 Physical AI 인재양성 부트캠프**의 휴머노이드 트랙으로
    LG전자와 함께 운영하는 것이 목표입니다.

> **시뮬레이션에서 배우고, 실물 CLOiD로 증명하고, 현장으로 이어지는 교육.**

---

## 협력 구도

```mermaid
flowchart TB
    LG["LG전자<br/>CLOiD 플랫폼 · 기술 · 현장 과제 · 채용"]
    HUB["한성대 HSU-PAC<br/>CLOiD 교육·실습 거점<br/>시뮬레이션 → 실물(S3) → 데이터 → 재학습"]
    BC["Physical AI 부트캠프<br/>CLOiD 휴머노이드 트랙 · 현장 문제 프로젝트"]
    TAL["Physical AI 인재"]
    LG -->|"플랫폼 · 기술지원"| HUB
    LG -->|"교육과정 공동 개발 · 강의 · 멘토링"| BC
    HUB -->|"실습 환경 · 교육과정"| BC
    BC --> TAL
    TAL -->|"인턴십 · 채용"| LG
```

| 두 협력 축 | 내용 |
|---|---|
| **① 교육·실습 거점** | HSU-PAC 가정 실증 공간과 GPU 인프라에서 CLOiD 시뮬레이션 · 실물 · 데이터 실습을 정규 수업으로 운영 |
| **② 부트캠프 공동 운영** | LG전자가 핵심 참여기업으로 CLOiD 휴머노이드 트랙을 함께 설계 · 강의 · 멘토링하고, 수료생을 채용으로 연결 |

---

## 왜 한성대인가

<div class="grid cards" markdown>

-   :material-home-outline:{ .lg .middle } __가정 실증 공간__

    ---

    냉장고 · 싱크대 · 세탁기 · 식탁을 갖춘 가정 환경(S3) — CLOiD 가사 조작 과제가 바로 가능한 무대.

-   :material-chip:{ .lg .middle } __Sim-to-Real 인프라__

    ---

    RTX PRO 6000 Blackwell GPU 서버 · Isaac Sim · 100GbE · NAS · HILS를 한 망으로 연결.

-   :material-hand-back-right-outline:{ .lg .middle } __CLOiD 연구 경험__

    ---

    CLOiD 손 모델 기반 쥐기 연구와 실물 운용 경험을 보유하고 있습니다.

-   :material-cube-scan:{ .lg .middle } __접촉·변형 시뮬레이션 (MDE)__

    ---

    로봇 손이 물체를 쥘 때의 눌림과 변형을 판정하는 자체 엔진 — 가사 조작 교육의 차별 요소.

-   :material-database-outline:{ .lg .middle } __로봇 데이터 역량__

    ---

    로봇 데이터팩토리 · 로봇 파운데이션 모델(RFM) 국책과제 컨소시엄에 LG전자와 함께 참여.

-   :material-handshake-outline:{ .lg .middle } __검증된 산학 협력__

    ---

    2026-03 LG전자–한성대 산학협력 업무협약, LG전자 Hand Project 완료, 현대자동차 L-Project 완료.

</div>

---

## CLOiD 교육·실습 프로그램

| 프로그램 | 내용 | HSU-PAC 공간 |
|---|---|---|
| 시뮬레이션 실습 | CLOiD Digital Twin으로 Isaac Sim · Isaac Lab 학습, 30명 동시 수업 | AI 빅데이터 실습실 · GPU 서버 |
| 실물 실습 | 냉장고 문 열기 · 물품 꺼내기 · 식탁 정리 등 가사 조작, 교육용 안전 모드 | 가정 실증 공간 S3 · Mission M4 |
| 데이터 실습 | XR · 글러브 원격조작 시연 데이터, 촉각 · 카메라 데이터 수집 · 분석 | 센서 스튜디오 · NAS |
| 교강사 연수 | 교원 · 조교 · 산업 인력 대상 단기 연수 | 실습실 + S3 |
| 시연 · 전시 | 기업 · 입시 방문, 성과 발표회 | S8 발표 · S9 전시 |

---

## 부트캠프 CLOiD 휴머노이드 트랙

```mermaid
flowchart LR
    A["① 기초 집중<br/>ROS 2 · Python<br/>CLOiD 인터페이스"] --> B["② 정규 15주<br/>Digital Twin → 학습<br/>→ 실물 CLOiD 조작"]
    B --> C["③ 기업 프로젝트<br/>LG전자 가사 조작 과제"]
    C --> D["④ 채용연계<br/>인턴십 · 포트폴리오 시연"]
```

| 단계 | 내용 | LG전자와 함께 |
|---|---|---|
| ① 기초 집중 | Linux · ROS 2 · Python, CLOiD 인터페이스 기초 | 교재 감수 |
| ② 정규 15주 | Isaac Sim CLOiD Digital Twin → 강화 · 모방학습 → S3 실물 조작 → 조별 캡스톤 | 교육과정 공동 설계 · 현직자 특강 |
| ③ 기업 프로젝트 | 가전 · 가사 현장 문제를 학생 팀이 해결 | 문제 출제 · 멘토링 · 평가 |
| ④ 채용연계 | 성과 발표회 · 포트폴리오 시연 | 인턴십 · 채용 연계 |

---

## 기대 효과

| 학생 | LG전자 | 산업 |
|---|---|---|
| 휴머노이드를 시뮬레이션부터 실물까지 다뤄 본 포트폴리오 | CLOiD를 다룰 줄 아는 인재풀과 채용 후보군 | 가정 · 서비스 휴머노이드 분야 실전 인력 공급 |
| 현직자 멘토링과 실제 현장 과제 경험 | 대학 현장의 사용 데이터와 개선 의견 | 대학–기업 공동 교육 모델 |
| 인턴십 · 채용 연계 | 교육 · 시연 거점 확보 | 로봇 데이터 생태계 확장 |

---

[:octicons-arrow-left-24: HSU-PAC 로 돌아가기](hsu-pac.md) · [:octicons-arrow-left-24: 프로젝트 목록으로](https://parclab-hsu.github.io/projects/)
