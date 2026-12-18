import React, { useEffect } from 'react';
import { IconX } from './Icons';

export default function BlogModal({ post, onClose }) {
  useEffect(() => {
    if (!post) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [post, onClose]);

  if (!post) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="blog-modal-title">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <div className="blog-meta" style={{ marginBottom: 6 }}>
              <span>{post.category}</span>
              <span>·</span>
              <span>{post.date}</span>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>
            <h3 id="blog-modal-title" style={{ fontSize: '1.38rem' }}>
              {post.title}
            </h3>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close article">
            <IconX />
          </button>
        </div>

        <p style={{ color: 'var(--text-secondary)', marginBottom: 20, fontSize: '0.98rem' }}>
          {post.excerpt}
        </p>

        <div style={{ display: 'grid', gap: 18 }}>
          {post.sections.map((section) => (
            <div key={section.heading}>
              <h4 style={{ fontSize: '1.02rem', marginBottom: 6 }}>{section.heading}</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>{section.body}</p>
            </div>
          ))}
        </div>

        {post.codeSnippet && (
          <div className="code-block-wrap">
            <div className="code-block-header">
              <span>{post.codeTitle}</span>
              <span>{post.codeLanguage}</span>
            </div>
            <pre className="code-block">
              <code>{post.codeSnippet}</code>
            </pre>
          </div>
        )}

        <div className="chip-row" style={{ marginTop: 20, marginBottom: 0 }}>
          {post.tags.map((tag) => (
            <span key={tag} className="tech-chip">
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
