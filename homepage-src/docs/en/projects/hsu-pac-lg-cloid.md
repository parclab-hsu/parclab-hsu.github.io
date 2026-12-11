---
noindex: true
---

# LG Electronics CLOiD Education & Training Hub

<span class="parc-status plan">In progress</span> · Hansung University HSU-PAC × LG Electronics CLOiD

!!! abstract "Training people who can work with humanoids, at Hansung University"
    Hansung University is working to make its Physical AI education and research platform
    [HSU-PAC](hsu-pac.md) the **core education and training hub for LG Electronics' humanoid CLOiD**.
    Students train in simulation with the CLOiD digital twin, validate on a real CLOiD in the home test
    space, and retrain with the data they collect. The goal is to run this as the humanoid track of the
    **2027 Physical AI Talent Bootcamp**, together with LG Electronics.

> **Learn in simulation, prove it on a real CLOiD, carry it into industry.**

---

## Partnership Structure

```mermaid
flowchart TB
    LG["LG Electronics<br/>CLOiD platform · technology · field problems · hiring"]
    HUB["Hansung University HSU-PAC<br/>CLOiD education and training hub<br/>Simulation → hardware (S3) → data → retraining"]
    BC["Physical AI Bootcamp<br/>CLOiD humanoid track · field-problem projects"]
    TAL["Physical AI talent"]
    LG -->|"Platform · technical support"| HUB
    LG -->|"Co-developed curriculum · lectures · mentoring"| BC
    HUB -->|"Training environment · curriculum"| BC
    BC --> TAL
    TAL -->|"Internships · hiring"| LG
```

| Two pillars | Details |
|---|---|
| **① Education and training hub** | Regular classes in CLOiD simulation, hardware and data practice, using the HSU-PAC home test space and GPU infrastructure |
| **② Co-running the bootcamp** | LG Electronics, as a core partner company, helps design and teach the CLOiD humanoid track, mentors students and links graduates to hiring |

---

## Why Hansung University

<div class="grid cards" markdown>

-   :material-home-outline:{ .lg .middle } __Home test space__

    ---

    A home setup (S3) with refrigerator, sink, washing machine and dining table: ready for CLOiD household tasks.

-   :material-chip:{ .lg .middle } __Sim-to-Real infrastructure__

    ---

    RTX PRO 6000 Blackwell GPU servers, Isaac Sim, 100GbE, NAS and HILS on one network.

-   :material-hand-back-right-outline:{ .lg .middle } __CLOiD research experience__

    ---

    The lab has grasping research based on the CLOiD hand model and hands-on experience operating the robot.

-   :material-cube-scan:{ .lg .middle } __Contact and deformation simulation (MDE)__

    ---

    An in-house engine that judges how objects are pressed and deformed when a robot hand grasps them, a distinctive element for teaching household manipulation.

-   :material-database-outline:{ .lg .middle } __Robot data capability__

    ---

    Member, together with LG Electronics, of the national Robot Data Factory and Robot Foundation Model (RFM) project consortium.

-   :material-handshake-outline:{ .lg .middle } __Proven industry collaboration__

    ---

    LG Electronics–Hansung University industry–academia agreement (March 2026), completed LG Electronics Hand Project and Hyundai Motor Company L-Project.

</div>

---

## CLOiD Education and Training Programs

| Program | Content | HSU-PAC space |
|---|---|---|
| Simulation practice | Isaac Sim and Isaac Lab training with the CLOiD digital twin, 30 students at once | AI Big Data Lab · GPU servers |
| Hardware practice | Household tasks such as opening a refrigerator, taking items out and clearing a table, in a safe teaching mode | Home test space S3 · Mission M4 |
| Data practice | XR and glove teleoperation demonstrations, tactile and camera data collection and analysis | Sensor studio · NAS |
| Instructor training | Short courses for faculty, teaching assistants and industry staff | Lab + S3 |
| Demonstrations and exhibitions | Company and admissions visits, showcase events | S8 presentations · S9 exhibitions |

---

## Bootcamp CLOiD Humanoid Track

```mermaid
flowchart LR
    A["① Intensive basics<br/>ROS 2 · Python<br/>CLOiD interfaces"] --> B["② 15-week course<br/>Digital twin → training<br/>→ real CLOiD manipulation"]
    B --> C["③ Industry project<br/>LG Electronics household tasks"]
    C --> D["④ Career links<br/>Internships · portfolio demos"]
```

| Stage | Content | With LG Electronics |
|---|---|---|
| ① Intensive basics | Linux · ROS 2 · Python, CLOiD interface basics | Review of course materials |
| ② 15-week course | Isaac Sim CLOiD digital twin → reinforcement and imitation learning → hardware manipulation in S3 → team capstone | Co-designed curriculum · guest lectures by engineers |
| ③ Industry project | Student teams solve real appliance and household problems | Problem setting · mentoring · evaluation |
| ④ Career links | Showcase event · portfolio demonstrations | Internships · hiring |

---

## Expected Impact

| Students | LG Electronics | Industry |
|---|---|---|
| A portfolio of humanoid work from simulation to hardware | A talent pool and hiring candidates who can work with CLOiD | Practical talent for home and service humanoids |
| Mentoring by engineers and experience with real field problems | Usage data and improvement feedback from a university setting | A joint university–industry education model |
| Internship and hiring links | A hub for education and demonstrations | A larger robot data ecosystem |

---

[:octicons-arrow-left-24: Back to HSU-PAC](hsu-pac.md) · [:octicons-arrow-left-24: Back to Projects](../projects.md) · [한국어](../../projects/hsu-pac-lg-cloid.md)
