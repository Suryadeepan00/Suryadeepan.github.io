import React, { useEffect } from 'react';
import { IconGitHub, IconLayers, IconX } from './Icons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <span className="project-category">{project.category} · {project.date}</span>
            <h3 id="project-modal-title" style={{ marginTop: 10, fontSize: '1.4rem' }}>
              {project.title}
            </h3>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close project details">
            <IconX />
          </button>
        </div>

        <p style={{ color: 'var(--text-secondary)', marginBottom: 18 }}>{project.summary}</p>

        <h4 style={{ fontSize: '0.95rem', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
          <IconLayers size={16} /> Layered Architecture
        </h4>
        <div className="chip-row" style={{ marginBottom: 20 }}>
          {project.architecture.layers.map((layer) => (
            <span key={layer} className="tech-chip">
              {layer}
            </span>
          ))}
        </div>

        <h4 style={{ fontSize: '0.95rem', marginBottom: 10 }}>API Endpoints / Flows</h4>
        <div className="code-block-wrap" style={{ marginTop: 0, marginBottom: 20 }}>
          <pre className="code-block">{project.architecture.endpoints.join('\n')}</pre>
        </div>

        <h4 style={{ fontSize: '0.95rem', marginBottom: 10 }}>Key Implementation Highlights</h4>
        <ul className="project-bullets">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 22 }}>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm"
          >
            <IconGitHub size={16} /> View GitHub Profile
          </a>
          <button type="button" className="btn btn-primary btn-sm" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
