# 🎮 PlayLab

A collection of fun, AI-powered browser games built with pure HTML, CSS, and JavaScript — no frameworks, no shortcuts.

🔗 **Live Demo:** [playlab-m2fg.onrender.com](https://playlab-m2fg.onrender.com)

---

## 🕹️ Games

### 🪨 Rock Paper Scissors
The classic hand game against the computer — with SVG hand gesture illustrations and live score tracking.

### 🦋 Decision Dominoes
An AI-powered story game where every choice triggers a chain reaction. Make smart decisions to reach your goal — or watch everything fall apart.

### 🧠 Guess What?
Think of anything — an animal, person, place, or object. AI asks yes/no questions and tries to guess what you're thinking in 20 questions or less.

### ✅ Fact or Fiction
Read a statement and decide — is it real or made up? Play 10 rounds, 20 rounds, or endless mode and try to get the highest score.

---

## 🛠️ Built With

- **HTML, CSS, JavaScript** — pure frontend, no frameworks
- **Node.js + Express** — backend server to handle AI API calls securely
- **OpenRouter API** — powers the AI in Decision Dominoes, Guess What, and Fact or Fiction
- **Render** — free cloud deployment

---

## 🔒 Security

API keys are stored as environment variables on the server — never exposed in frontend code.

---

## 🚀 Run Locally

```bash
git clone https://github.com/kavyasreekalla/PlayLab.git
cd PlayLab
npm install
```

Create a `.env` file:
OPENROUTER_API_KEY=your-key-here
Then start the server:
```bash
node server.js
```

Open `http://localhost:3000` in your browser.

---

## 👩‍💻 About

Built by **Kavya**, a 2nd year B.Tech student, as a hands-on project to learn web development from scratch — HTML structure, CSS styling, JavaScript interactivity, backend servers, API integration, and cloud deployment. All in 2 days.

---

> *"The best way to learn is to build something real."*
