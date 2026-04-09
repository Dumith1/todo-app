window.onload = function () {
  let savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

  savedTasks.forEach(task => {
    createTask(task);
  });
};

function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value;

  if (task === "") return;

  createTask(task);

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  input.value = "";
}

function createTask(task) {
  let li = document.createElement("li");
  li.innerText = task;

  li.onclick = function () {
    li.style.textDecoration = "line-through";
  };

  let btn = document.createElement("button");
  btn.innerText = "Delete";

  btn.onclick = function () {
    li.remove();

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(t => t !== task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
  };

  li.appendChild(btn);
  document.getElementById("taskList").appendChild(li);
}