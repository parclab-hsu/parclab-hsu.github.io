---
noindex: true
---

# SDP — MDE·Edge Case 로봇 데이터팩토리 소프트웨어 개발계획서

!!! abstract "문서 목적"
    본 문서는 [SRS](srs.md)를 구현·검증·배포하기 위한 **Software Development Plan(SDP)**입니다.
    연구개발사업의 연차 목표와, 실제 소프트웨어 개발팀이 수행할 2주 Sprint·Release·시험·
    형상 관리·데이터 운영 절차를 함께 정의합니다.

    일정과 인력 수치는 기준안이며 컨소시엄 역할과 Pilot Use Case 확정 후 v1.0에서 동결합니다.

## 0. 문서 관리

| 항목 | 내용 |
|---|---|
| 문서 ID | HSU-RDF-SDP-001 |
| 문서명 | MDE·Edge Case 로봇 데이터팩토리 소프트웨어 개발계획서 |
| 버전 | v0.9.98 검토안 |
| 기준일 | 2027-01-02 (KST) |
| 상위 요구사항 | [HSU-RDF-SRS-001](srs.md) |
| 작성 | 한성대학교 PARC Lab |
| 적용 기간 | 착수일부터 사업 종료 및 기술이전·운영이관까지 |
| 개발 주기 | 2주 Sprint, 분기 Release Train, 연차 Phase Gate |

### 0.1 개정 이력

| 버전 | 일자 | 변경 내용 | 상태 |
|---|---|---|---|
| 0.9 | 2026-10-25 | 개발전략·WBS·일정·품질·배포 기준안 작성 | 검토 요청 |
| 0.9.1 | 2026-12-09 | CLOiD 수집·MDE 증강·ODD 분류와 RFM 평가 경로 보완 | 검토안 |
| 0.9.2 | 2026-12-09 | 6대 공정, ODD·온톨로지 범위 및 KPI 성과 증거 정합화 | 검토안 |
| 0.9.3 | 2026-12-10 | Aging 시험·Migration 리허설 시험 계층, DB 관측 SLI, 복원 리허설 절차 추가 (플랫폼 구현 검증 반영) | 검토안 |
| 0.9.4 | 2026-12-10 | 학생 6명 기준 파트 배치(5.3)·1차년도 파트별 일정(4.4)·수집 용량 산정과 위험(R-13) 추가 | 검토안 |
| 0.9.5 | 2026-12-11 | 실로봇 연결 시험 준비 반영: 현장 수집 도구 순서(6.1), 현장 리허설 시험 계층(12.1), 실로봇 시험·업로드 후 정정 Runbook(16.2), 위험 R-14·R-15, 시험 현황 갱신 | 검토안 |
| 0.9.6 | 2026-12-11 | 시스템 핵심인 CoC 구간과 PARC Judge 개발계획(6.4)과 구조도 추가, 판정 재현 시험 계층(12.1), 위험 R-16, 시험 현황 갱신 | 검토안 |
| 0.9.7 | 2026-12-11 | AlpaSim closed loop 벤치마킹으로 PARC Loop(교체 모듈·교환 값·지문)와 판정 도구 1단계 구현을 6.4에 반영, 실제 시뮬레이션 결과 판정 사례, 시험 현황 갱신 | 검토안 |
| 0.9.8 | 2026-12-12 | 실로봇 없는 시뮬레이션 XR(Meta Quest) 원격조작 개발계획(6.5)과 구조도, 실시간 제어 루프·안전 규칙, 같은 데이터 경로, 위험 R-17 | 검토안 |
| 0.9.9 | 2026-12-12 | 화면 Release 현황(11.1): Episode Viewer의 신호·CoC 동기화(FR-ING-021), Dashboard Live Topic 주기 추이 | 검토안 |
| 0.9.10 | 2026-12-12 | PARC Judge P1b(J2 구간 행동 충실도, E0 open-loop) 완료 반영(6.4) | 검토안 |
| 0.9.11 | 2026-12-13 | 판정 신뢰성 우선 개발(6.6): 잘못된 PASS 제거 → 실측 Episode 1건 전 과정 → 반복·복구 재현의 검증 Gate V1~V3, 신뢰 경계 아키텍처, Judge 0.3 계약(6.4), Release 품질 Gate에 반례 회귀·상태 분리(12.2) | 검토안 |
| 0.9.12 | 2026-12-14 | 6.6 Gate 상태 갱신: V1에 기존 Dataset Version 읽기 전용 진단(약화 정책·Split 누설·Manifest 키 충돌)과 QC 표 실제 브라우저 시험, V2에 승인 Release → LeRobot CLI 통합시험(합성 MCAP) 통과 | 검토안 |
| 0.9.13 | 2026-12-14 | 추가 개선 검토 반영: 6.6 V1 상태(계보 해석기 `rdf-lineage/1`, Judge 입력 계약 `parc-judge/0.4`·`parc-j2/0.3`, QC `qc-v0.10`·신호 `signals-v0.4`, Release `rdf-dataset-release/0.3`)와 신뢰 경계 그림, DB 확장 기준 Migration 0017, 개발 스택 업그레이드 Runbook(16.2), 규칙 버전 변경 시 재처리 범위 기록(12.2) | 검토안 |
| 0.9.14 | 2026-12-14 | DB 계보 제약: Migration 0018(같은 Project parent 복합 FK, 적용 전 기존 행 확인)을 6.6 V1 상태와 DB 확장 기준에 반영 | 검토안 |
| 0.9.15 | 2026-12-14 | 화면 Release 현황(11.1): 로봇 UI 벤치마킹(NVIDIA Isaac Sim·Formant·InOrbit·Foxglove) 반영 — 여러 Task·로봇 범위 선택과 수집 셀·검토 대기(UI-1), Episode 분석 작업대(UI-3). 예약·제어권·평가 화면은 서버 기능 후 | 검토안 |
| 0.9.16 | 2026-12-14 | Git·SRS·SDP 추가점검 반영: 6.1 CLOiD 실로봇 데이터 경로 구조도(MDE mediator R10 → Profile 0.3 → 수집 PC → 플랫폼), 6.6 V1 상태(QC `qc-v0.11` float32 넘침, 손상 원본 격리 유지·복사 전 예약 공간 — 단일 셀 MVP v0.8.14), 통합 상태와 남은 과제(6.7: 수정 브랜치 기준 브랜치 병합, 다중 사용자·예약/제어권, 시간축 seek) | 검토안 |
| 0.9.17 | 2026-12-14 | 현재 Git 검증 반영: 6.6 V1 상태(Judge `parc-judge/0.5` Rollout ID 유일성, 정본 Manifest 참조 권한, 신호 게시를 성공 시도에 고정, QC `qc-v0.12` 이름·상태 전수 검사), 6.7 표 갱신(최적화 3건 적용, 운영 영향) | 검토안 |
| 0.9.19 | 2026-12-14 | 구조도 점검: 6.1 목표 구성에 구현 차이 주석(Job 3종·PostgreSQL 큐, Edge·MDE·Dataset Builder Worker 없음), PARC Judge 구조도(`parc-judge/0.6`, J2 구현, J0 계보·시각 계약, 작업대 바로가기)·시뮬레이션 XR 구조도(현재 `qc-v0.13`) 갱신 | 검토안 |
| 0.9.18 | 2026-12-14 | 최종 Git 검증 반영: 6.6 V1 상태·구조도(QC `qc-v0.13` 표본 검사 WARNING, 신호 참조 `rdf-signals/2`, Judge `parc-judge/0.6` 기대 hash 계보·시각 경계), 6.7 표(G-01~G-13 처리, 자동 시험 실행 기록 분리) | 검토안 |
| 0.9.20 | 2026-12-15 | 6.8 CoC 인과 구조와 반사실 실험 설계(SRS 4.9 FR-CAU): 인과 Field Schema, 반사실 실험 묶음 데이터 모델·실행 절차, 종이컵 1차 실험 설계(파지력·접촉 위치·접근 속도), 분석 방법·판정, MDE–실로봇 인과 일치도, 단계 C0~C4. 10.1 MDE-P3에 반사실 실행 추가, 17 위험 R-18, 18.2 연구 Metric 보강. Episode 상세 카메라 재생이 CoC 커서와 연동(6.7) | 검토안 |
| 0.9.21 | 2026-12-15 | 8.4 랜 게이트웨이(SRS FR-ADM-008): Caddy 공용 암호·HTTPS, 서명 URL만 통과, 접속 경로별 서명 주소, 14.2 공용 암호 위협·통제 추가. 로봇 code `Cloid-1` 변경 운영 기록 | 검토안 |
| 0.9.22 | 2026-12-15 | 대시보드 기록 저장(SRS FR-ING-022): 수집 PC 접수 에이전트(받은 편지함 → API 보고 → 저장 요청 → episode_intake --upload → 진행 보고), UI-1 Save data 화면, 격리 스택 E2E | 검토안 |
| 0.9.23 | 2026-12-15 | Episode ODD 자동 분류(SRS FR-ONT-008, `odd-v0.1`): `/episodes/{id}/odd` API와 분석 작업대 ODD 탭. 원본 NAS 보관과 저장 설정(SRS FR-ING-023): 8.5 수집 PC 설정 파일·대시보드 NAS 저장 카드·설정 변경 절차, 원본 옆 `.odd.json` 보관. 6.7 상태 3행 추가(통합 검토 R2 반영 포함) | 검토안 |
| 0.9.24 | 2026-12-15 | 접수 원장(SRS FR-ING-022, R2-04): Migration 0019 `intake_agent`·`intake_request`·`intake_request_event`, 수집 PC 고정 식별자·주인 확인, 전달(CLAIMED)·재전달, 2분 무보고 RUNNING 실패 처리, 대시보드 PC 선택. 6.7 상태 1행 추가 | 검토안 |
| 0.9.25 | 2026-12-15 | 기록 저장 위임 확인(SRS FR-ING-022, R2-09): 에이전트는 자기 계정 + 요청 id 헤더, 서버가 실행 중 요청·에이전트 주인·요청자 활성을 확인해 요청자 신원으로 등록(다른 기관 요청자 포함), 위임 범위는 요청자 Episode·실행 중 요청, 감사 `intake.delegated`. 개발 스택 0019 적용 반영 | 검토안 |
| 0.9.26 | 2026-12-15 | 최적화 검토 재검증(기준 `21d1050`): 재현 스크립트·전체 묶음 PASS, 요구 근거 40 → 47(Save data, Split 근거, ODD 분류 4개). 대규모 측정(R2-11) 기준선: 재예약 시간이 Episode 수의 제곱으로 증가(`job.episode_id` Index 없음) 등 개선 목록 | 검토안 |
| 0.9.27 | 2026-12-15 | 대규모 개선(R2-11): Migration 0020(Episode별 Job Index), 재예약 keyset 묶음·집합 INSERT·묶음별 감사, 객체 확인 병렬, QC 시각열 배열 — 전후 측정 | 검토안 |
| 0.9.28 | 2026-12-16 | SRS 기준 진도 점검(`197ef2d`): 1차년도 CORE 143개 중 100개 대조(IMPLEMENTED 25·PARTIAL 62·없음 13), CoC 인과 설명·원인 구간 연결(FR-CAU-001~003, Migration 0021), 기관·Cell 검색, 시험 보강(BR-SEC-001·NFR-MNT-007·008). 6.7 상태 1행 추가 | 검토안 |
| 0.9.29 | 2026-12-17 | 반사실 실험 구현(FR-CAU-004~010, Migration 0022 `cf_study`·`cf_trial`·`cf_analysis`, 분석 `cf-analysis-v1`, MDE–실로봇 일치도 API, LeRobot 확장 Field)과 6.8 예시·단계 표를 구현 Field에 맞춤(C1 부분 구현). 최신 Git 통합 검증 R4 반영(6.9): 저장 위임 결합·실행 기한·완료 확인 구분·NAS 식별(Migration 0023), Judge 평가 계보 J0, ODD Stream별 판정, 등록·정정·수집 PC 공통 Event 규칙. 교외 접속(8.6, SRS FR-ADM-009·NFR-SEC-011~014): 443 단일 게이트웨이·OIDC/OTP·관리 경로 비공개·접속 기록, 학교 신청 절차. 구조도 갱신 | 검토안 |
| 0.9.30 | 2026-12-17 | 미진 사항 개발(6.7, 6.9): Episode 검수 이력·자기 승인 금지(BR-EDGE-002, API·DB), 등급 변경 API(FR-ADM-002·003), Project 보존·수집 정책과 이력·보존 보고(FR-ADM-006 부분), 로봇별 동시 Upload 상한·Job 우선순위(FR-ING-012), CoC 정본 정렬 입력 순서 무관(R4-10). Migration 0024. R4-13 고아 저장 요청 정리, R4-14 요약 없는 긴 MCAP 카메라 재생 범위 | 검토안 |
| 0.9.31 | 2026-12-17 | R5 검토 반영(6.10): 긴 MCAP 재생 `filmstrip-v0.4`, CoC 구간 안정 식별자(Migration 0025)와 LeRobot UID 열·`coc-uid-v1`, 저장 재시도 승계 공통 정책, 끝난 결과 디스크 확정, NAS 지정 원본 필수·쓰기 시점 재확인, CF Trial Lot 일치·Release 뒤 연결 금지, ODD 잠정 유지. 첫 실로봇 기록 전 과정 통과(QC WARNING: 명령 stamp 0) | 검토안 |
| 0.9.32 | 2026-12-17 | R5 P2 후속(6.10): ACK 저장 결과 정규 해시, 첫 위임 등록 Event 구간 대조, 신호 요약 실패 Stream의 ODD 안전 신호 UNRESOLVED, 기한 없는 lease 만료, 근거 CSV 규칙 | 검토안 |
| 0.9.33 | 2026-12-17 | R5 P2 후속 2(6.10): 원장 보존 정리 전용 역할·최소 보존 기한·정리 기록(Migration 0026), 이어 올릴 선행 요청 선택(Migration 0027)과 Save 양식 | 검토안 |
| 0.9.34 | 2026-12-17 | R5 P2 후속 3(6.10): 앱 전용 DB 권한 묶음 `rdf_app_rw`(Migration 0028)와 로그인 도구, 통합 시험의 제한 로그인 실행 | 검토안 |
| 0.9.35 | 2026-12-17 | 확인 필요 저장 보고 검토 화면·확인 기록(Migration 0029)(6.10) | 검토안 |
| 0.9.36 | 2026-12-17 | 에이전트 OIDC 저장 로그인 사용과 실 Bearer 위임 인수 시험(6.10) | 검토안 |
| 0.9.37 | 2026-12-17 | R6 검토 반영(6.11): 위임 Save 재검사·서버 결정 실행 기록(Receipt), 수집 PC 결과 복구, 변환 지문·시편 직렬화, Migration 0030, DB 로그인 전환 도구 | 검토안 |
| 0.9.58 | 2026-12-22 | R19·R20 검토 반영(플랫폼 `0602c0c`·`d9ca293`·`c0d37e7`, docs/90·91), SRS v0.9.40 연계: 6.22.3 신설 — 학습 Split, 예측 생산 계보·체크포인트 artifact identity·원장 참조(Migration 0061·0062), 평가 CoC 근거 검사, 수치 guard, 진단 보존, 기록 시나리오 가시성, 손 속도·URDF 검사, rdf-dev 반영 | 검토안 |
| 0.9.59 | 2026-12-22 | 내부 점검 IR1 반영(플랫폼 `115728c`·`01eef62`·`89565a3`, tip `b597e37`, docs/92), SRS v0.9.41 연계: 6.23 신설 — 재시도 간격, 감사 기록 순서, 실행·Dataset 입력 검사, 모델 실행 취소·재예약·lease, 소유기관 범위, 게이트웨이 서명 경로, 대시보드 상태 처리, 남은 결정. API 0.1.1, Migration 없음. rdf-dev 미반영 | 검토안 |
| 0.9.60 | 2026-12-22 | 내부 점검 IR1 후속(플랫폼 `c252fe0`·`1b71546`·`2e6bbe8`·`a2b3b75`, tip `787bc1a`, docs/92 2.3~2.6절), SRS v0.9.42 연계: 6.23.1 신설 — 대시보드 스크립트를 11개 파일로 나누고 하나로 내보냄, 로그인 뒤 주소 복원, 자산 재확인(ETag), 상태 표시 통일, 역할에 맞는 단추, 운영 명령 모듈 분리, 카드 목록 질의, 가시성 질의, 학생 포털 로그인 횟수 제한, 하지 않기로 한 것. rdf-dev 미반영 | 검토안 |
| 0.9.61 | 2026-12-22 | SRS v0.9.43 연계: 6.24 신설 — Episode 속성의 세 종류(근거·QC·ODD) 구분: 정의와 경계, 속성 문서 `rdf-episode-attributes/1`, 대시보드 탭 재구성, 수집 PC 화면. 6.24.1 — 수집 PC 제어 화면의 녹화·저장·NAS 보관·CoC 편집(MDE 저장소)과 카메라 재생 30 fps. |
| 0.9.62 | 2026-12-22 | SRS v0.9.44 연계: 6.24.2 신설 — 재생 묶음 filmstrip-v0.6(짧은 기록은 프레임을 모두 실음), QC Ruleset qc-v0.18(Profile이 선언한 stamp 없는 Topic), 대시보드 CoC 구간 정정 편집기. Migration 없음 | 검토안 |
| 0.9.63 | 2026-12-22 | SRS v0.9.45 연계: 6.24.3 신설 — 수집 PC 녹화 화면의 간결화, 녹화 중 손실 방지(쓰기 버퍼·저장 공간·상태 확인·조용한 로봇 경고), 저장 때 손실 검사, 저장 한 번으로 등록과 QC 결과 표시(MDE `698f064`). 6.24.2에 플랫폼 커밋 `a113c49` 기재 | 검토안 |
| 0.9.64 | 2026-12-22 | SRS v0.9.46 연계: 6.24.4 신설 — 수집 PC 녹화 설정 화면, 아키텍처·SRS·SDP 기준 대조 결과와 고친 것 2건(NAS 규칙, Task Version). 6.1 실로봇 데이터 경로 그림을 현재 구현으로 갱신, 8.5에 녹화 화면 설정과의 관계, 9장 UI-3에 2026-12-22 구현 | 검토안 |
| 0.9.65 | 2026-12-23 | SRS v0.9.47 연계: 6.25 신설 — 6대 대표공정 Isaac Sim 환경(구성, 스스로 하는 검사, 실행 결과, 손 닿기 점검, 지금 값의 상태와 다음 순서). 6.1 「6대 공정 확장과 성과 인수」에 현재 상태 한 줄 | 검토안 |
| 0.9.66 | 2026-12-23 | 6.25에 6대 공정 환경 렌더 그림 추가(공정별 시작 상태와 정답 상태) | 검토안 |
| 0.9.67 | 2026-12-24 | SRS v0.9.48 연계: 6.26 신설 — 실측 CLOiD 기록으로 Release → LeRobot 변환 → 학습(ACT) → 파인튜닝(SmolVLA) → Model Card → 평가 → 판정까지 처음 돌린 결과, 드러난 것과 조치, 남은 것. 6.1 실로봇 데이터 경로 그림에 변환·모델 실행 단계 추가, 6.22 남은 것 갱신 | 검토안 |
| 0.9.68 | 2026-12-26 | SRS v0.9.49 연계: 6.27 신설 — R21 검토 대응(고정 관절 행동 라벨, 작업대 조작부·메뉴·좁은 화면, 모델 실행 입력의 생산자·카드 문서 확인과 Migration 0063, 취소 사유), 운영 대시보드 전송 최적화, 남은 것 | 검토안 |
| 0.9.69 | 2026-12-27 | 6.28 신설 — R22 검토 대응(값이 채워진 표의 줄바꿈, CoC 편집기 종료 시각 칸, 모델 경로 안내 문구, 문서 정정)과 운영 대시보드 화면 균형 조정, 남은 것. SRS 변경 없음(v0.9.49) | 검토안 |
| 0.9.70 | 2026-12-27 | 6.29 신설 — R23 검토 확인과 대응(Save data 오류 줄의 줄바꿈, 스크롤 없이 길이가 바뀐 페이지의 메뉴 강조, 세 Split을 얻기 위한 수집 조건 안내). SRS 변경 없음(v0.9.49) | 검토안 |
| 0.9.71 | 2026-12-27 | SRS v0.9.50 연계: 6.30 신설 — R24 검토 확인과 대응(메뉴 시험의 시작 조건, Release 전 Split 미리 보기). 6.29의 「독립 그룹 10개 안팎」 서술을 정정(같은 크기의 그룹이면 7개부터) | 검토안 |
| 0.9.72 | 2026-12-27 | SRS v0.9.51 연계: 6.31 신설 — R25 검토 확인과 대응(duration 가중 배정의 호환성 회귀와 수정, 미리 보기 결과의 유효성, 안내 문구). 6.30의 「아무것도 저장하지 않는다」를 정확히 고침 | 검토안 |
| 0.9.73 | 2026-12-27 | SRS v0.9.52 연계: 6.32 신설 — 공정 실험 구성 지도(공정 · 환경 · 데이터 수집 · RFM 선택과 구성안)의 설계, 0.1의 범위, 선택지별 상태와 근거, 다음 단계 | 검토안 |
| 0.9.74 | 2026-12-27 | SRS v0.9.53 연계: 6.33 신설 — R26 검토 확인(R25 수정 반영 확인)과 분할 비율 입력 경계의 보완. 대시보드 소개 동영상에 공정 실험 구성 지도 추가 | 검토안 |
| 0.9.75 | 2026-12-27 | SRS v0.9.54 연계: 6.34 신설 — 공정 실험 구성 0.2(공정 Task 연결, 환경 설정, 구성 원장 Migration 0064). 6.32의 다음 단계 표에서 끝난 항목 표시 | 검토안 |
| 0.9.76 | 2026-12-27 | SRS v0.9.55 연계: 6.35 신설 — R27 검토 대응(수 입력 검사 한 곳, 지도 화면 대기·초점, 목록 검사 시점). 6.33의 남은 것에서 NAS 원본 시험 표기 정정 | 검토안 |
| 0.9.77 | 2026-12-27 | SRS v0.9.56 연계: 6.36 신설 — 공정 실험 구성 0.3(장면 설정을 대시보드에서 함께 관리, 장면 실행 파일, Migration 0065) | 검토안 |
| 0.9.78 | 2026-12-27 | 6.37 신설 — 외부 기술 답변(Quest 원격조작, π0.5 실험 환경) 대조와 반영, SRS 검증 후속 실행 기록. SRS 변경 없음(v0.9.56) | 검토안 |
| 0.9.79 | 2026-12-28 | 6.38 신설 — 컨테이너 이미지 취약점 점검 첫 실행과 조치(Keycloak 26.8.4 · Grafana 12.4.18, PostgreSQL 이미지 gosu 교체·한 층), 예외 목록, π0.5 폐루프 실행 개수 10. SRS v0.9.57(NFR-SEC-009 보완) | 검토안 |
| 0.9.80 | 2026-12-28 | 6.39 신설 — R29 검토 대응(시험표·취약점 판정의 잘못된 통과 차단, 필수 이미지 대응, 장면·지도 입력 검사, 저장 목록 새로 고침·옛 구성·UTC·한글 줄바꿈, 저장 구성의 기록 수 범위), 12.2 High 처리 미결 표시, 8시간 Aging 결과. SRS v0.9.58 | 검토안 |
| 0.9.81 | 2026-12-28 | 6.40 신설 — compose 이미지 12개 전부 점검: Release 판정 FAIL(Critical 38건, 37건은 외부 이미지의 낡은 판으로 고친 판 있음). SRS 변경 없음(v0.9.58) | 검토안 |
| 0.9.82 | 2026-12-28 | 6.41 신설 — 외부 이미지 판 올림(Prometheus 3.17.0, postgres-exporter 0.21.1, dcgm-exporter 4.5.2, MLflow 3.19.0·MCAP Viewer는 저장소에서 빌드): Critical 38 → 2. SRS 변경 없음(v0.9.58) | 검토안 |
| 0.9.83 | 2026-12-28 | 6.42 신설 — R30 대응: 이미지 점검 결과는 그 이미지·이번 실행의 보고서만 인정, 저장 목록 최신 응답만 반영, 좁은 화면 배치, Aging 기록 표현 정정. SRS 변경 없음(v0.9.58) | 검토안 |
| 0.9.84 | 2026-12-28 | 6.43 신설 — MCAP Viewer 실제 재생 확인(실제 CLOiD 녹화, 열기·재생·손 카메라 영상·콘솔 오류 0), 6.41 의 남은 확인 해소. 개발 서버 적용 대기 사항 정리 | 검토 요청 |
| 0.9.85 | 2026-12-28 | 6.44 신설 — R31 대응: 이미지 점검 요약은 입력을 읽기 전에 이력으로(실패한 재요약이 옛 PASS를 남기지 않음), Prometheus TSDB 이름 있는 볼륨과 옮기기 도구, 좁은 화면 메뉴·성공 조건 줄바꿈, 수치·고정 범위 정정 | 검토 요청 |
| 0.9.86 | 2026-12-28 | 6.44 보완 — API·PostgreSQL 이미지의 기반도 Digest 고정(저장소의 모든 이미지), 고정한 판으로 다시 빌드·점검해 결과가 같음 | 검토 요청 |
| 0.9.87 | 2026-12-28 | 6.45 신설 — R32 대응: Prometheus 데이터 옮기기의 진행 기록·이어 가기·읽기 전용 계획, 시뮬레이션 환경 제어의 명령별 답과 생존 판정. SRS v0.9.59(FR-MDE-011·012, NFR-MNT-010, TBC-019·020) | 검토 요청 |
| 0.9.88 | 2026-12-28 | 6.46 신설 — 카메라 영상 크기 사슬과 학습 선택지: QC 규칙 qc-v0.19 프레임 크기 검사, Task Profile 0.5·LeRobot 매핑 0.2, 추론 전처리, 학습 묶음의 영상 처리 기록, 실행기 0.4 선택지, 대시보드 학습 시작 양식. SRS v0.9.60(FR-QC-012, FR-RFM-015) | 검토 요청 |
| 0.9.89 | 2026-12-29 | 6.47 신설 — R33 대응: Prometheus 데이터 옮기기의 기록 대조·조회 실패 시 멈춤·시작 직후 끊김 이어 가기, MDE 판 확인, 개발 서버 반영 순서. SRS 변경 없음(NFR-MNT-010 근거 보강) | 검토 요청 |
| 0.9.90 | 2026-12-29 | 6.48 신설 — R33 후속: 설정 적용 실행 기록을 Job 시도·Episode 저장까지 잇는 수집 완료 근거(FR-MDE-012), 공식 인수 원장(TBC-019), 동시 실행 격리 계약(TBC-020), 요구사항 153행 구현 대조. 6.49 신설 — R34 대응: Prometheus 옮기기의 멈춘 시작 단계 재대조, Isaac 거울 heartbeat, QC 영상 크기 전수 검사(qc-v0.20), 환경 패널 답 수. SRS v0.9.61 | 검토 요청 |
| 0.9.91 | 2026-12-29 | 6.50 신설 — R35·R36 대응: 환경 명령 기록의 없음·누락·끊김 구분, 구성 Job으로 공정 장면을 띄우는 실행과 실제 Isaac Sim 확인, 결과 판정·등록 내용의 전송 전 고정(FR-MDE-012). SRS v0.9.62 | 검토 요청 |
| 0.9.92 | 2026-12-30 | 6.51 신설 — 구성 Job의 녹화·Episode 저장과 물체 위치 변형·seed 반영, R37 대응: 시도별 보고 수신 기록(Migration 0067), 형식이 잘못된 결과 처리, 취소 구분, 명령별 결과 화면(FR-MDE-012). SRS v0.9.63 | 검토 요청 |
| 0.9.93 | 2027-01-01 | 6.52 신설 — 조이스틱·작업영역 검토 반영: 로봇 작업영역과 조작 설정 기록(FR-ING-027), 정지 우선(FR-ING-020), 벡터 속도 상한, 설정 변경 뒤 재파지. SRS v0.9.64 | 검토 요청 |
| 0.9.94 | 2027-01-02 | 6.53 신설 — 작업평면 XY/Z 구현검증 자료 반영: 미설정 거절, 측정값 파일, 재진입 조건, 정지 재시도(FR-ING-027), 해제 입력 폐기(FR-ING-020). SRS v0.9.65 | 검토 요청 |
| 0.9.95 | 2027-01-02 | 6.54 신설 — SRS·SDP 전체 대조 검토 반영: 원본 보관 공간 확인·보관 내용 재대조·인정시간 hours-v0.3(FR-ING-015), 명령줄 접수의 NAS 규칙(FR-ING-023), 단위 nm(FR-QC-003), 로그아웃 화면 정리, 인수 집계의 문서별 ID, 추론 전처리 크기 확인(FR-RFM-015), 작업영역 경로 확인(FR-ING-020·027). SRS v0.9.66 | 검토 요청 |
| 0.9.96 | 2027-01-02 | 6.55 신설 — R45 검증 보고서 반영: 로그아웃·Project 전환 뒤 늦게 온 답 차단, 보관 원본 재검사 실패의 서버 격리(Migration 0069, hours-v0.4), 보관 목록 완전성, NAS와 보관 폴더의 결속, 추적표 재생성 (SRS v0.9.67) | 검토안 |
| 0.9.97 | 2027-01-02 | 6.56 신설 — 작업영역 가르치기: 양손 두 자세가 기본, 가르치는 동안 XR 컨트롤러 조작 허용 (SRS v0.9.68, FR-ING-027) | 검토안 |
| 0.9.98 | 2027-01-02 | 6.56 보강 — 조작자 Quest workspace와 로봇 Work area를 한 창에, 가르치는 동안 = 패널이 보이는 동안, Apply가 꺼진 이유 표시 | 검토안 |
| 0.9.57 | 2026-12-21 | R18 남은 사항(플랫폼 `09d317c`, MDE `4e95997`, docs/87), SRS v0.9.39 연계: 6.22.2 신설 — 정책 묶음·실제 EVAL·JUDGE 연결, validation 제외 규칙, 재생 능력 선언, 재시도 출처 id, 업그레이드 도구 설정 승인 | 검토안 |
| 0.9.56 | 2026-12-21 | R18 검토 반영(플랫폼 `d0d48ef`, docs/86), SRS v0.9.38 연계: 6.22 보강 — 실행기 설정 공유, validation 보조 입력 준비, 평가 상태, 비유한 손실 정지, 실제 ACT의 HTTP→Worker 연결 시험, 저장 사유 투영, 남은 인수 | 검토안 |
| 0.9.55 | 2026-12-21 | 6.22 신설 — P1-C 실제 학습기 연결(플랫폼 `490409c`·`a8c48db`, docs/85), SRS v0.9.37 연계: LeRobot ACT 학습기의 마스크 준수(표본 가중치·행동 묶음 패딩), validation 개루프 평가, 인수 결과, rdf-dev model-worker 설정 | 검토안 |
| 0.9.54 | 2026-12-21 | R17 검토 반영(플랫폼 `d182576`, MDE `b4d7cee`, docs/84), SRS v0.9.36 연계: 6.1 구현 기준 설명 갱신, 6.21 신설 — 원본 학습 경로 우선·재생/증강 병행의 개발 순서와 인수 Gate, 데이터 흐름 그림, 반복 출력·추종 지표·검수 오류 투영·NAS 오류·실행 출력 보존 | 검토안 |
| 0.9.53 | 2026-12-21 | R16 검토 반영(플랫폼 `603f5a3`, docs/83), 원본 기록 stage-in(`e299b36`, docs/80), 500 Hz 명령 기록(`648efba`, docs/81), 기록 재생 E2E(`48ef57a`, docs/82), SRS v0.9.35 연계: 6.20 기록·재생 행 갱신 — Runner 출력 신원 충돌·업로드 실패 전파·시도별 폴더, GPU 실행별 폴더·실행 기록, Job 응답 접근 권한 투영, 목록 cursor | 검토안 |
| 0.9.52 | 2026-12-21 | R15 검토 반영(플랫폼 `825e96e`, docs/78)·GPU 실행 대상(`4a8a02f`, docs/79), SRS v0.9.34 연계: 6.20 기록·재생 행 갱신 — Manifest µs 바깥쪽 시각 범위, Runner 출력 대응·구조화 오류 코드·스트리밍 업로드, Job 상세 접근 권한·목록 페이지, GPU 서버 선택·NAS 미러 | 검토안 |
| 0.9.51 | 2026-12-20 | 재생·증강 run별 출력 연결 원장(플랫폼 `afb99aa`, Migration 0060, docs/77), SRS v0.9.33 연계: 6.20 재생·증강 행 갱신 | 검토안 |
| 0.9.50 | 2026-12-20 | R14 검토 반영(플랫폼 `e900d25`, docs/76)·재생 화면(`84bd020`), SRS v0.9.32 연계: 6.20 상태 갱신 — 재개 재무장, 30·60 Hz 저장 경계, 재시도 출력 규칙, 수 비교, 파생 Episode·근거 미리 보기 화면 | 검토안 |
| 0.9.49 | 2026-12-20 | R13 검토 반영(플랫폼 `e570248`, docs/75), SRS v0.9.31 연계: 6.20 상태 갱신 — GUI 저장→접수 경계, 재생·증강 완료 근거·CoC 시각 상속·삭제 계보, 학습 마스크 흘려 쓰기, 모델 산출물 흘려 올리기 | 검토안 |
| 0.9.48 | 2026-12-20 | 6.20 진행 갱신: 학습 실행기 감싸개(트랙 AF, `aa35a03`), 기록 재생·증강 플랫폼 계약(트랙 AG, `5e26ee4`, Migration 0059) | 검토안 |
| 0.9.47 | 2026-12-20 | 원격조작 기록 제어(트랙 AE, 플랫폼 `a42cc6b`)와 RFM 학습·Isaac 재생·증강 계획, SRS v0.9.30 연계: 6.5 갱신, 6.20 추가, 아키텍처 그림 갱신 | 검토안 |
| 0.9.46 | 2026-12-18 | SRS v0.9.29 기준 진도 재평가(플랫폼 `8f26759`, docs/61): 1차년도 CORE 153개 전부 대조 — IMPLEMENTED 49·PARTIAL 93·없음 11·미대조 0. 6.19 추가 | 검토안 |
| 0.9.45 | 2026-12-18 | 후속 5: 센서·시나리오 등록 화면(0049), Stream–센서 다중 연결과 연결 센서 전체 보정 판정 qc-v0.17(0050), 카메라 보정 도구·보정 파일·센서 중지·재연결(0051), 보정 만료 감시·다중 Topic 센서, SRS v0.9.29 연계(6.18) | 검토안 |
| 0.9.44 | 2026-12-18 | 후속 4: 물리삭제 승인·Model Card 화면, Card로 평가 판정 실행, 판정에 Benchmark Card, 새 판정은 검토된 Card 필수(0045), 공개 Card 목록(6.17) | 검토안 |
| 0.9.43 | 2026-12-18 | 후속 3: Retention 화면·Model Card 화면, Model Card 검토·공개·철회와 직무 분리, 인과 근거 효과 크기(0044)(6.16) | 검토안 |
| 0.9.42 | 2026-12-18 | 후속 2: Release 고정 학습 가중치로 내보내기, TRAIN 실행 → Model Card·JUDGE 대조(0041), 인과 근거–Episode 일치(0042), Archive 예약·보존 물리삭제 요청(0043)(6.15) | 검토안 |
| 0.9.41 | 2026-12-18 | 후속: NAS 보관 위치 고정·인과 근거 기관 가시성·NAS ODD 갱신, Edge Case·짝 보고서 화면, Dataset Version의 Edge Case 학습 효과(Migration 0040), 복원 뒤 Preview·Release 진단, 대용량 Release Multipart, 모델 실행 Worker 기동(6.14) | 검토안 |
| 0.9.40 | 2026-12-17 | R8 반영과 N04~N12 개발(Migration 0033~0038), SRS v0.9.28 연계(6.13) | 검토안 |
| 0.9.39 | 2026-12-17 | R7 검토 반영과 N01~N03(승인 ODD Definition·판정 Snapshot, L2/L3 근거 결합, 일반 등록 멱등 키 — Migration 0031·0032), 실로봇 읽기 전용 점검(6.12), SRS v0.9.27 연계 | 검토안 |
| 0.9.38 | 2026-12-17 | R6 적용 기록(개발 스택 Migration 0030·에이전트 재시작)과 SRS v0.9.26 연계(6.11) | 검토안 |
| 1.0 | TBC | Use Case, 인력, Production 인프라, KPI 반영 | 기준선 예정 |

### 0.2 계획의 우선순위

1. 한 개의 Pilot Task로 **수집→검수→재현→생성→Release→RFM 평가**를 먼저 완성한다.
2. 원본 불변성과 데이터 계보를 기능 확장보다 먼저 확보한다.
3. MDE·Ontology·Edge Case Intelligence를 한성대의 독립 Work Package로 관리한다.
4. Kubernetes·Kafka·Graph DB 등은 측정된 병목이 있을 때 도입한다.
5. 공개 규격과 참여기관 비공개 데이터·파라미터를 Repository와 권한에서 분리한다.

---

## 1. 개발 목표와 성공 조건

### 1.1 개발 목표

- 실물 로봇, Teleoperation, Digital Twin, MDE 데이터를 동일 Episode Schema로 정규화
- 영상·센서·Event·Edge Case를 동기화해 검색·검수할 수 있는 Web Portal 제공
- Ontology 규칙과 다중 Detector를 이용해 Edge Case 후보 자동 추출
- 확정 Edge Case를 MDE에서 Replay하고 Parameter 변형 Episode 생성
- Dataset Release와 RFM 평가결과의 양방향 계보 확립
- 기관별 데이터 소유권·접근권한·반출·감사 요구 충족

### 1.2 Pilot 성공 조건

Pilot은 다음 End-to-End 시나리오가 모두 재현되면 성공으로 판정합니다.

```mermaid
flowchart LR
    A["Robot/Teleop Episode"] --> B["Upload·Checksum·QC"]
    B --> C["Portal 동기 재생"]
    C --> D["Edge 후보 자동 탐지"]
    D --> E["학생 검수·전문가 승인"]
    E --> F["MDE Scenario Replay"]
    F --> G["조건 변형·Recovery 수집"]
    G --> H["Dataset Release"]
    H --> I["RFM 평가"]
    I -. "실패 환류" .-> D
```

- Pilot Robot 1종 이상, Task 1종 이상, 실환경과 Teleoperation Source 포함
- 카메라 2개 이상과 Robot State/Action 및 접촉 관련 Sensor 1개 이상 정렬
- 승인된 Edge Case 1종 이상을 MDE에서 재현
- 원본 Edge Case로부터 Version·Seed가 기록된 파생 Episode 생성
- Dataset Release와 RFM 평가 또는 Dummy Evaluation의 계보 확인
- 타 기관 Restricted 데이터에 대한 접근차단 시험 통과

정량 수집량과 정확도 목표는 SRS의 `TBC-001`, `TBC-005`, `TBC-006` 결정 후 추가합니다.

---

## 2. 개발 범위와 Work Package

| WP | 명칭 | 주관 제안 | 주요 산출물 |
|---|---|---|---|
| SW-1 | Platform Foundation | 한성대 Platform Team | 인증, API, DB, Object Storage, Queue, 관측성 |
| SW-2 | Data Ingest & QC | 한성대 Data Team + Robot 기관 | Connector, Manifest, 변환, QC Rule, Timeline Index |
| SW-3 | Portal & Review Workflow | 한성대 Platform Team | Episode Explorer, Viewer, Edge 검수, Admin |
| SW-4 | Ontology & Edge Intelligence | 한성대 | Ontology, Rule, Detector, Score, 유사검색 |
| SW-5 | MDE & Generation Orchestration | 한성대 | MDE Adapter, Calibration, Replay, Perturbation |
| SW-6 | Digital Twin/Asset Integration | 모빌테크 협력 + 한성대 검수 | Asset Registry, USD/GLB, Semantic/Physics Metadata |
| SW-7 | Dataset & RFM Interface | 한성대 + RFM 기관 | LeRobot Export, Release Manifest, 평가 Feedback |
| SW-8 | DevSecOps & Operations | 운영기관 + 한성대 | CI/CD, Backup, Monitoring, 보안, Runbook |

### 2.1 한성대학교 책임 경계

| 한성대 책임 | 입력 | 출력/Hand-off |
|---|---|---|
| MDE | Simulation-ready Asset, 물성시험, Robot/Task 조건 | 접촉·변형 Ground Truth, Replay·Generation Episode |
| Ontology | 제조공정·Asset·Task·Failure 용어 | Versioned Term/Relation/Rule Package |
| Edge Intelligence | Episode, Event, Model Feedback | 후보·Evidence·Score·Scenario Package |
| Human Data Engine | Task/Safety Protocol, Teleoperation 환경 | Demonstration, Failure/Recovery, 검수이력 |
| Data Platform | 기관별 Connector·정책 | Catalog, Portal, Release, Audit, API |

모빌테크의 원천 Geometry·현장취득·3D Asset 제작과 RFM 기관의 모델 소유·학습 책임은 별도
Interface Control Document(ICD)로 고정합니다.

---

## 3. 개발 생명주기

### 3.1 적용 방식

연구개발 불확실성이 큰 MDE·Detector는 **실험 Track**, 데이터·권한·Portal은 **제품 Track**으로
분리하되 분기 Release에서 통합합니다.

| Track | 방식 | 완료 조건 |
|---|---|---|
| Product Track | 2주 Sprint, 요구사항·시험 중심 | SRS, 자동시험, 운영성, 인수기준 충족 |
| Research Track | Hypothesis–Experiment–Evidence | Dataset·Code·Parameter·결과 재현 가능 |
| Data Operations | 수집–QC–검수–Release 반복 | 품질·계보·권한·검수 SLA 충족 |

### 3.2 Phase Gate

| Gate | 진입 조건 | 주요 활동 | 종료 조건 |
|---|---|---|---|
| G0 착수 | 컨소시엄 R&R 초안 | Use Case·데이터·보안 Workshop | Pilot Charter 승인 |
| G1 요구사항 기준선 | SRS v0.9 | TBC 결정, 위험분석, Interface 합의 | SRS/SDP v1.0 승인 |
| G2 Architecture Baseline | SRS v1.0 | PoC, ADR, 용량·성능 Benchmark | Architecture·Schema v1 승인 |
| G3 MVP | Core 인프라 준비 | Ingest, DB, Viewer, 수동 검수 | AC-E2E-001·002 통과 |
| G4 Pilot | MVP 승인 | Detector, MDE Replay, Release | AC-E2E-003~006 통과 |
| G5 Consortium Integration | Pilot Report | 다기관·다로봇 Connector, 보안·확장 | 통합시험·보안시험 통과 |
| G6 Production Readiness | 실증 Dataset | 이중화, Backup, 운영이관 | PRR 승인 |
| G7 종료·이관 | KPI 결과 | 문서·교육·기술이전·Archive | 최종 인수 |

### 3.3 2주 Sprint 절차

1. Sprint Planning: SRS ID와 인수기준이 있는 항목만 착수
2. 설계: 필요한 경우 ADR/API/Schema 변경안 승인
3. 구현: Feature Branch 또는 짧은 Topic Branch 사용
4. 검토: 최소 1인 Code Review, Core/보안 변경은 2인 검토
5. 자동검증: Unit, Integration, Migration, Security Scan
6. Demo: 실제 또는 합성 Episode로 수직기능 시연
7. Retrospective: 결함·데이터 반려·운영 Metric을 다음 Sprint에 반영

---

## 4. 일정 계획

### 4.1 착수 후 12개월 개발 일정

| 기간 | 목표 | 주요 결과 |
|---|---|---|
| M0~M1 | 요구사항·Pilot 동결 | SRS/SDP v1.0, Pilot Charter, Data Contract, Threat Model |
| M1~M2 | Architecture·PoC | DB/Object Storage PoC, Episode Schema, Upload·재생 Spike |
| M2~M4 | Core MVP | 인증, Ingest API, QC, Catalog, Viewer, Audit |
| M4~M6 | Review MVP | Event Marker, 수동 Edge 등록, 학생·전문가 Workflow |
| M5~M8 | Edge Intelligence v1 | Ontology, Rule/희소성 Detector, Score, 유사검색 |
| M6~M9 | MDE 연계 v1 | Asset·Material Registry, Replay Job, Ground Truth 수집 |
| M8~M10 | Generation·Release | Parameter Sweep, 파생계보, LeRobot Export, Dataset Release |
| M10~M11 | RFM Feedback | Model Evaluation, 실패 Episode 환류, Dashboard |
| M11~M12 | Pilot 안정화 | 부하·보안·복구시험, 운영 Runbook, Pilot 인수 |

### 4.2 연차 계획과 정렬

수정연구개발계획서 표지에는 39개월, 기존 로드맵에는 43개월이 기재되어 있다. 아래 표의 Gate는 개발 순서를 나타낸다. 공식 연차 마감은 3차년도 종료일 정정을 포함한 협약·PMO 일정 확정 후 적용한다.

| 차년도 | 연구·개발 목표 | Software Release | 주요 Gate |
|---|---|---|---|
| 1차년도(9개월) | Pilot Use Case, Schema, MDE Prototype, Portal MVP | v0.1~v0.5 | G1~G3 |
| 2차년도 | Ontology·Detector 고도화, MDE Calibration, 다기관 연계 | v1.x | G4~G5 |
| 3차년도 | 다로봇·다공정 확장, Active Edge Mining, RFM Closed Loop | v2.x | Production Trial |
| 4차년도 | 실증, KPI 검증, 안정화, 기술이전·운영이관 | v3.x/LTS | G6~G7 |

### 4.3 주요 Milestone

| ID | Milestone | 목표 시점 | 증적 |
|---|---|---|---|
| MS-01 | Pilot Charter 승인 | M1 | 승인 회의록·TBC 결정표 |
| MS-02 | Episode Schema v1 | M2 | JSON Schema·Migration·Sample Package |
| MS-03 | Portal MVP | M4 | AC-E2E-001 시연·시험성적서 |
| MS-04 | Review Workflow | M6 | AC-E2E-002 시연·감사 Log |
| MS-05 | Edge Detector v1 | M8 | 평가 Dataset·Precision/Recall Report |
| MS-06 | MDE Replay v1 | M9 | Reproduction Report·Scenario Package |
| MS-07 | Dataset Release v1 | M10 | Manifest·Checksum·LeRobot Export |
| MS-08 | Pilot Closed Loop | M12 | AC-E2E 전체·Pilot 결과서 |

### 4.4 1차년도 학생 6명 파트별 일정

정규 수집은 2027-01-04에 시작한다. 방학(1~2월)에는 1인 주 20시간(수집 12시간), 학기 중에는 주 14시간(수집 8시간)으로 참여하고 시험 주간에는 수집하지 않는다.

| 기간 | 공통 | P1 수집·Edge | P2 QC·검수 | P3 플랫폼·운영 | P4 MDE·시뮬레이션 | P5 ODD·온톨로지 | P6 LeRobot·RFM |
|---|---|---|---|---|---|---|---|
| 2026-12 | 온보딩: 보안 서약, 계정, 안전교육, SILS 실습 | 채널·Topic 점검 | 검수 가이드 v0 | 개발 스택 실행 | SILS 키트 완주 | ODD·온톨로지 학습 | LeRobot 변환 실습 |
| 2027-01~02 | 방학 집중 수집 | 실측 20건 Bitrate·용량, Backfill, Calibration 실값 | Golden Set, Foxglove 실측 검수·동기 확인 | DB 서버·백업 가동, 복원 시험 | 트윈 Scene, MDE MCAP 스키마 대조 | 실패유형 목록, 태깅 규칙 v0 | 정책 Runner, 유효시간 집계 대조 |
| 2027-03~04 | 학기 수집 | 두 조 동시 운영 인수 | 검수자 일치도 측정 | Replication, 학생 배정 API | 2개 공정 Scene 검증 | 실패유형·좌표계 규격안 | Split 설계, Export 왕복시험·Release v0 |
| 2027-05~06 | 학기 수집, 기말 후 재개 | 1,000시간 증빙 배치 | 연차 품질 보고 | G3 증거 배치 추출 | 동일 Seed 재현 시험 | Edge 후보 초안·평가 | 베이스라인 RFM 평가, 연차 실적 집계 |

학생 산출물은 초안·후보이며 조교·전문가 승인 후 확정한다.

---

## 5. 조직·인력·RACI

### 5.1 최소 개발조직 기준안

| 역할 | 기준 투입 | 책임 |
|---|---:|---|
| Product Owner/PI | 0.3~0.5 FTE | 범위, 우선순위, 대외 Interface, 인수 |
| Technical Lead/Architect | 1 FTE | Architecture, SRS/ADR, 통합, 기술부채 |
| Backend/Data Engineer | 1~2 FTE | API, DB, Ingest, QC, Release |
| Frontend Engineer | 0.5~1 FTE | Portal, Timeline Viewer, Review UX |
| MDE/Simulation Engineer | 1~2 FTE | MDE, Calibration, Replay, Generation |
| Ontology/ML Engineer | 1 FTE | Ontology, Detector, Embedding, 평가 |
| DevOps/Security Engineer | 0.5 FTE | CI/CD, Infra, Monitoring, Backup, IAM |
| QA/Data Quality Engineer | 0.5~1 FTE | Test, 품질규칙, Release 검증 |
| 학생 유급 참여자 | 1차년도 6명/3개 조(2명씩) | Teleoperation, 1차 검수, 재현·복구 수집, 파트별 검토·시험(5.3). 2차년도 이후 로드맵 인원에 따라 파트별 증원 |

실제 인력은 기관별 예산과 역할분담 확정 후 조정하며, Core 역할의 단일인 의존성을 줄이기 위해
Architect–Backend, MDE–Ontology, DevOps–Data 간 교차 검토자를 지정합니다.

### 5.2 RACI

`R` 수행, `A` 최종책임, `C` 협의, `I` 공유

| 활동 | 한성대 | 모빌테크 | Robot 기관 | RFM 기관 | 수요/제조기관 |
|---|---:|---:|---:|---:|---:|
| Episode Schema·API | A/R | C | C | C | I |
| Geometry Twin·현장 Asset | C | A/R | I | I | C |
| Physics Metadata·MDE | A/R | C | C | I | C |
| Robot/Sensor Connector | C | I | A/R | I | C |
| Ontology·Edge Detector | A/R | C | C | C | C |
| Teleoperation 운영 | A/R | I | C | I | C |
| Dataset Release | A/R | C | C | C | C |
| RFM 학습·모델 평가 | C | I | C | A/R | C |
| 데이터 소유·반출 승인 | C | C | C | C | A/R |
| Production 운영 | R/TBC | C | C | C | A/TBC |

### 5.3 학생 6명 파트 배치

모든 학생은 Tele-op 수집과 다른 조 Episode의 교차검수를 공통으로 수행하고, 아키텍처 구성요소에 대응하는 파트 하나를 맡는다. 파트마다 부담당을 두어 한 사람에게만 의존하지 않게 한다.

| 파트 | 구성요소 | 담당 / 부담당 | 조 |
|---|---|---|---|
| P1 수집·Edge | Tele-op Station, Edge Gateway, MCAP·Manifest | S1 / S2 | A조 |
| P2 QC·검수 품질 | Ingest/QC Worker, Review Queue, Foxglove 검수 | S2 / S1 | B조 |
| P3 플랫폼·운영 | Backend API, PostgreSQL, Object Storage, Job Queue, 관측 | S3 / S6 | C조 |
| P4 MDE·시뮬레이션 | MDE Adapter/Worker, Isaac Sim, SILS/HILS | S4 / S5 | A조 |
| P5 ODD·온톨로지 | ODD 평가, Edge Detector(후보) | S5 / S4 | B조 |
| P6 LeRobot·RFM | Dataset Builder, LeRobot 평가 | S6 / S3 | C조 |

- 조마다 로봇 채널 2개를 운영하고, 교차검수는 A조 → B조 → C조 → A조 순으로 배정한다.
- Safety 당번과 주간 Reporter는 6명이 주 단위로 번갈아 맡는다.
- 산정: 6명 × (방학 주 12시간, 학기 주 8시간 수집) × QC 통과율 80 %로 2027-06 말 누적 약 1,035 유효시간(목표 대비 +3.5 %).

---

## 6. Software Architecture 개발계획

### 6.1 기준 서비스 구성

```mermaid
flowchart TB
    WEB["Portal Web"] --> API["API Gateway / Backend"]
    API --> AUTH["OIDC IdP"]
    API --> PG["PostgreSQL + pgvector"]
    API --> S3["S3 Object Storage"]
    API --> Q["Job Queue"]
    Q --> ING["Ingest/QC Worker"]
    Q --> EDGE["Edge Detector Worker"]
    Q --> MDE["MDE Adapter/Worker"]
    Q --> REL["Dataset Builder"]
    ING --> PG
    ING --> S3
    EDGE --> PG
    EDGE --> S3
    MDE --> S3
    MDE --> PG
    REL --> S3
    REL --> PG
    OBS["Log·Metric·Trace"] --- API
    OBS --- ING
    OBS --- EDGE
    OBS --- MDE
```

위 그림은 **목표 구성**이다. 구현 기준(2026-12-28)과 다른 점: Job 큐는 별도 Queue가 아니라 PostgreSQL `job` 표(`FOR UPDATE SKIP LOCKED`, ADR-0004)이고, Worker Job은 CHECKSUM·QC(`qc-v0.18`)·PREVIEW(대표 프레임 + 신호 요약) 세 가지다. 모델 실행(TRAIN·EVAL·JUDGE)은 별도 model-worker가 모델 실행 원장으로 받는다(실제 학습기 연결은 다음, 6.21 P1-C). MDE는 Queue Worker가 아니라 MDE Job 원장(Package·Job·run 출력 원장, Migration 0060까지)을 가져가는 외부 실행기다 — Runner(`tools/mde_job_runner.py`)가 원본을 내려받아 GPU 실행 대상(`tools/gpu_target.py`)에서 MDE 명령을 돌리고 파생 Episode를 등록·연결·보고한다. Edge Detector Worker·Dataset Builder Job은 없다 — Dataset Release는 API 요청 안에서 만들고, LeRobot 변환(`rdf-lerobot`)과 판정(`rdf-judge`)은 오프라인 CLI다. 구현 기준 실행 구조도는 플랫폼 저장소 `docs/assets/platform-runtime-architecture.svg`(2026-12-28 갱신: Keycloak · Grafana · Prometheus · exporter · MLflow · MCAP Viewer 판, PostgreSQL 이미지, 이미지 취약점 점검 도구 표시, docs/01 3.3)이고, 데이터 흐름과 개발 순서는 6.21.

#### 한성대 CLOiD Pilot 구현과 검증 순서

![한성대 CLOiD 데이터 생산 및 RFM 검증 아키텍처](hsu-cloid-architecture.svg)

| 단계 | 구현 및 인수 증거 |
|---|---|
| 수집·검수 | CLOiD Topic·타입·시간 기준을 승인한다. 종이컵 파지 실측 MCAP을 등록하고 Checksum 및 Foxglove 재생을 확인한다. |
| 분류·증강 | ODD 구간 판정과 실패 이벤트에 증거 시각을 연결한다. MDE에서 원본을 재현하고 승인된 조건으로 증강하며 원본과 파생본의 계보를 확인한다. |
| 변환·평가 | LeRobot Release에서 원본 ID를 역추적하고 원본·파생본의 Split 일치를 검사한다. 호환 모델 2개 이상을 대상으로 실측 학습군과 실측·증강 학습군을 동일한 실물 프로토콜에서 비교한다. |
| 결과 환류 | 모델별 평가 조건·시도 수·성공 수·실패 이벤트를 기록하고, 실패 MCAP을 후속 재현·수집 대상으로 연결한다. |

실로봇 데이터 경로(2026-12-14 점검, Profile `cloid-v1-papercup-0.3`): 로봇 명령은 MDE의 CLOiD mediator만 보내고, 데이터팩토리는 **구독·기록만** 한다. MDE 시연 화면은 대시보드와 같은 화면 규칙을 쓰고, 대시보드로 가는 링크만 둔다(제어 경로는 공유하지 않는다).

```mermaid
flowchart LR
    OP["작업자<br/>MDE 시연 화면·XR"] --> MED["MDE CLOiD mediator (R10)<br/>안전 규칙·모드 전환"]
    MED -->|"/motion_bridge/command"| ROB["CLOiD 로봇 컨테이너<br/>허리·목·팔·손"]
    ROB -->|"joint_states·카메라·/motion_bridge/status"| REC["수집 PC · 제어 화면의 녹화 칸<br/>ros2 bag(MCAP, 구독만) · 단계 표시 · 손실 검사"]
    MED -->|"/mde/mode · /mde/state"| REC
    REC --> INT["접수 도구<br/>원본 보관·SHA-256 → 등록·업로드"]
    INT --> PLT["플랫폼<br/>QC · 속성 세 종류(근거·QC·ODD) · CoC · 검토 · Release"]
    PLT -.->|"링크만"| OP
    PLT --> EXP["LeRobot 변환<br/>승인 Manifest · 매핑 Version · Frame별 CoC"]
    EXP --> RUN["모델 실행 원장<br/>TRAIN(학습·파인튜닝) → Model Card → EVAL → JUDGE"]
    RUN -.->|"판정·실패 구간"| PLT
```

2026-12-22 기준: 기록은 수집 PC 제어 화면의 녹화 칸이 한다(6.24.1, 6.24.3). 녹화 칸은 로봇에서 받기만 하고, 저장하면 같은 접수 도구로 넘긴다. Profile은 `cloid-v1-papercup-0.4`(Task `papercup-grasp@0.3`, Topic 24개는 0.3과 같음), QC Ruleset은 `qc-v0.18`이다.

2026-12-24 기준: 이 경로로 기록한 실측 Episode로 Release 뒤의 변환·학습·파인튜닝·평가·판정까지 한 번 돌았다(6.26). 그림의 변환·모델 실행 단계가 그것이다.

첫 실기 기록 전 확인할 것: 로봇 컨테이너 안에서 `/mde/*`·`/motion_bridge/*` Topic이 보이는지, 개발 스택 Migration 0010~0018 적용과 QC Worker 재빌드(`qc-v0.11`), Data Steward 계정. 로봇 주소·계정은 저장소 문서에 적지 않는다.

2026-12-11 기준 플랫폼 API 142건, 수집 QC 39건, 수집 Client(rdf-pack) 23건, LeRobot 변환 14건, 현장 도구 22건, 판정 도구(rdf-judge) 6건의 자동 시험을 통과했다. 통합시험에는 대용량 Checksum, QC Job 결과 저장, 기관별 조회, 운영 지표 API, Soft Delete, 업로드 재실행과 업로드 후 정정(이력 보존)이 포함된다. 같은 날 공유 개발 DB와 분리한 임시 스택에서 실로봇과 같은 형식(실제 시각, CLOiD Profile의 Topic 20개·카메라 6대)의 기록을 아래 현장 순서로 처리해 QC VALID와 Preview 6장을 확인했다. 실물 임계값 검증, Foxglove 동기 재생, 변환 왕복시험, 모델 비교와 안전 검토는 Pilot 인수 단계에서 별도 증거로 확인한다.

실측 수집 현장은 다음 순서로 운영하며(SRS AC-PIL-001), 각 단계는 실패하면 멈추고 고칠 방법을 보여 준다.

| 단계 | 도구 | 확인 내용 |
|---|---|---|
| 시작 전 | 수집 PC 점검 스크립트 (읽기 전용) | 개발 스택 Migration·QC 버전이 저장소와 같은지, 로봇·Task 기준정보, 수집자와 정정 담당 계정, 원본 보관소 쓰기, 저장 여유, 시간 동기 |
| 기록 중 | 로봇 컨테이너 안 기록 점검 (구독만) | Topic별 수신 주기·`header.stamp` 지연 p95·끊김, 비상정지·모터 상태 (SRS FR-ING-014) |
| 에피소드마다 | 접수 도구 | 정상 종료 확인 → 원본 보관·SHA-256 대조 → 현장 점검 → 등록·검증 → 업로드. 다시 실행해도 중복 등록 없음 (SRS FR-ING-015·016) |
| 세션 끝 | 세션 정리표 | Episode별 보관·업로드·처리 상태·품질과 FAIL·WARN Rule, 남은 일. 시험 증거로 보관 |

#### 6대 공정 확장과 성과 인수

| 단계 | 계획과 인수 기준 |
|---|---|
| 1차 | 공정군·Task·ODD 및 자산 인수규격을 승인한다. 우선 트윈 2개를 연계해 기준 시나리오를 실행하고, Tele-op 유효시간 1,000시간의 증빙 계약을 점검한다. |
| 2차 | 트윈 누계 4개, 유효시간 누계 3,000시간. MDE 물성 보정, 접촉력·잔류변형 비교, 체크포인트와 미학습조건 평가를 연결한다. |
| 3차 | 트윈 누계 6개, 유효시간 누계 6,000시간. Sim–HILS–Real, 복구 분기, 데이터 검수, LeRobot Release 계보 및 검증 근거를 확인한다. |
| 4차 | 트윈 기준 버전 동결·이관, 유효시간 누계 7,000시간. 실패 재현부터 실물 성공률 재측정까지 대표 폐루프 1회 이상과 전문가 입회 지표를 확인한다. |

2026-12-23 현재 6개 공정 모두 잠정 Isaac Sim 환경(배치·초기 상태·성공 판정)이 있다(6.25). 공칭 치수의 강체 장면이며, 위 표의 「트윈 연계」 인수는 공정 셀 치수와 대상물 실측값이 들어온 뒤(SRS TBC-017)에 본다.

현행 FastAPI 웹 화면은 수집·QC와 Episode 조회를 지원한다. PostgreSQL Job 기반 Worker가 대용량 Checksum과 MCAP·Parquet QC를 처리한다. 공정별 센서 정합 검수, OIDC, ODD 저장/API, MDE·LeRobot·RFM 연결은 단계별 인수로 검증한다. 운영 통계와 오프라인 KPI 검토 계산은 각각 운영 점검과 산식 검토에 사용한다. 과제 보고는 합의된 집계 정의, 시도 목록과 원본 증거를 보존한다.

### 6.2 기술선정 기준

| 영역 | 초기 기준안 | 확장 판단 기준 |
|---|---|---|
| Web | FastAPI 기반 운영 웹 | Portal 확장 시 조직 표준과 인력역량 |
| API | FastAPI | OpenAPI·Python Robot/ML 생태계 |
| Metadata | PostgreSQL | Transaction, JSONB, 권한, Migration |
| 유사검색 | pgvector | 데이터·Latency Benchmark 후 별도 Vector DB 검토 |
| Object | S3 호환 Storage | 용량·복제·지원정책에 따라 제품 확정 |
| Queue | Redis 기반 Queue | 지속 Event량과 재처리 요구 시 NATS/Kafka 검토 |
| Annotation | Portal 내 Review + 필요시 Label Studio 연동 | 복합 영상 Annotation 규모 증가 시 |
| Model Registry | MLflow 또는 동등 제품 | 컨소시엄 MLOps 표준 확정 시 |
| 배포 | Docker Compose/VM | HA·수평확장 요구 확인 시 Kubernetes 전환 |

### 6.3 Architecture Decision Record

다음 결정은 `ADR-xxxx-title.md`로 기록합니다.

- Metadata와 Payload 분리 원칙
- Episode ID와 Version 체계
- Object Storage 제품·배치 방식
- Graph DB 도입 또는 보류
- Queue·Workflow Engine 선택
- Timeline Streaming 방식
- Dataset Format과 확장 Field
- Multi-tenancy와 권한 모델
- MDE 실행 Resource Scheduler

ADR에는 Context, Decision, Alternative, Consequence, Security/Data Impact, 승인자를 포함합니다.

### 6.4 CoC 구간과 PARC Judge (시스템 핵심)

데이터팩토리의 핵심 산출물은 **CoC 구간**이다. CoC 구간은 결정 시점을 구간으로 바꿔, Episode의 모든 순간에 "무엇을 왜 했는지"를 붙인 라벨이다. 이 구간 하나가 네 곳에 같이 쓰인다.
- ROS Topic 시간축 (관절·명령·카메라)
- LeRobot 학습 Frame 라벨
- 대시보드 디버깅·진행 현황
- RFM 평가

PARC Judge는 이 구간 위에서 PARC RFM, 참여기업 RFM, 공개 RFM을 같은 Benchmark Card로 판정한다. 참고한 것은 NVIDIA Alpamayo의 dense CoC 라벨링과, 사람이 보정한 평가·보상 모델 AlpaJudge다. 판정식은 종이컵 파지·MDE 과제에 맞게 PARC가 새로 정했다 (SRS FR-ING-018, FR-REL-009, FR-RFM-004~012).

평가 Loop는 NVIDIA AlpaSim의 closed loop 구조를 벤치마킹해 **PARC Loop**로 정리했다.
- 교체 모듈: 시나리오, 렌더러, 정책, 제어기, 물리(MDE), 외란, 기록기
- 교환 값: 카메라·fps, 정책 지연, Action Chunk, 제어 주기 등
- 정책만 바꿔 끼우면 Loop 지문이 같고, 다른 조건이 하나라도 바뀌면 다른 벤치마크가 된다.
- 증거 수준(Open-loop, Sim, HILS, 실로봇)은 제어기·물리 모듈이 정한다.
- 시뮬레이션 기록기가 Rollout마다 CoC 구간을 자동으로 만들어 판정이 바로 이어진다.
- AlpaGym의 Reward 단계에 해당하는 CoC 보상은 계산·기록까지 한다. RL 학습은 학습 저장소에서 2차년도에 검토한다.

![CoC 구간과 PARC Judge — RFM 평가 구조](parc-judge-architecture.svg)

| 판정 단계 | 내용 |
|---|---|
| J0 계약 Gate | Benchmark Card 일치(본문에서 id 재계산), 학습∩시험 Episode·원천 뿌리 없음(승인 Release Manifest에서 얻음, 미해결이면 INVALID), Model Card(License·checkpoint SHA-256·학습 계보), 시뮬레이션 프로토콜 hash 필수, 읽을 수 없는 입력. 어긋나면 INVALID |
| J1 CoC 정렬 | 기준 단계 순서 대비 도달 깊이, 첫 실패 구간·유형, 회복 성공. 덮은 비율 기준 미만이면 판정하지 않음 |
| J2 구간 행동 충실도 | Open-loop에서 CoC 유형별 행동 오차와 결정 경계 오차 |
| J3 물리 결과 | Sim·실로봇에서 변형 없는 성공, 접촉력, 미끄러짐 (MDE-Bench 지표). 위반이 난 구간에 붙인다. 기록이 없으면 미측정이고 성공으로 채우지 않는다(측정·전체·누락 수, 미측정이 있으면 INCONCLUSIVE) |
| J4 추론·행동 일치 | 언어·Subtask 출력 모델만. 예측 순서 vs 실제 CoC 사슬, 주장 검증. VLM 채점은 보조 |
| J5 안전 Gate | 비상정지·충돌·개입 구간이 있으면 합격 불가. CoC 덮은 비율과 무관하게 모든 Rollout에 먼저 적용 |
| H 사람 보정 | 학생·전문가 구간 Rubric 검수. 일치도 기준 이상일 때만 자동 판정을 단독으로 사용 |

| 단계 | 개발 내용 | 시기 | 상태 |
|---|---|---|---|
| P0 | CoC 구간 설명 저장(Migration 0016), 대시보드 CoC 타임라인(덮은 비율·빈 구간·결정 시점), LeRobot Frame별 `coc.index`·구간 표, 정정 | 2026-12 | 완료 |
| P1 | PARC Loop 구성·지문, Benchmark·Model Card, 판정 CLI의 J0·J1·J3·J5, 시뮬레이션 결과 → CoC 자동 구간, CoC 보상. 기존 Sim 평가 결과(ACT 기준선 192 Rollout)에서 변형이 난 구간 분포까지 산출 확인. 2026-12-13 판정 신뢰성 보강(`parc-judge/0.3`, 6.6), 2026-12-14 입력 계약 강화(`parc-judge/0.4`: 형 변환 거부, 프로토콜 본문 재hash, 학습 Manifest hash 확인) | 2026-12 | 오프라인 계산 구현. 실모델 실행 연동·등록 DB/API는 P4 |
| P1b | J2 (Open-loop 행동 오차): CoC 유형별 오차표, 결정 경계 지연, 계약 Gate (`rdf-judge openloop`, `parc-j2/0.3`: Release hash 고정·파일별 SHA-256·trace 1:1, 원천 뿌리 누설) | 2026-12 | 오프라인 계산 구현 |
| P2 | 학습 저장소 평가 스크립트가 PARC Loop 구성을 읽고 지문을 결과에 남기기, Seed 묶음 bootstrap 신뢰구간 | M2 Pilot | 계획 |
| P3 | 사람 보정(학생 검수 화면), J4 | 1차년도 하반기 | 계획 |
| P4 | 실로봇 Rollout 수집, 판정 DB·API·대시보드 Judge 화면, 참여기업 모델 on-prem 평가 | 2차년도 | 계획 |

판정 결과는 실패 구간을 Edge Case 후보로 넘긴다. 후보는 MDE 재현과 새 수집을 거쳐 다음 Release와 재학습으로 돌아간다. 과제 KPI(실성공률 향상, 실패 재현, 회복·Edge 커버리지, 제3자 재현)의 근거도 같은 Scorecard에서 낸다. 상세 설계는 저장소 `docs/21-coc-and-parc-judge.md`에 있다.

---

### 6.5 실로봇 없는 시뮬레이션 XR 원격조작 (FR-ING-020)

실로봇이 없거나 로봇 시간을 얻지 못할 때도 조작 데이터를 모을 수 있게 한다. 조작자는 Meta Quest로 시뮬레이션 로봇을 실시간 조작하고, 기록은 **실로봇과 같은 데이터 경로**로 들어간다. 같은 수집 Profile Topic을 쓰고, 같은 접수·보관·QC·LeRobot 변환을 거친다. 구분은 source_type ISAAC_SIM, 시뮬레이션 시계, 시나리오, 세션 파일로 한다.

![시뮬레이션 XR 원격조작 — 실시간 제어 루프와 같은 데이터 경로](sim-xr-teleop-architecture.svg)

| 구성 | 내용 | 상태 |
|---|---|---|
| 조작 화면 | Quest 브라우저 WebXR 페이지. 컨트롤러 자세·버튼을 72~90 Hz로 보내고, 로봇 팔 골격을 1인칭으로 그린다. USB `adb reverse`로 localhost에 접속한다(보안 컨텍스트, 다른 PC에는 열지 않음) | 구현 (헤드셋 첫 시험 전) |
| 제어 코어 | 100 Hz 루프다. Grip을 누르는 동안만 움직인다(deadman·clutch). URDF 사슬 감쇠 최소제곱 IK, 관절 한계·속도 제한을 적용한다. 입력 150 ms 끊김 시 명령을 유지하고, 정지 버튼과 로봇 E-STOP은 잠근다. 두 모드가 같은 코드를 쓴다 | 구현·시험 12개 |
| 키트 모드 | GPU·ROS 없이 운동학 시뮬레이터를 돌리며 Profile Topic MCAP을 직접 기록한다(경로 연습, 실습 Project 전용) | 분리 스택에서 QC VALID, LeRobot 변환 확인 |
| 트윈 모드 | ROS 2 노드가 실로봇과 같은 명령 Topic을 내고, Isaac Sim CLOiD 트윈을 rosbag2로 기록한다. 시뮬레이션 시계가 없으면 시작하지 않는다 | Humble 가짜 시뮬레이터로 확인, 트윈은 GPU 시간 확보 후 |
| 접수·모니터링 | 에피소드 접수 도구의 시뮬레이션 모드(시작 시각·시나리오 필수), 대시보드 Live에 조작 상태(조작 중인 팔, 입력 지연, 왕복 지연, IK 오차) 표시 | 구현 |
| 기록 제어 (FR-ING-026) | `xr_record.py` 상태 기계 ARMED → RECORDING ⇄ PAUSED → STOPPED → SAVED/DISCARDED. 일시 정지 = 입력 무시 + CoC IDLE, 단계 버튼 = CoC stage 구간, 저장 시 결과·메모. 보조자 화면 `/control.html`(명령만). 저장 뒤 받은 편지함으로 이동, 접수 에이전트가 시뮬레이션 기록을 ISAAC_SIM으로 접수 | 구현·시험 8개 (2026-12-20) |

| 단계 | 내용 | 시기 |
|---|---|---|
| S0 | 키트 모드, 제어 코어, 접수, Live 표시 | 완료 (2026-12-12) |
| S1 | 실제 Quest 첫 시험: 왕복 지연(NFR-PERF-008), 버튼 배치, 학생 실습 순서 | 헤드셋 확보 시 |
| S2 | 공급사 URDF 기반 트윈 설정, Isaac Sim 트윈 Controller 연결, 시나리오별 반복 수집 | GPU 시간 확보 후 |
| S1a | 기록 제어·단계 표시·보조자 화면·Save data 접수(트랙 AE) | 완료 (2026-12-20) |
| S3 | 트윈 카메라를 헤드셋으로 스트리밍, 시뮬레이션·실측 데이터 비교(#27 실측–가상 차이) | 2차년도 |

---

### 6.6 판정 신뢰성 우선 개발 (2026-12-13 정밀 검토 반영)

현재 단계의 가장 큰 위험은 기능의 개수가 아니라 **판정의 신뢰성**이다. 기능이 없어 '미지원'으로 표시하는 것보다, 잘못된 데이터를 PASS로 처리하는 것이 더 나쁘다. 그래서 다음 세 Gate를 Phase Gate(3.2)와 별도로 둔다. 현재 플랫폼은 개발·시연과 제한된 내부 실험에 쓸 수 있는 수준이다. 공식 데이터 품질 인증이나 모델 성능 비교 결과의 승인에 쓰려면 V2·V3를 먼저 통과해야 한다.

| Gate | 내용 | 종료 조건 | 상태 (2026-12-14 KST) |
|---|---|---|---|
| V1 잘못된 PASS 제거 | 안전 Gate(coverage 무관), 결측 결과(미측정), 명령 값 내용, Split·계보(작업자·원천 필수, 원천 뿌리 누설), 시간축 원점, 권한 응답 | 정밀 검토의 반례가 모두 기대값 회귀로 바뀌고 기본 시험 진입점(`make test`·`test-it`)에 포함. 수정 이전 Dataset Version은 읽기 전용 진단(`make diagnose-release`)으로 약화 정책·Split 누설·Manifest 키 충돌 0건 확인, RELEASED는 철회·새 Version | 소프트웨어 반례 해소, 진단 도구 구현(개발 DB 0건). 2026-12-14 추가 검토 반례(MDE 입력 형 변환, 계보 순환·33단계, 다른 Project 조상 노출, float32 넘침, 채널 타입 혼재, 10 ms E-STOP, 표본 검사, SIM 시계 면제·기록 시각 역행, 재생 원점)도 회귀 시험으로 해소. 2026-12-14 Git·SRS·SDP 추가점검: float32 범위 밖 값은 QC에서 non-finite로 거부(`qc-v0.11`), 단일 셀 MVP(v0.8.14)는 손상 원본의 격리를 수리·새 검사 없이 재시도로 풀지 않고(최신 검사 FAIL이면 학습 판정 FAIL), 원본 복사 전에 예약 공간을 확인한다. 같은 날 현재 Git 검증: 같은 Rollout을 반복 입력해 신뢰구간을 좁히는 것을 J0에서 거부(`parc-judge/0.5`), 정본 Episode Manifest가 볼 수 없는 조상을 가리키면 403, 신호 요약은 fence된 완료가 채택한 시도의 객체만 조회, 관절 이름·상태 값도 전수 검사(`qc-v0.12`). DB 복합 FK로 다른 Project parent 거부(Migration 0018, 개발 DB 사본 리허설 통과). 운영·공유 DB 진단과 Migration 0010~0018 적용은 사용자 |
| V2 실측 Episode 1건 전 과정 | ROS 2 → MCAP → QC → 승인 Release → LeRobot → 실제 모델 평가(외부 Runner) → 실패 CoC 구간 재생 | 같은 Episode ID·hash로 전 단계가 이어지고, 실패 구간에서 원본 Topic으로 이동 | 일부: 승인 Release → LeRobot CLI → trace 대조 통합시험 통과(합성 MCAP, `make test-lerobot-it`). 실측 Episode·실제 모델 실행은 계획 |
| V3 반복·복구 재현 | 같은 입력의 재실행, Job 재시도, 백업 복원 후 재실행 | 시간축, Manifest·Scorecard hash, 권한 결과가 동일 | 계획 (Scorecard 결정성 시험만 있음) |

신뢰 경계는 다음과 같다. 판정에 쓰는 값은 모두 **고정된 입력**(hash로 확인한 Manifest·Release, 버전이 붙은 규칙)에서 나오고, 사용자가 적은 값(뿌리 ID, 성공 여부 기본값)은 판정 근거가 되지 않는다.

```mermaid
flowchart LR
    R["ROS 2 수집<br/>clock source·quality·offset"] --> M["MCAP + Manifest<br/>예약 경로·SHA-256·VersionId"]
    M --> Q["QC qc-v0.13<br/>명령 내용·관절 이름·상태 값 전수·CLOCK·LOG-TIME<br/>signals-v0.4 원점·추종 오차"]
    Q --> D["승인 Release<br/>rdf-dataset-release/0.3<br/>operator·source 필수, rdf-lineage/1 뿌리"]
    D --> L["LeRobot Export<br/>trace: parent·root"]
    D --> LN["rdf-judge lineage<br/>Manifest hash 확인 → Episode·뿌리"]
    L --> T["외부 학습·평가 Runner<br/>(checkpoint·image·protocol hash)"]
    LN --> J0["J0 계약 Gate<br/>Card·계보·프로토콜·입력 형식"]
    T --> J0
    J0 --> J5["J5 안전 Gate<br/>모든 Rollout 먼저"]
    J5 --> J13["J1·J2·J3<br/>CoC 정렬·행동 오차·물리 결과(미측정 구분)"]
    J13 --> S["Scorecard<br/>PASS·FAIL·INCONCLUSIVE·INVALID<br/>measured/missing"]
    S --> E["실패 CoC 구간 → Episode 재생 → Edge 후보"]
    E -.-> R
```

판정 결과는 네 가지로 구분한다: INVALID(계약 위반, 판정 안 함), FAIL(안전 또는 기준 미달), INCONCLUSIVE(미측정·표본 부족), PASS. 실행 성공(Job SUCCEEDED)과 판정 PASS는 다른 것이다.

DB 확장(설계안, 미적용): 기존 Migration 0001~0018 위에 새 Migration으로 `model_card`·`benchmark_card`(불변 revision, 평가 Dataset Version 참조), `model_run`(Runner image·환경·Seed, 시도별), `judge_run`(입력 digest·판정 버전·verdict·측정/전체 수), `judge_interval_score`(결측은 NULL+사유), `judge_human_review`(append-only), `evidence_object`(SHA-256·VersionId), `clock_epoch`·`clock_mapping`(epoch·anchor·유효구간·불확실성)을 둔다. 프로젝트 범위 복합 키로 다른 프로젝트의 모델·Dataset·Episode 혼합을 막는다. 객체 업로드와 DB 확정은 원자적이지 않으므로 Job → 임시 객체 → checksum·VersionId 확인 → DB 확정 순서와 고아 객체 정리를 함께 설계한다.

### 6.7 통합 상태와 남은 과제 (2026-12-14 추가점검)

| 항목 | 상태 | 다음 |
|---|---|---|
| 수정의 기준 브랜치 반영(A-01) | 수정 브랜치(PR #2)에 기준 브랜치 최신(학생 포털 이관)을 병합하고 전체 시험 통과(API 171, 통합 79, QC 70, 수집 Client 23, 판정 70, 도구 48, LeRobot 26, 실사용자 권한 화면 점검) | 기준 브랜치 병합은 검토자 결정 |
| 판정 반례(F-01~F-06) | 저협·결측·같은 뿌리·빈 group_by·빈/NaN 명령·float32 넘침 모두 거부 또는 미측정으로 회귀 | — |
| 단일 셀 MVP 저장 무결성(M-01·M-02) | v0.8.14 수정, 시험 4건 추가(수정 전 실패) | 복구 actor·사유 기록, 복구와 검수 경합 |
| 요구 추적(T-01·G-01) | 추출기가 목표·성공 기준을 본문에 보존, 정본 대비 본문 불일치 0. 시험이 직접 인용하는 요구를 연결해 근거 16 → 40 → 47개(2026-12-15: Save data, Split 근거, ODD 분류 FR-ODD-001·007·008·014; 모두 PARTIAL/NOT_RUN). 시험이 인용하는 요구 중 근거 없는 것 0개 | 나머지 266개 NOT_ASSESSED — 1차년도 일괄 평가 필요 |
| 개발 DB 갱신 리허설 | 개발 DB 사본(0009)에 0010~0018 적용: 0018 사전 확인 0건, 행 수 동일, amcheck 오류 없음, 새 API로 기존 Episode 읽기. QC `qc-v0.12`는 기록 5분 기준 0.44 → 1.36 s | 실제 적용·재빌드는 담당자. 적용 뒤 PREVIEW·QC 다시 넣기 |
| 현재 Git 검증 N-01~N-05 | Judge Rollout ID 유일성, 정본 Manifest 참조 권한, 신호 게시 시도 고정, QC 이름·상태 전수 — 새 시험은 모두 수정 전 코드에서 실패, 검토의 재현 스크립트도 기대값 | Worker 재빌드 후 QC 시간 증가 관찰. Judge 0.5 이하 Benchmark Card는 0.6으로 재작성 |
| 성능(O-01~O-03) | 세션 목록 한 연결(단일 셀 MVP v0.8.15), 추적표 hash 1회, 허용 이름 집합 1회 — 결과 동일 | 함수 단위 측정이며 성능 인수(NFR-PERF)가 아님. 10만 Episode 규모는 SQL 단계 필터·keyset |
| 다중 사용자·예약/제어권(C-01·G-03) | 미구현 (화면은 읽기 범위 선택만) | 서버 lease·quota·분산 fence 후 화면. 여러 사용자에게 장비 제어를 열기 전 필수 |
| 시간축 seek·모델 실행 → Episode(C-02) | Judge 실패 구간 → `/dashboard/?episode=&t=` 작업대 바로가기, 잘못된 시각은 판정 불가·화면 경고 | 모델 실행·판정 결과 서버 저장과 Edge 후보 환류(G-06) |
| 최종 Git 검증 G-01~G-13 | 반영 9건: 신호 요약 입력·출력 고정과 상태 표시, 이전 요약 미게시(`rdf-signals/2`), 기대 hash 없는 계보는 미확인(`parc-judge/0.6`), 단일 셀 MVP 순위는 고정 Release 분할만(v0.8.16), 표본 검사 WARNING(`qc-v0.13`), 실행 기록 분리, 시험 순서 독립, Rollout 시각 경계. 새 시험은 모두 수정 전 코드에서 실패 | 미반영 4건은 실측·운영 인수와 다음 개발: 실측 1건 전 과정(V2), 모델·판정 실행 DB와 환류, 다중 장비 제어권, 운영 이관·복원 |
| 요구 추적 실행 근거(G-10) | 근거 행의 "자동 시험 PASS"는 시험한 commit과 실행 기록(`docs/traceability/test-runs.md`: 명령·환경·묶음별 결과)을 가리키고, 공식 인수 전이라 검증 상태는 NOT_RUN 유지 | 요구별 공식 인수 시험과 원시 결과 보관 |
| Episode 상세 카메라 재생(2026-12-15) | PREVIEW Job이 카메라마다 재생용 프레임 묶음(`filmstrip-v0.1`, 초당 최대 4장·폭 384px)과 색인을 신호 요약과 같은 고정 규칙으로 게시. 작업대에서 재생·구간 리플레이가 CoC 커서·신호를 움직이고, 구간을 누르면 그 프레임으로 이동 | 반사실 실험 묶음의 조건별 나란히 재생(6.8 C2~C3) |
| ODD 자동 분류(2026-12-15, `odd-v0.1`) | 저장된 Episode를 9개 차원·23개 속성으로 분류(SRS FR-ONT-008). 현재 승인된 한계는 수집 Profile QC Rule뿐이라 Topic·카메라 주기·시각 동기·명령 주기·행동 내용만 IN/OUT, CoC 필수 단계·결과–실패 이벤트 일치·E-STOP·모터는 기록에서, 물성·조명·Cell 자세·작업 구역·파지력 한계·추종 오차 한계·Calibration은 UNRESOLVED(사유 표시). ODD Definition이 초안이라 결과는 잠정. 열 때마다 다시 계산 | ODD Definition·한계 승인과 Freeze, 판정 이력 DB 저장(FR-ODD-004~008, Migration), 이벤트의 승인 Ontology Term 참조(FR-ONT-004), RFM Judge를 저장 경로에 연결 |
| 원본 NAS 보관·저장 설정(2026-12-15) | 수집 PC 에이전트가 설정 파일(8.5)을 읽어 NAS 장착·쓰기·여유 공간을 보고, 준비되지 않으면 Save 거부. 원본·`.sha256`·`.odd.json`을 NAS 날짜 폴더에 보관. 격리 스택에서 실제 NAS 시험 폴더로 E2E 2회(저장 66초, ODD 탭 표시) | 플랫폼 사본(Object Storage·DB)은 이 PC 디스크, NAS에는 restic 암호화 Backup(DB 매시간, 전체 매일 02:30). 실로봇 첫 기록 저장 |
| 통합 검토 R2(2026-12-15, 기준 `e69ce32`) | Save data 완료 보고: 요청 id·attempt, 서버 확인(acks) 전까지 수집 PC 상태 파일에 보관·재보고, 같은 id 재실행 금지, API 재시작 시 끝난 보고로 복구(R2-01). 같은 설정 재시도는 rdf-pack.json 유지·수집자 불일치 거부(R2-02). Judge `parc-judge/0.8`: 공개 가능은 receipt의 미해결 뿌리 없음 + Card 평가 Episode 집합 일치(R2-03). `worker --retry-revalidation`(R2-05), CHECKSUM 재검증 중·실패 Episode는 PREVIEW 재예약 제외(R2-06), filmstrip `filmstrip-v0.2` SIM 시작 0(R2-07), 에이전트 시험 Windows 이식(R2-08), 요청자·실행 계정 분리(R2-09 일부). 새 시험은 수정 전 코드에서 실패 | Judge 승인 원장 서버 조회 (R2-09 위임 확인·R2-11 측정은 아래 행) |
| 접수 원장(2026-12-15, R2-04) | Migration `0019_intake_ledger`: 에이전트(상태 파일의 고정 agent_id, 처음 보고한 사용자가 주인 — 다른 사용자 보고 403·감사)·요청(에이전트·기록·attempt, 진행 중 하나·완료 하나는 부분 유일 Index, 끝난 결과는 trigger로 고정, 완료는 같은 Project Episode 복합 FK)·상태 변화(추가만, 끝난 보고 SHA-256). QUEUED→CLAIMED 전달, 시작 보고 전까지 재전달(에이전트가 id로 거름), 2분 넘게 보고되지 않는 RUNNING은 FAILED. 대시보드 PC 선택. 개발 DB 덤프 사본 리허설: 새 표 3개만, 기존 행 수 변화 없음 | NAS 설정 변경 요청의 DB 보관 (개발 스택 0019 적용 2026-12-15) |
| 저장 위임(2026-12-15, R2-09) | 에이전트는 자기 계정(개발 헤더·OIDC 토큰)으로 올리고 `X-RDF-Intake-Request`에 요청 id. 서버(`uploader_principal`)가 요청 CLAIMED·RUNNING, 호출자 = 그 에이전트 주인, 요청자 활성·수집 역할을 확인하고 요청자 신원으로 처리 — Episode 작성자·소유기관 = 요청자, 등록 감사에 요청 id·실행 계정, 호출마다 `intake.delegated`(거부 포함). 위임은 요청자가 그 Project에 만든 Episode의 등록·조회·업로드 경로에만, 끝난 요청은 409. 원장 DONE도 요청자 Episode만 | 실제 IdP 에이전트 계정 연결(OIDC 전환 때) |
| 대규모 측정·개선(2026-12-15, R2-11) | 측정 도구(임시 DB, 합성 Episode, 저장소 요청 수 계수)로 전후를 잼. Migration `0020_job_episode_index`(Episode별 Job Index — 없어서 재예약 시간이 제곱으로 늘었음), 재예약 episode_id keyset 500개 묶음(CLI 묶음마다 commit)·집합 INSERT·묶음별 감사 행·상한, 신호 요약 객체 확인 병렬, QC 시각열 8 B 배열. 10만 Episode 전체 PREVIEW 재예약 미완료 → 12.4 s, QC 재예약 감사 행 1.9 MB → 19 KB, 500만 메시지 MCAP RSS 964 → 140 MB. 메모리 일정 보장은 하지 않음 | 실제 저장소 지연 포함 측정, 운영 규모 Index 생성 시간 |
| SRS 기준 진도 점검(2026-12-16, 기준 `197ef2d`) | 아직 평가하지 않은 1차년도 CORE 요구사항을 코드·시험과 대조. 인용한 시험이 있는지, PASS인지 확인했다. 1차년도 CORE 143개 = IMPLEMENTED 25 · PARTIAL 62 · PLANNED(없음) 13 · 미대조 43, 검증은 공식 인수 전이라 모두 NOT_RUN. 구현: CoC 구간 인과 설명 `events[].causal`(원인 변수 → 물리 기전 → 결과, 주장 수준 L1/L2/L3, L2·L3 근거 필수, L1은 가설 표시)과 원인 구간 `caused_by`(앞선 구간만, 순환 거부)를 등록·정정 같은 Schema로 받음. Migration `0021_event_causal`(같은 Episode 복합 FK)로 저장하고 대시보드 CoC 카드에 표시. 기관·Cell 검색 추가. 시험 보강: 관리자도 반출 금지 원본 경로 없음, 감시 계정 업무 Table 불가, 바뀐 Migration 중단. 개발 DB 사본 리허설 통과. 근거: 플랫폼 docs/29 | 반사실 실험 묶음·효과 추정(FR-CAU-004~011), LeRobot 확장 Field(FR-REL-008), 보존 정책(FR-ADM-006), PUBLIC/CONSORTIUM 구분·등급 변경, 검증 뒤 PUT 차단 여부, MDE·성능·인수 시나리오 대조 |
| 반사실 실험·교외 접속·R4 (2026-12-17, 기준 `d118f8b`) | 반사실 실험 묶음·Trial·분석(FR-CAU-004~008·010 구현, 009 일치도 API 구현·실데이터 미실행), CoC 인과 Field와 실험 Field의 LeRobot 확장 열(FR-REL-008 부분: Edge Case ID 목록 없음), 실험 묶음 단위 Split(누설 방지). 교외 접속 게이트웨이·운영 realm·사전 점검 도구(FR-ADM-009, 개통 전). R4 P1 5개 반영(6.9). 전체 묶음 PASS(API 263, LeRobot 연동 107·1 SKIP(Keycloak 조건), Judge 91, QC 90, 도구 76, rdf-lerobot 27, rdf-pack 25). 근거: 플랫폼 docs/31·32 | 실측 반사실 묶음(MDE·실로봇), 학교 도메인·방화벽 승인과 개통, 실 NAS·Bearer 위임 결합 인수, event_uid(R4-10), 보존 정책 |
| 검수·정책 (2026-12-17, 기준 `61112bd`) | Migration 0024: 검수 이력(추가만)·학생 추천/전문가 최종·만든 사람의 최종 승인 거부(API와 DB), 이력 없는 상태 변경 거부, 대시보드 Review 탭. 등급 변경(소유기관·사유·감사, RELEASED 구성원 거부). Project 보존·수집 정책(관리자·사유·이력·감사), 보존 보고(후보만), 로봇별 동시 Upload 상한(429), Job 종류별 우선순위(DB Trigger). 전체 묶음 PASS(API 268, LeRobot 연동 110·1 SKIP, Judge 91, QC 90, 도구 76, rdf-lerobot 27, rdf-pack 25). 근거: 플랫폼 docs/24 8절, docs/26, docs/32 5절 | Archive 계층·보존 기간(TBC-002), PUBLIC/CONSORTIUM 구분, 저장 데이터 서버측 암호화(NFR-SEC-002), Judge 반사실 재생(FR-CAU-011) |


### 6.8 CoC 인과 구조와 반사실 실험 (SRS 4.9, FR-CAU)

**목표.** CoC(Chain-of-Causation) 구간을 "무엇을 했나"의 라벨에서 "왜 그 결과가 났나"의 **물리적 인과 설명**으로 넓히고,
그 설명을 실험으로 검증하는 연구 방법론(Causal Reasoning)을 데이터팩토리의 기본 흐름으로 만든다. 1차 대상은 CLOiD
종이컵 파지이며, 같은 물체·같은 초기 상태에서 **파지력·접촉 위치·접근 속도**를 하나씩 바꿔 변형·손상을 비교한다.

**왜 MDE의 차별성인가.** 실로봇 기록만으로는 "세게 쥐어서 찌그러졌다"가 관찰(L1)에 머문다. 같은 컵을 두 번 쥘 수 없고
(비가역 변형), 다른 변수가 함께 바뀌기 때문이다. MDE는 같은 초기 상태·Seed를 정확히 되돌려 **한 변수만 다른 반사실
실행(L3)**을 할 수 있다. 실로봇은 같은 규격 시편과 측정된 초기 상태로 **개입 실험(L2)**을 한다. 두 경로의 변수별 효과가
방향과 크기에서 일치하는지(인과 일치도)를 보이면, MDE가 단순 증강기가 아니라 **실제 인과를 재현하는 모델**이라는 근거가
된다. 이것은 외관 증강·도메인 랜덤화 중심의 기존 합성 데이터와 구분되는 점이다.

#### 인과 설명 구조 (FR-CAU-001~003)

```mermaid
flowchart LR
    subgraph I1["CoC 구간 2 · APPROACH"]
      C1["원인 변수<br/>접근 속도 0.10 m/s<br/>접촉 위치 rim+8 mm"] --> M1["기전<br/>측면 첫 접촉·충격"] --> E1["결과<br/>컵 기울어짐 3°"]
    end
    subgraph I2["CoC 구간 3 · GRASP"]
      C2["원인 변수<br/>파지력 6 N"] --> M2["기전<br/>벽면 국부 좌굴"] --> E2["결과<br/>잔류 변형 2.4 mm<br/>손상: 영구 변형"]
    end
    E1 -- "caused_by" --> C2
```

그림의 값은 구조를 보이는 예시다(실측 아님). Manifest·정정 API의 Event에 선택 Field `causal`과 `caused_by`를 둔다
(Migration 0021, 구현). 아래는 실제 Schema(`$defs/causal`) 형식이다.

```json
{"event_type": "GRASP", "start_ns": 12400000000, "end_ns": 14400000000, "note": "...",
 "caused_by": 1,
 "causal": {
   "claim_level": "L2",
   "cause": {"variable": "grip_force", "unit": "N", "setpoint": 6.0, "measured": 5.8, "topic": "/hand/force"},
   "mechanism": {"type": "DEFORMATION", "description": "벽면 중간 높이 국부 좌굴"},
   "outcome": {"deformation_mm": 2.4, "damage_grade": 2, "evidence": "depth-v1"},
   "evidence_ref": "cf-analysis:<analysis_id>"}}
```

- `claim_level`: L1 관찰은 가설로만 표시(응답 `hypothesis: true`)하고 효과 크기로 내지 않는다. L2·L3는 `evidence_ref`가
  필수이고, `cf-analysis:<id>` 형식이면 같은 Project에 그 분석이 있어야 등록·정정된다.
- `caused_by`: 같은 Episode의 앞선(시작 시각이 같거나 이른) 구간 index 하나, 자기 자신·순환 거부. 저장은 event_id 연결.
  이 규칙과 정수·유한 수치 규칙은 `event_rules`(rdf-pack 기준, API 사본, 시험으로 동일성 확인)에서 등록·정정·수집 PC가 같이 쓴다.
- 측정하지 못한 결과는 Field를 비워 둔다 — 성공·실패로 채우지 않는다(FR-RFM-007과 같은 원칙).

#### 반사실 실험 묶음 데이터 모델 (FR-CAU-004~006)

| 객체 | 주요 Field | 비고 |
|---|---|---|
| `cf_study` | study_id, project, code, title, executor(MDE·ROBOT), definition(물체 규격·초기 상태와 허용오차·기준 조건·변수별 수준·반복 수·순서 RANDOM/BLOCK·Seed·결과 구간 CoC 유형·손상 기준 버전)과 definition_sha256, 실행 순서 schedule | 등록 후 변경 불가(추가만), 같은 정의 hash = 같은 실험 |
| `cf_trial` | condition·replicate·run_order, episode_id(하나에 한 Trial), 시편 ID·Lot·이전 사용 횟수·누적 하중, 측정값, 결과(변형·접촉·힘·미끄러짐·손상 등급), 결과 구간(Episode 이벤트에서), 균형 검사 결과·제외 사유 | 다음 순서의 조건만 등록, Episode 출처는 executor와 맞아야 함, 제외해도 보존 |
| `cf_analysis` | verdict(COMPLETE·INCONCLUSIVE), code_version, 입력·입력 hash, 결과(변수별 효과·CI·반응 곡선·임계값·Edge 후보), 입력 Episode 목록, 재현 명령 | 불변, `cf-analysis:<id>`로 CoC `evidence_ref`가 가리킴 |

Migration 0022로 세 Table을 만들었다(추가만 허용하는 Trigger). API는 `/api/v1/cf-studies`(등록·조회·Trial·분석)와
`/api/v1/cf-analyses/{id}`, `/api/v1/cf-studies/{id}/agreement?with=`(같은 정의의 MDE·실로봇 분석 비교)다. 분석은
`python -m app.cf_analysis inputs.json`으로 같은 결과를 다시 계산할 수 있다.

#### 1차 실험 설계 — CLOiD 종이컵 (AC-E2E-008)

| 변수 | 기준 조건 | 변경 수준(예시, TBC-014) | 고정하는 것 | 측정 결과 |
|---|---|---|---|---|
| 파지력 | 중간값 | 낮음·기준·높음·매우 높음 (4수준) | 접촉 위치·접근 속도·컵 Pose·손 자세 | 최대·잔류 변형, 손상 등급, 미끄러짐 |
| 접촉 위치 | 컵 몸통 중간 높이 | 림(rim) 근처·중간·바닥 근처 (3수준) | 파지력·접근 속도 | 같은 항목 + Contact Patch |
| 접근 속도 | 저속 | 저속·중속·고속 (3수준) | 파지력·접촉 위치 | 첫 접촉 충격, 기울어짐, 같은 항목 |

- 시편: 같은 SKU·Lot 종이컵, Trial마다 새 컵(비가역 변형). Lot 간 물성 차이는 Coupon 압축시험으로 Lot마다 기록.
- 초기 상태: 표시된 위치에 컵을 두고 머리 카메라로 Pose를 측정 → 허용오차(TBC-014) 밖이면 다시 놓는다. 손 자세는 같은 시작 자세.
- 순서: 조건 순서를 Seed로 무작위화하고, 시간·온습도 영향을 줄이려고 Block(한 Block = 모든 조건 1회씩)으로 돈다.
- 결과 측정: 잔류 변형은 파지 해제 후 깊이 카메라(또는 지그 측정), 손상 등급은 판정 기준 `cup-damage/x`(TBC-015).
  힘 측정은 손 촉각 센서와 관절 Effort — 현재 손 촉각 패널 일부가 NaN이므로(실로봇 점검) 수리 전에는 측정값 대신
  설정값 + 관절 Effort를 쓰고 그 사실을 `measured: null`로 남긴다.
- MDE: 같은 묶음 정의를 Scenario Package(FR-MDE-002)로 바꾸고 같은 Seed·초기 상태에서 조건만 바꿔 실행(반사실).

#### 실행·분석 흐름

```mermaid
flowchart LR
    A["1 사전 등록<br/>묶음·조건·반복·측정법 hash 고정"] --> B["2 실행<br/>실로봇(L2) · MDE(L3)<br/>Episode마다 set·condition·시편"]
    B --> C["3 수집·QC<br/>기존 Ingest·QC·CoC"]
    C --> D["4 균형 검사<br/>측정 초기 상태·비대상 변수"]
    D --> E["5 결과 측정<br/>비교 CoC 구간에서 변형·손상"]
    E --> F["6 효과 추정<br/>변수별 효과·CI·임계값"]
    F --> G["7 인과 일치도<br/>MDE vs 실로봇"]
    G --> H["8 반영<br/>CoC causal L2/L3 · Edge 후보 · Release · Judge"]
```

| 분석 | 방법 | 판정 |
|---|---|---|
| 변수별 효과 | 기준 조건 대비 평균 변형량 차이(Block 고려), 손상 확률 차이·비, Bootstrap 95% 신뢰구간 | 신뢰구간이 0(또는 1)을 벗어나면 SUPPORTED |
| 반응 곡선·임계값 | 손상 여부를 수준에 대해 Logistic 회귀, 손상 확률 50% 수준과 신뢰구간 | 임계값 부근 조건 → Edge Case 후보 |
| 인과 일치도 | 변수별 효과 방향 일치율, 크기 비(MDE/실로봇)와 신뢰구간 | 방향 불일치 → MDE Calibration 과제(10.1 MDE-P2) |
| 판정 불가 | 균형 검사 통과 Trial이 조건별 반복 수 미만, 결과 미측정 비율 초과 | INCONCLUSIVE (성공·실패로 채우지 않음) |

#### 단계

| 단계 | 내용 | 산출물 | 상태 |
|---|---|---|---|
| C0 | SRS 4.9·SDP 6.8 설계, 대시보드 카메라 재생을 CoC 커서와 연동(결과 구간을 영상으로 확인) | 본 문서, 플랫폼 0859c82 | 설계 반영, 재생 구현 |
| C1 | Event `causal`·`caused_by` Schema와 검사(rdf-pack·API 공통 `event_rules`), 정정 API(Migration 0021), 실험 묶음·Trial·분석 원장과 API(Migration 0022), 분석 `cf-analysis-v1`(효과·Bootstrap/Newcombe/Katz CI·임계값·INCONCLUSIVE), 일치도 API | Schema·API·시험 | **부분 구현** — 합성 입력 시험만, 실측 묶음 없음 |
| C2 | MDE 종이컵 반사실 Sweep(파지력·접촉 위치·접근 속도)을 실험 묶음으로 실행 | 효과·임계값 Report(L3) | 계획 (MDE 실행기 연결 필요) |
| C3 | 실로봇 종이컵 묶음(학생 수집, 손 촉각 수리 후), 균형 검사·결과 측정 | 실측 효과 Report(L2), 인과 일치도 | 계획 |
| C4 | Release 확장 Field(LeRobot `cf_*`·`causal_*` 열 구현)·묶음 단위 Split(구현), Edge Case ID 목록·PARC Judge 반사실 재생 원인 후보(FR-CAU-011) | Release·Scorecard | Export·Split 구현, 나머지 계획 |

### 6.9 최신 Git 통합 검증 R4 반영 (2026-12-17)

외부 검토(R4, 기준 `42e1352`)의 P1 5개와 P2·P3 일부를 코드로 반영했다(플랫폼 `d118f8b`, Migration 0023). 결과 표시는
코드·자동 시험 기준이며, 실 NAS·실제 Bearer 인증과 위임을 결합한 인수·장시간 운영 인수는 아직 하지 않았다.

| ID | 문제 | 반영 | 남은 것 |
|---|---|---|---|
| R4-01 | 상태 기록 실패 뒤 실행, 받지 않은 완료 보고를 지움 | 실행 전 상태 기록(fsync·교체, 실패 시 실행 안 함), 완료 확인 COMMITTED·DUPLICATE·STALE·CONFLICT + 실제 저장 상태, 받지 않은 보고는 확인 필요 목록(대시보드 표시) | 관리자 정리 화면 |
| R4-02 | NAS 루트를 추측해 로컬 디스크를 NAS로 채택 | 처음 설정 때 `--nas-root` 필수, 네트워크 파일시스템만 인정(`allow_local_nas` 예외), `nas_source`로 원본 고정, 대시보드에 공유 경로 표시 | Windows 식별(현재 '미확인' 표시) |
| R4-03 | 평가 receipt 불일치가 공개만 제한 | `parc-judge/0.9`: 주어진 receipt가 Card와 다르면 J0 위반(INVALID), Scorecard에 평가 방식 VERIFIED/EXPLORATORY | 서버 승인 원장의 기대 digest |
| R4-04 | 여러 Stream의 안전 Topic이 덮임 | Stream별 판정·순서 무관 합침·읽을 수 없는 Stream은 경보 근거를 남기고 UNRESOLVED | Profile의 필수 안전 Stream 목록 |
| R4-05 | 위임이 요청자·Project 범위 | 위임 등록이 요청 ↔ Episode·제출 Manifest hash를 같은 트랜잭션에서 결합, 이후 그 Episode만, 같은 Manifest는 같은 실행 기록(Receipt), 새 시도는 앞 시도의 같은 설정 결합만 승계 | — |
| R4-06 | 역할 철회·기한 없음 | 실행 기한(전달·진행 보고로 10분 연장), 실행자·요청자의 현재 수집 역할 확인 | 발급된 서명 URL의 TTL(15분)은 별개 |
| R4-07 | Preview 재예약 limit을 먼저 자름 | 대기 중 Job 제외 뒤 limit | — |
| R4-08·09 | 등록·정정·pack의 정수·인과 규칙 차이 | 공통 `event_rules`(정수만·유한·원인 연결), 정정 strict, rdf-pack에 확장자 규칙도 | — |
| R4-11 | ODD 대기에서 CHECKSUM 누락, 기한 뒤 SAVED | CHECKSUM·처리 전 상태 포함, 기한 뒤 TIMED_OUT(잠정), 대기 목록 재시작 보존 | processing/evidence revision 분리 |
| R4-12 | 원장 DELETE·설정 결과가 메모리 | 요청·상태 기록 삭제 금지(보존 정리 스위치), 끝난 요청의 신원·결합 불변, NAS 설정 요청·결과 Table | 일반 app role 최소 권한 |
| R4-13 | 복원 Preview의 CHECKSUM, 쓰기 시험 이름 충돌, 고아 저장 요청 | 복원 예약에 Checksum 확인, 호출별 임시 이름, 실행 기한이 지난 요청은 상태 조회·Save 때 FAILED로 닫음(감사, `6348ced`) | — |
| R4-10 | 같은 시각 구간 정렬 | 정본 정렬 키에 causal 본문과 원인 구간 내용까지 포함 — 입력 순서와 무관(2026-12-17 오후, `61112bd`) | 완전히 같은 두 구간의 구분 |
| R4-14 | 긴 MCAP 썸네일 | `filmstrip-v0.3`: 요약 없는 기록도 상한을 넘을 때마다 간격 두 배·칸마다 한 장으로 솎아 전체 구간(`6348ced`) | — |

### 6.10 R5 검토 반영과 첫 실로봇 기록 (2026-12-17)

외부 검토 R5(기준 `eb0a086`)의 개발 패치(긴 MCAP 재생·CoC 구간 안정 식별자, Migration 0025)를 그대로 적용하고, 같은 문서의
P1 5개와 P2 하나(ODD 잠정 표시)를 코드로 반영했다(플랫폼 docs/34). 결과 표시는 코드·자동 시험 기준이다.

| ID | 문제 | 반영 | 남은 것 |
|---|---|---|---|
| R5-개발1 | 요약 없는 긴 MCAP의 전체 payload 적재 | `filmstrip-v0.4`: 물리 순서 두 번 읽기로 전체 시간 범위·Topic별 시간 버킷 대표 프레임만 보관, 공통 원점·뒤섞인 시각 | 기존 파생 프레임 재생성(재처리 대상·비용 결정), 수십 GB 실기록 RSS 측정 |
| R5-개발2 | CoC 구간에 안정 식별자 없음 | Migration 0025 `event.event_uid`(기존 행 = event_id, Episode 안 유일), API·Manifest `event_uid`·`caused_by_uid`, 명시 null 거부, 식별자 승계 규칙, LeRobot 두 표 UID 열·`coc-uid-v1` | 화면에서 식별자 보존 정정 |
| R5 P1-1 | 저장 재시도가 다른 요청자·삭제·검증 중 Episode를 이어받음 | 선행 요청 = 바로 앞 attempt, 승계 전 요청자·조직·Project·가시성·Soft Delete·CHECKSUM 진행 확인, 거부는 결합 없이 감사 | 화면에서 선행 요청 선택 |
| R5 P1-2 | 끝난 결과를 디스크 기록 전에 지울 수 있음 | 다음 상태를 디스크에 확정한 뒤 메모리 교체, 기록 실패 결과는 ACK를 받아도 보존·다음 주기 재기록 | 실제 디스크 장애 시험 |
| R5 P1-3 | 지정 NAS 미설정·확인 불가를 정상으로 봄 | NAS 모드에서 `nas_source` 필수·확인 불가 거부, 복사 전·보관 표시 전·ODD 쓰기 전 재확인 | 실 NAS 탈착·재장착 인수 |
| R5 P1-4 | Release 뒤 Episode가 새 실험 묶음에 연결됨 | Trial 등록은 Episode `FOR UPDATE` + RELEASED 구성원 거부, Release는 멤버 `FOR SHARE`(episode_id 순) | — |
| R5 P1-5 | 시편 Lot 불일치 Trial 포함 | 묶음 물체 Lot과 다르면 포함하지 않고 이유 기록 | — |
| R5 P2 | NAS ODD 파일이 서버 잠정 판정을 덮음 | `provisional` = 서버 잠정 또는 시간 초과 | — |
| R5 P2 | 같은 상태의 ACK·유형만 대조·신호 실패 Stream 누락·기한 없는 lease·근거 중복 | 저장 결과 정규 해시(`stored_result_sha256`)와 다른 Episode 보고 CONFLICT, 첫 위임 등록의 Event 구간·설명 대조, 요약 실패 Stream은 안전 신호 UNRESOLVED, 기한 없는 실행 중 요청 만료, 근거 CSV 마지막 행 규칙 명시 | — |
| R5 P2 | 원장 삭제가 세션 스위치 하나로 가능·선행 요청이 바로 앞 시도로 고정 | Migration 0026: 전용 역할 `rdf_intake_purge`·사유·끝난 행·최소 보존 기한(`intake_purge_policy`)을 트리거가 확인하고 `intake_purge_log`에 남김, 관리 명령 `app.intake_purge`(기본 후보만). Migration 0027: Save의 `continue_from`(auto·new·요청 id), Save와 위임 확인이 같은 조건을 확인, 대시보드 "Continue upload" 선택 | — |
| R5 P2 | 앱이 표 소유자·superuser로 접속하면 보호 트리거를 끌 수 있음 | Migration 0028 `rdf_app_rw`(표 읽기·쓰기만, DDL·TRUNCATE·트리거 끄기·정리 역할 전환·정책/기록/이력 변경 불가), 로그인 생성 도구(비밀은 로컬 600 파일), compose·upgrade 스크립트 지원(Migration은 늘 소유자로), 통합 시험이 앱을 제한 로그인으로 실행 | 게시 HTML 버전 차이(사이트 배포 요청 때) |
| FR-ING-022 잔여 | 서버가 받지 않은 끝난 보고(reconcile)를 닫을 방법이 수집 PC 상태 파일 수정뿐 | 에이전트가 항목 열쇠를 붙이고, 대시보드 Review…에서 데이터 담당·스튜어드·관리자가 사유와 함께 확인(Migration 0029 `intake_reconcile_check`, 추가만, 감사), 다음 보고 응답 `reconciled`로 에이전트가 디스크에 쓴 뒤 뺌 | — |
| FR-ING-022 잔여 | OIDC에서 에이전트가 고정 토큰(5분 만료)만 쓰고 업로드에 개발 헤더 가명을 넘김 | 에이전트가 `rdf-pack login` 저장 로그인을 요청마다 만료 전 갱신해 보고·업로드에 사용, 로그인 만료 시 멈추지 않고 안내. 실제 Keycloak 토큰(강제 refresh)으로 보고→Save→위임 등록→완료 인수 시험 | 운영 realm의 offline_access 또는 서비스 계정(무인 장기 운영) |

**첫 실로봇 기록(CLOiD, 2026-12-17):** 60 s 기록 3개 중 컨트롤러 꺼짐(명령 0건)은 현장 점검에서 FAIL로 막혔고, 중재 노드 HOLD
상태 기록은 저장하지 않았으며, ARMED 상태에서 PtoP plan을 실행한 기록이 로봇 → 수집 PC(SHA-256 대조) → Save → NAS → 업로드 →
QC(WARNING)·Preview·신호·ODD까지 통과했다. WARNING은 중재 노드 명령 Topic의 `header.stamp`가 0인 것(`QC-TIME-ALIGN`)으로,
임계는 바꾸지 않는다. 원인은 로봇 쪽 motion bridge(공급사 제공)가 중재 노드 명령을 다시 낼 때 stamp를 비우는 것이며(중재 노드가 낸 `/motion_bridge/command`의 stamp는 정상), 명령 시각 정렬은 `/motion_bridge/command`로 확인한다. 로봇 시계는 로봇 chrony가 수집 PC를 시간 원본으로 쓰고, 수집 PC가 로봇 LAN에만 시간을 제공한다(2026-12-17 적용, 차이 약 2 ms).

### 6.11 R6 검토 반영 (2026-12-17)

외부 검토 R6의 지적 12건(P1 7·P2 5)과 보조 지적을 현재 코드에서 확인하고 반영했다(저장소 docs/35). 모두 고치기 전 코드에서 실패하는
시험을 먼저 두었다.

| 구분 | 문제 | 반영 |
|---|---|---|
| 위임 Save (R6-01·02) | 이미 결합된 요청의 재등록이 처음 결합 때의 검사를 다시 하지 않음. 대시보드 New/From 선택이 수집 PC의 기존 업로드 실행 기록(Receipt) 때문에 실행되지 않음 | 쓰기 URL 발급을 reissue와 같은 정책 하나로(지금의 가시성·수집 역할·CHECKSUM·Upload 자리). 위임 업로드는 서버가 정한 Episode의 실행 기록(Receipt)만 쓰고 다른 Episode 실행 기록(Receipt)은 Episode별로 보존 |
| 수집 PC 복구 (R6-03·08) | 끝난 결과의 디스크 재기록이 성공한 HTTP 뒤에만, 폴더 이동 뒤 DONE 기록, 재시작은 일반 실패로. 기다리던 ODD가 원래 NAS 식별 없이 씀. 해시 없는 확인 수락 | 보내기 전 디스크 확정, 폴더 이동 전 마무리 기록·재시작 때 마저 처리, 실행 기록(Receipt)으로 이어 올릴 Episode 안내. ODD는 보관 때 NAS 마운트·공유 고정. 결과 해시 없는 확인은 확인 필요 목록으로 |
| 재현성·실험 (R6-04·05·06) | 변환 지문에 CoC 규칙 모듈 누락. 다른 Study의 같은 시편 동시 기록. SIM 원점 0 누락 | 출력 모듈 전체 지문, (Project·Lot·시편) 직렬화, 원점은 값 존재로 판단 |
| 원장·DB 권한 (R6-09·10·11·12) | 이어 올리기 선택지·이력의 Episode 가시성. 끝난 요청의 NULL→값 결합. upgrade가 앱 로그인 전환·교체·복귀를 막음. 로그인 도구가 기존 역할 권한을 점검하지 않음 | 자기·볼 수 있는 시도만, 숨김 표시. Migration 0030(끝난 결합 고정·원장 TRUNCATE 차단·시퀀스 setval 회수). `--switch-db-login`(DB URL만·같은 DB·로그인 정책 확인·실제 접속 계정 확인), 로그인 도구의 기존 권한 점검·비밀 선기록·실제 암호 접속 확인 — 격리 스택에서 전환·교체·복귀·rollback 가드 시험 |
| NTP 도구 (R6-07) | 형식만 검사하고 바로 활성 설정에 쓰며 복구 없음 | 사설 IPv4 망 검사 후 변경, chronyd로 먼저 읽고 재시작 실패 시 이전 설정 복구 |

추가·미개발 N01~N12(승인 ODD Snapshot, L2/L3 근거 결합, 일반 등록 멱등 키 등)는 다음 개발 묶음으로 둔다.

**적용 (2026-12-17 15:58):** 개발 스택을 Migration 0030으로 올렸다(백업 뒤 행 수 변화 없음, api·worker는 앱 전용 로그인 그대로,
진단 발견 없음). 수집 PC 접수 에이전트를 새 코드로 다시 시작해 NAS 식별 확인·보고를 확인했다. 요구사항 문구는 SRS v0.9.26에
반영했다(FR-ING-022·023, FR-REL-009, FR-CAT-004, FR-CAU-006, NFR-SEC-008). 남은 인수: 실 NAS 탈착·다중 사용자 장시간 운영, 로봇
재부팅 뒤 시계.

### 6.12 R7 검토 반영과 N01~N03 (2026-12-17)

R7 외부 검토의 지적 9건(P1 4·P2 5)이 모두 성립해 고쳤고, 새 시험은 고치기 전 코드에서 실패함을 확인했다. 함께 R6의 추가
개발 N01~N03을 구현했다.

| 영역 | 문제 | 반영 |
|---|---|---|
| 수집 PC 업로드 (R7-01·02·05·07) | 저장 로그인 에이전트의 실제 업로드에 개발 사용자 헤더, 설정을 바꾼 NEW가 예전 Manifest 보호에 막힘, 재시작이 ODD·점검 파일을 잃고 로컬 정리 오류가 성공을 덮음, Episode별 실행 기록(Receipt)이 최신 Multipart를 잃음 | 업로드 인증 방식을 명시해 넘김(저장 로그인 그대로), 서버가 할 일에 이어받을 Episode·Manifest hash를 알려 에이전트가 맞는 Manifest를 준비, 마무리 기록에 ODD 계획·점검 파일을 넣고 정상·재시작이 같은 멱등 마무리, 전환 때마다 사본 갱신 |
| 서버 (R7-03·06) | 일반 URL 재발급이 잠그기 전에 판단, 숨긴 Episode의 로그·오류·NAS 위치·ODD 노출 | Episode 잠금 뒤 판단(업로드 확정과 같은 순서), 볼 수 없는 Episode의 저장 상태·확인 필요 보고는 상태만 |
| DB 도구 (R7-04·08·09) | 전환 사전 검사가 역할만 봄, 로그인 도구가 한 트랜잭션이 아님, 권한 점검이 좁음 | 새 DB URL로 실제 접속을 변경 전에 확인, 한 트랜잭션 + 새 비밀로 결과 판정, 두 도구가 같은 정책 점검(모든 ACL·실효 권한·권한 묶음) — 일회용 Postgres에서 거부·롤백 시험 |
| N01 ODD | 판정 규칙이 코드 상수, 수집 당시 판정 기록 없음 | ODD Definition Version(승인·중지, 본문 불변)을 Episode에 고정, 판정 Snapshot 추가 전용(수집 1회 + 재판정 사슬) — Migration 0031 |
| N02 인과 근거 | L2/L3 근거가 임의 문자열 가능 | 같은 Project의 완료 분석(원인 변수 COMPLETE, L2 로봇·L3 MDE 실험)만, Event revision마다 근거 결합 추가 전용 — 0031 |
| N03 등록 멱등 | 실행 기록(Receipt)을 잃으면 새 Episode | 서버 멱등 키(등록자·Project·키 → 본문 hash·Episode), 같은 키 동시 재전송도 Episode 하나, rdf-pack은 Manifest에서 정해지는 키 — Migration 0032 |

**실로봇 점검 (17:46, 읽기 전용):** 로봇 시계는 수집 PC와 0.2 ms 차, 관절·카메라 6대·손 센서·안전 신호가 Profile 주기대로
들어온다. 명령 Topic은 모션 컨트롤러가 꺼진 대기 상태라 없어 녹화는 하지 않았다. 개발 스택 적용(0031·0032)과 에이전트 재시작은
별도 승인 뒤에 한다.

### 6.13 R8 반영과 N04~N12 (2026-12-17)

외부 R8 패치(Multipart 잠금, 조회자 제한·일시 장애 판정의 Snapshot 저장 금지, 업로드 성공 뒤 로컬 정리 실패에도 완료 유지)를
그대로 적용했고, 남은 P1인 수집 시점 고정은 수집 당시 ODD Snapshot을 Worker가 처리 끝에 시스템으로 기록하는 방식으로 닫았다
(첫 조회 경로는 정정 뒤 거부). 멱등 재응답의 중복 참조 가시성, DB 권한 점검의 컬럼 ACL·ADMIN OPTION도 보완했다.

| 항목 | 내용 | Migration |
|---|---|---|
| N04 접수 확인 필요 결정 | 채택·폐기·재시도·조사 결정과 사유 분류, 결정별 후속 상태, 최종 결정 뒤에만 에이전트 정리 | 0033 |
| N05 검수 대상 고정 | 검수가 본 내용(Manifest·결과·QC·Event·정정)을 고정, 바뀌면 자동 재심사, Release 승인 참조와 Project 정책 점검 | 0034 |
| N06 Edge Case 후보 | 분석 후보를 영속 후보·검수·채택·학습 효과·후속 수집으로, LeRobot Export 표시 | 0035 |
| N08 실측 물리 Stream | Profile 측정 Stream 계약(단위·시간축·센서·결측 정책), QC-MEASURED, Export 결측 mask | — (qc-v0.16) |
| N09 MDE↔로봇 짝 실행 | 같은 정의·프로토콜·Seed·초기 상태의 짝, 짝 효과와 불확실성, 완전한 짝으로만 일치도 주장 | 0036 |
| N07 모델 실행 | 실행 원장·큐·전용 Worker, 입력 고정·산출물 hash·Judge receipt, 실행 성공과 품질 판정 분리 | 0037 |
| N10 저장 암호화 | 객체 저장소 SSE·키 백업/복구 훈련(일회용 환경) — 개발 스택 적용은 승인 뒤 | — |
| N11 묶음 Export | 가시성·반출 승인·감사·스트리밍 CSV/zip | — |
| N12 Archive 실행 | 복사·hash 확인·Release hold·원본 삭제 확인, 복원, 중단 재개 | 0038 |

네 갈래로 나눠 각자 독립 사본에서 개발했고 새 시험은 모두 이전 코드에서 실패함을 확인한 뒤 합쳤다. 개발 스택 적용(0033~0038,
Archive 버킷)과 저장 암호화 적용은 별도 승인 뒤에 한다. 남은 인수: 실제 짝 실험, 실제 힘 Stream 선언, GPU 학습 실행기, 운영 암호화.

### 6.14 후속 개발 (2026-12-18)

| 항목 | 내용 |
|---|---|
| NAS 보관 위치 | 수집 PC 도구가 보관한 위치를 알리고 에이전트가 업로드 전에 기록 — NAS를 다시 찾지 않는다 |
| 인과 근거 가시성 | 볼 수 없는 분석은 근거로 인용할 수 없고, 응답·내보내기에서 그 분석 id를 가린다 |
| NAS ODD 갱신 | 판정 Snapshot이 바뀌면 원본 옆 ODD 파일을 갱신하고 이전 내용은 이력 파일에 남긴다 |
| Edge Case·짝 화면 | 후보 검수·채택·후속 수집, MDE↔로봇 짝 보고서(조건별 짝 효과·구간·주장 가능 여부) |
| Dataset Version 학습 효과 | 채택된 제외 후보의 Episode는 빠지고 가중치는 Release에, 근거를 Version에 고정(Migration 0040) |
| 복원 뒤 처리 | Preview 재생성, Release가 가리키는 Stream의 Archive·불일치 진단 |
| 모델 실행 | 5 GiB 넘는 Release 파일 Multipart 준비, 개발 스택에 모델 실행 Worker 기동 |

남은 인수는 6.13과 같다. 저장 암호화는 키 백업 매체가 정해진 뒤 적용한다.

### 6.15 후속 개발 2 (2026-12-18)

| 항목 | 내용 |
|---|---|
| 학습 가중치 | 내보내기는 Release에 고정된 가중치·후보를 쓴다 — 나중에 결정이 바뀌어도 같은 Release |
| Model Card | 성공한 학습 실행의 원장(체크포인트·학습 Release·계보·설정)에서 Card를 만들고, 평가 판정은 그 Card와 체크포인트가 맞아야 한다 |
| 인과 근거 일치 | 인용한 분석의 시험이 그 Episode이거나 같은 작업·대상·원인 값 범위여야 한다 |
| Archive 예약·보존 | 프로젝트별 예약(기본 꺼짐), 보존 기한 지난 삭제 데이터는 보고서와 관리자 확인 요청만 — 자동 물리삭제 없음 |

### 6.16 후속 개발 3 (2026-12-18)

| 항목 | 내용 |
|---|---|
| Retention 화면 | 보존 정책·Archive 예약과 실행 이력, 보존 기한 지난 삭제 데이터와 물리삭제 요청(요청만, 승인은 다른 관리자) |
| Model Card | 학습 실행에서 Card 보기, 상태 DRAFT→REVIEWED→PUBLISHED(철회 가능) — 작성자·학습 요청자는 검토·공개할 수 없고, 평가 판정은 검토된 Card만 |
| 효과 크기 | 인과 근거를 묶을 때 분석 결과의 효과 크기(추정·95% 구간·표본 수)를 서버가 고정 |

### 6.17 후속 개발 4 (2026-12-18)

| 항목 | 내용 |
|---|---|
| 물리삭제 승인 화면 | 관리자 승인 대기 목록(프로젝트 필터), 본인 요청은 결정 불가, 승인 전 Episode ID 확인, 저장소 실패 시 재실행 |
| Model Card 화면 | 만들기·검토·공개·철회와 상태 이력, Card로 평가 판정 실행, Card별 판정 목록, 공개 Card 목록 |
| Benchmark Card | 판정마다 평가 Release·Split·지표를 고정한 Benchmark Card와 그 ID를 수령증에 남긴다 |
| 판정 조건 | 새 평가 판정은 검토·공개된 Model Card가 있어야 한다(Migration 0045, 이전 판정은 그대로) |

### 6.18 후속 개발 5: 센서 Calibration (2026-12-18, SRS FR-ING-024·025, FR-QC-003·009·010, NFR-MNT-009)

| 항목 | 내용 | 근거 |
|---|---|---|
| 센서·시나리오 화면 | 센서 보정 Version 이력(등록 시각 순), 만료 상태 VALID·EXPIRING(30일)·EXPIRED·NO_EXPIRY, 관리자 등록·새 보정, 시나리오 읽기 전용 목록. Migration 0049(센서 등록 시각) | 플랫폼 `9c7cf04`, 시험 PASS `9c7cf04` |
| Stream–센서 연결 | 수집 Profile 센서에 기록 Topic을 두고 rdf-pack이 기록에 있는 센서를 Manifest `streams[].sensors`로 연결, 서버는 `stream_sensor` 표에 보관(Migration 0050). 기존 Episode는 백필 도구(기본 미리보기)로 연결 | 플랫폼 `a129e9b`·`f82ecea`, 시험 PASS `f82ecea` |
| 보정 판정 | QC-CALIBRATION이 연결된 모든 센서를 판정(qc-v0.17): 보정 전 센서 WARN, 수집일이 유효기한 뒤면 FAIL | 같은 시험 |
| 카메라 보정 | 기록(MCAP)의 체커보드 영상으로 내부 Parameter를 구하는 도구(fisheye 기본, 10장 미만·RMS 1 px 초과 거부), 보정 파일 첨부(서버 SHA-256, 변경 불가), 센서 보정 Version 중지, 새 보정으로 기존 Episode 재연결(감사 Log), 수집 PC 저장은 최신 활성 보정 사용. Migration 0051 | 플랫폼 `667d3ee`, 시험 PASS `667d3ee` |
| 만료 감시 | 센서별 최신 활성 보정의 남은 일수 Metric, Prometheus 경고(30일 이내)·심각(만료)·수집 중단 규칙, Grafana D2 패널, 대시보드 안내. 한 센서가 여러 Topic에 기록되는 경우(촉각 상태·힘) 지원 | 플랫폼 `e216c08`, 시험 PASS `e216c08`(promtool 규칙 시험 포함) |

운영 상태(2026-12-18): 개발 Pilot 환경은 Migration 0051, 실로봇 Project의 기존 기록 9개 Stream에 센서 64건을 연결했다. CLOiD 카메라 6대는 아직 보정 전(`uncalibrated`)이라 QC 재실행은 실제 보정 등록 뒤로 미뤘다. 순서는 체커보드 기록 → 보정 도구 → 대시보드 "New calibration"(파일 첨부) → 기존 Episode 재연결 → QC 재실행이다. 알림은 Prometheus·Grafana·대시보드에만 표시하며 메일·메신저 전달(Alertmanager)은 다음 단계다.

### 6.19 SRS 기준 진도 재평가 (2026-12-18, SRS v0.9.29, 기준 `0f1db21`, 기록 `8f26759`)

1차년도 CORE 153개를 모두 코드·시험과 대조했다
(NOT_ASSESSED 0).

| 범위 | 전체 | IMPLEMENTED | PARTIAL | PLANNED | NOT_ASSESSED |
|---|---:|---:|---:|---:|---:|
| 1차년도 CORE (12-16, SRS v0.9.20) | 143 | 25 | 62 | 13 | 43 |
| 1차년도 CORE (12-18) | 153 | 49 | 93 | 11 | 0 |
| 그중 Must | 61 | 25 | 34 | 2 | 0 |

- 검증은 모두 NOT_RUN이다(자동 시험 PASS는 공식 인수 시험이 아님).
- 없음(PLANNED) 11개 중 6개는 MDE 연동(Scenario Package·MDE Job·입력 계약·재현 허용오차와 그 인수 시나리오)이다. 나머지는 유사 검색,
  Judge 반사실 재생, 동시 사용자 부하시험, 가용성 측정, 취약점 Scan.
- 1차년도 KPI #32(유효 실로봇 Teleop 1,000시간)는 VALID Episode만 센다. 실제 CLOiD 카메라 보정 전이면 재QC 뒤 실로봇 Episode가
  WARNING이 되므로, 카메라 Calibration 등록(R-19)과 실로봇 수집 세션 인수(AC-PIL-001)가 가장 앞선 과제다.
- 상세: 플랫폼 저장소 docs/61-srs-progress-20261218.md, `docs/traceability/requirements.csv`.

### 6.20 원격조작 기록 → RFM 학습·Isaac 재생·증강 (2026-12-20, SRS FR-ING-026·FR-MDE-009·FR-RFM-013)

Quest 원격조작 기록을 RFM 학습까지 잇는 절차와 사용성을 검토했다(플랫폼 docs/72). 문제 10개(U1~U10) 중 6개를 트랙 AE에서 고쳤다.

| 단계 | 내용 | 상태 |
|---|---|---|
| 기록 | 기록 버튼으로 시작(그 전은 쓰지 않음), 일시 정지 = CoC IDLE, 작업 단계 버튼 = CoC stage, 정지 뒤 저장·버리기, 보조자 화면 | 구현 `a42cc6b`. R13 `e570248`: 저장 폴더가 접수 검증 통과(메모 위치·구간 끝 = 마지막 기록 시각·단계 어휘), 일시 정지·정지 즉시 입력 차단, 화면 경과 시각. R14 `e900d25`: 다시 시작 뒤 놓기→다시 쥐기 전 정지 유지, 30·60·100 Hz 저장 경계. R15 `825e96e`: 30·60 Hz 기록이 rdf-pack init·verify까지 통과(Manifest 시각 범위 µs 바깥쪽, 정수 ns). `648efba`(docs/81): 명령 Topic 기록 주기 = Profile 선언(500 Hz면 정확히 2 ms), 2 ms 제어 루프는 로봇 실시간 계층. R16 `603f5a3`: 주기 시각 정수 계산(500 Hz 2 s 넘는 기록도 정확히 2 ms) |
| 접수 | 저장한 기록만 받은 편지함에 보임 → 대시보드 Save data. 세션 파일이 있으면 ISAAC_SIM 시계·시작 시각·시나리오 | 구현 `a42cc6b`. R13: 버린 기록 이름은 에이전트·API 모두 제외 |
| Release | QC VALID → LeRobot Export, Frame별 CoC 구간(FR-REL-009)으로 IDLE·SETUP·E_STOP을 뺄 수 있다 | 구현 |
| 학습 (R1) | 모델 실행 원장 TRAIN을 실제 파인튜닝 실행기에 연결(GPU Worker), 제외 구간 기록, 체크포인트 → Model Card → EVAL·JUDGE | 감싸개 구현 `aa35a03`(제외 구간 마스크·실행 기록(Receipt), docs/73), R13: 마스크를 배치로 흘려 쓰고 제외 Frame 가중치 0, 산출물은 디스크에서 흘려 올림 — 실제 학습기 연결은 GPU 확보 뒤 |
| 재생 (R2) | 저장 기록을 Isaac Sim CLOiD 트윈에서 재생해 같은 Profile 기록, 원본을 Parent로 | 플랫폼 계약 구현 `5e26ee4`(기록 Package·REPLAY Job, Migration 0059, docs/74), 대시보드 `b00c1f4`, R13: 보고·승인 때 실행마다 신원·환경·연결 파생 Episode·계보·QC·CoC 확인, 원본·파생의 삭제 계보. `84bd020`: Package별 Job, 파생 Episode·ACCEPT 근거 미리 보기 화면. R14: 다시 가져간 실행은 자기 출력만. `afb99aa`(Migration 0060, docs/77): run별 출력 원장 — 시도 안의 (변형, 시드, 반복) 자리와 run_id마다 출력 하나(API 409·DB 유일 색인), 보고·승인 때 원장 대조, Runner가 출력을 만든 run 신원 전송. R15 `825e96e`: 출력↔run 대응을 추측하지 않음(모호하면 연결 없이 FAILED), STALE_ATTEMPT 코드, MCAP 스트리밍 업로드, Job 상세의 파생 Episode는 조회자 권한대로, 목록 Package 조건·페이지. `4a8a02f`(docs/79): GPU 실행 대상 선택(설정 파일, 여유 메모리·라벨)과 작업 폴더 NAS 미러. `e299b36`(docs/80): Runner가 원본 기록을 정본 Manifest 크기·SHA-256으로 내려받아 MDE 명령에 넘김. `48ef57a`(docs/82): MDE 기록 재생 도구(kinematic·Isaac Lab)로 REPLAY→검수 대기 E2E, 실제 CLOiD 기록(60 s, 52 관절)을 이 PC에서 재생. R16 `603f5a3`(docs/83): 출력 신원 충돌 거절·순서 무관, 업로드 실패 전파·바이너리 PUT, 시도·실행별 작업 폴더와 실행 기록(입력 SHA-256), Job 응답 전체 접근 권한 투영, 목록 cursor 끝까지 — GPU 서버 실행 인수·이전 출력 채택은 다음 |
| 증강 (R3) | Isaac Lab 무작위화(물체·마찰·조명·카메라), 변형마다 파생 Episode, 시드·환경 지문, CoC 단계 상속(MDE Job 계약 재사용) | 플랫폼 계약 구현 `5e26ee4`(AUGMENT Job, 증강 사전·원본 값 포함 범위, CoC 단계 상속), R13: CoC는 유형과 상대 시각까지, 원본 값 판단은 수치 비교(R14: 큰 정수 보존·signed zero) — Isaac Lab 실행은 GPU 확보 뒤 |
| 실로봇 패널 (R4) | zgui에 같은 기록 상태 기계. 실로봇은 ARM·Motion 규칙과 정지 우선 | 실로봇 안전 검토 뒤 |

- 키트 모드 기록은 운동학이 CLOiD가 아니므로 학습 Release에 넣지 않는다(실습 Project 전용).
- 상세: 플랫폼 저장소 docs/72-teleop-recording-to-rfm.md, docs/73·74, R13·R14 검토 응답 docs/75·76, run 출력 원장 docs/77, R15 응답 docs/78, GPU 실행 대상 docs/79, 원본 stage-in docs/80, 고주기 제어·기록 docs/81, 재생 E2E docs/82, R16 응답 docs/83, 그림 6.5.

### 6.21 R17 반영과 개발 순서 (2026-12-21, SRS v0.9.36, 플랫폼 `d182576`·MDE `b4d7cee`)

원본 데이터로 학습·평가하는 경로를 먼저 닫고, 기록 재생·증강은 별도 검증 경로로 병행한다. 두 경로는 학습 Release로 합쳐지는
지점에서 같은 QC·검수·계보·Split 검사를 받는다. 관절 추종 지표나 검수 대기(REVIEW_PENDING)는 작업 성공·학습 데이터 적합성이 아니다.

```mermaid
flowchart LR
  A["ROS 2 다중 센서"] --> B["MCAP 원본 · 수집 Freeze"]
  B --> C["업로드 무결성 · QC · CoC"]
  C --> D["검수된 원본 Episode"]
  D --> E["Dataset Freeze · Split · LeRobot Release"]
  E --> F["실제 학습기 1개 · 평가 · Model Card"]
  D --> G["기록 Package · MDE 재생/증강"]
  G --> H["반복별 파생 Episode<br/>(지표 = 관절 추종, 결과 UNKNOWN)"]
  H --> I["파생 QC · 검수 ACCEPT"]
  I --> E
```

| 순서 | 범위 | 완료 증거 (인수 Gate) |
|---|---|---|
| P1-A 원본 1건 완전 수집 | 실제 Profile의 관측·명령·영상·Clock·Calibration → Save → 업로드 → 실제 QC → 화면 확인 | SQL로 VALID를 지정하지 않은 QC 결과, 원본 MCAP·Manifest Hash, Topic·Frame 측정, 실패·재시도 기록 |
| P1-B 학습 Release 1개 고정 | schema·fps·재표본화(500 Hz → 학습 fps)·mask·원본/파생 같은 그룹 Split·불변 Release | 입력 Episode 집합·mapping·mask Hash, 누수 검사, 재생성 동일성 |
| P1-C 실제 학습기 1개·평가 1회 | TRAIN → 체크포인트 → 고정 평가 Split → Model/Benchmark Card (FR-RFM-013) | 실제 소비 Frame·가중치(제외 Frame 기여 0), 체크포인트·평가 산출물, 실패·재개 실행 기록(Receipt) |
| 병행 P2-D 기록 재생 계약 | 반복별 고유 출력, 모델링하는 조건만 제시, 지표 의미, 오류 투영, 실행 receipt — **R17에서 구현** | 반복 1·2의 같은 실행 경로, 지원 조건 실제 적용, 미지원 사전 거절, 응답 전체 정책 시험 |
| 이후 P2-E 물리·영상 증강 | 물체·카메라·접촉·조명 장면, 작업 판정기, 파생 QC·전문가 ACCEPT | 장면·asset·controller·gravity 고정, 관측 범위·실측 비교, 같은 Release mapping |
| 운영 전 다중 사용자·로봇 | 운영 인증·권한, 동시 수집·quota·lease·백업/복구 | 다른 사용자·로봇 동시 세션, 점유 충돌·회수, DB·객체 복구 일치 |

R17 조치(상세 플랫폼 docs/84):

| ID | 조치 |
|---|---|
| R17-01 | MDE가 반복마다 파생 Episode(반복 k는 `_r<k>`·`:r<k>`) — repeats 2 → run 2·Episode 2 → REVIEW_PENDING |
| R17-02 | 화면은 기록 재생 실행기가 모델링하는 조건(`action_delay_ms`)만 기본값·선택지로, 나머지는 보내기 전에 이유와 함께 막음. 이름 "Replay & augment" |
| R17-03 | `success` → `tracking_within_tol`, 모델링 안 한 관절 제외, `metric_scope=joint_tracking`·`task_outcome_measured=false`, 파생 결과 UNKNOWN |
| R17-04 | 보고·ACCEPT 실패 응답은 볼 수 없는 근거가 있으면 `EVIDENCE_NOT_VISIBLE`만 |
| R17-05·06 | NAS 미러 폴더·프로세스 오류도 receipt의 미러 실패로, 직접 실행의 재사용 `--out`은 `out.previous-<실행>`으로 보존 |
| R17-07·08 | 부분 Job 목록 보존·안내, 기록 재생 시험은 필요한 모듈만 probe, GUI pause 시험은 기록된 pause 길이와 비교 |

---

### 6.22 P1-C 실제 학습기 연결 (2026-12-21, SRS v0.9.37 FR-RFM-013, 플랫폼 `490409c`·`a8c48db`)

TRAIN 감싸개(6.20, 플랫폼 docs/73) 뒤에 시연용 학습기 대신 실제 LeRobot 정책 학습기(`tools/lerobot_masked_train.py`, ACT)를 둔다.
감싸개가 정한 Frame 마스크를 학습기가 지키는 방법과 남기는 증거는 다음과 같다(상세 플랫폼 docs/85).

| 단계 | 방법 | 증거 |
|---|---|---|
| 표본 | Frame별 sampler 가중치 = keep × weight — 제외 Frame(IDLE·E_STOP·가중치 0 Episode)은 표본 시작점이 아님 | `train_log.json`의 소비 표본 수·그중 제외 Frame 수(0이 아니면 실패) |
| 행동 묶음 | 다음 행동 묶음이 제외 Frame에 닿으면 그 뒤를 `action_is_pad`로 덮어 손실에서 뺌 | 마스크로 덮은 행동 수 |
| 대조 | Split을 덮지 못하는 마스크·음수 가중치 거절 | 마스크 SHA-256 |
| 산출물 | LeRobot 형식 체크포인트, 감싸개 실행 기록(Receipt)이 파일별 SHA-256으로 묶음 → 원장·Model Card | `train_receipt.json` |
| 평가 1회 | 같은 Release validation에서 개루프 행동 L1과 평균 행동 기준선 | `metric_scope=open_loop_action_l1`, `task_outcome_measured=false` |

인수(CPU, 합성 Export, 300걸음): 표본 1,200 중 제외 Frame 0, 손실 56.0 → 2.4, validation 행동 L1은 기준선의 0.64배.
합성 데이터라 성능 주장이 아니라 학습·마스크 동작 확인이다. rdf-dev의 model-worker는 플랫폼 `tools/`와 학습기 Python 환경을
읽기 전용으로 붙이고 실행기 명령을 설정으로 받는다(GPU 미연결, 내려받기 없음).

남은 것: 실제 CLOiD Release(P1-A·P1-B 뒤) 학습·평가, GPU 학습, 다른 학습기(GR00T·π0)의 같은 마스크 계약, 폐루프 평가(작업 판정기).
2026-12-24: 실제 CLOiD Release의 학습·평가와 GPU 학습은 6.26에서 했다. 다른 학습기 중 SmolVLA는 같은 마스크 계약으로 붙였다.

#### 6.22.1 R18 반영 (2026-12-21, 플랫폼 `d0d48ef`, 상세 플랫폼 docs/86)

| ID | 문제 | 조치 | 증거 |
|---|---|---|---|
| R18-01 | 실행기 설정이 Worker에만 있어 API가 TRAIN 등록을 거절 | 실행기 설정을 api·worker·model-worker 공유 환경으로 — 등록 때 고정한 protocol = 실행 protocol | compose 두 서비스 → 같은 protocol 시험, HTTP 등록 201·QUEUED |
| R18-02 | Worker가 학습 Split만 준비해 validation 평가가 빠짐 | 관리자 고정 명령의 `{validation_dir}` → protocol `auxiliary_splits: [validation]`(hash 포함). 같은 Manifest의 validation만 파일별 hash 확인, test 제외, 없으면 실행 전 INPUT 실패 | validation만 준비·test 없음, 없는 Release는 학습기 미호출, **실제 ACT HTTP→Worker→SUCCEEDED·평가 완료** |
| R18-03 | 빈 평가가 0 오차, 잘못된 평가 예산·학습률 허용 | 평가 상태 DONE·NOT_RUN(사유, 값 null)·INVALID, 유효 측정 수·평가 Split hash, 비유한 손실 정지 | 학습기 경계 시험 9, 평가 상태 시험 |
| R18-04 | 저장된 실패 사유가 다른 권한 조회에서 QC 사실 노출 | 구조화된 연결(Job↔파생 Episode)로 못 보는 근거가 있으면 상태·이력 사유 글 전체를 일반 사유로(목록·상세), 원장 유지 | 제한 검수자 일반 사유, 전체 검수자 원문 |

```mermaid
flowchart LR
  A["관리자 실행기 설정 (api·worker 공유)"] --> B["TRAIN 등록 — protocol 고정 (auxiliary_splits)"]
  B --> C["Worker: train + validation 준비 (Manifest hash, test 제외)"]
  C --> D["TRAIN 감싸개: Frame 마스크"]
  D --> E["ACT 학습 (제외 표본 0, 비유한 손실 정지)"]
  E --> F["validation 개루프 평가: DONE · NOT_RUN · INVALID"]
  F --> G["산출물 · 실행 기록(Receipt) → 원장 · Model Card"]
```

남은 인수: 실제 CLOiD 원본 QC(P1-A) → Release 고정(P1-B) → 그 Release의 TRAIN·평가, 체크포인트 묶음 hash·재로딩 → EVAL → JUDGE,
GPU 학습, SSH GPU 서버, 다중 사용자·로봇, 실행기 capability API.

#### 6.22.2 R18 남은 사항 (2026-12-21, 플랫폼 `09d317c`·MDE `4e95997`, 상세 플랫폼 docs/87)

| 항목 | 구현 | 증거 |
|---|---|---|
| 정책 묶음 | 학습기가 정책·전처리·후처리·학습 기록을 결정적 tar 하나로 저장(파일별 SHA-256 목록). TRAIN의 CHECKPOINT는 하나, 그 hash가 Model Card·EVAL·JUDGE의 체크포인트 hash | 같은 파일 재묶음 = 같은 hash, 실행 기록(Receipt) hash = 묶음 hash |
| 실제 EVAL | 묶음 검사(상대 경로·목록·hash) → 새 프로세스 재로딩 → Split Frame마다 예측(Judge J2 형식), 변조·목록 밖·경로 탈출은 거절 | 실제 ACT: HTTP TRAIN → 묶음 → EVAL → 검토 Model Card → JUDGE |
| validation 제외 규칙 | 평가 Split의 CoC에서 학습과 같은 규칙(감싸개 policy)으로 자체 마스크 — 학습 마스크 재사용 안 함 | validation IDLE Frame 평가 제외 |
| 재생 능력 선언 | Package 목록 응답에 실행기 능력(관리자 설정) → 화면이 고정 목록 대신 사용 | 마찰을 선언하면 마찰 증강 전송 |
| 재시도 출처 id | MDE: 시도 k>1 파생 출력의 원천 사건 id에 `:a<k>` — 같으면 중복 캡처로 Release 거절되던 문제 | 시도 1 = 예전 id, 시도 2·3 서로 다름 |
| 업그레이드 도구 | 재기동이 바꾸는 설정은 이름을 적어서만 받아들임(`--accept-config`), DB 접속은 기존 전환 모드만 | rdf-dev 반영 |

```mermaid
flowchart LR
  T["TRAIN (ACT)"] --> B["policy_bundle.tar<br/>(파일별 SHA-256)"]
  B --> MC["Model Card<br/>(묶음 hash, 검토)"]
  B --> EV["EVAL: 묶음 검사 → 새 프로세스 재로딩 → 예측"]
  EV --> J["JUDGE J2"]
  MC --> J
  J --> R["실행 기록(Receipt): 묶음·예측·Release hash"]
```

#### 6.22.3 R19·R20 검토 반영 (2026-12-21~22, 플랫폼 `0602c0c`·`d9ca293`·`c0d37e7`, 상세 플랫폼 docs/90·91)

| 항목 | 구현 | 증거 |
|---|---|---|
| 학습 Split | TRAIN은 train Split만(API 422, 큐에 있던 실행도 Worker가 내려받기 전 거절) | 통합 시험 |
| 예측 생산 계보 | JUDGE 예측 → 생산 EVAL 원장 행 대조(같은 Project·Release·Split·체크포인트 artifact, SUCCEEDED) — API 409, Worker, Migration 0061 | 다른 체크포인트로 만든 예측 혼합 거절 |
| 체크포인트 identity·원장 참조 | Model Card가 검토한 체크포인트 artifact id = 판정 대상(hash와 함께), 실행 입력 참조 = 산출물 원장 행, 내려받기는 원장 행 값 — Migration 0062 | 같은 바이트의 다른 학습 산출물 거절, 원장과 다른 참조 거절 |
| 평가 CoC 근거 | 구간 유형 = 기준 분류(rdf-pack), 구간 중복·번호·Frame 값·Episode 가중치 검사 → 손상은 INVALID(종료 5), 학습 감싸개도 실패 | 실제 ACT: IDLE 유형 null·중복·NaN 가중치 → INVALID |
| 수치 guard | 비유한 손실·기울기·학습 뒤 가중치 → 저장 전 종료 6, 평가 batch 예산 | 전용 실패 시험 |
| 진단 보존 | 실패·취소(성공 직후 취소 포함) 시도의 허용 로그만 시도별 LOG, 체크포인트는 등록 안 함 | 재시도·늦은 취소 통합 시험 |
| 기록 시나리오 가시성 | 기록에서 만든 시나리오·Seed 변형은 원본 Episode 접근 정책으로 목록 투영(한 질의) | 다른 기관 사용자에게 숨김 |
| 손 속도 | 승인 손 속도(hand_max_vel)·URDF 속도 상한, URDF에 적힌 잘못된 속도는 시작 거절 | 손 계약·URDF 경계 시험 |

rdf-dev: 2026-12-22 Migration 0062 적용(기존 행 위반 0). 남은 인수: 실제 CLOiD 원본 P1-A→B→C, 다중 사용자·로봇 운영, 같은 바이트의 다른 학습 산출물에 대한 계보 정규화 정책.

### 6.23 내부 점검 IR1 반영 (2026-12-22, SRS v0.9.41, 플랫폼 `b597e37`)

외부 검토가 아니라 저장소 안에서 한 점검이다(백엔드 정확성, 인증·권한, 대시보드). 항목과 시험은 플랫폼 docs/92.
Migration은 없고 API는 0.1.1이다. 다른 PC에서 고치고 시험했으며 rdf-dev에는 아직 반영하지 않았다.

| 영역 | 닫은 것 | 확인 |
|---|---|---|
| Job 재시도 | 실패한 시도는 2·4·8…초(상한 설정값) 뒤에 다시 대기 — 지연 없이 다시 잡혀 실패 한도를 연달아 쓰던 것. 첫 QC가 재시도를 다 쓴 Episode는 `--retry-failed-qc`로 재예약 | 통합 시험(대기 시각·재예약) |
| 감사 기록 | 한 요청에 승인된 Stream과 승인 없는 Stream이 섞여도 반출 감사 행이 남는다(거부 감사가 요청 Transaction을 되돌리며 지우던 것) | 통합 시험 — 고치기 전 함수로는 실패 |
| 입력 검사 | 모델 실행 설정, Dataset 후보 조건, 분할 정책의 형식 오류는 500이 아니라 422 | 단위 시험 |
| 모델 실행 | 재예약 때 남은 취소 요청 지움, 회수된 시도의 실행기 중단, 원장이 받을 수 없는 산출물 이름은 올리기 전 실패, 취소와 Worker의 잠금 순서 통일, 철회된 Release의 대기 실행은 시작하지 않음 | 단위·통합 시험(잠금 순서와 실행기가 실제로 멈추는 것은 재현하지 않음) |
| MDE Job | 임대가 한도(기본 5회, 설정값)만큼 끝나면 다시 대기시키지 않고 실패로 닫음 | 통합 시험 |
| 소유기관 범위 | Archive·복원·보존 보고는 호출자 기관 소유 Episode만(다른 기관은 개수), 정기 Archive는 정책을 켠 관리자의 기관, Project 정책은 소유기관 관리자·플랫폼 관리자만 | 통합 시험(두 기관) |
| 게이트웨이 | 서명 URL 경로는 객체 하나의 GET·HEAD·PUT만 저장소로(목록·DELETE·POST는 403). 교외 공개 점검이 개발용 저장소 Key를 FAIL로 | 설정 검증, 임시 게이트웨이에서 요청별 응답 확인 |
| 대시보드 | Project 변경·로그아웃 때 앞 수집 PC·앞 사용자 내용 정리, 입력 중인 양식을 새로 고침이 지우지 않음, 망 끊김 안내, 계보 거절 사유 표시, Review 상태 필터, 역할에 맞는 Review 단계, 작업 화면 자동 갱신 간격, 화면 대비·여백·좁은 화면 | 브라우저 시험 묶음 통과(새 동작 전용 시험은 일부만) |

시험(플랫폼 `89565a3`, `git archive` 사본): API·통합·브라우저(Keycloak·공식 LeRobot·MDE adapter 포함) 792, QC 107, rdf-pack 43,
Judge 100, rdf-lerobot 110, tools 342 — 실패 0.

**넣지 않은 것.** Save data의 기관 검사는 넣었다가 뺐다: 한 기관의 수집 PC에서 다른 기관 사람이 저장하고 Episode가 저장한
사람의 기관 것이 되는 공동 수집은 정해 둔 동작이다(R2-04·R2-09 시험).

**남은 결정.** 다른 기관 사람이 수집 PC의 NAS 보관 폴더를 바꾸는 것, API가 저장소 root Key로 서명하는 것(권한을 줄인 계정으로),
대시보드 스크립트(6,180줄)와 Worker 운영 명령의 분리, rdf-dev 반영(게이트웨이 설정은 게이트웨이를 다시 올려야 적용).

#### 6.23.1 IR1 후속 (2026-12-22, SRS v0.9.42, 플랫폼 `787bc1a`)

6.23 뒤에 같은 점검에서 이어서 한 것이다(docs/92 2.3~2.6절). 요구사항이 바뀐 것은 로그인 뒤 주소 유지(FR-ADM-001) 하나이고,
나머지는 구조와 화면이다. Migration 없음.

| 영역 | 한 것 | 확인 |
|---|---|---|
| 대시보드 스크립트 | 한 파일(6,249줄)을 `app/dashboard/js/`의 11개 파일로 나눔(내용 변경 없음 — 이어 붙이면 나누기 전과 byte 동일). 내보낼 때는 목록 순서대로 이어 붙여 같은 주소 하나로(`app/dashboard_assets.py`). 빌드 단계 없음 | 폴더 = 목록, 조각은 따로 내보내지 않음, 설치본에 11개 포함, 화면 콘솔 오류 없음 |
| 로그인 뒤 주소 | OIDC 로그인을 거치면 Episode 바로가기·범위·구역이 사라지던 것 — 로그인 전 주소를 보관했다가 상태 확인 뒤 되돌리고 링크를 다시 읽음 | 실제 Keycloak 개발 realm 왕복(Chrome): 고치기 전 실패, 고친 뒤 통과. 저장소 시험은 정적 확인 |
| 자산 재확인 | 자산에 내용 hash ETag·no-cache, 같으면 304 | 단위 시험 |
| 상태 표시 | 모든 패널이 같은 상태→색 규칙, 글자로만 보이던 상태를 배지로, 잘린 목록(처리 8건·카드 200건) 안내 | 브라우저 시험 묶음 통과 |
| 단추와 역할 | 서버가 거절할 단추를 숨김: Review 단계, Run checks, MDE Cancel, 마지막 검토자의 Publish | Review 단계는 전용 브라우저 시험, 나머지는 묶음 통과 |
| Worker 구조 | 다시 예약하는 운영 명령을 `app/requeue.py`로(내용 그대로, 이름 다시 내보냄) | 통합 시험 묶음 통과 |
| 질의 정리 | Model Card 목록의 카드당 질의를 목록 전체 두 질의로, "볼 수 있는 Episode" 질의를 한 곳으로 | 통합 시험 묶음 통과 |
| 학생 포털 | 로그인 시도를 암호 확인 전에 먼저 세고 실패가 아니면 되돌림 — 동시에 보낸 요청이 한도를 함께 지나가지 못하게 | 단위 시험(SQLite·PostgreSQL). 동시 요청 자체는 재현하지 않음 |

시험(플랫폼 `a2b3b75`, `git archive` 사본): API·통합·브라우저(Keycloak·공식 LeRobot·MDE adapter 포함) 799, tools 342 — 실패 0.

**하지 않기로 한 것.** 대시보드의 ES module 전환(공유 상태 전면 수정과 브라우저 시험 18개 재작성이 필요하고, 읽고 고치는 단위는
파일 분리로 이미 나뉨), 거부 감사를 별도 DB 연결로 쓰기(요청이 아직 커밋하지 않은 행을 기다리며 서로 멈출 수 있음), 네 대기열의
재시도 계산을 한 함수로 모으기(규칙이 실제로 다르고 회귀 위험이 큼).

### 6.24 Episode 속성의 세 종류: 근거 · QC · ODD (2026-12-22, SRS v0.9.43 FR-QC-011)

실제 로봇 녹화를 대시보드에서 보면서 나온 요청이다("Evidence, QC, ODD 기반 데이터 속성이 잘 구분되도록"). 세 가지는
성격이 다른데 화면과 응답에서 섞여 있었다.

| 섞여 있던 곳 | 내용 |
|---|---|
| ODD 응답과 ODD 탭 | 수집 근거 고정 상태(`collection`, 시각·hash)가 ODD 판정과 함께 나왔다. |
| ODD 속성의 `evidence` 목록 | QC Rule 결과, CoC 구간, 신호 표본이 한 이름 아래 들어 있었다. QC 측정값 전체가 ODD 쪽에 다시 실렸다. |
| 대시보드 "Evidence" 탭 | 근거가 아니라 커서 위치의 CoC 구간 설명이었다. |

**정의와 경계.**

| 종류 | 묻는 것 | 값의 모양 | 언제 바뀌나 | 담지 않는 것 |
|---|---|---|---|---|
| 근거(EVIDENCE) | 무엇을 어떻게 기록했고, 그대로임을 어떻게 아는가 | 값: 출처, 시각, Manifest·Stream hash, 수집 근거 고정 상태 | 등록과 최초 처리 뒤 고정 | 판정(PASS/WARN, IN/OUT) |
| 품질 판정(QC) | 이 데이터가 쓸 만한가 | Rule별 PASS/WARN/FAIL, 측정값, 기준, 종합 품질 | Ruleset이 바뀌어 다시 실행할 때 | 운영 조건 |
| 운영 조건(ODD) | 어떤 조건에서 얻은 데이터인가 | 차원별 속성값과 IN/BOUNDARY/OUT/UNRESOLVED | ODD Definition이 바뀌어 다시 판정할 때 | QC 측정값, 수집 근거 고정 상태 |

- 근거의 `FROZEN`은 "고정됐다"이지 "좋다"가 아니다. 근거 쪽에는 판정 배지를 쓰지 않는다.
- ODD 속성이 다른 것을 바탕으로 할 때는 바탕의 종류를 적는다: `QC`(Rule 이름과 결과), `COC`(구간), `SIGNAL`(신호 표본),
  `REFERENCE`(등록 정보 등). QC 결과는 가리키기만 하고 측정값을 다시 싣지 않는다.
- CoC 구간은 세 종류 어디에도 넣지 않는다. 사람이 붙인 라벨이며 따로 다룬다(FR-ING-018).

**데이터 구조.** `GET /api/v1/episodes/{id}/attributes`가 문서 `rdf-episode-attributes/1`을 준다. 새로 계산하거나 저장하지
않고, Episode 상세와 ODD 응답을 같은 권한으로 읽어 다시 묶는다(`app/episode_attributes.py`, 입출력 없는 순수 함수).
Migration 없음.

| 부분 | 내용 |
|---|---|
| `evidence` | `status`(수집 근거 고정 상태)와 묶음 `origin`·`integrity`·`streams`·`freeze`. 각 항목은 `id`·`name`·`value`. |
| `qc` | `verdict`(종합 품질), `ruleset`, `ran`, `counts`, `not_passed`, `rules`. |
| `odd` | `summary`, `recording`, `definition`, `classifier`, `dimensions[].attributes[]`(값·판정·사유·`basis`), `needs`, `snapshot`. |

기존 `/odd` 응답은 그대로 둔다(수집 PC 에이전트와 다른 판정용 Definition 조회가 쓴다).

시험(플랫폼 `56d781b`를 그대로 받아, 2026-12-22 G835LW): API·통합·브라우저(공식 LeRobot·MDE adapter 포함) 801 통과,
Keycloak이 필요한 2건은 건너뜀. tools 342, QC Worker 107. MDE `32e90a3`의 녹화·Quest·zgui 시험 90 통과(node가 필요한 7건 건너뜀).
추적성 행과 시험 기록은 플랫폼 `50a11e8`.

**화면.**

| 화면 | 바꾼 것 |
|---|---|
| 대시보드 Episode 상세 | 탭을 `CoC`(커서 구간, 예전 "Evidence" 탭) · `Evidence` · `QC` · `ODD` · `Review` · `Details`로 나눴다. 세 종류의 탭은 색 점(파랑·주황·청록)과 머리말(종류, 역할, 뜻)을 가진다. 수집 근거 고정 문구는 ODD 탭에서 Evidence 탭으로 옮겼다. ODD 속성의 "Based on QC" 단추를 누르면 QC 탭의 그 Rule 줄로 간다. 요청은 `/odd` 대신 `/attributes` 한 번이다. |
| 수집 PC 제어 화면(MDE `tools/cloid_recordings.py`) | 녹화 목록 창에 `Files`·`Evidence`·`QC`·`ODD` 탭. 등록 전에는 이 PC가 가진 근거만 나오고, QC·ODD는 "등록 뒤 계산"이라고 적는다. 등록된 녹화는 위 문서를 받아 보여 준다. |

#### 6.24.1 수집 PC 제어 화면의 녹화와 카메라 재생 주기 (2026-12-22, SRS FR-ING-021·FR-ING-022)

같은 날 실제 로봇(카메라 6대, 30 Hz)으로 녹화하며 넣은 것이다. 그때까지 녹화 한 번은 손으로 치는 네 단계였다
(컨테이너에서 `ros2 bag record`, `rdf-pack.json` 작성, scp와 SHA-256 비교, 접수 명령).

| 항목 | 설계 |
|---|---|
| 녹화 상태 기계 | `IDLE → RECORDING → STOPPED → SAVED → ARCHIVED`(MDE `tools/cloid_recorder.py`). 로봇에서는 Topic을 받아 적기만 한다. 명령·컨트롤러 전환·삭제 없음. |
| 단계(CoC 구간) | 시작 때 고른 단계가 첫 구간, 단계 표시마다 다음 구간. 시각은 PC 누른 시각을 로봇 시계로 옮겨(시작 때 ssh 왕복으로 잰 차이) bag 시작 기준으로 바꾼다. 구간은 기록 전체를 덮는다. |
| plan 연동 | cup plan의 단계가 실행되기 시작하면 그 단계의 구간을 자동으로 표시한다(대응표는 설정 파일). |
| 저장 | 로봇 → PC 복사, 파일마다 SHA-256 비교, 결과와 구간을 `rdf-pack.json`으로. 맞지 않으면 완성된 폴더로 두지 않는다. |
| NAS 보관·등록 | 플랫폼 접수 도구(NAS 원본 → 점검 → 등록 → 업로드)를 부른다. 접수 설정이 없는 PC는 NAS 복사와 SHA-256 기록만. 실패하면 PC 폴더는 그대로 두고 다시 누를 수 있다. |
| CoC 편집 | 등록 전의 녹화만: 단계 바꾸기, 경계 옮기기, 나누기, 합치기. 빈틈·겹침·모르는 단계는 저장 거절. 등록된 뒤에는 읽기 전용(등록본과 어긋나지 않게). |
| Quest | VR 안의 REC 단추로 시작·정지. 단추 글자가 PC의 녹화 상태를 따라간다. 저장은 PC에서만. |
| 카메라 재생 주기 | 원본은 30 fps인데 재생용 묶음만 초당 4장이었다(`qc/filmstrip.py`). 카메라 주기로 뽑고 Topic당 1,800장(30 fps로 60 s)을 넘으면 간격을 넓힌다. 플레이어 넘김 간격 100 ms → 33 ms. `filmstrip-v0.5`. |

확인: 실제 로봇 녹화 5건이 이 경로로 등록됐다(20~48 s, Topic 24개, 카메라 6대 각 30 Hz). 품질은 모두 WARNING이며
원인은 카메라 Calibration 미등록(QC-CALIBRATION)과 로봇 쪽 재발행 명령의 시각 0(QC-TIME-ALIGN)으로, 녹화 경로와 무관하다.
남은 것: 등록된 Episode의 CoC를 대시보드에서 고치는 화면은 없다(API의 정정 기록만 있음). Quest 단추는 실제 헤드셋 확인 전.

#### 6.24.2 후속: 재생 프레임, stamp 없는 Topic, CoC 정정 화면 (2026-12-22, SRS v0.9.44)

6.24.1 뒤에 남아 있던 세 가지를 처리했다(플랫폼 docs/93 8절). Migration은 없다.

| 항목 | 설계 | 요구사항 |
|---|---|---|
| 재생 프레임 | `filmstrip-v0.6`. 기록이 짧아 간격을 넓힐 필요가 없고 Topic의 프레임이 상한(1,800장) 이하이면 모두 싣는다. 시간 칸에서 한 장씩 고르면 카메라 주기의 흔들림 때문에 한 칸에 두 장이 들어가 한 장이 빠졌다(30 Hz 기록에서 약 4%). 긴 기록은 전과 같이 모든 Topic이 같은 넓힌 간격을 쓴다 | FR-ING-021 |
| stamp 없는 Topic | `qc-v0.18`. Task Profile의 `time_alignment.unstamped`에 Topic을 적는다. 그 Topic의 모든 메시지 stamp가 0이면 QC-TIME-ALIGN은 경고하지 않고 `declared_unstamped`와 `time_base: log_time`을 결과에 적는다. 하나라도 stamp가 있으면 선언과 다르므로 다른 Topic과 같이 잰다. CLOiD Profile은 `/joint_motion_controller/command`를 선언한다: 로봇의 motion bridge가 다시 내보내는 명령이라 stamp가 항상 0이다 | FR-QC-002 |
| CoC 정정 화면 | Episode 상세 CoC 탭의 편집기. 수집자 구간의 종류·끝 시각·설명을 고치고, 커서 위치에서 나누고, 다음 구간과 합친다. 끝 시각을 옮기면 맞닿은 다음 구간의 시작이 함께 바뀐다. 저장은 기존 정정 API(`POST /episodes/{id}/corrections`)로 하며 사유가 필수다. 손대지 않은 구간은 받은 식별자와 ns 시각을 그대로 돌려보낸다. Data steward와 Platform admin에게만 보이고 배포된 Episode에는 없다. 권한과 규칙의 판정은 서버가 한다 | FR-ING-017 |

이미 등록된 Episode는 재생 묶음과 QC를 다시 만들어야 새 규칙이 적용된다(Worker의 `--requeue-preview`, `--requeue-qc`).

시험(플랫폼 `a979886`, 추적성 `a113c49`, 2026-12-22 G835LW): API·통합·브라우저 802 통과(Keycloak이 필요한 2건 건너뜀), tools 342, QC Worker 109.

#### 6.24.3 수집 PC 녹화 화면: 간결화와 손실 방지 (2026-12-22, SRS v0.9.45, MDE `698f064`)

6.24.1의 녹화 기능을 다듬었다. 로봇에서는 여전히 받기만 한다(동작 명령·제어기 변경·삭제 없음). 사용법은 MDE 저장소의
`docs/CLOID-RECORDING-MANUAL.md`, 수집 기준은 `docs/CLOID-RECORDING-GUIDE.md`.

| 항목 | 설계 |
|---|---|
| 화면 | 지금 누를 수 있는 단추만 한 줄에 보인다(대기: 시작, 녹화 중: 단계 표시·정지, 정지: 결과·저장·버림). 상태는 색이 있는 한 줄이고 긴 문구는 tooltip과 기록에 남는다 |
| 녹화 중 손실 방지 | 기록 프로그램의 쓰기 버퍼 1 GB(기본 100 MB는 카메라 6대 약 2초 분량). 로봇 저장 공간이 기준(5 GB) 아래면 시작 거부. 5초마다 파일 크기 증가·남은 공간·경고 줄 수를 읽기 전용으로 확인 |
| 조용한 로봇 | 시작 직후 관절 상태 Topic 한 건을 3초 기다린다. 나오지 않으면 바로 알리고, 정지 때 계속 나와야 하는 Topic 가운데 한 건도 없는 것을 이름으로 알린다 |
| 저장 때 손실 검사 | 복사한 MCAP의 메시지 색인에서 시각만 읽는다(메시지를 풀지 않음, 2 GB에 0.1초 미만). 계속 나와야 하는 Topic에서 평소 간격의 2.5배(그리고 20 ms)보다 긴 빈 구간을 세고, 그 사이에 들어갔을 메시지 수를 추정 유실로 적는다. 움직일 때만 나오는 Topic은 세기만 한다. 결과는 녹화 폴더의 숨김 파일로 남긴다(intake가 숨김이 아닌 파일을 모두 Stream 후보로 읽기 때문) |
| 저장 한 번으로 등록 | 저장이 NAS 보관과 등록(기존 intake)까지 이어지고, 등록된 Episode의 QC 판정을 속성 문서(6.24)에서 읽어 상태 줄에 보인다. 필수 Topic이 빠진 녹화는 자동으로 넘기지 않는다 |

확인(2026-12-22): MDE 시험 100 통과(node가 필요한 7건 건너뜀). 같은 날 녹화 5건의 손실 검사에서 카메라 6대는 빈 구간이 없었고,
한 건에서 관절 상태·IMU 약 10건의 유실(가장 긴 빈 구간 32 ms)이 나왔다. 실제 로봇 자체 검증 때는 로봇 제어기가 꺼져 있어
조용한 로봇 경고와 자동 넘김 보류는 확인했고, 새 코드로 Episode 등록까지 가는 경로는 확인하지 못했다.

#### 6.24.4 녹화 설정 화면과 기준 대조 (2026-12-22, SRS v0.9.46)

**설정 화면.** 녹화 칸의 Settings에서 PC마다 다른 값(PC 폴더, NAS 폴더, 대시보드 주소, 데이터 팩토리 주소, 로그인 이름, 접수 명령,
저장 때 자동 넘김, 로봇 여유 공간 기준)을 바꾼다. Test는 아무것도 바꾸지 않고 폴더 쓰기·NAS 마운트·접수 프로그램·데이터 팩토리
응답을 줄마다 알려 준다. Save는 수집 PC의 설정 파일(git 제외)에 합쳐 쓰고 실행 중인 녹화기에 바로 적용하며, 녹화 중에는 거부한다.
접수 명령은 화면의 NAS 폴더·주소·이름을 인자로 받는다. 비밀번호·토큰을 넣는 칸이 없고, 명령에 들어 있으면 저장을 거부한다.

**기준 대조.** 2026-12-22에 넣은 것을 아키텍처(6.1 실로봇 데이터 경로), SRS, SDP와 맞춰 보았다.

| 기준 | 본 것 | 결과 |
|---|---|---|
| 6.1 데이터 경로: 데이터 팩토리 쪽은 구독·기록만 | 녹화기가 로봇에 보내는 명령(기록 시작·정지, 파일·디스크 읽기, Topic 한 건 받기) | 맞음. 동작 명령·제어기 전환·삭제가 없다(시험이 명령 문자열을 확인) |
| FR-ING-022 접수 절차(원본 보관·SHA-256 → 점검 → 등록 → 업로드 → QC), 실패한 기록을 지우지 않음 | 녹화 칸의 Save·To NAS | 맞음. 기존 접수 도구를 그대로 부르고, 실패하면 PC의 폴더가 그대로 남아 다시 넘길 수 있다 |
| FR-ING-023 원본은 NAS에, PC 디스크로 대신 보관하지 않음, 이전 설정과 변경 값 보존 | 녹화 설정 화면, 접수 명령 없이 NAS에 복사하는 경로 | **다름 → 고침.** 아무 폴더나 받았고 이전 값을 남기지 않았다. 네트워크 마운트만 받게 하고(손으로 적는 예외 설정 하나), 이전 파일과 바뀐 값을 남긴다 |
| FR-ING-008 등록된 기준정보 Version은 바꿀 수 없음 | CLOiD Profile에 stamp 없는 Topic 선언을 넣은 변경 | **다름 → 고침.** Task Version을 그대로 두고 QC 기준만 바꿔, 이미 등록된 DB에서는 Profile 적재가 거부됐다. Task `papercup-grasp@0.3`, Profile `cloid-v1-papercup-0.4`로 올렸다(플랫폼 `a2bd7a4`, MDE `6a0adaf`). 0.2로 등록된 Episode는 그 기준 그대로 남는다 |
| FR-QC-002 선언된 stamp 없는 Topic | 새 Profile로 실제 기록을 판정 | 맞음. QC-TIME-ALIGN 통과, 결과에 선언과 시간축(log_time) 기록 |
| FR-QC-011 속성 세 종류 | API 문서, 대시보드 탭, 녹화 목록 창 | 맞음(6.24) |
| FR-ING-017 정정 규칙(사유·이전 값·배포본 불가·식별자 유지) | 대시보드 CoC 정정 편집기 | 맞음. 기존 정정 API만 쓰고 식별자를 그대로 돌려보낸다. 실제 Episode에서 저장까지 눌러 보지는 않았다 |
| FR-ING-021 재생 | 다시 만든 재생 묶음 | 맞음. 카메라 6대 프레임 수 = 메시지 수 |
| 6.1 그림, 8.5, 9장 UI-3의 서술 | 문서 | 옛 내용(QC `qc-v0.13`, 기록 점검 도구, 탭 구성)이 남아 있어 현재 구현으로 고쳤다 |

남은 차이: 수집 PC 녹화 설정의 변경 기록은 플랫폼 감사 이력에 올라가지 않는다(수집 PC 이벤트 기록에만 남음). 접수 에이전트의
설정(8.5)처럼 대시보드에서 보거나 바꾸는 기능은 없다.

### 6.25 6대 대표공정 Isaac Sim 환경 (2026-12-23, SRS v0.9.47 FR-MDE-010, MDE `fcdce73`)

SRS 3.4의 여섯 공정마다 공장 작업 셀(홀, 포장 테이블, 컨베이어) 위에 대상물을 놓은 Isaac Sim 5.0 장면과 성공 판정을 만들었다.
지금은 **장면, 초기 상태, 성공 판정**까지이고 상태는 잠정이다.

![6대 대표공정 Isaac Sim 환경 — 왼쪽은 시작 상태, 오른쪽은 목표를 채운 정답 상태](process-envs.jpg)

위에서부터 토트 박스 이송, 토트 박스 적층, 비전 불량검사, 포장 마감, Bin Picking, Kitting이다. 로봇은 손이 닿는 자세로 서 있기만 하고, 정답 상태는 사람이 정한 자리에 대상물을 놓고 물리를 돌린 결과다(로봇이 옮긴 것이 아니다).

| 공정 | 환경에 놓이는 것 | 성공 판정 |
|---|---|---|
| 토트 박스 이송 | 짐 2개가 든 토트, 놓을 구역 | 토트가 구역 안에 있고 짐이 토트 안에 남아 있다 |
| 토트 박스 적층 | 상자 3개, 쌓을 구역 | 구역 위에 3단, 어긋남 0.03 m 이내 |
| 비전 불량검사 | 하우징 4개(1개에 흠 표시), 검사 받침, OK 통·NG 통, 검사 카메라·조명 | 흠 있는 것은 NG 통, 나머지는 OK 통 |
| 포장 마감 | 덮개 4장이 열린 상자, 완충재, 제품, 테이프 건 | 완충재·제품이 상자 안, 덮개 4장이 10° 이내로 닫힘 |
| Bin Picking | 부품 20개가 섞인 통, 내놓을 트레이 | 부품 5개 이상이 트레이 안 |
| Kitting | 6칸 kit tray, 부품 통 3개(부품 3종 각 3개) | 칸마다 정해진 부품이 하나씩 |

**구성.** 설정 파일 하나(버전 0.1)가 공정별 대상물·초기 상태·목표를 담는다. 배치 계산과 성공 판정은 시뮬레이터 없이 도는
모듈이라 CI에서 시험하고, 같은 판정을 Isaac Sim 장면의 물리 결과에 그대로 쓴다. 장면은 USD 파일로도 저장한다.

**스스로 하는 검사.** 장면을 띄우기 전에 배치를 본다: 대상물이 받침을 벗어나지 않는가, 서로 겹치지 않는가, 목표가 가리키는
대상물이 있고 움직일 수 있는가, 시작 상태가 이미 목표를 채우고 있지 않은가. 장면에서는 상태 두 개를 물리 3 s(120 Hz) 돌린 뒤
판정한다.

| 상태 | 통과 조건 |
|---|---|
| 시작 | 가만히 있어야 할 대상물이 10 mm 넘게 움직이지 않고, 아무것도 떨어지지 않고, 목표는 채워지지 않음 |
| 정답 | 목표대로 놓은 자리에서 물리가 가라앉은 뒤에도 목표가 채워짐 |

**결과 (2026-12-23, 개발 PC, 공장 자산 + 로봇).** 6개 공정 × 2개 상태 = 12개 모두 통과했다. 가라앉는 동안 대상물의 최대 이동은
0.0~0.2 mm(Bin Picking은 부품을 20 mm 위에서 떨어뜨리므로 20 mm), 포장 상자 덮개는 시작 135°, 정답 0°였다. 시뮬레이터 없는
시험은 17개가 통과한다.

만들면서 그림과 실행으로 잡아 고친 것: 설정 파일의 키 하나가 참/거짓으로 읽혀 통 안 부품이 테이블 위에 놓인 것, 테이블 자산에
이미 있던 상자와 배치가 겹친 것, Kitting 목표의 이름 무늬가 부품 통까지 가리켜 통을 옮겨도 성공으로 판정된 것(이제 목표가
움직이지 않는 대상물을 가리키면 배치 검사가 막는다), 로봇이 관절이 풀려 테이블로 쓰러진 것.

**손 닿기 점검.** 목표가 옮기라고 하는 대상물마다 시작 위치와 정답 위치 위의 두 지점, 그리고 상자 덮개 끝 네 곳을 손 목표
(모두 50개)로 삼아, 양팔 각각 관절 한계 안에서 1 cm 안에 닿는지 계산한다.

| 로봇 자세 | 닿은 목표 (50개 중) | 몸통과 테이블 모서리 사이 |
|---|---|---|
| 똑바로 선 자세 | 1 | 31 cm |
| 실제 로봇에서 쓰는 작업 자세 | 8 | 26 cm |
| 허리를 0.5 rad 숙인 자세 (환경의 현재 설정) | 50 | 8 cm |

환경의 로봇은 셋째 자세를 잡고 서 있기만 한다. 이 자세는 닿는지만 본 것이다. 균형, 팔의 충돌, 손 방향, 쥐기는 보지 않았고
실제 로봇에서 쓰는 자세도 아니다.

**지금 값의 상태.**

- 치수·질량은 측정값이 아니다. 토트 바닥 치수만 규격값이고 나머지는 공칭값, 질량은 자리 채움 값, 마찰은 시뮬레이터 기본값이다.
- 대상물은 강체다. MDE의 변형 응답 모델은 아직 붙지 않았다.
- 로봇은 움직이지 않는다. Isaac Lab 학습 환경으로 등록하지 않았다.
- 모델이 없어 뺀 것: 테이프 점착, 필름·봉투, 케이블·호스, 투명 창, 폼 insert.
- 공정 목록 자체가 연구계획서 문구 기준이다. 컨소시엄 최종 목록은 미결이다(SRS TBC-017).

**다음 순서.**

| 순서 | 작업 | 선행 조건 |
|---|---|---|
| 1 | 공정 목록, 공정 셀의 테이블 높이와 로봇 위치·작업 자세를 받아 배치를 다시 맞춘다(실제 작업 자세에서는 50개 중 8개만 닿는다) | SRS TBC-017 |
| 2 | 대상물 치수·질량·마찰 실측값으로 공칭값을 바꾸고 잠정 표시를 뗀다 | 시편·측정 |
| 3 | 우선 트윈 2개(6.1의 1차 단계)에 MDE 변형 응답 모델을 연결한다 | 2 |
| 4 | Isaac Lab 학습 환경 등록, 원격조작 기록 재생(FR-MDE-009)과 같은 수집 Profile로 기록 | 1 |
| 5 | 환경 버전을 Scenario Package(FR-MDE-002)의 Task·Asset Version으로 플랫폼에 등록 | 1·2 |

### 6.26 실측 기록 전주기: 학습 · 파인튜닝 · 판정 (2026-12-23~24, SRS v0.9.48 FR-REL-007·FR-RFM-013, 플랫폼 `3c797c7`·`faaa184`)

수집 PC 제어 화면으로 기록한 실측 CLOiD Episode로 Release → LeRobot 변환 → 학습 → 파인튜닝 → Model Card → 평가(EVAL) → 판정(JUDGE)을
처음 끝까지 돌렸다. 모든 실행은 플랫폼 API와 모델 실행 원장을 거쳤고, 수집 PC(GPU 16 GB 1장)의 개발용 스택에서 했다.
수치는 절차가 도는지를 본 것이고 **성능 주장이 아니다**(기록 5건, 작업자 1명). 상세는 플랫폼 docs/94, 학습기는 docs/85.

| 단계 | 결과 |
|---|---|
| 데이터 | 12월 22일 기록 4건(Task 0.2, 2,747 Frame) = Dataset v3, 12월 24일 기록 1건(Task 0.3, 765 Frame) = Dataset v4. 모두 품질 WARNING(카메라 Calibration 기본값) |
| LeRobot 변환 | 상태 52, 행동 27(오른팔 7 + 양손 20), 카메라 6대(480×384), 30 fps |
| 학습 | LeRobot ACT를 처음부터 3,000걸음: v3 31분(손실 23.4 → 0.089), v4 26분 |
| 파인튜닝 | 공개 기반 모델 SmolVLA에서 1,500걸음: v3 11분(손실 1.00 → 0.098), v4 7분. 매개변수 4.5억 중 1.0억 학습 |
| Model Card · 평가 | 실행마다 등록하고 다른 사람이 검토. 평가는 Frame별 예측을 원장에 남김 |
| 판정 | 학습에 쓴 기록으로 평가한 것은 INVALID(규칙대로). **v3으로 학습한 모델을 v4 기록으로 평가한 것은 REPORT** — 처음 성립한 판정 |

학습 대상 Frame의 개루프 행동 오차(rad, v4 기록 465 Frame, 평균 자세 기준선 0.064):

| 모델 | 학습에 안 쓴 기록(v3 학습 → v4 평가) | 학습한 기록(v4 학습 → v4 평가) |
|---|---|---|
| ACT | 0.092 | 0.005 |
| SmolVLA 파인튜닝 | 0.099 | 0.013 |

학습에 안 쓴 기록에서는 두 모델 모두 기준선보다 나쁘다. 4건으로 배운 모델은 새 기록으로 일반화하지 않으며, 기록 수가 답이다.

실측 기록에서 처음 드러난 것과 조치:

| 드러난 것 | 조치 |
|---|---|
| 작업자가 한 명이면 validation·test Split이 생기지 않는다(같은 작업자는 한 Split, 필수 규칙) | 규칙은 그대로 둔다. 다른 Dataset Version의 기록을 평가에 쓰면 판정이 성립한다. 두 번째 작업자의 기록이 있어야 한 Release 안에서 Split이 나뉜다 |
| 명령 Topic이 연속이 아니다(목표 위치를 움직일 때만 보냄, 공백 최대 20 s) | 매핑에 Topic별 「직전 목표 유지」 선택지(FR-REL-007). 잰 유지 시간은 그대로 기록 |
| 첫 명령이 올 때까지의 앞부분이 학습본에서 빠진다(Episode당 14~21 s) | 매핑에 고정 명령 관절 목록과 「첫 명령 전은 측정 위치」 선택지. 12월 24일 기록은 765 → 1,382 Frame. 그 구간에서 관절이 서 있었음을 실측으로 확인(0.5 mrad 이하) |
| Episode마다 명령 관절 집합이 다르다(허리를 움직인 준비 기록) | 그 기록은 Release에서 뺐다. 고정 관절 목록을 주면 목록 밖 명령은 거절된다 |
| Task Version이 다른 기록은 한 Release로 변환되지 않는다 | Dataset Version을 나눴다. 같은 Task Version으로 기록을 모은다 |
| 공개 기반 모델의 입력 한도(상태 32)보다 CLOiD 상태(52)가 길다 | 학습기의 입력 적응 규칙: 명령 관절 27개를 상태로, 카메라 3대. 규칙과 기반 모델 파일 Hash를 기록(FR-RFM-013) |
| ACT 학습 시간의 대부분이 영상 디코딩(CPU)이다 | 그대로. 다음 개선 후보 |

2026-12-24 재확인: 저장된 산출물 38개의 SHA-256 일치, 짧은 새 주기(v3 학습 → v4 평가 → 판정 REPORT) 통과. LeRobot 변환 패키지 자동 시험 113건 통과.

남은 것: 두 번째 작업자의 기록과 같은 Task Version의 기록 추가, 컵으로 다가가는 동작부터 담은 기록, 폐루프 평가(Isaac 재생에서 정책 실행), 공유 개발 스택 적용(승인 뒤).

### 6.27 R21 검토 대응: 행동 라벨 · 대시보드 조작부 · 카드 문서 확인 (2026-12-26, SRS v0.9.49 FR-REL-007·FR-RFM-005)

외부 검토 R21(기준 플랫폼 `4e728d5`)의 수정 목록 8건 가운데 로봇·GPU·운영 환경 없이 고칠 수 있는 것을 고쳤다. 검증된 참고
patch 3개는 그대로 적용했고, 설계 예시로 온 항목은 기존 구조에 맞춰 구현했다. 상세는 플랫폼 docs/95.

| 영역 | 드러난 것 | 조치 |
|---|---|---|
| LeRobot 변환 | 고정 명령 관절 목록이 있는 Topic에서, 명령을 받지 않은 관절의 행동 값이 측정 위치로 채워지고 채운 수에도 남지 않음 | 모든 고정 관절의 첫 명령부터 Frame을 낸다. 끝까지 없으면 빠진 관절을 알리고 실패. 측정 위치로 채우는 것은 매핑에 명시한 경우만(FR-REL-007) |
| 대시보드 작업대 | 타임라인의 버튼이 아래 시간 이동 줄 위에서 클릭을 가로챔. 시간 입력 칸에 긴 값이 다 보이지 않음 | 시간 이동 줄의 겹침 순서를 고정, 입력 칸 폭 확보 |
| 대시보드 메뉴 | 구역 위치와 다른 메뉴가 켜짐. 좁은 화면에서 구역 제목이 위에 붙은 메뉴 아래로 들어감 | 구역의 실제 위치 순서로 고른다. 메뉴의 실제 높이를 재서 구역 이동과 강조 계산이 같은 값을 쓴다 |
| 대시보드 표·편집기 | 좁은 화면의 표 제목이 한 글자씩 줄바꿈. 긴 기록의 앞 구간 이름이 겹침. CoC 편집기 칸 이름이 값을 넣으면 사라짐 | 표 제목은 낱말 안에서 줄을 바꾸지 않고 표가 자기 영역 안에서 넘어간다. 구간 이름은 다음 이름 앞까지만. 편집기 칸마다 늘 보이는 이름 |
| 모델 실행 입력 | 실행·저장 경계가 체크포인트를 만든 실행의 Project·종류·상태를 보지 않음. 카드 문서 안의 체크포인트·학습 실행 식별자를 카드 등록 기록과 대조하지 않음. 카드 대조가 내려받기 뒤 | 실행기가 내려받기 전에 확인: 생산 실행 = 같은 Project의 성공한 학습, 실행 종류가 요구하는 입력, 카드 문서 = 카드 등록 기록. Migration 0063이 직접 넣는 행에도 같은 규칙(FR-RFM-005). 기존 행은 바꾸지 않고 개수만 알린다 |
| 모델 실행 취소 | 취소로 닫히는 시도에서 진단 저장 실패 이유가 사라짐 | 취소 사유에 함께 남긴다 |
| 파인튜닝 설정 | Windows의 역슬래시 기반 모델 경로가 이유 없이 거절됨 | 경로는 `/`로 적는다는 계약을 유지하고, 거절할 때 그 이유를 알린다 |

같은 날 운영 대시보드 전송도 줄였다: 1 kB가 넘는 응답은 압축해 보내고(그림·zip·영상·이벤트 흐름 제외), 페이지는 바뀌지 않았으면
다시 보내지 않는다. Episode 하나를 열 때 전송량이 1,867 kB에서 286 kB로 줄었다(수집 PC 개발 스택에서 잰 값).

검증: LeRobot 변환 패키지 자동 시험 118건, 플랫폼 단위 시험 535건, 실제 페이지를 Chrome으로 연 화면 시험 17건(폭 375·768·1280 px)
통과. 화면 시험은 수정 전 파일에서 15건이 실패한다. 통합 시험 결과는 플랫폼 docs/traceability/test-runs.md.

남은 것: 실제 수집·모델·여러 사용자와 로봇의 운영 인수, 실제 GPU 렌더로 만든 파생 Episode의 QC·학습 인수, Windows 경로 표기 지원
설계, 타임라인 확대 보기, 공유 개발 스택 적용(Migration 0063, 승인 뒤).

### 6.28 R22 검토 대응과 대시보드 화면 균형 (2026-12-27, SRS v0.9.49 그대로)

외부 검토 R22(기준 플랫폼 `7f5691d`)는 R21 수정이 반영됐음을 확인하고, 추가 경계 시험에서 세 종류의 결함과 문서 정정을 냈다.
참고 patch 3개를 적용했고, 같은 날 로그인한 대시보드를 세 화면 폭(1440·768·390 px)에서 찍어 보며 균형을 조정했다. 색·로고·
구조는 그대로다. 요구사항은 바뀌지 않았다. 상세는 플랫폼 docs/96.

| 영역 | 드러난 것 | 조치 |
|---|---|---|
| Dataset·모델 실행 표 | 긴 이름·상태·판 번호·한국어가 좁은 열에서 음절·글자 단위로 쪼개짐 | 내용에 맞춘 배치, 이름·상태 열 최소 폭, 낱말 단위 줄바꿈. 넓어진 표는 자기 영역 안에서만 넘어간다 |
| CoC 편집기 | 종료 시각 1800.000·3600.000이 잘림 | 종료 시각 칸을 넓힘 |
| 파인튜닝 설정 | 경로 거절 안내가 실제 형식 검사와 다름(받는 유니코드 이름을 금지한다고 안내) | 안내 문구만 고침. 형식 검사·허용 목록은 그대로 |
| 작업대 아래 줄 | 시간 입력 칸이 옆 단추보다 큼 | 폭만 넓히고 높이는 단추와 같게 |
| 좁은 화면 머리글 | 로고·대학 표식·메뉴가 세 줄(약 220 px) | 한 줄 + 메뉴(약 100 px) |
| Processing · System | 작업 표의 마지막 열이 잘리고 옆 칸은 반쯤 빔 | 넓은 화면에서 2 : 1, 긴 값은 `_` 뒤에서 줄바꿈 |
| 제목 | 페이지 제목이 구역 제목에 비해 지나치게 큼, 제목 옆 단추가 두 줄로 접힘 | 제목 최대 크기를 낮추고 단추는 한 줄 |

검증: 실제 페이지를 Chrome으로 연 화면 시험 26건(수정 전 파일에서 12건 실패), 플랫폼 단위 544건·통합 285건, 도구 346건,
LeRobot 변환 패키지 120건 통과.

남은 것: 공유 개발 스택의 Migration 0063 적용과 기존 Model Card·실행 행의 정합 확인, 실행 성공과 모델 품질의 구분(검토의
ACT 실행은 개루프 오차가 기준선보다 높았고 작업 성공은 재지 않았다), 더 긴 시각·글꼴 배율·다른 브라우저에서의 칸 폭,
사용성 평가 재실시. 화면 균형은 한 사람이 화면을 보고 조정한 것이다.

### 6.29 R23 검토 확인과 대응 (2026-12-27, SRS v0.9.49 그대로)

외부 검토 R23(기준 플랫폼 `3a38b85`)은 R22의 추가 경계 시험이 모두 통과함을 확인했고, 새 결함 1건과 문서 보완 2건, 원인을
확정하지 못한 메뉴 강조 간헐 실패를 냈다. 같은 조건을 수집 PC에서 다시 돌려 확인했다. 요구사항은 바뀌지 않았다. 상세는
플랫폼 docs/97.

| 항목 | 다시 본 결과 | 조치 |
|---|---|---|
| Save data 오류 줄 | 실제 오류 응답(503)의 문구가 좁은 화면(375 px)에서 문서를 화면보다 넓힘 — 재현 | 그 줄만 줄을 바꾼다. 문구를 숨기거나 자르지 않는다 |
| 메뉴 강조 | 검토의 흐름을 실제 스크롤로 78회 반복해 실패 0. 다만 강조를 스크롤할 때만 다시 고르던 구조를 찾았다 — 늦게 온 내용으로 페이지 길이만 바뀌면 앞의 구역이 켜진 채 남는다(세 화면 폭에서 재현) | 본문 크기가 바뀌어도 강조를 다시 고른다. 검토 환경의 실패가 이 경로였는지는 확인하지 못했다 |
| 세 Split을 얻는 수집 조건 | 현재 분할 규칙으로 작업자 3명 × 2건(80:10:10)은 train 6 / validation 0 / test 0, 독립 10그룹은 8 / 1 / 1 | 절차 문서에 조건을 적었다: 같은 Task Version, 작업자·원천·반사실 실험으로 이어진 그룹은 한 Split, 최소 3개 독립 그룹은 필요조건일 뿐이며 실제 Split별 개수를 Release 전에 확인 |
| 요구사항 수 | 안내 문서의 271건은 현재 328건과 다름 | 정정 |

수집 계획에 주는 뜻: 6.26의 「두 번째 작업자의 기록」만으로는 한 Release 안에서 세 Split이 생기지 않는다. 기본 비율에서는
같은 크기의 독립 그룹이 4개부터 validation, 7개부터 세 Split이 채워진다(6.30의 표. 처음 적은 「10개 안팎」은 틀렸다 —
2026-12-27 정정). 분할 규칙(같은 작업자는 한 Split)은 그대로 둔다.

검증: 화면 시험 32건(수정 전 파일에서 새 6건 중 4건 실패), 플랫폼 단위 시험 550건 통과.

남은 것: Split이 비는 Release를 미리 알리는 기능(지금은 문서 안내뿐), 공유 개발 스택의 Migration 0063 적용, 실행 성공과
모델 품질을 화면에서 더 분명히 나누는 일, 실제 로봇·GPU·여러 사용자 운영 인수.

### 6.30 R24 검토 확인과 Release 전 Split 미리 보기 (2026-12-27, SRS v0.9.50 FR-REL-003)

외부 검토 R24(기준 플랫폼 `9890e27`)는 R23 수정의 반영을 확인했고(스크롤 없는 크기 변경: 옛 코드 실패 → 새 코드 통과 → 옛
코드 실패), 선정 회귀 355건 중 실패 1건과 추가 개발 항목을 냈다. 상세는 플랫폼 docs/98.

| 항목 | 다시 본 결과 | 조치 |
|---|---|---|
| 새 메뉴 시험의 실패 1건 | 예시 행이 그려지기 전에 첫 스크롤 위치를 잡는 시작 조건 경합. 그 시점의 메뉴 강조는 실제 위치와 맞았다(제품은 정상). API 응답을 늦춰 경합 구간을 훑으면 27회 중 7회 재현, 준비 확인을 넣으면 0회 | 시험이 예시 행을 기다린 뒤 시작한다. 기대값은 그대로 |
| Release 전 Split 준비 상태 안내 | 비는 Split 경고는 Version을 만든 뒤에야 나왔고 이유(그룹 수)가 없었다 | Version을 만들기 전에 미리 본다(아래) |
| R23의 원래 간헐 실패 | 같은 원인인지 확정하지 못함 | 그대로 남김 |

**Split 미리 보기.** 분할 규칙·비율·묶음 규칙은 바꾸지 않았다. 실제 배정과 안내 계산이 같은 배치 규칙 하나를 쓴다.
Version 작성 화면의 「Preview splits」(또는 같은 API의 dry-run)는 만들 때와 같은 선택·정책·권한을 지나되 Version을 만들지
않고(성공한 미리 보기는 Version·구성원·성공 감사 기록을 남기지 않는다. 6.31), 독립 그룹 수, Split별 실제 Episode·그룹 수, 요청했는데 비는 Split과 이유를 돌려준다. Release 전 검사의 Split 항목도
같은 수치를 싣는다. 판정은 전처럼 경고이며 Release를 막지 않는다.

같은 크기의 독립 그룹 수에 따른 기본 비율(80:10:10) 배정:

| 그룹 수 | 3 | 4 | 5 | 6 | 7 | 8 | 10 |
|---|---|---|---|---|---|---|---|
| train / validation / test | 3/0/0 | 3/1/0 | 4/1/0 | 5/1/0 | 5/1/1 | 6/1/1 | 8/1/1 |

그룹 크기가 다르면 필요한 수가 달라지므로 표 대신 미리 보기로 확인한다. 실측 Dataset(기록 4건, 작업자 1명)은 「독립 그룹
1개, validation·test 비어 있음」으로 나온다.

검증: 플랫폼 단위 558건·통합 287건, 도구 346건 통과. 화면 시험 34건.

남은 것(결정 필요): 비는 필수 Split이 있으면 Release를 막을지 — 지금 실측 Release는 경고로 나가고 있고, 막으려면 「어느
Split이 필수인가」를 정책에 넣어야 한다. 그 밖에 미리 본 뒤 데이터가 바뀐 경우의 알림, 공유 개발 스택 적용(Migration 0063),
학생 배정 인가와 다로봇 운영, 품질 인수.

### 6.31 R25 검토 확인과 대응: 배정 호환성 · 미리 보기의 유효성 (2026-12-27, SRS v0.9.51 FR-REL-003)

외부 검토 R25(기준 플랫폼 `b7cbd61`)는 R24 수정의 반영을 확인했고, 6.30에서 새로 넣은 Split 미리 보기에서 결함 세 가지를
추가 경계 시험으로 재현했다. 셋 다 다시 확인하고 고쳤다. 상세는 플랫폼 docs/99.

| 항목 | 다시 본 결과 | 조치 |
|---|---|---|
| duration 가중 배정의 호환성 (P1) | 6.30의 공통 배치 함수로 옮기면서 전체 무게를 그룹 소계에서 다시 더했고, 합의 마지막 자리가 달라져(1.8 → 1.8000000000000003) 같은 입력·seed·정책인데 두 Episode가 test에서 train으로 바뀌는 예가 재현됐다. **6.30의 리팩터링이 넣은 회귀다** | 실제 배정은 전처럼 Episode 순서로 더한 전체 무게를 쓴다. 이전 판 코드와 무작위 30,000건을 비교해 배정 차이 0 |
| 미리 보기 결과의 유효성 (P2) | 결과를 본 뒤 입력을 바꾸거나 응답이 오기 전에 바꾸면 이전 조건의 결과가 새 입력 아래 남았다 | 입력이 바뀌면 결과를 감추고, 이전 입력에 대한 늦은 응답은 버린다 |
| 안내 문구 (P2) | 「같은 작업자의 기록을 더 모아도 도움이 안 된다」는 틀린 단정이었다. 독립 그룹 수는 그대로지만 무게가 달라져 배정이 바뀔 수 있다 | 「독립 그룹을 늘리지 않는다, 결과는 그룹 무게에도 달려 있다」로 한정 |
| 오류 문구의 한국어 줄바꿈 (P3) | 좁은 화면에서 낱말 중간에서 끊김 | 낱말 단위 줄바꿈 |

영향 범위: 이미 Release된 Dataset의 구성원은 바뀌지 않았다(구성원은 만들 때 저장된다). 회귀가 있던 코드는 공유 개발 스택에
배포되지 않았고, 수집 PC의 개발 DB에는 그 사이 새로 만든 판이 없다.

배운 것: 「같은 값을 더한다」는 리팩터링도 더하는 순서가 바뀌면 결과가 달라질 수 있다. 분할 알고리즘은 이름(판)으로 결과를
약속하므로, 구현을 바꿀 때는 이전 판을 그대로 옮긴 기준과 비교하는 시험을 함께 둔다(FR-REL-003).

표현 정정: 6.30의 「아무것도 저장하지 않는다」는 넓게 적은 것이다. 성공한 미리 보기는 Version·구성원·성공 감사 기록을 만들지
않는다. 권한이 없어 거절되면 거절 감사 기록은 남고, 계산하는 동안 선택된 Episode 행에 공유 잠금을 잡는다.

검증: 플랫폼 단위 562건·통합 287건, 도구 346건 통과. 화면 시험 36건(수정 전 파일에서 새 2건 실패).

남은 것: 비율의 극단값 처리(이전부터 있던 경계 — 범위·정밀도 정책을 먼저 정한다), 비는 필수 Split의 Release 차단과 미리 본
뒤 데이터 변경 고지(정책 결정 대기), 공유 개발 스택 적용, 학생 배정 인가와 다로봇 운영, 품질 인수.

### 6.32 공정 실험 구성 지도: 공정 · 환경 · 데이터 수집 · RFM 선택 (2026-12-27, SRS v0.9.52 FR-RFM-014)

6대 대표공정의 실험을 「어느 공정을, 어디서, 어떻게 모아, 어느 모델로」로 고르는 화면이다. 처음에는 Isaac Sim 시뮬레이션에서
환경을 고르고, 실제 셀의 디지털 트윈을 구축하면 같은 자리에서 그것을 고를 수 있게 선택지를 미리 두었다. 상세는 플랫폼 docs/100.

```mermaid
flowchart LR
    P["① 공정<br/>6대 대표공정"] --> E["② 환경<br/>Isaac Sim · 디지털 트윈 · 실제 셀"]
    E --> C["③ 데이터 수집<br/>XR 원격조작 · 기록 재생·증강<br/>스크립트 실행 · 실로봇 원격조작"]
    C --> M["④ RFM<br/>ACT · SmolVLA · π0.5 · GR00T · EO-1 · WALL-OSS"]
    M --> PLAN["구성안<br/>단계별 상태 · 준비 여부<br/>막는 것 · 한계 · 다음 할 일"]
```

**설계 원칙: 만들지 않은 것을 만든 것처럼 보이지 않는다.** 선택지마다 상태를 붙인다.

| 상태 | 뜻 |
|---|---|
| Available | 이 플랫폼에서 끝까지 써 본 것 |
| Provisional | 있지만 한계가 있는 것 (한계를 함께 적는다) |
| Planned | 선택지로 두었을 뿐 만들지 않은 것 |

0.1 목록의 상태:

| 칸 | 선택지 | 상태 | 근거와 한계 |
|---|---|---|---|
| 환경 | Isaac Sim 시뮬레이션 | Provisional | 공정마다 버전이 있는 장면과 배치 검사 · 성공 판정이 있다(6.25). 치수는 공칭값이고, 그 장면에서 정책을 돌리는 Task 환경은 아직 없다 |
| | 실제 셀의 디지털 트윈 | Planned | 셀을 실측하면 고를 수 있게 둔 자리. 6대 공정에 대해 만든 것이 없다 |
| | 실제 로봇 셀 | Planned | 실측 기록은 종이컵 과제뿐이다 |
| 데이터 수집 | 시뮬레이션 XR 원격조작 | Provisional | 실로봇과 같은 명령 · 관측 경로와 접수 경로. 종이컵 과제의 장면에 연결돼 있고 6대 공정 장면에는 아직 연결되지 않았다 |
| | 기록 재생 · 증강 | Available | 저장된 기록을 시뮬레이션에서 재생 · 변형하고 파생 기록을 원본과 연결해 등록. 그 공정의 기록이 먼저 있어야 한다 |
| | 스크립트 실행 | Planned | 계획기나 학습된 정책이 공정 장면에서 행동. Task 환경이 먼저 필요하다 |
| | 실로봇 원격조작 | Provisional | 녹화 · 접수 · QC · CoC가 종이컵 과제에서 동작. 6대 공정 셀에서는 해 보지 않았다 |
| RFM | ACT, SmolVLA | Available | 실측 기록으로 학습 · 평가 · 판정까지 거쳤다(6.26). 서버에 학습 실행기가 없으면 그 서버에서는 준비되지 않은 것으로 보인다 |
| | π0.5, GR00T, EO-1, WALL-OSS | Planned | 레시피만 있고 플랫폼 실행기에 연결되지 않았다 |

**구조.** 선택지는 버전이 있는 목록 파일 하나에 두고, 서버가 뜰 때 모양을 검사한다. 서버는 목록에 자기 사실(모델 실행기 유무)을
더해 선택지를 내고, 고른 조합을 검사해 구성안(단계별 상태, 준비 여부, 막는 것, 한계, 다음 할 일, 지문)을 낸다. 그 환경에서 쓸 수
없는 수집 방법 같은 맞지 않는 조합은 거절한다. Planned인 선택도 고를 수 있고, 그러면 구성안이 「준비 안 됨」과 이유를 말한다.

**0.1의 범위.** 이 지도는 아무것도 시작하지 않는다. 장면을 띄우거나 수집 · 학습을 예약하지 않고 구성안을 저장하지도 않는다.
무엇을 고를 수 있고 그것이 어디까지 만들어져 있는지를 한 화면에 모으는 것까지다. 선택지를 늘리거나 상태를 올릴 때는 목록과
근거 표를 함께 고친다.

검증: 플랫폼 단위 581건 · 통합 288건, 도구 346건 통과. 지도 시험은 단위 16건, 통합 1건, 화면 3건(폭 375 · 768 · 1280 px).

다음 단계:

| 순서 | 할 일 | 닫는 근거 |
|---|---|---|
| 1 | 6대 공정을 플랫폼의 Task(code · Version · 성공 판정)로 등록 | 공정을 고르면 그 Task의 기록 · Dataset · 모델 실행이 걸러진다 |
| 2 | 구성안 원장: 누가 언제 어떤 구성으로 실험했는지 저장 | 기록 · Release · 모델 실행이 구성안을 가리킨다 |
| 3 | 구성안에서 실행으로: 시뮬레이션 장면 시작, 수집 세션, 학습 실행 예약 | 선택한 구성으로 한 번의 주기(수집 → Release → 학습 → 평가)가 돈다 |
| 4 | 공정 장면의 Task 환경과 XR 원격조작 연결 | 공정 장면에서 수집한 기록이 접수 · QC를 통과한다 |
| 5 | 디지털 트윈: 실측 셀 형상 · 보정 등록, 시뮬레이션과 실측의 비교 지표 | 디지털 트윈 선택지의 상태를 올릴 근거 |
| 6 | 나머지 RFM의 실행기 연결 | 같은 Release로 여러 RFM의 학습 · 평가 |

### 6.33 R26 검토 확인과 분할 비율 입력의 경계 (2026-12-27, SRS v0.9.53 FR-REL-003)

외부 검토 R26(기준 플랫폼 `c3d0634`)은 6.31의 수정 다섯 건이 반영됐음을 확인했다. R25의 추가 경계 시험 14건이 모두
통과했고(이전 8건 실패), 선정 회귀 386건 중 실패는 없으며 건너뛴 1건은 지정 원본 기록 파일이 없는 시험이다. 새 회귀는
없었고, 이전부터 있던 분할 비율 입력의 경계에 보완안이 나왔다. 상세는 플랫폼 docs/101.

| 항목 | 다시 본 결과 | 조치 |
|---|---|---|
| 합이 넘치는 비율 | 각각은 유한한 비율 셋(아주 큰 값)의 합이 무한대가 되면 정규화 결과가 모두 0이 되고, 배정 단계에서 처리되지 않은 오류로 끝났다 | 합이 유한하지 않으면 정규화 전에 사유와 함께 거절 |
| 반올림으로 사라지는 Split | 다른 Split에 비해 아주 작은 양수 비율은 6자리 반올림에서 0이 되어, 요청한 Split이 말없이 빠졌다. 저장된 정책에서는 「요청하지 않은 Split」과 구분되지 않았다 | 거절하고 무엇을 고칠지 알린다. 0은 전처럼 「그 Split을 쓰지 않음」 |

두 번째 항목은 검토가 정책 결정으로 남긴 것이다. 거절을 고른 이유: Split 미리 보기의 목적이 「요청했는데 비는 Split」을 보이는
것인데 반올림으로 0이 된 Split은 그 안내에서도 빠지기 때문이다. 보통 입력은 영향이 없다 — 이전 코드와 무작위 30,000건을
비교해 정책과 배정의 차이 0, 새로 거절된 것 0이었다. 미리 보기와 만들기 두 경로 모두 입력 오류(422)로 답하는 것을 통합
시험으로 확인했다.

검증: 플랫폼 단위 586건 · 통합 289건, 도구 346건 통과.

남은 것: 독립 그룹 수 안내 계산의 비용 측정, 비는 필수 Split의 Release 차단과 미리 본 뒤 데이터 변경 고지(정책 결정 대기),
공유 개발 스택 적용, 학생 배정 인가와 다로봇 운영, 품질 인수.

지정 원본 기록이 필요한 시험 1건은 환경별로 읽는다: R26 검토 환경에서는 원본이 없어 SKIP이었고, 수집 PC에서는 원본
(218,423 bytes, SHA-256 a3b286d4…9516)으로 통과했으며(QC Worker 109건, SKIP 0), R27 검토자도 같은 원본으로 독립 재실행해
통과를 보고했다. 앞의 둘은 작성자 실행 기록, 마지막은 검토자 기록이다.

### 6.34 공정 실험 구성 0.2: 공정 Task 연결 · 환경 설정 · 구성 저장 (2026-12-27, SRS v0.9.54 FR-RFM-014)

6.32의 다음 단계 가운데 세 가지를 만들었다(순서: 공정 Task 연결 → 구성 저장 → 환경 세부 설정). 상세는 플랫폼 docs/100 6절.

| 더한 것 | 내용 |
|---|---|
| 공정 ↔ 플랫폼 Task | 목록의 공정마다 Task code를 두고, 서버가 그 Task가 등록됐는지와 사용자가 볼 수 있는 그 공정의 기록 수를 더한다. Task가 없으면 구성안이 「준비 안 됨」이다(그 공정의 기록을 접수할 수 없기 때문). 기록 재생·증강은 그 공정의 기록이 하나 이상 보여야 한다. 6대 공정 Task를 등록하는 도구를 두었다(기본은 보낼 내용만 표시) |
| 환경 설정 | Isaac Sim 환경에서 기록 수, seed, 렌더할 카메라, 기록 사이의 변화 범위를 정한다. 서버가 목록의 허용 범위로 검사한다. **시뮬레이션이 실제로 모델하지 않는 변화는 켤 수 없다** — 지금 켤 수 있는 것은 명령 지연뿐이고, 놓이는 자리 · 조명 · 카메라 흔들림 · 마찰 · 질량은 잠겨 있다. 디지털 트윈 · 실제 셀은 설정 대신 그 환경에 필요한 것(셀 형상, 센서 보정, 접촉 매개변수, 비교 지표)을 보인다 |
| 구성 원장 | 구성을 이름과 함께 저장한다(Migration 0064, 추가 전용). 저장은 요청이 아니라 서버가 그때 다시 낸 구성안과 목록 지문을 고정한다. 저장한 구성은 고치거나 지우지 않고, 목록이 그 뒤 바뀌면 알린다 |

설계안에서 만들지 않은 것: 대상물 개수 조절과 배치 그림, 화면에서 배치 검사를 돌리는 연결. 공정 장면의 내용은 버전마다
고정이라 화면에 없는 조절을 만들지 않았다.

여전히 이 화면은 아무것도 시작하지 않는다. 저장한 구성으로 장면을 띄우거나 수집 · 학습을 예약하는 연결, 기록 · Release ·
모델 실행이 어느 구성으로 만들어졌는지를 가리키는 연결은 다음 단계다. 공정 Task의 지시문 · 목표는 잠정이며(공정 목록은
SRS TBC), 공정별 기록 Topic 묶음과 성공 판정은 정해지지 않았다.

검증: 플랫폼 단위 609건 · 통합 290건, 도구 348건 통과. 수집 PC의 개발 스택에 Migration 0064와 6대 공정 Task(Version 0.1)를
적용해 화면 동작을 확인했다. 공유 개발 스택에는 적용하지 않았다.

### 6.35 R27 검토 대응: 수 입력 검사 · 지도 화면의 대기와 초점 (2026-12-27, SRS v0.9.55)

R27 검토(기준: 공정 실험 구성 0.1)가 낸 여덟 가지를 확인했다. 재현된 결함 셋과 표시 문제 하나를 고쳤고, 문서 셋을 바로잡았다.
상세는 플랫폼 docs/102.

| 의견 | 조치 |
|---|---|
| 분할 비율에 아주 큰 정수(예: 10의 400제곱)를 주면 서버 오류 | 유한한 수인지 묻는 검사가 이 값에서 예외를 냈다. 검사를 한 함수로 모으고 예외 대신 「유한한 수가 아니다」로 답하게 했다. 같은 검사를 쓰던 모델 실행 제한 시간, 인과 · 반사실 분석 입력, MDE 계약, 신호 참조, 지도의 변화 범위도 함께 바꿨다. 입력을 다른 값으로 고치지 않고 기존 문장으로 거절한다. 정상 입력은 이전 코드와 무작위 30,000건 비교에서 차이 0 |
| 지도에서 선택을 바꾼 뒤 답을 기다리는 동안 이전 구성안과 내려받기가 남음 | 요청 전에 구성안 자리를 대기 문구로 바꾼다. 0.2의 저장 칸도 함께 사라진다 |
| 선택 버튼을 누르면 키보드 초점이 사라짐 | 다시 그려진 같은 선택으로 초점을 돌린다 |
| 로그인한 사람도 목록 대기 중 로그인 안내를 봄 | 대기 문구를 보인다. 이미 그려진 지도는 건드리지 않는다 |
| 문서는 「서버가 뜰 때 목록 검사」, 구현은 첫 요청 때 | 구현을 문서에 맞췄다: 잘못된 목록은 서버 기동에서 드러난다(6.32의 문장이 이제 사실이다) |
| 작은 양수 비율 거절 조건의 설명이 부정확 | 조건은 「0보다 크고, 합으로 나눠 소수 6자리로 반올림하면 0」이다. 경계에서는 부동소수점 반올림을 따른다 |
| NAS 원본 시험의 잔여 표기가 뒤처짐 | 6.33을 환경별 결과로 고쳤다 |
| 메뉴 시험 1회 준비 대기 초과 | 수집 PC에서 재현되지 않았다. 원인 미확정이며 시험의 준비 대기 상한만 늘렸다 — 고쳤다고 하지 않는다 |

검증: 플랫폼 단위 641건 · 통합 292건, 도구 348건 통과. 새 화면 시험은 고치기 전 코드에서 실패하는 것을 확인했다.

남은 것: 목록의 더 엄격한 형식 검사, 정규화 반복 저장의 경계 시험, 독립 그룹 수 계산의 비용 측정, 비는 필수 Split의 Release
차단(정책 결정 대기), 공유 개발 스택 적용, 운영 인증 · 학생 배정 · 다로봇 운영, 실제 로봇 · GPU에서의 품질 인수.

### 6.36 공정 실험 구성 0.3: 장면 설정을 대시보드에서 함께 관리 (2026-12-27, SRS v0.9.56 FR-RFM-014)

0.2까지는 대시보드의 구성이 장면의 이름만 가리켰고, 시뮬레이터가 실제로 읽는 장면 설정은 시뮬레이션 저장소의 파일이었다 —
둘을 따로 관리해야 했다. 0.3에서 하나로 이었다. 상세는 플랫폼 docs/100 7절.

| 단계 | 내용 |
|---|---|
| 등록 | 장면 설정 문서를 플랫폼에 이름 · Version · 지문으로 등록한다(Migration 0065, 추가 전용, 플랫폼 관리자). 같은 내용을 다시 보내면 그대로, 같은 Version에 다른 내용은 거절 — 바꾸려면 새 Version. 등록 도구는 보내기 전에 배치 검사를 돌린다 |
| 대시보드 | Environment setup에 장면의 등록 여부 · 지문 · 출처와, 고른 공정에 놓이는 물체(개수와 이름) · 성공 조건이 보인다. 구성안은 장면 지문을 고정하고, 장면이 등록되지 않았으면 「준비 안 됨」이다 |
| 실행 파일 | 저장한 구성마다 **Scene file**을 내려받는다: 등록된 장면 설정 전체, 고른 공정, 환경 설정, 지문이 든 파일 하나. 구성이 고정한 지문과 지금 등록된 장면이 다르면 내주지 않는다 |
| 시뮬레이터 | 그 파일 하나로 장면을 띄운다. 장면 지문 · 파일 지문 · 공정을 대조해 맞지 않으면 실행하지 않고, 실행 기록(Receipt)에 구성 · 장면 지문 · 적용된 것과 기록만 된 것을 남긴다 |

**적용되는 것과 기록만 되는 것.** 실행 파일에서 시뮬레이터가 따르는 것은 공정과 장면 설정이다. 기록 수 · seed · 카메라 · 변화 범위는
파일에 실려 실행 기록에 남지만 장면 스크립트가 따르지는 않는다(수집 도구가 읽어 따르는 연결은 다음 단계). 파일이 이 구분을 스스로 밝힌다.

**실제 화면 확인에서 찾아 고친 것.** (1) 브라우저가 파일을 저장하며 `90.0`을 `90`으로 바꿔 시뮬레이터가 지문 불일치로 거절했다 →
지문을 숫자 표기에 영향받지 않는 정규형에서 계산한다. (2) 대시보드가 새로 고쳐지거나 설정을 바꾸면 쓰던 구성 이름이 지워졌다 →
목록이 그대로면 지도를 다시 그리지 않고, 쓰던 이름을 남긴다.

검증: 플랫폼 단위 654건 · 통합 293건, 도구 350건, 시뮬레이션 저장소 공정 환경 시험 27건 통과. 수집 PC에서 장면 등록 → 구성 저장 →
Scene file 내려받기 → 시뮬레이터가 그 파일로 공정 장면(물체 22개)을 만들고 실행 기록을 남기는 것까지 확인했다. GPU 물리 실행
(정착 · 판정 · 이미지)은 이 확인에서 돌리지 않았고, 공유 개발 스택에는 적용하지 않았다.

남은 것: 대시보드가 시뮬레이터를 직접 띄우는 연결, 수집 도구가 실행 파일의 기록 수 · seed · 카메라 · 변화 범위를 따르는 연결,
기록 · Release · 모델 실행이 어느 구성으로 만들어졌는지 가리키는 연결.

### 6.37 외부 기술 답변 대조와 반영, SRS 검증 후속 실행 (2026-12-27)

**원격조작.** Quest와 Isaac Sim으로 시연을 모으는 외부 구성(조이스틱의 TCP · Base 기준 제어)에 대한 기술 답변을 받아 우리 도구와
항목별로 대조했다. 좌표 변환 순서, 누른 순간 기준의 변화량 제어(클러치와 배율), 조이스틱의 직교 속도 제어, 손 모양을 입력 하나의
세기로 보간하는 방식은 이미 같은 방식이었다. 빠진 세 가지를 더했다: 컨트롤러에서 스틱 이동의 기준 축(base ↔ 손)을 바꾸는 버튼 기능,
트리거가 따라가는 손 모양(다섯 손가락 ↔ 엄지와 검지)을 손마다 바꾸는 버튼 기능, 스틱 중립 구간 밖을 0에서 다시 펴는 정규화.
쥐는 버튼(Squeeze)은 답변과 달리 손 모양이 아니라 안전 입력(놓으면 멈춤)으로 유지한다. 기본 버튼 배치는 그대로다.
자동 시험은 통과했고, 로봇과 헤드셋에서는 아직 해 보지 않았다.

**π0.5 실험 환경.** 답변의 구성(먼저 공개 벤치마크에서 모델 확인 → 시뮬레이터와 모델을 별도 프로세스로 두고 잇기, 한 번에 50개를
예측해 앞의 10개만 실행, 다른 환경의 체크포인트를 쓸 때의 좌표 · 오프셋 · 크기 맞춤, 언어-시각 부분은 고정하고 행동 부분만 학습)을
우리 구성과 대조했다. 차이: 우리 행동은 관절 목표 27차원(다섯 손가락 손)이라 공개 체크포인트의 7차원 행동을 그대로 쓸 수 없고,
기록 주기는 30 Hz이며, 폐루프용 추론 서버 연결이 없다. 그래서 π0.5는 실험 구성 목록에서 계속 「계획」 상태다. 답변의 권고 —
「시연을 모을 때부터 추론 때와 같은 좌표계 · 제어 주기 · 행동 공간을 쓴다」 — 는 수집 실행 파일에 그 정의를 싣는 다음 단계의 근거로 삼는다.
상세는 플랫폼 docs/105.

**SRS 검증 후속 실행.** 자동 시험이 없던 항목 가운데 실행 기록만 남기면 되는 것을 현재 코드로 실행했다(플랫폼 docs/104):
Migration 업그레이드 리허설(사본 복원 → 적용 → 70개 표 행 수 동일, 인덱스 검사 통과, Release Manifest 지문 일치),
응답 시간(30명 60초, 2,000 Episode에서 p95 최대 1.12초 · 오류 0 — 기준 2초 이내이나 12-18 측정보다 느려졌고 원인은 나누어 재지 않았다),
60분 연속 처리(1,588회 순환 실패 · 재시도 0, 처리 시간과 API · Worker 메모리 증가 없음). 수집 PC의 임시 환경 결과이며 공식 인수가 아니다.

### 6.38 컨테이너 이미지 취약점 점검과 조치 (2026-12-28)

**첫 점검.** NFR-SEC-009(Release 전 Critical 0)를 처음 실행했다. 점검기(Trivy, 버전 고정)를 컨테이너로 돌려 수집 PC에 있는
이미지 5개를 봤다: 우리가 만드는 플랫폼 이미지는 Critical 0, 같이 쓰는 Keycloak 26.0과 Grafana 11.2.0에 각 9건, PostgreSQL 이미지에 2건.
같은 명령이 Critical이 있으면 실패로 끝나므로 Release 전 점검 단계로 그대로 쓴다(플랫폼 `tools/vuln_scan.py`).

**조치.**

| 이미지 | 조치 | Critical | 확인 |
|---|---|---|---|
| Keycloak | 26.0 → 26.8.4 (판과 Digest 고정) | 9 → 0 | 실제 Keycloak 토큰 통합 시험 2건 통과(처음 실행), 교외용 운영 realm 설정이 두 판에서 같음, 운영 모드 시작과 발급자 확인 |
| Grafana | 11.2.0 → 12.4.18 (판과 Digest 고정) | 9 → 0 | 대시보드 3개, DB 패널 9개의 질의 결과가 옛 판과 같음 |
| PostgreSQL | 기반 이미지의 gosu(사용자 전환용 Go 프로그램)를 시스템 도구 setpriv로 바꾸고 이미지를 한 층으로 합침 | 2 → 1 | 옛 이미지가 만든 데이터 볼륨 재사용, API 통합 시험 293건 통과(바꾸기 전과 같음) |

남은 1건은 PostgreSQL의 XML 처리 라이브러리(libxml2)로, 배포판에 고친 판이 아직 없다. 우리 API는 XML을 DB에 넘기지 않지만 없앨 수는 없다.
그래서 NFR-SEC-009를 보완했다(SRS v0.9.57): 고친 판이 없는 Critical은 사유 · 기한 · 승인자를 적은 예외로만 Release할 수 있고,
기한이 지나면 다시 Critical로 센다. 예외 목록(플랫폼 `infra/security/vuln-exceptions.json`)은 비어 있다 — 이 1건을 받아들일지는 승인 사항이다.
개발 서버 반영(Keycloak DB 백업 뒤 판 올림, PostgreSQL 이미지 다시 빌드)도 승인 뒤에 한다. 상세는 플랫폼 docs/106.

**π0.5 폐루프 실행 개수.** 6.37의 권고대로 모델 허브의 π0.5 레시피가 폐루프 평가용 정책을 만들 때 예측 50개 중 10개만 실행하도록 고정했다
(공개 벤치마크 재현에서 50은 10보다 평균 8.5%p 낮았다). 학습 설정은 바꾸지 않았다.

### 6.39 R29 검토 대응 (2026-12-28, SRS v0.9.58)

R29 검토(24건, 참고 패치 8개)를 플랫폼에 반영했다. 참고 패치는 모두 그대로 들어갔고, 패치가 남긴 빈칸 세 가지를 이번에 메웠다. 상세는 플랫폼 docs/107.

**검증 결과가 실제보다 좋게 나오던 것.**

| 도구 | 전 | 후 |
|---|---|---|
| SRS 시험표(docs/103) | 한 파일 안에서 일부가 건너뛰어도 PASS, 다른 클래스의 같은 이름 시험을 한 건으로 셈. 다시 돌린 묶음이 시작도 못 하면 옛 결과가 현재 결과로 남음 | 일부 건너뜀은 PASS_WITH_GAPS, 사례를 파일·클래스·매개변수로 구분. 옛 결과는 실행 전에 이력 폴더로 옮겨 현재 결과가 없으면 NOT_RUN |
| 취약점 판정(NFR-SEC-009) | 빈 폴더나 보고서가 아닌 파일도 통과, 고친 판이 있는 Critical에도 예외 적용 | 점검기 보고서가 아니면 거절, 고친 판이 있으면 예외 대상 아님. **점검해야 할 이미지(명령과 compose가 부른 것 전부) 중 결과가 없는 것이 있으면 미완(INCOMPLETE)** — 폴더에 남은 다른 이미지의 옛 보고서는 세지 않는다 |

지금 이 PC의 최신 보고서로 판정을 다시 내면 compose가 부르는 이미지 12개 중 이번 이름으로 점검한 것이 없어 미완이다.
SRS NFR-SEC-009에 이 두 규칙을 적었고, SDP 12.2(Critical/High)와 SRS(Critical)의 차이는 미결항목 TBC-018로 올렸다.

**공정 실험 구성(FR-RFM-014).** 장면 설정 등록은 `grid`가 객체가 아니거나 이름·Version·공정 code 끝에 줄바꿈이 있으면 입력 오류로
거절하고, 환경 설정의 카메라 원소가 문자열이 아니면 서버 오류 대신 입력 오류다. 화면은 같은 목록으로 새로 고쳐도 저장 목록을 다시 읽어
다른 사람이 저장한 구성이 보이고(쓰던 이름은 남는다), 지금 목록에 없는 선택이 든 옛 구성은 불러오지 않고 무엇이 없어졌는지 알린다.
저장 시각은 UTC로 바꿔 보이고, 좁은 화면에서 한글 낱말·장면 이름표가 줄 사이에서 갈리지 않는다(375 · 768 · 1280 px 시험).
**저장 구성의 기록 수는 저장할 Project의 기록만 센다** — 구성안은 그 Project 구성원 모두가 보므로 작성자가 다른 Project에서 보는 수치를
섞지 않는다. 미리 보기도 지금 고른 Project 범위로 내서 저장된 구성안과 같다.

**검증.** 새 시험은 고치기 전 코드에서 실패하고 고친 뒤 통과한다: 도구·장면·지도 20건, 화면 3폭, 실제 DB 통합 1건.

**8시간 Aging(NFR-AVL-006, Release 기준).** 현재 코드로 다시 빌드한 학생 키트 스택에서 8시간 순환했다: 12,589회, 실패·재시도 0,
판정 모두 기대와 같음. 데이터가 9배(Episode 1,590 → 14,168건, DB 131 → 987 MB)로 느는 동안 평균 순환 시간은 2.276 → 2.300 s(+1 %)였다.
60분 실행에서 남긴 질문 — PostgreSQL·MinIO 메모리가 데이터와 함께 느는 것 — 은 파일 캐시였다(MinIO 프로세스 289 MiB, 나머지 캐시).
Worker는 8시간에 10 MiB 늘었다 — 더 긴 실행에서 볼 항목이다. 상세는 플랫폼 docs/104 4절. 운영 이미지·운영 규모에서의 실행은 남았다.

**남은 것.** SRS 행을 원자적 조건으로 나누고 실행 기록(코드·정본·환경·결과·검수자)을 고정하는 구조 개정, 저장 구성 → 실행기 실행 기록 →
Episode → Release → 학습·평가 연결, 운영 복구 리허설, 개발 서버 이미지 점검은 승인·별도 개발 사항이다.

### 6.40 compose 이미지 전부 점검 (2026-12-28)

6.39의 판정 규칙(점검하지 않은 이미지가 있으면 미완)으로 처음 끝까지 낸 결과다. compose가 부르는 이미지 12개를 그 이름 그대로 받아
(직접 만드는 2개는 현재 코드로 다시 빌드) 모두 점검했다. **판정 FAIL — Critical 38건(서로 다른 건).**

| 구분 | 이미지 | Critical |
|---|---|---|
| 우리가 만드는 것 | 플랫폼 API · PostgreSQL | 0 · 1(libxml2, 고친 판 없음 — 6.38) |
| 판 올림을 마친 외부 이미지 | Keycloak 26.8.4 · Grafana 12.4.18 | 0 · 0 |
| 그 밖의 외부 이미지 | MinIO · Redis · Caddy | 0 |
| 판이 낡은 외부 이미지 | Prometheus 2.54.1 · postgres-exporter 0.15.0 · dcgm-exporter 4.4.1 · Lichtblick · MLflow 2.17.2 | 4 · 2 · 2 · 8 · 21 |

판이 낡은 다섯 이미지의 Critical 37건은 고친 판이 있다 — 6.38의 Keycloak·Grafana처럼 판을 올리면 대부분 없어진다. Prometheus 3,
MLflow 3은 큰 판 변경이라 올리기 전에 동작 대조가 필요하다. 판 올림은 승인 뒤에 한다. 이 점검은 수집 PC의 이미지이며 개발 서버에서
도는 이미지와의 대조는 개발 서버 접속 뒤다. 점검 도구는 판@Digest 이름으로 받은 이미지를 찾지 못하던 결함을 고쳤다. 상세는 플랫폼 docs/106 8절.

### 6.41 외부 이미지 판 올림 (2026-12-28)

6.40에서 판이 낡았던 외부 이미지 다섯 개를 올렸다. 각각 옛 판과 새 판을 임시 컨테이너로 나란히 띄워 대조했다.

| 이미지 | 전 → 후 | Critical | 대조 |
|---|---|---|---|
| Prometheus | 2.54.1 → 3.17.0 | 4 → 0 | 경보 규칙 시험 통과, 규칙 19개 평가, DB 지표 수집·질의 |
| postgres-exporter | 0.15.0 → 0.21.1 | 2 → 0 | 대시보드·경보가 쓰는 DB 지표 7개가 같은 값 |
| dcgm-exporter | 4.4.1 → 4.5.2 | 2 → 1 | 이 PC의 GPU에서 대시보드 GPU 지표 5개 그대로 |
| MLflow | 2.17.2 → 3.19.0 (저장소에서 빌드) | 21 → 0 | 옛 판이 쓴 실험·실행·지표·산출물이 새 판에서 그대로 읽힘, 백업 복원으로 되돌리기 확인 |
| MCAP Viewer | Lichtblick 1.32.0 공식 이미지 → 1.32.1 웹 파일 + 저장소의 Caddy (저장소에서 빌드) | 8 → 0 | 같은 파일 제공, 기본 layout 동작, 앱 화면 |

두 가지를 같이 바꿨다. MLflow는 시작할 때마다 판 없이 드라이버를 내려받던 것을 판 고정으로 이미지에 넣어, 점검한 것과 실제로 도는 것이 같다.
Viewer는 공식 이미지가 2022년 웹 서버 위에 얹혀 있어 판을 올려도 Critical이 남으므로, 웹 파일만 가져와 게이트웨이와 같은 웹 서버 이미지에 얹었다.
compose 이미지 12개를 다시 모두 점검하면 **Critical 2건** — PostgreSQL의 libxml2와 dcgm-exporter의 grpc로, 둘 다 고친 판이 아직 없다.

Viewer 실제 MCAP 재생은 6.43에서 확인했다(헤드리스 브라우저의 구형 모드에서만 원격 파일이 열리지 않았다).
개발 서버 반영 때 MLflow는 첫 시작에 DB 스키마를 올려 옛 판으로 못 돌아가므로 그 전에 mlflow DB를 백업한다. 상세는 플랫폼 docs/106 9절.

### 6.42 R30 대응 (2026-12-28)

R30 검토가 재현한 결함 4건을 고쳤다.

- **이미지 점검 결과의 인정 범위**: 보고서는 자기가 밝힌 이미지에만, 그 이미지의 파일에서만 센다. 두 이미지가 한 파일을 나눠 쓰지 않게 파일 이름에 해시를 붙였다. 점검을 시작하기 전에 예전 보고서와 요약을 보관 폴더로 옮겨, 이번에 건너뛴 이미지가 예전 결과로 「점검됨」이 되지 않는다. 이미지 목록 없이 요약만 다시 낸 것은 통과가 될 수 없고, 요약에 실행 기록(무엇을 점검했고 무엇을 건너뛰었는지, 실제로 읽은 이미지 ID)을 적는다. 고친 도구로 compose 이미지 12개를 다시 점검한 결과는 같다(Critical 2건).
- **저장 목록 응답 순서**: 새로 고침이 겹쳐 옛 응답이 늦게 와도 최신 목록을 덮지 않는다(최신 오류는 보인다).
- **좁은 화면 배치**: 변화 조건의 체크 상자와 이름이 한 줄에서 시작하고 범위 칸은 그 아래로, 장면의 성공 조건은 개수와 나눠 줄 첫머리에서 시작한다.
- **Aging 기록**: Worker 메모리는 시간당 약 1 MiB씩 고르게 늘었다(평탄하지 않음, 누수로 확정하지 않음). 순환 12,589회 모두 서로 다른 Episode를 만들었고, 수치 차이는 표본 시각 때문이다.

남은 것: 운영 배포 이미지 목록의 원장화, SRS 인수 조건 구조 개정(승인 사항), Critical/High 정책(TBC-018), 구성 → 실행 → Episode 연결. 상세는 플랫폼 docs/108.

### 6.43 MCAP Viewer 실제 재생 확인 (2026-12-28)

판을 올린 Viewer(Lichtblick 1.32.1 웹 파일 + Caddy 2.11.9, 저장소에서 빌드)로 **실제 CLOiD 녹화 1건**(2026-12-22, 722 MB)을 열었다.
Viewer 와 파일 서버는 작업 PC 안에서만 열었고, 녹화 파일은 PC 밖으로 나가지 않았다. 파일은 Object Storage 서명 URL 과 같이 Range·CORS 로 넘겼고,
주소 규약도 플랫폼과 같다(`?ds=remote-file&ds.url=…`).

| 항목 | 결과 |
|---|---|
| 원격 파일 열기 | Range 요청으로 색인과 chunk 를 나눠 읽고, 녹화 시각을 표시 |
| 재생 | 재생 12초 동안 시계 12.05초 진행 |
| 영상·3D | 손 카메라 압축 영상 디코딩·표시, 3D 에 TF frame 표시 |
| 오류 | 콘솔 오류·페이지 오류 0건 |
| 안내 3건 | Viewer 자체 안내(60 Hz 초과 Topic, TF 미리 읽기 권장). 동작 오류 아님 |

6.41 에서 원격 파일이 열리지 않았던 것은 Viewer 가 아니라 헤드리스 브라우저의 구형 모드 때문이었다(새 모드 + 소프트웨어 렌더링에서 정상).

개발 서버 적용(승인 사항, 대기): 이미지 다시 빌드(`viewer`, `mlflow`) → **mlflow·keycloak DB 백업** → 관측 묶음 다시 시작 → 대시보드의 Episode 열기로
서명 URL 경로의 재생을 한 번 더 확인한다. 상세는 플랫폼 docs/106 9.1절.

### 6.44 R31 대응 (2026-12-28)

R31 검토가 재현한 결함과 문서 불일치를 고쳤다.

- **이미지 점검 요약의 수명주기**: 예전 요약은 점검·재요약 모두 **입력을 읽기 전에** 이력 폴더로 옮긴다. 보고서·예외 목록·compose 파일이 깨져 실행이 실패하면
  현재 요약이 없고(옛 PASS가 남지 않음), 정상 재요약도 예전 요약을 이력에 남긴다. 한 실행의 이력은 폴더 하나다. 검토자 시험 11건(고치기 전 4건 실패)을 저장소 시험으로 옮겼다.
- **Prometheus 데이터 보존**: TSDB가 익명 볼륨에 있어 스택을 내렸다 올리면 45일 보존이 끊겼다. 이름 있는 볼륨에 두고, 예전 볼륨 내용을 옮기는 관리자 도구(계획 모드 기본, 원래 볼륨은 지우지 않음)를 더했다.
  작업 PC의 임시 스택에서 옮기기 전 표본이 옮긴 뒤에도 질의되는 것을 확인했다.
- **화면**: 좁은 화면의 한 줄 메뉴는 강조가 바뀔 때만 그 항목이 보이게 가로로 민다(손으로 넘긴 위치는 그대로). 성공 조건 문장은 마지막 두 어절을 묶어 술어 하나만 다음 줄에 남지 않는다
  — 글꼴에 따라 달라지므로 목록 폭을 바꿔 가며 세는 시험으로 확인했다.
- **문서 정정**: Critical은 전체 38 → 2(외부 이미지 37건 중 36건 제거), Digest 고정은 처음에 Viewer·MLflow 기반 이미지까지였고, 후속으로 API·PostgreSQL 기반도 고정했다(저장소의 모든 이미지, 고정한 판으로 다시 빌드·점검한 결과가 고정 전과 같음), 8시간 Aging 자원 표본 898개(약 32초 간격).

들이지 않은 것: 검토자의 Isaac 토픽 계약 검사기는 토픽표를 따로 옮긴 사본이라 Profile과 어긋날 수 있어, 기록 MCAP은 지금처럼 Profile로 QC하고 살아 있는 graph 검사는 시뮬레이션 저장소 쪽에서 한다.
남은 것: 운영 배포 이미지 원장, SRS 인수 조건 구조 개정·TBC-018(승인 사항), 설정 적용·저장 완료 ACK → Episode 연결, 다학생·다로봇 격리, 개발 서버 적용(승인 뒤). 상세는 플랫폼 docs/109.

### 6.45 R32 대응 (2026-12-28, SRS v0.9.59)

R32 검토는 R31 대응이 반영된 것을 확인하고(요약 수명주기, 화면 63/63), 새 데이터 옮기기 도구의 경계 3건과 시뮬레이션 환경 제어의 상관 공백을 짚었다.

- **Prometheus 데이터 옮기기**(NFR-MNT-010): 복사가 끊긴 뒤 다시 실행하면 대상 볼륨이 붙어 있다는 이유만으로 완료처럼 보일 수 있었다. 이제 호스트에 단계별 진행 기록
  (시작 → 복사 중 → 복사 확인 → 완료)을 남겨 완료 기록이 있을 때만 완료로 보고, 끊기면 기록 지점부터 이어 간다. 복사 뒤 원본·대상 파일 목록을 대조하고, 대상을 읽지 못하면
  비어 있다고 보지 않으며, 기본 계획 모드는 컨테이너를 띄우지 않는다. 임시 스택에서 두 지점 중단 뒤 이어 가기, 목록 불일치 멈춤, 옮기기 전 표본 질의를 확인했다.
- **시뮬레이션 환경 제어**(FR-MDE-011): 환경 명령마다 보낸 쪽 실행·순번을 시뮬레이터까지 유지해 명령별로 적용·거부를 답하고, 시뮬레이터가 주기적으로 상태를 갱신하지 않으면
  살아 있지 않음으로 보인다(이전 실행이 남긴 상태 파일을 현재 상태로 쓰지 않음). 실제 ROS 2 노드로 확인했다.
- **시험 이식성**: 이미지 기반 고정 시험이 경로를 운영체제와 무관하게 비교한다.

남은 것: 실험 구성의 요청·적용값을 실행 시도·저장 완료·Episode까지 잇는 연결(FR-MDE-012, 별도 개발), 인수 조건 구조(TBC-019), 동시 운영 격리(TBC-020),
운영 배포 원장·TBC-018, 개발 서버 적용(승인 뒤, 워크스테이션에서). 상세는 플랫폼 docs/110.

### 6.46 카메라 영상 크기 사슬과 학습 선택지 (2026-12-28, SRS v0.9.60)

로봇이 저장한 영상과 모델이 실제로 받는 영상은 크기가 다르다. 설계는 세 단계로 나눈다: 로봇 저장(CLOiD 카메라 6대 1920×1536 JPEG) →
학습본(LeRobotDataset v3.0, 480×384, 비율 유지 축소 후 영상 압축) → 모델 입력(정책마다 다름 — pi0.5 224, SmolVLA 512 여백 채움, ACT는 학습본 그대로).
모델별 크기는 학습 프레임워크(LeRobot 0.7.0)의 정책 전처리기가 학습·추론에서 똑같이 하므로 학습본을 모델마다 따로 만들지 않는다.
이번 보강은 이 사슬을 확인하고 남기는 것이다.

- **크기 검사**(FR-QC-012): Task Profile 0.5가 카메라 크기를 선언하고, QC 규칙(qc-v0.19)이 프레임 머리에서 실제 크기를 읽는다. 학습본 변환은
  선언과 다른 원본이나 비율을 바꾸는 축소를 거절한다(예전 시험 자료가 5% 늘이기를 하고 있던 것을 이 확인으로 발견).
- **기록과 추론**(FR-RFM-015): 체크포인트 묶음에 영상 처리 기록(카메라별 원본·학습본·정책 입력), 실행 기록에 LeRobot Version·학습본 형식·
  요청 선택지. 추론 쪽은 같은 기록으로 변환기와 같은 함수로 프레임을 준비한다.
- **선택지**(FR-RFM-015): 관리자 학습 명령이 받는 자리(카메라, 행동 묶음 길이와 상한, 기반 모델 허용 목록, 걸음)를 서버가 읽어 대시보드
  「Start training」 양식에 그 칸만 보이고, API·실행기·학습기가 같은 값을 다시 확인한다.
- **연구 저장소 레시피**: 공통 카메라 이름 바꾸기는 시뮬레이터 카메라 이름이라, 그 카메라가 없는 실제 로봇 embodiment에는 쓰지 않고 거절한다.

검증: QC 115, 변환기·학습기 124(LeRobot 0.7.0 실제 학습), 도구 409, API 단위·통합·브라우저 1001 통과. 개발 서버 반영(Profile 0.5 등록,
학습 명령 자리 추가)은 승인 뒤. 상세는 플랫폼 docs/111.

### 6.47 R33 대응 (2026-12-29, SRS v0.9.60)

R33 검토는 R32 대응을 대체로 확인하고 Prometheus 데이터 옮기기 도구의 경계 5건을 재현했다(NFR-MNT-010).
진행 기록의 project·대상이 지금 실행과 다르거나 상태값을 모르면, Docker 조회(컨테이너·mount·실행 상태·볼륨 목록)가 실패하면 아무것도 바꾸지 않고 멈춘다.
시작 기록 단계에서 대상이 이미 붙어 있으면 덮지 않고, 복사 확인 뒤에는 시작 전에 파일 목록을 다시 대조한다. 검토 참고안은 시작 명령 직후의 정상 끊김도
사람 확인으로 보냈는데, 시작 직전에 별도 단계를 기록해 도구가 시작한 경우는 이어 가도록 보완했다. 완료 기록은 그때 옮기기가 끝났다는 뜻이며,
지금 서비스 상태·예전 기간 질의·내용 바이트 일치는 따로 확인한다. 참고 경계 시험 30건(고치기 전 12 실패)을 들여와 Linux·Windows 양쪽에서 돌게 했고,
실제 Docker 임시 스택에서 중단·이어 가기·예전 표본 질의를 확인했다.

시뮬레이션 환경 제어의 판 불일치(검토자가 읽은 NAS 사본 0.3)는 검토 시점 뒤 사본이 동기화된 것으로 확인했다(같은 파일 hash, 0.4).
설정 적용 확인을 실행 시도·Episode까지 잇는 연결(FR-MDE-012), 인수 조건 구조(TBC-019), 운영 배포 원장(TBC-018), 다학생·다로봇 격리(TBC-020),
센서 실측, 요구사항 구현 대조는 후속이다. 개발 서버 반영 순서(플랫폼 업그레이드 → Profile 0.5 등록 → Prometheus 옮기기)는 플랫폼 docs/112 4절.

### 6.48 R33 후속: 수집 완료 근거·인수 원장·동시 실행 격리 (2026-12-29, SRS v0.9.61)

- **수집 완료 근거**(FR-MDE-012): 시뮬레이션 Job을 만들 때 실험 구성(setup)을 고르면 그 구성의 실행 파일이 Job에 고정된다(지문 포함).
  실행기는 이 파일을 받아 시뮬레이터를 띄우고, 시도마다 시뮬레이터가 남긴 구성 실행 기록과 환경 제어 답을 올린다. 플랫폼은 요청한 항목마다
  적용·기록만·불일치·거절·답 없음으로 판정하고, 모든 항목이 적용되고 환경 제어 답이 같은 세션·살아 있는 시뮬레이터의 것일 때만 완료로 본다.
  결과 보고는 그 시도의 완료 기록이 있어야 하고, 승인은 연결된 Episode가 모두 업로드 확인·QC 통과까지 갔을 때만 된다. 지난 시도·대기 중 Job의
  기록은 쓰지 않으며, 기록은 고칠 수 없다(Migration 0066). 실제 Isaac Sim 끝-끝 실행과 시뮬레이터 쪽 환경 답 파일 쓰기는 남았다.
- **인수 원장**(TBC-019 잠정): 요구사항을 원자 조건으로 나눈 조건표와 조건별 실행 기록을 두고, 도구가 RC·배포마다 인수 완료·불합격·미완료·조건 없음을 판정한다
  (SRS 9.2). 조건표는 FR-MDE-011·012, NFR-MNT-010 15개 조건부터.
- **동시 실행 격리**(TBC-020 잠정): 실행마다 겹치지 않는 DDS domain, 학생·로봇별 namespace·TF prefix, 시계 epoch, 로봇당 제어 임대를 담은 계약을 발급하고,
  기록(MCAP)에서 다른 실행의 Topic·frame·시계가 섞였는지 검사한다. 실행기가 계약대로 띄우는 부분과 두 실행 동시 시험은 남았다.
- **구현 대조**: Must·ODD 미판정 153행을 코드·시험과 대조해 구현 13·부분 84·계획 37로 나눴다(하드웨어 19행은 미판정 유지). 행마다 담당 영역·개발 단계·근거 시험을 적었다.

### 6.49 R34 대응 (2026-12-29, SRS v0.9.61)

R34 검토는 R33 실패 12건이 모두 풀렸음을 확인하고 새 경계 6건을 재현했다. 참고 패치 셋을 모두 반영했다.

- Prometheus 데이터 옮기기(NFR-MNT-010): 시작 기록 뒤 서비스가 멈춰 있으면 시작 전·후 중단을 구별할 수 없으므로, 시작하기 전에 원본·대상 목록을 다시 대조하고
  다르거나 읽지 못하면 멈춘다. 실행 중이면 전처럼 이어 간다. 참고 시험 15건을 들여왔다.
- Isaac 거울: 명령이 없을 때도 매 순회 상태를 갱신해 생존 신호(1초)가 끊기지 않게 했다. 실제 엔진에서의 확인은 남았다.
- QC 영상 크기(FR-QC-012, qc-v0.20): 큰 기록에서 건너뛰어 보던 표본 검사를 없애 모든 프레임 머리를 보고, 검사 수가 전체보다 적으면 통과로 남기지 않는다.
  이전 규칙으로 통과한 Episode는 자동 재판정하지 않는다.
- 환경 패널: 「답한 수」에 가장 큰 순번을 쓰던 것을 적용·거절·답 없는 순번으로 나눠 보인다(시뮬레이터 재시작·중간 누락을 완료로 보지 않음).
- 학습·서빙 전처리 연결, 시뮬레이션 크기 면제와 학습본 변환 경계, 배포 원장·장시간 운영, 센서 실측은 현장·결정 항목으로 남았다(플랫폼 docs/114).

### 6.50 R35·R36 대응 (2026-12-29, SRS v0.9.62)

- **환경 명령 기록**(FR-MDE-012): 시뮬레이터가 실행 중 받은 명령마다 적용·거부와 사유를 남기고, 플랫폼은 「명령 없음」·「기록 누락」·「끝까지 가지 못한 기록」을
  구분한다. 뒤의 둘은 미완료다. Job 상세 화면에 구분해 보인다.
- **구성 Job 실행**: Job에 고정된 실행 파일로 공정 장면을 띄우고, 장면이 올라온 뒤에 구성 적용 기록을 쓴다. 장면이 모델링하지 않는 변형·seed·반복은 시작 전에 거절한다.
  시험용 플랫폼과 실제 Isaac Sim으로 세 경우를 확인했다: 정상 명령은 검수 대기, 범위 밖 명령은 사유와 함께 실패, 지원하지 않는 변형은 시작 전 실패.
- **결과 전송**: 실행기가 등록 내용과 최종 판정을 보내기 전에 저장해 재시작해도 바뀌지 않게 했다. 플랫폼이 받은 보고만 전송 완료로 적고, 거절·취소·지난 시도를 따로 표시한다.
- 남은 것: 구성 Job의 녹화와 Episode 저장(지금은 검수 승인까지 갈 수 없음), 변형값·seed의 장면 반영, 개발 서버 반영,
  로봇 기록의 관절 구성과 학습 모델 입력·출력 한도의 적합성(모델 선정 필요).

### 6.51 구성 Job의 녹화·변형과 R37 대응 (2026-12-30, SRS v0.9.63)

- **녹화와 Episode**(FR-MDE-012): 6.50에서 남긴 녹화를 연결했다. 구성 Job이 장면 카메라와 관절 상태를 MCAP으로 녹화해 Episode로 등록하고, QC를 통과해야 검수
  승인이 된다. 지금 녹화는 손이 물체 위를 도는 동작이며 작업 시연이 아니다.
- **변형·seed**: 물체 위치 변형(x·y 이동, 무작위 흩뜨림)과 Job의 seed가 장면의 물체 배치를 정한다. 한 Job은 한 조건만 실행하고, 장면이 모델링하지 않는 변형(예: 파지력)은
  시작 전에 실패로 끝난다. 구성에 적힌 seed·카메라·녹화 수·변형 설정은 아직 「기록만 됨」이다.
- **보고 수신 기록**: 플랫폼이 보고를 받으면 Job 상태를 바꾸는 트랜잭션에서 시도마다 한 번 수신 기록을 남긴다(Migration 0067, 고칠 수 없음). 실행기는 이 기록이 자기 보고와
  같을 때만 전송 완료로 적는다. 임대 한도 초과로 실패한 Job을 전송 완료로 적던 문제를 고쳤다.
- **형식이 잘못된 결과**: 빈 값(null) 등 형식이 틀린 결과는 새 결과든 저장돼 있던 것이든 사유와 함께 실패로 보고한다. 읽을 수 없는 저장 파일은 원본 그대로 따로 두고 다음 일을 계속한다.
- **취소 구분**: 실행 중 취소와 다른 시도로 넘어간 경우를 나눠 적는다.
- **화면**: Job 상세에 시작 전 요청값, 환경 명령마다 요청값·결과·거부 사유를 보인다.
- 확인: 실제 Isaac Sim과 시험용 DB·저장소에서 녹화 → Episode 등록 → QC → 승인까지 한 번에 확인했다(플랫폼 docs/115). 운영 배포의 공식 인수는 아니다.
- 남은 것: 개발 서버 반영(플랫폼 먼저, 실행기 나중), 한 Job에서 여러 조건 실행, 물체를 다루는 동작, 운영 배포의 공식 인수.

### 6.52 조이스틱·작업영역 검토 반영 (2027-01-01, SRS v0.9.64)

조작 경로가 둘이므로 나누어 적는다. **A**는 실로봇과 Isaac Sim을 조작하는 MDE 제어 화면, **B**는 실로봇 없이 연습하는 시뮬레이션 XR 도구(6.5)다.

| 검토 항목 | 경로 | 반영 | 상태 |
|---|---|---|---|
| 정지와 해제가 함께 들어오면 정지가 풀림 | B | 정지 입력이 눌린 동안 해제를 받지 않음. 해제는 잠금만 풀고, 누르고 있던 입력은 놓았다가 다시 쥔 뒤에만 명령이 됨 | 구현·자동 시험 |
| 작업대 기준의 유한한 범위가 없음 | A | 로봇 작업영역(FR-ING-027): 네 점으로 좌표계를 가르치고 X·Y·Z 범위를 스틱·손 따라가기·조그에 똑같이 적용 | 구현·자동 시험 |
| 쥔 채로 평면을 바꾸면 그대로 새 기준을 잡음 | A | 평면·작업영역·기준 축을 바꾸면 멈추고 Grip을 놓았다가 다시 쥐어야 움직임 | 구현·자동 시험 |
| 여러 축을 함께 밀면 속도 상한을 넘게 요청 | A | 선속도·각속도 상한을 벡터 크기로 | 구현·자동 시험 |
| 조작 설정이 기록에 남지 않음 | A·B | A는 기록 폴더에 조작 설정 파일(작업영역 값·SHA-256·바뀐 시각), B의 트윈 모드는 상태 Topic에 설정·URDF 지문 | 구현. 실제 기록으로 확인 전 |
| 실측 파지점 offset, 물체·손가락 부피, 로봇 쪽 버전 대조 | A | TBC-021 | 남음 |
| 수집·변환·정책 실행의 주기와 행동 큐 초기화 계약 | 전체 | Release에는 주기와 행동 의미가 있으나 실행기까지 잇는 계약은 없음 | 남음 |

- 경계에서의 감속은 남은 거리를 0.4초로 나눈 값을 바깥쪽 속도의 상한으로 둔다. 0.4초는 화면이 보는 관절값의 지연과 명령 유효 시간을 더한 값이다.
- 로봇 모델로 계산한 시험(지연 0.17초)에서 손바닥 기준점이 범위를 5 mm 넘게 벗어나지 않았다. 실로봇과 헤드셋으로는 아직 확인하지 않았다(AC-PIL-002).
- 작업영역은 손바닥 기준점 하나만 제한한다. 손가락·팔꿈치·잡은 물체와 자동 실행(plan)은 대상이 아니며, 비상정지를 대신하지 않는다.

### 6.53 작업평면 XY/Z 구현검증 자료 반영 (2027-01-02, SRS v0.9.65)

자료는 6.52 이전 기준으로 따로 만든 구현이다. 6.52의 작업영역 하나를 그대로 두고, 자료에만 있던 규칙을 그 안으로 옮겼다. 제한을 거는 곳은 하나다.

| 규칙 | 반영 | 상태 |
|---|---|---|
| 작업영역을 정하지 않으면 팔 명령 거절 | 스틱·손 따라가기·조그. 가르치기 창을 연 동안의 화면 조그와 명시적 「제한 없음」만 예외 | 구현·자동 시험 |
| 측정값 파일과 비구동 검사, 안쪽 여유 | 파일 형식과 검사기를 자료에서 가져옴 | 구현·자동 시험 |
| 재진입 조건 | 시작, 모드·대상·기준 좌표계·평면·작업영역 변경, 정지 뒤에 새로 받은 자세로 판정. 스틱과 손 따라가기가 같은 판정을 씀 | 구현·자동 시험 |
| 내보내지 못한 정지 | 나갈 때까지 재시도, 새 동작 차단 | 구현·자동 시험 |
| 관절 경로 확인, 빠진 허리 관절 거절 | 경로가 범위를 넘으면 속도를 줄여 통과하는 값을 보냄 | 구현·자동 시험 |
| 시뮬레이션 XR 도구의 해제 입력 | 해제가 눌린 입력은 버리고, 놓기·누르기를 새로 봄 | 구현·자동 시험 |
| 물리 정지 응답, 실측 보정, 기록의 작업영역과 Episode 계보 연결, 다른 명령 경로 | 정지가 「나갔다」는 것은 PC가 넘겼다는 뜻까지다 | 남음 |

- 범위 밖의 팔은 자료와 달리 모두 거절하지 않고, 느린 스틱·조그로 안쪽으로만 돌아오게 둔다(FR-ING-027).
- 실로봇과 헤드셋으로는 아직 확인하지 않았다(AC-PIL-002).

### 6.54 SRS·SDP 전체 대조 검토 반영 (2027-01-02, SRS v0.9.66)

요구사항 336개를 모두 대조한 검토다: 부분 256, 공식 실행 없음 39, 빈 곳 41(대부분 2~3차년도의 Edge·SOTIF·Coverage·Ontology). 코드에서 찾은 결함을 고쳤고, 요구사항의 상태는 바꾸지 않았다.

| 항목 | 반영 | 상태 |
|---|---|---|
| 원본 보관 전 공간 확인 | 사본 크기와 최소 여유 공간을 보고, 모자라면 아무것도 쓰지 않음 (FR-ING-015) | 구현·자동 시험 |
| 보관 확인 보고 | 내용의 SHA-256을 다시 대조. 손상·빈 목록·읽기 실패를 완료로 적지 않음 | 구현·자동 시험 |
| 인정시간 `hours-v0.3` | 검사 완료, 모든 Stream 확인, 대기·실행 중인 재확인 없음, 삭제 아님 (Migration 0068) | 구현·통합 시험, 개발 서버 미적용 |
| 명령줄 접수의 NAS 규칙 | 에이전트와 같은 확인. 실측 원본의 로컬 보관은 명시한 때만 (FR-ING-023) | 구현·자동 시험 |
| 단위 `nm` | 토크 `N.m`과 같게 보지 않음. QC Ruleset `qc-v0.21` (FR-QC-003) | 구현·자동 시험 |
| 로그아웃 | 종료 주소가 없어도, 이동하기 전에도 화면과 탭의 상태를 지움 | 구현·화면 시험 |
| 구성안 저장, Capture activity 위치 | 늦게 온 답이 새 글을 지우지 않음. 민 직후 갱신돼도 날짜 유지 | 구현·화면 시험 |
| 인수 집계 | 문서 이름이 붙은 ID로 셈(336개). 입력 Manifest 경로 필수 | 구현·자동 시험 |
| 추론 전처리 | 원본·Release 크기가 없는 기록 거절 (FR-RFM-015) | 구현·자동 시험 |
| 작업영역·정지 (MDE) | 정지 전에 쥔 입력 삭제, 조그·서보 경로에 측정 위치와 목표 앞섬 포함, 가르친 점의 대상 고정 (FR-ING-020·027) | 구현·자동 시험, 실로봇 미확인 |
| 일반 Edge Case 흐름과 Expert 승인, 점수 범위 검색, Parquet 변환 Job, 공식 인수 실행 | 이번 범위 밖 | 남음 |

- 인정시간은 적용 뒤 줄 수 있다. 줄어든 Episode는 검사 중이거나 Stream이 확인되지 않은 것이다.
- 여러 수집 PC가 같은 NAS에 동시에 쓸 때의 공간 예약은 없다. 최소 여유 공간이 그 몫이다.

### 6.55 R45 검증 보고서 반영 (2027-01-02, SRS v0.9.67)

6.54의 수정을 다른 환경에서 다시 검증한 보고서다. 6.54의 수정은 반영된 것으로 확인됐고, 남은 결함을 아래처럼 고쳤다.

| 항목 | 반영 | 상태 |
|---|---|---|
| 로그아웃 뒤 늦게 온 답 | 로그인 한 번을 한 세션으로 두고 로그아웃하면 끊는다. 그 전에 보낸 조회는 취소되고, 이미 오던 답도 화면에 닿지 않는다. 조회 함수 한 곳에서 막으므로 새 화면도 같다 | 구현·화면 시험 |
| Project 전환 뒤 늦게 온 답 | 범위가 바뀌면 앞 범위로 보낸 Processing·Live 조회를 끊는다 | 구현·화면 시험 |
| Capture activity 위치 | 그래프를 비우는 갱신에서도 민 자리를 먼저 잰다 | 구현·화면 시험 |
| 보관 원본 재검사 실패의 격리 | 수집 PC가 결과를 플랫폼에 알린다. 실패면 격리: 인정시간 `hours-v0.4`, 새 Dataset Version, Release 점검 `REL-CHK-ARCHIVE`에서 제외. 새 통과 보고로만 풀린다 (FR-ING-015, Migration 0069) | 구현·통합 시험 |
| 보관 목록의 완전성 | 목록 마지막 줄에 줄 수와 지문. 줄어든 목록, 작업 폴더에 있는데 목록에 없는 원본을 완료로 보지 않는다. 목록은 한 번에 바꿔 쓴다 | 구현·자동 시험 |
| NAS와 보관 폴더의 결속 | 공유를 확인한 NAS 안에 실제로 쓰는지(링크를 푼 경로, 사이의 다른 마운트)를 복사 전과 완료 표시 전에 확인 (FR-ING-023) | 구현·자동 시험, 실 NAS 미확인 |
| 추적표 | 최신 SRS와 근거 원장으로 다시 만들고, 만든 결과와 저장된 표가 같은지 시험으로 확인 | 구현·자동 시험 |
| 정책 비교 도구, 시험 시계 (MDE) | 평가 seed별 profile·episode 수·목표값 순서까지 같은 때만 비교. 시험이 호스트 시계의 해상도에 기대지 않음 | 구현·자동 시험 |
| 재검사 결과의 대시보드 표시, 실 NAS 탈착, 여러 PC 동시 쓰기의 공간 예약, 실제 정지 확인 응답 | 이번 범위 밖 | 남음 |

- 격리는 보고가 있을 때만 생긴다. 보고가 없는 기존 Episode는 그대로다.
- 옛 보관 목록(마지막 줄 없음)은 작업 폴더의 원본과 대조해 완전성을 본다. 대조할 기준이 없으면 완료가 아니라 미확인으로 적는다.

### 6.56 작업영역 가르치기: 양손 기본, 헤드셋을 쓴 채로 (2027-01-02, SRS v0.9.68)

사용자 요청 두 가지를 반영했다(MDE `docs/CLOID-QUEST3-VIEW.md` 31.2절).

| 항목 | 반영 | 상태 |
|---|---|---|
| 가르치는 손의 기본값 | `both`(양손)가 기본. 두 자세로 네 점: 첫 자세의 오른손 = 원점, 왼손 = +Y 점. 둘째 자세의 오른손 = +X 점, 왼손 = 확인용 점. 한 자세의 두 점은 함께 찍히거나 함께 거절된다. 왼손을 5 cm 넘게 옮기지 않은 둘째 자세는 거절(확인용 점이 평면을 확인하지 못함). `right`·`left` 한 손 네 점은 선택으로 남음 | 구현·자동 시험, 실기 미확인 |
| 초기 작업영역 없이 헤드셋을 쓴 채로 가르치기 | 작업영역 창이 열려 있고 쓸 수 있는 작업영역이 없으면(미설정, 읽기 실패, 다른 대상의 것) 스틱·손 따라가기도 팔을 움직인다. 전에는 화면 조그만 됐다. 켜져 있는 작업영역은 그대로 제한한다. 기록 중에는 허용하지 않는다. 창을 닫으면 다시 거절하고 정지를 보낸다. 그동안 제어 창에 `TEACHING, NO TCP LIMIT`을 붉게 보인다 | 구현·자동 시험, 실기 미확인 |
| 한 창으로 통합 | 조작자의 Quest workspace(왼쪽)와 로봇의 Work area(오른쪽)를 `Workspaces` 창 하나에 둔다. Work area 패널은 요청할 때만 보이고, **패널이 보이는 동안만** 가르치는 동안으로 친다. 조작자 쪽만 보려고 연 창으로는 제한이 풀리지 않는다. 창을 닫으면 패널도 꺼진다 | 구현·자동 시험 |
| Apply가 꺼진 이유 | 아직 찍지 않은 자세와 거절된 이유를 함께 보인다. 양손 첫 자세에서 두 손바닥 높이가 5 cm 넘게 다르면 알린다(팔을 내린 채 누른 경우) | 구현·자동 시험 |

- 가르치는 동안에는 TCP 범위 제한이 없다. 자체 충돌·관절 한계·속도 상한·정지 우선은 그대로다. 저속으로 하고 비상정지를 손 닿는 곳에 둔다.
- 양손 방식은 두 팔의 모델·보정이 서로 맞는다는 가정에 기댄다. 두 손바닥 프레임의 높이가 서로 어긋나면 평면이 그만큼 기울고, 확인용 점도 왼손이라 다 잡지 못한다. 의심되면 한 손 네 점으로 견준다.
- 점을 찍는 것은 PC의 단추다. 헤드셋을 쓴 조작자는 옆 사람이 누르거나 헤드셋을 올리고 누른다. 컨트롤러 단추로 찍는 기능은 없다.

## 7. Repository와 형상 관리

### 7.1 권장 Repository 구조

```text
robot-data-factory/
  apps/
    portal-web/
  services/
    platform-api/
    ingest-worker/
    edge-worker/
    dataset-builder/
  adapters/
    ros2-mcap/
    mde/
    digital-twin/
    rfm-evaluation/
  packages/
    schemas/
    ontology/
    sdk-python/
  infra/
    compose/
    kubernetes/
    terraform/
  migrations/
  tests/
    contract/
    integration/
    e2e/
    performance/
    security/
  docs/
    srs/
    sdp/
    adr/
    api/
    runbooks/
```

본 홈페이지 Repository에는 제안·규격 문서를 두고, 제조 원본 데이터와 Secret은 저장하지 않습니다.
Engine Source, Platform Source, 비공개 Parameter는 컨소시엄 접근통제 Repository로 분리합니다.

### 7.2 Git 규칙

- `main`은 항상 시험을 통과한 통합상태로 유지하고 보호 Branch로 설정한다.
- Feature Branch는 짧게 유지하고 Pull Request로만 병합한다.
- Pull Request는 SRS ID, 변경범위, 시험증적, Migration, 보안·데이터 영향을 기재한다.
- Release는 Semantic Version과 서명 Tag를 사용한다.
- 배포 Artifact는 Git SHA와 Container Digest를 함께 기록한다.
- Binary 원본·Dataset·Model은 Git에 넣지 않고 Object Storage/Registry URI를 기록한다.
- Secret, 개인정보, 제조사 원본 경로가 Commit에 포함되지 않도록 자동 Scan한다.

### 7.3 Branch·Release 정책

| 유형 | 예 | 목적 |
|---|---|---|
| Feature | `feat/FR-EDGE-003-score-version` | 요구사항 구현 |
| Fix | `fix/QC-timestamp-gap` | 결함 수정 |
| Research | `exp/mde-viscoelastic-v2` | 재현 가능한 실험, 제품 병합 전 검증 |
| Release Tag | `platform-v1.2.0` | 배포 기준선 |
| Schema Tag | `schema-v1.1.0` | Data Contract 기준선 |
| Ontology Tag | `ontology-v0.8.0` | 용어·Rule 기준선 |

---

## 8. 환경·인프라 계획

### 8.1 환경 분리

| 환경 | 데이터 | 용도 | 외부 접근 |
|---|---|---|---|
| Local | 합성·Fixture | 개발·Unit Test | 없음 |
| Dev | 비식별 Sample | 기능 통합 | 개발팀 |
| Staging | 승인된 Pilot 복제·합성 | E2E·성능·인수 시험 | 검수자 |
| Pilot | 실제 Pilot 데이터 | 제한 실증 | 승인 참여기관 |
| Production | 운영 데이터 | 컨소시엄 서비스 | 정책 기반 |

Production 데이터를 Dev로 직접 복사하지 않으며, 필요 시 비식별·축소·승인 절차를 거칩니다.

### 8.2 초기 배포 단위

- Portal Web 1개
- Platform API 2개 이상 또는 재기동 가능한 단일 Instance(Pilot)
- PostgreSQL Primary + 정기 Backup(Pilot), Production HA는 TBC
- S3 호환 Object Storage와 Versioning/Replication
- Redis/Queue
- Ingest·Edge·Dataset Worker
- GPU 연결 MDE Worker
- OIDC IdP
- 중앙 Log·Metric·Alert

### 8.3 용량 산정식

```text
일일 원본 용량
= 일일 Episode 수
× Episode 평균 길이(초)
× Σ(카메라 Bitrate + Sensor Rate)

총 필요용량
= 일일 원본 용량 × 보존일수
+ 파생데이터
+ Dataset Release 복사본
+ Model/Checkpoint
+ 복제·Erasure Coding Overhead
+ 여유율
```

M1에 실제 Sample 20개 이상을 이용해 평균·p95 Episode 크기와 변환비율을 측정하고, TBC-002를
확정합니다.

---

### 8.4 랜 게이트웨이 (SRS FR-ADM-008, 2026-12-15 Pilot 적용)

연구실 랜의 다른 PC에서 대시보드·MCAP Viewer를 보기 위한 임시 구성이다. 사람별 인증(OIDC) 전환 뒤에는 공용 암호를 걷어낸다.

| 경로 | 처리 | 보호 |
|---|---|---|
| `https://<랜 주소>:8443/` (대시보드·API) | Platform API로 전달, `X-RDF-Gateway: lan`을 덮어써 붙임 | 공용 암호(Basic auth, bcrypt hash만 저장) |
| 같은 주소 `/<bucket>/…` | Object Storage로 전달, Host 그대로 | `X-Amz-Signature` 있는 서명 URL만, 나머지 403 |
| `https://<랜 주소>:8444/` (MCAP Viewer) | 정적 앱 | 데이터는 서명 URL로만 읽음 |
| `http://<랜 주소>`, `http://…:8443/8444` | https로 재지정만 | 데이터 없음 |

- 게이트웨이는 Caddy(버전·Digest 고정), 내부 CA로 TLS. 랜 PC는 처음 한 번 인증서 경고(루트 인증서를 신뢰하면 사라짐).
- 서명에 호스트가 들어가므로 API는 게이트웨이를 거친 요청에만 서명 URL·Viewer 주소를 랜 주소로 만든다. 이 표시는 주소만 바꾸고
  권한 판단에 쓰지 않는다(권한은 같은 서버측 검사). 이 PC의 `127.0.0.1` 경로와 수집 도구(`rdf-pack`)의 업로드 주소는 바뀌지 않는다.
- 컨테이너가 공개한 포트는 호스트 방화벽(ufw)을 거치지 않으므로 랜 주소에만 묶는다(0.0.0.0 금지). 출발지 대역 제한이 더 필요하면
  `DOCKER-USER` 규칙으로 둔다.
- 공용 암호는 저장소 밖 파일에만 두고, 운영 절차는 플랫폼 저장소 docs/18 4.1절.

### 8.5 원본 NAS 보관 설정 (SRS FR-ING-023, 2026-12-15 Pilot 적용)

수집 PC 접수 에이전트는 원본을 NAS에만 보관한다. 설정은 수집 PC의 사용자 설정 파일(`~/.config/robot-data-factory/intake-agent.json`)에 두며, 없으면 첫 실행 때 `--raw-dir` 값으로 만든다.

| 항목 | 의미 | 웹에서 변경 |
|---|---|---|
| `nas_root` | NAS 마운트 지점. 보관 폴더는 반드시 이 안에 있어야 한다 | 불가(수집 PC 파일만) |
| `raw_dir` | 원본 보관 폴더(`<날짜>/<기록 이름>/`) | 데이터 엔지니어·관리자 |
| `min_free_gb` | 이보다 여유 공간이 적으면 저장 거부 | 데이터 엔지니어·관리자 |
| `save_odd` | ODD 분류 결과 `<기록 이름>.odd.json`을 원본 옆에 보관 | 데이터 엔지니어·관리자 |
| `require_mount` | NAS 루트가 마운트되어 있어야 저장 | 불가 |

- 에이전트는 보고마다 NAS 상태(마운트, 루트 안 여부(실제 경로 기준), 폴더 존재, 쓰기 시험, 여유 공간)를 보내고, 대시보드 NAS 저장 카드가 이를 보여 준다. 준비되지 않으면 Save 버튼을 막고 에이전트도 저장을 거부한다(로컬 디스크 대체 저장 없음).
- 대시보드의 설정 변경은 요청으로 전달되고(API는 절대 경로·`..` 금지·값 범위만 검사, 에이전트 오프라인이거나 변경 대기 중이면 거부), 에이전트가 저장 중이 아닐 때 폴더 위치·쓰기를 확인한 뒤 원자적으로 쓰며 이전 파일을 `intake-agent.json.bak-YYYYmmdd-HHMMSS`로 남긴다. 적용·거부 결과와 변경 전·후 값은 감사 이력(`intake.storage`)에 남는다.
- 저장이 끝나면 에이전트가 ODD 결과를 받아(QC·Preview가 끝날 때까지 최대 30분 대기) 원본 옆에 쓰고 진행 상태에 NAS 경로와 ODD 보관 상태를 표시한다.
- 수집 PC 제어 화면의 녹화 칸(6.24.3)은 접수 에이전트와 별개의 경로다. 자신의 설정(PC 폴더, NAS 폴더, 데이터 팩토리 주소, 로그인 이름)을 수집 PC의 파일에 두고 설정 화면으로 바꾼다(6.24.4). NAS 규칙은 같다: 네트워크 마운트 안의 폴더만, PC 디스크로 대신 보관하지 않음, 이전 설정과 바뀐 값을 남김. 차이: 이 설정은 웹에서 바꾸지 않고, 변경 기록은 플랫폼 감사 이력이 아니라 수집 PC의 이벤트 기록에 남는다.
- NAS CIFS 마운트는 파일 권한을 지키지 않으므로 비밀 값은 이 설정 파일이나 NAS에 두지 않는다. 플랫폼 사본(Object Storage·DB)의 NAS Backup은 16.3의 restic 절차를 따른다.

### 8.6 교외 접속 (SRS FR-ADM-009·NFR-SEC-011~014, 2026-12-17 구현·신청 준비)

학교 밖에서 대시보드·API를 쓰기 위한 구성이다. 랜 게이트웨이(8.4)와 분리된 별도 Compose 구성(`public` profile)으로 두며,
학교 정보운영 담당의 도메인·방화벽 승인(TBC-016) 뒤에 개통한다. 도메인 이름은 신청 예정이며 확정되면 여기에 적는다.

| 경로 (`https://<승인 도메인>/`) | 처리 | 보호 |
|---|---|---|
| `/dashboard`, `/api/*` | Platform API (`X-RDF-Gateway: public`) | OIDC 로그인 + OTP 필수, 개발용 사용자 헤더 거부 |
| `/auth/*` | Keycloak (운영 모드, 경로 `/auth`) | 무차별 대입 잠금, 비밀번호 정책, PKCE·기기 인증 흐름만(password grant 없음) |
| `/<bucket>/…` | Object Storage | 서명 URL만 통과, 나머지 403 |
| `/docs`, `/redoc`, `/openapi.json`, `/metrics`, `/auth/admin`, master realm | — | 404 (교외 비공개) |

- 공개 포트는 443 하나(TLS-ALPN 인증서 발급, 80 미사용). DB·저장소·Keycloak·관측 도구·SSH는 외부에 열지 않는다.
- 접속 기록은 게이트웨이가 2년 보관하고, 기록에서 서명 URL의 서명·자격 정보를 가린다. Authorization·Cookie는 기록하지 않는다.
- 업로드는 파일 확장자가 선언한 형식과 같아야 등록된다(실행 파일·스크립트 거부).
- 비밀값(Keycloak 관리자·DB 암호)은 저장소와 NAS가 아닌 서버 사용자 설정 폴더(권한 600)에만 둔다.
- 개통 전 점검 `tools/public/preflight.sh`(포트 노출·인증 방식·Keycloak 모드·SSH 설정), 개통 후 `--live`로 HTTPS 경로 확인.
- 학교 절차: 사전 검토 메일 → 도메인 신청서 → 방화벽 정책 신청서 → 보안 점검 → 개통. 작성안과 조건 ↔ 구현 대응은 플랫폼 저장소
  docs/30.

---

## 9. DB·Schema 개발계획

### 9.1 Migration 원칙

- 모든 DB 변경은 Versioned Migration으로 수행한다.
- 운영 DB의 수동 DDL 실행을 금지한다.
- Schema 변경은 Backward Compatible 기간을 두고 `expand → migrate → contract` 순서로 진행한다.
- 대용량 Index 생성과 Backfill은 서비스 영향·Rollback 계획을 검토한다.
- Migration 전 Backup과 Staging 복원시험을 수행한다.
- 운영 DB 적용 전에는 운영 DB 덤프를 격리 컨테이너에 복원해 신규 Migration을 먼저 적용하고, 행 수·제약·Index 무결성과 기존 데이터 조회를 확인한다(SRS AC-REC-002).
- 적용 기록에 Migration 파일 Hash를 남기고, 적용된 파일은 수정하지 않는다. 기존 행을 예외로 두는 제약은 `NOT VALID`로 추가하고 그 이유를 Migration에 적는다.

### 9.2 Schema 개발 순서

| 순서 | 범위 | 완료 기준 |
|---|---|---|
| 1 | Organization·Project·User·Role | 기관 격리 권한시험 통과 |
| 2 | Robot·Sensor·Task·Asset·Material | Version/참조 무결성 통과 |
| 3 | Episode·Stream·Event·QC | Pilot Package 등록·재생 |
| 4 | Ontology·Edge Case·Evidence | Review Workflow 통과 |
| 5 | Scenario·Generation Job·Lineage | MDE Replay 계보 확인 |
| 6 | Dataset Release·Model Evaluation | Closed Loop 인수 시험 통과 |
| 7 | Partition·Index·Archive | 부하시험·용량시험 통과 |

### 9.3 데이터 Partition·Index 계획

- 초기 Episode·Event는 단일 Table로 시작하고 Query Plan을 계측한다.
- Event·Audit가 임계량을 넘으면 `project_id`와 시간기준 Partition을 검토한다.
- 일반 검색은 B-tree, JSONB/Ontology Tag는 GIN, 유사검색은 pgvector Index를 사용한다.
- Index 도입 전 대표 Query Set과 실제 Selectivity로 비교한다.
- 고주파 원본 Signal은 DB Row로 적재하지 않고 Parquet에 두며, DB에는 Range와 Summary만 둔다.

### 9.4 Test Data

Test Fixture는 다음을 포함합니다.

- 정상 Episode
- 필수 Stream 누락 Episode
- Timestamp Drift·Gap Episode
- Checksum 불일치 Package
- 다중 Edge Case가 중첩된 Episode
- 권한이 서로 다른 기관의 Episode
- 동일 원천에서 파생된 MDE·Generated Episode
- Split Leakage를 유발하는 Parent/Child 집합

---

## 10. MDE·Edge Intelligence 개발계획

### 10.1 MDE 개발 단계

| 단계 | 범위 | 검증 |
|---|---|---|
| MDE-P0 | Interface Skeleton, Dummy Worker | Job·Log·Result Contract 시험 |
| MDE-P1 | Material Profile·Contact Patch·기본 Response | 단위시험·단순 Coupon Test |
| MDE-P2 | 실측 Calibration·State History | 실측–Simulation 비교 |
| MDE-P3 | Edge Replay·Parameter Sweep·반사실 실행(같은 초기 상태에서 변수 하나만 변경, 6.8) | 동일 Seed 재현·계보시험·변수별 효과 재현 |
| MDE-P4 | 다소재·다Task·성능 최적화 | KPI·처리량·적용한계 Report |

각 실험은 Hypothesis, Input Dataset, Code SHA, Container Digest, Engine·Driver Version, Parameter,
Seed, Metric, 결과 Artifact를 기록합니다.

### 10.2 Edge Detector 개발 단계

| Detector | v1 | v2 | 평가 |
|---|---|---|---|
| Rule/Constraint | Ontology·Threshold | 상태전이·복합Rule | Rule별 TP/FP/FN |
| Rarity/Coverage | 빈도·구간 분포 | 조건 조합 Coverage | 승인 후보 적중률 |
| Anomaly | 단순 통계·Isolation | 시계열 Representation | AUROC/AUPRC + 검수시간 |
| Model Uncertainty | RFM Confidence 수신 | Ensemble/Disagreement | 실패 선행 탐지율 |
| Sim-to-Real Gap | 핵심 Signal 차이 | 접촉·변형 시계열 정렬 | Gap별 실패 상관 |

### 10.3 Score 관리

초기 Score는 다음 요소를 정규화해 Versioned 가중합으로 구성하되, 실제 가중치는 Pilot Label로
검증 후 확정합니다.

```text
edge_score_vN
= w_rule × rule_violation
+ w_rarity × rarity
+ w_uncertainty × model_uncertainty
+ w_gap × sim_real_gap
+ w_risk × safety_or_process_risk
```

- 가중치·Feature·Normalization·Threshold를 Detector Version에 포함한다.
- 자동 Score는 위험도·우선검수 순위를 돕는 값이며 최종 승인 자체를 대체하지 않는다.
- 학생·전문가 검수 차이를 측정하고 Annotation Guideline을 보완한다.

---

## 11. Portal·UX 개발계획

### 11.1 화면 Release 순서

| Release | 화면 | 핵심 기능 |
|---|---|---|
| UI-1 | Login·Dashboard | 인증, Project 선택, 수집·Job 상태. 2026-12 구현: 녹화 중 Live(2초 갱신, Topic 주기 3분 추이, XR 원격조작 상태). 2026-12-14: Task·Robot 범위 선택(주소에 보존), Robot × Task 수집 셀(서버 집계·같은 가시성), 검토 대기(안전·반려·업로드 실패·실패 Job·CoC 미라벨 순) 2026-12-15: Save data — 수집 PC로 복사된 기록에 수집자·결과·CoC 이벤트를 넣고 Save(FR-ING-022), Grafana D3 실시간 녹화(8.4). NAS 저장 카드(장착·보관 폴더·여유 공간·ODD 보관, 저장 설정 변경 — FR-ING-023), NAS가 준비되지 않으면 Save 비활성. |
| UI-2 | Episode Explorer | Filter, 권한 적용, Saved Query |
| UI-3 | Episode Viewer | 다중 영상, Signal, Event/Edge Marker. 2026-12 구현: CoC 타임라인과 같은 시간축의 Topic 주기·지연·안전 신호 띠, 관절 상태/명령·추종 오차 그래프, 처리 중 자동 갱신 (FR-ING-021) 2026-12-14: 분석 작업대(어두운 화면) — 데이터 소스 / Preview·CoC·신호 / 근거 검사창(Evidence·QC·Details) / 공유 시간 이동(±10 ms~1 s, 시각 입력, 이전·다음 문제), 고른 정확한 시각에 커서 2026-12-15: 근거 검사창에 ODD 탭(차원별 판정·속성 사유·근거, 잠정 표시 — FR-ONT-008). 2026-12-22: 검사창 탭을 CoC·Evidence·QC·ODD·Review·Details로 나눔(FR-QC-011), 카메라 주기 재생(FR-ING-021), CoC 탭의 구간 정정 편집기(FR-ING-017). |
| UI-4 | Edge Review Queue | 할당, 1차 검수, 전문가 승인, 감사이력 |
| UI-5 | Scenario/MDE Job | Replay, Parameter Range, 실행상태, 결과 비교 |
| UI-6 | Dataset Release | 후보집합, QC, Split, Manifest, Export |
| UI-7 | Model Evaluation | Model·Dataset 비교, 실패 Episode 환류 |
| UI-8 | Admin | 사용자·기관·정책·Ontology·감사 |

### 11.2 사용성 기준

- Reviewer는 Episode 상세를 벗어나지 않고 재생·Marker 이동·Tag·판정을 완료할 수 있어야 한다.
- 단축키로 재생, 구간선택, 후보 확인·기각을 수행할 수 있어야 한다.
- 시스템 생성값, 학생 입력값, 전문가 승인값을 시각적으로 구분한다.
- 시간·힘·거리·각도 등 단위를 항상 표시한다.
- 위험한 실행·삭제·반출은 결과와 대상 범위를 재확인한다.
- 색상만으로 상태를 구분하지 않고 Text/Icon을 함께 사용한다.

---

## 12. 시험·품질보증 계획

### 12.1 시험 계층

| 시험 | 책임 | 자동화 목표 | 주요 대상 |
|---|---|---:|---|
| Unit | 개발자 | 핵심 Domain 80% 이상, 수치 자체보다 위험기반 | Parser, Rule, Score, 권한함수 |
| Schema/Contract | Data·API | 100% | Manifest, OpenAPI, MDE/RFM Interface |
| Integration | 개발팀 | 주요 경로 100% | DB, S3, Queue, IdP, Worker |
| E2E | QA/Product | SRS AC 전체 | 수집→Release→Feedback |
| Data Quality | Data QA | 필수 Rule 100% | Timestamp, 단위, 누락, Checksum |
| Performance | QA/DevOps | Release Gate | 검색, Viewer, Upload, Job Queue |
| Security | Security/DevOps | Release Gate | 인증, IDOR, 서명 URL, 격리, Secret |
| Recovery | DevOps | 분기 | DB/Object 복원, Queue 재처리 |
| Aging(장시간) | DevOps/QA | Pilot 60분, Release 전 8시간 | 등록→QC→Preview 순환, 삭제·복원, 자원 추세 (SRS NFR-AVL-006) |
| Migration 리허설 | Data·DevOps | 운영 DB Migration마다 | 덤프 복원 사본에 순방향 적용, amcheck, 기존 데이터 조회 (SRS AC-REC-002) |
| 현장 리허설 | Data·운영 | 실로봇 시험·Profile 변경 전마다 | 분리된 임시 스택에서 실로봇 형식 기록 → 접수 → QC·Preview → 세션 정리표, 업로드 재실행과 Soft Delete 정정 경로 (SRS AC-PIL-001) |
| Scientific Validation | MDE/ML | 주요 모델별 | 실측 대조, 재현성, Detector 평가 |
| 판정 재현 (PARC Judge) | ML·Data | Judge 버전·Benchmark Card 변경마다 | 같은 카드·재현 명령으로 같은 Scorecard, 학습∩시험 누설 차단, 안전 Gate, 사람 검수 일치도 (SRS AC-E2E-007) |

### 12.2 Release 품질 Gate

- Must 요구사항 관련 자동시험 통과율 100%
- Critical/High 보안취약점 0건 또는 승인된 Risk Acceptance — 자동 판정(플랫폼 `tools/vuln_scan.py`)은 SRS NFR-SEC-009대로 Critical만 막고, 점검하지 않은 이미지가 있으면 미완(INCOMPLETE)이다. High를 같은 Gate로 막을지는 SRS TBC-018에서 정한다
- 실패 Migration 및 Rollback/완화 절차 검증
- SRS Traceability Matrix 갱신
- API·Schema·운영문서 갱신
- Staging E2E와 권한격리 시험 통과
- 신규 Detector/MDE 모델의 재현 Package 및 평가 Report 등록
- 알려진 결함, 적용한계, 운영 변경사항을 Release Note에 기록
- 판정 신뢰성 반례 회귀(안전 Gate·결측·명령 값·Split·계보·시간축·권한) 전부 통과, Judge·포털 PostgreSQL 이관 시험이 기본 진입점에 포함
- QC·신호·판정 규칙 버전이 바뀌면 기존 Episode 재QC·Preview 재실행 범위와 이미지 교체 여부를 Release Note에 기록
- 요구사항별 구현 상태와 검증 상태를 분리 기록(SRS 9.2). 선택 의존성 SKIP은 이유와 함께 보고하고, 과거 commit의 PASS를 재사용하지 않음

### 12.3 결함 우선순위

| 등급 | 정의 | 목표 대응 |
|---|---|---|
| P0 | 데이터 유출·원본 손실·안전 영향·전체 서비스 중단 | 즉시 대응, Release/운영 중단 |
| P1 | 주요 Workflow 불가·계보 훼손·반복 장애 | 1영업일 내 완화계획 |
| P2 | 우회 가능한 기능장애·성능저하 | 다음 Sprint 우선 처리 |
| P3 | UI·문서·경미한 개선 | Backlog 관리 |

---

## 13. CI/CD·Release·배포

### 13.1 Pull Request Pipeline

```mermaid
flowchart LR
    PR["Pull Request"] --> LINT["Lint·Format·Secret Scan"]
    LINT --> UNIT["Unit·Schema·Contract"]
    UNIT --> BUILD["Reproducible Build·SBOM"]
    BUILD --> SCAN["Dependency·Container Scan"]
    SCAN --> INT["Ephemeral Integration Test"]
    INT --> REVIEW["Code/Data/Security Review"]
    REVIEW --> MERGE["Protected Main Merge"]
```

### 13.2 Release Pipeline

1. Main 기준 Release Candidate 생성
2. Container Image와 SBOM 생성·서명
3. Staging DB Migration
4. Sample Episode Replay와 E2E 수행
5. 보안·성능·복구 검증
6. Product Owner·운영담당 승인
7. Pilot/Production 점진 배포
8. Metric·Error·Queue 관찰
9. 성공 시 Release Tag, 실패 시 Rollback/Roll-forward

### 13.3 배포 전략

- DB 파괴적 변경 없이 Application을 먼저 호환 배포한다.
- 긴 Job은 배포 전 Drain하거나 재개 가능한 Checkpoint를 둔다.
- Portal/API는 Rolling 또는 Blue/Green, MDE Worker는 Version별 Queue 분리를 우선한다.
- 생성 Episode에는 실제 사용한 Worker Image Digest를 기록한다.
- Emergency Hotfix도 사후 Pull Request와 시험증적을 남긴다.

---

## 14. 보안·개인정보 개발계획

### 14.1 개발 단계별 활동

| 단계 | 활동 |
|---|---|
| 요구사항 | 데이터 등급, 소유권, 반출, 개인정보, Threat 정리 |
| 설계 | Trust Boundary, 권한 Matrix, Abuse Case, Secret 흐름 검토 |
| 구현 | Secure Coding, Dependency Pinning, Secret/PII Scan |
| 시험 | 인증우회, IDOR, 서명 URL 재사용, 기관격리, Log 노출 시험 |
| 배포 | 최소권한 Service Account, Network Policy, 암호화, Backup |
| 운영 | 감사, 취약점 Patch, Key Rotation, Incident Drill |

### 14.2 주요 Threat와 통제

| Threat | 통제 |
|---|---|
| 타 기관 Episode ID 추측·조회 | 서버측 Object Authorization, UUID만 신뢰하지 않음 |
| 서명 URL 공유 | 짧은 TTL, 권한 확인 후 발급, 감사 Log, 필요시 IP/Network 제한 |
| 랜 게이트웨이 공용 암호 유출·추측 (8.4) | 랜 주소에만 공개, HTTPS, hash만 저장, 암호 교체 절차, 저장소는 서명 URL만; 공용 암호로는 사람을 구분하지 못하므로 관리자 작업은 이 PC에서, OIDC 전환 후 폐지 |
| 악성 파일 Upload | 확장자·MIME·크기·Checksum 검사, 격리 Bucket, Malware Scan |
| Dataset Poisoning | Source 신뢰등급, QC, 승인, 계보, Release Freeze |
| Secret 노출 | Secret Store, Commit Scan, Log Masking, Rotation |
| 학생 개인정보 노출 | 가명 ID, 분리 저장, 최소수집, 권한·보존정책 |
| MDE/Worker Supply Chain | 고정 Image Digest, SBOM, 서명, 취약점 Scan |
| Prompt/외부 AI 데이터 유출 | Restricted 데이터의 외부 서비스 전송 차단·승인정책 |

---

## 15. 데이터 운영·학생 검수계획

### 15.1 데이터 운영 흐름

| 단계 | 담당 | SLA/기준안 | 증적 |
|---|---|---|---|
| 수집 등록 | Robot/Data Operator | 수집 직후 | Manifest·Upload Log |
| 자동 QC | Platform | Queue 상황에 따른 TBC | QC Result |
| 후보 탐지 | Detector Worker | Batch/On-demand | Detector Run |
| 학생 1차 검수 | 유급 참여자 | 할당 후 TBC | Review History |
| 전문가 승인 | 연구책임자/전문가 | 위험도 우선 | Approval Log |
| MDE 재현 | MDE Engineer | 승인 후보 기준 | Scenario/Result Package |
| Dataset Release | Data Steward | Release Train | Manifest·승인서 |

### 15.2 학생 운영 통제

- MD-3 또는 사전교육 이수자 중 유급 참여자를 별도 선발한다.
- 교육용 실습 데이터와 과제 납품 Dataset의 작업 Queue를 분리한다.
- 검수자는 자신이 생성한 데이터의 최종 승인을 할 수 없다.
- Annotation Guideline, Golden Set, 정기 일치도 평가를 운영한다.
- 일치도가 기준 미달이면 재교육 후 재검수하며 기준은 Pilot에서 확정한다.
- 모든 조가 Operator, Safety, Data, Simulation, Validation, Reporter 역할을 순환 경험한다. 6명 기준에서는 파트(5.3)와 주 단위 Safety·Reporter 순환으로 모든 역할을 경험한다.

### 15.3 Dataset Release 승인

Release에는 다음 승인자가 필요합니다.

- Data Steward: Schema·QC·계보·중복·Split
- 데이터 소유기관: 이용범위·반출·License
- MDE/Ontology 책임자: 생성조건·Ground Truth·Tag
- RFM 담당자: 입력호환성·Split·Metric
- 보안/IP 담당: 공개범위·민감정보·특허 선출원 여부

---

## 16. 운영·모니터링·복구

### 16.1 핵심 SLI

| 영역 | SLI |
|---|---|
| API | 요청수, p50/p95/p99 Latency, Error율 |
| Ingest | Upload 성공률, Checksum 실패, QC 시간, 재시도 |
| Queue | 대기 Job, 가장 오래된 Job, Worker 사용률 |
| Storage | 사용량, 증가율, Object Error, 복제 상태 |
| DB | Connection, Query Latency, Lock, Replication/Backup 상태, DB 크기, Commit·Rollback·Deadlock 비율 (감시 전용 계정, SRS NFR-MNT-007) |
| Edge | 후보 수, 승인율, Detector별 FP/FN, 검수시간 |
| MDE | Job 성공률, GPU 시간, 재현율, Episode 생성량 |
| Release | QC 통과율, 중복률, Split Leakage, Export 시간 |

### 16.2 Runbook 목록

- Object Upload 실패/중단 복구
- Checksum 불일치 격리
- QC Queue 적체
- PostgreSQL 장애 및 Point-in-time 복구
- Object Storage 장애·Version 복구
- 권한 오설정·데이터 노출 사고
- MDE Worker/GPU 장애
- Dataset Release 취소·폐기
- Key/Secret Rotation
- 사용자·기관 Offboarding
- 실로봇 수집 시험 당일 절차(시작 전 점검 → 기록 중 점검 → 에피소드 접수 → 세션 정리)
- 개발 스택 업그레이드(백업 → 이미지 빌드 → Migration → 재기동 → 점검 → Release 진단, 실패 시 덤프로 되돌림; 저장소 `docs/24`, 관리자가 실행)
- 업로드 후 결과·Event 정정(정정 담당이 사유와 함께 정정, 이전 값은 이력에 보존. 다른 시도를 올린 경우는 Soft Delete 후 재등록, SRS FR-ING-017)

### 16.3 Backup·복원시험

- DB Backup과 Object Version/Replication을 서로 독립적으로 검증한다.
- Release Manifest와 Ontology·Schema·Migration을 별도 보관한다.
- 분기 복원시험은 격리환경에서 수행하고 RPO/RTO 실측값을 기록한다.
- 원본과 Metadata 중 하나만 복원된 상태를 정상으로 판정하지 않는다.
- 복원 후 무작위 Episode의 Manifest–Object Checksum을 대조한다.
- 복원 사본에서 Migration 이력 Hash, `NOT VALID` 제약 목록, 행 수, btree Index 무결성(amcheck)을 확인하고 대시보드 읽기 계정이 KPI View만 조회하는지 점검한다.

---

## 17. 위험관리

| ID | 위험 | 가능성/영향 | 조기 신호 | 대응 | Owner |
|---|---|---|---|---|---|
| R-01 | Pilot Use Case 확정 지연 | 중/상 | Sensor·Task 반복 변경 | 1개 Task 임시 동결, Adapter 분리 | PO |
| R-02 | 기관 역할·성과 귀속 중첩 | 중/상 | 동일 산출물 중복개발 | ICD·LCIV·산출물 단위 RACI | PMO |
| R-03 | 저장용량 급증 | 상/상 | 예측 대비 일일 증가율 초과 | Preview·Lifecycle·용량 Gate·증설 | Infra |
| R-04 | Timestamp/Calibration 불량 | 상/상 | QC 반려 증가 | Source SDK·사전검사·Calibration Registry | Data |
| R-05 | 물성 식별 실패 | 중/상 | 실측–Sim 오차 미감소 | 소재군 축소, 불확실성 표기, 모델 교체 | MDE |
| R-06 | MDE 처리시간 과다 | 중/상 | Queue 지연·GPU 비용 증가 | 실시간/Batch 모드 분리, Surrogate 검토 | MDE |
| R-07 | Detector False Positive 과다 | 상/중 | 승인율 저하·검수시간 증가 | Rule별 평가, Threshold 조정, Active Learning | Edge |
| R-08 | 학생 검수 편향 | 중/중 | Reviewer 간 불일치 | Golden Set·이중검수·재교육 | Data QA |
| R-09 | 데이터 유출·반출 위반 | 중/최상 | 비정상 다운로드 | RBAC·서명 URL·감사·DLP·Incident Plan | Security |
| R-10 | 외부 Framework 변경 | 중/중 | Build/API 파손 | Version Pin, Adapter, Contract Test | Architect |
| R-11 | Graph/K8s 등 조기 과설계 | 중/중 | 운영복잡도·개발지연 | MVP 기술선정 Gate, 측정 후 도입 | Architect |
| R-12 | RFM Feedback 미연계 | 중/상 | 실패 Episode ID 부재 | Evaluation Contract 선행·Dummy Adapter | RFM |
| R-13 | 학생 6명 수집 용량 여유 부족(+3.5 %) | 중/상 | 월말 누적이 관리선의 90 % 미만, 학기 중 참여 감소 | 방학 선행 수집, 방학 주 14시간, 보조 수집, 2교대 | PO |
| R-14 | 수집 환경과 플랫폼 버전 불일치 | 중/상 | 이전 QC Rule Version으로 판정, Preview 미생성 | 시작 전 점검에서 Migration·QC 버전 FAIL이면 수집 보류, 현장 리허설 | DevOps |
| R-15 | 업로드 후 결과·Event 오기록 | 중/중 | 정정 요청 증가, 같은 시도의 Episode 중복 | 업로드 전 확인, 정정 담당 지정, 정정 이력 기능(FR-ING-017, 2026-12-11 구현)으로 원본 보존 정정 | Data |
| R-16 | 평가 판정의 편향·불일치 (모델별 다른 조건, 자동 채점 과신) | 중/상 | 모델 비교 결론 오류, KPI 근거 신뢰 저하 | 같은 Benchmark Card끼리만 비교, 계약·안전 Gate, 사람 보정 일치도 기준, VLM 채점은 보조, Judge 버전 고정 (FR-RFM-004~010) | ML·Data |
| R-17 | 시뮬레이션 원격조작 데이터를 실측으로 오인하거나, 원격조작 도구가 실로봇에 연결됨 | 저/상 | 학습 Dataset에 시뮬레이션이 섞여 성능 해석 오류, 실로봇 오동작 | source_type·시뮬레이션 시계·시나리오로 구분하고 Release에서 source_type으로 거름. 원격조작 다리는 시뮬레이션 시계가 없으면 시작하지 않고(끄는 옵션 없음) 로봇과 다른 ROS Domain에서 실행. 키트 데이터는 실습 Project에만 |
| R-18 | 반사실 비교가 다른 변수·시편 차이에 오염됨 (초기 상태 재현 실패, Lot 물성 편차, 비가역 변형 시편 재사용) 또는 관찰(L1)을 인과 효과로 보고 | 중/상 | 균형 검사 제외 비율 상승, 같은 조건 반복의 분산 과다, MDE–실로봇 효과 방향 불일치 | 사전 등록·균형 검사(측정값 기준)·Trial마다 새 시편·Block 무작위화, 인과 수준 표기와 L1 효과 보고 금지, INCONCLUSIVE 판정 | MDE 담당 |
| R-19 | 보정 전 카메라로 수집한 실측 기록이 QC 재실행 뒤 WARNING이 되어 VALID만 받는 Release에서 빠짐, 또는 바뀐 카메라에 새 보정을 잘못 적용 | 상/중 | 실측 Episode의 QC-CALIBRATION WARN, Release 후보 수 감소 | 실제 체커보드 보정 후 등록·재연결 뒤에만 QC 재실행, 카메라·렌즈·장착 변경 시 재연결 금지, 만료 30일 전 경고 | Data |

위험은 매 Sprint 검토하고, 가능성·영향·완화상태가 바뀌면 Risk Register와 관련 Issue를 갱신합니다.

---

## 18. 성과·개발 Metric

### 18.1 제품·운영 Metric

- Episode Upload 성공률과 자동 QC 통과율
- Metadata 완전성·Checksum 검증률
- 검색·Viewer p95 Latency
- Edge 후보 승인율과 검수 Lead Time
- MDE Job 성공률과 동일조건 재현율
- Release당 Episode·Edge Case·Recovery 분포
- Dataset Split Leakage 0건
- 기관 권한 위반 0건
- Backup 복원 성공률과 실측 RPO/RTO

### 18.2 연구 Metric

- 물성·접촉·변형별 실측–Simulation 오차
- Detector별 Precision, Recall, AUPRC와 검수절감 시간
- 실환경 Edge Case의 MDE 재현 가능 비율
- 변형 생성 데이터가 RFM 성능에 주는 개선량
- 정상 성능을 훼손하지 않는 Edge Case 강건성 개선량
- Robot·Task·작업자·Asset·Material Coverage
- 반사실 실험 변수별 효과·손상 임계값과 신뢰구간, MDE–실로봇 인과 일치도(효과 방향 일치율·크기 비)
- CoC 구간 중 인과 설명(L2·L3 근거 포함)을 가진 비율

Metric 정의, 분모, 제외조건, Dataset, Code Version을 함께 관리하며 보고서 수치만 별도로 복사하지
않습니다.

---

## 19. 산출물·문서 계획

| 분류 | 산출물 | 갱신 시점 |
|---|---|---|
| 요구·계획 | SRS, SDP, Pilot Charter, RACI | 기준선·변경승인 시 |
| 설계 | Architecture, ADR, ERD, API, Data Contract, ICD | 변경 시 |
| 데이터 | Manifest Schema, Ontology, QC Rule, Annotation Guideline | Version Release 시 |
| MDE | Engine Spec, Material Schema, Calibration Protocol, 적용한계 | 모델 Release 시 |
| 시험 | Test Plan, Traceability, 성능·보안·복구·재현 Report | Release/Gate 시 |
| 운영 | Deployment Guide, Runbook, Backup·Incident Plan | 운영변경 시 |
| Release | SBOM, Image Digest, Migration, Release Note | 매 Release |
| 사업 | 연차 KPI Report, Dataset/Model 통계, 기술이전 자료 | 분기·연차·종료 |

문서는 Git에서 Version 관리하고, 승인본은 Tag 또는 불변 문서 저장소에 보존합니다. 기업 비공개
Parameter·원본 경로·Credential은 공개 문서에 포함하지 않습니다.

---

## 20. 변경관리

### 20.1 변경요청 필수 항목

- 변경 이유와 요청기관
- 영향받는 SRS ID·Interface·Schema·Dataset
- 일정·비용·인력·보안·IP 영향
- 기존 데이터와 Client 호환성
- Migration·Rollback·재처리 계획
- 시험·인수 기준
- 승인자와 적용 Release

### 20.2 변경 승인 수준

| 변경 | 승인 |
|---|---|
| 문구·UI 경미 수정 | Product Owner |
| API 추가·Backward Compatible Schema | Technical Lead + Data Steward |
| 파괴적 Schema·Dataset 의미 변경 | Architecture Board + 참여기관 Interface 담당 |
| 데이터 등급·반출·보존 정책 | 데이터 소유기관 + 보안/IP |
| MDE Ground Truth·Metric 정의 변경 | MDE 책임자 + RFM/검증기관 |
| 연차 범위·KPI·예산 영향 | PMO/컨소시엄 승인체계 |

---

## 21. 착수 체크리스트

### G0 → G1

- [ ] Pilot 제조 Use Case 1건과 성공·실패 정의
- [ ] Robot·Sensor·Sampling Rate·좌표계 목록
- [ ] Sample Episode 20건 이상 또는 동등한 초기 Sample
- [ ] 제조 원본 데이터 소유·반출·보존 정책
- [ ] 학생 참여·개인정보·안전 검토
- [ ] 모빌테크 Asset 전달형식·좌표·Scale·Version 합의
- [ ] RFM 입력 Schema와 Evaluation Feedback 형식 합의
- [ ] SRS TBC-001~008 담당자와 결정일 지정

### G1 → G2

- [ ] Architecture·Trust Boundary Review
- [ ] DB ERD·Object Key·Manifest JSON Schema v1
- [ ] 용량·Network·GPU Benchmark
- [ ] OIDC/RBAC PoC와 기관격리 시험
- [ ] MCAP→Parquet/Preview 변환 PoC
- [ ] MDE Dummy Job Contract와 Scenario Package Sample
- [ ] CI Pipeline, Secret Scan, Backup PoC

### G2 → G3

- [ ] Episode Upload·QC·Viewer 수직기능
- [ ] Event/Edge Marker와 검수이력
- [ ] 감사 Log·서명 URL·다운로드 정책
- [ ] Staging E2E·성능·권한시험
- [ ] 운영 Dashboard·Alert·Runbook 초안
- [ ] Pilot 사용자 교육과 Support 채널

---

## 22. 승인란

| 구분 | 소속/성명 | 검토 결과 | 일자 | 서명/승인 ID |
|---|---|---|---|---|
| 작성 | 한성대학교 PARC Lab |  |  |  |
| 기술 검토 |  |  |  |  |
| 데이터 검토 |  |  |  |  |
| 보안·IP 검토 |  |  |  |  |
| 운영 검토 |  |  |  |  |
| 최종 승인 |  |  |  |  |

---

## 관련 문서

- **[SRS — 시스템 요구사항 명세서](srs.md)**
- [ODD·SOTIF SRS — 제조 ODD·SOTIF Episode 전용 요구사항](odd-sotif-srs.md)
- **[ODD·SOTIF SDP — LG·한성대 2-Site 개발·구축계획](odd-sotif-sdp.md)**
- [대표 프로젝트 페이지](index.md)
- [기술 상세](technical.md)

[:octicons-arrow-left-24: 대표 프로젝트로](index.md)
