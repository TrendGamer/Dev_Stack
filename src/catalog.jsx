import { useEffect, useState } from 'react';
import { ArrowUpRight, Search, Star } from 'lucide-react';

const categories = ['All tools', 'Frontend', 'Backend', 'Database', 'Language', 'Styling', 'DevOps'];

function TechnologyCard({ technology }) {
  return (
    <article className="tech-card">
      <div className="card-topline"><div className="tech-icon"><img src={technology.icon} alt="" loading="lazy" onError={(event) => { event.currentTarget.style.visibility = "hidden"; }} /></div><span className="tech-badge">{technology.badge}</span></div>
      <h3>{technology.name}</h3>
      <p className="tech-description">{technology.description}</p>
      <div className="tech-meta"><span className="category-chip">{technology.category}</span><span className="difficulty">{technology.difficulty}</span><span className="rating"><Star size={14} fill="currentColor" /> {technology.rating}</span></div>
      <button className="card-cta" type="button">Explore tool <ArrowUpRight size={16} /></button>
    </article>
  );
}

export function TechnologyCatalog() {
  const [technologies, setTechnologies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All tools');
  const [query, setQuery] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/technologies.json')
      .then((response) => {
        if (!response.ok) throw new Error('Technology data could not be loaded.');
        return response.json();
      })
      .then((data) => { if (active) setTechnologies(data); })
      .catch(() => { if (active) setTechnologies([]); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const visibleTechnologies = technologies.filter((technology) => {
    const matchesCategory = activeCategory === 'All tools' || technology.category === activeCategory;
    const matchesQuery = `${technology.name} ${technology.description} ${technology.category}`.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="catalog-content">
      <div className="catalog-controls">
        <div className="category-tabs" role="group" aria-label="Filter technologies by category">
          {categories.map((category) => <button key={category} className={`category-tab ${activeCategory === category ? 'active' : ''}`} onClick={() => setActiveCategory(category)}>{category}</button>)}
        </div>
        <label className="search-box"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a technology" aria-label="Find a technology" /></label>
      </div>
      {loading ? <div className="loading-state"><span className="spinner" />Loading technologies…</div> : visibleTechnologies.length ? <><p className="result-count" aria-live="polite">Showing {visibleTechnologies.length} {visibleTechnologies.length === 1 ? "technology" : "technologies"}</p><div className="technology-grid">{visibleTechnologies.map((technology) => <TechnologyCard key={technology.id} technology={technology} />)}</div></> : <div className="empty-results"><span>⌕</span><h3>No matching technologies</h3><p>Try another keyword or choose a different category.</p></div>}
    </div>
  );
}



