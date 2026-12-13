const form = document.getElementById("todo-form");
const input = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const filters = document.querySelector(".filters");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Save tasks in localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function renderTasks() {
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") return !task.completed;
        if (currentFilter === "completed") return task.completed;
        return true;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task-item";
        li.dataset.id = task.id;

        if (task.completed) {
            li.classList.add("completed");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "Mark task as completed");

        const span = document.createElement("span");
        span.textContent = task.text;

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.dataset.action = "edit";
        editButton.setAttribute("aria-label", "Edit task");

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.dataset.action = "delete";
        deleteButton.setAttribute("aria-label", "Delete task");

        li.append(checkbox, span, editButton, deleteButton);
        taskList.appendChild(li);
    });
}

// Create task
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = input.value.trim();

    if (text === "") return;

    tasks.push({
        id: Date.now().toString(),
        text: text,
        completed: false
    });

    saveTasks();
    renderTasks();
    input.value = "";
});

// Event delegation for update, delete and completion
taskList.addEventListener("click", function(event) {
    const li = event.target.closest(".task-item");
    if (!li) return;

    const id = li.dataset.id;

    if (event.target.dataset.action === "delete") {
        tasks = tasks.filter(task => task.id !== id);
        saveTasks();
        renderTasks();
    }

    if (event.target.dataset.action === "edit") {
        const task = tasks.find(task => task.id === id);
        const updatedText = prompt("Edit your task:", task.text);

        if (updatedText !== null && updatedText.trim() !== "") {
            task.text = updatedText.trim();
            saveTasks();
            renderTasks();
        }
    }
});

// Update task completion
taskList.addEventListener("change", function(event) {
    if (event.target.type === "checkbox") {
        const li = event.target.closest(".task-item");
        const task = tasks.find(task => task.id === li.dataset.id);

        if (task) {
            task.completed = event.target.checked;
            saveTasks();
            renderTasks();
        }
    }
});

// Filter tasks
filters.addEventListener("click", function(event) {
    const filter = event.target.dataset.filter;
    if (!filter) return;

    currentFilter = filter;
    renderTasks();
});

// Show saved tasks when page loads
renderTasks();