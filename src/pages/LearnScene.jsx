import { useState } from "react";

function LearnScene() {
  const [series, setSeries] = useState("Friends");
  const [episode, setEpisode] = useState("");
  const [scene, setScene] = useState("");
  const [language, setLanguage] = useState("Spanish");
  const [level, setLevel] = useState("Beginner");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/ai-scene", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ series, episode, scene, language, level }),
      });

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setResult({ error: err.message || "Request failed" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Scene Learning — Demo</h1>

      <form onSubmit={handleGenerate} style={{ maxWidth: 800 }}>
        <div className="field">
          <label>Series</label>
          <input value={series} onChange={(e) => setSeries(e.target.value)} />
        </div>

        <div className="field">
          <label>Episode (optional)</label>
          <input value={episode} onChange={(e) => setEpisode(e.target.value)} />
        </div>

        <div className="field">
          <label>Scene / Short description</label>
          <input value={scene} onChange={(e) => setScene(e.target.value)} />
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          <div className="field" style={{ flex: 1 }}>
            <label>Language</label>
            <select value={language} onChange={(e) => setLanguage(e.target.value)}>
              <option>Spanish</option>
              <option>French</option>
              <option>Arabic</option>
              <option>Portuguese</option>
              <option>Russian</option>
              <option>German</option>
              <option>Hindi</option>
              <option>Chinese</option>
              <option>Japanese</option>
              <option>Turkish</option>
            </select>
          </div>

          <div className="field" style={{ flex: 1 }}>
            <label>Level</label>
            <select value={level} onChange={(e) => setLevel(e.target.value)}>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>
        </div>

        <div style={{ marginTop: 12 }}>
          <button className="btn primary" disabled={loading}>
            {loading ? "Generating…" : "Generate Scene"}
          </button>
        </div>
      </form>

      <div style={{ marginTop: 24 }}>
        {result && result.error && (
          <div className="card">Error: {result.error}</div>
        )}

        {result && result.raw && (
          <div className="card">
            <h3>Raw model output (parse failed)</h3>
            <pre>{result.raw}</pre>
            <p>If this happens often, the server will try a repair pass. Check server logs.</p>
          </div>
        )}

        {result && !result.error && !result.raw && (
          <div className="card">
            <h3>Scene Context</h3>
            <p>{result.context}</p>

            <h3>Short Dialogue</h3>
            <pre>{result.dialogue}</pre>

            <h3>Simple Explanation</h3>
            <p>{result.explanation}</p>

            <h3>Key Vocabulary</h3>
            <pre>{
              Array.isArray(result.vocabulary)
                ? result.vocabulary.map(v => `${v.word} — ${v.meaning}`).join('\n')
                : JSON.stringify(result.vocabulary, null, 2)
            }</pre>

            <h3>Grammar Tip</h3>
            <p>{result.grammar}</p>

            <h3>Translation ({language})</h3>
            <pre>{typeof result.translation === 'string' ? result.translation : JSON.stringify(result.translation, null, 2)}</pre>

            <h3>Practice Prompt</h3>
            <p>{result.practice}</p>

            {result._model_raw && (
              <details style={{ marginTop: 12 }}>
                <summary>View raw model text</summary>
                <pre>{result._model_raw}</pre>
              </details>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default LearnScene;
