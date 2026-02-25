# nt-pits-app
*A nervous system pit stop — part of the [Neuro-tools](#) project*

> "Pause. Check. Adjust. Continue."

---

## 🏁 What is this?

**nt-pits-app** is a **self-awareness tool** designed as a pit stop for your nervous system.

Just like race cars pause in the pits to check fuel, tires, and engine before returning to the track — this tool helps you **pause, check essentials, and reset** before continuing your day.

Built for **neurodivergent users** and anyone who wants a quick, calm check-in with their body and environment.

---

## 🧸 Why a chat?

When we're overwhelmed, even simple forms can feel like too much.

A conversational flow feels more human, reduces decision fatigue, and creates a sense of safety.

**nt-pits-app** is designed to feel like:
> *"Someone sitting next to you — not across from you."*

---

## 🛠 How It Works

A small companion guides you through three gentle steps:

1. **Basics** — A quick check-in with your body (hydration, rest, comfort)
2. **Environment** — Noticing your surroundings and inner signals (sound, light, stimulation)
3. **Emotions** — Gently naming what you might be feeling, without forcing labels

At each step, nt-pits-app may suggest a small action or a gentle message you could share with someone. You decide what to do next.

The whole flow takes **1–2 minutes**.

---

## 💛 Why this exists

- Prevents overwhelm before it escalates
- Focuses on **actions & needs** first, emotions second
- Neutral, non-judgmental approach
- Helps neurodivergent users track internal and external triggers
- Quick, accessible, low-friction by design

---

## 🔧 Tech Stack

| Layer | Choice |
|---|---|
| Bundler | Vite |
| UI | React |
| State | Redux Toolkit + redux-persist |
| Styling | Custom CSS + design tokens |
| Animation | Framer Motion |
| PWA | vite-plugin-pwa |
| Flow engine | JSON config + Redux |
| AI | OpenAI API (message suggestions) |
| Deploy | Vercel |

---

## 🚀 Getting Started

```bash
# Clone the repo
git clone https://github.com/envm92/nt-pits-app.git
cd nt-pits-app

# Install dependencies
npm install

# Add your environment variables
cp .env.example .env
# → Add your VITE_OPENAI_API_KEY to .env

# Start dev server
npm run dev
```

---

## 📁 Project Structure

```
src/
├── app/              # Redux store
├── features/         # Session, history, AI slices
├── flow/             # pitFlow.json — conversation script
├── components/       # Chat, layout, shared UI
├── styles/           # tokens.css, global.css, animations.css
├── services/         # OpenAI API abstraction
├── hooks/            # useFlowEngine
└── utils/            # Session helpers
```

---

## 🌱 Roadmap

- [x] Project setup & architecture
- [ ] Design tokens & global styles
- [ ] JSON conversation flow engine
- [ ] Chat UI components
- [ ] Session history (local storage)
- [ ] OpenAI message suggestions
- [ ] PWA — installable on iPad/mobile
- [ ] Integration with Virtual Closet (Neuro-tools)
- [ ] Personalized analytics & visual dashboards

---

## ⚠️ Important Note

**nt-pits-app is not a medical, therapeutic, or diagnostic tool.**

It is meant for self-reflection, emotional awareness, and gentle regulation support. If you're in distress or need professional help, please reach out to a qualified healthcare provider or local support resources.

---

## 📜 License

MIT License — see [LICENSE](LICENSE) for details.

Open source for portfolio, learning, and community purposes. Commercial use may require contacting the author.

---

## 👩‍💻 Author

**Erika Valdes** — [@envm92](https://github.com/envm92)

*Part of the Neuro-tools project — building softer, more human technology.*