import { Icon } from './Icon';

function ScenarioSwitch({ scenarios, value, onChange }) {
  return (
    <div className="segment-control" role="tablist" aria-label="Portal state">
      {scenarios.map((scenario) => (
        <button
          key={scenario.id}
          type="button"
          className={value === scenario.id ? 'is-active' : ''}
          onClick={() => onChange(scenario.id)}
        >
          {scenario.label}
        </button>
      ))}
    </div>
  );
}

function SummaryCards({ cards, loading }) {
  return (
    <section className="summary-grid" aria-label="Executive metrics">
      {cards.map((card) => (
        <article className="card metric-card" key={card.label}>
          <p className="eyebrow">{card.label}</p>
          {loading ? (
            <div className="skeleton skeleton--metric" />
          ) : (
            <>
              <div className="metric-card__value-row">
                <strong>{card.value}</strong>
                {card.trend ? <span className={card.trendTone}>{card.trend}</span> : null}
              </div>
              {card.status ? <p className={`metric-card__status ${card.status.tone}`}>{card.status.label}</p> : null}
            </>
          )}
        </article>
      ))}
    </section>
  );
}

function ScorePanel({ score, breakdown, loading }) {
  const circumference = 2 * Math.PI * 84;
  const progress = loading ? 0 : score.value;
  const dashOffset = circumference - (progress / 100) * circumference;

  return (
    <section className="card panel panel--wide" id="compliance">
      <div className="panel__header">
        <div>
          <p className="eyebrow">Integrity analysis</p>
          <h3>Integrity and compliance analysis</h3>
        </div>
        <button className="button button--ghost" type="button">
          <Icon name="open_in_full" />
        </button>
      </div>

      <div className="panel__body panel__body--score">
        <div className="score-ring" aria-label="Integrity score">
          <svg viewBox="0 0 200 200">
            <circle className="score-ring__track" cx="100" cy="100" r="84" />
            <circle
              className="score-ring__progress"
              cx="100"
              cy="100"
              r="84"
              style={{
                strokeDasharray: circumference,
                strokeDashoffset: dashOffset
              }}
            />
          </svg>
          <div className="score-ring__content">
            {loading ? (
              <>
                <div className="skeleton skeleton--score" />
                <div className="skeleton skeleton--score-meta" />
              </>
            ) : (
              <>
                <strong>{score.value}</strong>
                <span>{score.label}</span>
                <small>{score.narrative}</small>
              </>
            )}
          </div>
        </div>

        <div className="breakdown-grid">
          {breakdown.map((item) => (
            <div className="breakdown-item" key={item.label}>
              <div className="breakdown-item__header">
                <span>{item.label}</span>
                <strong>{loading ? '--' : `${item.value}%`}</strong>
              </div>
              <div className="progress-track">
                <div
                  className="progress-track__fill"
                  style={{ width: loading ? '28%' : `${item.value}%` }}
                />
              </div>
              <p>{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SecurityPanel({ items, loading }) {
  return (
    <section className="stack" id="security">
      {items.map((item) => (
        <article className="card signal-card" key={item.label}>
          <div className={`signal-card__icon ${item.tone}`}>
            <Icon name={item.icon} />
          </div>
          <div>
            <p className="eyebrow">{item.label}</p>
            {loading ? <div className="skeleton skeleton--line" /> : <h3>{item.value}</h3>}
            {!loading ? <p>{item.note}</p> : null}
          </div>
        </article>
      ))}
    </section>
  );
}

function FindingsSection({ state, findings }) {
  return (
    <section className="card panel" id="findings">
      <div className="panel__header">
        <div>
          <p className="eyebrow">Recent findings</p>
          <h3>Recent findings and drift</h3>
        </div>
        <div className="panel__actions">
          <button className="button button--ghost" type="button">
            Filter
          </button>
          <button className="button button--ghost" type="button">
            Export
          </button>
        </div>
      </div>

      {state === 'loading' ? (
        <div className="table-state">
          <div className="skeleton skeleton--row" />
          <div className="skeleton skeleton--row" />
          <div className="skeleton skeleton--row" />
        </div>
      ) : null}

      {state === 'error' ? (
        <div className="empty-state empty-state--error">
          <Icon name="error" />
          <div>
            <h4>Data synchronization failed</h4>
            <p>Unable to fetch real-time drift telemetry from US-EAST-1. Retry would re-run the findings API.</p>
          </div>
        </div>
      ) : null}

      {state === 'empty' ? (
        <div className="empty-state">
          <Icon name="check_circle" />
          <div>
            <h4>No open findings</h4>
            <p>All monitored assets are currently meeting the active control baseline.</p>
          </div>
        </div>
      ) : null}

      {state === 'active' ? (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Finding</th>
                <th>Severity</th>
                <th>Affected asset</th>
                <th>Detected</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {findings.map((finding) => (
                <tr key={finding.id}>
                  <td>
                    <strong>{finding.title}</strong>
                    <p>{finding.summary}</p>
                  </td>
                  <td>
                    <span className={`pill ${finding.severityTone}`}>{finding.severity}</span>
                  </td>
                  <td className="mono">{finding.asset}</td>
                  <td>{finding.detectedAt}</td>
                  <td>
                    <span className={`status-dot ${finding.statusTone}`}>{finding.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  );
}

function ActionsSection({ state, actions }) {
  return (
    <section className="card panel">
      <div className="panel__header">
        <div>
          <p className="eyebrow">Recommended actions</p>
          <h3>Recommended actions</h3>
        </div>
      </div>

      <div className="action-list">
        {state === 'loading'
          ? [1, 2].map((item) => <div className="skeleton skeleton--action" key={item} />)
          : null}

        {state === 'empty' ? (
          <div className="empty-state empty-state--compact">
            <Icon name="task_alt" />
            <div>
              <h4>No queued remediations</h4>
              <p>Current risk posture does not require manual remediation work.</p>
            </div>
          </div>
        ) : null}

        {state === 'error' ? (
          <div className="empty-state empty-state--error empty-state--compact">
            <Icon name="warning" />
            <div>
              <h4>Action recommendations unavailable</h4>
              <p>Fallback behavior inside ServiceNow would surface the latest successful recommendation batch.</p>
            </div>
          </div>
        ) : null}

        {state === 'active'
          ? actions.map((action) => (
              <article className={`action-card action-card--${action.tone}`} key={action.id}>
                <div>
                  <h4>{action.title}</h4>
                  <p>{action.meta}</p>
                </div>
                <button className="button button--text" type="button">
                  {action.cta}
                </button>
              </article>
            ))
          : null}
      </div>
    </section>
  );
}

function ServiceNowNote({ notes }) {
  return (
    <section className="card panel" id="servicenow-note">
      <div className="panel__header">
        <div>
          <p className="eyebrow">Translation note</p>
          <h3>How this maps into ServiceNow Next Experience UI</h3>
        </div>
      </div>

      <div className="note-grid">
        {notes.map((note) => (
          <article className="note-card" key={note.title}>
            <h4>{note.title}</h4>
            <p>{note.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function DashboardPage({
  viewModel,
  accountId,
  scenario,
  accounts,
  scenarios,
  onAccountChange,
  onScenarioChange
}) {
  const isLoading = viewModel.state === 'loading';

  return (
    <main className="content" id="dashboard">
      <section className="hero">
        <div>
          <p className="eyebrow">Client portal slice</p>
          <h2>{viewModel.title}</h2>
          <p className="hero__copy">{viewModel.description}</p>
        </div>

        <div className="hero__controls">
          <label className="field">
            <span>Account</span>
            <select value={accountId} onChange={(event) => onAccountChange(event.target.value)}>
              {accounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.name}
                </option>
              ))}
            </select>
          </label>

          <div className="hero__meta">
            <span className="status-dot status-dot--blue">Last refresh {viewModel.lastUpdated}</span>
          </div>
        </div>
      </section>

      <section className="toolbar">
        <ScenarioSwitch scenarios={scenarios} value={scenario} onChange={onScenarioChange} />
        <p className="toolbar__hint">{viewModel.stateExplanation}</p>
      </section>

      <SummaryCards cards={viewModel.summaryCards} loading={isLoading} />

      <section className="layout-grid">
        <ScorePanel score={viewModel.score} breakdown={viewModel.breakdown} loading={isLoading} />
        <SecurityPanel items={viewModel.securitySummary} loading={isLoading} />
      </section>

      <section className="two-column-grid">
        <FindingsSection state={viewModel.state} findings={viewModel.findings} />
        <ActionsSection state={viewModel.state} actions={viewModel.actions} />
      </section>

      <ServiceNowNote notes={viewModel.serviceNowNotes} />
    </main>
  );
}
