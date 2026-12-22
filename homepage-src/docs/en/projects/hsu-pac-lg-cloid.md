---
noindex: true
---

# LG Electronics CLOiD Education & Research Hub

> **⚠ Internal use only — do not copy or distribute externally**

<span class="parc-status plan">In progress</span> · Hansung University HSU-PAC × LG Electronics CLOiD

!!! abstract "Proposal: Hansung University as the university hub for CLOiD education and research"
    Hansung University proposes to make its Physical AI education and research platform
    [HSU-PAC](hsu-pac.md) the **core education and research hub for LG Electronics' humanoid CLOiD**.

    1. **Education and training hub**: regular classes in which students train in simulation, validate
       on a real CLOiD in the home test space, and retrain with the data they collect.
    2. **Research platform**: CLOiD used for research on contact and deformation in grasping,
       teleoperation data, and Sim-to-Real household manipulation.
    3. **Co-running the bootcamp**: a **CLOiD humanoid track** in the 2027 Physical AI Talent Bootcamp,
       designed and run with LG Electronics, plus home-appliance and household problems in the new
       **company collaboration project (problem-solving) track**, with graduates linked to internships and hiring.
    4. **CLOiD adoption training**: Hansung University provides **practical courses, learning materials
       and train-the-trainer programs** for universities and research institutes adopting CLOiD, helping it take root quickly.

    **Hansung University's strengths**: hands-on experience operating a real CLOiD, a track record of building and
    running regular courses, a training space that runs from simulation to hardware, and joint project experience with LG Electronics.

> **Learn in simulation, prove it on a real CLOiD, carry it into industry: in education and in research.**

---

## 1. Partnership Structure

<figure markdown>
  [![Partnership structure — LG Electronics CLOiD platform, Hansung HSU-PAC hub and four cooperation pillars](../../assets/hsu-pac-lg-cloid-coop-en.webp){ loading=lazy }](../../assets/hsu-pac-lg-cloid-coop-en.webp){ target=_blank title="View larger" }
  <figcaption>LG Electronics provides the CLOiD platform and technical support. Hansung's HSU-PAC runs the hub that links simulation, the real CLOiD, data and retraining. Through four pillars, the two partners develop talent and deliver results in the field. Click the figure to view it larger; close it with Close, Esc or Back.</figcaption>
</figure>

[:material-download: Partnership slide (PPTX)](../../assets/hsu-pac-lg-cloid-coop-en.pptx){ .md-button } [:material-download: Korean slide (PPTX)](../../assets/hsu-pac-lg-cloid-coop-ko.pptx){ .md-button }

??? note "View as a table"

    | Pillar | Hansung University | Together with LG Electronics |
    |---|---|---|
    | **Education and training hub** | Space, safety and operations; CLOiD curriculum; management of training data | CLOiD placement, SDK and simulation models for teaching, technical support |
    | **Research platform** | Contact and deformation engine (MDE), data collection and training, papers and projects | Joint research topics, shared results |
    | **Co-running the bootcamp** | Leads the bootcamp program; academics; company collaboration projects (problem-solving track) | Co-designed curriculum, mentoring by engineers, company project problems, hiring links |
    | **CLOiD adoption training** | Practical courses, learning materials, train-the-trainer and onboarding for adopting institutions | Agreeing content and scope of materials, connecting adopting institutions, technical documentation |

---

## 2. Why Hansung University

<div class="grid cards" markdown>

-   :material-hand-back-right-outline:{ .lg .middle } __A lab already at home with CLOiD__

    ---

    We have operated a real CLOiD and **demonstrated paper-cup grasping with CLOiD** at the opening of LG Electronics' "Win-win Robot Data Factory" (3 December 2026).
    With CLOiD-hand grasping research, an operating GUI and manual, and a CLOiD digital twin in Isaac Sim, classes and research can start on the day CLOiD arrives.
    [Watch the demo (Korean page)](../../projects/mde.md#cloid-papercup)

-   :material-database-outline:{ .lg .middle } __Test space for LG Electronics' national project: home and manufacturing__

    ---

    A **joint research and development institution** in the LG Electronics-led "Robot Data Factory and Robot Foundation Model (RFM)" national project, responsible for real-to-virtual data augmentation.
    The **home (S3: refrigerator, sink, washing machine, dining table)** and **manufacturing (S2: racks, hangers, workbenches)** test spaces being built in Sangsang Park Plus serve as the stage for collecting and verifying the project's real-world data.

-   :material-cube-scan:{ .lg .middle } __Contact and deformation simulation (MDE)__

    ---

    An in-house engine that judges how objects are pressed and deformed when a robot hand grasps them, a distinctive element for household manipulation.

-   :material-chip:{ .lg .middle } __Robot-hand hardware know-how__

    ---

    LG Electronics Hand Project: a 10-axis robot-hand motor driver (driver board, control firmware, fault protection), completed.

-   :material-server-network:{ .lg .middle } __Sim-to-Real infrastructure__

    ---

    GPU servers, Isaac Sim, 100GbE, NAS and HILS on one network, linking simulation and hardware in one flow.

-   :material-book-open-page-variant-outline:{ .lg .middle } __A lab that teaches__

    ---

    Regular courses in Physical AI, mobility electronic control and C programming, with lecture materials and lab projects built in-house: we know how to build curricula.

-   :material-school-outline:{ .lg .middle } __Connected to the university's education system__

    ---

    The lab's faculty member is Deputy Director of Education Innovation, so courses, credits, extracurricular programs and instructor training can be designed within the university system.

</div>

| What we can show today | What we are building for regular classes from spring 2027 |
|---|---|
| Real CLOiD operation and the paper-cup grasping demo (LG Electronics Data Factory opening), CLOiD grasping research, operating GUI and manual, MDE engine and demo videos | Reconfigurable home, manufacturing and driving test space (Sangsang Park Plus) |
| Joint R&D institution in LG Electronics' "Robot Data Factory and RFM" national project | National-project test space: real-world data collection and verification in home (S3) and manufacturing (S2) scenes |
| HILS control network (Isaac Sim ↔ Jetson Orin ↔ HILS board, verified in simulation mode) | RTX PRO 6000 Blackwell GPU servers, shared NAS, 100GbE core network |
| Existing AI Big Data Lab and Sangsang Park Plus spaces, campus GPU servers | JupyterHub education platform, XR and sensors, five Mission zones |
| Completed LG Electronics Hand Project and Hyundai Motor Company L-Project | CLOiD placement (pursued through this partnership) |
| Regular courses and lecture materials in Physical AI, mobility electronic control and C programming | Standard CLOiD courses and textbooks (adoption training) |

---

## 3. Hub Spaces

<figure markdown>
  ![HSU-PAC overall space and system layout](../../assets/hsu-pac-v6/s-03.jpg){ loading=lazy }
  <figcaption>AI Big Data Lab (training) and Sangsang Park Plus (hardware validation): Mission zones · reconfigurable test space · sensor studio · server room (Korean)</figcaption>
</figure>

<figure markdown>
  ![Home test environment](../../assets/hsu-pac-v6/s-08.jpg){ loading=lazy }
  <figcaption>Home test setup (S3), the candidate location for CLOiD: kitchen · everyday objects · laundry and appliances · indoor navigation · HRI (Korean). The build-out preview is an AI-generated photo-style image (robot modelled on LG Electronics CLOiD), not a real photograph.</figcaption>
</figure>

<figure markdown>
  [![HSU-PAC concept diagram: a Physical AI loop verified on LG Electronics CLOiD](../../assets/hsu-pac-concept-en.webp){ loading=lazy }](../../assets/hsu-pac-concept-en.webp){ target=_blank title="View larger" }
  <figcaption>Concept diagram: policies trained in simulation are verified on LG Electronics CLOiD with the same control code, and real data flows back into training (once CLOiD is in place).</figcaption>
</figure>

[:material-robot-outline: See the CLOiD home scene in 3D](../../assets/hsu-pac-3d/index.html?lang=en&scen=S3&view=cloid){ .md-button .md-button--primary target=_blank } [:material-cube-outline: Full 3D space model](../../assets/hsu-pac-3d/index.html?lang=en){ .md-button target=_blank }

<small>The 3D concept model uses approximate dimensions from the floor plan, and CLOiD is drawn with generic shapes (not the actual product design).</small>

---

## 4. CLOiD Education and Training Programs

| Program | Content | HSU-PAC space |
|---|---|---|
| Simulation practice | Isaac Sim and Isaac Lab training with a CLOiD digital twin within the scope agreed with LG Electronics, 30 students at once | AI Big Data Lab · GPU servers |
| Hardware practice | Household tasks such as opening a refrigerator, taking items out and clearing a table, with safety zones and speed limits | Home test space S3 · Mission M4 |
| Data practice | XR and glove teleoperation demonstrations, tactile and camera data collection and analysis | Sensor studio · NAS |
| Instructor training | For faculty, teaching assistants and industry staff at adopting institutions: see [CLOiD adoption training](#cloid-training) | Lab + S3 |
| Demonstrations and exhibitions | Company and admissions visits, showcase events | S8 presentations · S9 exhibitions |

---

## 5. CLOiD as a Research Platform

| Research direction | Content | Hansung University basis |
|---|---|---|
| Contact-aware grasping | Grasping easily crushed objects such as paper cups and packaging without damage; judging pressing and damage risk | MDE engine, CLOiD hand grasping research |
| Teleoperation data | Collecting household demonstrations through XR and glove teleoperation as robot learning data | Robot Data Factory and RFM project |
| Sim-to-Real household manipulation | Transferring policies trained in simulation to a real CLOiD in the home setup and analyzing the gap | Isaac Sim · HILS · home test space |
| Perception and manipulation | Estimating object positions with cameras and grasping relative to the estimate | Analysis of CLOiD camera placement |

**What to decide together so CLOiD can become a research platform**: needs from teaching and research sites.

| Area | To decide together | Why |
|---|---|---|
| Open interfaces | ROS 2 topic, message and control-mode documentation, version-pinning policy | Course and research code keeps working after updates |
| Simulation models | Official URDF/USD, scope of use for teaching and research | Starting point for 30-student classes and Sim-to-Real research |
| Hand and tactile data | Hand joint control API, access to raw tactile data | Core data for manipulation and contact research |
| Data and results | Scope of data use and publication, handling of papers and joint results | Student portfolios, papers and datasets |
| Safety and operations | Emergency stop, speed and force limits for teaching, technical contact and maintenance | Stable student practice through the semester |

---

## 6. Bootcamp CLOiD Humanoid Track

```mermaid
flowchart LR
    A["① Intensive basics<br/>ROS 2 · Python<br/>CLOiD interfaces"] --> B["② 15-week course<br/>Digital twin → training<br/>→ real CLOiD manipulation"]
    B --> C["③ Industry project<br/>LG Electronics household tasks"]
    C --> D["④ Career links<br/>Internships · portfolio demos"]
```

| Stage | Content | With LG Electronics |
|---|---|---|
| ① Intensive basics | Linux · ROS 2 · Python, CLOiD interface basics | Review of course materials |
| ② 15-week course | CLOiD digital twin → reinforcement and imitation learning → hardware manipulation in S3 → team capstone | Co-designed curriculum · guest lectures by engineers |
| ③ Industry project | Student teams solve real appliance and household problems | Problem setting · mentoring · evaluation |
| ④ Career links | Showcase event · portfolio demonstrations | Internships · hiring |

!!! tip "Strengths of the Hansung University bootcamp, and what they mean for LG Electronics"
    - **A Sim-to-Real loop within one semester**: graduates who have worked with CLOiD from simulation to hardware
    - **A home test space**: LG Electronics appliance and household problems can be given directly to student teams
    - **Course material from real projects**: experience with the robot-hand driver, the contact and deformation engine and the data factory goes straight into teaching
    - **One path from education to hiring**: students taught, mentored and evaluated with LG Electronics engineers move on to internships and hiring

    All eight strengths are described on the [HSU-PAC bootcamp section](hsu-pac.md#bootcamp-strengths).

---

## 7. CLOiD Adoption Training: Practical Training for Adopting Institutions {#cloid-training}

**Hansung University will take on practical training and learning methods so that universities and research institutes adopting CLOiD can put it to use quickly.**

### Why Hansung University can do this well

<div class="grid cards" markdown>

-   :material-robot-outline:{ .lg .middle } __Hands-on experience with a real CLOiD__

    ---

    We completed an object-grasping task on a real CLOiD and built and used our own operating GUI, operating manual and a demo mode for practicing without the robot.
    **We already know where first-time users get stuck.**

-   :material-book-open-page-variant-outline:{ .lg .middle } __A lab that builds and runs courses__

    ---

    We run regular courses such as Physical AI (ROS 2 and simulation, 15 weeks), Mobility ECU Lab and C Programming (robot capstone),
    **creating the weekly lecture materials and lab projects ourselves**.

-   :material-monitor-dashboard:{ .lg .middle } __Simulation first, hardware safely__

    ---

    Trainees first learn on CLOiD hand and arm simulation models in the GPU lab, then move to hardware,
    reducing both time on the real robot and the risk of accidents.

-   :material-home-outline:{ .lg .middle } __A dedicated training space__

    ---

    A simulation lab and a home test space (S3) linked in one flow: a place where trainees from adopting institutions can come and practice.

-   :material-school-outline:{ .lg .middle } __Connected to the university's education system__

    ---

    The lab's faculty member serves as Deputy Director of Education Innovation, so courses, credits, extracurricular programs and instructor training can be designed directly within the university system.

-   :material-sync:{ .lg .middle } __Training that gets better the more we teach__

    ---

    Questions and sticking points from training are fed back into the materials and troubleshooting guide, and shared with LG Electronics as user feedback.

</div>

### Training Program

```mermaid
flowchart LR
    A["Introductory<br/>Structure · safety · basic operation"] --> B["Practical<br/>ROS 2 · simulation · teleoperation · data"]
    B --> C["Advanced<br/>Learning · Sim-to-Real · research use"]
    C --> D["Train-the-trainer<br/>So institutions can teach on their own"]
    D --> E["Wider adoption"]
```

| Component | Content |
|---|---|
| **Standard courses** | Introductory (1 day): structure, safety, basic operation / Practical (3 days): ROS 2 interfaces, simulation, teleoperation, data collection / Advanced: learning, Sim-to-Real, research use |
| **Learning materials** | Step-by-step textbooks and tutorials, a simulation practice kit, a troubleshooting guide for common sticking points |
| **Train-the-trainer** | Courses that prepare faculty and teaching assistants at adopting institutions to teach CLOiD themselves |
| **Adoption support** | Onboarding for newly adopting institutions: initial setup, networking and operation |
| **Pilot** | Once CLOiD is in place, pilot training with one or two adopting institutions (target: during 2027), then expansion based on the results |

Training takes place in the HSU-PAC lab (simulation) and the home test space (hardware), and the content and scope of materials are agreed with LG Electronics.

---

## 8. Expected Impact

| Students | LG Electronics | Industry |
|---|---|---|
| A portfolio of humanoid work from simulation to hardware | A talent pool and hiring candidates who can work with CLOiD | Practical talent for home and service humanoids |
| Mentoring by engineers and experience with real field problems | Usage data, research results and feedback from a university setting | A joint university–industry education model |
| Internship and hiring links | A hub for education, research and demonstrations | A larger robot data ecosystem |
| — | **Faster adoption and wider use** at adopting institutions, with less training burden | A pool of instructors who can teach humanoids |

---

## 9. Proposed Next Steps

| Step | Content |
|---|---|
| ① Agree on scope | Scope of the four pillars (education, research, bootcamp, adoption training) and working contacts |
| ② Bootcamp participation | Apply together as a partner company for the 2027 talent bootcamp (applications in January 2027) |
| ③ Hub preparation | CLOiD placement form and timing, simulation models and SDK for teaching, safety rules |
| ④ Pilot | Once CLOiD is in place, pilot CLOiD practice in the manipulation module (weeks 11–13) of the regular course (target: spring 2027) |
| ⑤ Adoption-training pilot | Draft standard courses and materials; once CLOiD is in place, pilot training with one or two adopting institutions (target: during 2027) |

---

[:octicons-arrow-left-24: Back to HSU-PAC](hsu-pac.md) · [:octicons-arrow-left-24: Back to Projects](../projects.md) · [한국어](../../projects/hsu-pac-lg-cloid.md)
