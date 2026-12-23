import { useState } from 'react';
import { formatINR } from '../data.js';

const PRESETS = [
  'Budget beach trip under 16000',
  'Snowy mountain adventure',
  'Luxury international getaway',
  'Peaceful nature & backwaters'
];

function scorePackages(packages, prompt) {
  const q = prompt.toLowerCase();
  const budgetMatch = q.match(/(\d+)\s*k\b|under\s*₹?\s*(\d+)/);
  const maxBudget = budgetMatch
    ? (budgetMatch[1] ? Number(budgetMatch[1]) * 1000 : Number(budgetMatch[2]))
    : Infinity;

  return packages
    .map((p) => {
      let score = 0;
      const hay = `${p.title} ${p.location} ${p.category} ${p.summary}`.toLowerCase();
      q.split(/\s+/).forEach((word) => {
        if (word.length > 2 && hay.includes(word)) score += 3;
      });
      if (q.includes('snow') || q.includes('hill')) {
        if (p.category === 'Mountain') score += 4;
      }
      if (q.includes('luxury') || q.includes('abroad') || q.includes('honeymoon')) {
        if (p.category === 'International') score += 4;
      }
      if (q.includes('budget') || q.includes('cheap')) {
        if (p.price <= 16000) score += 3;
      }
      if (p.price <= maxBudget) score += 2;
      else score -= 4;
      return { pkg: p, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map((x) => x.pkg);
}

export default function AiRecommender({ packages, navigate }) {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const recommend = async (text) => {
    const query = (text ?? prompt).trim();
    if (!query) return;
    setLoading(true);

    const picks = scorePackages(packages, query);
    const top = picks[0];
    let tip = top
      ? `Based on "${query}", ${top.title} (${top.duration}, ${formatINR(top.price)}) is your best match in ${top.location}.`
      : 'Try broadening your budget or destination keywords.';

    try {
      const apiPrompt = `In 2 short friendly sentences, recommend "${top.title}" (${top.location}, ${top.duration}, ₹${top.price}) for a traveler asking: "${query}".`;
      const res = await fetch(`https://text.pollinations.ai/${encodeURIComponent(apiPrompt)}`, {
        signal: AbortSignal.timeout(4500)
      });
      if (res.ok) {
        const aiText = (await res.text()).trim();
        if (aiText && aiText.length < 450) tip = aiText;
      }
    } catch {
      // Fallback to local recommendation blurb silently when offline/blocked.
    }

    setResult({ tip, picks });
    setLoading(false);
  };

  return (
    <section id="ai-planner" className="section">
      <div className="panel" style={{ background: 'linear-gradient(135deg, #f5f7ff 0%, #f5f5f7 100%)' }}>
        <div className="section-head" style={{ marginBottom: '0.75rem' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.75" aria-hidden="true">
              <path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z" />
            </svg>
            AI Trip Recommender
          </h2>
          <span className="badge">Free &bull; Instant</span>
        </div>
        <p className="muted" style={{ marginTop: 0 }}>
          Describe your ideal trip, budget, or vibe and get tailored package picks.
        </p>

        <form
          className="form-row"
          onSubmit={(e) => {
            e.preventDefault();
            recommend();
          }}
        >
          <div className="field" style={{ gridColumn: 'span 2' }}>
            <label htmlFor="ai-prompt">What kind of trip are you looking for?</label>
            <input
              id="ai-prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. 4 days beach trip under 16k with friends"
            />
          </div>
          <button className="btn" type="submit" disabled={loading}>
            {loading ? 'Thinking...' : 'Recommend Trip'}
          </button>
        </form>

        <div className="filter-pills" style={{ justifyContent: 'flex-start', marginTop: '0.9rem' }}>
          {PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              className="pill-chip"
              onClick={() => {
                setPrompt(p);
                recommend(p);
              }}
            >
              {p}
            </button>
          ))}
        </div>

        {result && (
          <div style={{ marginTop: '1.25rem' }}>
            <div className="alert alert-success" style={{ background: '#eef5ff', color: '#0c4a6e', marginBottom: '1rem' }}>
              {result.tip}
            </div>
            <div className="grid">
              {result.picks.map((p) => (
                <article key={p.id} className="card">
                  <div className="card-body">
                    <div className="card-meta">
                      <span className="badge">{p.category}</span>
                      <span>★ {p.rating}</span>
                    </div>
                    <h3 style={{ margin: 0, fontSize: '1.05rem' }}>{p.title}</h3>
                    <div className="card-meta">
                      <span>{p.location}</span>
                      <span>{p.duration}</span>
                    </div>
                    <div className="card-actions">
                      <span className="price">{formatINR(p.price)}</span>
                      <button className="btn btn-sm" type="button" onClick={() => navigate('package', { pkgId: p.id })}>
                        Explore &rarr;
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
