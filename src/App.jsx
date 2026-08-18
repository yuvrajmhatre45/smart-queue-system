import { useState, useEffect } from "react";
import "./App.css";
import CustomerDashboard from "./components/CustomerDashboard";
import AdminDashboard from "./components/AdminDashboard";
import AdminLogin from "./components/AdminLogin";
import CustomerLogin from "./components/CustomerLogin";
import {
  getAdminSession,
  logoutAdmin,
  getCustomerSession,
  logoutCustomer,
  getCustomerHistory,
  addCustomerHistoryEntry,
} from "./utils/auth";

function App() {
  // userMode: home | customerLogin | customer | adminLogin | admin
  const [userMode, setUserMode] = useState("home");
  const [tokens, setTokens] = useState([]);
  const [currentServing, setCurrentServing] = useState(100);
  const [nextTokenNumber, setNextTokenNumber] = useState(101);
  const [userToken, setUserToken] = useState(null);
  const [queueHistory, setQueueHistory] = useState([]);

  // Auth state
  const [adminSession, setAdminSession] = useState(null);
  const [customer, setCustomer] = useState(null);
  const [customerHistory, setCustomerHistory] = useState([]);

  // Form state
  const [name, setName] = useState("");
  const [branch, setBranch] = useState("");
  const [service, setService] = useState("");

  // Branches / services are now admin-manageable
  const [branches, setBranches] = useState([
    "Virar Branch",
    "Vasai Branch",
    "Nallasopara Branch",
  ]);
  const [services, setServices] = useState([
    "Account Opening",
    "Cash Deposit",
    "Cash Withdrawal",
    "Document Verification",
    "Loan Application",
    "Account Closure",
  ]);

  // Restore any existing sessions on load
  useEffect(() => {
    const existingCustomer = getCustomerSession();
    if (existingCustomer) {
      setCustomer(existingCustomer);
      setCustomerHistory(getCustomerHistory(existingCustomer.phone));
      setName(existingCustomer.name);
    }
    const existingAdmin = getAdminSession();
    if (existingAdmin) {
      setAdminSession(existingAdmin);
    }
  }, []);

  // Generate unique token
  const generateToken = () => {
    if (!name || !branch || !service) {
      alert("Please fill all details!");
      return;
    }

    const token = {
      id: nextTokenNumber,
      name,
      branch,
      service,
      timestamp: new Date(),
      status: "waiting",
      estimatedWaitTime: calculateWaitTime(nextTokenNumber),
      position: tokens.length + 1,
    };

    setTokens([...tokens, token]);
    setUserToken(token);
    setNextTokenNumber(nextTokenNumber + 1);

    if (customer) {
      addCustomerHistoryEntry(customer.phone, {
        id: token.id,
        branch: token.branch,
        service: token.service,
        status: "waiting",
        timestamp: token.timestamp,
      });
      setCustomerHistory(getCustomerHistory(customer.phone));
    }

    setBranch("");
    setService("");

    setUserMode("customer");
  };

  const calculateWaitTime = (tokenNum) => {
    const peopleAhead = Math.max(tokenNum - currentServing - 1, 0);
    return peopleAhead * 3; // 3 minutes per person
  };

  const callNext = () => {
    if (tokens.length > 0) {
      const nextPersonIdx = tokens.findIndex((t) => t.status === "waiting");
      if (nextPersonIdx !== -1) {
        const updatedTokens = [...tokens];
        updatedTokens[nextPersonIdx].status = "serving";
        setTokens(updatedTokens);
        setCurrentServing(updatedTokens[nextPersonIdx].id);

        setQueueHistory([
          ...queueHistory,
          {
            ...updatedTokens[nextPersonIdx],
            calledAt: new Date(),
            completedAt: null,
          },
        ]);
      }
    }
  };

  const skipToken = (tokenId) => {
    const updatedTokens = tokens.map((t) =>
      t.id === tokenId ? { ...t, status: "skipped" } : t
    );
    setTokens(updatedTokens);
  };

  const cancelToken = (tokenId) => {
    if (userToken?.id === tokenId) {
      setUserToken(null);
      setUserMode("home");
    }
    const updatedTokens = tokens.filter((t) => t.id !== tokenId);
    setTokens(updatedTokens);
  };

  const completeToken = (tokenId) => {
    const updatedTokens = tokens.map((t) =>
      t.id === tokenId ? { ...t, status: "completed" } : t
    );
    setTokens(updatedTokens);

    const completedToken = updatedTokens.find((t) => t.id === tokenId);
    if (completedToken) {
      setQueueHistory(
        queueHistory.map((h) =>
          h.id === tokenId ? { ...h, completedAt: new Date() } : h
        )
      );
    }
  };

  const getQueueStats = () => {
    const totalTokens = tokens.length + queueHistory.length;
    const completedTokens = tokens.filter((t) => t.status === "completed").length;
    const waitingTokens = tokens.filter((t) => t.status === "waiting").length;
    const servingToken = tokens.find((t) => t.status === "serving");
    const avgWaitTime =
      completedTokens > 0
        ? Math.round(
            queueHistory.reduce((sum, t) => {
              if (t.completedAt && t.calledAt) {
                return sum + (t.completedAt - t.calledAt) / 1000 / 60;
              }
              return sum;
            }, 0) / completedTokens
          )
        : 0;

    return {
      totalTokens,
      completedTokens,
      waitingTokens,
      servingToken,
      avgWaitTime,
    };
  };

  // ---------- Branch / Service management (admin function) ----------
  const addBranch = (b) => setBranches((prev) => (prev.includes(b) ? prev : [...prev, b]));
  const removeBranch = (b) => setBranches((prev) => prev.filter((x) => x !== b));
  const addService = (s) => setServices((prev) => (prev.includes(s) ? prev : [...prev, s]));
  const removeService = (s) => setServices((prev) => prev.filter((x) => x !== s));

  // ---------- Auth handlers ----------
  const handleAdminLoginSuccess = (session) => {
    setAdminSession(session);
    setUserMode("admin");
  };

  const handleAdminLogout = () => {
    logoutAdmin();
    setAdminSession(null);
    setUserMode("home");
  };

  const handleCustomerLoginSuccess = (cust) => {
    setCustomer(cust);
    setCustomerHistory(getCustomerHistory(cust.phone));
    setName(cust.name);
    setUserMode("home");
  };

  const handleCustomerLogout = () => {
    logoutCustomer();
    setCustomer(null);
    setCustomerHistory([]);
    setUserToken(null);
    setUserMode("home");
  };

  return (
    <div className="app-wrapper">
      {userMode === "home" && (
        <div className="app-container">
          <div className="header">
            <h1 className="title">Smart Queue</h1>
            <p className="subtitle">Intelligent Queue Management Solution</p>
          </div>

          <div className="hero-section">
            <p className="hero-text">
              Get your virtual token and skip the line. Real-time queue updates and smart waiting time estimation.
            </p>
          </div>

          {!customer ? (
            <div className="hero-section" style={{ paddingTop: 0 }}>
              <button
                className="btn btn-primary"
                onClick={() => setUserMode("customerLogin")}
              >
                Sign In to Get a Token
              </button>
            </div>
          ) : (
            <form className="form-section">
              <div className="branch-filter" style={{ marginBottom: 4 }}>
                <label>Signed in as {customer.name}</label>
              </div>
              <input
                type="text"
                placeholder="Enter Your Name"
                className="input-field"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <select
                className="select-field"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
              >
                <option value="">Select Branch</option>
                {branches.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>

              <select
                className="select-field"
                value={service}
                onChange={(e) => setService(e.target.value)}
              >
                <option value="">Select Service</option>
                {services.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>

              <button
                type="button"
                className="btn btn-primary"
                onClick={generateToken}
              >
                Generate Token
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCustomerLogout}
              >
                Sign Out
              </button>
            </form>
          )}

          <div className="mode-selector">
            <button
              className={`mode-btn ${userMode === "home" ? "active" : ""}`}
              onClick={() => setUserMode("home")}
            >
              Customer
            </button>
            <button
              className="mode-btn"
              onClick={() =>
                setUserMode(adminSession ? "admin" : "adminLogin")
              }
            >
              Admin
            </button>
          </div>
        </div>
      )}

      {userMode === "customerLogin" && (
        <CustomerLogin
          onLoginSuccess={handleCustomerLoginSuccess}
          onBack={() => setUserMode("home")}
        />
      )}

      {userMode === "adminLogin" && (
        <AdminLogin
          onLoginSuccess={handleAdminLoginSuccess}
          onBack={() => setUserMode("home")}
        />
      )}

      {userMode === "customer" && userToken && (
        <CustomerDashboard
          token={userToken}
          allTokens={tokens}
          currentServing={currentServing}
          customer={customer}
          history={customerHistory}
          onBack={() => {
            setUserMode("home");
            setUserToken(null);
          }}
          onCancel={() => {
            cancelToken(userToken.id);
            setUserMode("home");
          }}
          onLogout={handleCustomerLogout}
        />
      )}

      {userMode === "admin" && adminSession && (
        <AdminDashboard
          tokens={tokens}
          currentServing={currentServing}
          onCallNext={callNext}
          onSkipToken={skipToken}
          onCompleteToken={completeToken}
          stats={getQueueStats()}
          queueHistory={queueHistory}
          branches={branches}
          services={services}
          onAddBranch={addBranch}
          onRemoveBranch={removeBranch}
          onAddService={addService}
          onRemoveService={removeService}
          adminSession={adminSession}
          onLogout={handleAdminLogout}
          onBack={() => setUserMode("home")}
        />
      )}
    </div>
  );
}

export default App;
