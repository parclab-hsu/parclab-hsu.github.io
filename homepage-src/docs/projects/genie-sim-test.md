---
noindex: true
---

# Genie Sim 설치·GPU 동작·벤치마크 시험

<style>.md-typeset table:not([class]) th{min-width:0}.md-typeset table:not([class]) td,.md-typeset table:not([class]) th{padding-left:.8em;padding-right:.8em}</style>

AgiBot의 공개 로봇 시뮬레이터 Genie Sim 3.6.0을 연구실 PC에 설치하고, 저장소의 테스트, G2 로봇 장면, 벤치마크 태스크를 실행한 기록입니다. 공개 기준 모델(π0.5)로 G2 로봇 태스크 78개를 실행해 **시도 222번 중 111번(50%) 성공**했습니다.

!!! info "시험 상태 (2027-01-02)"
    - **기준 모델(π0.5):** G2 태스크 78개를 장면 1개씩 모두 실행했습니다.
    - **대역 서버:** 대표 태스크 15개와 공개 모델이 없는 나머지 72개를 모두 끝까지 실행했습니다. 기준 모델 실행과 합치면 공식 태스크 161개를 모두 한 번 이상 실행했습니다. 다만 사무실 태스크 5개는 로봇의 시작 높이가 잘못됩니다. 시작 자세에서 팔만 조금씩 움직이므로 작업 성능과는 관계가 없습니다.
    - 이 페이지의 수치는 모두 시뮬레이션 결과이고 실물 로봇 시험이 아닙니다.

## 시험 환경

| 항목 | 내용 |
|---|---|
| Genie Sim | 3.6.0, 커밋 [`203ecec4`](https://github.com/AgibotTech/genie_sim) |
| 시뮬레이터 | Isaac Sim 6.2, Newton 1.6.1, MuJoCo 3.12, ROS 2 Jazzy, Python 3.12 |
| PC | Ubuntu 22.04, CPU 24코어, 메모리 62 GB, RTX 5080 Laptop 16 GB |
| 에셋 | [GenieSimAssets](https://huggingface.co/datasets/agibot-world/GenieSimAssets) 리비전 `d4ee9d95`, 파일 20,440개, 43.2 GB (체크섬 모두 일치) |
| 실행 방식 | 저장소가 안내하는 Docker 이미지 사용, 저장소 코드는 수정하지 않음 |

## G2 로봇 장면 실행

바닥만 있는 장면(`scene_flat_g2_sp`)에 G2 로봇을 띄우고 화면 없이 실행했습니다. 머리 관절에 0.12 rad 이동 명령을 보내 실제 도달 위치와의 차이를 쟀습니다.

| 항목 | PhysX | Newton |
|---|---:|---:|
| 관절 상태 | 42개, 약 100 Hz | 42개, 약 100 Hz |
| 머리 관절 명령 오차 | 0.00000002 rad | 0.0000003 rad |
| 실시간 대비 속도 | 1.0배 | 1.0배 |
| 머리 카메라 640×400 (설정 30 Hz) | RGB 20.2 Hz, 깊이 18.2 Hz | 측정하지 않음 |

GPU 메모리는 최대 약 4.6 GB를 썼습니다. 첫 실행에서는 셰이더 컴파일 때문에 첫 영상까지 약 6분이 걸렸고, 캐시가 생긴 뒤에는 약 18초였습니다. 카메라는 설정한 30 Hz에 미치지 못했습니다.

![G2 머리 카메라의 RGB 영상(왼쪽)과 깊이 영상(오른쪽). 양팔과 그리퍼가 보인다.](../assets/genie-sim-test/g2_head_rgb_depth.jpg)

PhysX 실행 중 G2 머리 카메라 영상입니다. 왼쪽이 RGB, 오른쪽이 깊이입니다. 로봇 모델은 AgiBot Genie Sim 자산입니다.

## 기준 모델(π0.5)로 78개 태스크 실행

Genie Sim 문서가 안내하는 공개 기준 모델을 연결해 G2 로봇 태스크 78개를 실행했습니다. 모델은 카메라 영상 3개와 관절 상태, 영어 지시문을 받아 양팔과 그리퍼 명령을 냅니다. 태스크마다 장면 1개씩 실행했고, 한 장면에는 지시가 1~5개 들어 있습니다.

| 분야 | 태스크 | 성공/시도 |
|---|---:|---:|
| 지시 따르기 | 10 | 20/34 (59%) |
| 강건성 (조건 5가지) | 50 | 84/170 (49%) |
| 조작 | 10 | 3/10 (30%) |
| 공간 이해 | 8 | 4/8 (50%) |
| **전체** | **78** | **111/222 (50%)** |

!!! warning "결과를 볼 때 주의할 점"
    지시마다 1번씩만 실행해 시도 횟수가 적습니다. 모델의 평균 성공률이나 공식 순위표 점수와 비교할 수 있는 값이 아니고, 어떤 태스크를 잘하고 못하는지 보는 용도입니다.

### 블록 집기 영상

<video controls preload="none" muted playsinline width="100%" poster="../../assets/genie-sim-test/pi05_pick_block.jpg" src="../../assets/genie-sim-test/pi05_pick_block.mp4"></video>

색깔 블록 집기의 지시 5개를 순서대로 실행한 머리 카메라 영상(26초)입니다. 네 번째인 초록 블록만 들어 올리지 못했습니다.

### 지시 따르기와 강건성

강건성 태스크는 지시 따르기 태스크 10개의 조건을 한 가지씩 바꾼 것입니다. 표의 값은 성공/시도입니다.

| 태스크 | 기본 | 배경 | 카메라 위치 | 카메라 화질 | 지시문 | 시작 자세 | 합계 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 블록 크기 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 5/6 |
| 블록 색깔 | 4/5 | 4/5 | 4/5 | 1/5 | 4/5 | 2/5 | 19/30 |
| 당구공 색깔 | 3/4 | 3/4 | 3/4 | 0/4 | 4/4 | 2/4 | 15/24 |
| 특정 물체 | 2/4 | 3/4 | 3/4 | 1/4 | 3/4 | 3/4 | 15/24 |
| 블록 숫자 | 2/4 | 4/4 | 1/4 | 1/4 | 2/4 | 4/4 | 14/24 |
| 물체 종류 | 4/4 | 3/4 | 1/4 | 2/4 | 2/4 | 2/4 | 14/24 |
| “또는” 조건 | 1/2 | 2/2 | 1/2 | 0/2 | 1/2 | 1/2 | 6/12 |
| 상식 | 2/4 | 0/4 | 3/4 | 0/4 | 2/4 | 2/4 | 9/24 |
| 블록 모양 | 1/5 | 3/5 | 0/5 | 0/5 | 1/5 | 2/5 | 7/30 |
| 쓰러진 캔 세우기 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/6 |
| **성공률** | 59% | 68% | 50% | 15% | 59% | 56% | 51% |

- **카메라 화질을 나쁘게 하면 성공률이 크게 떨어졌습니다.** 벤치마크가 카메라 영상에 잡음을 넣고, 일부를 가리고, 프레임을 빼는 조건입니다. 셋 중 무엇의 영향이 큰지는 나눠서 시험하지 않았습니다.
- **블록 모양 구분이 약합니다.** 30번 중 14번은 지시한 블록 가까이 가지도 못했습니다.
- **쓰러진 캔 세우기는 모두 실패했습니다.** 영상을 확인한 3번 중 2번은 캔을 집어 들었지만 세우지 못했습니다.
- **조건끼리 바로 비교하기는 어렵습니다.** 강건성 장면은 기본 장면과 탁자 색이나 방이 달라, 차이를 바뀐 조건 하나의 효과로만 볼 수 없습니다.

<video controls preload="none" muted playsinline width="100%" poster="../../assets/genie-sim-test/pi05_if.jpg" src="../../assets/genie-sim-test/pi05_if.mp4"></video>

지시 따르기 태스크 9개(30초)입니다. 숫자는 성공/시도입니다. 영상 모음에서 먼저 끝난 태스크는 마지막 장면에 멈춰 있고, 더 긴 태스크는 뒷부분을 잘랐습니다.

<video controls preload="none" muted playsinline width="100%" poster="../../assets/genie-sim-test/pi05_robust.jpg" src="../../assets/genie-sim-test/pi05_robust.mp4"></video>

색깔 블록 집기를 여섯 조건에서 실행한 영상(34초)입니다. 카메라 화질 변경의 잡음과 가림은 모델 입력에만 들어가고 이 영상에는 보이지 않습니다.

### 조작

| 태스크 | 결과 | 확인한 내용 |
|---|---|---|
| 문 열기 | **성공** | 문을 밀어서 엶 |
| 양손으로 냄비 옮기기 | **성공** | 냄비를 들어 화구에 놓음 |
| 잘못 놓인 물건 치우기 | **성공** | 진열대에서 집어 바구니에 넣음 |
| 작업물 붓기 | 실패 | 부품 4개 중 3개만 상자에 들어감 |
| 블록을 상자에 넣기 | 실패 | 집었지만 구멍에 넣지 못함 |
| 연속 택배 분류 | 실패 | 소포를 스캐너에 올린 뒤 더 진행하지 못함 |
| 택배 분류 | 실패 | 소포로 다가갔지만 집지 못함 |
| 진열대 채우고 정리하기 | 실패 | 주스로 다가갔지만 집지 못함 |
| 책상 정리 | 실패 | 첫 단계인 펜 집기에서 멈춤 |
| 팝콘 뜨기 | 실패 | 팝콘이 통에 거의 들어가지 않음(1,201알 중 1알) |

성공한 3개는 동작이 짧은 태스크입니다. 여러 단계를 이어야 하는 태스크는 중간에 막히는 경우가 많았습니다.

<video controls preload="none" muted playsinline width="100%" poster="../../assets/genie-sim-test/pi05_manip.jpg" src="../../assets/genie-sim-test/pi05_manip.mp4"></video>

### 공간 이해

| 태스크 | 결과 |
|---|---|
| 그릇 쌓기 | **성공** |
| 블록 3개 쌓기 | **성공** |
| 상대 위치로 집기 | **성공** |
| 상대 위치에 놓기 | **성공** |
| 절대 위치로 집기 | 실패 |
| 음료 자리 옮기기 | 실패 |
| 블록 크기순 정렬 | 실패 |
| 숫자순 정렬 | 실패 |

<video controls preload="none" muted playsinline width="100%" poster="../../assets/genie-sim-test/pi05_spatial.jpg" src="../../assets/genie-sim-test/pi05_spatial.mp4"></video>

### 실행 정보

- **판정:** 벤치마크의 자동 채점 결과입니다. 모든 단계를 마쳐야 성공으로 셉니다.
- **모델:** [GenieSim3.0-Dataset](https://modelscope.cn/datasets/agibot_world/GenieSim3.0-Dataset)의 `instruction_and_robust_pi05`, `manipulation_pi05`, `spatial_pi05` 체크포인트입니다(각 12.4 GB, 체크섬 모두 일치).
- **자원:** 모델과 시뮬레이터를 한 GPU에서 함께 돌려 메모리를 최대 13.7 GB 썼습니다. 추론은 한 번에 약 1.3초 걸렸습니다.
- **팝콘 뜨기:** 팝콘 알갱이 계산 때문에 GPU 메모리 16 GB가 모자라, 모델을 CPU로 옮겨 다시 실행했습니다(추론 약 10초). 접촉 계산 버퍼가 모자라 일부 접촉이 빠졌다는 물리 엔진 경고가 있어, 이 태스크의 물리 계산은 정확하지 않을 수 있습니다.

## 대역 서버로 벤치마크 태스크 실행

벤치마크 종류별로 대표 태스크 15개를 골라, 학습된 정책 대신 대역 서버를 연결해 장면 1개씩 실행했습니다. 확인한 것은 태스크가 시작되는지, 정책 서버와 통신하는지, 채점 파일과 카메라 영상이 나오는지입니다.

| 종류 | 태스크 | 로봇 | 엔진 | 에피소드 | 정책 요청 | 실행 시간 |
|---|---|---|---|---:|---:|---:|
| 지시 따르기 | 색깔 블록 집기 | G2 | Isaac Sim | 5 | 40 | 64초 |
| 조작 | 문 열기 | G2 | Isaac Sim | 1 | 17 | 70초 |
| 공간 이해 | 그릇 쌓기 | G2 | Isaac Sim | 1 | 52 | 82초 |
| 강건성 | 배경을 바꾼 블록 집기 | G2 | Isaac Sim | 5 | 40 | 59초 |
| 실물 연계 | 물건 정리 | G1 | Isaac Sim | 2 | 16 | 70초 |
| 정밀 조작 | 휴대폰 포장 | G2 | Isaac Sim | 1 | 22 | 72초 |
| 전신 이동 | 쓰레기 줍기 | G2 | Isaac Sim | 1 | 32 | 229초 |
| 다른 로봇 | 컵 걸기 | G1 | Isaac Sim | 1 | 17 | 53초 |
| 다른 로봇 | 컵 걸기 | Agilex | Isaac Sim | 1 | 17 | 49초 |
| 다른 로봇 | 컵 걸기 | ARX | Isaac Sim | 1 | 17 | 48초 |
| 생활 공간 | 식탁 치우기 | G2 | Isaac Sim | 1 | 21 | 125초 |
| 손 조작 | 그릇 쌓기 | G2 + Wuji 손 | Isaac Sim | 1 | 22 | 84초 |
| 손 조작 | 루빅스 큐브 | G2 + Wuji 손 | MuJoCo | 1 | 30 | 604초 |
| 손 조작 | 팬 던지기 | G2 + Wuji 손 | Newton | 1 | 20 | 179초 |
| 손 조작 | 티셔츠 접기 | G2 + Wuji 손 | libuipc | 1 | 80 | 1,201초 |

- **점수:** 채점하는 태스크 14개는 모두 0점입니다. 대역 서버는 작업을 시도하지 않으므로 예상한 결과입니다. 식탁 치우기는 원래 완료 점수가 없는 태스크입니다.
- **명령 추종:** 모든 태스크에서 팔 관절이 명령을 0.02 rad 이내로 따라갔습니다.
- **실행 시간:** 시뮬레이터 시작과 종료를 포함하며, 일부 태스크는 동시에 실행했습니다. 엔진끼리 속도를 비교하는 값이 아닙니다.

### 나머지 태스크 72개

공개 모델이 없는 태스크 72개도 같은 방식으로 실행했습니다. **72개 모두** 정책 요청, 채점 파일, 카메라 영상 저장까지 끝났습니다. 다만 사무실 태스크 5개는 로봇의 시작 높이가 잘못되어, 제대로 된 장면에서 실행된 것은 67개입니다.

| 분야 | 실행 완료 | 정책 요청 합계 | 실행 시간 |
|---|---:|---:|---:|
| 생활 공간 (집·호텔·사무실·식당·마트) | 24/24 | 504 | 49~159초 |
| 전신 이동 | 7/7 | 354 | 94~322초 |
| 정밀 조작 | 7/7 | 129 | 62~124초 |
| Wuji 손 조작 | 6/6 | 328 | 65~517초 |
| 실물 연계 (G1) | 7/7 | 154 | 45~118초 |
| 다른 로봇: Agilex | 5/5 | 130 | 53~252초 |
| 다른 로봇: ARX | 5/5 | 130 | 50~164초 |
| 다른 로봇: G1 | 5/5 | 130 | 53~180초 |
| 다른 로봇 비교용: G2 | 6/6 | 147 | 57~168초 |
| **합계** | **72/72** | 2,006 | 45~517초 |

- **점수:** 생활 공간 24개는 완료 점수가 없는 태스크이고, 나머지 48개는 모두 0점입니다. 대역 서버는 작업을 시도하지 않으므로 예상한 결과입니다.
- **생활 공간 태스크:** 스스로 끝나지 않는 구조라, 정책 요청 20회 뒤에 서버가 종료 신호를 보냈습니다.
- **다시 실행한 태스크:** 마트 계산(`store_checkout_juice`)은 GPU 메모리 부족, 컨베이어 물건 집기(`wbc_match_and_pick_from_conveyor`)는 그림 파일을 불러오다 멈추는 문제가 있었습니다. 둘 다 다른 태스크와 동시에 돌릴 때 생겼고, 단독으로 실행하자 정상으로 끝났습니다.
- **사무실 태스크 5개는 시작 위치가 잘못됩니다.** 실행은 끝났지만 로봇이 바닥보다 약 1.5 m 높은 곳에서 시작해, 카메라에 작업 대상이 보이지 않았습니다. 설정 파일의 높이는 -1.45 m인데, 저장소 코드(`api_core.py`)가 바퀴형 로봇의 높이를 항상 0.04 m로 바꿉니다. 사무실 장면은 바닥이 약 -1.49 m에 있어 맞지 않습니다.
- **원인 확인:** 시험용 사본에서 설정 파일의 높이를 그대로 쓰게 하자 5개 모두 사무실 안이 정상으로 보였습니다. 종이 버리기에서 최대 4.0 rad이던 팔 오차도 0.002 rad로 줄었습니다. 표의 값은 코드를 고치지 않고 실행한 결과입니다.

![사무실 태스크 5개의 머리 카메라 화면 비교](../assets/genie-sim-test/office_height.jpg)

위는 저장소 코드 그대로, 아래는 설정 파일의 높이를 쓴 결과입니다.

??? note "72개 태스크 전체 목록"

    | 태스크 | 정책 요청 | 실행 시간 |
    |---|---:|---:|
    | `g2crsb90d_sandbox_home_deliver_breakfast` | 21 | 92초 |
    | `g2crsb90d_sandbox_home_open_bedroom_doors` | 21 | 84초 |
    | `g2crsb90d_sandbox_home_store_bowls` | 21 | 92초 |
    | `g2crsb90d_sandbox_home_tidy_sofa` | 21 | 86초 |
    | `g2crsb90d_sandbox_hotel_deliver_cola` | 21 | 78초 |
    | `g2crsb90d_sandbox_hotel_discard_tissue` | 21 | 80초 |
    | `g2crsb90d_sandbox_hotel_retrieve_umbrella` | 21 | 69초 |
    | `g2crsb90d_sandbox_hotel_store_suitcase` | 21 | 80초 |
    | `g2crsb90d_sandbox_hotel_tidy_lounge` | 21 | 84초 |
    | `g2crsb90d_sandbox_office_deliver_folder` | 21 | 61초 |
    | `g2crsb90d_sandbox_office_discard_papers` | 21 | 117초 |
    | `g2crsb90d_sandbox_office_supply_pens` | 21 | 107초 |
    | `g2crsb90d_sandbox_office_supply_water` | 21 | 49초 |
    | `g2crsb90d_sandbox_office_tuck_chairs` | 21 | 55초 |
    | `g2crsb90d_sandbox_restaurant_clear_cup` | 21 | 105초 |
    | `g2crsb90d_sandbox_restaurant_deliver_juice` | 21 | 86초 |
    | `g2crsb90d_sandbox_restaurant_guide_guests` | 21 | 86초 |
    | `g2crsb90d_sandbox_restaurant_replace_plate` | 21 | 78초 |
    | `g2crsb90d_sandbox_restaurant_serve_tray` | 21 | 86초 |
    | `g2crsb90d_sandbox_store_carry_carton` | 21 | 159초 |
    | `g2crsb90d_sandbox_store_checkout_juice` | 21 | 132초 |
    | `g2crsb90d_sandbox_store_discard_rubbish` | 21 | 126초 |
    | `g2crsb90d_sandbox_store_return_juice` | 21 | 145초 |
    | `g2crsb90d_sandbox_store_stack_crates` | 21 | 114초 |
    | `g2crsb90d_wbc_clean_the_blackboard` | 32 | 99초 |
    | `g2crsb90d_wbc_deliver_tissues` | 52 | 168초 |
    | `g2crsb90d_wbc_match_and_pick_from_conveyor` | 32 | 94초 |
    | `g2crsb90d_wbc_open_the_door` | 52 | 159초 |
    | `g2crsb90d_wbc_open_the_roller_shutter` | 32 | 94초 |
    | `g2crsb90d_wbc_put_the_plates_on_the_shelf` | 52 | 129초 |
    | `g2crsb90d_wbc_transport_cartons_to_table` | 102 | 322초 |
    | `g2crsb90d_finemanip_insert_building_block` | 22 | 79초 |
    | `g2crsb90d_finemanip_insert_coin_into_money_box` | 17 | 70초 |
    | `g2crsb90d_finemanip_insert_ethernet_cable` | 22 | 124초 |
    | `g2crsb90d_finemanip_insert_straw_into_milk_tea_cup` | 17 | 79초 |
    | `g2crsb90d_finemanip_install_bearing_shaft_seat5mm` | 17 | 67초 |
    | `g2crsb90d_finemanip_plug_charging_cable_into_phone` | 17 | 102초 |
    | `g2crsb90d_finemanip_put_the_cap_on_the_pen_new` | 17 | 62초 |
    | `g2crsbwuji_dexmanip_cloth_hanger` | 80 | 517초 |
    | `g2crsbwuji_dexmanip_cover_cup_lid` | 52 | 231초 |
    | `g2crsbwuji_dexmanip_drawstring_bag` | 80 | 388초 |
    | `g2crsbwuji_dexmanip_pick_up_a_package` | 22 | 65초 |
    | `g2crsbwuji_dexmanip_take_the_book` | 62 | 294초 |
    | `g2crsbwuji_dexmanip_take_the_scissors` | 32 | 148초 |
    | `g1op_s2r_bimanual_chip_handover` | 12 | 46초 |
    | `g1op_s2r_grasp_targets` | 32 | 63초 |
    | `g1op_s2r_pack_in_supermarket` | 8 | 48초 |
    | `g1op_s2r_place_block_into_drawer` | 32 | 118초 |
    | `g1op_s2r_select_color` | 40 | 76초 |
    | `g1op_s2r_size_recognize` | 8 | 45초 |
    | `g1op_s2r_sort_fruit` | 22 | 57초 |
    | `agilex_crsemb_keyboard_keycap_swap` | 32 | 66초 |
    | `agilex_crsemb_open_short_trash_can_and_throw_garbage` | 17 | 252초 |
    | `agilex_crsemb_pour_50ml_into_graduated_cylinder` | 22 | 156초 |
    | `agilex_crsemb_scrape_chicken_bone_into_bin` | 17 | 53초 |
    | `agilex_crsemb_write_uppercase_letter_with_pen` | 42 | 66초 |
    | `arxone_crsemb_keyboard_keycap_swap` | 32 | 58초 |
    | `arxone_crsemb_open_short_trash_can_and_throw_garbage` | 17 | 50초 |
    | `arxone_crsemb_pour_50ml_into_graduated_cylinder` | 22 | 164초 |
    | `arxone_crsemb_scrape_chicken_bone_into_bin` | 17 | 56초 |
    | `arxone_crsemb_write_uppercase_letter_with_pen` | 42 | 65초 |
    | `g1_crsemb_keyboard_keycap_swap` | 32 | 62초 |
    | `g1_crsemb_open_short_trash_can_and_throw_garbage` | 17 | 53초 |
    | `g1_crsemb_pour_50ml_into_graduated_cylinder` | 22 | 180초 |
    | `g1_crsemb_scrape_chicken_bone_into_bin` | 17 | 58초 |
    | `g1_crsemb_write_uppercase_letter_with_pen` | 42 | 87초 |
    | `g2op_crsemb_hang_cups_on_cup_tree` | 17 | 65초 |
    | `g2op_crsemb_keyboard_keycap_swap` | 32 | 67초 |
    | `g2op_crsemb_open_short_trash_can_and_throw_garbage` | 17 | 57초 |
    | `g2op_crsemb_pour_50ml_into_graduated_cylinder` | 22 | 168초 |
    | `g2op_crsemb_scrape_chicken_bone_into_bin` | 17 | 60초 |
    | `g2op_crsemb_write_uppercase_letter_with_pen` | 42 | 81초 |

### 대역 서버 영상

!!! warning "학습된 정책의 동작이 아닙니다"
    영상 속 로봇은 대역 서버의 명령대로 시작 자세에서 팔만 조금씩 움직입니다.

Isaac Sim 태스크 9개의 머리 카메라 영상(12초)입니다. 일찍 끝난 태스크는 마지막 장면에서 멈춰 있습니다.

<video controls preload="metadata" muted playsinline width="100%" poster="../../assets/genie-sim-test/genie_bench_grid.jpg" src="../../assets/genie-sim-test/genie_bench_grid.mp4"></video>

티셔츠 접기(libuipc)의 80초 분량을 5배속으로 줄인 영상입니다.

<video controls preload="metadata" muted playsinline width="100%" poster="../../assets/genie-sim-test/fold.jpg" src="../../assets/genie-sim-test/fold.mp4"></video>

팬 던지기(Newton)입니다. 정책 요청 때마다 저장된 21장을 이어 붙여 움직임이 끊겨 보입니다.

<video controls preload="metadata" muted playsinline width="100%" poster="../../assets/genie-sim-test/wok.jpg" src="../../assets/genie-sim-test/wok.mp4"></video>

루빅스 큐브(MuJoCo)의 처음 12초입니다.

<video controls preload="metadata" muted playsinline width="100%" poster="../../assets/genie-sim-test/rubik.jpg" src="../../assets/genie-sim-test/rubik.mp4"></video>

영상 속 장면·물체·로봇 모델은 AgiBot Genie Sim 자산입니다. 영상도 자산과 같은 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 조건(비상업·출처 표시·동일 조건)으로 공개합니다.

### 실행하면서 알게 된 점

- **종료 코드만 믿으면 안 됩니다.** 첫 실행은 셰이더 컴파일이 내부 제한 시간(120초)을 넘겨 정책 요청을 한 번도 보내지 못했지만 종료 코드는 0(정상)이었습니다. 캐시가 생긴 뒤 다시 실행해 통과했으며, 이후에는 정책 요청 수와 결과 파일로 판정했습니다.
- **무거운 태스크는 하나씩 실행해야 합니다.** 티셔츠 접기와 팬 던지기를 동시에 돌리자 GPU 메모리 16 GB가 모자라, 팬 던지기 영상에서 로봇과 방이 사라졌습니다. 이 페이지의 팬 던지기 결과와 영상은 단독으로 다시 실행한 것입니다. 티셔츠 접기도 에피소드 시작 직전에 같은 오류가 한 번 났지만, 이후 영상은 정상이었습니다.
- **Newton과 libuipc 태스크는 에셋의 `scenes` 폴더에 쓰기 권한이 필요합니다.** Newton은 관리자(root) 계정으로 실행하는 것도 막습니다.

## 저장소 테스트

| 구분 | 통과 | 실패 | 오류 | 건너뜀 |
|---|---:|---:|---:|---:|
| CPU 테스트 (PC에서 직접 실행) | 3,123 | 32 | 35 | 61 |
| Newton 테스트 (GPU, `tests/` 폴더) | 293 | 1 | 0 | 0 |

CPU 테스트의 실패와 오류 67건은 원인을 모두 확인했습니다.

- **저장소의 오래된 기대값 26건:** 설정 파일이나 코드가 바뀌었는데 테스트의 기대값이 그대로인 경우입니다. 컨테이너에서도 똑같이 실패했습니다.
- **시험 환경 차이 41건:** ROS 패키지나 별도 에셋이 없고, 컨테이너 관리자 권한이 필요한 경우입니다. 이 가운데 36건은 컨테이너에서 통과했고, 에셋이 없어 실행하지 못한 5건은 에셋을 받은 뒤 해결됐습니다.

Newton 실패 1건도 카메라 영상 높이의 기대값(480)이 현재 설정(400)과 다른 오래된 기대값입니다.

에셋을 받은 뒤 벤치마크 패키지 테스트를 다시 실행하자 건너뛴 항목이 35건에서 3건으로 줄었습니다. 이때 **영상 녹화 코드의 타이밍 버그**를 새로 찾았습니다. 녹화를 끝낼 때 저장 스레드가 마지막 프레임을 쓰기 전에 파이프가 닫혀, 마지막 프레임이 가끔 빠집니다. 같은 테스트를 5번 반복했을 때 3번 실패했습니다.

저장소의 GPU 점검 2종(Isaac Sim 단독 점검, 물리·렌더링·ROS 통신을 함께 보는 점검)은 모두 통과했습니다.

## 확인되지 않은 것

- **기준 모델의 평균 성공률:** 태스크마다 장면 1개, 지시마다 1번씩만 실행했습니다. 장면을 늘리면 값이 달라질 수 있습니다.
- **카메라 화질 변경의 원인:** 잡음, 가림, 프레임 누락 가운데 무엇이 성공률을 떨어뜨렸는지 나눠서 시험하지 않았습니다.
- **공개 모델이 없는 태스크:** Wuji 손, 전신 이동, 생활 공간 태스크는 대역 서버로만 실행해 작업 성능을 알 수 없습니다.
- **다른 장면:** 태스크 161개를 장면 1개씩만 실행했습니다. 모든 장면이 정상이라는 뜻은 아닙니다.
- **사무실 태스크의 시작 높이:** 수정 방법은 사무실 태스크 5개에서만 시험했고, 다른 태스크에 주는 영향은 확인하지 않았습니다.
- **렌더러 경고:** 바닥만 있는 G2 장면을 PhysX로 실행할 때 `tf_scene set_xform_mat failed` 경고가 약 1초마다 나왔습니다. 로봇 영상은 정상이었지만 원인은 찾지 못했습니다.
- **화면 모드:** 모든 시험은 화면 없이 실행했습니다.

## 다음 단계

1. 태스크마다 장면 수를 늘려 기준 모델의 평균 성공률을 구합니다.
2. 연구실에서 학습한 모델을 같은 태스크에 연결해 기준 모델과 비교합니다.

## 관련 자료

- [Genie Sim · MDE 천 접기 비교](genie-sim-mde-fold.md)
- [공개 시뮬레이션 환경](manufacturing-data-factory-rfm/public-sim-envs.md)
- [Genie Sim 저장소](https://github.com/AgibotTech/genie_sim)
