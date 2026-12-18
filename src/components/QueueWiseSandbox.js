import React, { useState } from 'react';

const INITIAL_TOKENS = [
  { id: 'T-101', citizen: 'Counter A', status: 'CALLED' },
  { id: 'T-102', citizen: 'Waiting Queue', status: 'WAITING' },
  { id: 'T-103', citizen: 'Waiting Queue', status: 'WAITING' }
];

export default function QueueWiseSandbox() {
  const [tokens, setTokens] = useState(INITIAL_TOKENS);
  const [nextNum, setNextNum] = useState(104);
  const [events, setEvents] = useState([
    'event: queue.snapshot | data: {"waiting": 2, "called": "T-101"}'
  ]);

  const pushEvent = (eventName, detail) => {
    const timestamp = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
    setEvents((prev) => [`[${timestamp}] event: ${eventName} | data: ${detail}`, ...prev.slice(0, 7)]);
  };

  const issueToken = () => {
    const newId = `T-${nextNum}`;
    setNextNum((n) => n + 1);
    setTokens((prev) => [...prev, { id: newId, citizen: 'Waiting Queue', status: 'WAITING' }]);
    pushEvent('token.issued', `{"token":"${newId}","status":"WAITING"}`);
  };

  const callNext = () => {
    const activeCalled = tokens.find((t) => t.status === 'CALLED');
    if (activeCalled) {
      pushEvent('error.409', `{"message":"Complete or skip ${activeCalled.id} before calling next"}`);
      return;
    }
    const nextWaiting = tokens.find((t) => t.status === 'WAITING');
    if (!nextWaiting) {
      pushEvent('error.404', '{"message":"No waiting tokens available in queue"}');
      return;
    }
    setTokens((prev) =>
      prev.map((t) => (t.id === nextWaiting.id ? { ...t, status: 'CALLED', citizen: 'Counter A' } : t))
    );
    pushEvent('token.called', `{"token":"${nextWaiting.id}","status":"CALLED"}`);
  };

  const transitionCalled = (targetStatus) => {
    const activeCalled = tokens.find((t) => t.status === 'CALLED');
    if (!activeCalled) {
      pushEvent('error.400', '{"message":"Invalid status change: no CALLED token"}');
      return;
    }
    setTokens((prev) =>
      prev.map((t) => (t.id === activeCalled.id ? { ...t, status: targetStatus } : t))
    );
    pushEvent(
      `token.${targetStatus.toLowerCase()}`,
      `{"token":"${activeCalled.id}","status":"${targetStatus}"}`
    );
  };

  const resetDemo = () => {
    setTokens(INITIAL_TOKENS);
    setNextNum(104);
    setEvents(['event: queue.snapshot | data: {"waiting": 2, "called": "T-101"}']);
  };

  return (
    <div className="sse-sandbox" aria-label="QueueWise Live Token Lifecycle Simulator">
      <div className="sse-header">
        <div>
          <p className="section-eyebrow" style={{ marginBottom: 4 }}>
            Interactive Demo · QueueWise State &amp; SSE Stream
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Simulate token issuance, valid transitions, and Server-Sent Event broadcasts.
          </p>
        </div>
        <div className="sse-controls">
          <button type="button" className="btn btn-primary btn-sm" onClick={issueToken}>
            + Issue Token
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={callNext}>
            Call Next
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => transitionCalled('COMPLETED')}
          >
            Complete Called
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => transitionCalled('SKIPPED')}
          >
            Skip Called
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={resetDemo}>
            Reset
          </button>
        </div>
      </div>

      <div className="sse-grid">
        <div className="token-list">
          {tokens.map((token) => (
            <div className="token-row" key={token.id}>
              <div>
                <span className="mono" style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                  {token.id}
                </span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginLeft: 10 }}>
                  {token.citizen}
                </span>
              </div>
              <span className={`token-badge ${token.status.toLowerCase()}`}>{token.status}</span>
            </div>
          ))}
        </div>

        <div className="sse-log" role="log" aria-live="polite">
          <div className="sse-log-title">GET /api/tokens/stream (text/event-stream)</div>
          {events.map((evt, idx) => (
            <div key={idx}>{evt}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
