import { Link } from 'react-router-dom';
import { ShieldCheck, ClipboardList, Scale, Lock } from 'lucide-react';

export default function Landing() {
  return (
    <div className="landing">
      <header className="landing-nav">
        <Link to="/" className="brand">
          DPCA
        </Link>
        <div className="landing-nav-actions">
          <Link to="/login" className="btn btn-ghost">
            Sign in
          </Link>
          <Link to="/register" className="btn btn-primary">
            Get started
          </Link>
        </div>
      </header>

      <section className="hero">
        <span className="pill pill-purple">NDPA 2023 · GAID 2025</span>
        <h1>Data Privacy Compliance Assessment for Nigerian Businesses</h1>
        <p className="hero-lead">
          A deterministic rule-based tool that helps informal-sector businesses
          and small SaaS operators assess their data protection practices
          against selected provisions of the Nigeria Data Protection Act 2023
          and the General Application and Implementation Directive 2025.
        </p>
        <div className="hero-actions">
          <Link to="/register" className="btn btn-primary btn-lg">
            Start an assessment
          </Link>
          <Link to="/login" className="btn btn-secondary btn-lg">
            Sign in
          </Link>
        </div>
        <p className="hero-note">
          Preliminary assessment only. Not an official NDPC certification and
          not a substitute for professional legal advice.
        </p>
      </section>

      <section className="features">
        <div className="feature-card">
          <ShieldCheck size={22} aria-hidden="true" />
          <h3>Deterministic evaluation</h3>
          <p>
            Every outcome is produced by an auditable rule with a traceable
            legal reference. No machine learning, no external AI, no guesswork.
          </p>
        </div>
        <div className="feature-card">
          <ClipboardList size={22} aria-hidden="true" />
          <h3>Guided questionnaire</h3>
          <p>
            Structured categories walk you through the information the
            assessment needs, without collecting unnecessary personal records.
          </p>
        </div>
        <div className="feature-card">
          <Scale size={22} aria-hidden="true" />
          <h3>Legal traceability</h3>
          <p>
            Each result names the provision it depends on, keeping the NDP Act
            2023 and GAID 2025 articles clearly separated.
          </p>
        </div>
        <div className="feature-card">
          <Lock size={22} aria-hidden="true" />
          <h3>Historical accuracy</h3>
          <p>
            Completed assessments keep the exact rule version they were
            evaluated against, so past reports are not silently recalculated.
          </p>
        </div>
      </section>

      <footer className="landing-footer">
        <p>
          © {new Date().getFullYear()} DPCA. Compliance support tool — not
          legal advice.
        </p>
      </footer>
    </div>
  );
}
