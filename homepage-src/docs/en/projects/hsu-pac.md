---
noindex: true
---

# Hansung University Physical AI Education & Research Platform (HSU-PAC)

> **⚠ Internal use only — do not copy or distribute externally**

<span class="parc-status on">In development</span> · Hansung University Physical AI Computing Platform

!!! abstract "HSU-PAC — a Physical AI campus where students learn, simulate and prove it on real robots"
    HSU-PAC is Hansung University's Physical AI education and research platform. It runs
    **AI training → simulation → real-robot validation → retraining on new data** as one loop,
    in one space and on one network.
    Students connect from a laptop to the campus GPU servers, train robots in Isaac Sim, and check
    the results on real robots in home, manufacturing and autonomous-driving test spaces within the
    same semester. Linking the AI Big Data Lab (Engineering Building B1) and Sangsang Park Plus, it is
    **being built for regular classes from spring 2027**.

> **Within one semester, a robot trained in simulation moves in a real space.**

<figure markdown>
  [![HSU-PAC concept diagram: one Physical AI loop between a space to think and a space to move](../../assets/hsu-pac-concept-en.webp){ loading=lazy }](../../assets/hsu-pac-concept-en.webp){ target=_blank title="View larger" }
  <figcaption>Concept diagram: train in the AI lab, verify on real robots such as LG Electronics CLOiD, and retrain on real data. Solid lines show the year-1 build scope; dashed lines show year-2+ expansion and items planned once CLOiD is in place.</figcaption>
</figure>

[:material-cube-outline: Explore the 3D space model](../../assets/hsu-pac-3d/index.html?lang=en){ .md-button .md-button--primary target=_blank } [:material-robot-outline: LG Electronics CLOiD home scene (3D)](../../assets/hsu-pac-3d/index.html?lang=en&scen=S3&view=cloid){ .md-button target=_blank }

---

## Key Strengths

<div class="grid cards" markdown>

-   :material-sync:{ .lg .middle } __Education where data flows in a loop__

    ---

    Train → simulate → validate on hardware → retrain. Students run the whole Physical AI development cycle themselves.

-   :material-home-city-outline:{ .lg .middle } __Three industries in one space__

    ---

    A **reconfigurable test space** that switches between home, manufacturing and autonomous-driving modules: nine operating scenarios (S1–S9).

-   :material-server-network:{ .lg .middle } __GPU infrastructure built for teaching__

    ---

    Two RTX PRO 6000 Blackwell servers (96 GB per GPU) and a shared NAS on a **100GbE** core network, with 30 students connecting from their laptops.

-   :material-robot-industrial:{ .lg .middle } __Connected all the way to real control__

    ---

    Jetson Orin · STM32H723 HILS board · 12-axis EPOS4. The same control code runs in simulation and on hardware.

-   :material-account-group:{ .lg .middle } __Designed for 30 students at once__

    ---

    Five teams of six, Mission zones 1–5, isolated GPU sessions per team. The operating model was checked with discrete-event simulation.

-   :material-handshake-outline:{ .lg .middle } __Built with industry__

    ---

    Industry projects with Hyundai Motor Company and LG Electronics, the LG Electronics-led national Robot Data Factory and RFM project, and an **LG Electronics CLOiD education and research hub in progress**.

</div>

| 30 | 5 teams · 5 Missions | 9 test scenarios | 3 industry settings | 100GbE | 15-week curriculum |
|:---:|:---:|:---:|:---:|:---:|:---:|
| Students per class | Six per team | S1–S9 | Home · Manufacturing · Driving | Server and NAS core | Basics → Simulation → Hardware → Capstone |

Figures follow the build plan; regular classes are planned from spring 2027.

---

## Why It Is Needed

**Physical AI cannot be learned on a laptop alone.** Isaac Sim 5.0 needs a GPU with 16 GB of memory or more,
while a typical student laptop (RTX 4060 class) has 8 GB. HSU-PAC moves heavy computing to the campus platform
and uses student laptops as development and access terminals, so **every student works in the same
environment**.

| | Student laptop | HSU-PAC platform |
|---|---|---|
| Role | Coding · ROS 2 · remote access | Simulation · training · inference · rendering |
| GPU memory | About 8 GB | RTX PRO 6000 Blackwell **96 GB** · DGX Spark 128 GB unified memory (year 2) |
| Multiple users | Personal device | 30 students share it through accounts, containers and reservations |
| Link to hardware | None | Test spaces · HILS · sensor studio |

---

## System Architecture

**Student laptops, GPU servers, storage and real robots on one high-speed network.**

<figure markdown>
  ![HSU-PAC system architecture (v6 build plan)](../../assets/hsu-pac-architecture-v6-en.png){ loading=lazy }
  <figcaption>System architecture: 30 students reach the GPU servers through the aggregation and core switches, and trained policies go to robots in the test space through the HILS control network. Dashed items are year-2 and year-3 expansions.</figcaption>
</figure>

| Layer | Components | Role |
|---|---|---|
| Compute | Two RTX PRO 6000 Blackwell GPU servers, DGX Spark (year 2) | Isaac Sim · Isaac Lab reinforcement learning · synthetic data / VLM, VLA and large models |
| Network | Nexus core and C9300X aggregation (40/100G), 100GbE to each server and the NAS, VLAN separation | Bulk data on the core; six wireless APs added in year 2 |
| Data | Shared NAS plus backup storage (year 2) | Datasets, checkpoints and test logs in one place |
| Hardware | HILS control network, robots, sensors | Policy deployment and collection of test data |
| Cloud | AWS GPU burst | Temporary scale-out for end-of-semester training only |

> **Operating principle**: regular classes run on premises, large-model experiments on DGX Spark, and only temporary peak loads on AWS.

---

## Spaces: Where Robots Think and Where They Move

**The AI Big Data Lab (training, Engineering Building B1) and Sangsang Park Plus (hardware validation) are linked by circulation, communications and data.**

<figure markdown>
  ![Overall space and system layout](../../assets/hsu-pac-v6/s-03.jpg){ loading=lazy }
  <figcaption>AI Big Data Lab · five Mission zones · reconfigurable test space · sensor studio · server room (Korean)</figcaption>
</figure>

| Area | Setup | Role |
|---|---|---|
| AI Big Data Lab | 30 students, five teams of six, interactive whiteboard | Model development and training |
| Five Mission zones | M1 locomotion and driving · M2 vision and perception · M3 sensor calibration · M4 manipulation · M5 integration and collaboration | Team missions and projects |
| Reconfigurable test space | Shared driving track plus switchable home, manufacturing and driving setups | Real-robot validation |
| Sensor studio | Camera and LiDAR calibration, data collection | Data collection |
| Server room | GPU servers · NAS · equipment storage | Analysis and retraining |

**We start from the spaces we already have.** The existing lab and Sangsang Park Plus keep their walls, entrances, furniture and utilities; test equipment and network and compute infrastructure are added in stages.

<figure markdown>
  ![Existing spaces and how they will be used](../../assets/hsu-pac-v6/s-04.jpg){ loading=lazy }
  <figcaption>Existing spaces: AI Big Data Lab · Sangsang Park Plus (open area and team project zone) · Engineering Building B1 entrance (Korean)</figcaption>
</figure>


!!! tip "Explore in 3D"
    A 3D concept model built from the floor plan lets you switch between operating scenarios S1–S9.
    LG Electronics CLOiD appears in the home (S3), talks (S8) and exhibition (S9) scenes.
    Dimensions are approximate from the plan, and robots are generic shapes (not the actual product design).

    [:material-cube-outline: Open the 3D space model](../../assets/hsu-pac-3d/index.html?lang=en){ .md-button target=_blank }

---

## Reconfigurable Test Space: One Space, Nine Scenarios

**The track and infrastructure stay fixed; only the environment modules change to recreate home, factory and road settings.**

<figure markdown>
  ![Reconfigurable test space, scenarios S1–S9](../../assets/hsu-pac-v6/s-06.jpg){ loading=lazy }
  <figcaption>Operating scenarios S1–S9: everyday use · testing · classes · presentations and visits (Korean)</figcaption>
</figure>

| Testing | Classes | Sharing |
|---|---|---|
| S2 manufacturing · S3 home · S4 autonomous driving · S5 combined manufacturing and home | S6 autonomous-driving class · S7 lecture | S1 everyday use · S8 presentations · S9 exhibitions and visits |

=== "Home: household manipulation · HRI"

    <figure markdown>
      ![Home test environment](../../assets/hsu-pac-v6/s-08.jpg){ loading=lazy }
      <figcaption>The build-out preview is an AI-generated photo-style image (robot modelled on LG Electronics CLOiD), not a real photograph. Reference-case pictures are illustrations redrawn from real-world examples.</figcaption>
    </figure>

    Opening a refrigerator door and taking items out, picking and moving everyday objects, operating a
    washing machine and other appliances, and human–robot interaction. Demonstration data is collected
    through XR and glove teleoperation. This is the stage for humanoid training.

=== "Manufacturing: mobile manipulator"

    <figure markdown>
      ![Manufacturing test environment](../../assets/hsu-pac-v6/s-09.jpg){ loading=lazy }
      <figcaption>The build-out preview is an AI-generated photo-style image (robot modelled on LG Electronics CLOiD), not a real photograph. Reference-case pictures are illustrations redrawn from real-world examples.</figcaption>
    </figure>

    A mobile dual-arm robot recognizes, picks, hangs and stacks panels, repeats tasks at workbenches and
    conveyors, and compares a manufacturing digital twin against the real process.

=== "Autonomous driving: shared track · HILS"

    <figure markdown>
      ![Autonomous-driving test environment](../../assets/hsu-pac-v6/s-10.jpg){ loading=lazy }
      <figcaption>The build-out preview is an AI-generated photo-style image (robot modelled on LG Electronics CLOiD), not a real photograph.</figcaption>
    </figure>

    SLAM mapping and path following, lane, stop-line and sign recognition, obstacle avoidance, docking
    and return, and Sim-to-Real performance comparison. Linked to the Department of Future Mobility curriculum.

---

## Network and HILS: Simulation and Hardware on the Same Controller

<figure markdown>
  ![Network infrastructure and HILS integration](../../assets/hsu-pac-v6/s-05.jpg){ loading=lazy }
  <figcaption>Lab network (40/100G core and aggregation) and HILS control network (Korean)</figcaption>
</figure>

| Lab network | HILS control network |
|---|---|
| Nexus N9K core · C9300X aggregation, 40/100G core–aggregation link | Isaac Sim digital twin ↔ Jetson Orin (ROS 2) high-level control |
| GPU servers and shared NAS on 100GbE each | STM32H723 HILS board: **switches output between simulation and hardware** and stops automatically when commands are lost |
| Wireless controller and access points (year 2) | CANopen · EPOS4 × 12 axes for drive, steering and suspension |

The rover HILS developed in Hyundai Motor Company's L-Project has been adapted for teaching, so students
use the same control code in simulation and on hardware. (It has been verified in simulation mode; hardware operation follows with the test-space build-out.)

---

## Operating Model for 30 Students at Once

**Personal, team and shared resources are separated so that not everyone runs heavy simulations at the same time.**

| Practice | Unit | How it runs |
|---|---|---|
| Python · ROS 2 · Git | 30 individuals | Laptop or lightweight container |
| Isaac Sim | Per team | Isolated GPU partitions (MIG) with reservations |
| Isaac Lab reinforcement learning | Per team | GPU job queue |
| GR00T · VLA | Rotating by team | DGX Spark reservations |
| Large-scale fine-tuning | Per project | AWS burst |

```mermaid
sequenceDiagram
    participant S as Student laptop
    participant H as JupyterHub
    participant Q as GPU scheduler
    participant R as GPU server
    participant N as NAS
    S->>H: Log in with university account
    H->>S: Personal and team environment
    S->>Q: Submit simulation or training job
    Q->>R: Assign team session
    R->>N: Save logs, data and checkpoints
```

!!! success "Operating model checked in advance: discrete-event simulation (3-hour class × 30 runs)"
    | Question | Result |
    |---|---|
    | 30 concurrent users | Feasible; 48 or more server CPU cores recommended |
    | Isaac Sim sessions per team | Feasible; P95 wait under 30 minutes with reservations |
    | Network load | Peak about 1.2 Gbps, 12% of a 10G link, with ample headroom on the 40/100G core |

    <figure markdown>
      ![Large-model job wait time by number of DGX Spark units](../../assets/hsupac_sim_spark_wait.png){ loading=lazy }
      <figcaption>Large-model job wait time by number of DGX Spark units: 30 simulated runs, used to size the purchase (Korean)</figcaption>
    </figure>

---

## Software Platform

`JupyterHub` · `VS Code Remote` · `Docker` · `NVIDIA Container Toolkit` · `Slurm/Kubernetes` ·
`Isaac Sim` · `Isaac Lab` · `LeRobot` · `ROS 2` · `MLflow/W&B` · `DCGM · Prometheus · Grafana` · `AWS S3·EC2`

Container images are fixed for each semester so that **every student starts in the same environment**,
and students do not get administrator rights. Server, student, robot and storage networks are separated
by VLAN, and industry project data stays on campus.

---

## Hybrid Operation: Low Cost, Ample Compute

=== "Regular classes: on premises"

    Weekly classes run on the campus GPU servers. Pay-per-use cloud charges do not pile up, and
    resources are always available during class.

=== "Large models: DGX Spark"

    VLM, VLA and GR00T models that exceed GPU memory are loaded, quantized and fine-tuned with LoRA on
    the 128 GB unified-memory node (added in year 2).

=== "End-of-semester peak: AWS"

    Only large capstone training runs go to AWS with the same Docker image; results are retrieved and
    instances shut down when the run ends.

---

## 15-Week Curriculum

**Basics → simulation → reinforcement learning → hardware → capstone.** Every stage is linked to a Mission zone and a test space.

| Week | Content | Resources and space | Mission |
|---|---|---|---|
| 1–3 | Linux · Git · Docker · ROS 2 basics | Student laptops · JupyterHub | — |
| 4–5 | USD/URDF, Isaac Sim, digital twin | GPU servers | M1 |
| 6–8 | Isaac Lab reinforcement learning, parallel environments | GPU servers | — |
| 9–10 | Sensor perception and calibration, imitation-learning data collection | Sensor studio | M2 · M3 |
| 11–13 | VLM/VLA, hardware manipulation · Sim-to-Real | Home and manufacturing setups, HILS | M4 · M1 |
| 14–15 | Team capstone · demonstration | Whole platform, LCD wall demo | M5 |

---

## 2027 Physical AI Talent Bootcamp {#bootcamp}

**Building on HSU-PAC, we are preparing a Physical AI bootcamp designed together with industry.**

> **Students train policies in simulation, validate them on real robots in three test settings (home,
> manufacturing and autonomous driving), and retrain with the data they collect.**

```mermaid
flowchart LR
    A["① Intensive basics<br/>ROS 2 · Python · Linux"] --> B["② 15-week course<br/>Digital twin → RL → hardware Missions"]
    B --> C["③ Company collaboration projects<br/>Problem-solving track · many fields"]
    C --> D["④ Career links<br/>Internships · portfolio demos"]
    E["Partner companies"] -->|"Co-developed curriculum · industry lectures"| B
    E -->|"Problem setting · mentoring"| C
    D -->|"Graduates"| E
    C -->|"Field data"| F["HSU-PAC data · retraining"]
    F -->|"Updated materials · Missions"| B
```

### Why the Hansung University Bootcamp: Eight Strengths {#bootcamp-strengths}

<div class="grid cards" markdown>

-   :material-sync:{ .lg .middle } __① A full loop within one semester__

    ---

    Students run simulation training → HILS validation → real robots → retraining on data **themselves, within one semester**.
    Unlike courses that offer only simulation or only hardware kits, students experience the Sim-to-Real gap first-hand and learn to close it.

-   :material-home-city-outline:{ .lg .middle } __② Three industry settings in one space__

    ---

    The track and infrastructure stay fixed while environment modules change to recreate **home, manufacturing and autonomous-driving** settings (S1–S9).
    Each partner company can bring problems from its own field directly to student teams.

-   :material-briefcase-check-outline:{ .lg .middle } __③ Course material from real industry projects__

    ---

    The Hyundai Motor Company rover HILS, the LG Electronics robot-hand motor driver, the Robot Data Factory and RFM project, and the contact and deformation engine (MDE):
    **tools and problems the lab built in real projects** become teaching material.

-   :material-human-handsup:{ .lg .middle } __④ A track that reaches humanoids__

    ---

    Beyond AMRs and mobile manipulators, we are pursuing an **LG Electronics CLOiD humanoid** track,
    producing graduates who have worked with a current industrial platform from simulation to hardware.

-   :material-check-decagram-outline:{ .lg .middle } __⑤ A design checked down to operations__

    ---

    The 30-student class structure was checked in advance with discrete-event simulation, and classes start only after a nine-stage pre-launch gate (P0–P8).
    This reduces the risk of equipment that is in place but classes that do not run.

-   :material-account-arrow-right-outline:{ .lg .middle } __⑥ One path from education to hiring__

    ---

    Intensive basics → 15-week credit course → industry projects → internships and hiring form one program,
    and company engineers take part directly in curriculum design, lectures, mentoring and evaluation.

-   :material-book-open-page-variant-outline:{ .lg .middle } __⑦ A lab that builds and runs courses__

    ---

    We run regular courses such as Physical AI (ROS 2 and simulation, 15 weeks), Mobility ECU Lab and C Programming (robot capstone),
    **creating the weekly lecture materials and lab projects ourselves**. The bootcamp curriculum is built the same way.

-   :material-school-outline:{ .lg .middle } __⑧ Connected to the university's education system__

    ---

    The lab's faculty member serves as Deputy Director of Education Innovation, so new courses, credit recognition, seasonal terms and extracurricular programs
    can be **designed directly within the university system**.

</div>

| Typical robotics education | Hansung University Physical AI Bootcamp |
|---|---|
| Either simulation exercises or teaching kits | The **whole cycle: simulation → HILS → hardware → retraining** |
| Fixed examples in a classroom | **Company field problems** in home, manufacturing and driving test spaces |
| Practice that depends on each student's laptop | **The same environment for all** on campus GPU servers and standard containers |
| Example code written for teaching | **Tools and data from real industry and national projects** |
| One-off lectures or outsourced courses | **Designed within the credit and academic system by a lab that runs regular courses** |
| Job search on one's own after completion | Co-design and mentoring with partner companies → **internship and hiring links** |

| What graduates gain | Details |
|---|---|
| Technical skills | ROS 2 · Isaac Sim · Isaac Lab reinforcement learning · imitation learning · VLA, sensor calibration, real-robot control |
| Portfolio | Demo videos of simulation policies on real robots with performance comparisons, results from company projects |
| Field experience | Company projects in home, manufacturing and driving test spaces, mentoring by engineers |
| Career | Internships and hiring with partner companies, showcase events and portfolio demonstrations |

| Course | Role |
|---|---|
| Skills training (intensive course + 15-week course) | **Teaches** core Physical AI skills |
| Company collaboration projects (problem-solving track) | **Applies** those skills to real problems from companies and institutions **across many fields** |
| Data loop | **Updates** materials and Missions with field data from the projects |

### Company Collaboration Projects: a Problem-Solving Track Open to Many Fields {#bootcamp-company-projects}

**The 2027 Advanced Industry Talent Bootcamp program has added a new "company collaboration project, problem-solving" track.**
HSU-PAC will not limit this track to robot training. It takes in **real problems from companies and institutions across the
whole Physical AI lifecycle, from drivers and control to AI models**, and turns them into student team projects.

| Problem area | Problems we take on | HSU-PAC resources |
|---|---|---|
| Home appliances · service robots | Operating appliances, handing over items, robots working alongside people | Home test setting (S3), humanoid and mobile manipulators |
| Manufacturing automation | Picking, hanging and carrying parts, handling deformable materials, process inspection | Manufacturing test setting (S2), contact and deformation simulation (MDE) |
| Autonomous driving · mobility | Indoor autonomous driving, sensor fusion and calibration, driving scenario validation | Shared driving track (S4), HILS |
| Vision · AI data | Data collection, labeling and quality control, training and evaluating perception models | GPU servers, data storage |
| Embedded · real-time control | Motor drivers, control firmware, EtherCAT and CAN communication | Driver and HILS boards |
| Digital twin · simulation | Digital twins of spaces and processes, pre-validating robot policies | Isaac Sim · Isaac Lab, standard containers |

- **First semester, university-led**: teams form around field problems the university has identified.
- **Second semester, company- and institution-led**: teams solve problems set by companies and institutions as a regular, credit-bearing course.
- **Teams open to many departments**: students outside robotics can join with software, data or design skills.
- **One flow with skills training**: graduates of the skills courses lead the teams, and project data feeds back into materials and Missions.

!!! tip "Looking for companies and institutions with real problems to solve"
    Whatever the field or scale, bring us a problem and a student team will work on it at HSU-PAC, from simulation to real-world validation.
    [Contact us](../contact.md)

---

## Industry Partnership: LG Electronics CLOiD Education & Research Hub {#lg-cloid}

**We are working to make HSU-PAC the core education and research hub for LG Electronics' humanoid CLOiD.**

<div class="grid cards" markdown>

-   :material-school-outline:{ .lg .middle } __Education and training hub__

    ---

    Students practice household tasks with CLOiD in the home test setup (S3), and 30 students simulate it at once with its digital twin. It also serves research on contact-aware grasping and teleoperation data.

-   :material-rocket-launch-outline:{ .lg .middle } __Co-running the bootcamp__

    ---

    Together we are pursuing a co-designed CLOiD humanoid track, home-appliance problems in the [company collaboration project track](#bootcamp-company-projects), industry lectures and mentoring, and internships and hiring for graduates.

-   :material-account-school-outline:{ .lg .middle } __CLOiD adoption training__

    ---

    Hansung University provides practical courses, learning materials and train-the-trainer programs for universities and research institutes adopting CLOiD.

</div>

[:octicons-arrow-right-24: More on the LG Electronics CLOiD education and research hub](hsu-pac-lg-cloid.md) · [:material-cube-outline: See the CLOiD home scene in 3D](../../assets/hsu-pac-3d/index.html?lang=en&scen=S3&view=cloid){ target=_blank }

---

## Roadmap

<figure markdown>
  ![Build-out stages and future use plan](../../assets/hsu-pac-v6/s-11.jpg){ loading=lazy }
  <figcaption>Yearly build-out scope and completion criteria per phase; year 1 runs October 2026 to June 2027 (Korean)</figcaption>
</figure>

| Stage | Build-out | Goal |
|---|---|---|
| Year 1 | Two GPU servers · shared NAS · 100GbE wired network · XR · sensors, education platform | **Regular classes from spring 2027** |
| Year 2 | Wireless access network (six APs), DGX Spark, backup storage | Expanded compute and storage |
| Year 3 | Wiring, installation and testing of the test area | Stable test operations |
| 2027 onward | Robots and environment modules, humanoid training | Growth together with the bootcamp and industry partners |

---

## Expected Impact

- **Equal access**: 30 students practice in the same standard environment regardless of laptop performance
- **The full cycle**: students run the whole Physical AI pipeline of simulation, training, hardware deployment and retraining
- **Industry-ready graduates**: projects from home, manufacturing and driving settings and company mentoring lead to hiring
- **A research platform**: accumulated test data is reused in capstones, graduate research and industry projects
- **Efficient investment**: regular classes use campus resources and only peaks go to the cloud, avoiding over-investment

---

## Frequently Asked Questions

??? question "Do students need to prepare anything?"
    No. A browser and access to the campus network are enough. The development environment is provided
    as containers on the servers, and students can start working as soon as they receive an account in
    the first class.

??? question "Why not run everything in the cloud?"
    Weekly classes are a poor fit for pay-per-use cloud. Sending only end-of-semester large training to
    the cloud makes the hybrid approach better for both cost and reliability.

??? question "Can other courses and research use it?"
    Yes. Outside class hours (nights, weekends and breaks), the platform switches to a research training
    queue and test space shared by capstones, graduate research and industry projects.

---

## References

- [NVIDIA RTX PRO 6000 Blackwell](https://www.nvidia.com/en-us/data-center/rtx-pro-6000-blackwell-server-edition/)
- [NVIDIA DGX Spark Hardware Overview](https://docs.nvidia.com/dgx/dgx-spark/hardware.html)
- [NVIDIA Isaac Sim Requirements](https://docs.isaacsim.omniverse.nvidia.com/latest/installation/requirements.html)
- [AWS EC2 G6e Instances](https://aws.amazon.com/ec2/instance-types/g6e/)

---

`Physical AI` · `Isaac Sim` · `Isaac Lab` · `HILS` · `RTX PRO 6000 Blackwell` · `Reconfigurable Testbed` · `Sim-to-Real` · `ROS 2` · `Bootcamp` · `LG CLOiD`

[:octicons-arrow-right-24: LG Electronics CLOiD Education & Research Hub](hsu-pac-lg-cloid.md) · [:octicons-arrow-left-24: Back to Projects](../projects.md) · [한국어](../../projects/hsu-pac.md)
