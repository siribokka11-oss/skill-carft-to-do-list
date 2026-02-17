function addTask() {
    const taskInput = document.getElementById("taskInput");
    const dateInput = document.getElementById("dateInput");
    const taskList = document.getElementById("taskList");

    const taskText = taskInput.value.trim();
    const taskDate = dateInput.value;

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    const taskDiv = document.createElement("div");
    taskDiv.classList.add("task");

    taskDiv.innerHTML = `
        <h4>${taskText}</h4>
        <small>${taskDate ? new Date(taskDate).toLocaleString() : ""}</small>
        <div class="task-buttons">
            <button onclick="completeTask(this)">✔</button>
            <button onclick="editTask(this)">✏</button>
            <button onclick="deleteTask(this)">🗑</button>
        </div>
    `;

    taskList.appendChild(taskDiv);

    taskInput.value = "";
    dateInput.value = "";
}

function completeTask(button) {
    const taskDiv = button.closest(".task");
    taskDiv.classList.toggle("complete");
}

function deleteTask(button) {
    const taskDiv = button.closest(".task");
    taskDiv.remove();
}

function editTask(button) {
    const taskDiv = button.closest(".task");
    const title = taskDiv.querySelector("h4");

    const newTask = prompt("Edit task:", title.innerText);
    if (newTask !== null && newTask.trim() !== "") {
        title.innerText = newTask;
    }
}