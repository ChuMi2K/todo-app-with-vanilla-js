// ==========================
// DOM ELEMENTS
// ==========================
const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("todoList");

// ==========================
// STATE
// ==========================
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// ==========================
// UTIL
// ==========================
function saveToLocalStorage() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// ==========================
// RENDER
// ==========================
function render() {
  list.innerHTML = "";

  todos.forEach(todo => {
    const li = document.createElement("li");
    li.className =
      "flex items-center justify-between bg-gray-100 px-3 py-2 rounded-lg";

    // Task text
    const span = document.createElement("span");
    span.textContent = todo.text;
    span.className = "flex-1 cursor-pointer";

    if (todo.completed) {
      span.classList.add("line-through", "opacity-50");
    }

    span.addEventListener("click", () => toggleComplete(todo.id));

    // Actions container
    const actions = document.createElement("div");
    actions.className = "flex gap-2 ml-3";

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className =
      "bg-yellow-400 hover:bg-yellow-500 text-white px-2 py-1 rounded transition";

    editBtn.addEventListener("click", () => editTodo(todo.id));

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className =
      "bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded transition";

    deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

    actions.append(editBtn, deleteBtn);
    li.append(span, actions);
    list.appendChild(li);
  });
}

// ==========================
// CRUD FUNCTIONS
// ==========================

function addTodo() {
  const value = input.value.trim();
  if (!value) return;

  const newTodo = {
    id: Date.now(),
    text: value,
    completed: false
  };

  todos.push(newTodo);
  input.value = "";

  saveToLocalStorage();
  render();
}

function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  saveToLocalStorage();
  render();
}

function toggleComplete(id) {
  todos = todos.map(todo =>
    todo.id === id
      ? { ...todo, completed: !todo.completed }
      : todo
  );

  saveToLocalStorage();
  render();
}

function editTodo(id) {
  const todo = todos.find(t => t.id === id);
  const newText = prompt("Edit task:", todo.text);

  if (newText !== null && newText.trim() !== "") {
    todo.text = newText.trim();
    saveToLocalStorage();
    render();
  }
}

// ==========================
// EVENTS
// ==========================

addBtn.addEventListener("click", addTodo);

input.addEventListener("keypress", e => {
  if (e.key === "Enter") addTodo();
});

// Multi-tab sync
window.addEventListener("storage", (e) => {
  if (e.key === "todos") {
    todos = JSON.parse(e.newValue) || [];
    render();
  }
});

// Initial render
render();
