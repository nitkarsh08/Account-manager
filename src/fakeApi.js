const KEY_USERS = "am_users";

const readUsers = () => {
  const raw = localStorage.getItem(KEY_USERS);
  return raw ? JSON.parse(raw) : [];
};

const writeUsers = (arr) => localStorage.setItem(KEY_USERS, JSON.stringify(arr));

export async function register({ name, email, password }) {
  const users = readUsers();
  if (users.find(u => u.email === email)) {
    const e = new Error("Email already registered");
    e.code = "EMAIL_EXISTS";
    throw e;
  }
  const id = Date.now();
  const user = { id, name, email, password };
  users.push(user);
  writeUsers(users);
  return { id, name, email };
}

export async function login({ email, password }) {
  const users = readUsers();
  const u = users.find(it => it.email === email && it.password === password);
  if (!u) {
    const e = new Error("Invalid credentials");
    e.code = "AUTH_FAILED";
    throw e;
  }
  return { id: u.id, name: u.name, email: u.email };
}

export async function updateUser({ id, name, email, password }) {
  const users = readUsers();
  const idx = users.findIndex(u => u.id === id);
  if (idx === -1) throw new Error("User not found");
  if (users.some(u => u.email === email && u.id !== id)) {
    const e = new Error("Email already in use");
    e.code = "EMAIL_IN_USE";
    throw e;
  }
  users[idx] = { ...users[idx], name, email, password };
  writeUsers(users);
  return { id, name, email };
}
