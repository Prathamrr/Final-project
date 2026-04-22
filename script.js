const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const notes = document.getElementById("notes");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const themeToggle = document.getElementById("themeToggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
notes.value = localStorage.getItem("notes") || "";

// Render tasks
function renderTasks() {
  taskList.innerHTML = "";

  let completed = 0;

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    const daysLeft = getDaysLeft(task.date);

    li.innerHTML = `
      <span>
        ${task.name} <br>
        <small>${daysLeft}</small>
      </span>
      <div>
        <button onclick="toggleComplete(${index})">✔</button>
        <button onclick="deleteTask(${index})">❌</button>
      </div>
    `;

    if (task.completed) {
      li.style.textDecoration = "line-through";
      completed++;
    }

    taskList.appendChild(li);
  });

  updateProgress(completed);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add task
addTaskBtn.addEventListener("click", () => {
  if (taskInput.value === "") return;

  tasks.push({
    name: taskInput.value,
    date: dateInput.value,
    completed: false
  });

  taskInput.value = "";
  dateInput.value = "";

  renderTasks();
});

// Delete task
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

// Toggle complete
function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

// Countdown
function getDaysLeft(date) {
  if (!date) return "No deadline";

  const today = new Date();
  const target = new Date(date);
  const diff = target - today;

  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

  if (days < 0) return "Overdue";
  if (days === 0) return "Due today";
  return `${days} days left`;
}

// Progress
function updateProgress(completed) {
  const total = tasks.length;
  const percent = total === 0 ? 0 : (completed / total) * 100;

  progressFill.style.width = percent + "%";
  progressText.textContent = `${Math.round(percent)}% completed`;
}

// Save notes
notes.addEventListener("input", () => {
  localStorage.setItem("notes", notes.value);
});

// Dark mode
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Initial render
renderTasks();