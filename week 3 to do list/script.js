function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = taskText;
  span.onclick = function () {
    li.classList.toggle("completed");
  };

  const delBtn = document.createElement("button");
  delBtn.innerHTML = "🗑️";
  delBtn.className = "delete-btn";
  delBtn.onclick = function () {
    li.remove();
  };

  li.appendChild(span);
  li.appendChild(delBtn);

  document.getElementById("taskList").appendChild(li);
  input.value = "";
}

function enterApp() {
  document.getElementById("welcomeScreen").style.display = "none";
  document.getElementById("todoApp").style.display = "block";
}

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskTime = document.getElementById("taskTime");
  const taskText = taskInput.value.trim();
  const timeValue = taskTime.value;

  if (taskText === "") return;

  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = taskText;
  span.onclick = function () {
    li.classList.toggle("completed");
  };

  const delBtn = document.createElement("button");
  delBtn.innerHTML = "🗑️";
  delBtn.className = "delete-btn";
  delBtn.onclick = function () {
    li.remove();
  };

  li.appendChild(span);
  li.appendChild(delBtn);
  document.getElementById("taskList").appendChild(li);

  if (timeValue) {
    scheduleReminder(taskText, timeValue);
  }

  taskInput.value = "";
  taskTime.value = "";
}

function scheduleReminder(task, timeStr) {
  const now = new Date();
  const [hours, minutes] = timeStr.split(":").map(Number);
  const reminderTime = new Date();
  reminderTime.setHours(hours, minutes, 0, 0);

  const timeout = reminderTime.getTime() - now.getTime();

  if (timeout > 0) {
    setTimeout(() => {
      alert(`🔔 Reminder: "${task}" is due now!`);
    }, timeout);
  }
}

// Show live clock
function updateClock() {
  const clock = document.getElementById("clock");
  const now = new Date();
  clock.textContent = now.toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock();

// Enter app from welcome
function enterApp() {
  document.getElementById("welcomeScreen").style.display = "none";
  document.getElementById("todoApp").style.display = "block";
}
