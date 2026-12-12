import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Layers2, Search, Star, Trash2, X } from 'lucide-react';
import { toast } from 'react-toastify';

const categories = ['All tools', 'Frontend', 'Backend', 'Database', 'Language', 'Styling', 'DevOps'];

function TechnologyCard({ technology, added, onAdd }) {
  return (
    <article className="tech-card">
      <div className="card-topline"><div className="tech-icon"><img src={technology.icon} alt="" loading="lazy" onError={(event) => { event.currentTarget.style.visibility = "hidden"; }} /></div><span className="tech-badge">{technology.badge}</span></div>
      <h3>{technology.name}</h3>
      <p className="tech-description">{technology.description}</p>
      <div className="tech-meta"><span className="category-chip">{technology.category}</span><span className="difficulty">{technology.difficulty}</span><span className="rating"><Star size={14} fill="currentColor" /> {technology.rating}</span></div>
      <button className={`card-cta ${added ? 'is-added' : ''}`} type="button" disabled={added} onClick={() => onAdd(technology)}>
        {added ? <><Check size={15} /> Added to your stack</> : <>Add to your stack <ArrowUpRight size={16} /></>}
      </button>
    </article>
  );
}

export function TechnologyCatalog() {
  const [technologies, setTechnologies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [activeCategory, setActiveCategory] = useState('All tools');
  const [query, setQuery] = useState('');
  const [stack, setStack] = useState(() => {
    try {
      const savedStack = JSON.parse(window.localStorage.getItem('dev-stack') || '[]');
      return Array.isArray(savedStack) ? savedStack : [];
    } catch {
      return [];
    }
  });
  const [stackMessage, setStackMessage] = useState('');

  function addToStack(technology) {
    if (stack.some((item) => item.id === technology.id)) {
      setStackMessage(`${technology.name} is already in your stack.`);
      toast.warning(`${technology.name} is already in your stack.`);
      return;
    }
    setStack((items) => [...items, technology]);
    setStackMessage(`${technology.name} added to your stack.`);
    toast.success(`${technology.name} added to your stack.`);
  }

  function removeFromStack(id) {
    const removed = stack.find((item) => item.id === id);
    setStack((items) => items.filter((item) => item.id !== id));
    if (removed) {
      setStackMessage(`${removed.name} removed from your stack.`);
      toast.info(`${removed.name} removed from your stack.`);
    }
  }

  function clearStack() {
    setStack([]);
    setStackMessage('Your stack is clear.');
    toast.info('Your stack has been cleared.');
  }

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError('');
    fetch('/technologies.json')
      .then((response) => {
        if (!response.ok) throw new Error('Technology data could not be loaded.');
        return response.json();
      })
      .then((data) => { if (active) setTechnologies(data); })
      .catch(() => {
        if (active) {
          setTechnologies([]);
          setLoadError('We could not load the technology catalog. Check your connection and try again.');
        }
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [loadAttempt]);

  useEffect(() => {
    try {
      window.localStorage.setItem('dev-stack', JSON.stringify(stack));
    } catch {
      setStackMessage('Your stack could not be saved in this browser.');
    }
  }, [stack]);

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
      {loading ? <div className="loading-state"><span className="spinner" />Loading technologies…</div> : loadError ? <div className="load-error" role="alert"><span className="load-error-mark">!</span><h3>Catalog unavailable</h3><p>{loadError}</p><button type="button" onClick={() => setLoadAttempt((attempt) => attempt + 1)}>Try again</button></div> : <div className="catalog-layout">
        <div className="catalog-results">
          {visibleTechnologies.length ? <><p className="result-count" aria-live="polite">Showing {visibleTechnologies.length} {visibleTechnologies.length === 1 ? 'technology' : 'technologies'}</p><div className="technology-grid">{visibleTechnologies.map((technology) => <TechnologyCard key={technology.id} technology={technology} added={stack.some((item) => item.id === technology.id)} onAdd={addToStack} />)}</div></> : <div className="empty-results"><span>⌕</span><h3>No matching technologies</h3><p>Try another keyword or choose a different category.</p></div>}
        </div>
        <aside className="stack-panel" aria-labelledby="stack-title">
          <div className="stack-heading"><div className="stack-heading-icon"><Layers2 size={17} /></div><div><h3 id="stack-title">Your Stack</h3><p>{stack.length} {stack.length === 1 ? 'technology' : 'technologies'} selected</p></div></div>
          <div className="stack-items" aria-live="polite">
            {stack.length ? stack.map((technology) => <div className="stack-item" key={technology.id}><div className="tech-icon"><img src={technology.icon} alt="" /></div><div className="stack-item-copy"><b>{technology.name}</b><span>{technology.category}</span></div><button className="remove-item" type="button" aria-label={`Remove ${technology.name} from stack`} onClick={() => removeFromStack(technology.id)}><X size={16} /></button></div>) : <div className="stack-empty"><span className="empty-stack-icon"><Layers2 size={22} /></span><b>Your stack is taking shape</b><p>Add a technology to start planning your toolkit.</p></div>}
          </div>
          {stack.length > 0 && <button className="clear-stack" type="button" onClick={clearStack}><Trash2 size={14} /> Clear stack</button>}
          <p className="stack-message" role="status">{stackMessage}</p>
        </aside>
      </div>}
    </div>
  );
}



