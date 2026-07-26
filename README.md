# ⚡ Text Pattern Detector — Enterprise Intelligence Platform

A production-ready, ultra-fast, stateless Full Stack SaaS application designed for sub-10ms regular expression scanning and deep pattern intelligence without requiring authentication or storing sensitive data.

![License: MIT](https://img.shields.io/badge/License-MIT-indigo.svg)
![Frontend: React 19](https://img.shields.io/badge/Frontend-React%2019%20%7C%20Vite%20%7C%20Tailwind%20v4-06B6D4.svg)
![Backend: Java 21](https://img.shields.io/badge/Backend-Java%2021%20%7C%20Spring%20Boot%203.4-10B981.svg)
![Architecture: Stateless](https://img.shields.io/badge/Architecture-100%25%20Stateless%20%7C%20Zero%20Data%20Storage-8B5CF6.svg)

---

## 🌟 Why Pattern AI?

In an era of privacy concerns and data breaches, **Pattern AI** takes a radical approach: **100% Client-Side Privacy & Zero Data Retention**.
Whether you are auditing server logs, scrubbing PII from customer emails, validating financial credentials, or inspecting network topologies, Pattern AI processes payloads in memory with zero latency and zero database overhead.

### 🔑 Key Features
* 🔒 **Zero Authentication Required**: Open-access SaaS model designed for instant developer utility.
* ⚡ **Sub-10ms Execution**: Java 21 pre-compiled POSIX and Neural pattern matching engine.
* 🎨 **World-Class 3D UI/UX**: Built with Framer Motion, sleek glassmorphism, dynamic blob animations, and dark/light mode persistence.
* 🧪 **25+ Pattern Architectures**: Instantly detect emails, E.164 phone numbers, IPv4/IPv6, MAC addresses, credit cards, Indian Aadhaar & PAN numbers, GSTIN tax IDs, passports, vehicle license plates, hex colors, and markdown artifacts.
* 📊 **Interactive Demo Loaders**: Test real-world DevOps audit logs, financial compliance reports, and code snippets with a single click.

---

## 🏗 System Architecture & Tech Stack

```mermaid
graph TD
    Client[React 19 Frontend<br/>Vite + Tailwind CSS v4 + Framer Motion] -->|POST /api/v1/analyzer/analyze| API[Spring Boot 3.4 REST API<br/>Java 21 Stateless Engine]
    API --> Engine[TextAnalyzerService<br/>Pre-compiled Regex Pattern Matching]
    Engine -->|Sub-10ms JSON Response| Client
```

### 💻 Frontend Architecture
* **Core**: React 19 + TypeScript + Vite
* **Design System**: Tailwind CSS v4 with custom design tokens (Deep Indigo, Electric Cyan, Emerald, Purple).
* **Animations**: Framer Motion layout animations and staggered card entrances.
* **Notifications**: React Hot Toast with custom glassmorphism styling.

### ☕ Backend Architecture
* **Core**: Java 21 + Spring Boot 3.4.1
* **API Pattern**: Pure Stateless REST Controller (`AnalyzerController`)
* **CORS**: Globally configured for cross-origin integration without security filters.
* **Performance**: Zero DB overhead, zero JPA/Hibernate lag—pure memory execution.

---

## 🚀 Getting Started Locally

### 1. Start the Backend (Java 21 / Spring Boot)
Open your terminal and navigate to the `backend` folder:
```bash
cd backend
./mvnw clean spring-boot:run
```
> *The backend API server will boot up instantly on `http://localhost:8080`.*

### 2. Start the Frontend (React / Vite)
Open a new terminal window and navigate to the `frontend` folder:
```bash
cd frontend
npm install
npm run dev
```
> *The UI will be running live at `http://localhost:5173`.*

---

## 📚 API Specification

The application exposes an open, developer-friendly REST endpoint:

### `POST /api/v1/analyzer/analyze`
Analyzes raw text and returns comprehensive pattern detections and reading statistics.

#### cURL Example:
```bash
curl -X POST http://localhost:8080/api/v1/analyzer/analyze \
  -H "Content-Type: application/json" \
  -d '{"text": "Contact Lead SRE subodh@enterprise.io or call support +1 (555) 019-2834 immediately. Server IP: 192.168.1.104."}'
```

#### Response Payload:
```json
{
  "statistics": {
    "characters": 113,
    "words": 15,
    "lines": 1,
    "readingTime": "1 min read"
  },
  "emails": [ "subodh@enterprise.io" ],
  "phones": [ "+1 (555) 019-2834" ],
  "ipAddresses": [ "192.168.1.104" ],
  "urls": [],
  "creditCards": [],
  "panNumbers": [],
  "aadhaarNumbers": [],
  "programmingKeywords": []
}
```

---

## 🌐 Cloud Deployment (Vercel & Docker)

### Frontend Deployment (Vercel)
1. Push this repository to GitHub.
2. Import the repo in [Vercel](https://vercel.com).
3. Set **Root Directory** to `frontend`.
4. Add Environment Variable: `VITE_API_URL=https://your-backend-service.com/api/v1`.

### Backend Deployment (Railway / Render / AWS)
1. The Spring Boot backend can be deployed as a Docker container or directly via Maven build on Railway, Render, or Google Cloud Run.
2. Ensure port `8080` is exposed.

---

## 📄 License
This project is open-source and crafted as a showcase for senior full-stack architectural excellence. Distributed under the MIT License.
