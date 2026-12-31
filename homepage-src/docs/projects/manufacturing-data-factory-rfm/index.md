---
noindex: true
---

<style>
.md-typeset h1,
.md-typeset table {
  word-break: keep-all;
  overflow-wrap: normal;
}
.nowrap {
  white-space: nowrap;
}
.md-typeset a[id^="kpi-reference-"] {
  display: block;
  scroll-margin-top: 5.5rem;
}
@media screen and (max-width: 29.99rem) {
  .md-typeset h1 {
    font-size: 1.45rem;
    line-height: 1.35;
  }
}
</style>

[HSU RFM HUB](../hsu-rfm-hub.md) · 과제 현황 및 연구 자료

# 제조환경 Digital Twin·Deformation Engine 기반 로봇 파운데이션 모델(RFM) 데이터팩토리

:material-circle-outline:{ style="color:#e0a800" } **컨소시엄 제안** · 산업통상부 공고 제2026-549호
연구개발과제 1 「로봇 데이터팩토리 구축 및 로봇파운데이션모델(RFM) 개발」

> **실물 제조환경의 Geometry Twin 을 측정 기반 Deformation·Physics Twin 으로 고도화하고,
> 실패·복구 데이터를 자동 검수해 RFM 학습·평가·실물 재검증으로 환류하는 제조 데이터팩토리입니다.**

!!! info "이 문서의 내용은 세 가지 상태가 섞여 있습니다"
    | 상태 | 해당 내용 |
    |---|---|
    | **2026-09-01 R&R 반영** | 담당 분야, 확정 4대 역할, 연차별 개발 산출물·대표 정량목표·연구성과 |
    | **제안·잠정** | 대표 정량목표의 기준선·시험조건, 연차 완료 Gate, 연구개발비 금액 환산 |
    | **확인 필요** | 대표 제조 작업·소재·로봇, RFM 인터페이스, 실증환경, 예산 5 % 의 모수, 모빌테크 협약 형태 |

    제안·잠정 수치는 협약 목표로 인용하지 않습니다.

---

## 1. 과제 정의

### 무엇을 만드는 과제인가

대상 범위는 **2단 구조**입니다. RFP 의 **6대 대표공정**(토트 박스 옮기기 · 토트 박스 쌓기 ·
비전 활용 불량 검사 · 박스 포장 패키징 마감 · Bin Picking · Kitting)에 대해서는 **디지털
트윈을 연차별 누적으로 전량 구축**합니다 — 1차 2개 → 2차 누계 4개 → 3차 누계 6개 →
4차 버전 동결·이관. 그중 **대표 제조 작업 1~2개**를 심화 대상으로 선정하고, 그 작업 하나를
다음 순환으로 끝까지 관통시킵니다. 세 기술축을 각각 범용 제조 플랫폼으로 개발하는
과제가 아닙니다.

```
실제 데이터 수집 → 가상환경 물리 보정 → RFM 취약조건과 실패·복구 데이터 생성
   → 자동 검수 → RFM 재학습 → 실제 로봇 재검증 → 실패·Domain Gap 환류
```

요약하면 **실제 로봇의 실패를 가상환경에서 재현하고, 학습 가능한 데이터로 바꾸는 일**입니다.
6대 대표공정의 트윈은 전량 구축하되, 심화 대상 작업을 정해 한 바퀴를 완주해야 각 단계의
수치가 서로 연결되어 검증됩니다.

!!! tip "시스템 개발 문서"
    데이터팩토리 소프트웨어의 구현 기준은 **[SRS](srs.md)** 와 **[SDP](sdp.md)** 에 있습니다.
    Episode 중심 DB, Object Storage, Portal, Edge Case 검수, MDE 재현·생성, Dataset Release
    요구사항과 개발·시험·배포 계획을 담았습니다.

    CoC(Chain-of-Causation)를 물리적 인과 설명 구조로 쓰고, 같은 물체·같은 초기 상태에서 파지력·접촉 위치·접근
    속도를 하나씩 바꾸는 반사실 실험으로 검증하는 연구 방법론은
    **[CoC 인과 구조와 반사실 실험](coc-causal-reasoning.md)** 에 정리했습니다.
    연구 제안서 초안은 **[PARC-RFM 물리 기반 인과 추론과 인과 사슬](coc-chain-of-causation-proposal.md)** 입니다.

    제조 ODD·SOTIF Episode와 LG전자–한성대 2-Site Computing 구축 기준은
    **[ODD·SOTIF 시스템 개요](odd-sotif.md)** 에 정리했습니다. 상세 기준은
    **[ODD·SOTIF SRS](odd-sotif-srs.md)** 와 **[ODD·SOTIF SDP](odd-sotif-sdp.md)** 에 있으며,
    Server·GPU·PostgreSQL HA·Object Storage·Network·Backup까지 포함합니다.

### 공고 정합성

| 항목 | 공고 기준 |
|---|---|
| 내역사업 | 로봇산업기술개발 (로봇산업핵심기술개발) |
| 주관연구개발기관 | 제한없음 |
| 지원규모 | 7,500백만원 |
| 수행기간 | 43개월 — 1차 9개월 · 2차 10개월 · 3차 12개월 · 4차 12개월 |
| 과제유형 | 일반 · **원천기술형** · **품목지정형** |
| 과제특징 | 초격차 (R&D자율성트랙(일반) 신청 가능) |
| 접수 | 2026. 8. 21.(금) ~ **9. 11.(금) 18:00**, 범부처통합연구지원시스템(IRIS) |
| 평가 배점 | 기술성 60 / 연구역량 20 / 사업화·경제성 20 — 종합 70점 미만 지원제외 |
| 대학 지원비율 | 정부지원연구개발비 **연구개발비의 100% 이하**, 기관부담 현금은 필요시 |

### 대학 참여기관으로서의 적합성

| 평가 관점 | 본 제안의 대응 근거 |
|---|---|
| RFP·품목 부합성 | 데이터팩토리(데이터 생성·정제·관리)와 RFM(학습·평가) 사이의 **제조 물리·의미 계층**을 담당 |
| 목표의 도전성 | 시각 중심 Digital Twin 을 **접촉·변형·누적상태가 반영되는 Physics Twin** 으로 전환 |
| 연구조직 역량 | Isaac Sim·ROS 2 시뮬레이션과 접촉·변형·HILS 수행실적, HSU-PAC 인프라 |
| 연구 인프라 | GPU·Isaac Sim·ROS 2·NAS·실물 로봇을 갖춘 [HSU-PAC](../hsu-pac.md) 을 **참여기업 공동 Testbed** 로 개방 |
| 지역·인력 파급 | Physical AI 마이크로디그리 과정으로 데이터 생산과 인력양성을 동시 수행 |

---

## 2. 기관 역할

### 컨소시엄 안에서의 기관 위계

> **한성대학교는 실환경–가상환경 연계형 데이터 증강 분야의 책임기관으로서 4대 연구개발
> 역할을 총괄하며, 모빌테크는 한성대학교가 정의한 요구규격에 따라 현장 공간정보 취득과
> Simulation-ready Geometry Twin 구축을 지원합니다.**

| 공식 역할 | 한성대학교 핵심기술 | 모빌테크 지원내용 |
|---|---|---|
| **① Real-to-Sim-to-Real 고도화** | Manufacturing Deformation Engine · Physics Calibration · Domain Gap 평가 | 현장 Scan · Geometry Twin · Simulation-ready Asset |
| **② Zero-shot Transfer 기반 도메인 적응** | 미학습조건 평가 · Transferability Score · Transfer Decision · 경량 적응 | 공간·설비·배치 변화 Asset · Asset Version |
| **③ 엣지 케이스 시뮬레이션** | Human Data Engine · Ontology·Edge Case Intelligence · Quality Gate | 실패·경계조건 재현을 위한 Geometry·Semantic Metadata 보완 |
| **④ 학술 연구 및 기술 자문** | 논문·특허·표준·벤치마크·인터페이스 자문 | 산업현장 사례 · Asset 구축·적용자료 제공 |

두 기관의 경계는 **형상까지가 모빌테크, 물리 반응부터가 한성대학교**입니다.
세 기술축은 위 네 역할 **아래에** 놓입니다 — ① 아래 Deformation Engine,
③ 아래 Human Data Engine 과 Ontology·Edge Case Intelligence 입니다.

!!! note "「책임기관」과 「대표기관」은 다릅니다"
    책임기관은 **담당 분야의 책임**을 뜻하며 전체 컨소시엄의 주관기관을 뜻하지 않습니다.
    모빌테크의 법적 참여형태가 확정되기 전까지 **「한성대 책임 · 모빌테크 세부지원」** 으로
    표기를 통일합니다.

### 확정된 담당 분야와 4대 역할

**담당 분야 — 실환경–가상환경 연계형 데이터 증강.**
실환경에서 얻기 어려운 조건을 가상에서 만들어내고, 그것이 실환경에서도 통하는지 확인해
되먹이는 일입니다. 데이터의 양을 부풀리는 작업이 아닙니다.

| # | 주요 역할 | 무엇을 하는가 | 이 역할이 없으면 |
|:--:|---|---|---|
| ① | **Real-to-Sim-to-Real 고도화(디지털 트윈)** | 실제 공정을 물리적으로 반응하는 Twin 으로 옮기고, 그 결과를 실환경에서 검증해 파라미터를 되먹인다 | 가상에서 만든 데이터가 실제와 다른지 확인할 방법이 없다 |
| ② | **Zero-shot Transfer 기반 도메인 적응** | 실환경–가상환경 격차를 요인별로 정의·측정하고, 증강으로 좁혀 **추가 학습 없이** 실물에서 동작하게 한다 | 현장마다 다시 학습해야 하고, 데이터팩토리의 값어치가 떨어진다 |
| ③ | **엣지 케이스 시뮬레이션** | 실제로는 드물게 나타나는 실패·경계·복구 상황을 의도적으로 생성해 학습 가능한 데이터로 만든다 | 정상 동작만 축적되고, 위험한 상황은 학습되지 않는다 |
| ④ | **학술 연구 및 기술 자문** | 위 세 가지를 논문·특허·표준 제안으로 정리하고 컨소시엄 기술 판단에 근거를 제공한다 | 결과가 과제 안에만 남고 검증·재사용 경로가 없다 |

---
## 3. 세 핵심기술

한성대학교의 고유 성과는 아래 세 축과 공통 계층입니다. 우선순위는 다음 순서로 고정합니다.

| 순위 | 핵심기술 | 무엇을 하는가 |
|:--:|---|---|
| **①** | **Manufacturing Deformation Engine** | 대표 작업의 접촉·변형·잔류상태를 실측으로 보정하고 검증한다 |
| **②** | **Human Data Engine** | 실패 직전 상태를 저장·복원해 복구 행동을 여러 갈래로 늘린다 |
| **③** | **Manufacturing Ontology·Edge Case Intelligence** | 작업–상태–실패–복구를 구조화해 RFM 의 취약조건을 찾는다 |
| **공통** | **Quality Gate · RFM Interface · 실물검증** | 생성 데이터를 공통 품질관문으로 거른 뒤 RFM 에 공급하고 실물로 되검증한다 |

### 기술축 A · Manufacturing Deformation Engine

**물리엔진을 새로 개발하지 않습니다.** Isaac Sim 위에서 동작하는
**제조 변형·물성 보정 모듈**을 개발합니다. 시뮬레이션에서 접촉·변형을 구동하고 계측해 온
경험을 제조환경의 Contact–Material–State 모델로 구현하는 작업입니다.

6대 대표공정 트윈에는 공정별 기본 물리 프로파일을 적용하되, 실측 대조를 통한 정밀 검증은
범용 엔진이 아니라 **대표 작업 1~2개의 접촉력·변형·잔류상태를 실측과 대조해 검증하는
범위로 한정**합니다. 소재군을 넓히면 물성시험 횟수가 그만큼 늘어나므로, 범위 확장은
예산·기간과 함께 결정합니다.

| 구성물 | 내용 |
|---|---|
| 물리 특성 보정 기능 | 실제 센서·영상에서 마찰·접촉·강성값을 추정해 가상환경 파라미터를 맞춘다 |
| 제조 변형 모사 기능 | 삽입·압입에서 생기는 압축·복원·잔류변형을 가상환경에서 재현한다 |
| Material Library | 대표 소재의 마찰·강성·감쇠·복원·임계값과 불확실성 범위 |
| 실제–가상 비교 리포트 | 동일 조건에서 실물과 가상의 접촉력·변형 차이를 수치로 제시 |

### 기술축 B · Human Data Engine

사람이 만든 시연·복구 데이터를 로봇 학습 데이터로 바꾸는 축입니다. 핵심 기능은 다음
네 단계입니다.

```
실패상태 저장·복원 → 복구행동 분기 → 자동검수 → 실로봇 Grounding
```

실패 직전의 로봇 관절각·물체 위치·접촉 상태를 저장해 두고 그 지점으로 되돌아가면,
**하나의 실패에서 여러 복구 데이터**를 얻습니다. 실제 로봇으로 실패 상황을 매번 처음부터
만들 필요가 없습니다. 생성된 복구 행동은 자동 검수를 거쳐 소량의 실로봇 시험으로
Grounding 합니다.

수행 인력과 마이크로디그리 과정은 **7절 수행인력·교육체계**에 있습니다.

### 기술축 C · Manufacturing Ontology·Edge Case Intelligence

`Asset → Process → Task → State → Event → Failure → Recovery` 구조로 **어떤 설비와 작업에서
어떤 상태 변화로 실패했고, 어떤 복구 행동이 효과적이었는지**를 연결해 저장합니다.

이 구조 위에서 물체 위치·각도·마찰·물성·센서오차를 조금씩 바꿔가며 **실패가 시작되는
경계조건**을 찾고, 그 조건을 가상환경에서 다시 만들어 복구 데이터 생성과 재학습에 씁니다.

### 공통 — Quality Gate · RFM Interface · 실물검증

**Quality Gate 는 세 기술축 뒤, RFM 공급 앞에 놓입니다.** Human Data Engine 전용 검수가
아니라 **생성 데이터 전체가 통과하는 공통 품질관문**입니다.

| 검수 항목 | 무엇을 보는가 |
|---|---|
| **물리정합** | 관통·비물리 가속·불가능한 접촉이 없는가 |
| **재현성** | 동일 입력조건에서 같은 결과가 다시 나오는가 |
| **안전** | 실물 적용 시 위험한 궤적·힘이 포함되지 않았는가 |
| **데이터 품질** | 규격·라벨·결측·중복이 기준을 만족하는가 |
| **Provenance** | 어느 Asset·시나리오·버전에서 나왔는지 추적되는가 |

RFM Interface 는 Observation·Action·Task·Embodiment 규약과 평가기준을 RFM 기관과 맞추는
공통 계층이고, 실물검증은 HSU-PAC 과 실증환경에서 Domain Gap 을 측정해 앞 단계로
되돌리는 계층입니다.

!!! note "NVIDIA Cosmos 와 World Foundation Model 의 위치"
    Cosmos 를 비롯한 WFM 은 **핵심기술이 아니라 후보 장면·미래상태를 생성하는 보조수단**입니다.
    한성대학교의 고유 성과는 **Deformation Engine, 실패·복구 데이터 증강, 취약조건 탐색,
    Quality Gate** 네 가지이며, 생성 도구는 교체 가능한 구성요소로 다룹니다.
    특정 모델에 종속되지 않도록 생성 조건 명세와 검수 절차를 도구와 분리해 정의합니다.

---

## 4. 폐루프 — 데이터가 도는 경로

<figure markdown>
  ![제조환경 RFM 데이터팩토리 전체 과제 개념도 — 실제 제조환경의 센서·로봇·비디오를 ROS 2로 수집·동기화하고 LeRobot Episode Dataset으로 표준화하며, 모빌테크 Geometry Twin은 ROS 2 Simulation Bridge로 연계하고, 한성대학교의 세 핵심기술과 Quality Gate, RFM 학습·평가, HIL·실물 로봇 검증 및 Domain Gap 환류로 이어지는 폐루프](../../assets/manufacturing-rfm-data-factory-concept-v3-ros2-lerobot.png){ width="1672" height="941" loading=lazy decoding=async }
  <figcaption markdown>전체 과제 개념도 — **한성대학교가 Physical&nbsp;AI&nbsp;Data&nbsp;Factory&nbsp;Core를 대표 수행**하고, 모빌테크는 Geometry Twin을 지원합니다. 실물 데이터는 ROS 2로 수집·동기화하여 LeRobot&nbsp;Episode&nbsp;Dataset으로 표준화하고, 가상환경은 ROS&nbsp;2&nbsp;Simulation&nbsp;Bridge로 연결합니다.</figcaption>
</figure>

위 이미지는 과제의 역할·기술·데이터 흐름을 한눈에 보여주는 요약이며, 아래 도식은 같은
폐루프를 텍스트 기반으로 제공합니다.

<div class="concept-diagram concept-diagram--desktop" markdown>

```mermaid
%%{init: {"themeVariables": {"fontSize": "18px"}, "flowchart": {"nodeSpacing": 20, "rankSpacing": 28}}}%%
flowchart TB
    REAL["REAL | 실제 제조환경<br/>대표 작업 1~2개<br/>정상 · 실패 · 복구 Log"]
    PIPE["실물 데이터 파이프라인<br/>ROS 2 · 수집·동기화<br/>LeRobot<br/>Episode Dataset"]
    GEO["Geometry Twin | 모빌테크<br/>현장 취득 · 3D Asset<br/>좌표 · Semantic 정합"]
    SIM["ROS 2 Simulation Bridge<br/>가상 Sensor · Robot Topic"]
    WFM["보조 생성수단<br/>Cosmos / 동급 WFM<br/>후보 장면 · 미래상태"]
    CORE["한성대학교 | 핵심기술 A·B·C<br/>기술축 A · Manufacturing Deformation Engine<br/>기술축 B · Human Data Engine<br/>기술축 C · Ontology·Edge Case Intelligence"]
    GATE["Quality Gate | 공통 품질관문<br/>물리정합 · 재현성 · 안전<br/>데이터 품질 · Provenance"]
    RFM["RFM | 학습 · 평가<br/>Zero-shot / Post-training<br/>LeRobot Dataset<br/>Policy API"]
    TEST["실물검증<br/>HIL · 실물 로봇<br/>Domain Gap 측정"]
    OUT["공통 성과<br/>Dataset · Benchmark<br/>논문 · 특허 · 표준"]

    REAL --> PIPE --> CORE --> GATE --> RFM --> TEST
    GEO --> SIM --> CORE
    WFM -. "후보 생성" .-> CORE
    GATE --> OUT
    TEST --> OUT
    TEST -. "실패 · Domain Gap 환류" .-> REAL
```

</div>

<div class="concept-diagram concept-diagram--mobile" markdown>

```mermaid
flowchart TB
    REAL["REAL | 실제 제조환경<br/>대표 작업 · 실패 Log"]
    PIPE["ROS 2 · 수집·동기화<br/>LeRobot<br/>Episode Dataset"]
    GEO["Geometry Twin | 모빌테크<br/>ROS 2 Simulation Bridge"]
    CORE["한성대 | 핵심기술 A·B·C<br/>기술축 A · Deformation Engine<br/>기술축 B · Human Data Engine<br/>기술축 C · Ontology·Edge Case<br/>보조 생성 · Cosmos / 동급 WFM"]
    GATE["Quality Gate<br/>공통 품질관문"]
    RFM["RFM | 학습 · 평가<br/>LeRobot Dataset<br/>Policy API"]
    TEST["실물검증 | HIL · 실물 로봇"]

    REAL --> PIPE --> CORE --> GATE --> RFM --> TEST
    GEO -. "ROS 2 가상연계" .-> CORE
    TEST -. "실패 · Gap 환류" .-> REAL
```

</div>

**차별화 지점은 생성이 아니라 폐루프입니다.** Quality Gate 를 통과한 데이터만 RFM 에
공급하고, 실물검증에서 확인된 Domain Gap 을 다시 현장·Twin·시나리오에 반영합니다.

세부 아키텍처(Work Package HSU-1~7, Versioned Episode Factory, HSU-PAC 구성)는
**[기술 상세](technical.md)** 에 있습니다.

---
## 5. 핵심 KPI

!!! note "이 목표값의 성격"
    본 목표값은 **제안 기준**이며, 1차년도에 대표 작업·소재·실증환경의 **기준선을 실측해
    세부 시험조건과 통계설계를 확정**합니다. **KPI 의 평가방향과 최소 목표수준은 유지합니다.**
    분모·반복횟수·산식·통계 기준은 <strong><a class="nowrap" href="roadmap.md">연차별 목표</a></strong> 의 측정 정의표에 있습니다.

!!! info "SOTA 및 국내 기준 선정 원칙 — 2026-09-07 공개자료 기준"
    최근 3년 이내 공개자료 중 실로봇 검증, 본 과제 기술과의 관련성, 시험조건·표본 수·산식의
    확인 가능성을 기준으로 선정했습니다. 근거는 `동일 지표 직접 비교`, <span class="nowrap"><code>공개 원자료 환산</code></span>,
    `유사 선도사례`, `과제 자체지표`로 구분하며, 동일 지표 공개값이 없으면 SOTA로 단정하지 않고
    1차년도 동일 프로토콜 기준선 또는 자체 Validation 기준으로 확정합니다.

### 제안서 기입용 현재 기준값과 최종목표

| # | 평가항목 | 비중 | 현재 국제 공개 기준값·근거 유형 | 연구개발 전 국내 수준 | 최종목표 |
|:--:|---|:--:|---|---|:--:|
| 1 | 접촉력 재현오차 | 12 % | **2.75 %** · 중국 SUSTech 단일 연마공정 평균 상대오차 <sup><a href="#kpi-reference-1">[주 1]</a></sup><br><small>유사 선도사례</small> | 동일 F/T 곡선 NRMSE 공개치 미확인 | **≤ 20 %** |
| 2 | 잔류변형 재현오차 | 8 % | 동일 반복하중·정규화 산식 공개값 미확인 <sup><a href="#kpi-reference-2">[주 2]</a></sup><br><small>과제 자체지표</small> | 동일 지표 공개치 미확인 | **≤ 25 %** |
| 3 | 실제–가상 작업 성공률 차이 | 12 % | 성공률 상관 **r = 0.901~0.944**, MMRV **0.076~0.174** <sup><a href="#kpi-reference-2">[주 2]</a></sup><br><small>유사 선도사례</small> | 짝지은 Sim–Real 성공률 차이 공개치 미확인 | **≤ 20 %p** |
| 4 | 주요 실패유형별 복구 데이터 확보율 | 10 % | Hi-WM rollback·branching, 실제 성공률 **+37.9 %p** <sup><a href="#kpi-reference-3">[주 3]</a></sup><br><small>유사 선도사례</small> | Failure Taxonomy별 Recovery Coverage 공개치 미확인 | **≥ 80 %** |
| 5 | Edge Case 데이터 품질 검수 통과율 | 8 % | SIM1 Quality Filtering·Pass Rate 공개 <sup><a href="#kpi-reference-4">[주 4]</a></sup><br><small>과제 자체지표</small> | 동일 통과율 공개치 미확인 | **≥ 90 %** |
| 6 | 실제 주요 실패의 가상환경 재현율 | 12 % | **82.9 %** · 공개 replay confusion matrix 환산 <sup><a href="#kpi-reference-2">[주 2]</a></sup><br><small><span class="nowrap">공개 원자료 환산</span></small> | 실제 실패목록 대비 재현율 공개치 미확인 | **≥ 70 %** |
| 7 | 미학습조건 작업 성공률(Zero-shot) | 12 % | SimWeaver Zero-shot 실물 성공률 **91.30 %** <sup><a href="#kpi-reference-5">[주 5]</a></sup> · SIM1 **90 %** <sup><a href="#kpi-reference-4">[주 4]</a></sup><br><small>유사 선도사례</small> | 동일 조건의 성공률 공개치 미확인 | **≥ 70 %** |
| 8 | Edge/Recovery 적용 후 실제 성공률 향상 | 10 % | 미국 MERL ReCoVLA: base 대비 **+35 %p**, 최우수 비교기법 대비 **+18.3 %p** <sup><a href="#kpi-reference-6">[주 6]</a></sup> | 국내 Illy-Net **+14.4 %p** <sup><a href="#kpi-reference-7">[주 7]</a></sup> | **≥ +15 %p** |
| 9 | Tele-operation 유효 실로봇 데이터 확보량 | 16 % | RFP·기관 책임물량 기반 <small>과제 자체지표</small> | 동일 산정규칙 공개치 미확인 | **누적 ≥ 7,000시간** |

### 연차별 개발 목표치

| # | 1차년도 | 2차년도 | 3차년도 | 4차년도 |
|:--:|:--:|:--:|:--:|:--:|
| 1 | — | ≤ 30 % | ≤ 25 % | **≤ 20 %** |
| 2 | — | ≤ 35 % | ≤ 30 % | **≤ 25 %** |
| 3 | — | — | ≤ 25 %p | **≤ 20 %p** |
| 4 | — | — | ≥ 70 % | **≥ 80 %** |
| 5 | — | — | ≥ 85 % | **≥ 90 %** |
| 6 | — | — | ≥ 60 % | **≥ 70 %** |
| 7 | — | ≥ 60 % | ≥ 65 % | **≥ 70 %** |
| 8 | — | — | — | **≥ +15 %p** |
| 9 | ≥ 1,000시간 | 누적 ≥ 3,000시간 | 누적 ≥ 6,000시간 | **누적 ≥ 7,000시간** |

세부 분모·산식·반복·통계 기준은 <strong><a class="nowrap" href="roadmap.md#kpi_1">연차별 목표</a></strong> 에서 확인합니다.

### 제안서 주석용 출처

<a id="kpi-reference-1"></a>**[주 1] KPI 1.** Zhou, Yongcan, et al. “Variable Time-Step Physics Engine with Continuous Compliance Contact Model for Optimal Robotic Grinding Trajectory Planning.” *Sensors* 24.5 (2024): 1415. [DOI](https://doi.org/10.3390/s24051415) · [원문](https://www.mdpi.com/1424-8220/24/5/1415) <span class="nowrap">(접속일: 2026. 9. 7.).</span>

<a id="kpi-reference-2"></a>**[주 2] KPI 2·3·6.** Zhang, Kaifeng, et al. “Real-to-Sim Robot Policy Evaluation with Gaussian Splatting Simulation of Soft-Body Interactions.” *arXiv preprint* arXiv:2511.04665 (2025). [DOI](https://doi.org/10.48550/arXiv.2511.04665) · [arXiv](https://arxiv.org/abs/2511.04665) · <a class="nowrap" href="https://real2sim-eval.github.io/">프로젝트 페이지</a> <span class="nowrap">(접속일: 2026. 9. 7.).</span>

<a id="kpi-reference-3"></a>**[주 3] KPI 4.** Li, Yaxuan, et al. “Hi-WM: Human-in-the-World-Model for Scalable Robot Post-Training.” *arXiv preprint* arXiv:2604.21741 (2026). [DOI](https://doi.org/10.48550/arXiv.2604.21741) · [arXiv](https://arxiv.org/abs/2604.21741) · <a class="nowrap" href="https://hi-wm.github.io/">프로젝트 페이지</a> <span class="nowrap">(접속일: 2026. 9. 7.).</span>

<a id="kpi-reference-4"></a>**[주 4] KPI 5·7.** Zhou, Yunsong, et al. “SIM1: Physics-Aligned Simulator as Zero-Shot Data Scaler in Deformable Worlds.” *arXiv preprint* arXiv:2604.08544 (2026). [DOI](https://doi.org/10.48550/arXiv.2604.08544) · [arXiv](https://arxiv.org/abs/2604.08544) · <a class="nowrap" href="https://internrobotics.github.io/sim1.github.io/">프로젝트 페이지</a> <span class="nowrap">(접속일: 2026. 9. 7.).</span>

<a id="kpi-reference-5"></a>**[주 5] KPI 7.** Hu, Wenkang, et al. “SimWeaver: Zero-Shot RGB Sim-to-Real for Deformable Manipulation.” *arXiv preprint* arXiv:2606.15338 (2026). [DOI](https://doi.org/10.48550/arXiv.2606.15338) · [arXiv](https://arxiv.org/abs/2606.15338) · <a class="nowrap" href="https://simweaver.github.io/">프로젝트 페이지</a> <span class="nowrap">(접속일: 2026. 9. 7.).</span>

<a id="kpi-reference-6"></a>**[주 6] KPI 8.** Hu, Haodi, et al. “ReCoVLA: VLM-Guided Reward Compilation for Failure Recovery in Vision-Language-Action Policies.” *arXiv preprint* arXiv:2606.09630 (2026). [DOI](https://doi.org/10.48550/arXiv.2606.09630) · [arXiv](https://arxiv.org/abs/2606.09630) <span class="nowrap">(접속일: 2026. 9. 7.).</span>

<a id="kpi-reference-7"></a>**[주 7] KPI 8 국내 수준.** Im, Subin, and Jaeseon Lee. “Unified Sim-and-Real Scoring Methods for Robot Policy Selection.” *Journal of Korea Robotics Society* 20.3 (2025): 371–380. [DOI](https://doi.org/10.7746/jkros.2025.20.3.371) · [원문 PDF](https://jkros.org/xml/46105/46105.pdf) <span class="nowrap">(접속일: 2026. 9. 7.).</span>

!!! note "SOTA 수치의 환산·비교 방법"
    KPI 6의 82.9 %는 Table VIII의 `320 ÷ 386 × 100` 환산값입니다. KPI 7의 90 %·91.30 %는
    Zero-shot 성공률로서 본 과제와 대상 작업·시험조건이 달라 직접 비교하지 않습니다. KPI 8은 ReCoVLA 실로봇 평균
    `27 % → 62 %`의 +35 %p와 최우수 비교기법 대비 +18.3 %p를 구분하며, 국내 Illy-Net은
    `77.3 % → 91.7 %`의 +14.4 %p입니다. 원자료가 없는 `0.99~8.33 %p`는 SOTA 값으로 사용하지 않습니다.

!!! note "국내 수준 표기의 주석 작성 기준"
    `공개치 미확인`은 **국내 기술 부재를 의미하지 않습니다.** 2026년 9월 7일 현재 공개자료에서
    동일한 분모·시험조건·산식의 정량값을 확인하지 못했다는 뜻입니다. 1차년도 동일 프로토콜
    기준선 실측 후 국내 기준값을 대체·확정합니다.

---

## 6. 연차 계획과 예산

기간은 **43개월 · 4개 차년도** — 1차 9개월 · 2차 10개월 · 3차 12개월 · 4차 12개월입니다.
차년도별 목표·완료 Gate·완료 판정과 결과물 28건은 <strong><a class="nowrap" href="roadmap.md">연차별 목표</a></strong> 에 있습니다.

| 차년도 | 개발 단계 | 대표 결과물 |
|---|---|---|
| **1차 (9개월)** | 기준 시스템 | 6대 대표공정 트윈 구축계획·인수규격 v1(대상 2개 공정) · 대표 작업·실패유형 확정 · WFM–Physics Twin Reference Architecture · Domain Gap 프로토콜 v1 |
| **2차 (10개월)** | 증강 엔진 | 대표공정 트윈 누계 4개 · Physics Consistency Evaluator v1 · 제조 Domain Variation Library v1 · Edge Case Compiler v1 |
| **3차 (12개월)** | 전이 검증 | 대표공정 트윈 전량 6개 구축 완료 · Transfer Decision Manager · Multi-stage Validation Gate · Edge/Recovery 증강 Dataset |
| **4차 (12개월)** | 표준화 | 6대 대표공정 트윈 버전 동결·이관 · Closed-loop RoboOps Toolchain · Cross-domain Physical AI Benchmark · 기술 백서 |

### 연구개발비 (검토안)

**현재 총 17.0억 배분안을 검토 중입니다** — 전액 한성대학교 배분입니다.
정부지원연구개발비 5 % 의 모수가 확정되기 전까지 금액을 확정값으로 표시하지 않습니다.

| 차년도 | 기간 | 연구개발비 | 근거 |
|---|---:|---:|---|
| 1차년도 | 9개월 | 3.3억 | 대상 선정·규격 확정 · Pilot Scan |
| 2차년도 | 10개월 | 4.4억 | 물리 가상환경 구축 · 공간 Twin 본 구축 |
| 3차년도 | 12개월 | 4.8억 | 데이터 생성·검수 · Asset 보완 |
| 4차년도 | 12개월 | 4.5억 | 순환 완주·실물 재검증 · Asset 갱신 |
| **합계** | **43개월** | **17.0억** | |

| 주요 역할 | 비중 | 금액 | 근거 |
|---|---:|---:|---|
| ① Real-to-Sim-to-Real 고도화 | 36 % | 6.1억 | 물성시험·보정·실물 대조가 이 항목에 몰림 |
| ② Zero-shot Transfer 도메인 적응 | 24 % | 4.1억 | 증강 조건 구성과 전이 평가 |
| ③ 엣지 케이스 시뮬레이션 | 25 % | 4.3억 | 실패 재현·복구 데이터 생성과 검증 |
| ④ 학술 연구·기술 자문 | 15 % | 2.5억 | 논문·특허·표준 제안과 자문 |
| **합계** | **100 %** | **17.0억** | |

!!! warning "통보 문구와 금액의 모수가 다릅니다 — 협약 전 확인 필요"
    2026-08-29 통보는 **「전체 정부지원연구개발비 기준 5 %」** 였습니다. 총액 17억은
    총사업비 340억의 5 % 에 해당하며, 공고문상 정부지원연구개발비(75억)의 5 %(3.75억)와는
    다릅니다. 협약서 근거 문구와 금액을 함께 확인해야 합니다.

!!! note "범위를 줄이면 금액이 따라 줄어드는 구조입니다"
    비중은 기관 수 균등배분이 아니라 수행범위와 투입인력에서 쌓아 올린 값입니다.
    범위 조정 순서는 **① 소재군 ② Use Case ③ Digital Twin 대상 ④ 반복 검증 횟수** 입니다.
    소재군을 2종에서 4종으로 늘리면 물성시험이 30회에서 60회 이상으로 늘어납니다.

### 성과지표 (4년 누계)

| 구분 | 1차 | 2차 | 3차 | 4차 | 누계 |
|---|:--:|:--:|:--:|:--:|:--:|
| SCI(E)급 논문 | — | 1 | 1 | 1 | **3** |
| 국내외 학술발표 | 1 | 2 | 2 | 2 | **7** |
| 특허 출원 / 등록 | — | 1 | 1 | 1 / 1 | **3 / 1** |
| SW 프로그램 등록 | — | 1 | 1 | 1 | **3** |
| 표준 제안 · 기술 백서 | — | — | — | 1 | **1** |

확정 역할 ④가 학술 연구 및 기술 자문인 만큼, 논문·특허는 부수 성과가 아니라
**협약 시 확정된 성과지표**로 관리합니다.

---

## 7. 수행인력과 교육체계

총 60,000시간 데이터 구축목표 중 한성대학교의 책임물량은 **Tele-operation 실로봇 데이터
<span class="nowrap">7,000시간(약 11.7 %)입니다.</span>** 데이터 생산 인력은
**Physical AI MD 교육과정을 통해** 양성하여, 조작·안전·검수 기준을 아는 인력이 데이터를 만들도록 합니다.

| 트랙 | 대상 | 하는 일 |
|---|---|---|
| **교과 실습** | MD 과정 수강생 연 30명 규모 | 표준 Protocol·ROS 2·LeRobot·안전·QC 학습, 실습 데이터 생성 |
| **유급 연구참여** | MD-3 이수자 중 연차별 선발 6→12→18→6명 | 과제 Dataset 생산, 복구 시연, 1차 검수 |

| 구분 | 1차 | 2차 | 3차 | 4차 | 누계 |
|---|--:|--:|--:|--:|--:|
| **원격조작 데이터** | **1,000시간** | **2,000시간** | **3,000시간** | **1,000시간** | **7,000시간** |

연구개발 Dataset 에 편입되는 데이터는 별도 계약·동의를 거친 유급 참여자가 생산하며,
준비시간, 대기시간과 정비시간을 제외하고 Quality Gate를 통과한 실로봇 Episode 채널시간만 계상합니다.
과정 구성과 운영 절차는 **[기술 상세](technical.md)** 에 있습니다.

이 체계는 기술축 B · Human Data Engine 의 **수행 인력 경로**이며, 기술축 자체의 명칭은
**Human Data Engine** 으로 통일합니다.

---

## 8. 확인이 필요한 사항

| # | 확인할 것 | 왜 필요한가 |
|:--:|---|---|
| 1 | **6대 대표공정 트윈 구축 순서와 심화 대표 작업 1~2개 선정** | 이 과제 전체가 여기서 출발합니다 — 1차년도 최우선 |
| 2 | **5 % 의 모수** — 정부지원연구개발비 총액 | 금액 환산의 기준 |
| 3 | **모빌테크 협약 형태** | 공동연구개발기관 참여를 우선 검토 — 최종 위치·금액은 협약에서 확정 |
| 4 | **실제 로봇·실증환경의 소재** | 원격조작 수집과 실물 재검증을 수행할 설비 |
| 5 | **RFM 기관의 모델 Interface** | KPI 7·8 의 평가 대상 |
| 6 | 정량 KPI 기준선과 측정 정의 | 위 항목이 닫힌 뒤 동결 |

---

## 더 읽을 것

- <strong><a class="nowrap" href="roadmap.md">연차별 목표</a></strong> — 차년도별 목표·완료 Gate·결과물 28건·KPI 측정 정의
- **[기술 상세](technical.md)** — Work Package HSU-1~7 · Deformation Engine 상세 ·
  Ontology·Edge Case · MD 과정 운영 · Cosmos·LeRobot 구축 최적화 · 검증 체계
- **[SRS — 시스템 요구사항 명세서](srs.md)** — DB·Object Storage·Portal·Ontology·Edge Case·
  MDE·Dataset Release 기능 및 비기능 요구사항, 데이터 모델, API, 인수 기준
- **[SDP — 소프트웨어 개발계획서](sdp.md)** — Work Package, 43개월 일정, Sprint·Gate,
  RACI, 형상관리, CI/CD, 시험·보안·운영·위험관리
- **[CoC 인과 구조와 반사실 실험](coc-causal-reasoning.md)** — CoC 물리적 인과 설명(원인 변수 → 기전 → 결과),
  인과 주장 수준(관찰·개입·반사실), 종이컵 반사실 실험 설계, MDE–실로봇 인과 일치도
- **[PARC-RFM 물리 기반 인과 추론과 인과 사슬 (연구 제안서 초안)](coc-chain-of-causation-proposal.md)** — 종이컵 파지력 개입 실험, C1·C3 역할, A/B/C 비교와 인과 실험 연결
- **[ODD·SOTIF Episode 시스템 개요](odd-sotif.md)** — 제조 M-ODD 9개 차원, SOTIF 인과사슬,
  LG전자 Production·한성대 HSU-PAC 2-Site 아키텍처와 Computing 기준안
- **[ODD·SOTIF SRS](odd-sotif-srs.md)** — 제조 M-ODD·기능불충분·Trigger·Hazard·Coverage·
  Episode DB와 LG/HSU Server·GPU·Storage 요구사항
- **[ODD·SOTIF SDP](odd-sotif-sdp.md)** — 2-Site 인프라, 단계조달, DB 개발·Migration,
  MDE·RFM Closed Loop, 시험·HA/DR·운영이관 계획
- **[6대 대표공정 검증용 공개 시뮬레이션 환경](public-sim-envs.md)** — 공정별 공개 Isaac Sim·RLBench 환경,
  라이선스·실행 버전 확인 결과, GR00T 2 공개 현황
- [한성대학교 Physical AI 교육·연구 플랫폼 HSU-PAC](../hsu-pac.md)

---

`Manufacturing Digital Twin` · `Deformation Engine` · `Human Data Engine` · `Manufacturing Ontology` · `Quality Gate` · `Robot Foundation Model` · `Isaac Sim` · `ROS 2` · `Sim-to-Real`
