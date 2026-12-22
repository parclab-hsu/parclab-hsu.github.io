---
noindex: true
---

# Genie Sim · MDE 천 접기 비교

Genie Sim 공개 영상과 고정 커밋의 벤치마크 문서를 기준으로 천 접기 작업을 대조합니다. 현재 수치는 MDE ClothSim CPU 구성의 컴포넌트 시험이며, Genie Sim 동일 조건 결과는 아직 없습니다. 자세한 MDE 구조와 실험 범위는 [MDE 소개](mde.md), 영상·접촉력·토크 결과는 [MDE 실험 결과 사이트](https://parclab-hsu.github.io/hsu-mde/)에서 확인할 수 있습니다.

!!! info "시험 상태"
    MDE ClothSim CPU에서 200 mm 정사각 수건을 9×9 표식으로 모델링하고, 60 Hz에서 모서리 집기·대각선 접기·놓기·1초 안정화를 시험했습니다. 초기 방향 0°, +15°, −15°와 집기 대조 조건을 합쳐 6회 실행했습니다. 천 물성, 메시, 접촉 지그와 궤적을 양쪽에서 맞춘 직접 비교는 진행 대기입니다.

## 측정 결과 · MDE CPU 컴포넌트 시험

| 조건 | 시행 | 초기 접힘 오차 | 놓기 직전 | 놓고 1초 뒤 |
|---|---:|---:|---:|---:|
| 집기 활성 | 3 | 117.85 mm | 7.05 mm | 10.20 mm |
| 집기 비활성 대조 | 3 | 117.85 mm | 117.85 mm | 117.85 mm |

접힘 오차는 접힌 절반의 고정 재료 표식과 반대편 대응 표식 사이의 평면 거리 평균입니다. 집기 활성 시험에서 최대 인장 변형률은 약 5.39%였으며 MDE 재료 프로파일의 임계값 이내였습니다. 이 값은 실제 천 파단 시험 결과가 아닙니다. 같은 실행 전 검증에서 MDE 천·컵·압궤·동기화 회귀시험 56건도 통과했습니다. 이 횟수는 천 접기 반복 수에 포함하지 않았습니다.

## 아키텍처 대응

| 항목 | Genie Sim 고정 커밋 | MDE 구현 |
|---|---|---|
| 실행 구조 | ROS 2 RT Engine이 시뮬레이션 시간을 공유하고 런처와 물리 솔버를 선택 | Isaac Lab 태스크, Torch PBD 천 모델, 별도 MDE 응답 엔진 및 ROS 2·LeRobot 연결 |
| 천 물리 | 지정 벤치마크의 `fold_cloth`는 libuipc 경로 사용. 천·강체·체적 접촉과 에피소드 상태 아카이브를 문서화 | ClothSim이 늘어남·굽힘 기억·입자 집기·놓기를 계산. Allegro Isaac Lab 작업과 CPU 구성의 컴포넌트 시험이 있음 |
| 대기 및 기록 | fold-cloth 계열은 물리 아카이브와 희소 영상 기록을 지원하고, 해당 장면에서 idle 물리 정지 설정을 명시 | 평가 도구에서 접힘 오차·변형률·접촉 하중·놓기 상태를 기록 |
| 비교할 지표 | 같은 재료 좌표에서 접힘 오차·모서리 간격·최대 신장·놓은 뒤 유지율을 재계산 | 공통 채점기 기준 좌표를 포함한 시험 트레이스를 생성 |

## 다음 재현 단계

1. Genie Sim 에피소드 물리 아카이브를 확보해 천 메시, 재료 좌표, 재료 설정과 물리 틱을 추출합니다.
2. 두 시스템에 공통 초기 천 형상·물성·집기 궤적·놓기 시점·안정화 시간을 적용합니다.
3. 같은 표식 점을 초기 상태와 10물리 틱 간격으로 기록하고, 공통 채점기로 점수와 영상 프레임을 정렬합니다.
4. 동일 조건 결과를 반복 실행으로 확인한 뒤 성공률과 오차 분포를 공개합니다.

현재 호스트는 NVIDIA 드라이버에 연결되지 않아 MDE Allegro Isaac Lab 통합 실행이 중단돼 있습니다. Genie Sim 영상의 재료 수치와 손 궤적도 확인되지 않았습니다. 아래 파일에는 재현 가능한 MDE CPU 실행과 채점기가 있습니다.

재현 코드와 상세 로그는 [RFM 작업 저장소](https://github.com/parclab-hsu/rfm-hansung-rr)의 outputs 폴더에 보관합니다.

참고 자료: [Genie Sim 지정 커밋 README](https://github.com/AgibotTech/genie_sim/blob/4b0790ead644863c380e7b9e2c1ea25b2a57087e/README.md) · [Genie Sim 벤치마크 문서](https://github.com/AgibotTech/genie_sim/blob/4b0790ead644863c380e7b9e2c1ea25b2a57087e/source/geniesim_benchmark/README.md) · [MDE 실험 결과](https://parclab-hsu.github.io/hsu-mde/)

## 관련 MDE 자료

- [MDE 아키텍처와 구현 소개](mde.md)
- [MDE 실험 결과 사이트 — 영상·이미지·접촉력·관절 토크](https://parclab-hsu.github.io/hsu-mde/)
- [RFM 데이터팩토리 진행 현황](hsu-rfm-hub.md)
