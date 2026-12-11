import { useState } from 'react';
import { ArrowDown, ArrowRight, Menu, X } from 'lucide-react';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Technologies', href: '#technologies' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <button className="mobile-menu icon-button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <a className="brand" href="#home" aria-label="Dev Stack home">
          <span className="brand-mark">DS</span>
          <span>Dev <b>Stack</b></span>
        </a>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {links.map((link) => <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>)}
        </nav>
        <div className="nav-actions">
          <button className="sign-in">Sign In</button>
          <button className="sign-up">Sign Up <ArrowRight size={15} /></button>
        </div>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section className="hero page-width" id="home">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT PROJECT STARTS HERE</div>
        <h1>Build your ideal<br /><span className="gradient-text">development stack.</span></h1>
        <p>Great products start with the right tools. Explore the technologies behind modern software and find the combination that fits your next big idea.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#technologies">Explore technologies <ArrowRight size={17} /></a>
          <a className="button button-outline" href="#about">How it works <ArrowDown size={16} /></a>
        </div>
        <div className="hero-note"><span className="avatar-stack"><i>R</i><i>JS</i><i>⌘</i></span><span>Made for curious builders</span><span className="note-separator">·</span><span>12 curated technologies</span></div>
      </div>
      <div className="hero-visual"><div className="visual-glow" /><img src="/banner-stack.png" alt="A colorful layered illustration of a development stack" /><div className="floating-label label-top"><span className="label-icon">✳</span><span><b>Build with confidence</b><small>Tools that work together</small></span></div><div className="floating-label label-bottom"><span className="status-dot" /><span><b>Your next idea</b><small>Starts with a great stack</small></span></div></div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-main page-width">
        <div className="footer-brand" id="about">
          <a className="brand" href="#home"><span className="brand-mark">DS</span><span>Dev <b>Stack</b></span></a>
          <p>A practical guide to the tools and technologies behind your next great idea.</p>
          <div className="social-links" aria-label="Social links">
            <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://x.com" target="_blank" rel="noreferrer">Twitter</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
        <FooterGroup title="Product" links={[["Home", "#home"], ["Technologies", "#technologies"], ["Projects", "#projects"]]} />
        <FooterGroup title="Company" links={[["About", "#about"], ["Contact", "#contact"], ["Careers", "#about"]]} />
        <FooterGroup title="Legal" links={[["Privacy Policy", "#privacy"], ["Terms of Service", "#terms"]]} />
      </div>
      <div className="footer-bottom page-width"><span>© {new Date().getFullYear()} Dev Stack. All rights reserved.</span><div><a href="#privacy">Privacy</a><a href="#terms">Terms</a></div></div>
    </footer>
  );
}

function FooterGroup({ title, links }) {
  return <nav className="footer-group" aria-label={title}><h3>{title}</h3>{links.map(([label, href]) => <a href={href} key={label}>{label}</a>)}</nav>;
}
