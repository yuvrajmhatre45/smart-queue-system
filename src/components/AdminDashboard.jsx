import { useState } from "react";
import Sidebar from "./Sidebar";
import { changeAdminPassword } from "../utils/auth";
import "../styles/AdminDashboard.css";

export default function AdminDashboard({
  tokens,
  currentServing,
  onCallNext,
  onSkipToken,
  onCompleteToken,
  stats,
  queueHistory,
  branches,
  services,
  onAddBranch,
  onRemoveBranch,
  onAddService,
  onRemoveService,
  adminSession,
  onLogout,
  onBack,
}) {
  const [activeTab, setActiveTab] = useState("queue");
  const [selectedBranch, setSelectedBranch] = useState("all");
  const [newBranch, setNewBranch] = useState("");
  const [newService, setNewService] = useState("");
  const [pwCurrent, setPwCurrent] = useState("");
  const [pwNew, setPwNew] = useState("");
  const [pwMessage, setPwMessage] = useState(null);

  const branchOptions = ["all", ...branches];

  const filteredTokens =
    selectedBranch === "all"
      ? tokens
      : tokens.filter((t) => t.branch === selectedBranch);

  const waitingTokens = filteredTokens.filter((t) => t.status === "waiting");
  const servingToken = filteredTokens.find((t) => t.status === "serving");
  const completedTokens = filteredTokens.filter(
    (t) => t.status === "completed"
  );

  const calculateServiceTime = (token) => {
    const history = queueHistory.find((h) => h.id === token.id);
    if (history && history.completedAt && history.calledAt) {
      const minutes = Math.round((history.completedAt - history.calledAt) / 1000 / 60);
      return minutes;
    }
    return 0;
  };

  const handleAddBranch = (e) => {
    e.preventDefault();
    if (newBranch.trim()) {
      onAddBranch(newBranch.trim());
      setNewBranch("");
    }
  };

  const handleAddService = (e) => {
    e.preventDefault();
    if (newService.trim()) {
      onAddService(newService.trim());
      setNewService("");
    }
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    const result = changeAdminPassword(adminSession.username, pwCurrent, pwNew);
    if (!result.success) {
      setPwMessage({ type: "error", text: result.error });
      return;
    }
    setPwMessage({ type: "success", text: "Password updated successfully" });
    setPwCurrent("");
    setPwNew("");
  };

  const tabs = [
    { id: "queue", label: "Queue Management", icon: "▤" },
    { id: "history", label: "Queue History", icon: "🕘" },
    { id: "statistics", label: "Statistics", icon: "▦" },
    { id: "branches", label: "Branches & Services", icon: "⚑" },
    { id: "settings", label: "Settings", icon: "⚙" },
  ];

  return (
    <div className="dashboard-shell">
      <Sidebar
        title="Smart Queue"
        subtitle="Admin Console"
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        userLabel={adminSession?.name}
        userSub={adminSession?.role}
        onExit={onBack}
        exitLabel="← Exit Console"
        onLogout={onLogout}
      />

      <div className="dashboard-main">
        <div className="admin-container">
          <div className="admin-header">
            <h1>Admin Dashboard</h1>
            <div className="time-display">{new Date().toLocaleTimeString()}</div>
          </div>

          {/* Statistics Cards */}
          <div className="stats-grid">
            <div className="stat-card stats-card-total">
              <div className="stat-label">Total Tokens</div>
              <div className="stat-value">{stats.totalTokens}</div>
              <div className="stat-subtitle">Today</div>
            </div>

            <div className="stat-card stats-card-completed">
              <div className="stat-label">Completed</div>
              <div className="stat-value">{stats.completedTokens}</div>
              <div className="stat-subtitle">Served</div>
            </div>

            <div className="stat-card stats-card-waiting">
              <div className="stat-label">Waiting</div>
              <div className="stat-value">{stats.waitingTokens}</div>
              <div className="stat-subtitle">In Queue</div>
            </div>

            <div className="stat-card stats-card-avg">
              <div className="stat-label">Avg Wait Time</div>
              <div className="stat-value">{stats.avgWaitTime}</div>
              <div className="stat-subtitle">Minutes</div>
            </div>
          </div>

          {(activeTab === "queue" || activeTab === "history") && (
            <div className="branch-filter">
              <label>Filter by Branch:</label>
              <select value={selectedBranch} onChange={(e) => setSelectedBranch(e.target.value)}>
                {branchOptions.map((branch) => (
                  <option key={branch} value={branch}>
                    {branch === "all" ? "All Branches" : branch}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Content Sections */}
          {activeTab === "queue" && (
            <div className="tab-content">
              {/* Currently Serving */}
              {servingToken && (
                <div className="currently-serving">
                  <h3>Currently Serving</h3>
                  <div className="serving-card">
                    <div className="serving-token">
                      <span className="token-big">{servingToken.id}</span>
                    </div>
                    <div className="serving-details">
                      <div className="detail-row">
                        <strong>Name:</strong> {servingToken.name}
                      </div>
                      <div className="detail-row">
                        <strong>Service:</strong> {servingToken.service}
                      </div>
                      <div className="detail-row">
                        <strong>Branch:</strong> {servingToken.branch}
                      </div>
                    </div>
                    <div className="serving-actions">
                      <button
                        className="btn btn-success"
                        onClick={() => onCompleteToken(servingToken.id)}
                      >
                        Complete Service
                      </button>
                      <button
                        className="btn btn-warning"
                        onClick={() => onSkipToken(servingToken.id)}
                      >
                        Skip
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Call Next Button */}
              <div className="call-next-section">
                <button
                  className="btn btn-call-next"
                  onClick={onCallNext}
                  disabled={waitingTokens.length === 0}
                >
                  Call Next ({waitingTokens.length} waiting)
                </button>
              </div>

              {/* Waiting Queue */}
              <div className="waiting-queue">
                <h3>Waiting Queue ({waitingTokens.length})</h3>
                <div className="queue-table">
                  <div className="table-header">
                    <div className="col col-token">Token</div>
                    <div className="col col-name">Name</div>
                    <div className="col col-service">Service</div>
                    <div className="col col-action">Action</div>
                  </div>
                  {waitingTokens.length > 0 ? (
                    waitingTokens.map((token, idx) => (
                      <div key={token.id} className="table-row">
                        <div className="col col-token">{idx + 1}. #{token.id}</div>
                        <div className="col col-name">{token.name}</div>
                        <div className="col col-service">{token.service}</div>
                        <div className="col col-action">
                          <button
                            className="btn btn-small btn-skip"
                            onClick={() => onSkipToken(token.id)}
                          >
                            Skip
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="empty-state">No waiting tokens</div>
                  )}
                </div>
              </div>

              {/* Completed Today */}
              <div className="completed-queue">
                <h3>Completed Today ({completedTokens.length})</h3>
                <div className="queue-list-simple">
                  {completedTokens.length > 0 ? (
                    completedTokens.slice(0, 5).map((token) => (
                      <div key={token.id} className="completed-item">
                        <span className="token-num">#{token.id}</span>
                        <span className="token-name">{token.name}</span>
                        <span className="token-time">
                          {calculateServiceTime(token)} min
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="empty-state">No completed tokens</div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === "history" && (
            <div className="tab-content">
              <div className="history-section">
                <h3>Queue History</h3>
                <div className="history-table">
                  <div className="table-header">
                    <div className="col col-token">Token</div>
                    <div className="col col-name">Name</div>
                    <div className="col col-service">Service</div>
                    <div className="col col-time">Service Time</div>
                    <div className="col col-status">Status</div>
                  </div>
                  {queueHistory.length > 0 ? (
                    queueHistory
                      .filter((h) =>
                        selectedBranch === "all" ? true : h.branch === selectedBranch
                      )
                      .map((token) => (
                        <div key={token.id} className="table-row">
                          <div className="col col-token">#{token.id}</div>
                          <div className="col col-name">{token.name}</div>
                          <div className="col col-service">{token.service}</div>
                          <div className="col col-time">
                            {token.completedAt && token.calledAt
                              ? Math.round(
                                  (token.completedAt - token.calledAt) / 1000 / 60
                                ) + " min"
                              : "—"}
                          </div>
                          <div className="col col-status">
                            <span className={`status-badge ${token.status}`}>
                              {token.status}
                            </span>
                          </div>
                        </div>
                      ))
                  ) : (
                    <div className="empty-state">No history available</div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === "statistics" && (
            <div className="tab-content">
              <div className="statistics-section">
                <div className="stat-box">
                  <h4>Queue Performance</h4>
                  <div className="stat-item">
                    <span>Total Tokens Processed:</span>
                    <strong>{stats.completedTokens} / {stats.totalTokens}</strong>
                  </div>
                  <div className="stat-item">
                    <span>Average Service Time:</span>
                    <strong>{stats.avgWaitTime} minutes</strong>
                  </div>
                  <div className="stat-item">
                    <span>Currently Waiting:</span>
                    <strong>{stats.waitingTokens} customers</strong>
                  </div>
                </div>

                <div className="stat-box">
                  <h4>Branch-wise Statistics</h4>
                  {branches.map((branch) => {
                    const branchTokens = queueHistory.filter(
                      (h) => h.branch === branch
                    );
                    return (
                      <div key={branch} className="stat-item">
                        <span>{branch}:</span>
                        <strong>{branchTokens.length} tokens</strong>
                      </div>
                    );
                  })}
                </div>

                <div className="stat-box">
                  <h4>Service-wise Distribution</h4>
                  {services.map((service) => {
                    const serviceTokens = queueHistory.filter(
                      (h) => h.service === service
                    );
                    return (
                      <div key={service} className="stat-item">
                        <span>{service}:</span>
                        <strong>{serviceTokens.length}</strong>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === "branches" && (
            <div className="tab-content">
              <div className="statistics-section">
                <div className="stat-box">
                  <h4>Branches</h4>
                  <form className="manage-form" onSubmit={handleAddBranch}>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="New branch name"
                      value={newBranch}
                      onChange={(e) => setNewBranch(e.target.value)}
                    />
                    <button type="submit" className="btn btn-primary btn-small">
                      Add Branch
                    </button>
                  </form>
                  <div className="manage-list">
                    {branches.map((branch) => (
                      <div key={branch} className="manage-list-item">
                        <span>{branch}</span>
                        <button
                          className="btn btn-small btn-skip"
                          onClick={() => onRemoveBranch(branch)}
                          disabled={branches.length <= 1}
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="stat-box">
                  <h4>Services</h4>
                  <form className="manage-form" onSubmit={handleAddService}>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="New service name"
                      value={newService}
                      onChange={(e) => setNewService(e.target.value)}
                    />
                    <button type="submit" className="btn btn-primary btn-small">
                      Add Service
                    </button>
                  </form>
                  <div className="manage-list">
                    {services.map((service) => (
                      <div key={service} className="manage-list-item">
                        <span>{service}</span>
                        <button
                          className="btn btn-small btn-skip"
                          onClick={() => onRemoveService(service)}
                          disabled={services.length <= 1}
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="tab-content">
              <div className="statistics-section">
                <div className="stat-box">
                  <h4>Account</h4>
                  <div className="stat-item">
                    <span>Logged in as:</span>
                    <strong>{adminSession?.name} ({adminSession?.username})</strong>
                  </div>
                  <div className="stat-item">
                    <span>Role:</span>
                    <strong>{adminSession?.role}</strong>
                  </div>
                </div>

                <div className="stat-box">
                  <h4>Change Password</h4>
                  <form className="manage-form manage-form-stack" onSubmit={handleChangePassword}>
                    {pwMessage && (
                      <div className={`auth-error ${pwMessage.type === "success" ? "auth-success" : ""}`}>
                        {pwMessage.text}
                      </div>
                    )}
                    <input
                      type="password"
                      className="input-field"
                      placeholder="Current password"
                      value={pwCurrent}
                      onChange={(e) => setPwCurrent(e.target.value)}
                    />
                    <input
                      type="password"
                      className="input-field"
                      placeholder="New password"
                      value={pwNew}
                      onChange={(e) => setPwNew(e.target.value)}
                    />
                    <button type="submit" className="btn btn-primary btn-small">
                      Update Password
                    </button>
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
