const getTasks = () => JSON.parse(localStorage.getItem("tasks")) || [];

const saveTasks = (tasks) =>
  localStorage.setItem("tasks", JSON.stringify(tasks));

const renderProgress = (tasks) => {
  const done = tasks.filter(t => t.checked).length;
  document.getElementById("tasks-progress").textContent =
    `${done} tarefa${done !== 1 ? "s" : ""} concluída${done !== 1 ? "s" : ""}`;
};

const getInitials = (text) =>
  text.split(" ").map(word => word[0]).join("").toUpperCase().slice(0,2);

const renderTasks = () => {
  const tasks = getTasks();
  const list = document.getElementById("todo-list");
  list.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = "task-item";
    if (task.checked) li.classList.add("completed");

    li.innerHTML = `
      <div class="task-left">
        <div class="avatar">${getInitials(task.description)}</div>
        <div class="task-info">
          <strong>${task.description}</strong>
          ${task.label ? `<span class="task-label">${task.label}</span>` : ""}
          <span class="task-date">Criado em: ${task.date}</span>
        </div>
      </div>

      <div class="task-actions">
        <button class="complete-btn">Concluir</button>
        <div class="check-icon">
          <i data-lucide="check"></i>
        </div>
      </div>
    `;

    li.querySelector(".complete-btn").onclick = () =>
      toggleTask(task.id);

    li.querySelector(".check-icon").onclick = () =>
      toggleTask(task.id);

    list.appendChild(li);
  });

  lucide.createIcons();
  renderProgress(tasks);
};

const toggleTask = (id) => {
  const tasks = getTasks().map(task =>
    task.id === id ? { ...task, checked: !task.checked } : task
  );
  saveTasks(tasks);
  renderTasks();
};

document
  .getElementById("create-todo-form")
  .addEventListener("submit", (e) => {
    e.preventDefault();

    const description = document.getElementById("description").value;
    const label = document.getElementById("label").value;

    const tasks = getTasks();

    const newTask = {
      id: Date.now(),
      description,
      label,
      checked: false,
      date: new Date().toLocaleDateString()
    };

    saveTasks([...tasks, newTask]);
    e.target.reset();
    renderTasks();
  });

window.onload = renderTasks;
