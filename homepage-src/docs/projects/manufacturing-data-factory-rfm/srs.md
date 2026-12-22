---
noindex: true
---

# SRS — MDE·Edge Case 로봇 데이터팩토리 시스템 요구사항 명세서

!!! abstract "문서 목적"
    본 문서는 한성대학교가 주도하는 **Manufacturing Deformation Engine(MDE)**, Ontology 기반
    Edge Case 추출·생성, 학생 Teleoperation, 제조환경 Digital Twin 및 RFM 학습데이터 운영을
    하나의 시스템으로 연결하기 위한 **Software Requirements Specification(SRS)** 기준안입니다.

    구현팀은 본 문서의 요구사항 ID를 Issue, 설계, 시험성적서와 연결해야 합니다. `TBC`는 협의 후
    확정할 항목, `TBD`는 근거 데이터 확보 후 결정할 항목입니다.

## 0. 문서 관리

| 항목 | 내용 |
|---|---|
| 문서 ID | HSU-RDF-SRS-001 |
| 문서명 | MDE·Edge Case 로봇 데이터팩토리 시스템 요구사항 명세서 |
| 버전 | v0.9.46 검토안 |
| 기준일 | 2026-12-22 (KST) |
| 작성 | 한성대학교 PARC Lab |
| 검토 | 컨소시엄 PMO, 제조·로봇·RFM·Digital Twin 참여기관 |
| 승인 | 컨소시엄 기술책임자 및 데이터 거버넌스 책임자(TBC) |
| 적용 단계 | Pilot → 통합개발 → 실증 → 운영 |

### 0.1 개정 이력

| 버전 | 일자 | 변경 내용 | 상태 |
|---|---|---|---|
| 0.9 | 2026-10-25 | DB·Portal·MDE·Edge Case 요구사항 최초 기준안 | 검토 요청 |
| 0.9.1 | 2026-12-09 | CLOiD 수집·MDE 증강·ODD 분류와 RFM 평가 경로 보완 | 검토안 |
| 0.9.2 | 2026-12-09 | 6대 공정, ODD·온톨로지 범위 및 KPI 성과 증거 정합화 | 검토안 |
| 0.9.3 | 2026-12-10 | 장시간 연속처리·DB 관측 요구사항, Aging·Migration 리허설 인수 시나리오 추가 (플랫폼 구현 검증 반영) | 검토안 |
| 0.9.4 | 2026-12-10 | 학생 수집자(Student Operator) 역할 추가, 1차년도 학생 6명 운영 전제 명시 | 검토안 |
| 0.9.5 | 2026-12-11 | 실로봇 연결 시험 준비 반영: 현장 기록 점검·원본 보관·업로드 재실행·업로드 후 정정 요구사항(FR-ING-014~017), Episode 상태 전이를 처리 상태와 품질 상태로 분리, 실로봇 첫 수집 인수 시나리오(AC-PIL-001) | 검토안 |
| 0.9.6 | 2026-12-11 | 시스템 핵심으로 CoC 구간(결정 시점 → 구간)과 PARC Judge를 추가했다: 구간 설명·덮은 비율(FR-ING-018), LeRobot Frame별 CoC 라벨(FR-REL-009), PARC·참여기업·공개 RFM 공통 판정(FR-RFM-004~010), 인수 시나리오 AC-E2E-007, 용어, 미결항목 TBC-009~011 | 검토안 |
| 0.9.7 | 2026-12-11 | NVIDIA AlpaSim closed loop 벤치마킹: 평가 Loop를 교체 가능한 모듈과 교환 값으로 구성하고 지문으로 고정(FR-RFM-011), CoC 보상(FR-RFM-012), 판정 대상 시뮬레이션 프로토콜 일치(FR-RFM-005 보강) | 검토안 |
| 0.9.8 | 2026-12-11 | 녹화 중 실시간 모니터링(FR-ING-019): 로봇 Topic 주기·지연·끊김·안전 신호·기록 용량을 대시보드 Live 화면에 표시. Episode 목록에 CoC 라벨 진행 표시(FR-ING-018 보강) | 검토안 |
| 0.9.9 | 2026-12-12 | 실로봇 없이 시뮬레이션에서 XR(Meta Quest) 원격조작하고 실로봇과 같은 데이터 경로로 저장(FR-ING-020), 원격조작 제어 지연(NFR-PERF-008), 미결항목 TBC-012 | 검토안 |
| 0.9.10 | 2026-12-12 | Episode 신호 요약으로 업로드한 기록의 Topic 주기·시각 지연·관절 추종·안전 신호를 CoC 구간과 같은 시간축에서 확인(FR-ING-021), 녹화 중 Topic 주기 추이(FR-ING-019 보완) | 검토안 |
| 0.9.11 | 2026-12-13 | 판정 신뢰성 보강(플랫폼 정밀 검토 반영): 결측을 성공으로 채우지 않고 안전 Gate는 coverage와 무관(FR-RFM-007·008), 학습·평가 누설을 원천 뿌리로 검사하고 계보 미해결은 판정 불가(FR-RFM-005), 필수 Split 묶음은 설정으로 끌 수 없음(FR-REL-004), 행동 명령 내용·시계 품질 QC(FR-QC-004), QC 결과 화면(FR-QC-005), 시간축 원점(FR-ING-018·021), 예약 경로(FR-ING-004), 묶음 label 비노출(FR-CAT-003), 구현 상태와 검증 상태 분리(9.2) | 검토안 |
| 0.9.12 | 2026-12-14 | 추가 개선 검토 반영: 원천 뿌리를 확정하지 못한 계보(순환·깊이 초과·누락·다른 Project)는 Dataset 후보·사전검사에서 거부(FR-REL-004), Parent는 같은 Project만·볼 수 없는 계보 ID 비노출(FR-CAT-006), 학습 Manifest hash로 확인하지 못한 미세조정 모델은 PASS 불가·Open-loop 입력 Release hash 고정(FR-RFM-005), 명령 내용 전수 검사·검사 방식 표시·채널 타입 혼재 FAIL·SIM 시계 면제는 시뮬레이션 출처만·기록 시각 역행 검사(FR-QC-004), Export 값 float32 유한성(FR-REL-007), 짧은 안전 신호 보존·표본 시각 추종 오차(FR-ING-021), 시뮬레이션 시계 이동 원점 = Episode 공통 축(FR-ING-018), 미결 TBC-013 | 검토안 |
| 0.9.13 | 2026-12-14 | Git·SRS·SDP 추가점검 반영: 비유한 값에 저장 형식(float32) 범위를 넘는 값을 포함(FR-QC-004), 보관 원본 재검사 실패 Episode는 원본에서 수리하고 새 검사를 통과하기 전까지 재시도로 격리를 풀지 않으며 학습·인정시간에서 제외, 보관 복사 전 저장 예약 공간 확인(FR-ING-015) | 검토안 |
| 0.9.14 | 2026-12-14 | 현재 Git 검증 반영: Rollout ID 유일성(FR-RFM-007), 바이트가 고정된 원문이 볼 수 없는 Episode를 가리키면 제공하지 않음(FR-CAT-003), 신호 요약은 성공한 처리 시도의 결과만 게시(FR-ING-021), 관절 이름·상태 값도 명령 내용과 같은 검사 범위(FR-QC-004) | 검토안 |
| 0.9.15 | 2026-12-14 | 최종 Git 검증 반영: 신호 요약은 입력 기록과 출력 객체를 함께 고정하고, 고정 기록이 없거나 입력이 바뀐 요약은 보여 주지 않으며 상태·사유를 표시(FR-ING-021), 표본으로만 검사한 명령은 행동 라벨로 보지 않음(FR-QC-004), 계보 확인은 승인 Release 기록의 기대 hash로만 인정하고 순위·비교는 고정 Release 분할 평가만(FR-RFM-005), 실패 구간 시각의 범위 검사(FR-RFM-010) | 검토안 |
| 0.9.16 | 2026-12-15 | CoC를 물리적 인과 설명 구조(원인 변수 → 물리 기전 → 결과)로 정의하고 Causal Reasoning을 연구 방법론으로 요구사항화: 인과 주장 수준(관찰·개입·반사실) 구분, 같은 물체·같은 초기 상태에서 파지력·접촉 위치·접근 속도를 하나씩 바꿔 변형·손상을 비교하는 반사실 실험 묶음, 균형 검사·반복·시편 관리, 효과 추정과 MDE–실로봇 인과 일치도(4.9 FR-CAU-001~011), 인수 시나리오 AC-E2E-008, 미결항목 TBC-014·015 | 검토안 |
| 0.9.17 | 2026-12-15 | 같은 랜에서 대시보드·MCAP Viewer 열람(FR-ADM-008): 공용 암호와 HTTPS 게이트웨이, 저장소는 서명 URL만 통과, 서명 URL·Viewer 주소는 접속 경로(이 PC/랜)에 맞춤. 로봇 기준정보 code를 `cloid-v1` → `Cloid-1`로 변경(같은 로봇 ID, 저장된 원본 Manifest는 그대로). 개발 모드 대시보드는 탭에서 고른 가명을 유지 | 검토안 |
| 0.9.18 | 2026-12-15 | 대시보드에서 기록 저장(FR-ING-022): 수집 PC로 복사된 기록 목록, 수집자·결과·CoC 이벤트 설정과 Save 버튼, 같은 접수 절차(원본 보관 SHA-256 → 현장 점검 → 등록 → 업로드 → QC)와 진행 표시 | 검토안 |
| 0.9.19 | 2026-12-15 | 저장한 Episode의 ODD 자동 분류(FR-ONT-008): 9개 차원·속성별 IN/BOUNDARY/OUT/UNRESOLVED와 사유·근거, 승인 한계가 없거나 기록으로 알 수 없는 값은 UNRESOLVED, 초안 ODD Definition 기준 결과는 잠정 표시. 원본의 NAS 보관과 저장 설정(FR-ING-023): 보관 위치·최소 여유 공간·ODD 결과 보관을 설정 파일과 대시보드에서 관리, NAS 미장착·쓰기 불가·공간 부족이면 저장 거부, ODD 결과를 원본 옆에 보관. 통합 검토 R2 반영(FR-ING-022): 저장 요청 식별자·시도 번호, 서버 확인 전 완료 결과 보관·재보고와 중복 실행 금지, 같은 설정 재시도 시 설정 파일 유지·수집자 불일치 거부, 요청자·실행 계정 분리 | 검토안 |
| 0.9.20 | 2026-12-15 | 기록 저장 접수 원장(FR-ING-022, 통합 검토 R2-04): 수집 PC 에이전트·저장 요청·상태 변화를 DB에 영속 보관(API 재시작에도 유지), 수집 PC 여러 대를 고정 식별자로 구분(같은 폴더 이름도 분리, 다른 사용자의 에이전트 식별자 사용 거부), 기록당 진행 중 요청 하나·완료 하나, 끝난 결과 변경 금지, 완료는 같은 Project의 실제 Episode만 | 검토안 |
| 0.9.21 | 2026-12-17 | 최신 Git 통합 검증 R4 반영: 저장 위임은 저장 요청 하나를 Episode 하나·제출 Manifest hash에 묶고 실행 기한·현재 수집 역할을 확인, 완료 보고 확인을 반영·중복·모르는 요청·결과 불일치로 구분하고 받지 않은 보고는 확인 필요로 남김, 요청 실행 전 상태 기록(FR-ING-022). NAS 루트는 추측하지 않고 네트워크 파일시스템·지정 원본만 인정, 설정 변경 요청·결과를 원장에 보관(FR-ING-023). ODD 안전 신호를 Stream별로 판정해 합치고 Checksum 대기 포함, 기다려도 끝나지 않으면 잠정 결과(FR-ONT-008). 평가 계보 확인 불일치는 판정 불가(FR-RFM-005). 등록·정정·수집 PC 검사의 같은 Event 규칙(FR-ING-017). 교외 접속: 단일 도메인 443, OIDC·OTP, 관리 경로 비공개, 접속 기록 보관, 업로드 확장자 제한(FR-ADM-009, NFR-SEC-011~014), 미결 TBC-016 | 검토안 |
| 0.9.22 | 2026-12-17 | R5 검토 반영: CoC 구간 안정 식별자(event_uid·caused_by_uid, 명시 null 거부, 식별자 승계 규칙, FR-ING-017), 긴 MCAP 재생 프레임 전체 범위·메모리(FR-ING-018), LeRobot 구간·Event 표 식별자와 coc-uid-v1 해시(FR-REL-009). 저장 재시도 승계의 공통 정책·완료 결과 디스크 확정(FR-ING-022), NAS 지정 원본 필수·쓰기 시점 재확인·ODD 잠정 유지(FR-ING-023), 시편 Lot 일치(FR-CAU-004), Release 뒤 새 Trial 연결 금지(FR-CAU-010) | 검토안 |
| 0.9.23 | 2026-12-17 | R5 P2 후속: 첫 위임 등록의 Event 구간·설명 대조, 완료 확인의 저장 결과 정규 해시·다른 Episode 보고 구분, 기한 없는 실행 중 요청 만료(FR-ING-022), 신호 요약 실패 Stream의 안전 신호 판정 불가(FR-ONT-008) | 검토안 |
| 0.9.24 | 2026-12-17 | R5 P2 후속 2: 이어 올릴 이전 시도 선택(FR-ING-022), 감사 근거 삭제의 전용 권한·사유·최소 보존 기한·삭제 기록(NFR-SEC-008) | 검토안 |
| 0.9.25 | 2026-12-17 | 확인 필요 저장 보고의 화면 검토·확인 기록·수집 PC 반영(FR-ING-022) | 검토안 |
| 0.9.28 | 2026-12-17 | 수집 당시 ODD 판정은 처리 경계에서 시스템이 기록(FR-ODD 계열, R8) | 검토안 |
| 0.9.27 | 2026-12-17 | R7 검토·N01~N03: 일반 등록의 서버 멱등 키(FR-ING-016), 위임 Save의 저장 로그인 업로드·NEW/이어받기 Manifest(FR-ING-022) | 검토안 |
| 0.9.26 | 2026-12-17 | R6 검토 반영: 위임 Save의 매 발급 재검사·서버 결정 Episode·수집 PC 결과 복구·이력 가시성(FR-ING-022), ODD 보관 NAS 고정(FR-ING-023), 변환 규칙 변경 시 새 Release(FR-REL-009), SIM 공통 원점(FR-CAT-004), 시편 사용 동시 기록(FR-CAU-006), 앱 DB 로그인 전환·원장 일괄 삭제 차단(NFR-SEC-008) | 검토안 |
| 0.9.29 | 2026-12-18 | 센서 Calibration 정합: 센서 보정 Version 등록·불변·중지와 보정 파일 SHA-256 보관(FR-ING-024), 한 Stream에 여러 센서 연결·Profile Topic 기반 자동 연결(FR-ING-025), 연결된 모든 센서의 보정 판정(FR-QC-003 보강, FR-QC-009), 새 보정으로 기존 Episode 재연결(FR-QC-010), 보정 만료 감시(NFR-MNT-009) | 검토안 |
| 0.9.30 | 2026-12-20 | 원격조작 기록 제어와 학습 연계: 기록·일시 정지·정지·저장·버리기, 작업 단계 표시, 보조자 화면(FR-ING-026), 시뮬레이션 기록의 Save data 접수(FR-ING-020 보강), 저장 기록의 Isaac Sim 재생·Isaac Lab 증강(FR-MDE-009), Release 기반 파인튜닝 실행과 제외 구간(FR-RFM-013) | 검토안 |
| 0.9.31 | 2026-12-20 | R13 검토 반영: 일시 정지·정지 즉시 입력 차단과 단계 이름·기록 구간 경계(FR-ING-026), 재생·증강 파생 Episode의 CoC 시각 상속과 완료 근거(FR-MDE-009), 제외 Frame 가중치 0(FR-RFM-013), 재생·증강 참조의 삭제 계보(FR-ADM-007) | 검토안 |
| 0.9.32 | 2026-12-20 | R14 검토 반영: 다시 시작 뒤 놓기→다시 쥐기 전 정지 유지와 설정한 제어 주기 전부의 기록 경계(FR-ING-026), 재시도한 실행은 자기 출력만 완료 근거, 조건 값 비교는 수 그대로(큰 정수 보존)(FR-MDE-009) | 검토안 |
| 0.9.33 | 2026-12-20 | 재생·증강 실행별 출력 원장: 계획한 실행(변형·시드·반복)마다 출력 하나, 실행 신원 하나에 출력 하나, 연결 기록은 고치지 않음(FR-MDE-009), 파생 출력마다 만든 실행 신원 보관(FR-MDE-005) | 검토안 |
| 0.9.34 | 2026-12-21 | R15 검토 반영: Manifest 시각 범위의 µs 바깥쪽 표현과 정수 ns 비교(FR-ING-004, 30·60 Hz 기록 포장), 재생·증강 출력의 실행 대응을 추측하지 않음과 파생 Episode 표시의 접근 권한(FR-MDE-009) | 검토안 |
| 0.9.35 | 2026-12-21 | R16 검토 반영: 재생·증강 출력의 명시 실행 신원 충돌 거절·입력 순서 무관, 업로드 실패한 출력은 연결하지 않음, 원본 기록 내려받기의 크기·SHA-256 확인, 실행마다 분리한 작업 폴더와 실행 기록, Job 응답 전체의 접근 권한 투영(FR-MDE-009, NFR-SEC-004), 제어 주기 시각의 정수 ns 누적(FR-ING-026) | 검토안 |
| 0.9.36 | 2026-12-21 | R17 검토 반영: 재생·증강 반복마다 고유 파생 출력, 실행기가 모델링하는 조건만 요청 화면에 제시, 관절 추종 지표와 작업 결과의 분리(작업 판정 없으면 결과 미상)(FR-MDE-009), 지표의 측정 범위·대상 기록(FR-MDE-005), 오류 응답의 근거 사실까지 조회 권한으로 투영(NFR-SEC-004) | 검토안 |
| 0.9.37 | 2026-12-21 | 실제 학습기 연결(P1-C): 학습기가 제외 Frame을 표본으로 쓰지 않고 행동 묶음이 제외 구간을 넘지 않으며, 소비 표본 중 제외 Frame 수와 평가 지표 범위(개루프 행동 오차 ≠ 작업 결과)를 기록(FR-RFM-013) | 검토안 |
| 0.9.38 | 2026-12-21 | R18 검토 반영: 실행기 설정을 등록(API)과 실행(Worker)이 공유, 평가 Split은 고정된 실행 조건으로만 같은 Release에서 준비(test 제외, 없으면 실행 전 실패), 평가 상태(완료·미실행·무효)와 유효 측정 수, 측정 없는 평가를 0 오차로 보고 금지(FR-RFM-013), 저장된 실패·상태 사유와 이력의 권한 투영(NFR-SEC-004) | 검토안 |
| 0.9.39 | 2026-12-21 | R18 남은 사항: 체크포인트를 재로딩에 필요한 파일 전체의 결정적 묶음 하나(묶음 hash)로 등록하고 평가는 묶음을 검사해 새 프로세스에서 불러 예측(FR-RFM-005·013), 평가 Split에도 같은 CoC 제외 규칙 적용(FR-RFM-013), 재생 실행기 능력은 플랫폼이 선언하고 화면이 사용, 재시도 시도의 파생 출력은 원천 사건 id가 달라야 함(FR-MDE-009) | 검토안 |
| 0.9.40 | 2026-12-22 | R19·R20 검토 반영: TRAIN은 train Split만, JUDGE 예측은 같은 체크포인트 artifact·Release·Split의 성공한 EVAL이 만든 것만, Model Card가 검토한 체크포인트 artifact와 판정 대상이 hash와 artifact 둘 다 같아야 하고 실행 입력은 불변 산출물 원장 행으로 읽음(FR-RFM-005), 평가 CoC 근거의 값·기준 분류·중복·가중치 손상은 무효, 비유한 기울기·가중치는 저장 전 정지, 실패·취소 시도의 진단 보존(FR-RFM-013), 기록 기반 시나리오의 원본 접근 정책(NFR-SEC-004), 손 속도 승인값과 URDF 속도 선언 검사(FR-ING-020) | 검토안 |
| 0.9.41 | 2026-12-22 | 내부 점검 IR1 반영(외부 검토가 아닌 저장소 안 코드·구조·대시보드 점검): 실패한 시도의 재시도 간격과 첫 QC 실패의 재예약 명령(FR-ING-011), 일부 거부가 섞인 요청에서도 허용된 반출의 감사 기록 보존(FR-ADM-003), Project 정책은 소유기관 관리자만·Archive와 보존 보고는 소유기관 범위(FR-ADM-006), 서명 URL 경로는 객체 내려받기·올리기만 통과(FR-ADM-008·009), 실행 설정 검사·철회된 Release의 대기 실행 차단·회수된 시도의 실행기 중단·산출물 이름 검사(FR-RFM-013), MDE Job 임대 만료 한도(FR-MDE-009). 새 요구사항 ID는 없다 — 기존 요구사항의 문장을 보완 | 검토안 |
| 0.9.42 | 2026-12-22 | 내부 점검 IR1 후속: 로그인을 거쳐도 열려던 화면 주소(Episode 바로가기·범위·구역) 유지(FR-ADM-001). 그 밖의 후속(대시보드 스크립트 분리, 상태 표시 통일, 운영 명령 모듈 분리 등)은 요구사항을 바꾸지 않아 SDP 6.23.1에만 적는다 | 검토안 |
| 0.9.43 | 2026-12-22 | Episode 속성의 세 종류를 구분(FR-QC-011 신설): 근거(무엇을 어떻게 기록했고 그대로임을 어떻게 아는가 — 사실), 품질 판정(QC), 운영 조건(ODD). 한 문서(`rdf-episode-attributes/1`)에서 따로 주고, 화면도 종류마다 따로 보여 준다. ODD 속성이 QC 결과를 바탕으로 할 때는 다시 적지 않고 가리킨다. 함께: 카메라 재생용 프레임을 카메라 주기(30 fps)로(FR-ING-021), 수집 PC 제어 화면에서 녹화 시작·단계 표시·정지·저장·NAS 보관과 등록 전 CoC 구간 편집(FR-ING-022). |
| 0.9.44 | 2026-12-22 | v0.9.43 후속: stamp를 채우지 않는 Topic의 Profile 선언과 시간 정렬 판정(FR-QC-002), 대시보드에서 등록된 Episode의 CoC 구간 정정(FR-ING-017), 짧은 기록의 재생 프레임을 빼지 않음(FR-ING-021) | 검토안 |
| 0.9.45 | 2026-12-22 | 수집 PC 녹화 화면의 손실 방지와 확인: 녹화 중 기록 상태·저장 공간 표시, 나오지 않는 Topic 경고, 저장 때 손실 검사, 필수 Topic이 빠진 녹화는 자동으로 넘기지 않음(FR-ING-022) | 검토안 |
| 0.9.46 | 2026-12-22 | 아키텍처·SRS·SDP 기준 대조 반영: 수집 PC 녹화 화면의 보관 폴더 설정도 NAS 규칙을 따름(FR-ING-023). 그 밖의 대조 결과는 요구사항을 바꾸지 않아 SDP 6.24.4에 적는다 | 검토안 |
| 1.0 | TBC | 컨소시엄 Use Case, KPI, 보안등급 반영 | 기준선 예정 |

### 0.2 요구사항 표기 규칙

| 구분 | 접두어 | 예시 |
|---|---|---|
| 기능 요구사항 | FR | FR-ING-001 |
| 데이터 요구사항 | DR | DR-EPI-001 |
| 외부 인터페이스 | IF | IF-MDE-001 |
| 비기능 요구사항 | NFR | NFR-PERF-001 |
| 업무 규칙 | BR | BR-REL-001 |
| 인수 기준 | AC | AC-E2E-001 |

우선순위는 `Must`, `Should`, `Could`로 관리하며, `Must` 미충족 항목은 해당 Release의 인수를
제한합니다. 각 요구사항의 검증 방법은 `시험`, `분석`, `검사`, `시연` 중 하나 이상을 사용합니다.

---

## 1. 개요

### 1.1 시스템 목적

시스템은 실환경 로봇, 학생 Teleoperation, 모빌테크 Digital Twin, MDE 및 RFM 기관에서 발생하는
멀티모달 데이터를 Episode 단위로 수집·검증·검색·재생하고, Edge Case를 추출·승인·재현·생성하여
버전화된 RFM Dataset으로 제공해야 합니다.

### 1.2 범위

**포함 범위**

- ROS 2/MCAP, 영상, 시계열 센서, Digital Twin Asset, MDE Ground Truth 수집
- Object Storage와 PostgreSQL 기반 데이터 카탈로그
- Episode 중심 영상·센서 동기 재생 Portal
- Manufacturing Ontology 및 데이터 제약조건 관리
- 규칙·희소성·상태전이·모델 불확실성·Sim-to-Real Gap 기반 Edge Case 후보 추출
- 학생 1차 검수, 전문가 승인, 반려 및 재검수 Workflow
- 확정 Edge Case의 MDE Replay, 조건 변형, 합성 Episode 생성
- LeRobotDataset 계열 Dataset Release와 RFM 평가 연계
- 기관별 접근통제, 감사, 반출승인, 계보 및 버전 관리

**제외 범위**

- RFM 자체의 범용 사전학습 모델 개발
- 제조기업의 MES·PLM·ERP 전체 기능 대체
- 원본 제조데이터의 임의 공개 또는 소유권 이전
- MDE가 사용하지 않는 범용 CAD 저작·편집 기능
- 로봇 Safety PLC나 비상정지 장치의 기능 대체

### 1.3 용어

| 용어 | 정의 |
|---|---|
| Episode | 하나의 Task 시도에 포함된 관측·상태·행동·이벤트·결과의 시간 동기화 단위 |
| MDE | 로봇 접촉에 의한 물체·표면의 변형·복원·누적상태를 재현하고 Ground Truth를 생성하는 엔진 |
| Edge Case | 빈도가 낮거나 위험도가 높고, 모델 실패·불확실성·Domain Gap을 유발하는 조건 또는 상태전이 |
| Scenario Version | Asset, Material, 환경, Task, 로봇, Sensor, Random Seed의 고정된 조합 |
| Dataset Release | 승인된 Episode 집합, Schema, Split, Manifest, Checksum을 동결한 학습·평가 배포 단위 |
| Ground Truth | Simulation 또는 실측·검수로 확정한 상태, 접촉, 변형, 성공·실패 등의 기준값 |
| Provenance | 데이터의 원천, 변환, 승인, 생성, 학습 사용 이력을 추적하는 계보 정보 |
| ODD | 로봇 기능이 의도대로 작동해야 하는 환경·작업·물성·설비·운영 조건의 범위 |
| CoC 구간 | Chain-of-Causation. Episode 안에서 로봇이 무엇을 왜 했는지를 유형·시작·끝·설명으로 적은 시간 구간. ROS Topic과 같은 시간축이다. 유형은 작업 단계·실패·안전·회복·데이터 이상·제외로 나뉜다 |
| 결정 시점 | 길이가 없는(50 ms 미만) 이벤트. 구간으로 바꿔야 할 라벨 작업으로 본다 |
| 인과 설명 구조 | CoC 구간 하나를 "원인 변수(로봇이 정한 조건: 파지력·접촉 위치·접근 속도 등) → 물리 기전(접촉·하중·응력·미끄러짐) → 결과(변형·손상·성공·실패)"로 적은 것. 구간 사이에는 "앞 구간의 결과가 다음 구간의 원인"이라는 연결을 둔다 |
| 인과 주장 수준 | 관찰(L1: 기록에서 함께 나타남), 개입(L2: 한 변수를 정해서 바꾼 실험), 반사실(L3: 같은 물체·같은 초기 상태에서 "그 변수만 달랐다면"). Pearl의 인과 사다리를 따른다 |
| 반사실 실험 묶음 | Counterfactual Set. 같은 물체 규격과 같은 초기 상태에서 기준 조건 하나와, 원인 변수를 한 번에 하나씩만 바꾼 조건들로 이루어진 Episode 묶음 |
| 균형 검사 | 바꾸지 않은 변수와 초기 상태가 설정값이 아니라 측정값으로 허용오차 안에 있는지 확인하는 검사. 통과한 Trial만 비교에 쓴다 |
| Benchmark Card | 모델 비교의 기준. RELEASED Dataset Version의 Test Split, CoC 내용 해시, 시나리오, 평가 프로토콜, Judge 버전을 묶어 고정한다 |
| PARC Judge | CoC 구간 단위로 RFM을 판정하는 평가기. 계약·안전 Gate, 참조 기반 판정, 사람 보정으로 구성된다 |

### 1.4 참조 기준

- [대표 프로젝트 페이지](index.md)
- [기술 상세](technical.md)
- [LeRobotDataset v3](https://huggingface.co/docs/lerobot/lerobot-dataset-v3)
- [MCAP ROS 2 가이드](https://mcap.dev/guides/getting-started/ros-2)
- [W3C SHACL](https://www.w3.org/TR/shacl/)
- [NVIDIA Isaac Sim](https://docs.isaacsim.omniverse.nvidia.com/latest/)

---

## 2. 시스템 개요

### 2.1 시스템 컨텍스트

```mermaid
flowchart LR
    REAL["실제 로봇·Sensor"] --> ING["Ingest & QC"]
    TELE["학생 Teleoperation"] --> ING
    DT["모빌테크 Digital Twin·Asset"] --> ING
    MDE["한성대 MDE·Physics GT"] --> ING
    ING --> OBJ["S3 Object Storage"]
    ING --> META["PostgreSQL Metadata DB"]
    META --> EDGE["Ontology·Edge Case Engine"]
    OBJ --> EDGE
    EDGE --> REVIEW["학생 검수·전문가 승인"]
    REVIEW --> GEN["MDE Replay·Perturbation"]
    GEN --> RELEASE["Dataset Release"]
    RELEASE --> RFM["RFM 학습·평가"]
    RFM -. "실패·불확실성" .-> EDGE
    PORTAL["Web Portal·OpenAPI"] --- ING
    PORTAL --- META
    PORTAL --- EDGE
    PORTAL --- RELEASE
```

### 2.2 사용자 역할

| 역할 | 주요 권한 |
|---|---|
| Platform Administrator | 전역 설정, 기관·사용자·정책 관리, 장애 대응 |
| Organization Administrator | 소속기관 사용자, Namespace, 반출승인 관리 |
| Data Engineer | 수집 Connector, Schema, 변환·품질 Job 운영 |
| MDE Engineer | Material·Scenario·Engine 버전 및 생성 Job 관리 |
| Student Operator | 배정된 수집 세션에서 Tele-op 수집, Episode 등록·제출, 실패·중단 시도 기록, 본인 진행 조회 |
| Student Reviewer | 할당 Episode 재생, 후보 태깅, 1차 확인·반려 요청 (본인 수집 Episode는 배정 제외) |
| Expert Reviewer | Edge Case 최종 승인, 병합, 재현 요청, 품질 판정 |
| RFM Engineer | Dataset 조회·승인본 Export, 모델 평가결과 등록 |
| Auditor/Viewer | 허용된 Metadata·Report 열람, 감사증적 조회 |

### 2.3 설계 원칙

1. **원본 불변** — 수집된 Raw Object는 덮어쓰지 않는다.
2. **Episode 중심** — 폴더가 아니라 Episode ID가 검색·검수·학습의 기준이다.
3. **Metadata와 Payload 분리** — 대용량 영상·MCAP·Parquet은 Object Storage, 관계와 상태는 DB에 둔다.
4. **재현 가능성** — Asset·Material·Scenario·Model·Schema·Seed 버전을 모두 고정한다.
5. **사람이 최종 승인** — 자동 탐지 결과는 후보이며 전문가 승인 전 확정 데이터로 사용하지 않는다.
6. **기관 격리** — 소유기관과 데이터 등급에 따라 열람·다운로드·생성을 분리한다.
7. **표준 우선** — REST/OpenAPI, S3, ROS 2/MCAP, Parquet, MP4, USD, LeRobotDataset을 우선 사용한다.

### 2.4 전제 및 제약

- HSU-PAC은 개발·검증 Seed Platform이며, Production 규모는 컨소시엄 인프라 확정 후 산정한다.
- 대상 로봇·센서·Use Case·초기 저장용량은 `TBC`이다.
- 제조사 원본 데이터의 외부 반출·공개는 소유기관 승인 없이는 금지한다.
- 학생 교육 데이터와 과제 Dataset 생산 데이터는 사용자·품질·비용·승인 흐름을 구분한다.
- 1차년도 학생 유급 참여자는 6명(3개 조 × 2명)이며, 한 학생이 Student Operator와 Student Reviewer 역할을 함께 가진다. 교차검수 배정과 유효시간 산정은 이 인원을 기준으로 한다(SDP 5.3).
- 안전제어는 로봇 제어기와 현장 안전시스템이 담당하고 Portal은 이를 대체하지 않는다.

---

## 3. 목표 아키텍처와 기준 기술

### 3.1 논리 계층

| 계층 | 책임 | 기준 기술 |
|---|---|---|
| Data Source | 실물·Teleoperation·Simulation·Asset 생성 | ROS 2, MCAP, Isaac Sim, MDE, USD |
| Ingest | 등록, Upload URL, Manifest, Checksum, 변환 Job | FastAPI, Worker Queue |
| Storage | 대용량 Payload·Metadata·검색 Index | S3 호환 Storage, PostgreSQL, pgvector |
| Intelligence | Ontology 검증, 후보 탐지, Score, 유사검색 | Rule Engine, SHACL, ML Inference |
| Application | 검색, Timeline 재생, 검수, 생성, Release | Web Portal, REST/OpenAPI |
| MLOps | 학습·평가 Run과 Model 계보 | MLflow 또는 동등 기능 |
| Operations | 인증, 감사, 관측성, Backup | OIDC, RBAC, Metrics, Log, Trace |

### 3.2 데이터 배치 원칙

| 데이터 | 저장 위치 | DB 저장 내용 |
|---|---|---|
| MP4·RGB-D·Image | Object Storage | URI, Codec, FPS, 시간범위, Checksum |
| ROS Bag·MCAP | Object Storage | URI, Topic 목록, 시작·종료, Checksum |
| Joint·Action·F/T·Tactile | Parquet/Object Storage | Schema, 단위, Sampling Rate, Row Range |
| USD·GLB·Texture | Object Storage | Asset ID, Version, Semantic, License |
| Episode·Event·Edge Case | PostgreSQL | 관계, 상태, 점수, 승인, 계보 |
| 유사검색 Embedding | pgvector | Model Version, 차원, 대상 ID, Vector |
| Model·Checkpoint | Object Storage/Registry | Run, Dataset Release, Metric, Artifact URI |

---

### 3.3 한성대 CLOiD Pilot 데이터 흐름

한성대는 CLOiD 작업을 Episode 단위로 수집하고 MDE에서 재현·증강한다. Foxglove에서 MCAP의 영상, 로봇 상태 및 이벤트를 같은 시간축으로 검수한다. 승인된 Episode를 LeRobot Dataset으로 변환한 뒤 여러 RFM을 동일 과제로 평가하고, 실패 사례를 다음 수집과 증강 조건에 반영한다.

![한성대 CLOiD 데이터 생산 및 RFM 검증 아키텍처](hsu-cloid-architecture.svg)

| 적용 요구사항 | Pilot 인수 조건 |
|---|---|
| FR-ING · FR-QC · FR-CAT | Episode별 MCAP과 Manifest를 등록하고 Checksum을 확인한다. 관측과 실제 제어 명령을 별도 Topic으로 보존하며, 명령이 누락된 실측 Episode를 관측 전용으로 표시한다. Foxglove 재생에서 필수 Topic과 시간 정렬을 확인한다. |
| FR-ONT · FR-EDGE · FR-MDE | 작업 결과, 데이터 QC, ODD 구간 판정과 안전 검토를 각각 기록한다. 파생 Episode에는 새 ID를 부여하고 원본 ID, 생성 조건, 물성·시나리오 버전과 Seed를 연결한다. |
| FR-REL · FR-RFM | Release에 변환 버전, Episode 인덱스 매핑과 Split을 기록한다. 원본과 파생본은 같은 Split에 배정한다. 평가 결과는 모델·체크포인트·Release·평가 프로토콜·실행 환경·실패 Episode에서 추적할 수 있어야 한다. |

### 3.4 6대 대표공정과 성과 증거 계약

한성대는 토트 박스 이송, 토트 박스 적층, 비전 불량검사, 포장 마감, Bin Picking, Kitting의 공정 트윈을 연계·검증한다. 공정군–Task–Subtask를 버전으로 관리하며 30개 세부 Task까지 확장하는 공통 규약을 사용한다. 첫해 트윈 2개에서 2차 누계 4개, 3차 누계 6개로 확대하고 최종 버전을 동결·이관한다. 대표 작업 1~2개에 대해 물성 보정, 실패 재현, 복구 데이터 생성 및 실물 재검증을 심화 수행한다. CLOiD는 Pilot 실측 경로이며 공정별 로봇·도구의 적용성은 Task 승인 시 확인한다.

| 연계 요구사항 | 필요한 검증 근거 |
|---|---|
| FR-ING · FR-QC · FR-ONT | 공정·Task·Cell·로봇·Asset 버전과 MCAP 해시·Topic·시간구간을 연결한다. 작업 결과, 관측 이벤트, 데이터 QC, ODD 판정, 안전 검토를 별개 값으로 저장한다. |
| FR-MDE · FR-REL | Geometry와 Physics Profile의 대응, 원본–파생 계보 및 Checkpoint를 보존한다. 동일 계보 그룹의 Split 일치와 LeRobot 인덱스 역추적을 확인한다. |
| FR-RFM · 인수 기준 | 공통 프로토콜의 모델·체크포인트·Release·비교군·시도·실패 증거를 연결한다. Sim·HILS·실물 결과는 환경별로 조회할 수 있어야 한다. |
| 과제 성과 증거 | 검수 완료와 통과, 기준·미학습 성공과 유지율, 적격 실로봇 채널시간을 구분한다. 공식 보고에는 승인한 시험 범위, 분자·분모, 계산 버전, 집계 기준일과 증거 링크를 기록한다. |

## 4. 기능 요구사항

### 4.1 데이터 수집·등록

| ID | 요구사항 | 우선순위 | 검증 |
|---|---|---:|---|
| FR-ING-001 | 시스템은 모든 수집 시도에 전역 고유 `episode_id`를 발급해야 한다. | Must | 시험 |
| FR-ING-002 | Client는 Episode Metadata를 먼저 등록하고 Payload용 제한시간 Upload URL을 받아야 한다. | Must | 시험 |
| FR-ING-003 | 시스템은 MP4, MCAP, Parquet, JSON, USD/GLB와 승인된 확장자를 수집해야 한다. | Must | 시험 |
| FR-ING-004 | 수집 단위는 `manifest.json`을 포함하고 Schema Version을 명시해야 한다. Payload 경로는 정본 Manifest 경로(`manifest.json`)와 겹칠 수 없다. Manifest의 시작·종료 시각은 기록 데이터의 시간 범위를 빠짐없이 덮도록 µs 단위로 바깥쪽으로 표현하고(시작은 내림, 종료는 올림), 기록 길이와 Event 구간은 정수 ns로 비교한다(선언 범위를 1 ns라도 넘는 Event는 거절). | Must | 검사 |
| FR-ING-005 | 시스템은 업로드 완료 시 파일별 크기와 SHA-256 Checksum을 검증해야 한다. | Must | 시험 |
| FR-ING-006 | 중복 Checksum 또는 동일 Source Event ID가 입력되면 중복 후보로 표시해야 한다. | Must | 시험 |
| FR-ING-007 | 수집 실패 시 완료된 Object를 삭제하지 않고 재개 가능한 상태로 보존해야 한다. | Should | 시험 |
| FR-ING-008 | 로봇·Sensor·Calibration·Task·Scenario의 미등록 Version 참조를 거부하거나 격리해야 한다. | Must | 시험 |
| FR-ING-009 | 시스템은 Real, Teleoperation, MDE, Isaac Sim, Generated Source를 구분해야 한다. | Must | 검사 |
| FR-ING-010 | 수집 완료 후 QC·Thumbnail·Preview·Parquet 변환 Job을 비동기로 실행해야 한다. | Must | 시연 |
| FR-ING-011 | 실패한 Job은 원인·재시도 횟수·최종 상태를 기록해야 한다. 실패한 시도의 자동 재시도는 간격을 두고 다시 대기시켜야 한다(지연 없이 연달아 재시도해 실패 한도를 다 쓰지 않는다). 처음 올린 Episode의 QC가 재시도를 다 쓰고 멈춘 경우에도 DB를 직접 고치지 않고 다시 예약하는 운영 명령이 있어야 한다. | Must | 검사 |
| FR-ING-012 | 관리자는 Source별 동시 Upload와 Job 우선순위를 설정할 수 있어야 한다. | Should | 시험 |
| FR-ING-014 | 수집 현장에서는 기록 중에 Task Profile 필수 Topic의 수신 주기, `header.stamp` 지연, 끊김과 안전 상태(비상정지·모터)를 업로드 전에 확인할 수 있어야 한다. 점검은 기록과 로봇 제어에 개입하지 않아야 한다. | Should | 시연 |
| FR-ING-015 | 실측 원본은 플랫폼 업로드와 별도로 원본 보관소에 복사하고, SHA-256 대조 결과를 남겨야 한다. 이미 보관된 기록 파일은 덮어쓰지 않아야 한다. 복사 전에 사본 크기만큼의 저장 예약 공간을 확인하고, 부족하면 아무것도 쓰지 않고 거부한다. 보관 원본의 재검사가 실패한 Episode는 격리하며, 원본에서 수리하고 새 검사 기록이 PASS가 될 때까지 재시도로 격리를 풀거나 학습 판정·인정시간에 넣지 않는다. | Must | 시험 |
| FR-ING-016 | 같은 수집 단위의 등록·업로드를 다시 실행하면 새 Episode나 중복 Object를 만들지 않아야 한다. 미완료면 이어서 올리고, 완료됐으면 기존 Episode와 상태를 알려야 한다. 로컬 실행 기록(Receipt)을 잃어도 같아야 하므로 서버가 등록 요청의 멱등 키(등록자·Project 범위)와 제출 Manifest hash로 판단하고, 같은 키에 다른 본문은 거부한다. | Must | 시험 |
| FR-ING-017 | 업로드 후 수집자가 입력한 결과·Event의 정정은 원본 Episode를 덮어쓰지 않아야 하며, 정정 사유·작업자·이전 값을 남겨야 한다. 다른 시도를 올린 경우처럼 정정으로 바로잡을 수 없으면 권한자의 Soft Delete(FR-ADM-007) 후 새 Episode로 등록한다. 등록·정정·수집 PC의 사전 검사는 같은 Event 규칙(정수 필드는 JSON 정수만, 인과 수치 유한, 원인 구간 연결)을 써서 같은 입력에 같은 판정을 내려야 한다. 각 구간은 Episode 안에서 유일한 안정 식별자(event_uid)를 가져야 하며, 원인 연결은 식별자(caused_by_uid) 또는 목록 번호로 줄 수 있다(둘 다 주면 같은 구간). 식별자를 명시적 null로 보내면 거부한다. 정정이 식별자를 다시 보내면 그 구간의 식별자는 유지되고, 식별자 없는 입력은 내용·원인 관계가 기존 구간 하나와만 일치할 때 그 식별자를 이어받는다. 다른 Episode의 같은 식별자는 같은 구간을 뜻하지 않는다. 권한자는 대시보드의 Episode 상세에서 수집자 구간의 종류·경계·설명을 고치고 구간을 나누거나 합칠 수 있어야 하며, 이 화면도 같은 정정 규칙(사유 필수, 이전 값 보존, 배포된 Episode 불가)을 따른다. | Should | 시험 |
| FR-ING-018 | Event는 시작·끝 시각과 설명(최대 2000자)을 가진 CoC 구간으로 저장해야 한다. 시스템은 Episode마다 구간이 기록을 덮은 비율, 빈 구간, 결정 시점, 실패·안전·데이터 이상 구간을 시간축에 표시해야 한다. 데이터 이상 구간은 덮은 비율 계산에서 뺀다. 설명도 정정(FR-ING-017) 대상이다. 구간에서 원본 기록으로 이동할 때는 그 Stream의 시계 기준을 쓴다: 시뮬레이션 시계는 그 Episode의 시뮬레이션 시계 기록 전체 중 가장 이른 첫 log_time이 원점이고(FR-ING-021 공통 시간축과 같음, 선택한 기록 자신의 시작이 아님), 실행 일시(wall clock)로 계산하지 않는다. 서로 다른 시뮬레이터 실행의 시계 대응은 TBC-013. 응답은 사용한 시각 기준을 밝혀야 한다. 재생용 대표 프레임은 MCAP 요약(Summary)이 없는 긴 기록에서도 전체 시간 범위를 덮어야 하며, 전체 메시지를 메모리에 정렬해 담지 않아야 한다. 이미 만든 파생 프레임은 자동으로 다시 만들지 않는다. | Must | 시연 |
| FR-ING-019 | 시스템은 녹화 중인 로봇의 수집 Profile Topic별 수신 주기(기대 대비), header.stamp 지연 p95, 마지막 수신 시각, E-STOP·모터 상태, 기록 폴더 크기·증가 속도·남은 공간을 2초 간격으로 대시보드에 표시해야 한다. 10초 넘게 상태가 오지 않으면 끊김으로 표시한다. 로봇 쪽 점검은 Topic 구독만 하고(읽기 전용), 로봇에 네트워크·계정 설정을 추가하지 않는다. 상태는 프로젝트의 수집 역할만 보내고 구성원만 본다. | Should | 시연 |
| FR-ING-020 | 실로봇이 없을 때 조작자는 XR 기기(Meta Quest)로 시뮬레이션 로봇을 실시간 원격조작할 수 있어야 한다. 시스템은 그 기록을 실로봇과 같은 수집 Profile의 관측·명령 Topic(같은 타입·주기)으로 저장하고, 실로봇과 같은 접수·보관·QC·Release 경로로 처리해야 한다. 시뮬레이션 기록은 source_type ISAAC_SIM, 시뮬레이션 시계, 시나리오 Version으로 구분하고 원격조작 세션 정보(기기, 지연, 설정 Hash)를 함께 보관한다. 원격조작은 deadman(누르는 동안만 동작), 입력 끊김 시 정지 유지, 정지 버튼 잠금, 관절 한계·속도 제한을 지켜야 하고, 시뮬레이션 시계가 없는 환경(실로봇)에서는 시작하지 않아야 한다. 시뮬레이션 기록도 대시보드 Save data(접수 에이전트)로 올릴 수 있어야 하며, 세션 파일이 있으면 시뮬레이션 시계·시작 시각·시나리오로 접수한다. 손 명령은 승인한 손 관절 속도(로봇 모델의 속도 한계가 더 작으면 그 값) 이하로 내고, 로봇 모델(URDF)에 적힌 속도가 0·음수·비유한이면 승인값으로 대체하지 않고 시작을 거절한다(값이 없을 때만 승인값). | Should | 시연 |
| FR-ING-021 | 시스템은 업로드·검증된 ROS 기록마다 Topic별 주기와 시각 지연, 관절 상태와 명령, 안전 신호를 기록 시작 기준 시간 구간으로 요약해야 한다. 사용자는 Episode 상세에서 이를 CoC 구간과 같은 시간축으로 보고, 주기 저하·끊김·시각 지연·E-STOP 구간과 관절 추종 오차가 큰 시각으로 이동할 수 있어야 한다. 요약의 열람 권한은 원본 Stream·Preview와 같고, 기존 Episode는 다시 만들 수 있어야 한다. 요약은 성공으로 완료된 처리 시도가 채택한 결과(객체 Version·hash)만 보여 주며, 회수·실패한 시도의 결과를 게시하지 않는다. 요약은 검증된 입력 기록(Version·hash)에서만 만들고 입력과 출력의 Version·hash를 함께 기록한다. 고정 기록이 없는 이전 요약, 만든 뒤 입력이 바뀐 요약은 보여 주지 않고 상태(확인됨·미확인·없음·오류)와 사유를 표시하며, 확인되지 않은 Episode만 골라 다시 만들 수 있어야 한다. 요약은 기록마다 원점(첫 log_time, 정밀도 손실 없는 정수 문자열)과 Episode 시간축 위치를 보존해야 하고, 시작이 다른 기록을 0에 겹쳐 그리지 않는다. 추종 오차는 상태 표본마다 그 시각에 유효한 최근 명령(유지 허용 시간 이내)과 비교해 계산하고, 자료가 없는 시각은 빈칸으로 둔다(0으로 채우지 않음). 구간 요약 값끼리 뺀 근사를 쓸 때는 화면에 근사임을 표시한다. 안전 신호는 구간 안의 짧은 발생(구간 내 한 번이라도 발생)과 값이 바뀐 시각을 잃지 않아야 한다. Episode 상세의 카메라 재생은 카메라가 기록한 주기(30 fps까지)로 보여야 하며, 기록이 길어 프레임 간격을 넓힌 경우 화면의 프레임 수로 알 수 있어야 한다. 간격을 넓힐 필요가 없는 길이의 기록에서는 재생용 프레임을 하나도 빼지 않아야 한다. | Should | 시연 |
| FR-ING-022 | 수집 역할은 대시보드에서 수집 PC로 복사된 기록을 골라 설정(수집자 가명, 결과, CoC 이벤트 구간)을 입력하고 저장할 수 있어야 한다. 로봇·Task는 수집 Profile 값으로 고정해 보여 주고, 저장은 명령줄과 같은 접수 절차(원본 보관과 SHA-256 대조 → 현장 점검 → 등록 → 업로드 → 플랫폼 Checksum·QC)를 Save를 누른 사람의 이름으로 수행하며, 단계별 진행·실패 사유를 보여 주고 실패한 기록은 지우지 않고 다시 시도할 수 있어야 한다. 복사 중이거나 MCAP이 여럿인 폴더는 저장할 수 없다. 저장 기능은 로봇에 명령을 보내지 않는다. 저장 요청마다 식별자와 시도 번호를 두고, 수집 PC는 끝난 결과(완료·실패)를 서버가 그 요청·상태를 받았다고 확인할 때까지 디스크에 보관해 다시 보고해야 하며(응답 유실·재시작 포함), 이미 처리한 요청을 다시 실행하지 않아야 한다. 같은 설정의 재시도는 기록 설정 파일을 다시 쓰지 않고, 중단된 업로드의 Manifest와 수집자가 다르면 거부한다. 요청자와 실행한 수집 PC 계정을 따로 기록하며, 사람별 인증(OIDC)에서는 서버가 위임을 확인해야 한다. 수집 PC 에이전트·저장 요청·상태 변화는 DB 원장에 남겨 API가 다시 시작해도 유지하고, 수집 PC는 고정 식별자로 구분해(처음 등록한 사용자만 그 식별자로 보고) 같은 이름의 기록이 섞이지 않아야 한다. 한 기록에 진행 중인 요청은 하나, 완료는 하나이며, 끝난 요청의 결과는 바꿀 수 없고 완료는 같은 Project의 실제 Episode를 가리켜야 한다. 위임은 저장 요청 하나를 처음 등록한 Episode 하나와 제출 Manifest hash에 같은 트랜잭션에서 묶고, 이후 조회·업로드·완료는 그 Episode에만 허용해야 한다(같은 Manifest의 재등록은 같은 Episode 실행 기록(Receipt), 다른 Manifest는 거부, 새 시도는 앞 시도가 같은 설정으로 묶은 Episode만 이어받음). 위임은 실행 기한(진행 보고로 연장) 안에서, 실행 계정과 요청자가 지금도 수집 역할일 때만 유효하다. 서버의 완료 확인은 반영·이미 같은 결과·모르는 요청·다른 결과로 저장됨을 구분해 실제 저장 상태와 함께 돌려주고, 수집 PC는 반영 확인만 지우며 나머지는 확인 필요로 남겨 대시보드에 보여야 한다. 수집 PC는 요청을 실행하기 전에 그 사실을 디스크에 기록하고, 기록하지 못하면 실행하지 않는다. 저장 원장의 요청·상태 기록은 관리자 보존 정리 절차 밖에서 지울 수 없다. 새 시도(attempt)는 같은 기록의 바로 앞 시도가 같은 설정으로 Episode에 결합한 경우에만 그 Episode를 이어받으며, 그 전에 요청자(앞 시도의 요청자·Episode 수집자와 같은 사람)·소유기관·Project·열람 권한·Soft Delete 여부·진행 중인 Checksum 검증을 공통 정책으로 확인하고, 통과하지 못하면 거부(감사 기록)한다. 수집 PC는 끝난 결과와 그 결과를 지우는 전이를 디스크에 먼저 확정한 뒤에만 반영하고, 기록에 실패하면 서버 확인을 받아도 결과를 지우지 않는다. 첫 위임 등록은 Save에서 정한 Event의 유형·시작·끝·설명까지 Manifest와 비교해야 한다. 완료 확인은 저장된 결과의 정규 해시(상태와 Episode)를 함께 돌려주고, 같은 상태라도 다른 Episode로 끝난 보고는 결과 불일치로 구분한다. 실행 기한이 없는 실행 중 요청은 만료로 본다. 이전 시도가 Episode를 만든 뒤 실패했으면 사용자는 Save 때 어느 시도를 이어 올릴지, 또는 새 Episode로 할지 고를 수 있어야 하고, 고른 시도가 이어 올릴 수 없으면 새로 등록하지 않고 거부해야 한다. 서버가 받지 않은 끝난 저장 보고는 권한 있는 사람이 화면에서 수집 PC 결과와 서버 결과를 비교하고 사유와 함께 확인 완료로 닫을 수 있어야 하며, 그 기록은 남아야 하고 수집 PC는 확인된 항목만 목록에서 빼야 한다. 이미 결합된 요청을 다시 실행해도 쓰기 URL을 줄 때마다 그 Episode의 지금 열람 권한·삭제 여부·수집 역할·진행 중 Checksum을 다시 확인하고, 업로드가 끝난 Episode에는 쓰기 URL 없이 실행 기록(Receipt)만 준다. 위임 업로드는 서버가 정한 Episode(새로·이어서·고른 시도)를 기준으로 하며 다른 Episode의 로컬 업로드 상태를 쓰지 않는다. 수집 PC는 끝난 결과를 서버에 보내기 전에 디스크에 확정하고, 기록 폴더를 정리하기 전에 결과(Episode·NAS 위치)를 확정해 재시작 뒤에도 같은 결과로 마무리하거나 이어 올릴 Episode를 알려야 한다. 저장 결과 해시가 없는 완료 확인은 반영으로 보지 않는다. 이어 올리기 선택지와 저장 이력은 보는 사람이 요청했고 지금 열람할 수 있는 Episode 정보만 보여야 한다. 끝난 요청의 Episode 결합은 비어 있던 경우에도 새로 정할 수 없다. 수집 PC의 로봇 제어 화면은 녹화 시작, 작업 단계(CoC 구간) 표시, 정지, 결과 저장, NAS 보관·등록을 단추로 제공할 수 있다. 이 기능은 Topic을 받아 적기만 하고 로봇에 명령을 보내지 않으며, 로봇의 파일을 지우지 않는다. 등록 전에는 CoC 구간(단계·경계·메모)을 고칠 수 있고 구간은 기록 전체를 빈틈없이 덮어야 한다. 등록된 뒤에는 수집 PC의 사본을 읽기 전용으로 둔다. 수집 PC의 녹화 화면은 녹화 중 기록이 계속 쓰이는지와 로봇 저장 공간을 보여 주고, 계속 나와야 하는 Topic이 나오지 않으면 바로 알려야 한다. 저장할 때 메시지 시각으로 빠진 구간을 검사해 결과를 녹화와 함께 남겨야 하며, 필수 Topic이 빠진 녹화는 자동으로 넘기지 않는다. | Should | 시험 |
| FR-ING-023 | 수집 PC의 원본 보관은 NAS에 해야 한다. 보관 위치(NAS 루트 안의 폴더), 최소 여유 공간, ODD 결과 보관 여부는 수집 PC의 설정 파일로 관리하고 대시보드에 NAS 장착·쓰기 가능·여유 공간과 함께 보여 준다. 데이터 엔지니어·관리자는 대시보드에서 보관 폴더·최소 여유 공간·ODD 보관 여부를 바꿀 수 있으나, 수집 PC가 그 폴더가 NAS 루트 안에 있고 쓰기 가능한지 확인한 뒤에만 적용하고 이전 설정 파일을 남겨야 한다. NAS 루트 자체는 웹에서 바꿀 수 없다. NAS가 장착되지 않았거나 쓰기 불가·여유 공간 부족이면 저장을 거부하고 사유를 보여야 하며, 수집 PC 로컬 디스크로 대신 저장하지 않는다. 설정 변경은 변경 전·후 값과 함께 감사 이력에 남긴다. NAS 루트는 추측하지 않고 처음 설정할 때 명시해야 하며, 그 마운트가 네트워크 파일시스템(CIFS·NFS 등)이고 지정한 원본(공유 경로)과 같을 때만 NAS로 인정한다(로컬 디스크는 명시적 예외 설정이 있을 때만). 설정 변경 요청과 수집 PC의 적용·거부 결과는 DB에 남긴다. NAS 모드에서는 지정 원본(공유 경로)이 필수이며, 그 OS에서 마운트 원본을 확인할 수 없으면 정상으로 보지 않는다. 지정 원본은 원본 복사 전·보관 완료 표시(SHA-256 목록) 전·ODD 결과 쓰기 전에 다시 확인하고, 달라졌으면 저장을 중단한다. NAS에 보관하는 ODD 결과는 서버의 잠정 판정(승인 전 Definition 등)을 유지한다. 나중에 쓰는 ODD 결과는 원본을 보관한 NAS(마운트 지점·공유)와 같은지, 쓸 위치가 그 마운트 안인지 확인한 뒤에만 쓴다. 수집 PC의 녹화 화면에서 보관 폴더를 바꾸는 설정 화면도 같은 규칙을 따른다: 네트워크 마운트 안의 폴더만 받고, 이전 설정 파일과 바뀐 값(이전·이후)을 수집 PC에 남긴다. | Should | 시험 |
| FR-ING-024 | 센서는 보정(Calibration) Version 단위로 등록해야 한다. 등록된 보정 Version의 Modality·모델·보정 Version·유효기한은 바꿀 수 없고, 바꿔야 하면 새 보정 Version을 등록한다. 등록은 플랫폼 관리자만 하고 감사 Log에 남긴다. 보정 결과 파일(카메라 내부 Parameter 등)을 함께 올리면 서버가 SHA-256을 계산해 변경 불가로 보관하고 내려받을 수 있게 한다. 같은 Version에 다른 파일을 붙이는 요청은 거부한다. 쓰지 않을 보정 Version은 사유를 남겨 중지(RETIRED)할 수 있고, 중지된 Version은 다시 활성으로 되돌릴 수 없으며 새 Episode의 참조로 받지 않는다. 등록 화면은 센서별 보정 이력·만료 상태와 시뮬레이션 시나리오 목록(읽기 전용)을 보여 준다. | Must | 시험 |
| FR-ING-025 | 한 Stream(예: 여러 Topic을 담은 ROS 기록)은 여러 센서 보정 Version을 참조할 수 있어야 한다. 수집 Profile의 센서마다 기록 Topic(하나 이상)을 두고, 기록에 그 Topic이 있으면 패키징 단계에서 자동으로 연결한다. 수집 PC의 저장은 등록된 최신 활성 보정 Version으로 연결한다. 등록 시 미등록·중지 보정 Version 참조는 거부한다(FR-ING-008). 시뮬레이션·생성 Source와 Profile과 다른 로봇의 기록은 자동 연결하지 않는다. | Must | 시험 |
| FR-ING-026 | 원격조작 기록은 조작자나 보조자가 시작·일시 정지·다시·정지하고, 정지 뒤 저장(결과·메모) 또는 버리기를 고를 수 있어야 한다. 기록 시작 전에는 쓰지 않고, 일시 정지 동안에는 로봇 입력을 무시하되 Topic은 계속 기록하며 그 구간을 CoC 제외(IDLE) 구간으로 남긴다. 조작자는 기록 중 작업 단계를 표시할 수 있고 단계 표시는 CoC stage 구간이 된다. 버린 기록은 지우지 않고 접수 대상에서 뺀다. 저장이 끝난 기록만 접수 대상(받은 편지함)에 보인다. 보조자 화면은 기록 명령만 받고 손 입력은 받지 않는다. 일시 정지·정지는 그 순간 이전 입력을 버려 바로 멈추고(정지 잠금은 유지), 다시 시작한 뒤에는 조작자가 손을 놓았다가 다시 쥐어야 그 손의 팔·손가락이 움직인다(쥔 채 이어진 입력으로는 움직이지 않는다). 단계 이름은 수집 Profile의 Event 어휘 안이어야 하며(기록 전에 거부), 저장한 CoC 구간은 설정한 제어 주기와 관계없이 실제 기록 범위를 넘지 않아야 한다. 주기 시각은 정수 ns로 계산해 긴 기록(예: 500 Hz)에서도 주기 간격이 어긋나지 않아야 하고, 명령 Topic의 기록 주기는 수집 Profile에 선언한 주기를 따른다. 저장 메모는 세션 정보로 남긴다. | Should | 시험 |

### 4.2 품질검사·시간 동기화

| ID | 요구사항 | 우선순위 | 검증 |
|---|---|---:|---|
| FR-QC-001 | 필수 Stream 존재 여부를 Task Profile 기준으로 검사해야 한다. | Must | 시험 |
| FR-QC-002 | 영상·센서 Timestamp의 단조 증가, Gap, 중복, Drift를 검사해야 한다. 보내는 쪽이 메시지 시각(stamp)을 채우지 않는 Topic은 Task Profile에 그렇게 선언할 수 있어야 하며, 선언된 Topic의 stamp가 모두 비어 있으면 경고하지 않고 기록 시각을 시간축으로 썼다고 결과에 남겨야 한다. 선언된 Topic에 stamp가 하나라도 있으면 다른 Topic과 같은 기준으로 판정한다. | Must | 시험 |
| FR-QC-003 | 단위·좌표계·Sampling Rate·Calibration Version을 검사해야 한다. Calibration은 Stream에 연결된 모든 센서 보정 Version을 대상으로 한다(FR-QC-009). | Must | 시험 |
| FR-QC-004 | NaN, Infinity, 물리범위 이탈 및 비정상 고정값을 검출해야 한다. 행동 명령은 Topic 존재와 내용 유효(빈 명령·중복 이름·이름과 값 수 불일치·비유한 값·Profile 범위)를 구분해 기록하고, 내용이 무효이면 행동 라벨이 있는 것으로 보지 않는다. 명령 내용은 모든 메시지를 검사하고(처리 상한을 넘을 때만 표본 검사), 결과에 내용 상태(VALID·SAMPLED_VALID·INVALID·PARTIAL·UNCHECKED), 검사 방식(전수·표본), 검사 비율, 첫 위반 시각을 남긴다. 한 Topic에 타입이 다른 채널이 섞이면 FAIL로 기록하고 첫 타입으로 해석하지 않는다. 비유한 값에는 저장 형식(float32) 범위를 넘는 값도 포함한다. 처리 상한을 넘어 표본으로만 검사한 명령은 행동 라벨이 있는 것으로 보지 않고 경고(WARNING)로 판정한다. 관절 이름·상태 값·명령 관절 이름도 명령 내용과 같은 범위(전수, 처리 상한을 넘을 때만 표본)로 검사하며, 전수 검사 표시는 모든 내용·이름 검사가 전수일 때만 한다. 기록된 시계 품질이 나쁘거나 offset이 Profile 허용치를 넘으면 FAIL, 의미를 알 수 없으면 WARN으로 기록한다(외부 동기 측정을 대신하지 않는다). 시뮬레이션 시계 선언은 시뮬레이션 출처에서만 동기 검사에서 면제하고 면제 사실과 근거를 결과에 남긴다. 실측·원격조작·HIL 출처가 시뮬레이션 시계를 선언하면 FAIL이다. 시뮬레이션 출처는 기록 시각(log_time)의 역행(녹화기 시계 reset)을 따로 검사한다. 같은 값 반복은 정상이다. | Must | 시험 |
| FR-QC-005 | QC 결과는 Rule ID, 결과, 측정값, 임계값, 증거 URI로 기록해야 한다. Episode 상세 화면은 규칙별 결과를 글자로(색만이 아니라) 보여주고, 결과가 없으면 '미실행'으로 표시해야 한다(PASS로 보이지 않음). 증거 URI는 권한 확인 없이 바로 열지 않는다. | Must | 검사 |
| FR-QC-006 | QC 상태는 `PENDING/VALID/WARNING/REJECTED`로 관리해야 한다. | Must | 시험 |
| FR-QC-007 | QC Rule과 임계값은 Version으로 관리되고 과거 결과의 적용 Version을 보존해야 한다. | Must | 검사 |
| FR-QC-008 | 권한 보유자는 사유를 남기고 WARNING을 승인할 수 있으나 REJECTED를 직접 VALID로 변경할 수 없어야 한다. | Must | 시험 |
| FR-QC-009 | 보정 검사는 Stream에 연결된 센서마다 판정하고 하나의 결과로 합쳐야 한다. 수집일이 보정 유효기한을 지났으면 FAIL, 보정 전(`uncalibrated` 표시) 센서는 WARN으로 하고, 결과에 센서별 판정과 해당 센서 목록을 남긴다. 연결된 센서가 없으면 Task Profile이 보정을 요구한 Modality만 WARN으로 한다. | Must | 시험 |
| FR-QC-010 | 새 보정 Version이 등록되면 관리자는 기존 Episode의 센서 연결을 그 센서의 최신 활성 보정 Version(기존보다 나중에 등록된 것)으로 옮길 수 있어야 한다. 기본은 미리보기이고, 적용은 Stream별 감사 Log를 남기며 다시 실행해도 바뀌는 것이 없어야 한다. 옮긴 뒤 QC를 다시 실행해 판정을 갱신한다. 카메라·렌즈·장착이 바뀐 뒤의 보정으로 이전 기록을 옮기지 않는다. | Should | 시험 |
| FR-QC-011 | Episode의 속성은 세 종류로 구분해 제공해야 한다. **근거(Evidence)**는 무엇을 어떻게 기록했고 그것이 그대로임을 어떻게 아는가이다(출처, 시각, Manifest·Stream hash, 수집 근거 고정 상태). 사실만 담고 판정을 담지 않는다. **품질 판정(QC)**은 Rule별 결과와 종합 품질이다. **운영 조건(ODD)**은 차원별 속성값과 `IN/BOUNDARY/OUT/UNRESOLVED` 판정이다. API는 세 종류를 한 문서(`rdf-episode-attributes/1`)의 따로 된 부분으로 주고, Episode 상세 화면은 종류마다 탭을 따로 두고 머리말에 종류와 뜻을 적는다. ODD 속성이 QC 결과·CoC 구간·신호 표본을 바탕으로 할 때는 바탕의 종류(`QC/COC/SIGNAL/REFERENCE`)를 적고, QC 측정값을 ODD 쪽에 다시 싣지 않는다. 수집 근거의 `FROZEN`은 고정됐다는 뜻이며 품질 판정으로 보이게 해서는 안 된다. | Must | 시험 |

### 4.3 카탈로그·검색·재생

| ID | 요구사항 | 우선순위 | 검증 |
|---|---|---:|---|
| FR-CAT-001 | Project, 기관, Cell, Robot, Task, Source, 성공 여부, 날짜로 Episode를 검색해야 한다. | Must | 시험 |
| FR-CAT-002 | Asset, Material, Scenario, Edge Type, Review 상태, Score 범위로 복합 검색해야 한다. | Must | 시험 |
| FR-CAT-003 | 검색 결과는 권한이 없는 Episode의 존재·Metadata·Thumbnail을 노출하지 않아야 한다. Dataset Version의 Split 묶음 상세(작업자 가명·원천·Episode ID)는 호출자가 모든 멤버를 볼 수 있을 때만 응답하고, 아니면 묶음 수만 준다. Episode 정본 Manifest처럼 바이트가 고정된 원문이 호출자가 볼 수 없는 Episode를 가리키면 원문을 제공하지 않으며, 거부 응답·감사 기록에 그 ID를 적지 않는다. | Must | 보안시험 |
| FR-CAT-004 | Episode 상세에서 다중 영상과 시계열을 하나의 Timeline으로 탐색해야 한다. 시뮬레이션 시계 기록은 Stream들의 가장 이른 시작(0 포함)을 공통 원점으로 하고, 시작을 모르면 원점을 만들어 내지 않는다. | Must | 시연 |
| FR-CAT-005 | Event와 Edge Case 구간을 Timeline Marker로 표시해야 한다. | Must | 시연 |
| FR-CAT-006 | 원본·파생·생성 Episode 간 Parent/Child 계보를 표시해야 한다. Parent는 같은 Project의 Episode만 지정할 수 있다. 사용자가 볼 수 없는 Episode의 ID는 상세·목록·Dataset 묶음·Release Manifest 열람으로 노출하지 않는다(가려진 사실만 표시). | Must | 시연 |
| FR-CAT-007 | 승인된 사용자는 Metadata와 Annotation을 CSV/JSON으로 내보낼 수 있어야 한다. | Should | 시험 |
| FR-CAT-008 | 사용자는 자연어·Tag·Embedding 기반 유사 Episode 검색을 수행할 수 있어야 한다. | Could | 시연 |

### 4.4 Ontology와 의미 검증

| ID | 요구사항 | 우선순위 | 검증 |
|---|---|---:|---|
| FR-ONT-001 | Asset, Process, Task, State, Material, Failure, Recovery 용어를 전역 ID로 관리해야 한다. | Must | 검사 |
| FR-ONT-002 | 용어의 한·영 명칭, 정의, 상위개념, 동의어, 폐기 상태를 관리해야 한다. | Must | 시험 |
| FR-ONT-003 | Ontology Term과 Relation 변경은 Version과 변경 사유를 보존해야 한다. | Must | 검사 |
| FR-ONT-004 | Episode·Event·Edge Case는 승인된 Ontology Term을 참조해야 한다. | Must | 시험 |
| FR-ONT-005 | 필수 속성·허용 관계·금지 상태전이를 기계 검증 가능한 Rule로 관리해야 한다. | Must | 시험 |
| FR-ONT-006 | Rule 위반 결과를 Episode QC 및 Edge Case Evidence와 연결해야 한다. | Must | 시연 |
| FR-ONT-007 | RDF/JSON-LD 등 교환 형식 Export를 지원해야 한다. | Should | 시험 |
| FR-ONT-008 | 시스템은 저장된 Episode를 ODD 9개 차원의 속성별로 자동 분류해 `IN/BOUNDARY/OUT/UNRESOLVED/NOT_APPLICABLE`과 사유·근거(QC Rule, Topic, CoC 이벤트, 신호 요약)를 보여야 한다. 차원·전체 판정은 가장 나쁜 값(OUT → UNRESOLVED → BOUNDARY → IN)으로 정한다. 승인된 한계가 있는 값만 IN/OUT으로 판정하고, 승인 한계가 없거나 기록으로 알 수 없는 값(컵 물성, 조명, Cell 자세, 작업 구역, 파지력 한계 등)은 UNRESOLVED로 두며 사유를 적는다. E-STOP 작동·모터 꺼짐은 BOUNDARY로 표시한다. ODD Definition이 승인·Freeze되기 전의 결과는 잠정(provisional)으로 표시하고, Checksum·QC·Preview 처리 중이면 그 사실을 보여야 한다. 같은 안전 Topic이 여러 Stream에 있으면 Stream마다 판정해 순서와 무관하게 합치고, 한 Stream의 경보(E-STOP·모터 꺼짐)를 다른 Stream의 정상 값이 덮지 않으며, 읽을 수 없는 Stream이 있으면 UNRESOLVED로 두되 경보 근거는 남긴다. 처리 대기 기한이 지나면 결과를 잠정으로 보관하고 완료로 표시하지 않는다. 분류 결과는 원본 옆에 함께 보관할 수 있어야 한다(FR-ING-023). 분류 결과의 DB 이력·Version 고정은 ODD·SOTIF SRS FR-ODD-004~008을 따른다. 신호 요약을 만들지 못한 Stream이 있으면 안전 신호는 판정 불가로 두고 다른 Stream의 경보 근거는 유지한다. | Should | 시험 |

### 4.5 Edge Case 추출·검수

| ID | 요구사항 | 우선순위 | 검증 |
|---|---|---:|---|
| FR-EDGE-001 | 규칙 위반, 희소 조합, 상태전이 이상, RFM 불확실성, Sim-to-Real Gap을 후보 근거로 사용해야 한다. | Must | 시험 |
| FR-EDGE-002 | 후보는 Episode 내 시작·종료 Timestamp와 Evidence를 가져야 한다. | Must | 검사 |
| FR-EDGE-003 | Score 계산식과 가중치는 Version으로 관리해야 한다. | Must | 검사 |
| FR-EDGE-004 | 동일 시간대·유형의 중복 후보를 병합하되 원 Evidence를 보존해야 한다. | Must | 시험 |
| FR-EDGE-005 | Student Reviewer는 확인, 수정제안, 병합제안, 기각제안을 수행할 수 있어야 한다. | Must | 시험 |
| FR-EDGE-006 | Expert Reviewer만 최종 승인·기각·재현요청을 할 수 있어야 한다. | Must | 권한시험 |
| FR-EDGE-007 | 모든 상태 변경은 Actor, 시각, 이전·이후 상태, 사유를 기록해야 한다. | Must | 검사 |
| FR-EDGE-008 | 승인 Edge Case는 Ontology Tag와 Risk·Rarity·Reproducibility를 가져야 한다. | Must | 검사 |
| FR-EDGE-009 | 모델별 False Positive·False Negative 검수 결과를 탐지기 개선 데이터로 축적해야 한다. | Should | 시연 |
| FR-EDGE-010 | 유사 Edge Case와 기존 Recovery Demonstration을 제시해야 한다. | Should | 시연 |
| FR-EDGE-011 | 탐지 Job은 Detector, Code, Model, Parameter, Input Dataset Version을 기록해야 한다. | Must | 검사 |

### 4.6 MDE 재현·생성

| ID | 요구사항 | 우선순위 | 검증 |
|---|---|---:|---|
| FR-MDE-001 | 승인 Edge Case로부터 재현 가능한 Scenario Package를 생성해야 한다. | Must | 시험 |
| FR-MDE-002 | Package는 Asset, Material, Robot, Sensor, Task, 초기상태, Seed Version을 포함해야 한다. | Must | 검사 |
| FR-MDE-003 | MDE Job은 Queue, 실행, 성공, 실패, 취소, 검수대기 상태를 지원해야 한다. | Must | 시험 |
| FR-MDE-004 | MDE 출력은 접촉력, Contact Patch, 변형량, 잔류상태, 실패 Event Ground Truth를 저장해야 한다. | Must | 검사 |
| FR-MDE-005 | 동일 Version·Seed·실행환경으로 재실행했을 때 허용오차 내 결과를 재현해야 한다. 실행 기록은 지표의 이름·단위와 함께 측정 범위(예: 관절 추종인지 작업 결과인지, 비교한 관절 수)와 목표의 출처(명령 또는 측정 자세)를 남기고, 실행기가 모델링하지 않는 관절을 오차 0으로 세지 않는다. | Must | 시험 |
| FR-MDE-006 | 승인된 Parameter Range 내에서 물성·형상·Pose·속도·Sensor 조건을 변형 생성해야 한다. | Must | 시험 |
| FR-MDE-007 | 생성 Episode는 원본 Edge Case와 Generation Job을 Parent로 연결해야 한다. | Must | 검사 |
| FR-MDE-008 | Physics Ground Truth와 외관 증강 데이터의 Source를 구분해야 한다. | Must | 검사 |
| FR-MDE-009 | 저장된 원격조작 기록(명령 Topic·세션 파일)은 Isaac Sim 트윈에서 다시 재생해 같은 수집 Profile 기록을 만들 수 있어야 하고, 재생 중 물체 위치·마찰·조명·카메라 잡음을 승인 범위에서 무작위화(Isaac Lab)할 수 있어야 한다. 재생·변형마다 원본 Episode를 Parent로 하는 파생 Episode로 등록하고 시드·환경 지문·변형 값을 보관하며 원본의 CoC 단계 구간을 유형과 상대 시각까지 그대로 물려받는다. 재생·증강 Job은 계획한 실행마다 실행 신원·환경 지문과 연결된 파생 Episode(계보·삭제 여부·QC·CoC)가 확인될 때만 완료(검수 승인)될 수 있고, 다시 가져간 실행은 그 실행이 만든 출력만 근거로 쓴다(이전 실행의 출력 연결은 거부). 계획한 실행(변형·시드·반복) 하나에는 출력 하나만 연결되고, 실행 신원 하나는 출력 하나만 가리키며, 연결 기록은 고칠 수 없다. 완료 판정은 보고한 실행의 반복 번호·실행 신원이 연결 기록과 같은지 확인한다. 실행기는 출력마다 그것을 만든 실행이 하나로 정해질 때만 연결하고(정해지지 않으면 아무것도 연결하지 않고 실패), 출력에 적힌 실행 신원(실행 ID·반복 번호·Episode)이 대응한 실행과 하나라도 다르면 연결하지 않으며 대응 결과는 출력 순서와 무관하다. 업로드 완료 확인에서 실패한 출력은 연결하지 않는다. 실행기는 원본 기록을 정본 Manifest의 크기·SHA-256으로 확인해 내려받고, 시도·실행마다 분리한 작업 폴더와 입력 Checksum을 담은 실행 기록을 남겨 이전 실행의 결과를 이번 결과로 쓰지 않는다. Job 응답 전체(결과·실행 기록·사유·이력·오류)의 파생 Episode와 완료 근거는 조회자의 Episode 접근 권한을 따르고(볼 수 없는 근거는 판정을 보여 주지 않음, 삭제된 Episode는 삭제 관리 권한자만), 완료 판정은 투영하지 않은 전체 기록으로 한다. 원본과 같은 조건(정수 1과 1.0, 0과 -0.0처럼 표기만 다른 값 포함)은 증강이 아니며, 큰 정수는 반올림 없이 비교한다. 반복을 포함한 실행마다 고유한 파생 출력(경로·원천 이벤트 ID·실행 ID)을 만들고, 요청 화면은 선택한 실행기가 실제로 모델링하는 조건만 제시하며 모델링하지 않는 조건은 제출 전에 이유와 함께 막는다(서버·실행기도 다시 거절). 재생 지표(관절 추종)는 작업 성공이 아니며, 작업 판정을 하지 않은 파생 Episode의 결과는 미상(UNKNOWN)으로 둔다. 파생 Episode는 원본과 같은 QC·검수·Split 규칙을 거쳐야 학습 Release에 들어간다. 실행기가 모델링하는 조건은 플랫폼이 설정으로 선언하고 화면은 그 선언을 따른다. 같은 Job을 다시 시도해 만든 파생 출력은 원천 사건 id가 이전 시도와 달라야 한다(같으면 중복 캡처로 Release에서 빠진다). 임대가 끝난 MDE Job을 다시 대기시키는 횟수에는 한도가 있어야 하고, 한도에 닿은 Job은 사유와 함께 실패로 닫는다. | Could | 시험 |

### 4.7 Dataset Release·RFM 연계

| ID | 요구사항 | 우선순위 | 검증 |
|---|---|---:|---|
| FR-REL-001 | 승인 사용자는 Query 결과를 Dataset 후보로 저장해야 한다. | Must | 시험 |
| FR-REL-002 | Release 전 QC, 권한, 중복, Split Leakage, 필수 Field를 검사해야 한다. | Must | 시험 |
| FR-REL-003 | Dataset은 Train/Validation/Test Split과 분할 근거를 저장해야 한다. | Must | 검사 |
| FR-REL-004 | 동일 작업자·동일 원천 Episode의 파생물이 서로 다른 Split에 섞이지 않도록 해야 한다. 작업자·원천 묶음은 Split 정책으로 끌 수 없는 필수 제약이다. 이미 저장된 약화 정책도 Release 사전검사에서 실패해야 하며, 공개된 Release는 덮어쓰지 않고 철회·새 버전으로 처리한다. Release Manifest는 멤버마다 원천 뿌리 Episode를 싣는다. 원천 뿌리는 Parent가 없는 Episode에 도달해야 확정된다. 순환·깊이 초과·누락·다른 Project 참조로 확정하지 못한 Episode는 Dataset 후보 생성과 Release 사전검사에서 거부한다. | Must | 시험 |
| FR-REL-005 | Release는 Manifest, Schema, 통계, License, Checksum, Episode 목록을 포함해야 한다. | Must | 검사 |
| FR-REL-006 | Release 후 내용 변경을 금지하고 변경 시 새 Version을 생성해야 한다. | Must | 시험 |
| FR-REL-007 | 표준 Field를 보존한 LeRobotDataset 계열 Export를 지원해야 한다. 관절 값은 저장 형식(float32)으로 바꾼 뒤에도 유한해야 하며, 넘치는 값이 있으면 Export를 실패시킨다. | Must | 시험 |
| FR-REL-008 | 접촉력·변형·물성·Edge Case ID는 확장 Field로 제공해야 한다. | Must | 검사 |
| FR-REL-009 | LeRobot Export는 Frame마다 그 시각의 CoC 구간 번호(빈 구간 표시 포함)를 학습 Field로 제공해야 한다. 구간 표(유형·설명·Frame 범위)와 Episode별 덮은 비율도 함께 제공해야 한다. CoC 내용이 바뀌면 새 Release가 되어야 한다. 구간 표와 전체 Event 표는 구간 식별자(event_uid)와 원인 구간 식별자(caused_by_uid)를 제공해야 하며, 식별자가 있는 CoC의 해시는 식별자·원인 식별자를 포함하는 별도 버전(coc-uid-v1)으로 구분한다. CoC 내용뿐 아니라 변환 규칙(변환기 코드)이 바뀌어도 새 Release가 되어야 한다. | Must | 시험 |
| FR-RFM-001 | Model Evaluation은 Model Version과 Dataset Release Version을 함께 기록해야 한다. | Must | 검사 |
| FR-RFM-002 | 평가결과에서 실패 Episode와 신규 Edge Case 후보를 역추적해야 한다. | Must | 시연 |
| FR-RFM-003 | Metric 정의·계산 Code·Threshold를 Version 관리해야 한다. | Must | 검사 |
| FR-RFM-004 | PARC RFM, 참여기업 RFM, 공개 RFM은 같은 Benchmark Card와 같은 판정 절차로 평가해야 한다. 판정 결과는 Benchmark Card가 같은 것끼리만 비교해야 한다. 공개 RFM은 zero-shot과 미세조정을 구분해야 한다. | Must | 검사 |
| FR-RFM-005 | 평가 대상 모델은 Model Card(체크포인트 SHA-256, 학습 Release와 Episode 목록, 관측·행동 Mapping, 제공기관, License)를 등록해야 한다. 학습 Episode와 시험 Episode가 겹치면(같은 원천·파생 포함) 판정하지 않아야 한다. 겹침은 승인 Release Manifest(hash 확인)에서 얻은 Episode와 원천 뿌리의 합집합으로 검사하고, 사용자가 적은 뿌리를 그대로 믿지 않는다. 뿌리를 다 찾지 못하면 판정하지 않는다. 학습 계보를 제공할 수 없는 외부 모델은 '계보 미상'으로 표시하고 누설 없음으로 보고하지 않는다. 학습 Episode 목록만 있고 Manifest hash로 확인하지 못한 미세조정 모델은 PASS로 판정하지 않는다(INCONCLUSIVE). hash 확인은 승인 Release 기록의 기대 hash와 대조한 경우만 인정하며, 기대 hash 없이 읽은 학습·평가 계보는 판정 경로(명령행·라이브러리)와 무관하게 확인된 것으로 보지 않는다(공개·보고 불가). 모델 간 순위·비교는 고정된 Release 분할에서 평가한 결과만 하고, 분할을 확인할 수 없는 이전 Release나 파일 hash 일치만으로는 순위에 넣지 않는다. Open-loop 평가 입력은 기대 hash로 고정한 Release Split이어야 하며, 파일 목록·파일별 hash·trace가 Manifest와 정확히 같아야 한다. 입력의 성공·충돌 값은 형 변환하지 않는다(문자열 "false"·null은 무효). 시뮬레이션 결과는 과제 환경·판정 규칙(시뮬레이션 프로토콜)이 Benchmark Card와 같아야 판정한다. 시뮬레이션 증거 수준에서 프로토콜 hash는 필수이고, 없거나 다르면 판정하지 않는다. 평가 Release를 기대 hash로 다시 확인한 결과가 Benchmark Card(Release·hash·split·뿌리·평가 Episode 집합)와 다르면 공개만 막지 않고 판정하지 않는다(INVALID). 다시 확인하지 않은 평가는 탐색 평가로 표시한다. 체크포인트 SHA-256은 정책을 다시 불러오는 데 필요한 파일 전체(가중치·설정·전처리·후처리)의 결정적 묶음 hash이고, 평가 실행기는 묶음의 파일 목록·hash를 확인한 뒤 새 프로세스에서 불러 예측한다(변조·목록 밖 파일이면 예측하지 않음). JUDGE가 받는 예측은 판정 대상과 같은 체크포인트 artifact·Release·Split으로 성공한 EVAL이 만든 것이어야 하고(다르면 실행 전 거절), Model Card가 검토한 체크포인트와 판정 대상은 hash와 artifact 식별자가 모두 같아야 한다(같은 바이트의 다른 학습 산출물은 다른 승인). 실행 입력(체크포인트·예측)은 불변 산출물 원장 행과 식별자·위치·hash가 같아야 하고 그 행의 값으로 읽는다. 판정 기록은 예측 생산 실행(시도 포함)을 데이터 계보 확인과 구분해 남긴다. | Must | 시험 |
| FR-RFM-006 | 평가 증거는 Open-loop, Sim closed-loop, HILS, 실로봇 Rollout으로 구분해 기록해야 한다. 서로 다른 증거 수준의 결과를 합산하지 않아야 한다. 실로봇 Rollout은 데이터팩토리 Episode로 수집해 같은 QC를 적용해야 한다. | Must | 검사 |
| FR-RFM-007 | 판정은 CoC 구간 단위로 해야 한다. 내용은 단계 도달, 첫 실패 구간과 유형, 회복 성공, 유형별 행동 오차, 물리 결과(변형 없는 성공·접촉력) 위반 구간이다. CoC 덮은 비율이 기준 미만인 Rollout은 판정하지 않아야 한다. 물리 결과가 기록되지 않았으면 성공이나 실패로 채우지 않고 미측정으로 센다. 성공률·신뢰구간은 측정 표본으로만 계산하고 측정·전체·누락 수를 함께 낸다. 미측정이 있으면 합격으로 판정하지 않는다. 각 Rollout은 비어 있지 않은 고유 ID를 가져야 하며, ID가 없거나 겹치면 판정하지 않는다(같은 관측을 반복해 표본 수를 늘리지 않는다). | Must | 시험 |
| FR-RFM-008 | 안전 구간(비상정지·충돌·개입)이 있는 모델은 다른 점수와 관계없이 합격으로 판정하지 않아야 한다. 안전 검사는 CoC 덮은 비율과 무관하게 모든 Rollout에 먼저 적용한다. 안전 신호를 읽을 수 없는 Rollout이 있으면 판정하지 않는다. | Must | 시험 |
| FR-RFM-009 | 자동 판정은 학생·전문가의 구간 단위 검수와 일치도를 측정해 기준 이상일 때만 단독으로 사용해야 한다. 언어 출력 모델의 추론·행동 일치를 VLM 등 모델로 채점하면 모델 ID·버전·Prompt·Schema를 기록하고 보조 지표로만 써야 한다. | Should | 분석 |
| FR-RFM-010 | 판정 결과(Scorecard)는 PASS·FAIL·INCONCLUSIVE와 신뢰구간, Judge·Rubric 버전, 재현 명령을 포함해야 한다. 실패 구간은 Episode·구간 번호·시각으로 재생과 Edge Case 후보 등록에 연결해야 한다. 구간 시각은 기록 길이 안의 정수 시각이어야 하고, 범위를 벗어난 시각은 판정하지 않으며 재생 화면에서도 임의로 옮기지 않고 경고한다. 참여기업 모델의 결과는 기관 격리 범위에서만 조회해야 한다. | Must | 시연 |
| FR-RFM-011 | Closed-loop 평가는 교체 가능한 모듈(시나리오, 렌더러, 정책, 제어기, 물리·MDE, 외란, 기록기)과 모듈 사이 교환 값(카메라·해상도·fps, 정책 지연, Action Chunk·실행 Step, 제어 주기, Episode 길이, Seed·환경 수)을 구성 파일로 정의해야 한다. 정책을 뺀 구성의 지문을 Benchmark Card에 고정해야 한다. 증거 수준은 제어기·물리 모듈로 정한다. 새 모듈은 등록 후 구성에서 선택한다. 시뮬레이션 기록기는 Rollout마다 CoC 구간을 남겨야 한다. | Must | 시험 |
| FR-RFM-012 | 판정 결과는 CoC 항목별 보상(단계 진행, 과제 성공, 변형 없음, 회복, 실패, 안전)으로도 제공해야 한다. 가중치와 보상 버전은 Benchmark Card에 기록한다. 학습(RL 미세조정·데이터 선별)에 쓰는 것은 학습 저장소의 결정이다. | Could | 검사 |
| FR-RFM-013 | 파인튜닝(TRAIN)은 고정된 Dataset Release를 입력으로 모델 실행 원장에 등록된 실행기로 수행해야 한다. 실행은 Release Version, 실행기 이름·Version, 설정 Hash, 제외한 CoC 구간 유형(예: IDLE·SETUP·E_STOP)을 기록하고(제외한 Frame의 학습 가중치는 0), 결과 체크포인트는 Model Card(SHA-256)로 등록되어 평가(EVAL·JUDGE)로 이어져야 한다. 학습기는 제외 Frame을 학습 표본으로 뽑지 않고, 다음 행동 묶음(action chunk)이 제외 Frame에 닿으면 그 뒤를 손실에서 빼며, 소비한 표본 수와 그중 제외 Frame 수(0이어야 함)·마스크 Hash를 학습 기록에 남겨야 한다. 학습 중 평가 지표는 측정 범위(예: 개루프 행동 오차)를 함께 기록하고 작업 성공률로 표시하지 않는다. 실행기 명령은 등록 시점에 실행 조건(protocol)으로 고정되며 등록과 실행이 같은 설정을 써야 한다. 평가 입력은 그 고정 조건이 정한 같은 Release의 validation Split만 쓰고(test Split은 학습 실행에 주지 않음), 필요한 평가 Split이 없으면 학습 전에 입력 오류로 끝난다. 평가 결과는 상태(완료·미실행·무효)와 유효 측정 수를 함께 기록하고, 측정이 없으면 값을 비워 두며 0 오차로 보고하지 않는다. 평가 Split에도 학습과 같은 CoC 제외 규칙을 그 Split의 구간으로 적용한다(학습 마스크를 재사용하지 않음). TRAIN의 주 Split은 train뿐이다(validation은 보조 평가 입력, test는 쓰지 않음). 평가 근거(CoC 구간 표·Frame 구간 번호·Episode 가중치)는 필드가 있는지뿐 아니라 값(정수·범위), 구간 유형과 기준 분류의 일치, 구간 중복, 가중치의 유한성까지 확인하고, 손상되면 다른 모집단으로 평가하지 않고 무효로 한다(CoC 이전 Release만 제외 규칙 없이 평가하고 그 사유를 기록). 손실이 유한해도 기울기나 학습 뒤 가중치가 비유한이면 저장 전에 멈춘다. 실패·취소된 시도(실행 성공 직후 취소 포함)는 허용된 진단 로그를 시도별로 보존하되 그 체크포인트는 모델로 등록하지 않는다. 실행 요청의 설정 값(시간 한도·판정 매개변수)은 형식과 범위를 검사해 틀리면 대기열에 넣지 않고 거절한다. 대기하는 동안 Release가 철회된 실행은 시작하지 않는다. 다른 Worker가 회수해 간 시도의 실행기는 계속 돌리지 않고 멈춘다. 원장이 받을 수 없는 이름의 산출물은 올리기 전에 실행기 실패로 끝낸다. | Should | 시험 |

### 4.8 관리·감사

| ID | 요구사항 | 우선순위 | 검증 |
|---|---|---:|---|
| FR-ADM-001 | OIDC 기반 사용자 인증과 Role/기관/Project 기반 접근통제를 지원해야 한다. 로그인을 거쳐도 사용자가 열려던 화면 주소(Episode 바로가기와 시각, 범위, 구역)는 유지되어 로그인 뒤 그 화면이 열려야 한다. 되돌리는 주소는 같은 화면의 주소로 한정하고 로그인 응답 값은 주소에 남기지 않는다. | Must | 보안시험 |
| FR-ADM-002 | 데이터마다 소유기관과 `PUBLIC/CONSORTIUM/ORGANIZATION/RESTRICTED` 등급을 가져야 한다. | Must | 시험 |
| FR-ADM-003 | 열람·다운로드·승인·반출·정책변경을 감사 Log로 기록해야 한다. 한 요청 안에서 일부 Stream이 거부되어도, 같은 요청으로 허용된 열람·반출의 감사 기록은 남아야 한다. | Must | 검사 |
| FR-ADM-004 | 감사 Log는 일반 사용자가 수정·삭제할 수 없어야 한다. | Must | 보안시험 |
| FR-ADM-005 | 반출 제한 데이터의 다운로드는 승인 Workflow를 거쳐야 한다. | Must | 시험 |
| FR-ADM-006 | 관리자는 보존·Archive·삭제 정책을 Project별로 설정할 수 있어야 한다. Project 정책(보존·수집·검수)은 Project 소유기관의 관리자 또는 플랫폼 관리자만 바꿀 수 있어야 한다. Archive·복원과 보존 보고의 Episode 항목은 호출자 기관이 소유한 Episode로 한정하고, 다른 기관 소유는 개수만 알린다(Soft Delete·물리삭제와 같은 소유기관 규칙). | Should | 시험 |
| FR-ADM-007 | 삭제는 Soft Delete와 승인된 물리삭제를 구분하고 계보 참조를 검사해야 한다. 계보 참조에는 재생·증강 Package의 원본 기록과 MDE Job이 연결한 파생 Episode도 포함한다. | Must | 시험 |
| FR-ADM-008 | 같은 연구실 랜의 다른 PC에서 대시보드와 MCAP Viewer를 볼 수 있어야 한다. 사람별 인증(OIDC) 전에는 공용 암호와 HTTPS(TLS) 게이트웨이를 앞에 두고, 게이트웨이는 그 PC의 랜 주소에만 열며, 원본·파생 객체는 API가 발급한 서명 URL로만 내려준다(서명 없는 저장소 요청 거부). 서명 URL과 Viewer 주소는 요청이 들어온 경로(이 PC 또는 랜)에서 열리는 주소여야 하고, 이 경로 표시는 권한 판단에 쓰지 않는다. 공용 암호는 사람을 구분하지 못하므로 OIDC 전환(FR-ADM-001) 전까지의 임시 수단이다. 서명 URL 경로는 객체 하나의 내려받기·올리기 요청만 저장소로 넘기고, 서명이 있어도 목록·삭제 등 그 밖의 요청은 거부한다. | Should | 시험 |
| FR-ADM-009 | 교외(학교 밖)에서 대시보드·API에 접속할 수 있어야 한다. 접속은 학교가 승인한 도메인 하나의 HTTPS(443)로만 받고, 사람별 OIDC 로그인과 OTP를 거쳐야 하며 개발용 사용자 헤더 방식은 거부한다. API 문서·지표·인증 서버 관리 화면은 교외에 공개하지 않고, 원본·파생 객체는 서명 URL로만 내려준다. 교외 접속 구성은 랜 접속(FR-ADM-008)과 분리된 별도 구성으로 둔다. 서명 URL 경로는 객체 하나의 내려받기·올리기 요청만 저장소로 넘기고, 서명이 있어도 목록·삭제 등 그 밖의 요청은 거부한다. | Should | 시험 |

### 4.9 CoC 인과 구조와 반사실 실험 (Causal Reasoning 연구 방법론)

CoC(Chain-of-Causation)는 "무엇이 일어났는가"를 적는 라벨에 그치지 않고, **왜 그렇게 되었는가를 물리적으로 설명하는
구조**다. 각 구간은 원인 변수 → 물리 기전 → 결과로 쓰고, 구간 사이의 인과 연결로 Episode 전체의 설명 사슬을 만든다.
이 설명은 기록 하나에서 나온 관찰(L1)일 때는 가설이며, 변수를 정해서 바꾼 실험(L2)과 같은 물체·같은 초기 상태에서
한 변수만 다르게 한 반사실 비교(L3)를 거쳐야 효과로 보고할 수 있다. MDE는 같은 초기 상태와 Seed를 정확히 되돌릴 수
있으므로 반사실 실험을 직접 실행할 수 있고, 실로봇은 같은 규격 물체·허용오차 안의 초기 상태로 개입 실험을 한다.
두 결과의 **효과 방향과 크기가 일치하는지**를 보고하는 것이 MDE의 연구 차별성이다.

| ID | 요구사항 | 우선순위 | 검증 |
|---|---|---:|---|
| FR-CAU-001 | CoC 구간은 선택 Field로 인과 설명을 가져야 한다: 원인 변수(이름·단위·설정값·측정값·측정 Topic), 물리 기전(접촉·하중·응력·미끄러짐 등 유형과 설명), 결과(변형량·손상 등급·성공 여부와 측정 근거). Manifest 등록과 업로드 후 정정(FR-ING-017) 모두에서 같은 Schema로 받아야 한다. | Must | 검사 |
| FR-CAU-002 | 구간 사이의 인과 연결(이 구간의 원인이 된 앞 구간 번호)을 기록할 수 있어야 한다. 같은 Episode 안의 앞선 구간만 가리키고 순환을 거부해야 한다. | Should | 시험 |
| FR-CAU-003 | 인과 주장마다 수준(L1 관찰·L2 개입·L3 반사실)을 기록해야 한다. 단일 Episode의 관찰(L1)은 가설로만 표시하고 효과 크기로 보고하지 않아야 한다. L2·L3 주장은 근거가 된 반사실 실험 묶음과 분석 결과를 가리켜야 한다. | Must | 검사 |
| FR-CAU-004 | 반사실 실험 묶음을 등록할 수 있어야 한다. 묶음은 같은 물체 규격(Asset·SKU·Lot·측정 물성), 같은 초기 상태(물체 Pose·로봇 자세와 허용오차), 기준 조건 하나, 원인 변수를 **한 번에 하나만** 바꾼 조건들(1차 대상: 파지력, 접촉 위치, 접근 속도)과 수준 값을 실행 전에 고정(사전 등록)해야 한다. 각 Episode는 묶음 ID·조건 ID·반복 번호를 가져야 한다. 묶음에 포함하는 Trial의 시편 Lot은 묶음에 고정한 물체 Lot과 같아야 하며, 다르면 포함하지 않고(삭제하지 않음) 이유를 남긴다. | Must | 검사 |
| FR-CAU-005 | 바꾸지 않은 변수와 초기 상태는 설정값이 아니라 측정값으로 허용오차 안인지 검사해야 한다(균형 검사). 벗어난 Trial은 삭제하지 않고 비교에서 제외하며 사유를 기록해야 한다. | Must | 시험 |
| FR-CAU-006 | 조건마다 정해진 반복 수를 채우고, 조건 실행 순서를 무작위(또는 기록된 Block)로 정해야 한다. 비가역 변형 물체(예: 종이컵)는 Trial마다 새 시편을 쓰고, 시편을 다시 쓰면 누적 하중 이력을 기록해야 한다. 시편 ID와 Lot를 Episode에 남겨야 한다. 같은 시편의 이전 사용 횟수는 여러 실험 묶음이 동시에 기록해도 정확해야 한다. | Must | 검사 |
| FR-CAU-007 | 결과는 미리 정한 비교 구간(예: GRASP~HOLD CoC 구간)에서 측정해야 한다: 최대·잔류 변형량, Contact Patch, 측정 접촉력, 미끄러짐, 손상 등급(없음·복원·영구 변형·파손, 판정 기준 버전). 측정하지 못한 결과는 성공·실패로 채우지 않고 미측정으로 남겨야 한다. | Must | 시험 |
| FR-CAU-008 | 분석은 변수마다 기준 조건 대비 효과(변형량 차이, 손상 확률 차이·비)와 신뢰구간, 수준에 따른 반응 곡선, 손상 임계값(예: 손상 확률 50%가 되는 파지력)을 추정해야 한다. 분석 Code 버전·입력 Episode 목록·재현 명령을 함께 기록하고, 균형 검사 실패나 반복 부족이면 INCONCLUSIVE로 판정해야 한다. | Must | 분석 |
| FR-CAU-009 | 같은 묶음 정의를 MDE(같은 Seed·초기 상태로 반사실 실행)와 실로봇(개입 실험)에서 실행하고, 변수별 효과의 방향 일치와 크기 비율(MDE–실로봇 인과 일치도)을 보고해야 한다. 증거 수준이 다른 결과를 합산하지 않아야 한다(FR-RFM-006). | Should | 분석 |
| FR-CAU-010 | 묶음의 모든 Episode는 같은 Split에 넣어야 한다(누설 방지, FR-REL-004). LeRobot Export 확장 Field(FR-REL-008)로 묶음 ID·조건·원인 변수·결과를 제공해야 한다. 손상 임계값 부근의 조건은 Edge Case 후보로 등록해야 한다. RELEASED Dataset에 든 Episode는 새 실험 묶음에 연결할 수 없으며, Trial 등록과 Release는 같은 Episode 잠금 순서로 서로 직렬화되어야 한다(Release 뒤 Split 불변). | Must | 시험 |
| FR-CAU-011 | PARC Judge는 RFM 실패 구간을 MDE에서 원인 변수 하나씩 바꿔 다시 실행(반사실 재생)해 실패를 막는 최소 변경을 원인 후보로 Scorecard에 기록할 수 있어야 한다. 원인 후보는 보조 지표이며 사람 검수 전에는 판정에 쓰지 않는다. | Could | 시연 |

---

## 5. 데이터 요구사항

### 5.1 핵심 Entity

```mermaid
erDiagram
    ORGANIZATION ||--o{ PROJECT : participates
    PROJECT ||--o{ FACTORY_CELL : contains
    FACTORY_CELL ||--o{ EPISODE : generates
    ROBOT ||--o{ EPISODE : performs
    TASK ||--o{ EPISODE : defines
    SCENARIO_VERSION ||--o{ EPISODE : configures
    EPISODE ||--o{ DATA_STREAM : contains
    EPISODE ||--o{ EVENT : records
    COUNTERFACTUAL_SET ||--o{ CF_CONDITION : defines
    CF_CONDITION ||--o{ EPISODE : runs
    EPISODE ||--o{ QUALITY_RESULT : validates
    EPISODE ||--o{ EDGE_CASE : yields
    EDGE_CASE ||--o{ EDGE_EVIDENCE : supports
    EDGE_CASE ||--o{ GENERATION_JOB : triggers
    GENERATION_JOB ||--o{ EPISODE : generates
    DATASET_RELEASE ||--o{ DATASET_EPISODE : includes
    EPISODE ||--o{ DATASET_EPISODE : selected
    MODEL_VERSION ||--o{ MODEL_EVALUATION : evaluated
    DATASET_RELEASE ||--o{ MODEL_EVALUATION : uses
```

### 5.2 필수 Table과 식별자

| Table | PK | 주요 필드 |
|---|---|---|
| organization | organization_id | name, type, status |
| project | project_id | owner, security_policy, retention_policy |
| factory_cell | cell_id | project_id, site, line, coordinate_frame |
| robot | robot_id | embodiment, manufacturer, model, controller_version |
| sensor | sensor_id | code, modality, model, serial_alias, calibration_version, valid_until, status, created_at |
| stream_sensor | (stream_id, sensor_id) | topic, source(Manifest·Backfill·Recalibration) |
| sensor_calibration_file | sensor_id | filename, sha256, size, content |
| task | task_id | ontology_term, instruction, required_stream_profile |
| asset_version | asset_version_id | asset_id, version, uri, semantic_id, license, checksum |
| material_profile | material_profile_id | version, parameter, unit, uncertainty, evidence_uri |
| scenario_version | scenario_version_id | task, asset/material/robot/sensor version, seed |
| episode | episode_id | source, time range, result, QC/review state, parent |
| data_stream | stream_id | modality, uri, format, rate, time offset, checksum |
| event | event_id | type, timestamp range, severity, state_before/after |
| edge_case | edge_case_id | time range, type, scores, status, ontology tags |
| generation_job | job_id | engine/environment version, parameter set, seed, status |
| dataset_release | dataset_release_id | version, manifest, schema, split policy, checksum |
| model_evaluation | evaluation_id | model, dataset, metric version, result |
| audit_log | audit_id | actor, action, resource, before/after, time, result |

### 5.3 Episode 필수 Field

| Field | 형식 | 필수 | 설명 |
|---|---|---:|---|
| episode_id | UUID | Y | 전역 고유 ID |
| project_id | UUID | Y | 소속 Project |
| owner_organization_id | UUID | Y | 원본 소유기관 |
| task_id | UUID | Y | 수행 Task |
| source_type | Code | Y | REAL/TELEOP/MDE/ISAAC_SIM/GENERATED |
| scenario_version_id | UUID | 조건부 | Simulation·재현 데이터는 필수 |
| robot_id | UUID | Y | 로봇 기준정보 |
| started_at/ended_at | UTC timestamp | Y | 수집 시간범위 |
| result | Code | Y | SUCCESS/FAILURE/ABORTED/UNKNOWN |
| quality_status | Code | Y | PENDING/VALID/WARNING/REJECTED |
| review_status | Code | Y | UNREVIEWED/STUDENT_REVIEWED/EXPERT_APPROVED/REJECTED |
| parent_episode_id | UUID | 조건부 | 파생·생성 데이터의 원천 |
| schema_version | SemVer | Y | Manifest·Dataset Schema |
| raw_manifest_uri | S3 URI | Y | 원본 Manifest |
| security_level | Code | Y | 접근 등급 |
| checksum | SHA-256 | Y | Manifest 또는 Package Hash |

### 5.4 상태 전이

```mermaid
stateDiagram-v2
    [*] --> REGISTERED
    REGISTERED --> UPLOADING
    UPLOADING --> UPLOADED
    UPLOADING --> UPLOAD_FAILED
    UPLOAD_FAILED --> UPLOADING
    UPLOADED --> QC_RUNNING
    QC_RUNNING --> UPLOADED: Job 중단 후 재시도
    QC_RUNNING --> QC_DONE
    QC_DONE --> REVIEW_READY: VALID 또는 승인된 WARNING
    REVIEW_READY --> RELEASED: Dataset 승인
```

처리 상태(위)와 품질 상태(FR-QC-006 `PENDING/VALID/WARNING/REJECTED`)는 별개의 값이다. `QC_DONE`에 도달하면 품질 상태가 정해진다. WARNING은 사유를 남겨 승인할 수 있고 REJECTED는 직접 VALID로 바꿀 수 없다(FR-QC-008). REJECTED나 결과·Event가 틀린 Episode는 다시 올리지 않고 새 Episode로 보완 수집한다(FR-ING-016·017). Soft Delete는 상태가 아니라 삭제 표시(사유·작업자·시각)이며, 표시된 Episode는 검색·재생·지표에서 빠지고 원본은 복원할 수 있게 남는다(FR-ADM-007).

```mermaid
stateDiagram-v2
    [*] --> CANDIDATE
    CANDIDATE --> STUDENT_CONFIRMED
    CANDIDATE --> STUDENT_REJECTED
    STUDENT_CONFIRMED --> EXPERT_APPROVED
    STUDENT_CONFIRMED --> REWORK_REQUIRED
    STUDENT_CONFIRMED --> REJECTED
    REWORK_REQUIRED --> STUDENT_CONFIRMED
    EXPERT_APPROVED --> REPRODUCTION_REQUESTED
    REPRODUCTION_REQUESTED --> REPRODUCED
    REPRODUCTION_REQUESTED --> REPRODUCTION_FAILED
```

### 5.5 Object Key 규칙

```text
s3://{bucket}/projects/{project_id}/raw/{source_type}/{episode_id}/...
s3://{bucket}/projects/{project_id}/derived/{episode_id}/{pipeline_version}/...
s3://{bucket}/projects/{project_id}/assets/{asset_id}/{version}/...
s3://{bucket}/projects/{project_id}/scenarios/{scenario_version_id}/...
s3://{bucket}/projects/{project_id}/datasets/{release_id}/{version}/...
s3://{bucket}/projects/{project_id}/models/{model_id}/{version}/...
```

Object Key는 표시용 이름이 아니라 불변 ID와 Version을 사용해야 하며, 사람 친화적 이름은 DB Metadata로
관리합니다.

### 5.6 Manifest 최소 Schema

```json
{
  "schema_version": "1.0.0",
  "episode_id": "uuid",
  "project_id": "uuid",
  "owner_organization_id": "uuid",
  "source_type": "TELEOP",
  "task_id": "uuid",
  "robot_id": "uuid",
  "scenario_version_id": null,
  "started_at": "2026-10-25T01:00:00Z",
  "ended_at": "2026-10-25T01:01:12Z",
  "streams": [
    {
      "name": "front_rgb",
      "modality": "RGB",
      "uri": "video/front.mp4",
      "format": "mp4",
      "fps": 30,
      "checksum": "sha256:..."
    },
    {
      "name": "joint_state",
      "modality": "JOINT_STATE",
      "uri": "signals/joint_state.parquet",
      "sampling_rate_hz": 100,
      "checksum": "sha256:..."
    }
  ]
}
```

### 5.7 계보·버전 규칙

- Schema, Detector, Ontology, QC Rule, Asset, Material, Scenario, Dataset, Model은 Version을 갖는다.
- 코드 Release는 Git Commit SHA와 Container Image Digest를 기록한다.
- Simulation은 Engine Version, GPU/Driver, Physics Step, Seed, Parameter Set을 기록한다.
- Dataset Release는 Episode 목록과 파일 Hash를 포함한 불변 Manifest를 갖는다.
- Metadata 수정은 현재 값뿐 아니라 변경 전·후와 변경자를 감사 Log에 남긴다.

---

## 6. 외부 인터페이스 요구사항

| ID | Interface | 요구사항 |
|---|---|---|
| IF-API-001 | REST/OpenAPI | API는 Versioned Path(`/api/v1`)와 OpenAPI 명세를 제공해야 한다. |
| IF-AUTH-001 | OIDC/OAuth 2.0 | 사용자 인증은 기관 SSO 또는 독립 IdP와 연동해야 한다. |
| IF-OBJ-001 | S3 API | Payload Upload·Download는 S3 호환 API와 서명 URL을 사용해야 한다. |
| IF-ROS-001 | ROS 2/MCAP | ROS Topic 원본을 MCAP으로 수집하고 Topic·Schema Index를 등록해야 한다. |
| IF-MDE-001 | MDE Job API | Scenario Package, Parameter Range, Seed, Resource Profile을 입력받아야 한다. |
| IF-MDE-002 | MDE Result | Ground Truth, Event, Log, Output Episode Manifest를 반환해야 한다. |
| IF-ASSET-001 | Digital Twin | USD/GLB, Coordinate Frame, Scale, Semantic ID, Collision, License Metadata를 교환해야 한다. |
| IF-RFM-001 | Dataset Export | LeRobot 표준 Field와 제조 확장 Field를 분리해 제공해야 한다. |
| IF-RFM-002 | Evaluation | Model Version, Run ID, Metric, Failure Episode를 수신해야 한다. |

### 6.1 주요 API 자원

```text
POST   /api/v1/episodes
POST   /api/v1/episodes/{id}/upload-complete
GET    /api/v1/episodes
GET    /api/v1/episodes/{id}
GET    /api/v1/episodes/{id}/timeline
GET    /api/v1/episodes/{id}/streams/{stream_id}/signed-url

POST   /api/v1/edge-cases/detection-jobs
GET    /api/v1/edge-cases
PATCH  /api/v1/edge-cases/{id}/review
POST   /api/v1/edge-cases/{id}/reproduction-jobs

POST   /api/v1/generation-jobs
GET    /api/v1/generation-jobs/{id}
POST   /api/v1/dataset-releases
POST   /api/v1/dataset-releases/{id}/validate
POST   /api/v1/dataset-releases/{id}/publish
```

---

## 7. 비기능 요구사항

아래 수치는 Pilot 기준선 제안이며 실증 인프라 Benchmark 후 v1.0에서 확정합니다.

### 7.1 성능·확장성

| ID | 요구사항 | 목표 | 검증 |
|---|---|---|---|
| NFR-PERF-001 | Metadata 단순 검색 응답 | Pilot 데이터 기준 p95 2초 이내 | 부하시험 |
| NFR-PERF-002 | Episode 상세 Metadata 응답 | p95 2초 이내 | 부하시험 |
| NFR-PERF-003 | 영상 재생 시작 | 내부망·Preview 기준 p95 3초 이내 | 부하시험 |
| NFR-PERF-004 | 업로드 | Multipart와 중단 후 재개 지원 | 장애시험 |
| NFR-PERF-005 | 동시 사용자 | Pilot 30명, Production TBC | 부하시험 |
| NFR-PERF-006 | 용량 | 연간 Episode·평균 크기·복제계수 기반 산정, TBC | 용량분석 |
| NFR-PERF-007 | 수평 확장 | API·Worker는 Stateless 확장 가능해야 함 | 설계검사 |
| NFR-PERF-008 | 원격조작 제어 지연 | 시뮬레이션 XR 원격조작의 제어 주기는 100 Hz, 조작 입력 왕복 지연은 p95 50 ms 이하, 입력이 150 ms 넘게 끊기면 명령을 유지해야 함 | 측정 |

### 7.2 데이터 무결성·재현성

| ID | 요구사항 | 목표 |
|---|---|---|
| NFR-DATA-001 | 수집 파일 Checksum 검증률 | 100% |
| NFR-DATA-002 | Release Manifest 포함 파일 Hash | 100% |
| NFR-DATA-003 | 영상–센서 정렬 허용오차 | Profile별 설정, 기본 33.3 ms 이하 |
| NFR-DATA-004 | MDE 재현 허용오차 | 지표별 Baseline 시험으로 TBC |
| NFR-DATA-005 | 원본 Object 덮어쓰기 | 0건 |
| NFR-DATA-006 | 승인·생성·학습 계보 연결률 | Release 포함 데이터 100% |

### 7.3 가용성·복구

| ID | 요구사항 | Pilot 목표 |
|---|---|---|
| NFR-AVL-001 | 계획정지 제외 운영시간 가용성 | 99.5%/월, Production TBC |
| NFR-AVL-002 | Metadata DB RPO | 24시간 이하, Production TBC |
| NFR-AVL-003 | Metadata DB RTO | 4시간 이하, Production TBC |
| NFR-AVL-004 | Object Storage 복구 | Versioning/Replication 정책에 따라 TBC |
| NFR-AVL-005 | Backup 복원시험 | 분기 1회 이상 |
| NFR-AVL-006 | 장시간 연속처리(Aging) | 등록→Checksum→QC→Preview 순환을 Pilot 60분·Release 전 8시간 연속 실행해 기대 판정 100%, Job 실패·재시도 0건, 처음과 마지막 구간의 처리시간 p95 증가 10% 이내, API·Worker 메모리 단조 증가 없음 |

### 7.4 보안·개인정보

| ID | 요구사항 |
|---|---|
| NFR-SEC-001 | 전 구간 TLS 1.2 이상을 적용해야 한다. |
| NFR-SEC-002 | 저장 데이터는 플랫폼이 지원하는 서버측 암호화를 적용해야 한다. |
| NFR-SEC-003 | 서명 URL의 기본 유효기간은 15분 이내이며 정책으로 단축할 수 있어야 한다. |
| NFR-SEC-004 | 최소권한 원칙과 기관·Project·Role·데이터 등급을 함께 평가해야 한다. 응답·오류 메시지는 식별자뿐 아니라 조회 권한이 없는 데이터의 상태(예: QC·CoC·계보 사실)도 드러내지 않아야 하며, 판정 자체는 투영하지 않은 전체 기록으로 한다. 저장된 실패·상태 사유와 이력의 사유 글도 같은 정책으로 — 호출자가 볼 수 없는 연결 근거가 있으면 일반 사유로 대신하고, 원 기록과 감사 기록은 바꾸지 않는다. 특정 기록에서 만든 시나리오(초기 상태에 원본 Episode 식별자 포함)와 그 Seed 변형은 원본 Episode를 볼 수 있는 사람에게만 목록·상세에 보인다. |
| NFR-SEC-005 | 학생·작업자 식별자는 가명화하고 원 식별정보와 분리해야 한다. |
| NFR-SEC-006 | Secret은 코드·Manifest·Log에 저장하지 않고 Secret Store로 관리해야 한다. |
| NFR-SEC-007 | 관리자·반출승인자 계정에 다중요소 인증을 적용해야 한다. |
| NFR-SEC-008 | 감사 Log 보존기간과 접근자는 데이터 거버넌스 정책으로 확정해야 한다. 정책이 정해지기 전에도 접수 원장 같은 감사 근거의 삭제는 앱 일반 권한과 분리된 전용 권한·사유·최소 보존 기한을 요구하고, 삭제한 행을 별도 기록으로 남겨야 한다. 앱은 원장 보호를 끄거나 정리 역할로 바꿀 수 없는 전용 DB 로그인으로 접속하고, 로그인 전환·비밀번호 교체·되돌리기는 다른 설정 변경 없이 대상 로그인의 실제 권한을 확인한 뒤에만 한다. 감사 근거 표는 일괄 비우기(TRUNCATE)도 막아야 한다. |
| NFR-SEC-009 | 취약점 Scan 결과 Critical은 Release 전 0건이어야 한다. |
| NFR-SEC-010 | 제조 원본 데이터는 승인 없이 공용 AI 서비스로 전송하지 않아야 한다. |
| NFR-SEC-011 | 교외 공개 포트는 HTTPS 443 하나여야 한다. DB·저장소·인증 서버·관측 도구·SSH 포트는 외부에 열지 않는다. |
| NFR-SEC-012 | 교외 접속은 사람별 계정 + 다중요소 인증(OTP)을 거쳐야 하며 반복 실패 계정은 잠가야 한다. 비밀번호 직접 교환 방식(password grant)은 허용하지 않는다. |
| NFR-SEC-013 | 교외 접속 기록(시각·주소·경로·상태)은 2년 이상 보관하고, 기록에 서명 URL의 서명·자격 정보를 남기지 않아야 한다. |
| NFR-SEC-014 | 업로드 파일은 확장자가 Manifest에 선언한 형식과 같아야 하며, 허용 형식 밖의 파일(실행 파일·스크립트 등)은 등록 단계에서 거부해야 한다. |

### 7.5 유지보수·관측성

| ID | 요구사항 |
|---|---|
| NFR-MNT-001 | API, DB Migration, Schema는 자동시험과 Version을 가져야 한다. |
| NFR-MNT-002 | 서비스 Log는 Correlation ID, Episode ID, Job ID를 포함해야 한다. |
| NFR-MNT-003 | Metric은 API 지연, Error율, Queue 길이, Job 시간, Storage 사용량을 포함해야 한다. |
| NFR-MNT-004 | 분산 Job은 실행환경·입력·출력·오류를 추적할 수 있어야 한다. |
| NFR-MNT-005 | 장애 Alert는 담당자·심각도·대응 Runbook과 연결되어야 한다. |
| NFR-MNT-006 | DB Migration은 순방향과 Rollback 또는 Roll-forward 절차를 제공해야 한다. |
| NFR-MNT-007 | DB Metric(연결 수, DB 크기, Commit·Rollback·Deadlock 비율)은 통계 조회 권한만 가진 감시 계정으로 수집해야 하며, 감시 계정은 업무 Table을 읽을 수 없어야 한다. |
| NFR-MNT-008 | 적용된 Migration은 파일 Hash로 기록하고, 이미 적용된 Migration 파일이 바뀌면 적용을 중단해야 한다. |
| NFR-MNT-009 | 센서마다 최신 활성 보정 Version의 남은 유효일을 Metric으로 내보내고, 30일 이내 만료는 경고, 만료는 심각 Alert로 올려야 한다. 대체된 이전 Version과 중지된 Version은 경고하지 않는다. 대시보드 등록 화면에도 같은 기준의 안내를 표시한다. |

---

## 8. 업무 규칙

| ID | 규칙 |
|---|---|
| BR-RAW-001 | Raw Object는 교체하지 않고 보완 수집 시 새 Episode 또는 새 Object Version을 만든다. |
| BR-EDGE-001 | 자동 탐지 결과는 `CANDIDATE`이며 Expert 승인 전 Gold Label로 사용할 수 없다. |
| BR-EDGE-002 | 학생은 자신이 직접 생성한 Episode의 최종 전문가 승인을 수행할 수 없다. |
| BR-MDE-001 | Material Parameter가 실측인지 추정인지 출처를 구분해야 한다. |
| BR-MDE-002 | 동일 Edge Case에서 생성한 파생 Episode는 원본과 Dataset Split을 공유한다. |
| BR-REL-001 | RELEASED Dataset은 수정할 수 없고 변경 시 새 Version을 생성한다. |
| BR-REL-002 | 권한·License가 다른 데이터를 하나의 Release에 포함할 경우 가장 제한적인 정책을 적용한다. |
| BR-SEC-001 | 데이터 소유기관의 반출 금지 조건은 Platform 관리자도 우회할 수 없다. |
| BR-AUD-001 | 승인·기각·반출·삭제 행위는 사유 없이 완료할 수 없다. |

---

## 9. 인수 기준과 추적성

### 9.1 End-to-End 인수 시나리오

| ID | 인수 시나리오 | 성공 기준 | 연결 요구사항 |
|---|---|---|---|
| AC-E2E-001 | 실물/Teleoperation Episode 등록 | Manifest·Payload 등록, Checksum·QC 완료, Portal 재생 | FR-ING, FR-QC, FR-CAT |
| AC-PIL-001 | 실로봇 첫 수집 세션 | 시작 전 점검(스택 버전·계정·원본 보관소·시간 동기) 통과, 기록 중 점검 통과, 원본 보관·SHA-256 대조, 등록·업로드·QC·Preview 완료, 세션 정리표에서 모든 Episode의 처리 완료 확인. REJECTED는 Rule별 측정값을 기록하고 임계값은 현장에서 바꾸지 않음 | FR-ING-005·014~017, FR-QC, FR-ADM-007 |
| AC-E2E-002 | Edge Case 후보 검수 | 자동 후보가 Timeline에 표시되고 학생·전문가 이력이 남음 | FR-EDGE, FR-ADM |
| AC-E2E-003 | MDE 재현 | 승인 Edge Case에서 Scenario Package 생성 후 결과 Episode 계보 연결 | FR-MDE |
| AC-E2E-004 | 조건 변형 생성 | Parameter 범위와 Seed를 기록한 다수 파생 Episode 생성 | FR-MDE-006~008 |
| AC-E2E-005 | Dataset Release | QC·권한·Split 검사 후 불변 Manifest와 LeRobot Export 생성 | FR-REL |
| AC-E2E-006 | RFM Feedback | 평가 실패 Episode가 신규 후보로 환류되고 Model·Dataset Version 추적 | FR-RFM |
| AC-E2E-007 | CoC 기반 RFM 판정 | 같은 Benchmark Card로 PARC RFM과 비교 모델(공개 또는 참여기업) 1개 이상을 판정한다. Scorecard에 계약·안전 Gate, CoC 유형별 결과와 신뢰구간이 기록된다. 실패 구간을 대시보드 타임라인에서 재생하고 Edge Case 후보로 등록한다. 제3자가 재현 명령으로 같은 판정을 낸다 | FR-ING-018, FR-REL-009, FR-RFM-004~012 |
| AC-E2E-008 | 반사실 실험으로 인과 효과 보고 | 같은 규격 종이컵·같은 초기 상태에서 기준 조건과 파지력·접촉 위치·접근 속도를 각각 하나씩 바꾼 조건(변수당 3수준 이상, TBC-014)을 사전 등록하고 MDE와 실로봇에서 실행한다. 균형 검사를 통과한 Trial만으로 변수별 변형·손상 효과와 신뢰구간, 손상 임계값, MDE–실로봇 효과 방향 일치를 보고한다. 결과 구간은 CoC 타임라인에서 재생된다 | FR-CAU-001~010, FR-MDE-004~006 |
| AC-SEC-001 | 기관 격리 | 타 기관 Restricted Episode 검색·재생·URL 발급 차단 | FR-CAT-003, FR-ADM |
| AC-REC-001 | Backup 복원 | 격리환경에서 DB와 Release Manifest 복원 성공 | NFR-AVL |
| AC-REC-002 | Migration 업그레이드 리허설 | 운영 DB 덤프를 격리환경에 복원해 신규 Migration 적용, 행 수 보존, Index 무결성(amcheck) 통과, 기존 Episode를 신규 API로 조회 | NFR-MNT-006, NFR-MNT-008 |
| AC-OPS-001 | 장시간 연속처리 | NFR-AVL-006 조건의 Aging 시험 결과와 30초 간격 자원 표본을 증거로 보관 | NFR-AVL-006, NFR-MNT-003 |

### 9.2 Definition of Done

하나의 요구사항은 다음을 모두 만족해야 완료로 판정합니다.

- 요구사항 ID가 Issue와 Pull Request에 연결됨
- 설계 또는 ADR이 필요한 경우 승인됨
- Unit·Integration·권한·오류경로 시험이 자동화됨
- API/Schema 문서와 Migration이 갱신됨
- 운영 Metric·Log·Alert가 추가됨
- 보안·개인정보 영향이 검토됨
- Product Owner 또는 지정 검수자의 인수 결과가 기록됨

구현 상태(`PLANNED`·`PARTIAL`·`IMPLEMENTED`)와 검증 상태(`NOT_RUN`·`PASS`·`FAIL`·`INCONCLUSIVE`)는 따로 기록하고, 근거(commit, 시험 ID, 입력 hash, 환경, 인수자)를 요구사항 ID에 연결한다. 추적표를 다시 만들어도 이 기록은 지워지지 않아야 한다. 과거 commit의 PASS를 현재 commit의 PASS로 쓰지 않는다. 선택 의존성 때문에 건너뛴 시험은 그 이유와 필수 Gate 충족 여부를 함께 보고한다.

---

## 10. 기준선 확정 전 미결항목

| ID | 미결항목 | 결정 주체 | 결정 시점 |
|---|---|---|---|
| TBC-001 | Pilot 대상 Robot·Task·Sensor 구성 | 컨소시엄 기술위원회 | 요구사항 기준선 전 |
| TBC-002 | 연간 Episode 수, 평균 크기, 보존기간, 복제계수 | 데이터 거버넌스/인프라 | 상세설계 전 |
| TBC-003 | 기관별 데이터 등급·반출승인 절차 | 데이터 소유기관/PMO | Pilot 수집 전 |
| TBC-004 | Production 동시사용자·가용성·RPO/RTO | 운영기관 | Production 설계 전 |
| TBC-005 | Edge Score 가중치와 승인 Threshold | 한성대·RFM·수요기업 | Detector 검증 전 |
| TBC-006 | MDE 지표별 재현 허용오차 | 한성대·실증기관 | Calibration Baseline 후 |
| TBC-007 | Dataset License와 외부 공개범위 | 컨소시엄/IP 담당 | Release 전 |
| TBC-008 | 개인정보·연구윤리 검토 필요 범위 | 한성대 담당부서 | 학생 수집 전 |
| TBC-009 | PARC Judge 비열등성 여유(초안 0.05)와 판정 최소 CoC 덮은 비율(초안 95%) | 한성대·RFM 참여기관 | M2 Pilot 후 |
| TBC-010 | 사람 보정 일치도 기준(κ)과 검수 표본 비율 | 한성대 | 첫 Rollout 검수 후 |
| TBC-011 | 참여기업 RFM 평가 방식(on-prem 실행, 결과 공개범위) | 참여기업·PMO | 비교 평가 전 |
| TBC-013 | 서로 다른 시뮬레이터 실행·기록 간 시계 대응(epoch, offset 방향·불확실성, 승인 상태)과 다중 기록 Episode의 LeRobot 변환 원점 | 데이터 담당·시뮬레이션 담당 | 다중 시뮬레이션 기록 수집 전 |
| TBC-014 | 반사실 실험의 조건 수준 값(파지력·접촉 위치·접근 속도), 조건당 반복 수, 초기 상태·비대상 변수 허용오차 | 한성대 MDE·로봇 담당 | 첫 종이컵 묶음 사전 등록 전 |
| TBC-015 | 손상 등급 판정 기준(종이컵 영구 변형 기준값, 측정 방법: 깊이 카메라·촉각·MDE Ground Truth)과 판정 기준 버전 관리 | 한성대·실증기관 | MDE Calibration Baseline 후 |
| TBC-016 | 교외 접속 도메인 이름·공인 IP·방화벽 정책 승인과 인증서 발급 방식(학교 정보운영 담당과 협의) | 한성대 PARC Lab·정보운영 담당 | 교외 접속 개통 전 |
| TBC-012 | 원격조작 기기·방식을 Episode Manifest 필드로 둘지 (현재는 세션 파일 Stream으로 보관), 시뮬레이션 원격조작 시간을 KPI에 따로 셀지 | 데이터 담당·PMO | Pilot 전 |

---

## 11. 문서 승인란

| 구분 | 소속/성명 | 검토 결과 | 일자 | 서명/승인 ID |
|---|---|---|---|---|
| 작성 | 한성대학교 PARC Lab |  |  |  |
| 데이터 검토 |  |  |  |  |
| MDE 검토 |  |  |  |  |
| RFM 검토 |  |  |  |  |
| 보안·IP 검토 |  |  |  |  |
| 최종 승인 |  |  |  |  |

---

## 관련 문서

- **[SDP — 소프트웨어 개발계획서](sdp.md)**
- **[ODD·SOTIF SRS — 제조 ODD·SOTIF Episode 전용 요구사항](odd-sotif-srs.md)**
- [ODD·SOTIF SDP — LG·한성대 2-Site 개발·구축계획](odd-sotif-sdp.md)
- [대표 프로젝트 페이지](index.md)
- [기술 상세](technical.md)

[:octicons-arrow-left-24: 대표 프로젝트로](index.md)
