import process from 'node:process';

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
if (!OPENAI_API_KEY) {
  console.error('Set OPENAI_API_KEY in your environment before running this script.');
  process.exit(1);
}

function tryExtractJSON(text) {
  if (!text || typeof text !== 'string') return null;
  const match = text.match(/\{[\s\S]*\}$/);
  if (!match) return null;
  try {
    return JSON.parse(match[0]);
  } catch (e) {
    return null;
  }
}

async function runTest() {
  const series = 'Friends';
  const episode = 'S02E03';
  const scene = 'Two friends at a coffee shop, one tells about a bad day.';
  const language = 'Spanish';
  const level = 'Beginner';

  const systemPrompt = `You are FluentSeries AI, an English-learning assistant. When given a show, episode and short scene description, produce a single JSON object and respond ONLY with that JSON (no extra commentary). The JSON must have these keys: context (short paragraph), dialogue (string with 2-4 short lines, each prefixed like \"A: ...\"), explanation (simple English explanation), vocabulary (array of {word: "", meaning: ""}), grammar (short tip), translation (object mapping each dialogue line to the target language), practice (a short instruction for the learner). Keep dialogue short and paraphrased to avoid copyrighted text. Use the target level formatting for sentence complexity. Respond only with valid JSON.`;

  const userPrompt = `Series: ${series}\nEpisode: ${episode}\nScene description: ${scene}\nTarget language: ${language}\nLevel: ${level}`;

  const payload = {
    model: 'gpt-3.5-turbo',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ],
    temperature: 0.6,
    max_tokens: 900
  };

  const r = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${OPENAI_API_KEY}`
    },
    body: JSON.stringify(payload)
  });

  const json = await r.json();
  const text = json?.choices?.[0]?.message?.content || '';

  console.log('--- RAW MODEL OUTPUT ---');
  console.log(text);

  const parsed = tryExtractJSON(text);
  if (parsed) {
    console.log('\n--- PARSED JSON ---');
    console.log(JSON.stringify(parsed, null, 2));
  } else {
    console.log('\nModel output could not be parsed as JSON.');
  }
}

runTest().catch(err => { console.error(err); process.exit(1); });
