import { Icon } from './Icon';

export function Header() {
  return (
    <header className="topbar">
      <div className="topbar__brand">
        <div className="brand-lockup">
          <div className="brand-lockup__mark">
            <Icon name="grid_view" />
          </div>
          <div>
            <p className="eyebrow">Operational portal</p>
            <h1>Operational Intelligence</h1>
          </div>
        </div>
        <nav className="topbar__nav" aria-label="Primary">
          <a className="is-active" href="#dashboard">
            Dashboard
          </a>
          <a href="#compliance">Compliance</a>
          <a href="#findings">Findings</a>
          <a href="#security">Security</a>
          <a href="#servicenow-note">ServiceNow note</a>
        </nav>
      </div>

      <button className="button button--primary" type="button">
        <Icon name="add_task" className="button__icon" />
        Create ticket
      </button>
    </header>
  );
}
