<<<<<<< HEAD
# 🎯 AI Support Ticket Responder

A human-in-the-loop support workflow tool that classifies incoming merchant support tickets by issue category and auto-drafts professional replies using OpenAI GPT — the agent drafts, the human reviews, one-click copy to send.

Built as part of a Customer Experience Engineer portfolio — directly mirroring how modern AI-native support teams operate: AI handles the repeatable drafting, humans own quality and judgment.

---

## 🔗 Live Demo

> Open `index.html` in any browser — no installation required. Bring your own OpenAI API key.

---

## 📸 Screenshots

### Ticket Classified and Draft Generated
![Issue classified as API Error with a professional draft reply generated and editable]

### Error Handling — Invalid API Key
![Red banner showing authentication failed message when API key is wrong]

### Error Handling — Rate Limit
![Warning banner shown when OpenAI rate limit is reached]

---

## 🚀 Features

- **Automatic Issue Classification** — Classifies any merchant message into one of four categories: API Error, JS Conflict, Billing, or Onboarding
- **AI Draft Generation** — Generates a warm, professional, plain-language reply under 120 words using OpenAI GPT
- **Human-in-the-Loop Design** — Draft is fully editable before copying — human always reviews before sending
- **One-Click Copy** — Copy the final response to clipboard instantly
- **Regenerate Option** — Not happy with the draft? One click to regenerate a fresh response
- **Plain-Language Error Handling** — Auth failures, rate limits, network errors all surface as clear, actionable messages
- **Zero Dependencies** — Pure HTML, CSS, and Vanilla JavaScript. No frameworks, no installs, no build step

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| HTML5 | Page structure and semantic layout |
| CSS3 | Card-based UI, animations, category badge theming |
| Vanilla JavaScript | API calls, JSON parsing, DOM updates |
| OpenAI GPT-3.5 Turbo | Issue classification and draft response generation |
| Fetch API | Async POST request to OpenAI completions endpoint |
| Clipboard API | One-click copy of draft responses |

---

## 📁 Project Structure

```
ai-ticket-responder/
│
├── index.html       # Page structure — API key input, ticket textarea, output cards
├── style.css        # All styling — teal theme, category badges, error banners
└── script.js        # All logic — OpenAI API call, classification, rendering, error handling
```

---

## ⚙️ How to Run

**Step 1 — Get an OpenAI API Key**
- Go to [platform.openai.com](https://platform.openai.com)
- Sign up → Profile → API Keys → Create new secret key
- Copy the key (starts with `sk-`)

**Step 2 — Open the project**
- Download or clone this repository
- Open `index.html` in Chrome (or use VS Code Live Server)

**Step 3 — Enter your key**
- Paste your API key in the top input box
- Click **Save Key** — button turns green ✅

**Step 4 — Paste a merchant ticket and click Analyse**

---

## 🏷️ Issue Categories

The tool classifies every ticket into one of five categories:

| Category | Badge Color | Covers |
|---|---|---|
| API Error | 🔴 Red | Auth failures, 401s, endpoint issues, key regeneration |
| JS Conflict | 🟡 Yellow | Widget not showing, script tag issues, theme conflicts |
| Billing | 🔵 Blue | Duplicate charges, invoices, plan upgrades, refunds |
| Onboarding | 🟢 Green | First-time setup, installation steps, configuration help |
| General | 🟣 Purple | Anything that doesn't clearly fit the above four |

---

## 🧪 Test Cases — Try These

Copy and paste each message to see classification and draft generation in action:

**Test 1 — JS Conflict**
> "Hi, I added the Swym wishlist button to my Shopify store but it's not appearing on the product page. The script tag is in my theme.liquid but nothing shows. No console errors either."

**Test 2 — API Error**
> "My Swym integration was working fine yesterday but today all API calls are returning 401 errors. I haven't changed anything on my end. Please help urgently."

**Test 3 — Billing**
> "I noticed I was charged twice this month on my credit card for the Swym Pro plan. Can you check my account and issue a refund for the duplicate charge?"

**Test 4 — Onboarding**
> "I just installed Swym on my BigCommerce store. I'm not sure what to do next. Where do I configure the wishlist widget and how do I make it appear on product pages?"

---

## 🔌 How the AI Call Works

Each ticket is sent to OpenAI with a structured prompt that instructs the model to:
1. Classify the issue into exactly one of five categories
2. Write a merchant-friendly draft reply under 120 words
3. Return the result as a strict JSON object

```json
{
  "category": "API Error",
  "draft": "Hi! Thanks for reaching out. It sounds like your API key may have been reset during the reinstall..."
}
```

The response is parsed, the category badge is rendered with its colour, and the draft populates an editable textarea — ready for human review before sending.

---

## ❌ Error Handling — All Cases Covered

| Error | What the User Sees |
|---|---|
| 401 — Invalid API Key | "Authentication failed — your API key is invalid or expired. Please check and re-enter it." |
| 429 — Rate Limited | "Rate limit reached — you've sent too many requests. Wait a moment and try again." |
| 400 — Bad Request | "Bad request sent to OpenAI. Try shortening your ticket message." |
| Network Failure | "Network error — check your internet connection and try again." |
| JSON Parse Error | "The AI returned an unexpected response format. Click Regenerate to try again." |

---

## 💡 Why This Project

Modern customer support teams at SaaS companies don't respond to tickets manually from scratch. They use AI to:
- Triage and classify incoming issues automatically
- Draft responses for common issue patterns
- Let human agents focus on edge cases and relationship quality

This tool demonstrates exactly that workflow. The human never loses control — the AI drafts, the human edits and approves. This is the **human-in-the-loop** model that leading support teams now run on.

---

## 🔮 Future Improvements

- [ ] Support for multiple LLM providers (Claude, Gemini) with a model switcher
- [ ] Ticket history log saved per session
- [ ] Confidence score shown alongside each classification
- [ ] Tone selector — choose between Formal, Friendly, or Concise response style
- [ ] Export drafted responses as a CSV log
- [ ] Integration with helpdesk platforms like Zendesk or Freshdesk

---

## 👩‍💻 Author

**Aishwarya K**
- GitHub: [@Aishwarya-k-1703](https://github.com/Aishwarya-k-1703)
- LinkedIn: [aishwaryak1703](https://linkedin.com/in/aishwaryak1703)
- Email: aishwaryak1703@gmail.com

---

## 📄 License

MIT License — free to use and modify.
=======
# ai-ticket-responder
>>>>>>> 0955cf6b57ac49ef5ff7bd5c5a2b32f49dc41d34
