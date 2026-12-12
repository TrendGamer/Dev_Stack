import React from 'react';
import ReactDOM from 'react-dom/client';
import { Footer, Header, Hero, Projects } from './layout.jsx';
import { TechnologyCatalog } from './catalog.jsx';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './styles.css';

function App() {
  return <><Header /><main><Hero /><section className="catalog page-width" id="technologies"><div className="section-heading"><div><div className="eyebrow">THE BUILDING BLOCKS</div><h2>Explore the <span className="gradient-text">technologies.</span></h2><p>Discover dependable tools for every layer of your next project.</p></div><span className="catalog-count">12 <i>/</i> curated tools</span></div><TechnologyCatalog /></section><Projects /></main><Footer /><ToastContainer position="bottom-right" autoClose={2400} closeOnClick pauseOnHover theme="light" newestOnTop /></>;
}

ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
