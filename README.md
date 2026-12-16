<div align="center">

<img width="100%" src="./assets/hero.svg" alt="Satyam Kumar Jha — Backend Engineer"/>

<a href="https://www.linkedin.com/in/satyam-k-j/"><img src="https://img.shields.io/badge/LINKEDIN-Connect-2563EB?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"/></a>
<a href="mailto:skumar65321@gmail.com"><img src="https://img.shields.io/badge/EMAIL-Contact-0F4C81?style=for-the-badge&logo=gmail&logoColor=white" alt="Email"/></a>
<a href="https://leetcode.com/u/Satyam_013/"><img src="https://img.shields.io/badge/LEETCODE-Knight-1D4ED8?style=for-the-badge&logo=leetcode&logoColor=white" alt="LeetCode"/></a>
<a href="https://codeforces.com/profile/Satyam_1305"><img src="https://img.shields.io/badge/CODEFORCES-Specialist-1F8ACB?style=for-the-badge&logo=codeforces&logoColor=white" alt="Codeforces"/></a>
<a href="https://www.codechef.com/users/satyam13052001"><img src="https://img.shields.io/badge/CODECHEF-4%20Star-5B4638?style=for-the-badge&logo=codechef&logoColor=white" alt="CodeChef"/></a>

<img src="https://komarev.com/ghpvc/?username=Satyam-k-jha&label=PROFILE%20VIEWS&color=2563EB&style=flat-square" alt="Profile views"/>

</div>

<div align="center">

**SOFTWARE ENGINEER** &nbsp; / &nbsp; **C# + .NET** &nbsp; / &nbsp; **BACKEND SYSTEMS** &nbsp; / &nbsp; **AI ENGINEERING**

</div>

---

## THE ENGINEERING OBSERVATORY

I build backend systems and think about what happens after the happy path: duplicate events, slow queries, partial failures, state transitions, access control and the operational signals that help explain them.

My core work is in **C#, .NET and ASP.NET Core**, with experience across enterprise IoT, data-intensive APIs, payment workflows and AI-assisted applications.

<details>
<summary><strong>How I approach engineering</strong> — expand the operating principles</summary>

| Principle | What it means in practice |
|---|---|
| Correctness before cleverness | Make invariants and state transitions explicit before optimizing implementation. |
| Data access is architecture | Query shape, indexes, round trips and transaction boundaries influence system behaviour. |
| Failure is a normal path | Design retries, timeouts, deduplication and recovery deliberately. |
| Observability is a feature | Correlation IDs, structured logs and traces should help reconstruct a request. |
| Boundaries should be useful | Separate capabilities when ownership, change cadence or failure isolation justify it. |

</details>

---

## SIGNAL / ENGINEERING IMPACT

<img width="100%" src="./assets/impact.svg" alt="Engineering impact metrics"/>

| Signal | Experience |
|---|---|
| Performance | Approximately **27% response-time improvement** through SQL/LINQ optimization, async execution and fewer database round trips. |
| IoT scale | Hierarchical telemetry aggregation involving **100,000+ sensors across 3,000+ locations**. |
| Product usage | Dashboards supporting approximately **3,000–4,000+ field users**. |
| Production | **12+ production defects and enhancements** investigated and resolved. |
| Payments | Gateway integration, signature verification, webhooks, idempotency, transaction status, refunds and reconciliation. |

---

## SYSTEM MAP / HOW I THINK ABOUT BACKENDS

<img width="100%" src="./assets/system-observatory.svg" alt="Reference backend architecture from API edge to application, domain, persistence and asynchronous systems"/>

This is a **reference model of engineering concepts**, not a diagram of one deployed production system.

<details>
<summary><strong>Open the design notes</strong> — choices and trade-offs behind the map</summary>

| Concern | Design question |
|---|---|
| API edge | How are identity, validation, rate limits and request contracts enforced? |
| Application | Are use cases explicit? Are reads and writes separated only when that helps? |
| Domain | Which invariants must always hold? Which state transitions are legal? |
| Persistence | What belongs in one transaction? Which query shape and index support the access pattern? |
| Async processing | Can an event arrive twice? What happens when a consumer fails after a side effect? |
| Observability | Can one trace connect the API request, database work and downstream message? |

</details>

---

## FIELD NOTES / SELECTED WORK

### 01 — ShopSphere
**E-commerce backend architecture · Personal project · In progress**

A backend engineering project focused on explicit domain boundaries and reliable order, inventory and payment workflows.

<img width="100%" src="./assets/payment-lifecycle.svg" alt="ShopSphere payment and order lifecycle design sketch"/>

**Planned stack:** C# · ASP.NET Core · PostgreSQL · EF Core · Dapper · MediatR · Redis · RabbitMQ · Docker

- Structuring Authentication, Catalog, Inventory, Orders and Payments with Clean Architecture.
- Separating command and query responsibilities with CQRS and MediatR.
- Modelling order and payment lifecycles independently.
- Designing around webhook verification, idempotency, duplicate delivery and failure recovery.
- Exploring asynchronous processing, caching, refresh-token rotation and observability.

<details>
<summary><strong>Engineering decision log</strong> — four decisions I am designing around</summary>

<img width="100%" src="./assets/decision-records.svg" alt="Engineering decision records about state, delivery, data and operations"/>

**Why separate Order and Payment?** A payment can fail, succeed, be refunded or require reconciliation without those states being identical to shipping or fulfilment. Keeping the lifecycles distinct avoids one overloaded status field.

**Why make webhook handling idempotent?** Providers may retry delivery. A stable event identifier, signature verification and a safe-to-repeat handler reduce duplicate side effects.

**Why use both EF Core and Dapper?** Start with maintainable defaults. Use explicit SQL for measured hot paths or query shapes that benefit from finer control—not simply because a micro-ORM is fashionable.

**Why invest in observability early?** Correlation IDs, structured logs and traces make a multi-step request easier to reason about when something fails.

</details>

### 02 — Flight Route Optimization
**Graph algorithms · Shortest path · Public repository**

[**Explore source code →**](https://github.com/Satyam-k-jha/flight-Route-Optimization)

**Stack:** C++ · Dijkstra's Algorithm · Graphs · CMake

- Models an airport network containing **7,000+ airports and 60,000+ routes**.
- Uses an adjacency-list graph and Dijkstra's shortest-path algorithm.
- Loads airport and route data from CSV-style files.
- Uses CMake and modular source/header files.

### 03 — Mess Management System
**REST API · Relational data modelling · Public repository**

[**Explore source code →**](https://github.com/Satyam-k-jha/Dotnet_API_02_Mess_Management_system)

**Stack:** ASP.NET Core 8 · C# · EF Core · SQL Server · AutoMapper · Swagger

- REST endpoints for students, attendance, food and menu management.
- DTOs, Code-First migrations, Repository Pattern and dependency injection.
- Relational entity modelling and Swagger/OpenAPI documentation.

### 04 — NZWalks API
**Identity · Middleware · Application pipeline · Public repository**

[**Explore source code →**](https://github.com/Satyam-k-jha/NZWalks.API)

**Stack:** ASP.NET Core 8 · C# · EF Core · SQL Server · JWT · Identity · Serilog

- JWT authentication and ASP.NET Core Identity user/role management.
- Repository abstractions and EF Core database contexts.
- Custom exception middleware and model-validation filters.
- Structured logging and Swagger/OpenAPI documentation.

---

## EXPERIENCE / PROFESSIONAL ENGINEERING

### Software Engineer — LTIMindtree
**February 2025 – Present · Bengaluru, India**

- Developed and maintained backend services and REST APIs using **C#, ASP.NET Core and PostgreSQL**.
- Integrated Razorpay workflows covering order creation, server-side signature verification, payment status updates and failure handling.
- Implemented webhook-driven updates with duplicate-event handling, transaction tracking, refunds and reconciliation.
- Improved critical service response time by approximately **27%** through SQL query optimization, LINQ tuning, async execution and removal of redundant database operations.
- Developed hierarchical aggregation services for telemetry involving **100,000+ sensors across 3,000+ locations**.
- Integrated Azure AI and LLM/VLM capabilities into document retrieval and semantic-search workflows.
- Contributed to Microsoft Entra ID and role-based access control.
- Investigated and resolved **12+ production defects and enhancements**.

---

## LIVE SIGNAL / GITHUB TELEMETRY

<img width="100%" src="./assets/github-analytics.svg" alt="Daily GitHub public repository analytics"/>

<img width="100%" src="./assets/contribution-field.svg" alt="GitHub contribution activity for the last 52 weeks"/>

<p align="center"><a href="https://github.com/Satyam-k-jha?tab=repositories">BROWSE REPOSITORIES →</a> &nbsp; · &nbsp; <a href="https://github.com/Satyam-k-jha?tab=overview">GITHUB OVERVIEW →</a></p>

<details>
<summary><strong>Telemetry definitions</strong></summary>

- Repository count, stars, forks and followers come from GitHub's public REST API.
- Language counts use the primary language reported for each public, non-fork, non-archived repository.
- The activity field uses GitHub's contribution calendar through its GraphQL API.
- These panels are generated by GitHub Actions. They are snapshots, not real-time counters.

</details>

---

## PROBLEM SOLVING / COMPETITIVE PROGRAMMING

<img width="100%" src="./assets/coding-profile.svg" alt="Competitive programming achievements"/>

<div align="center">

| Platform | Standing | Personal best |
|:---:|:---:|:---:|
| [LeetCode](https://leetcode.com/u/Satyam_013/) | Knight · Top 2.15% | **2110** |
| [Codeforces](https://codeforces.com/profile/Satyam_1305) | Specialist | **1562** |
| [CodeChef](https://www.codechef.com/users/satyam13052001) | 4★ | **1809** |

**1,300+ DSA problems solved** · **GATE 2023 & 2024 qualified (CS/IT)**

</div>

---

## TOOLCHAIN / TECHNOLOGIES

<div align="center">
<img src="https://skillicons.dev/icons?i=cs,cpp,python,dotnet,postgres,redis,azure,docker,git,github,linux,postman&theme=dark" alt="Core technology icons"/>
</div>

| Layer | Tools and concepts |
|---|---|
| Languages | C# · C++ · Python · SQL |
| Backend | .NET · ASP.NET Core · Web API · EF Core · Dapper · LINQ · FastAPI · gRPC |
| Architecture | Clean Architecture · CQRS · MediatR · Microservices · Distributed Systems · SOLID |
| Data | PostgreSQL · SQL Server · Redis · Indexing · Stored Procedures · Transactions |
| Messaging | RabbitMQ · Azure Service Bus · Webhooks · Third-party integrations |
| Security | JWT · Refresh Token Rotation · RBAC · Microsoft Entra ID |
| Observability | OpenTelemetry · Distributed Tracing · Correlation IDs · Serilog |
| Delivery | Azure · Azure DevOps · Docker · GitHub Actions · CI/CD · Linux |
| Testing | xUnit · pytest · Postman |
| AI | Azure AI · LLM/VLM integration · RAG · Semantic Search · Vector Embeddings · Document Retrieval |

---

## CREDENTIALS / EDUCATION

<div align="center">

<a href="https://learn.microsoft.com/en-us/users/satyamjha-5584/credentials/ff3e6f230b457c8?ref=https%3A%2F%2Fwww.google.com/"><img src="https://img.shields.io/badge/MICROSOFT-AZ--900-0078D4?style=for-the-badge&logo=microsoftazure&logoColor=white" alt="AZ-900"/></a>
<a href="https://learn.microsoft.com/en-in/users/satyamjha-5584/credentials/9c11537feb52234?ref=https%3A%2F%2Fwww.linkedin.com/"><img src="https://img.shields.io/badge/MICROSOFT-AI--200-0078D4?style=for-the-badge&logo=microsoftazure&logoColor=white" alt="AI-200"/></a>
<a href="https://www.credly.com/badges/106507d5-ca95-42d8-9eb0-4a7731400a4c/email"><img src="https://img.shields.io/badge/CLAUDE-CERTIFIED%20DEVELOPER-6E40C9?style=for-the-badge" alt="Claude Certified Developer"/></a>

</div>

- Microsoft Certified: Azure Fundamentals (AZ-900)
- Microsoft Certified: Azure AI Cloud Developer Associate (AI-200)
- Claude Certified Developer

**B.Tech — Information Technology**  
Noida Institute of Engineering & Technology (AKTU), Greater Noida  
2020–2024 · **CGPA 8.63 / 10**

---

## CURRENT VECTOR / WHAT I'M GOING DEEPER INTO

<code>Distributed systems</code> · <code>System design</code> · <code>Concurrency</code> · <code>Reliable messaging</code> · <code>Database performance</code> · <code>Cloud-native .NET</code> · <code>Practical AI integration</code>

---

<div align="center">

<img width="100%" src="./assets/footer.svg" alt="Build with intent. Design for failure. Ship with confidence."/>

<br/>

<a href="https://www.linkedin.com/in/satyam-k-j/"><img src="https://img.shields.io/badge/CONNECT-LINKEDIN-2563EB?style=for-the-badge&logo=linkedin&logoColor=white"/></a>
<a href="mailto:skumar65321@gmail.com"><img src="https://img.shields.io/badge/GET%20IN%20TOUCH-EMAIL-0F4C81?style=for-the-badge&logo=gmail&logoColor=white"/></a>

<br/><br/>

**BUILD WITH INTENT. DESIGN FOR FAILURE. SHIP WITH CONFIDENCE.**

</div>
