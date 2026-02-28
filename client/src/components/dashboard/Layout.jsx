import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { TrendingUp, Clock, Cpu, Zap } from 'lucide-react';
import styles from './Layout.module.css';

const nav = [
  { to: '/', label: 'Analyze', icon: Zap, exact: true },
  { to: '/history', label: 'History', icon: Clock },
];

export default function Layout() {
  return (
    <div className={styles.shell}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <TrendingUp size={22} className={styles.logoIcon} />
          <div>
            <div className={styles.logoText}>TrendHunter</div>
            <div className={styles.logoSub}>AI v1.0</div>
          </div>
        </div>

        <nav className={styles.nav}>
          {nav.map(({ to, label, icon: Icon, exact }) => (
            <NavLink
              key={to}
              to={to}
              end={exact}
              className={({ isActive }) =>
                `${styles.navItem} ${isActive ? styles.active : ''}`
              }
            >
              <Icon size={16} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.statusDot} />
          <span className={styles.statusText}>System Online</span>
        </div>
      </aside>

      {/* Main */}
      <main className={styles.main}>
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <Cpu size={14} className={styles.headerIcon} />
            <span>AI Trend Intelligence Platform</span>
          </div>
          <div className={styles.headerRight}>
            <span className={styles.badge}>BETA</span>
          </div>
        </header>
        <div className={styles.content}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
