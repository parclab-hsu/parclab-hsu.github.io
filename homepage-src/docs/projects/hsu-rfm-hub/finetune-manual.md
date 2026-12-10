---
title: RFM fine-tune 매뉴얼
description: 공개 로봇 파운데이션 모델(SmolVLA·X-VLA·π0·π0.5·π0-FAST·GR00T N1.7·WALL-OSS)의 구조·장단점과 16 GB GPU fine-tune 레시피
noindex: true
---

[PARC Lab](../../index.md) / [프로젝트](../../projects.md) / [HSU RFM HUB](../hsu-rfm-hub.md) / RFM fine-tune 매뉴얼

# RFM 모델별 아키텍처·장단점·fine-tune 매뉴얼

**기준: LeRobot 0.7.0, RTX 5080 16 GB, 2026-12-10 실측.** 진행 중인 측정이 끝나면 갱신합니다. 실측 진행 상황은 [RFM 실측 진행 현황](progress.md)에 있습니다.

!!! warning "먼저 읽을 것"
    이 문서의 행동 오차는 합성 SO-101 데이터(다음 행동 ≈ 현재 상태)에서 잰 값입니다. 현재 상태를 그대로 내는 기준선이 0.013으로,
    지금까지 fine-tune한 모든 모델보다 낫습니다. 표의 오차는 **레시피가 학습되는지와 자원 사용**을 보여 줄 뿐 모델 성능 순위가 아닙니다.
    모델 선택은 실측 셀 데이터와 시뮬레이터 성공률로 합니다. 공개 벤치마크 수치는 각 제작사 보고값입니다.

## 1. 공통 구조

조작 VLA는 거의 모두 **시각·언어 백본(VLM)** 과 **행동 생성기** 두 부분으로 되어 있다. 모델의 차이는 주로 행동 생성기를 어떻게 만들었는지에서 나온다.

| 행동 생성 방식 | 모델 | 원리 | 장점 | 단점 |
|---|---|---|---|---|
| Flow matching + 행동 전문가 | π0, π0.5, SmolVLA | VLM 옆에 작은 트랜스포머(행동 전문가)를 두고, 잡음에서 행동 묶음(chunk)으로 가는 흐름을 10단계로 적분 | 연속 행동이 매끄럽고 빠름(고정 10단계) | 전문가 크기가 작으면 표현력이 제한됨 |
| Flow matching + DiT 행동 헤드 | GR00T N1.7 | VLM 중간층 특징을 조건으로 받는 Diffusion Transformer(32블록)가 행동 묶음을 생성 | 헤드가 커서 표현력이 크고, 로봇별 인코더·디코더를 따로 둠 | 헤드 자체가 커서 학습 메모리가 큼 |
| Flow matching + soft prompt | X-VLA | 로봇(도메인)마다 학습되는 soft prompt를 정책 트랜스포머에 넣어 여러 로봇을 한 모델로 다룸 | 0.9B로 작고 빠름, 다중 로봇 적응이 쉬움 | 행동 공간이 고정(20차원) — 우리 6자유도는 잘라 씀 |
| 자기회귀 행동 토큰(FAST) | π0-FAST | 행동 묶음을 DCT로 압축한 뒤 BPE 토큰으로 바꿔 언어모델이 한 토큰씩 생성 | 별도 행동 헤드 없이 VLM 하나로 학습, 고주파 동작 표현 | 토큰을 하나씩 생성해 추론이 가장 느림, 정규화 범위에 민감 |
| 텍스트 + 행동 동시 생성 | WALL-OSS 0.5 | Qwen2.5-VL 기반, 하위 작업 텍스트와 flow 행동을 함께 출력 | 작업 중 질의·하위 작업 재지시 가능 | 4B로 무겁고 느림(386 ms), 라이선스 미표기 |

공통 입력 처리:
- **상태·행동 차원 맞춤.** π 계열은 최대 32차원, GR00T는 132차원, X-VLA는 20차원, WALL-OSS는 26차원으로 고정돼 있다. 우리 6자유도는 0으로 채워(zero-pad) 넣고 출력은 앞 6차원만 쓴다. LeRobot 전처리기가 채우고, 우리는 학습 전에 차원·카메라 호환성을 자동 판정한다.
- **카메라 이름 맞춤.** 모델마다 기대하는 카메라 키가 다르다(π: `base_0_rgb`·`left_wrist_0_rgb`, X-VLA: `image`·`image2`, SmolVLA: `camera1`·`camera2`). LeRobot의 `--rename_map`으로 데이터셋 카메라 이름을 모델 이름으로 바꿔 넣는다.
- **행동 묶음(chunk).** 한 번 추론에 여러 스텝을 낸다(π 50, GR00T 40, WALL-OSS 32, X-VLA 30). 지연은 묶음 하나를 만드는 시간이다.

---

## 2. 모델별 정리

### 2.1 SmolVLA (0.45B, Apache-2.0)

**아키텍처.** SmolVLM2-500M의 앞 16층만 쓰는 VLM + 폭 0.75배의 flow matching 행동 전문가. 전문가는 VLM 특징에 cross-attention을 하고 2층마다 self-attention을 섞는다. 행동 묶음 50, 적분 10단계. 기본 설정이 비전 인코더 동결·전문가만 학습이다.

| 장점 | 단점 |
|---|---|
| 가장 가볍다(추론 0.9 GB, 학습 3.8 GB, 11 step/s) | 용량이 작아 복잡한 작업·다중 로봇 일반화가 약함(LIBERO 87.3, 공개 보고) |
| SO-100/101 커뮤니티 데이터로 사전학습돼 우리 로봇과 가깝다 | 큰 모델 대비 언어 지시 이해가 약함 |
| Apache-2.0, 상용 제약 없음 | |

**16 GB 레시피:** LeRobot 기본 그대로(비전 동결, 전문가 학습). LoRA 불필요.

```bash
lerobot-train --dataset.repo_id=<데이터셋> --policy.push_to_hub=false --steps=1000 --batch_size=8 \
  --policy.path=lerobot/smolvla_base \
  --rename_map='{"observation.images.front":"observation.images.camera1","observation.images.wrist":"observation.images.camera2"}'
```

실측(1,000 step): 학습 100M/450M, 3.8 GB, 11.0 step/s. 평가 오차 0.066 → 0.032, 추론 81 ms.

**용도:** 파이프라인 시험, 빠른 반복 실험, 저사양 배포 기준선.

### 2.2 X-VLA (0.9B, Apache-2.0)

**아키텍처.** Florence-2 계열 비전·언어 인코더 + 폭 1,024·16헤드 정책 트랜스포머(flow matching, 10단계). 로봇·데이터셋(도메인, 최대 30개)마다 soft prompt를 두어 한 모델이 여러 로봇을 다룬다. 행동 묶음 30, 상태·행동 20차원, 카메라 최대 3대.

| 장점 | 단점 |
|---|---|
| 작고 빠르다(추론 47 ms, 1.8 GB) | 출력 20차원을 우리 6차원으로 잘라 쓴다 |
| 공개 보고 성능이 높다(LIBERO 98.1, Simpler WidowX 95.8) | full fine-tune(879M)은 fp32 AdamW 상태만 14 GB라 16 GB에서 OOM |
| soft prompt로 새 로봇 적응 구조가 명확 | zero-shot 오차가 커서(0.37) 새 로봇에는 학습이 필수 |

**16 GB 레시피:** VLM 비전·언어 인코더 동결, 정책 트랜스포머·soft prompt 학습(311M).

```bash
lerobot-train --dataset.repo_id=<데이터셋> --policy.push_to_hub=false --steps=1000 --batch_size=8 \
  --policy.path=lerobot/xvla-base \
  --rename_map='{"observation.images.front":"observation.images.image","observation.images.wrist":"observation.images.image2"}' \
  --policy.freeze_vision_encoder=true --policy.freeze_language_encoder=true
```

실측: 11.2 GB, 4.0 step/s. 평가 오차 0.372 → 0.083, 추론 45 ms.

**용도:** 작은 모델로 여러 로봇을 함께 다룰 때, 지연이 중요한 배포.

### 2.3 π0 (3.3B, Gemma 약관 — 상용 가능)

**아키텍처.** PaliGemma(SigLIP 비전 + Gemma 2B 언어) + Gemma 300M 행동 전문가. 두 트랜스포머가 층마다 attention을 공유(혼합 전문가 구조)하고 전문가가 flow matching으로 행동 묶음 50을 생성(10단계). 카메라 3슬롯(224×224), 상태·행동 32차원.

| 장점 | 단점 |
|---|---|
| 다중 로봇 대규모 사전학습, flow matching VLA의 표준 | 3.3B — 16 GB에서 full fine-tune 불가 |
| LeRobot에서 바로 실행 | Gemma 토크나이저가 게이트(라이선스 동의·토큰 필요) |
| | 같은 계열 π0.5가 대부분 벤치마크에서 우위 |

**16 GB 레시피:** π0.5와 같은 LoRA 레시피를 그대로 쓴다(2.4 참고, 모듈 이름 동일). 아직 실측하지 않았다.

**용도:** π0.5와의 비교 기준. 새 과제는 π0.5를 우선한다.

### 2.4 π0.5 (4.1B 측정값: PaliGemma 3B + 전문가 0.3B 등, Gemma 약관 — 상용 가능)

**아키텍처.** π0와 같은 PaliGemma(Gemma 2B) + Gemma 300M 행동 전문가 구조. 차이는 상태를 이산 토큰으로 언어 쪽에 넣고, 시간 조건을 전문가의 정규화층(adaRMS)에 넣으며, 더 넓은 데이터로 사전학습해 open-world 일반화를 높인 점이다. 행동 묶음 50, 10단계.

| 장점 | 단점 |
|---|---|
| 상용 가능한 모델 중 강건성 최상위(LIBERO-Plus 86.5, 공개 보고) | LeRobot 기본 LoRA로는 1,000 step에 수렴하지 않음(아래) |
| 16 GB에서 LoRA 학습 13.2 GB, 추론 8.9 GB로 여유 | 원본 가중치 fp32 14 GB — bf16으로 적재해야 함 |
| 우리 시험에서 가장 낮은 오차(0.021) | 학습이 느림(0.57 step/s, 1,000 step 30분) |

**16 GB 레시피(권장): 행동 전문가 전체 LoRA.**

```bash
lerobot-train --dataset.repo_id=<데이터셋> --policy.push_to_hub=false --steps=1000 --batch_size=8 \
  --policy.path=lerobot/pi05_base \
  --rename_map='{"observation.images.front":"observation.images.base_0_rgb","observation.images.wrist":"observation.images.left_wrist_0_rgb"}' \
  --peft.method_type=LORA --peft.r=32 \
  --policy.dtype=bfloat16 --policy.gradient_checkpointing=true \
  --policy.optimizer_lr=1e-4 --policy.scheduler_decay_lr=1e-5 \
  '--peft.target_modules=(.*\.gemma_expert\..*\.(self_attn\.(q|k|v|o)_proj|mlp\.(gate|up|down)_proj)|model\.(action_in_proj|action_out_proj|time_mlp_in|time_mlp_out))'
```

| 설정 | 학습 파라미터 | loss | 평가 오차 | 학습 메모리 |
|---|---|---|---|---|
| LeRobot 기본 LoRA(r=16, 전문가 q/v만, lr 2.5e-5) | 1.35M | 0.452 → 0.182 | 0.391 → 0.201 | 13.0 GB |
| **권장(r=32, 전문가 attn·mlp 전체, lr 1e-4)** | 14.1M | 0.444 → 0.012 | 0.391 → **0.021** | 13.2 GB |

기본 설정이 안 되는 이유: 학습 대상이 너무 작고, 기본 스케줄(warmup 1,000 step, 최대 2.5e-5)이 짧은 학습에서는 warmup도 끝나지 않는다.

**용도:** 상용 산출물의 1순위 정책 모델.

### 2.5 π0-FAST (2.9B, Gemma 약관 — 상용 가능)

**아키텍처.** PaliGemma(Gemma 2B) 하나만 쓴다. 행동 묶음(50스텝)을 DCT로 주파수 계수로 바꾸고 BPE로 압축한 **FAST 행동 토큰**을 언어모델이 자기회귀로 생성한다. 상태도 [-1, 1] 범위를 256 bin으로 나눈 토큰으로 넣는다. 별도 행동 전문가가 없다.

| 장점 | 단점 |
|---|---|
| 구조가 단순(VLM 하나), 언어모델 학습 기법을 그대로 씀 | 토큰을 하나씩 생성해 추론이 가장 느림(298 ms) |
| 고주파·정밀 동작 표현에 유리하다고 보고됨 | **base 체크포인트는 zero-shot 측정 불가**(base가 내는 토큰 형식이 LeRobot 디코더가 기대하는 형식과 다름) |
| | 상태·행동이 [-1, 1]을 벗어나면 bin이 깨짐 — 정규화를 바꿔야 함 |
| | 16 GB에서 학습 피크 15.1 GB로 한계에 가깝고 가장 느림(0.37 step/s) |

**16 GB 레시피:** 언어모델 전체 LoRA + **MIN_MAX 정규화**(필수).

```bash
lerobot-train --dataset.repo_id=<데이터셋> --policy.push_to_hub=false --steps=1000 --batch_size=8 \
  --policy.path=lerobot/pi0fast-base \
  --rename_map='{"observation.images.front":"observation.images.base_0_rgb","observation.images.wrist":"observation.images.left_wrist_0_rgb"}' \
  --peft.method_type=LORA --peft.r=32 \
  --policy.dtype=bfloat16 --policy.gradient_checkpointing=true \
  --policy.optimizer_lr=1e-4 --policy.scheduler_decay_lr=1e-5 \
  '--policy.normalization_mapping={"VISUAL":"IDENTITY","STATE":"MIN_MAX","ACTION":"MIN_MAX"}' \
  '--peft.target_modules=.*language_model\.layers\.\d+\.(self_attn\.(q|k|v|o)_proj|mlp\.(gate|up|down)_proj)'
```

실측: 39.2M/3,489M, 학습 0.37 step/s, 피크 15.4 GB. 디코딩 오류는 모든 체크포인트에서 0회, 추론 298 ms·7.5 GB.

| 학습 | loss(토큰 cross-entropy) | 평가 오차 |
|---|---|---|
| 1,000 step 단독 실행 | 11.4 → 1.40 | 0.129 |
| 3,000 step 실행의 1,000 step 시점 | 1.20 | 0.073 |
| 3,000 step 실행의 2,000 step 시점 | 0.80 | **0.050** |
| 3,000 step 실행의 3,000 step 시점 | 0.41 | 0.055 |

같은 1,000 step이라도 3,000 step 일정으로 돌린 쪽이 낫다(0.129 → 0.073). 학습률 일정이 전체 step 수에 맞춰 늘어나 같은 시점의 학습률이 달라서다. 2,000 step 이후에는 loss가 계속 내려가도 평가 오차가 줄지 않아(0.050 → 0.055) 학습 데이터(6에피소드)에 맞춰지기 시작한 것으로 본다. **이 데이터 규모에서는 3,000 step 일정으로 2,000 step 체크포인트를 쓴다(학습 약 1.5시간).** 데이터가 늘면 다시 정한다.

**용도:** 정밀·고주파 동작 비교군. 지연 요구가 낮은 작업.

### 2.6 GR00T N1.7 (3B, NVIDIA Open Model License — 상용 가능)

**아키텍처.** Cosmos-Reason2-2B VLM(16번째 층 특징 사용) + **DiT 행동 헤드**(32블록, 32헤드×48, adaptive norm, self/cross-attention 교차) flow matching. 로봇(embodiment)마다 state encoder·action encoder·action decoder를 따로 두고(최대 32종), 상태·행동은 132차원, 행동 묶음 40. 체크포인트는 비전 1.52B가 fp32, 나머지 1.62B가 bf16인 혼합 정밀도다.

| 장점 | 단점 |
|---|---|
| 휴머노이드·양팔 cross-embodiment, Isaac Sim·Cosmos 생태계 연계 | 새 로봇(`new_embodiment`)의 인코더·디코더는 사전학습되지 않음 — zero-shot 무의미 |
| 추론이 빠름(76 ms, 9.4 GB) | LeRobot 기본 학습(projector·DiT·vlln 1.62B)은 16 GB에서 OOM |
| LeRobot 0.7 내장 `groot` 정책으로 원본 체크포인트 실행 | 백본 Cosmos-Reason2-2B가 게이트(약관 동의) |
| | 원본 `embodiment_id.json`에 `new_embodiment`가 없어 LeRobot이 경고 없이 id 0으로 바꿈 — 학습·평가 모두 id 10으로 고정해야 함 |

**16 GB 레시피:** DiT LoRA + 로봇별 인코더·디코더 전체 학습, bf16 유지. LeRobot은 `--policy.path` 없이 PEFT를 허용하지 않으므로, 원본 `nvidia/GR00T-N1.7-3B`를 `groot` 정책(`base_model_path`, `embodiment_tag=new_embodiment`)으로 적재해 `save_pretrained`로 LeRobot 체크포인트를 먼저 만든다. 이때 저장된 config의 device·dtype이 cpu·float32로 남지 않게 cuda·bfloat16으로 고친다.

```bash
lerobot-train --dataset.repo_id=<데이터셋> --policy.push_to_hub=false --steps=1000 --batch_size=8 \
  --policy.path=<LeRobot 형식으로 내보낸 GR00T N1.7> --policy.dtype=bfloat16 \
  --peft.method_type=LORA --peft.r=16 \
  '--peft.target_modules=.*action_head\.model\.transformer_blocks\.\d+\.(attn1\.(to_q|to_k|to_v|to_out\.0)|ff\.net\.(0\.proj|2))' \
  '--peft.full_training_modules=["state_encoder","action_encoder","action_decoder"]'
```

실측: 340M/3,484M, 15.4 GB, 5.2 step/s. 평가 오차 0.508 → 0.054, 추론(병합 후) 77 ms.

**용도:** 상용 2순위·양팔/휴머노이드 확장 후보. DROID 체크포인트가 있어 π0.5와 같은 조건 비교가 가능하다.

### 2.7 WALL-OSS 0.5 (4B, 라이선스 미표기)

**아키텍처.** Qwen2.5-VL 기반 VLM + flow 행동 가지. 하위 작업 텍스트와 행동을 함께 생성한다(손실 가중 flow 1.0, text 0.1). 행동 묶음 32, 26차원, 카메라 448×448.

| 장점 | 단점 |
|---|---|
| 작업 중 장면 질의·하위 작업 재지시 — 실패 후 복구 지시 실험에 적합 | 라이선스 미표기 → 연구용 평가만 |
| | 추론이 느림(386 ms), 8.0 GB |
| | fine-tune 미측정 |

### 2.8 16 GB에서 실행 불가

| 모델 | 이유 |
|---|---|
| DM0.5 | 추론만으로 15.1 GB 초과(OOM). RTX PRO 6000급 필요 |
| LingBot-VLA(8B) | 추론·학습 모두 16 GB 초과 예상(미측정) |

---

## 3. fine-tune 절차

### 3.1 순서

1. **데이터 분리.** LeRobot v3 데이터셋을 학습용과 **다른 에피소드의 평가용**으로 나눈다. 같은 에피소드로 평가하면 과적합을 못 본다.
2. **호환성 확인.** 상태·행동 차원, 카메라 수와 이름, GPU 메모리를 모델 요구와 맞춰 보고 `--rename_map`을 정한다.
3. **가중치 로컬 캐시.** 네트워크 드라이브에서 바로 mmap으로 읽으면 연결이 흔들릴 때 프로세스가 죽고 적재도 느렸다. 로컬 NVMe에 받아 쓴다.
4. **학습.** 2절의 모델별 `lerobot-train` 명령을 쓴다. 3B급은 LoRA·bf16·gradient checkpointing이 16 GB의 전제다.
5. **LoRA 병합.** 학습된 어댑터를 PEFT `merge_and_unload()`로 기본 가중치에 합쳐 `save_pretrained`로 따로 저장한다. CPU에서 해도 1분 남짓이다(π0.5 66 s, RAM 약 27 GB). 저장할 때 학습에 쓴 `rename_map`으로 정책을 만들어야 카메라 특징이 맞는다.
6. **평가.** 평가용 에피소드에서 zero-shot(원본)과 fine-tune(병합본)을 같은 프레임으로 재고, **현재 상태를 그대로 내는 기준선**과 함께 본다. 이 기준선보다 나쁘면 모델이 상태 이상의 정보를 쓰지 못한 것이다.

### 3.2 LoRA를 병합해야 하는 이유

| 모델 | 지연 base / 어댑터 / 병합 | 피크 VRAM 어댑터 → 병합 체크포인트 |
|---|---|---|
| π0.5 | 122 / 167 / 121 ms | 8.92 → 8.87 GB |
| GR00T N1.7 | 76 / 94 / 75 ms | 11.71 → 9.44 GB |

병합 전후 오차는 같다(샘플링 잡음 범위). 배포와 평가는 병합 체크포인트로 한다.

### 3.3 레시피 고르기

| GPU 메모리 | 0.5B급(SmolVLA) | 1B급(X-VLA) | 3B급(π0.5, π0-FAST, GR00T) |
|---|---|---|---|
| 16 GB | 기본 학습 | 인코더 동결 | LoRA + bf16 + gradient checkpointing |
| 96 GB급(RTX PRO 6000) | 기본 학습 | full fine-tune 가능(예상) | full fine-tune 가능(예상, 미측정) |

### 3.4 문제 해결

| 증상 | 원인 | 조치 |
|---|---|---|
| 학습 시작 직후 CUDA OOM(3B급) | fp32로 캐스팅됨(GrootConfig 기본 float32 등) | `--policy.dtype=bfloat16` |
| full fine-tune OOM | AdamW 상태가 파라미터의 2배 메모리 | 인코더 동결 또는 LoRA |
| loss가 거의 안 내려감 | LoRA 대상이 너무 작음, warmup이 학습 길이보다 김 | 대상 확대(attn+mlp 전체), lr 1e-4 |
| `--policy.path` 없이 PEFT 거부 | LeRobot 제약 | 원본 GR00T를 LeRobot 체크포인트로 내보낸 뒤 학습 |
| GR00T 학습이 CPU에서 돎 | 내보낸 config의 device=cpu | 저장 후 config를 cuda로 고침 |
| π0-FAST `Error decoding tokens` | base zero-shot 형식 불일치, 정규화 범위 이탈 | MIN_MAX 정규화로 fine-tune |
| `Feature mismatch between dataset and policy` | 카메라 이름 불일치 | 학습·병합·평가에 같은 `--rename_map` |
| 가중치 적재 중 프로세스 종료 | 네트워크 드라이브 mmap 불안정 | 로컬 NVMe에 복사 |

### 3.5 시뮬레이터 성공률 평가(LIBERO)

open-loop 행동 오차는 모델 비교에 약하다(합성 데이터에서는 상태 복사 기준선이 더 좋다). 정책을 실제로 돌려 **성공률**을 재는 것이 기준이다. LeRobot 공개 체크포인트로 재현한 절차다.

```bash
# 환경: LeRobot 0.7 + hf-libero 0.1.5 + robosuite 1.4.0 + mujoco 3.8 (헤드리스는 EGL)
export MUJOCO_GL=egl
lerobot-eval --policy.path=lerobot/pi05_libero_finetuned_v044 --policy.device=cuda --policy.dtype=bfloat16 \
  --policy.n_action_steps=10 \
  --env.type=libero --env.task=libero_spatial --eval.batch_size=1 --eval.n_episodes=10 --output_dir=out/spatial
# task: libero_spatial · libero_object · libero_goal · libero_10 (각 작업 10개)
```

**`n_action_steps`를 반드시 기록한다.** 같은 체크포인트(RTX 5080, 작업 10개 × 10회)에서:

| suite | 체크포인트 기본값 50(묶음 전체 실행) | 10(10개마다 재예측) | OpenPI 보고 |
|---|---|---|---|
| Spatial | 85 % | 99 % | 98.8 % |
| Object | 93 % | 100 % | 98.2 % |
| Goal | 89 % | 93 % | 98.0 % |
| Long(LIBERO-10) | 86 % | 95 % | 92.4 % |
| 평균 | 88.3 % | **96.75 %** | 96.85 % |

- 체크포인트의 `config.json`은 `n_action_steps=50`이지만, 공개 결과는 10으로 잰 값이다. 설정 하나로 suite별 4–14 %p 차이가 난다. 다른 기관 결과와 비교할 때 이 값과 에피소드 수를 함께 적는다.

**모델별 LIBERO 평가 설정**(LeRobot 공식 LIBERO 체크포인트, LeRobot 0.7):

| 체크포인트 | 추가 인자 | 이유 |
|---|---|---|
| `lerobot/pi05_libero_finetuned_v044` | `--policy.n_action_steps=10` | 기본값 50은 공개값보다 평균 8.5 %p 낮음 |
| `lerobot/pi0_libero_finetuned_v044` | `--policy.n_action_steps=10 --policy.dtype=bfloat16` | π0.5와 같은 이유 |
| `lerobot/smolvla_libero` | `--rename_map='{"observation.images.image":"observation.images.camera1","observation.images.image2":"observation.images.camera2"}'` | 학습 때 카메라 이름(`train_config.json`의 rename_map) |
| `lerobot/xvla-libero` | `--env.control_mode=absolute` | 행동이 **절대** 말단 목표(위치 + 6D 회전 → 축-각). 환경 기본값(relative)으로 돌리면 성공률 0 % |
| `lerobot/pi0fast-libero-v044` | `--rename_map='{"observation.images.image":"observation.images.base_0_rgb","observation.images.image2":"observation.images.left_wrist_0_rgb"}'` + 상태 shape 수정본 | 체크포인트 `config.json`이 상태를 패딩 크기(32)로 적어 LeRobot 0.7의 형상 검사에서 거절됨. 정규화 통계는 8차원이므로 사본의 `config.json`·전처리 설정에서 `observation.state` shape만 8로 고친다. **이렇게 해도 LeRobot 0.7에서는 디코딩 단계에서 멈춘다**(모델이 `Action:` 대신 `Subtask:`를 냄). LeRobot 0.4.4 환경이 필요하다 |

- 성공률이 0 %면 모델보다 설정(제어 모드·카메라 이름·행동 형식)을 먼저 의심한다.
- `compile_model: true` 체크포인트(π0·π0.5)는 첫 에피소드 전에 CUDA graph를 캡처한다. **같은 GPU에서 다른 평가를 동시에 돌리면 캡처가 깨져 실패한다**(`cudaErrorStreamCaptureInvalidated`). 평가는 한 번에 하나씩.
- 첫 실행은 LIBERO 설정 질문에 표준입력으로 답해야 한다(`< /dev/null` 또는 `n`). 자산은 `~/.cache/libero/assets`.
- 체크포인트가 `compile_model: true`(max-autotune)라 프로세스마다 첫 에피소드 전 컴파일에 약 3.5분이 걸린다. 이후 에피소드당 5–10초.
- CLOiD 과제도 같은 방식으로 시뮬레이터에 정책을 붙여 성공률을 잰다.

---

## 4. 다음 갱신

- π0-FAST 3,000 step: 체크포인트 1k·2k·3k별 오차 — 학습 길이 권장값을 2.5절에 반영
- 실측 셀 데이터: 같은 레시피로 실측만 대 실측 + 증강 비교
