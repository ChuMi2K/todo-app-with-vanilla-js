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

    const span = document.createElement("span");
    span.textContent = todo.text;
    span.className = "task-text";
    if (todo.completed) span.classList.add("completed");

    span.addEventListener("click", () => toggleComplete(todo.id));

    const actions = document.createElement("div");
    actions.className = "actions";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => editTodo(todo.id));

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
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

// Sync many tabs at the same time
window.addEventListener("storage", (e) => {
  if (e.key === "todos") {
    todos = JSON.parse(e.newValue);
    render();
  }
});


// Initial render
render();
