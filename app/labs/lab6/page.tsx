"use client";
import { useState, useEffect } from "react";
const server = process.env.NEXT_PUBLIC_HTTP_SERVER ?? "http://localhost:4000";
type Todo = { _id: string; title: string; completed: boolean };
type User = {
  _id: string;
  firstName: string;
  lastName: string;
  username: string;
  role: string;
};
async function api(path: string, method = "GET", data?: object) {
  const response = await fetch(server + path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw Error("Request failed (" + response.status + ")");
  return response.json();
}
export default function Lab6() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [status, setStatus] = useState("Checking connection...");
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("");
  const [title, setTitle] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  useEffect(() => {
    let active = true;
    Promise.all([api("/lab6/status"), api("/lab6/todos"), api("/api/users")])
      .then(([db, list, people]) => {
        if (active) {
          setStatus(db.mongo ? "Connected to MongoDB" : "Disconnected");
          setTodos(list);
          setUsers(people);
        }
      })
      .catch(() => {
        if (active) setStatus("Unable to reach the server");
      });
    return () => {
      active = false;
    };
  }, []);
  async function change(
    method: string,
    path = "",
    data?: object,
    query = filter,
  ) {
    setError("");
    try {
      if (method !== "GET") await api("/lab6/todos" + path, method, data);
      setTodos(await api("/lab6/todos" + query));
      if (method === "POST") setTitle("");
    } catch {
      setError("Could not update the list. Please reload.");
    }
  }
  return (
    <main className="container py-4">
      <h1>Lab 6 · MongoDB</h1>
      <h2>Connection</h2>
      <p>
        {status} · <a href={server + "/lab6/status"}>Server status</a>
      </p>
      <h2>Todos</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (title.trim())
            void change("POST", "", { title: title.trim(), completed: false });
        }}
      >
        <input
          required
          aria-label="Todo title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New todo"
        />
        <button className="btn btn-primary mx-2">Add todo</button>
        <select
          aria-label="Completion"
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            void change("GET", "", undefined, e.target.value);
          }}
        >
          <option value="">All</option>
          <option value="?completed=true">Completed</option>
          <option value="?completed=false">Open</option>
        </select>
      </form>
      <p role="alert">{error}</p>
      {todos.map((t) => (
        <div key={t._id}>
          <label>
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() =>
                change("PUT", "/" + t._id, { completed: !t.completed })
              }
            />{" "}
            {t.title}
          </label>
          <button
            className="btn btn-link"
            onClick={() => {
              const value = prompt("Edit todo", t.title)?.trim();
              if (value) void change("PUT", "/" + t._id, { title: value });
            }}
          >
            Edit
          </button>
          <button
            className="btn btn-outline-danger"
            onClick={() => change("DELETE", "/" + t._id)}
          >
            Delete
          </button>
        </div>
      ))}
      <h2 className="mt-4">Users</h2>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setError("");
          try {
            setUsers(
              await api("/api/users?" + new URLSearchParams({ role, name })),
            );
          } catch {
            setError("Could not load users");
          }
        }}
      >
        <input
          aria-label="Name"
          placeholder="First or last name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <select
          aria-label="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="">All roles</option>
          {["FACULTY", "STUDENT", "ADMIN", "TA"].map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
        <button className="btn btn-primary mx-2">Search</button>
      </form>
      <ul>
        {users.map((u) => (
          <li key={u._id}>
            <a href={server + "/api/users/" + u._id}>
              {u.firstName || u.username} {u.lastName}
            </a>{" "}
            · {u.role}
          </li>
        ))}
      </ul>
    </main>
  );
}
