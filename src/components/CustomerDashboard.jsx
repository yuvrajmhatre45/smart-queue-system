import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import "../styles/CustomerDashboard.css";

export default function CustomerDashboard({
  token,
  allTokens,
  currentServing,
  customer,
  history,
  onBack,
  onCancel,
  onLogout,
}) {
  const [refreshTime, setRefreshTime] = useState(0);
  const [activeTab, setActiveTab] = useState("queue");

  useEffect(() => {
    const interval = setInterval(() => {
      setRefreshTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const peopleAhead = Math.max(token.id - currentServing - 1, 0);
  const estimatedWaitTime = peopleAhead * 3; // 3 minutes per person
  const position = allTokens.findIndex((t) => t.id === token.id) + 1;

  const isYourTurn = peopleAhead === 0;
  const isServing = token.status === "serving";

  const tabs = [
    { id: "queue", label: "My Queue", icon: "▤" },
    { id: "history", label: "History", icon: "🕘", badge: history?.length },
    { id: "profile", label: "Profile", icon: "◉" },
  ];

  return (
    <div className="dashboard-shell">
      <Sidebar
        title="Smart Queue"
        subtitle="Customer"
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        userLabel={customer?.name}
        userSub={customer?.phone}
        onExit={onBack}
        exitLabel="← Home"
        onLogout={onLogout}
      />

      <div className="dashboard-main">
        <div className="customer-container">
          {activeTab === "queue" && (
            <div className="customer-content">
              {/* Token Display */}
              <div className={`token-display ${isYourTurn ? "turn" : "waiting"}`}>
                <div className="token-number">{token.id}</div>
                <div className="token-label">Token Number</div>
              </div>

              {/* Status Alert */}
              <div
                className={`status-alert ${
                  isServing ? "serving" : isYourTurn ? "turn" : "waiting"
                }`}
              >
                {isServing && (
                  <span className="alert-text">
                    It's your turn! Please proceed to the counter
                  </span>
                )}
                {isYourTurn && !isServing && (
                  <span className="alert-text">You're next in queue!</span>
                )}
                {!isYourTurn && !isServing && (
                  <span className="alert-text">Please wait, your turn is coming</span>
                )}
              </div>

              {/* Queue Info Cards */}
              <div className="info-grid">
                <div className="info-card">
                  <div className="info-label">Name</div>
                  <div className="info-value">{token.name}</div>
                </div>

                <div className="info-card">
                  <div className="info-label">Branch</div>
                  <div className="info-value">{token.branch}</div>
                </div>

                <div className="info-card">
                  <div className="info-label">Service</div>
                  <div className="info-value">{token.service}</div>
                </div>

                <div className="info-card">
                  <div className="info-label">Queue Position</div>
                  <div className="info-value">{position}</div>
                </div>
              </div>

              {/* Real-time Statistics */}
              <div className="stats-section">
                <div className="stat-card primary">
                  <div className="stat-content">
                    <div className="stat-label">People Ahead</div>
                    <div className="stat-value">{peopleAhead}</div>
                  </div>
                </div>

                <div className="stat-card accent">
                  <div className="stat-content">
                    <div className="stat-label">Est. Wait Time</div>
                    <div className="stat-value">{estimatedWaitTime} min</div>
                  </div>
                </div>

                <div className="stat-card success">
                  <div className="stat-content">
                    <div className="stat-label">Now Serving</div>
                    <div className="stat-value">{currentServing}</div>
                  </div>
                </div>
              </div>

              {/* Queue Live Status */}
              <div className="live-queue">
                <h3>Live Queue Update</h3>
                <div className="queue-list">
                  {allTokens
                    .filter((t) => t.status !== "completed" && t.status !== "skipped")
                    .slice(0, 5)
                    .map((t, idx) => (
                      <div
                        key={t.id}
                        className={`queue-item ${t.status} ${
                          t.id === token.id ? "highlight" : ""
                        }`}
                      >
                        <span className="queue-position">#{idx + 1}</span>
                        <span className="queue-token">Token: {t.id}</span>
                        <span className="queue-service">{t.service}</span>
                        <span className={`queue-status ${t.status}`}>
                          {t.status === "serving" && "Serving"}
                          {t.status === "waiting" && "Waiting"}
                        </span>
                      </div>
                    ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="action-buttons">
                <button className="btn btn-secondary" onClick={onBack}>
                  Home
                </button>
                <button className="btn btn-danger" onClick={onCancel}>
                  Cancel Token
                </button>
              </div>

              {/* Footer Info */}
              <div className="footer-info">
                <small>Last Updated: {new Date().toLocaleTimeString()}</small>
                <small>Token expires in 2 hours</small>
              </div>
            </div>
          )}

          {activeTab === "history" && (
            <div className="customer-content">
              <h1 style={{ marginBottom: 16 }}>My Queue History</h1>
              <div className="live-queue">
                <div className="queue-list">
                  {history && history.length > 0 ? (
                    history.map((h, idx) => (
                      <div key={idx} className={`queue-item ${h.status}`}>
                        <span className="queue-position">#{h.id}</span>
                        <span className="queue-token">{h.branch}</span>
                        <span className="queue-service">{h.service}</span>
                        <span className={`queue-status ${h.status}`}>{h.status}</span>
                      </div>
                    ))
                  ) : (
                    <div className="empty-state">No past visits yet</div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === "profile" && (
            <div className="customer-content">
              <h1 style={{ marginBottom: 16 }}>My Profile</h1>
              <div className="info-grid">
                <div className="info-card">
                  <div className="info-label">Name</div>
                  <div className="info-value">{customer?.name}</div>
                </div>
                <div className="info-card">
                  <div className="info-label">Phone</div>
                  <div className="info-value">{customer?.phone}</div>
                </div>
                <div className="info-card">
                  <div className="info-label">Total Visits</div>
                  <div className="info-value">{history?.length || 0}</div>
                </div>
              </div>
              <div className="action-buttons">
                <button className="btn btn-danger" onClick={onLogout}>
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
