
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const progress = document.getElementById("progress");
const clearButton = document.getElementById("clearCompleted");

// Load previously saved tasks
let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

// Save tasks to local storage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add a new task
function addTask(text) {
    tasks.push({
        text: text,
        completed: false
    });

    saveTasks();
    renderTasks();
}

// Mark a task as completed or incomplete
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;

    saveTasks();
    renderTasks();
}

// Delete a task
function deleteTask(index) {
    tasks.splice(index, 1);

    saveTasks();
    renderTasks();
}

// Display all tasks
function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", task.text);
        checkbox.onchange = () => toggleTask(index);

        const text = document.createElement("span");
        text.textContent = task.text;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "✕";
        deleteButton.className = "delete";
        deleteButton.setAttribute("aria-label", "Delete task");
        deleteButton.onclick = () => deleteTask(index);

        li.append(checkbox, text, deleteButton);
        taskList.appendChild(li);
    });

    const completed = tasks.filter(
        task => task.completed
    ).length;

    progress.textContent =
        `${completed} of ${tasks.length} tasks completed`;
}

// Handle new task submissions
taskForm.addEventListener("submit", event => {

    event.preventDefault();

    const text = taskInput.value.trim();

    if (text !== "") {
        addTask(text);
        taskInput.value = "";
    }
});

// Clear completed tasks
clearButton.addEventListener("click", () => {

    tasks = tasks.filter(task => !task.completed);

    saveTasks();
    renderTasks();
});

// Display saved tasks when the app opens
renderTasks();

// Register the service worker
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js")
        .then(() => console.log("Service worker registered"))
        .catch(error => console.error(error));
}
