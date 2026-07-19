# 🤖 AI Code Review Assistant

The **AI Code Review Assistant** is an enterprise-grade full-stack web application designed to automate code quality reviews and style analysis. It integrates traditional static analysis tools with advanced local AI code models (Ollama with `qwen2.5-coder:7b`) to give developers a comprehensive understanding of their code health, potential bugs, style issues, cyclomatic complexity, refactoring suggestions, unit test generation, and more.

---

## ✨ Features

### 💻 Developer Features
*   **Multi-Engine Analysis:** Analyzes source code files using Java-compatible tools:
    *   **Checkstyle:** Lint style issues and formatting violations.
    *   **PMD:** Detects code smells, unused variables, and violations of clean code principles.
    *   **SpotBugs:** Bytecode scanner to find potential bugs and security vulnerabilities.
*   **AI Code Reviewer & Assistant:**
    *   Generates line-by-line code review, refactoring options, unit tests, and inline documentations.
    *   Calculates a **Quality Score** (Readability, Security, Performance, Best Practices).
*   **Unified Combined Analysis:** Combines all analysis results (Checkstyle, PMD, SpotBugs, Complexity, Quality Score, and AI Findings) into one aggregated JSON structure.
*   **One-Click Combined PDF Report:** Download a beautifully formatted, multi-page PDF report containing all lint reports and AI suggestions.
*   **Personal Profile & Analytics:** Track total projects, files uploaded, and reviews performed. Manage password resets and user account profiles.

### 🛡️ Administrative Features (Role-Based Access Control)
*   **Dedicated Admin Portal:** Only users with `ROLE_ADMIN` can access the admin dashboard.
*   **User Management:** Admins can view all registered users and safely delete user accounts.
*   **Project Oversight:** Admins have global visibility over all user projects, allowing them to delete obsolete or inappropriate projects.

---

## 🛠️ Tech Stack

### Backend
*   **Framework:** Spring Boot 3.x (Java 21)
*   **Database:** PostgreSQL 16
*   **Security:** Spring Security with stateless JWT Authentication & Method Security (`@PreAuthorize`)
*   **Local AI Integration:** Ollama API (`qwen2.5-coder:7b` model)

### Frontend
*   **Framework:** React 19 + Vite
*   **State Management:** Custom hooks for module encapsulation
*   **Styling:** Bootstrap 5 (with Dark/Light Mode support)
*   **Libraries:** `jspdf` & `html2pdf.js` for report exports, Monaco Editor for reading files.

---

## 🐳 Running with Docker (Recommended)

Make sure you have Docker and Docker Compose installed.

1.  **Start Ollama (on host machine):**
    Ensure Ollama is running locally and has the model pulled:
    ```bash
    ollama run qwen2.5-coder:7b
    ```
2.  **Spin up the container cluster:**
    From the root directory, run:
    ```bash
    docker-compose up --build -d
    ```
3.  **Access the application:**
    *   Frontend: `http://localhost`
    *   Backend: `http://localhost:8080`
    *   Database: `localhost:5432` (using credentials defined in `docker-compose.yml`)

---

## 💻 Manual Setup & Local Run

### Prerequisites
*   Java Development Kit (JDK 21+)
*   Node.js (v20+)
*   PostgreSQL 16

### 1. Backend Setup
1.  Navigate to `/backend`.
2.  Ensure PostgreSQL is running and create a database named `ai_code_review`.
3.  Update the connection details in `/backend/src/main/resources/application.properties`.
4.  Build and run the Spring Boot application:
    ```bash
    ./mvnw spring-boot:run
    ```

### 2. Frontend Setup
1.  Navigate to `/frontend`.
2.  Install packages:
    ```bash
    npm install
    ```
3.  Run the local development server:
    ```bash
    npm run dev
    ```
4.  Open `http://localhost:5173` in your browser.

---

## 🚀 CI/CD Pipeline
The project comes pre-configured with a GitHub Actions workflow (`.github/workflows/ci.yml`):
*   **Backend Job:** Compiles code, performs static scans, and runs unit tests against an ephemeral PostgreSQL service container.
*   **Frontend Job:** Installs dependencies, runs code linter, and builds the production bundles.
*   **Docker Job:** Runs smoke build checks on the Dockerfiles on every push to the `main` branch.
