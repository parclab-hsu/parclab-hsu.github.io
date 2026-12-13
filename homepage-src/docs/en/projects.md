---
noindex: true
---

# Projects

Government-funded, industry-collaboration and in-house research projects at PARC Lab. Detailed project pages are written in Korean.

<div class="parc-legend" markdown>
<span class="parc-status on">Ongoing</span> 5
<span class="parc-status plan">Planned</span> 2
<span class="parc-status done">Completed</span> 6
</div>

---

## :material-progress-clock: Ongoing Projects

<div class="grid cards" markdown>

-   <span class="parc-status on">Ongoing</span> <span class="parc-kind">National R&D · MOTIR</span>

    [__HSU RFM HUB · Manufacturing Robot Data Factory__](../projects/hsu-rfm-hub.md)

    ---

    **National R&D project of the Ministry of Trade, Industry and Resources (MOTIR, 산업통상부): 「로봇 데이터팩토리 구축 및 로봇파운데이션모델(RFM) 개발」 — Building a Robot Data Factory and Developing Robot Foundation Models (RFM)** (Announcement No. 2026-549). Following project selection, we are preparing the agreement while carrying out research on data augmentation that links real and virtual environments. We reproduce real failures in representative manufacturing tasks and augment recovery episodes to evaluate the performance of robot foundation models (RFM).

    `RFM` · `VLA` · `MCAP` · `LeRobot` · `Data Augmentation`

    [:octicons-arrow-right-24: RFM Hub](../projects/hsu-rfm-hub.md) · [:octicons-arrow-right-24: Development status](../projects/robot-data-factory-development.md) · [:octicons-arrow-right-24: Annual research plan](../projects/manufacturing-data-factory-rfm/roadmap.md) · [:octicons-arrow-right-24: Technical details](../projects/manufacturing-data-factory-rfm/technical.md)

-   <span class="parc-status on">Ongoing</span> <span class="parc-kind">In-house research</span>

    [__Manufacturing Deformation Engine (MDE)__](../projects/mde.md)

    ---

    An Isaac Sim–based engine that computes how parts deform and what traces remain after robot contact. It automatically generates per-material Material Profiles, swappable Response Models, per-part cumulative history, and training ground truth (contact, deformation and failure events). We have run pressing tests on five materials and paper-cup grasping with an Allegro Hand, and are preparing calibration against real measurements.

    `Isaac Sim` · `Allegro Hand` · `Deformation` · `Contact Mechanics` · `Robot Learning Data`

    [:octicons-arrow-right-24: Details](../projects/mde.md) · [:octicons-arrow-right-24: Results (videos, torque)](https://parclab-hsu.github.io/hsu-mde/)

-   <span class="parc-status on">Ongoing</span> <span class="parc-kind">In-house research</span>

    [__PARC RFM v0.1 · Deformation-Aware Robot Foundation Model__](../projects/parc-rfm.md)

    ---

    We couple public robot foundation models (RFM) and VLAs with MDE to build a robot manipulation model that completes the task without damaging the object. In our first measurement, ACT and SmolVLA lifted every paper cup (task success 100 %) but crushed all of them by the MDE criterion (MDE success 0 %). We are building MDE-Bench to measure this gap. The PARC-owned MDE coupling core stays fixed while the robot model is a swappable module, so newly released models are attached and checked with the same procedure. A coupling method that works across models and a standalone foundation model are evaluated as separate claims. As of December 2026, three post-trained models (ACT, SmolVLA, π0.5) have been measured; the first coupling experiments have not yet shown a significant improvement. (Details page in Korean.)

    `RFM` · `VLA` · `MDE` · `Deformation-Aware` · `Benchmark`

    [:octicons-arrow-right-24: Details (Korean)](../projects/parc-rfm.md)

-   <span class="parc-status on">In Development</span> <span class="parc-kind">Education infrastructure</span>

    [__HSU Physical AI Education Cluster (HSU-PAC)__](projects/hsu-pac.md)

    ---

    A Physical AI education and research platform for 30 students that runs training, simulation, real-robot validation and retraining as one loop. RTX PRO 6000 Blackwell GPU servers, a 100GbE core network, shared NAS and HILS connect to a reconfigurable test space for home, manufacturing and autonomous-driving scenarios (S1–S9). An LG Electronics CLOiD education and research hub and a 2027 Physical AI bootcamp are in progress.

    `RTX PRO 6000` · `Isaac Sim` · `HILS` · `Reconfigurable Testbed` · `Bootcamp` · `LG CLOiD`

    [:octicons-arrow-right-24: Details](projects/hsu-pac.md) · [:octicons-arrow-right-24: LG Electronics CLOiD Education & Research Hub](projects/hsu-pac-lg-cloid.md)

-   <span class="parc-status on">Ongoing</span> <span class="parc-kind">In-house research</span>

    [__Mobile Manipulator (AMR + Manipulator)__](../projects/mobile-manipulator.md)

    ---

    A platform that mounts a FAIRINO FR16 collaborative robot (16 kg payload, 1,034 mm reach) on an autonomous mobile base to perform locomotion and manipulation as one task. FAST-LIO2 odometry, slam_toolbox, Nav2 (MPPI) and arm control run as function-specific containers on a Jetson Orin NX. The base was sized from a tip-over safety factor calculation.

    `ROS 2 Jazzy` · `Jetson Orin NX` · `FAIRINO FR16` · `Livox Mid-360` · `Nav2` · `MoveIt 2`

    [:octicons-arrow-right-24: Details](../projects/mobile-manipulator.md)

-   <span class="parc-status on">Ongoing</span> <span class="parc-kind">In-house research</span>

    __EtherCAT-based Real-Time Motion Control__

    ---

    A high-speed real-time control system built on an EtherCAT master: multi-axis synchronization of industrial servo drives, DS402 profile implementation and Linux RT optimization, applied to mobility platforms and collaborative robots.

    `EtherCAT` · `SOEM` · `Linux RT` · `DS402` · `C/C++` · `ROS 2`

</div>

---

## :material-lightbulb-on-outline: Planned Projects

<div class="grid cards" markdown>

-   <span class="parc-status plan">Planned</span> <span class="parc-kind">Industry collaboration</span>

    [__HD Hyundai Robotics · Robot Calibration with Infrared Optical Tracking__](../projects/hd-robotics-ots-calibration.md)

    ---

    A planned automatic calibration system that measures the 3D position and orientation of the robot end effector with an infrared stereo camera and robot-mounted rigid-body markers, and links the result to existing compensation algorithms. It covers handling of occlusion and automated measurement, compensation and verification procedures.

    **Development targets** — absolute position error ≤ 0.5 mm · orientation error ≤ 0.1° · OTS spatial resolution ≤ 0.05 mm (targets, not achieved results).

    `Optical Tracking` · `Infrared Stereo Vision` · `Robot Calibration` · `In-Line Automation`

    [:octicons-arrow-right-24: R&D plan](../projects/hd-robotics-ots-calibration.md) · [:octicons-arrow-right-24: Key papers & trends](../projects/hd-robotics-ots-literature.md) · [:octicons-arrow-right-24: Concept & simulation](../projects/hd-robotics-ots-concept.md)

-   <span class="parc-status plan">Planned</span> <span class="parc-kind">In-house research</span>

    __Physical AI–based Quality Inspection with Collaborative Robots__

    ---

    An automated system that evaluates the tactile quality of home appliances with a collaborative robot, F/T sensor and vision. It analyzes haptic parameters such as peak force, hysteresis, DTW and CV% and classifies them with ML.

    `Collaborative Robot` · `F/T Sensor` · `Haptics` · `ML` · `Quality Inspection`

</div>

---

## :material-check-decagram-outline: Completed Projects

<div class="grid cards" markdown>

-   <span class="parc-status done">Completed</span> <span class="parc-kind">Industry collaboration</span>

    [__Hyundai Motor L-Project · 12-Axis Lunar Rover HILS__](../projects/l-project-hils.md)

    ---

    A project with the Hyundai Motor L-Project team. We developed a drivetrain HILS for a 12-axis rover with four-wheel independent steering and active suspension: a three-layer closed loop of Navigation (Jetson) – HILS board (STM32H7, micro-ROS) – simulation PC (Isaac Sim), an EPOS4 CANopen emulator (12-axis software protocol testing), and node health monitoring.

    `ROS 2` · `micro-ROS` · `STM32H7` · `CANopen` · `4WS` · `Isaac Sim`

    [:octicons-arrow-right-24: Details](../projects/l-project-hils.md) · [:octicons-arrow-right-24: Interim report](../projects/l-project-interim.md) · [:octicons-arrow-right-24: Rover USD](../projects/l-project-usd-asset.md) · [:octicons-arrow-right-24: Terrain deformation analysis](../projects/l-project-deformation.md) · [:octicons-arrow-right-24: Next-year proposal](../projects/l-project-terramechanics.md) · [:octicons-arrow-right-24: Active suspension RL](../projects/l-project-active-suspension.md)

-   <span class="parc-status done">Completed</span> <span class="parc-kind">Industry collaboration</span>

    [__Connecteve · Medical & Surgical Robot Core Components__](../projects/connecteve-shenzhen-partnership.md)

    ---

    We reviewed the technical suitability of a 3D vision sensor and robot actuators for Connecteve's orthopedic surgical robot: the optical characteristics and large-object scan accuracy of Revopoint POP 3 Plus / POP 4, and the core components, aging tests, QDD development and long-term supply terms of ZeroErr actuators.

    `Surgical Robot` · `3D Scanner` · `Robot Actuator` · `OEM/ODM` · `Medical Robotics`

    [:octicons-arrow-right-24: Meeting agenda](../projects/connecteve-shenzhen-partnership.md) · [:material-translate: 中文版](../projects/connecteve-shenzhen-partnership-zh.md)

-   <span class="parc-status done">Completed</span> <span class="parc-kind">Industry collaboration</span>

    __LG Electronics Hand Project · 10-Axis Robot Hand Motor Driver__

    ---

    In joint research with LG Electronics, we developed a motor driver for a 10-axis robot hand: the driver board, control firmware based on the CiA 402 profile, fault protection including phase loss and overcurrent, and a diagnostic CLI.

    `Robot Hand` · `BLDC` · `FOC` · `CiA 402` · `Embedded Firmware` · `Fault Protection`

-   <span class="parc-status done">Completed</span> <span class="parc-kind">Industry contract</span>

    [__Appliance Door Speed Measurement (ArUco)__](../projects/door-motion-aruco.md)

    ---

    We measured position and speed profiles of hinged doors and sliding drawers at 30 fps with a fixed camera and paired ArUco markers. Compared with the previous code, the usable rate under reflective-strip conditions rose from 0 to 59–100 %, high-speed position error fell from 2.32 to 0.31 mm, and processing time fell from 3.1–3.7 to 2.2–2.5 ms.

    `OpenCV` · `ArUco` · `Pose Estimation` · `Rolling Shutter` · `Jetson Nano`

    [:octicons-arrow-right-24: Report](../projects/door-motion-aruco.md)

-   <span class="parc-status done">Completed</span> <span class="parc-kind">In-house research</span>

    __Smart Mobility Assist System (HSU Smart Cart)__

    ---

    A walking-assist mobility system for people with limited mobility. We implemented load-cell-based admittance control and differential-drive kinematics on a 300 kg-class platform with dual 500 W motors.

    `Admittance Control` · `Differential Drive` · `Load Cell` · `Python` · `Arduino`

-   <span class="parc-status done">Completed</span> <span class="parc-kind">Clinical study</span>

    __Clinical Effect Verification of a Wearable Walking-Assist Robot__

    ---

    A study applying a wearable walking-assist robot with older adults at the Seongbuk Senior Welfare Center. We assessed walking ability with the 10MWT, surveyed psychological and social acceptance, and wrote the performance indicator report.

    `Wearable Robot` · `Clinical Study` · `10MWT` · `Data Analysis`

</div>

---

## :material-handshake-outline: Partners

<div class="grid cards" markdown>

-   :material-rocket-launch:{ .lg .middle } __KASA (Korea AeroSpace Administration)__

    ---

    MBSE / digital twin research for lunar exploration missions. We are developing an OmniLRS-based lunar surface simulation and an integrated HILS-RL platform.

    <span class="parc-status on">Ongoing</span>

-   :material-car-connected:{ .lg .middle } __Hyundai Motor Company__

    ---

    We co-developed a 12-axis drivetrain HILS system for a lunar exploration rover with the L-Project team: a three-layer closed-loop verification environment, an EPOS4 CANopen emulator, and analyses of terrain deformation and active suspension RL. We also proposed a follow-up terramechanics project.

    <span class="parc-status done">Completed</span> [L-Project 12-axis HILS](../projects/l-project-hils.md)

-   :material-hand-back-right:{ .lg .middle } __LG Electronics__

    ---

    In joint research, we developed a motor driver for a 10-axis robot hand: the driver board, CiA 402–based control firmware, and fault protection and diagnostics.

    <span class="parc-status done">Completed</span> LG Electronics Hand Project

-   :material-robot-industrial:{ .lg .middle } __HD Hyundai Robotics__

    ---

    We are planning joint research on automatic calibration with infrared optical tracking (OTS) to improve the position and orientation accuracy of industrial robots. The R&D plan, a review of key papers and trends, and the development concept with design simulations are published.

    <span class="parc-status plan">Planned</span> [OTS robot calibration](../projects/hd-robotics-ots-calibration.md)

-   :material-medical-bag:{ .lg .middle } __Connecteve__

    ---

    An AI-based orthopedic surgical robot company. As technical advisor, PARC Lab reviewed the suitability and feasibility of core surgical robot components (3D vision sensor, robot actuators) and supported technical meetings with suppliers in Shenzhen (Revopoint, ZeroErr) on 2026-09-01.

    <span class="parc-status done">Completed</span> [Medical & surgical robot collaboration](../projects/connecteve-shenzhen-partnership.md)

-   :material-factory:{ .lg .middle } __MOTIR (Ministry of Trade, Industry and Resources) · National R&D Project__

    ---

    We take part in the consortium for 「로봇 데이터팩토리 구축 및 로봇파운데이션모델(RFM) 개발」 (Building a Robot Data Factory and Developing Robot Foundation Models, Announcement No. 2026-549), responsible for real–virtual data augmentation and RFM evaluation.

    <span class="parc-status on">Ongoing</span> [HSU RFM HUB](../projects/hsu-rfm-hub.md)

</div>
