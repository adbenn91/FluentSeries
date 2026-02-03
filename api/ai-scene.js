const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

function tryExtractJSON(text) {
  if (!text || typeof text !== 'string') return null;
  // Find first { ... } block
  const match = text.match(/\{[\s\S]*\}$/);
  if (!match) return null;
  const candidate = match[0];
  try {
    return JSON.parse(candidate);
  } catch (e) {
    return null;
  }
}

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.statusCode = 405;
    res.end("Method Not Allowed");
    return;
  }

  if (!OPENAI_API_KEY) {
    res.statusCode = 500;
    res.json({ error: "OPENAI_API_KEY not configured on server" });
    return;
  }

  try {
    const { series = "Unknown", episode = "N/A", scene = "", language = "Spanish", level = "Beginner" } = req.body || {};

    const systemPrompt = `You are FluentSeries AI, an English-learning assistant. When given a show, episode and short scene description, produce a single JSON object and respond ONLY with that JSON (no extra commentary). The JSON must have these keys: context (short paragraph), dialogue (string with 2-4 short lines, each prefixed like \"A: ...\"), explanation (simple English explanation), vocabulary (array of {word: "", meaning: ""}), grammar (short tip), translation (object mapping each dialogue line to the target language), practice (a short instruction for the learner). Keep dialogue short and paraphrased to avoid copyrighted text. Use the target level formatting for sentence complexity. Respond only with valid JSON.`;

    const userPrompt = `Series: ${series}\nEpisode: ${episode}\nScene description: ${scene}\nTarget language: ${language}\nLevel: ${level}`;

    const payload = {
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      temperature: 0.6,
      max_tokens: 900
    };

    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify(payload),
    });

    const json = await r.json();
    const text = json?.choices?.[0]?.message?.content || "";

    // Try to extract JSON
    let parsed = null;
    parsed = tryExtractJSON(text);

    // If initial parse fails, ask the model to repair/return strict JSON
    if (!parsed) {
      const repairPromptSystem = `You are a JSON fixer. The user will provide text that includes or describes a JSON object. Extract or reconstruct a valid JSON object only (no markdown, no commentary). If necessary, infer missing fields with empty strings or empty arrays.`;

      const repairPayload = {
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: repairPromptSystem },
          { role: "user", content: text }
        ],
        temperature: 0,
        max_tokens: 800
      };

      const r2 = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify(repairPayload),
      });

      const json2 = await r2.json();
      const text2 = json2?.choices?.[0]?.message?.content || "";
      parsed = tryExtractJSON(text2);

      if (!parsed) {
        // last resort: attempt to parse whole text
        try {
          parsed = JSON.parse(text);
        } catch (e) {
          // give up and return raw model text to the client for debugging
          res.json({ error: "failed_to_parse_model_output", raw: text });
          return;
        }
      }
    }

    // Validate keys and provide defaults
    const ensure = (obj, key, def) => (obj && obj[key] ? obj[key] : def);

    const out = {
      context: ensure(parsed, 'context', ''),
      dialogue: ensure(parsed, 'dialogue', ''),
      explanation: ensure(parsed, 'explanation', ''),
      vocabulary: ensure(parsed, 'vocabulary', []),
      grammar: ensure(parsed, 'grammar', ''),
      translation: ensure(parsed, 'translation', {}),
      practice: ensure(parsed, 'practice', ''),
      // include raw model text for traceability
      _model_raw: text
    };

    res.json(out);
  } catch (err) {
    res.statusCode = 500;
    res.json({ error: err.message });
  }
};
