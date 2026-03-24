import { Icon } from './Icon';

const items = [
  ['dashboard', 'Dashboard', true],
  ['verified_user', 'Compliance', false],
  ['list_alt', 'Findings', false],
  ['security', 'Security', false],
  ['rule_settings', 'Playbooks', false]
];

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__profile">
        <div className="sidebar__avatar">EA</div>
        <div>
          <p className="sidebar__name">Enterprise Admin</p>
          <p className="sidebar__meta">Global operations</p>
        </div>
      </div>

      <nav className="sidebar__nav" aria-label="Secondary">
        {items.map(([icon, label, active]) => (
          <a className={active ? 'is-active' : ''} href={`#${label.toLowerCase()}`} key={label}>
            <Icon name={icon} />
            <span>{label}</span>
          </a>
        ))}
      </nav>
    </aside>
  );
}
