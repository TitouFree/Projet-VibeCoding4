const input = document.getElementById("new-task-input");
const addBtn = document.getElementById("add-task-btn");
const tasksList = document.getElementById("tasks");

let tasks = [];

// Charger depuis localStorage
function loadTasks() {
  const stored = localStorage.getItem("todo-tasks");
  if (stored) {
    tasks = JSON.parse(stored);
    tasks.forEach(renderTask);
  }
}

// Sauvegarder dans localStorage
function saveTasks() {
  localStorage.setItem("todo-tasks", JSON.stringify(tasks));
}

// Créer le DOM pour une tâche
function renderTask(task) {
  const li = document.createElement("li");
  li.className = "task-item";
  li.dataset.id = task.id;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;

  const span = document.createElement("span");
  span.className = "task-text";
  span.textContent = task.text;
  if (task.completed) {
    span.classList.add("completed");
  }

  const delBtn = document.createElement("button");
  delBtn.className = "delete-btn";
  delBtn.textContent = "Supprimer";

  // événements
  checkbox.addEventListener("change", () => {
    task.completed = checkbox.checked;
    if (task.completed) {
      span.classList.add("completed");
    } else {
      span.classList.remove("completed");
    }
    saveTasks();
  });

  delBtn.addEventListener("click", () => {
    tasks = tasks.filter((t) => t.id !== task.id);
    li.remove();
    saveTasks();
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(delBtn);
  tasksList.appendChild(li);
}

// Ajouter une nouvelle tâche
function addTask() {
  const text = input.value.trim();
  if (!text) return;

  const task = {
    id: Date.now(),
    text,
    completed: false,
  };

  tasks.push(task);
  renderTask(task);
  saveTasks();
  input.value = "";
  input.focus();
}

// événements d’ajout
addBtn.addEventListener("click", addTask);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

// init
loadTasks();
