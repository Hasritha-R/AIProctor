# ProctorAI — AI Based Exam Proctoring System

## Tech Stack
- **Frontend**: React 18 + Vite + Tailwind CSS (port 5173)
- **Backend**: Spring Boot 3.2 + Java 17 + MySQL (port 8081)
- **AI Service**: Python FastAPI + OpenCV + MediaPipe (port 8000)
- **Database**: MySQL 8.0 (port 3306)

## Quick Start

### Step 1 — Copy environment file
```
copy .env.example .env
```

### Step 2 — Start with Docker (easiest)
```
docker-compose up --build
```
Open http://localhost:5173

---

## Run Without Docker (local development)

### Terminal 1 — MySQL via Docker only
```
docker-compose up mysql -d
```

### Terminal 2 — Spring Boot Backend
```
cd backend
mvnw.cmd spring-boot:run
```
(First run downloads Maven automatically)

### Terminal 3 — React Frontend
```
cd frontend
npm install
npm run dev
```

### Terminal 4 — Python AI Service (optional)
```
cd ai-service
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

---

## Default Credentials
| Role  | Email                | Password    |
|-------|----------------------|-------------|
| Admin | admin@proctai.edu    | password123 |

Students register themselves via the Register page.

## Sections → Exams
| Section | Exam subject        |
|---------|---------------------|
| CSE-A/B | Data Structures     |
| IT-A/B  | Computer Networks   |
| ECE-A/B | Circuit Theory      |
| MCA     | DBMS                |

## Features
- Register → Login → Camera check → Pick exam → Exam room
- MCQ auto-graded | Theory graded by AI (Gemini/OpenAI) or word count
- Face detection, head pose, eye tracking, multiple faces, mobile detection
- Tab switch, mouse exit, fullscreen enforcement
- Admin live dashboard with real-time snapshots
- Admin verdict: Confirm cheating / False positive / Force submit
