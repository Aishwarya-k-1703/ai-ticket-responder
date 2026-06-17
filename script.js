// ── API Key Storage ──
let GROQ_API_KEY = "";

function saveKey() {
  const key = document.getElementById("apiKeyInput").value.trim();
  if (!key.startsWith("gsk_")) {
    showError(
      "Invalid key format. Groq API keys start with 'gsk_'. Get yours free at console.groq.com",
    );
    return;
  }
  GROQ_API_KEY = key;
  document.getElementById("apiKeySection").style.border = "2px solid #1a7a6e";
  document.getElementById("apiKeySection").style.borderRadius = "12px";
  const btn = document.querySelector("#apiKeySection button");
  btn.textContent = "✅ Key Saved";
  btn.style.background = "#10b981";
  hideError();
}

// ── Category Config ──
const CATEGORIES = {
  "API Error": {
    css: "badge-api",
    explain:
      "The merchant is experiencing an issue with API connectivity, authentication, or integration. Common causes: expired API keys, CORS misconfiguration, or incorrect endpoint URLs.",
  },
  "JS Conflict": {
    css: "badge-js",
    explain:
      "A JavaScript error or script conflict is preventing the widget or feature from rendering correctly. Common causes: theme JS overrides, missing script tags, or console errors.",
  },
  Billing: {
    css: "badge-billing",
    explain:
      "The merchant has a question or issue related to payments, invoices, plan limits, or subscription management.",
  },
  Onboarding: {
    css: "badge-onboard",
    explain:
      "The merchant is in the setup or integration phase and needs guidance to get live. Common causes: first-time install confusion, missing configuration steps.",
  },
  General: {
    css: "badge-general",
    explain:
      "This issue doesn't clearly fit one category. Review the message carefully before responding.",
  },
};

// ── Main Analyse Function ──
async function analyseTicket() {
  const ticket = document.getElementById("ticketInput").value.trim();

  if (!GROQ_API_KEY) {
    showError(
      "Please enter and save your Groq API key first. Get it free at console.groq.com",
    );
    return;
  }

  if (!ticket) {
    showError("Please paste a merchant support message before analysing.");
    return;
  }

  // Reset UI
  hideError();
  document.getElementById("outputSection").classList.add("hidden");
  document.getElementById("loader").classList.remove("hidden");

  const prompt = `You are a Customer Experience Engineer at Swym, an e-commerce SaaS platform.
A merchant has sent the following support message:

"${ticket}"

Your tasks:
1. Classify this issue into EXACTLY one of these categories:
   - API Error (integration issues, auth failures, endpoint errors)
   - JS Conflict (widget not showing, script issues, console errors)
   - Billing (payments, invoices, plan issues)
   - Onboarding (first-time setup, installation, configuration)
   - General (anything that doesn't clearly fit above)

2. Write a professional, warm, and helpful draft reply to the merchant.
   - Keep it under 120 words
   - Acknowledge their issue clearly
   - Give one concrete next step they can take
   - End with reassurance that you are here to help
   - Do NOT use jargon the merchant won't understand
   - Sound human, not robotic

Respond ONLY in this exact JSON format, nothing else, no extra text:
{
  "category": "one of the five categories above",
  "draft": "your draft reply here"
}`;

  try {
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [{ role: "user", content: prompt }],
          temperature: 0.7,
          max_tokens: 400,
        }),
      },
    );

    if (!response.ok) {
      const err = await response.json();
      throw {
        type: "API_ERROR",
        status: response.status,
        message: err.error?.message || "Unknown error",
      };
    }

    const data = await response.json();
    const raw = data.choices?.[0]?.message?.content?.trim();

    if (!raw) throw { type: "PARSE_ERROR" };

    // Parse JSON from response
    let parsed;
    try {
      const clean = raw.replace(/```json|```/g, "").trim();
      parsed = JSON.parse(clean);
    } catch {
      throw { type: "PARSE_ERROR" };
    }

    const category = parsed.category || "General";
    const draft = parsed.draft || "";

    document.getElementById("loader").classList.add("hidden");
    renderOutput(category, draft);
  } catch (error) {
    document.getElementById("loader").classList.add("hidden");

    if (error.type === "API_ERROR") {
      if (error.status === 401) {
        showError(
          "❌ Authentication failed — your Groq API key is invalid or expired. Please re-enter it.",
        );
      } else if (error.status === 429) {
        showError("⚠️ Rate limit reached. Wait a moment and try again.");
      } else if (error.status === 400) {
        showError("❌ Bad request. Try shortening your ticket message.");
      } else {
        showError(`❌ Groq API error (${error.status}): ${error.message}`);
      }
    } else if (error.type === "PARSE_ERROR") {
      showError(
        "⚠️ Unexpected response format. Click Regenerate to try again.",
      );
    } else {
      showError(
        "❌ Network error — check your internet connection and try again.",
      );
    }
  }
}

// ── Render Output ──
function renderOutput(category, draft) {
  const config = CATEGORIES[category] || CATEGORIES["General"];

  const badge = document.getElementById("categoryBadge");
  badge.textContent = category;
  badge.className = `category-badge ${config.css}`;

  document.getElementById("categoryExplain").textContent = config.explain;
  document.getElementById("draftOutput").value = draft;
  document.getElementById("outputSection").classList.remove("hidden");
  document.getElementById("copyConfirm").classList.add("hidden");

  document
    .getElementById("outputSection")
    .scrollIntoView({ behavior: "smooth", block: "start" });
}

// ── Copy Draft ──
function copyDraft() {
  const draft = document.getElementById("draftOutput").value;
  navigator.clipboard.writeText(draft).then(() => {
    const confirm = document.getElementById("copyConfirm");
    confirm.classList.remove("hidden");
    setTimeout(() => confirm.classList.add("hidden"), 3000);
  });
}

// ── Clear All ──
function clearAll() {
  document.getElementById("ticketInput").value = "";
  document.getElementById("outputSection").classList.add("hidden");
  document.getElementById("draftOutput").value = "";
  hideError();
}

// ── Error Helpers ──
function showError(msg) {
  const banner = document.getElementById("errorBanner");
  banner.textContent = msg;
  banner.classList.remove("hidden");
}

function hideError() {
  document.getElementById("errorBanner").classList.add("hidden");
}
