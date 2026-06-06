import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

function App() {
  return (
    <main>
      <header className="header">
        <a href="#home" className="brand">
          <img src="/assets/krama-logo-light.png" alt="KRAMA Tech logo" />
        </a>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="talk" href="mailto:hello@kramatek.com">Let's Talk</a>
      </header>

      <section id="home" className="hero section">
        <div className="heroText">
          <p className="eyebrow">Ancient Wisdom. Future Intelligence.</p>
          <h1>Intelligent systems for a smarter digital future.</h1>
          <p className="lead">
            KRAMA Tech builds AI-powered platforms, automation systems, and data-driven digital products that help businesses move faster with clarity and confidence.
          </p>
          <div className="actions">
            <a className="primary" href="#services">Explore Services</a>
            <a className="secondary" href="#about">About KRAMA</a>
          </div>
        </div>
        <div className="heroLogo">
          <img src="/assets/krama-logo-light.png" alt="KRAMA Tech" />
        </div>
      </section>

      <section id="about" className="section about">
        <p className="eyebrow">About</p>
        <h2>Technology with purpose.</h2>
        <p>
          KRAMA Tech is an AI and technology company focused on creating practical, scalable, and secure digital solutions. We combine innovation, automation, and data intelligence to solve real business problems.
        </p>
      </section>

      <section id="services" className="section services">
        <p className="eyebrow">Services</p>
        <h2>What we build</h2>
        <div className="cards">
          <article><h3>AI Solutions</h3><p>Custom AI systems, assistants, and intelligent applications.</p></article>
          <article><h3>Automation</h3><p>Workflow automation to reduce manual work and improve speed.</p></article>
          <article><h3>Data Intelligence</h3><p>Analytics, dashboards, and insights for better decisions.</p></article>
          <article><h3>Cloud Apps</h3><p>Modern web and cloud platforms built for growth and reliability.</p></article>
        </div>
      </section>

      <section id="contact" className="section contact">
        <p className="eyebrow">Contact</p>
        <h2>Let’s build something intelligent.</h2>
        <p>For projects, partnerships, or technology consulting, reach out to KRAMA Tech.</p>
        <a className="primary" href="mailto:hello@kramatek.com">hello@kramatek.com</a>
      </section>

      <footer>
        <span>© 2026 KRAMA Tech</span>
        <span>Ancient Wisdom. Future Intelligence.</span>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
