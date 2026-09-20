/*
  WHAT IF? — server.js
  ─────────────────────
  A tiny local proxy server.
  It holds your Anthropic API key safely on your machine
  and forwards requests from the browser to Claude.

  HOW TO START:
    node server.js

  It runs on http://localhost:3000
  Open index.html in your browser AFTER starting this.
*/

const express = require('express');
const cors    = require('cors');
const fetch   = require('node-fetch');

const app  = express();
const PORT = 3000;

// ── Your API key goes here ──────────────────────────
// Replace the placeholder with your real key from:
// https://console.anthropic.com/settings/keys
const ANTHROPIC_API_KEY = 'YOUR_ANTHROPIC_API_KEY_HERE';
// ────────────────────────────────────────────────────

// Allow the browser (any local file) to call this server
app.use(cors());

// Parse incoming JSON from the browser
app.use(express.json());

// Serve index.html, style.css, script.js as static files
// This means you open http://localhost:3000 in your browser
// instead of double-clicking index.html directly.
app.use(express.static(__dirname));

/*
  POST /api/simulate
  ──────────────────
  The browser sends: { scenario: "What if schools started at 10 AM?" }
  This server calls Claude and returns structured JSON.
*/
app.post('/api/simulate', async (req, res) => {
  const { scenario } = req.body;

  // Basic validation — reject empty or suspiciously long inputs
  if (!scenario || typeof scenario !== 'string') {
    return res.status(400).json({ error: 'No scenario provided.' });
  }
  if (scenario.length > 300) {
    return res.status(400).json({ error: 'Scenario is too long. Keep it under 300 characters.' });
  }

  // The prompt we send to Claude
  // We tell it exactly what JSON to return so we can reliably parse it
  const prompt = `You are an educational consequence simulator for a tool called "WHAT IF?".

A user has entered this scenario: "${scenario}"

Your job is to map out plausible consequences of this change using general reasoning.

IMPORTANT RULES:
- Do NOT predict the future with certainty. Use words like "may", "could", "might".
- Do NOT invent specific statistics or numbers as facts.
- Do NOT generate harmful, dangerous, or unethical content.
- Be educational, balanced, and clearly show both positive and negative sides.
- Keep labels SHORT (3–5 words max) because they appear inside small graph nodes.

Return ONLY a single valid JSON object. No explanation before or after. No markdown code fences. Just raw JSON.

The JSON must follow this exact structure:

{
  "icon": "<one emoji that represents the scenario>",
  "title": "<short title of the scenario, max 8 words>",
  "nodes": [
    {
      "id": "root",
      "label": "<2–4 word label>",
      "icon": "<emoji>",
      "change": "→",
      "dir": "neutral",
      "depth": 0,
      "detail": {
        "why": "<1–2 sentences explaining the scenario>",
        "positive": ["<benefit 1>", "<benefit 2>"],
        "tradeoff": ["<tradeoff 1>", "<tradeoff 2>"],
        "assumption": "<key assumption this analysis rests on>"
      }
    },
    {
      "id": "c1",
      "label": "<2–4 word label>",
      "icon": "<emoji>",
      "change": "↑ or ↓ or →",
      "dir": "up or down or neutral",
      "depth": 1,
      "parentId": "root",
      "detail": {
        "why": "<1–2 sentences>",
        "positive": ["<benefit>"],
        "tradeoff": ["<tradeoff>"],
        "assumption": "<assumption>"
      }
    }
  ],
  "assumptions": [
    {
      "id": "scale",
      "label": "Scale of Change",
      "min": "Small",
      "max": "Large",
      "defaultVal": 50,
      "affectedNodes": ["c1", "c2"],
      "description": "Larger scale amplifies all downstream effects."
    },
    {
      "id": "speed",
      "label": "Speed of Change",
      "min": "Gradual",
      "max": "Rapid",
      "defaultVal": 50,
      "affectedNodes": ["c3", "c4"],
      "description": "Rapid changes create more disruption but faster results."
    }
  ]
}

GRAPH STRUCTURE RULES:
- Always include exactly 1 root node (depth 0).
- Add 3–4 first-level consequences (depth 1, parentId: "root"). Use ids: c1, c2, c3, c4.
- Add 2–3 second-level consequences (depth 2). Give each a unique id like c1a, c2a, c3a. Set parentId to the depth-1 node it follows from.
- "change" is the symbol shown on the node: use "↑" for increases, "↓" for decreases, "→" for changes/unclear.
- "dir" controls the colour: "up" = green teal, "down" = red, "neutral" = blue. Match it to whether the consequence is generally positive ("up"), negative ("down"), or ambiguous ("neutral").
- "assumptions" must always have exactly 2 sliders. The "affectedNodes" arrays must reference real node ids from your graph.

Now generate the consequence map for: "${scenario}"`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type':         'application/json',
        'x-api-key':            ANTHROPIC_API_KEY,
        'anthropic-version':    '2023-06-01'
      },
      body: JSON.stringify({
        model:      'claude-sonnet-4-6',
        max_tokens: 2000,
        messages: [
          { role: 'user', content: prompt }
        ]
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Anthropic API error:', errText);
      return res.status(502).json({ error: 'AI service returned an error. Check your API key.' });
    }

    const data = await response.json();

    // Extract the text Claude returned
    const rawText = data.content
      .filter(block => block.type === 'text')
      .map(block => block.text)
      .join('');

    // Strip markdown code fences if Claude added them despite our instruction
    const cleaned = rawText
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/```\s*$/i, '')
      .trim();

    // Parse and validate JSON
    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch (parseErr) {
      console.error('JSON parse failed. Raw response:', rawText);
      return res.status(500).json({ error: 'AI returned unexpected output. Please try again.' });
    }

    // Light validation: make sure required fields exist
    if (!parsed.nodes || !Array.isArray(parsed.nodes) || parsed.nodes.length < 2) {
      return res.status(500).json({ error: 'AI response was incomplete. Please try again.' });
    }

    // Send the clean JSON back to the browser
    res.json(parsed);

  } catch (networkErr) {
    console.error('Network error calling Anthropic:', networkErr);
    res.status(500).json({ error: 'Could not reach the AI service. Check your internet connection.' });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log('');
  console.log('  ✦ WHAT IF? server is running');
  console.log(`  ✦ Open this in Chrome: http://localhost:${PORT}`);
  console.log('');
});
