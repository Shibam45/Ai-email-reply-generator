# AI Email Reply Generator ✉️🤖

An AI-powered browser extension that helps users draft context-aware email replies in seconds. Choose a response tone and generate a reply to make everyday email communication faster and easier.

> **Project status:** Personal learning project / active development. Features and setup may evolve.

## ✨ Features
- Generate email replies from the email context
- Select a tone to tailor the response
- Browser-extension workflow for convenient access
- React-based user interface
- Spring Boot backend for API handling
- Google Gemini API integration

## 🧰 Tech Stack
| Area | Technologies |
|---|---|
| UI | React, JavaScript, HTML5, CSS3 |
| Backend | Java, Spring Boot |
| AI | Google Gemini API |
| API communication | REST, JSON, HTTP |
| Extension | Chrome Extension APIs / Manifest V3 (adjust if your implementation differs) |
| Build | Maven, npm |
| Version control | Git, GitHub |

## 🏗️ Architecture
```text
Browser Extension / React UI
          │
          │ HTTP request (email context + selected tone)
          ▼
Spring Boot Backend
          │
          │ API request (secret kept server-side)
          ▼
Google Gemini API
          │
          ▼
Generated reply → Backend → Extension UI
```

## 📁 Repository Structure
```text
ai-email-reply-generator/
├── frontend/        # React UI source (if maintained separately)
├── backend/         # Spring Boot source
├── extension/       # Browser extension manifest and scripts
├── docs/           # Screenshots, diagrams, notes
├── .github/        # Issue templates and workflows
├── .gitignore
├── .env.example
├── LICENSE
└── README.md
```

> If React is bundled directly into the extension, keep the actual React source and build configuration in the extension's directory rather than duplicating it in `frontend/`. Update this structure to match your implementation.


## 🚀 Getting Started
### Prerequisites
- Java version required by your backend project
- Maven (or Maven Wrapper, if included)
- Node.js and npm (for the React app, if separate)
- Google Gemini API key

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/<your-repository>.git
cd <your-repository>
```

### 2. Configure the API key securely
Set the `GEMINI_API_KEY` environment variable in your local environment. **Do not commit API keys, tokens, or credentials.**

Windows PowerShell (current session):
```powershell
$env:GEMINI_API_KEY="your_api_key_here"
```

For Spring Boot, your local `application.properties` may reference it:
```properties
gemini.api.key=${GEMINI_API_KEY}
```

### 3. Run the backend
From the backend directory, use the command that matches your project setup:
```bash
./mvnw spring-boot:run
```
On Windows, if the Maven Wrapper is available:
```powershell
.[0m\mvnw.cmd spring-boot:run
```
Otherwise, use installed Maven:
```bash
mvn spring-boot:run
```

### 4. Run the frontend (if separate)
```bash
cd frontend
npm install
npm run dev
```

### 5. Load the extension locally
1. Open Chrome and navigate to `chrome://extensions`.
2. Enable **Developer mode**.
3. Choose **Load unpacked**.
4. Select the extension's build/output directory (use the directory containing `manifest.json`).

> Exact commands, ports, and extension output paths depend on the project's current configuration. Replace these instructions with verified project-specific steps before publishing.


## 🔐 Security Notes
- Never commit `.env` files, API keys, passwords, access tokens, or private credentials.
- Keep AI provider credentials on the backend—not in frontend code or extension bundles.
- Use `.env.example` only for variable names and placeholder values.
- If a secret was committed or pushed, revoke/rotate it; deleting it from the latest commit does not make it safe.

## 🖼️ Screenshots & Demo
Add screenshots or a short GIF/video demo in `docs/` and link them here once available.\n

## 🗺️ Roadmap
- [ ] Improve tone selection and reply customization
- [ ] Add error/loading states and clearer API error messages
- [ ] Improve extension UI/UX
- [ ] Add screenshots and demo video
- [ ] Document setup using the exact current project configuration

## 🤝 Feedback
Suggestions, bug reports, and feedback are welcome. Please open an issue with steps to reproduce and relevant details (without sharing secrets or private email content).


## 📄 License
This project is licensed under the MIT License. See [LICENSE](LICENSE).
