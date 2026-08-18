import { useState } from "react";
import "../styles/Sidebar.css";

export default function Sidebar({
  title,
  subtitle,
  tabs,
  activeTab,
  onTabChange,
  userLabel,
  userSub,
  onLogout,
  onExit,
  exitLabel = "← Exit",
}) {
  const [open, setOpen] = useState(false);

  const handleSelect = (id) => {
    onTabChange(id);
    setOpen(false);
  };

  return (
    <>
      <button
        className="sidebar-toggle"
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {open && <div className="sidebar-backdrop" onClick={() => setOpen(false)} />}

      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="sidebar-title">{title}</div>
          {subtitle && <div className="sidebar-subtitle">{subtitle}</div>}
        </div>

        {userLabel && (
          <div className="sidebar-user">
            <div className="sidebar-user-avatar">{userLabel.charAt(0).toUpperCase()}</div>
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">{userLabel}</div>
              {userSub && <div className="sidebar-user-sub">{userSub}</div>}
            </div>
          </div>
        )}

        <nav className="sidebar-nav">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`sidebar-nav-item ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => handleSelect(tab.id)}
            >
              <span className="sidebar-nav-icon">{tab.icon}</span>
              <span className="sidebar-nav-label">{tab.label}</span>
              {tab.badge != null && tab.badge !== 0 && (
                <span className="sidebar-nav-badge">{tab.badge}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          {onExit && (
            <button className="sidebar-footer-btn" onClick={onExit}>
              {exitLabel}
            </button>
          )}
          {onLogout && (
            <button className="sidebar-footer-btn sidebar-logout" onClick={onLogout}>
              ⏻ Logout
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
