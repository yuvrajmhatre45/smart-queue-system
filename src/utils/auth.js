// Simple localStorage-backed auth layer.
// NOTE: This is a front-end-only demo auth system (no backend yet).
// Good enough for prototyping the UX; swap for real JWT/OAuth + a server
// before going to production (see FEATURES.md "Security Considerations").

const ADMIN_SESSION_KEY = "sq_admin_session";
const ADMIN_ACCOUNTS_KEY = "sq_admin_accounts";
const CUSTOMER_SESSION_KEY = "sq_customer_session";
const CUSTOMERS_KEY = "sq_customers";
const CUSTOMER_HISTORY_PREFIX = "sq_customer_history_";

// ---------- Admin ----------

const DEFAULT_ADMIN_ACCOUNTS = [
  { username: "admin", password: "admin123", role: "Super Admin", name: "Administrator" },
  { username: "officer", password: "officer123", role: "Officer", name: "Branch Officer" },
];

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore write failures (e.g. private browsing)
  }
}

export function getAdminAccounts() {
  const stored = readJSON(ADMIN_ACCOUNTS_KEY, null);
  if (stored) return stored;
  writeJSON(ADMIN_ACCOUNTS_KEY, DEFAULT_ADMIN_ACCOUNTS);
  return DEFAULT_ADMIN_ACCOUNTS;
}

export function getAdminSession() {
  return readJSON(ADMIN_SESSION_KEY, null);
}

export function loginAdmin(username, password) {
  const accounts = getAdminAccounts();
  const match = accounts.find(
    (a) => a.username.toLowerCase() === username.trim().toLowerCase() && a.password === password
  );
  if (!match) {
    return { success: false, error: "Invalid username or password" };
  }
  const session = {
    username: match.username,
    name: match.name,
    role: match.role,
    loggedInAt: new Date().toISOString(),
  };
  writeJSON(ADMIN_SESSION_KEY, session);
  return { success: true, session };
}

export function logoutAdmin() {
  localStorage.removeItem(ADMIN_SESSION_KEY);
}

export function changeAdminPassword(username, currentPassword, newPassword) {
  const accounts = getAdminAccounts();
  const idx = accounts.findIndex(
    (a) => a.username.toLowerCase() === username.toLowerCase() && a.password === currentPassword
  );
  if (idx === -1) {
    return { success: false, error: "Current password is incorrect" };
  }
  accounts[idx].password = newPassword;
  writeJSON(ADMIN_ACCOUNTS_KEY, accounts);
  return { success: true };
}

// ---------- Customer ----------

export function getCustomerSession() {
  return readJSON(CUSTOMER_SESSION_KEY, null);
}

// "Login" for customers is intentionally lightweight (name + phone, no
// password) — it just creates/recognises a profile so their queue history
// can persist across visits, rather than gating access behind a password.
export function loginCustomer(name, phone) {
  const cleanPhone = phone.trim();
  const cleanName = name.trim();
  if (!cleanName || cleanPhone.length < 7) {
    return { success: false, error: "Please enter a valid name and phone number" };
  }
  const customers = readJSON(CUSTOMERS_KEY, []);
  let customer = customers.find((c) => c.phone === cleanPhone);
  if (!customer) {
    customer = { phone: cleanPhone, name: cleanName, createdAt: new Date().toISOString() };
    customers.push(customer);
  } else {
    customer.name = cleanName; // keep name fresh
  }
  writeJSON(CUSTOMERS_KEY, customers);
  writeJSON(CUSTOMER_SESSION_KEY, customer);
  return { success: true, customer };
}

export function logoutCustomer() {
  localStorage.removeItem(CUSTOMER_SESSION_KEY);
}

export function getCustomerHistory(phone) {
  return readJSON(CUSTOMER_HISTORY_PREFIX + phone, []);
}

export function addCustomerHistoryEntry(phone, entry) {
  const history = getCustomerHistory(phone);
  history.unshift(entry);
  writeJSON(CUSTOMER_HISTORY_PREFIX + phone, history.slice(0, 50));
}
