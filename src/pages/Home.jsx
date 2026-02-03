import "../styles/main.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <h1>Learn Real English from TV Series & Movies</h1>
        <p>
          Practice real conversations, understand native speakers, and speak
          confidently — powered by AI.
        </p>

        <div className="hero-buttons">
          <Link to="/learn/scene" className="btn primary">
            Start Learning Free
          </Link>
          <Link to="/learn/scene" className="btn secondary">
            Try a Scene Demo
          </Link>
        </div>
      </section>

      <section className="how-it-works">
        <h2>How FluentSeries Works</h2>

        <div className="steps">
          <div className="step">
            <h3>🎬 Choose a Series</h3>
            <p>Pick popular shows like Friends or Suits.</p>
          </div>

          <div className="step">
            <h3>💬 Learn from Scenes</h3>
            <p>Understand dialogue, vocabulary, and grammar.</p>
          </div>

          <div className="step">
            <h3>🤖 Practice with AI</h3>
            <p>Speak, get corrected, and improve instantly.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
