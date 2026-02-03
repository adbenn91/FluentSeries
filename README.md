# FluentSeries 🎬

Learn real English from TV series & movies — powered by AI.

## ✨ Features

- 🎬 **Real dialogue** from popular series (Friends, Suits, etc.)
- 🤖 **AI coach** explains grammar, vocabulary, pronunciation
- 🌍 **10 language translations** (Spanish, French, Arabic, Portuguese, Russian, German, Hindi, Chinese, Japanese, Turkish)
- 💬 **Practice conversations** with AI
- 📱 **Responsive UI** works on desktop and mobile

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- OpenAI API key ([get one free](https://platform.openai.com/account/api-keys))

### Local Development

```bash
# 1. Install dependencies
npm install

# 2. Add your OpenAI key (PowerShell)
$env:OPENAI_API_KEY = 'sk-...'

# 3. Start dev server
npm run dev
```

Open http://localhost:5173 and click **"Try a Scene Demo"**.

### Test the AI Prompt

```bash
$env:OPENAI_API_KEY = 'sk-...'
npm run test:prompt
```

This calls OpenAI with a sample scene and prints the raw response and parsed JSON.

## 📁 Project Structure

```
fluentseries/
├── src/
│   ├── pages/
│   │   ├── Home.jsx          # Homepage with hero + how-it-works
│   │   └── LearnScene.jsx    # Scene learning page (AI integration)
│   ├── styles/
│   │   └── main.css          # Global styles
│   ├── App.jsx               # Router + routes
│   └── main.jsx              # React entry point
├── api/
│   └── ai-scene.js           # Serverless function: calls OpenAI, repairs JSON
├── scripts/
│   └── test_prompt.js        # Local testing script
├── package.json
├── vite.config.js
├── index.html
└── DEPLOYMENT.md             # Deploy to Vercel/Netlify
```

## 🔧 How It Works

### User Flow
1. User selects series, episode, and scene
2. Chooses target language and English level
3. Frontend POST → `/api/ai-scene`
4. Server calls OpenAI with master prompt
5. AI returns JSON: `{ context, dialogue, explanation, vocabulary, grammar, translation, practice }`
6. Frontend renders structured learning content

### AI Features
- **Scene Context:** Short paragraph describing the scene
- **Paraphrased Dialogue:** 2–4 lines (avoids copyright)
- **Simple Explanation:** What's happening in plain English
- **Vocabulary:** Key words with meanings
- **Grammar Tip:** Practical grammar rule
- **Translation:** Dialogue translated to user's language
- **Practice Prompt:** Role-play instruction for the learner

## 🌐 Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for step-by-step guides:
- **Vercel** (recommended) — 1-click deployment
- **Netlify** — full serverless support
- **Local env vars** — testing without shell commands

## 🛠️ Build

```bash
npm run build        # Build for production
npm run preview      # Preview production build locally
```

Output goes to `dist/` folder.

## 📚 Supported Languages

FluentSeries translates into 10 major world languages:

| Code | Language |
|------|----------|
| es | Spanish (🇪🇸) |
| fr | French (🇫🇷) |
| ar | Arabic (🇸🇦) |
| pt | Portuguese (🇧🇷) |
| ru | Russian (🇷🇺) |
| de | German (🇩🇪) |
| hi | Hindi (🇮🇳) |
| zh | Chinese (🇨🇳) |
| ja | Japanese (🇯🇵) |
| tr | Turkish (🇹🇷) |

## 🎓 Next Features (Roadmap)

- [ ] User accounts & progress tracking (Supabase)
- [ ] Voice pronunciation feedback
- [ ] More series/movies library
- [ ] Flashcard vocabulary trainer
- [ ] Speaking practice with AI correction
- [ ] Mobile app (React Native)
- [ ] Premium features (unlimited AI practice, etc.)

## 🔑 Environment Variables

Required for deployment:
```
OPENAI_API_KEY=sk-...
```

See [DEPLOYMENT.md](DEPLOYMENT.md) for how to set this on Vercel/Netlify.

## 📖 Technologies

- **Frontend:** React 18, Vite, React Router
- **Backend:** Node.js serverless functions
- **AI:** OpenAI API (gpt-3.5-turbo)
- **Styling:** CSS (no frameworks)
- **Hosting:** Vercel / Netlify

## 📝 License

MIT

## 💬 Questions?

Open an issue or check the [deployment guide](DEPLOYMENT.md).

---

**Happy learning! 🚀**
