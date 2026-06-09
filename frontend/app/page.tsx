"use client";
import { useState } from "react";

// =====================================================
// YOUR FIRST FULL-STACK TODO APP
// =====================================================
// This file is your entire frontend.
// Every line has a comment explaining what it does!
// =====================================================


// ── FAKE DATABASE (simulates Rust API) ───────────────
// In a real app, this data lives in a Rust server.
// Here we keep it in memory so you can see how it works.
let fakeDatabase = [];
let nextId = 1;

// These 4 functions = Create, Read, Update, Delete (CRUD)
function dbGetAll()       { return [...fakeDatabase]; }
function dbAdd(text)      { const t = {id: nextId++, text, done: false}; fakeDatabase.unshift(t); return t; }
function dbToggle(id)     { fakeDatabase = fakeDatabase.map(t => t.id === id ? {...t, done: !t.done} : t); return fakeDatabase.find(t => t.id === id); }
function dbDelete(id)     { fakeDatabase = fakeDatabase.filter(t => t.id !== id); }


// ── COMPONENT 1: One single todo row ─────────────────
// A "component" is a reusable piece of UI — like a LEGO brick.
// This one shows: [ ] Task text  [Delete]
function TodoRow({ todo, onToggle, onDelete }) {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "14px 16px",
      marginBottom: "10px",
      background: todo.done ? "#f0fdf4" : "#ffffff",
      border: `2px solid ${todo.done ? "#86efac" : "#e2e8f0"}`,
      borderRadius: "12px",
    }}>

      {/* Circle checkbox button */}
      <button
        onClick={() => onToggle(todo.id)}
        style={{
          width: "28px", height: "28px",
          borderRadius: "50%",
          border: `2px solid ${todo.done ? "#22c55e" : "#cbd5e1"}`,
          background: todo.done ? "#22c55e" : "white",
          color: "white", fontSize: "14px",
          cursor: "pointer", flexShrink: 0,
        }}
      >
        {todo.done ? "✓" : ""}
      </button>

      {/* The task text */}
      <span style={{
        flex: 1,
        fontSize: "15px",
        color: todo.done ? "#86efac" : "#1e293b",
        textDecoration: todo.done ? "line-through" : "none",
      }}>
        {todo.text}
      </span>

      {/* Delete button */}
      <button
        onClick={() => onDelete(todo.id)}
        style={{
          background: "none", border: "none",
          color: "#fca5a5", fontSize: "22px",
          cursor: "pointer", lineHeight: 1,
        }}
      >
        ×
      </button>
    </div>
  );
}


// ── COMPONENT 2: Empty state message ─────────────────
function EmptyMessage() {
  return (
    <div style={{
      textAlign: "center",
      padding: "40px 20px",
      color: "#94a3b8",
      fontSize: "15px",
    }}>
      👆 Add your first task above!
    </div>
  );
}


// ── MAIN PAGE COMPONENT ───────────────────────────────
// This is what Next.js shows at http://localhost:3000
// useState = React's way of remembering changing data
export default function Home() {

  // These are our "state variables" — they update the UI when changed
  const [todos, setTodos]   = useState([]);   // list of all tasks
  const [input, setInput]   = useState("");   // what you're typing
  const [filter, setFilter] = useState("all"); // all / active / done


  // ── ADD a new task ──────────────────────────────────
  function handleAdd() {
    if (!input.trim()) return; // don't add empty tasks
    const newTodo = dbAdd(input.trim()); // save to fake database
    setTodos([newTodo, ...todos]);       // update the screen
    setInput("");                        // clear the text box
  }


  // ── TOGGLE done/not done ────────────────────────────
  function handleToggle(id) {
    const updated = dbToggle(id);                          // update in database
    setTodos(todos.map(t => t.id === id ? updated : t));  // update on screen
  }


  // ── DELETE a task ───────────────────────────────────
  function handleDelete(id) {
    dbDelete(id);                            // remove from database
    setTodos(todos.filter(t => t.id !== id)); // remove from screen
  }


  // ── FILTER which todos to show ──────────────────────
  const visibleTodos = todos.filter(t => {
    if (filter === "active") return !t.done;
    if (filter === "done")   return t.done;
    return true; // "all" shows everything
  });

  const doneCount   = todos.filter(t => t.done).length;
  const activeCount = todos.filter(t => !t.done).length;


  // ── WHAT THE PAGE LOOKS LIKE ────────────────────────
  // Everything inside "return" is the actual HTML/UI
  return (
    <div style={{
      minHeight: "100vh",
      background: "#f8fafc",
      fontFamily: "system-ui, sans-serif",
      padding: "40px 16px",
    }}>

      {/* ── Page wrapper ── */}
      <div style={{ maxWidth: "560px", margin: "0 auto" }}>


        {/* ── HEADER ── */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{ fontSize: "48px", marginBottom: "8px" }}>📋</div>
          <h1 style={{
            margin: 0, fontSize: "32px", fontWeight: 800,
            color: "#0f172a", letterSpacing: "-1px",
          }}>
            My Todo App
          </h1>
          <p style={{ margin: "8px 0 0", color: "#64748b", fontSize: "14px" }}>
            Built with React · Next.js · NestJS · Rust
          </p>
        </div>


        {/* ── ADD TASK BOX ── */}
        <div style={{
          background: "white",
          borderRadius: "16px",
          padding: "20px",
          marginBottom: "16px",
          boxShadow: "0 1px 3px #0000001a",
          border: "1px solid #e2e8f0",
        }}>
          <p style={{ margin: "0 0 12px", fontWeight: 700, color: "#374151" }}>
            ✏️ What needs to be done?
          </p>

          {/* Text input — controlled by "input" state */}
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            placeholder="Type a task and press Enter..."
            style={{
              width: "100%",
              padding: "12px 14px",
              fontSize: "15px",
              border: "2px solid #e2e8f0",
              borderRadius: "10px",
              outline: "none",
              boxSizing: "border-box",
              marginBottom: "12px",
              fontFamily: "inherit",
            }}
          />

          {/* Add button */}
          <button
            onClick={handleAdd}
            style={{
              width: "100%",
              padding: "12px",
              background: input.trim() ? "#3b82f6" : "#e2e8f0",
              color: input.trim() ? "white" : "#94a3b8",
              border: "none",
              borderRadius: "10px",
              fontSize: "15px",
              fontWeight: 700,
              cursor: input.trim() ? "pointer" : "default",
              fontFamily: "inherit",
            }}
          >
            + Add Task
          </button>
        </div>


        {/* ── FILTER BUTTONS + STATS ── */}
        <div style={{
          background: "white",
          borderRadius: "16px",
          padding: "14px 16px",
          marginBottom: "16px",
          boxShadow: "0 1px 3px #0000001a",
          border: "1px solid #e2e8f0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "10px",
        }}>
          {/* Filter tabs */}
          <div style={{ display: "flex", gap: "6px" }}>
            {["all", "active", "done"].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: "6px 14px",
                  borderRadius: "20px",
                  border: "none",
                  background: filter === f ? "#0f172a" : "#f1f5f9",
                  color: filter === f ? "white" : "#475569",
                  fontWeight: 600,
                  fontSize: "13px",
                  cursor: "pointer",
                  textTransform: "capitalize",
                  fontFamily: "inherit",
                }}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Stats */}
          <span style={{ fontSize: "13px", color: "#94a3b8" }}>
            {activeCount} left · {doneCount} done
          </span>
        </div>


        {/* ── TODO LIST ── */}
        <div style={{
          background: "white",
          borderRadius: "16px",
          padding: "16px",
          boxShadow: "0 1px 3px #0000001a",
          border: "1px solid #e2e8f0",
          minHeight: "80px",
        }}>
          {/* Show empty message or list of todos */}
          {visibleTodos.length === 0
            ? <EmptyMessage />
            : visibleTodos.map(todo => (
                <TodoRow
                  key={todo.id}
                  todo={todo}
                  onToggle={handleToggle}
                  onDelete={handleDelete}
                />
              ))
          }
        </div>


        {/* ── CLEAR COMPLETED BUTTON ── */}
        {doneCount > 0 && (
          <div style={{ textAlign: "center", marginTop: "16px" }}>
            <button
              onClick={() => {
                fakeDatabase = fakeDatabase.filter(t => !t.done);
                setTodos(todos.filter(t => !t.done));
              }}
              style={{
                background: "none", border: "none",
                color: "#94a3b8", fontSize: "13px",
                cursor: "pointer", textDecoration: "underline",
                fontFamily: "inherit",
              }}
            >
              Clear {doneCount} completed task{doneCount > 1 ? "s" : ""}
            </button>
          </div>
        )}


        {/* ── TECH STACK LABEL ── */}
        <div style={{
          marginTop: "32px",
          background: "#0f172a",
          borderRadius: "12px",
          padding: "16px 20px",
          color: "#475569",
          fontSize: "12px",
          fontFamily: "monospace",
          lineHeight: "2",
        }}>
          <span style={{ color: "#38bdf8" }}>React</span> — builds this UI you see<br/>
          <span style={{ color: "#a78bfa" }}>Next.js</span> — serves this page at localhost:3000<br/>
          <span style={{ color: "#34d399" }}>NestJS</span> — backend logic at localhost:3001<br/>
          <span style={{ color: "#fb923c" }}>Rust API</span> — data store at localhost:8080
        </div>

      </div>
    </div>
  );
}