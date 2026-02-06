const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");
const counter = document.getElementById("counter");
const clearDoneBtn = document.getElementById("clearDone");

const STORAGE_KEY = "todo_items_v1";

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveTodos(todos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

let todos = loadTodos();

function updateCounter() {
  const total = todos.length;
  const done = todos.filter(t => t.done).length;
  counter.textContent = `${total} tugas • ${done} selesai`;
}

function render() {
  list.innerHTML = "";

  for (const todo of todos) {
    const li = document.createElement("li");
    li.className = "item" + (todo.done ? " done" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.done;
    checkbox.addEventListener("change", () => {
      todo.done = checkbox.checked;
      saveTodos(todos);
      render();
    });

    const text = document.createElement("div");
    text.className = "text";
    text.textContent = todo.text;

    const del = document.createElement("button");
    del.className = "delete";
    del.type = "button";
    del.textContent = "Hapus";
    del.addEventListener("click", () => {
      todos = todos.filter(t => t.id !== todo.id);
      saveTodos(todos);
      render();
    });

    li.appendChild(checkbox);
    li.appendChild(text);
    li.appendChild(del);
    list.appendChild(li);
  }

  updateCounter();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  todos.unshift({
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    text,
    done: false,
    createdAt: Date.now(),
  });

  saveTodos(todos);
  input.value = "";
  render();
});

clearDoneBtn.addEventListener("click", () => {
  todos = todos.filter(t => !t.done);
  saveTodos(todos);
  render();
});

render();
