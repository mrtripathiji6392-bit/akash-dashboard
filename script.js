// Current Date
const dateBox = document.getElementById("dateBox");

const today = new Date();

dateBox.innerHTML = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
});


// Add Task
function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");
    li.className = "task";

    li.innerHTML = `
        <span>${taskText}</span>
        <button class="delete-btn" onclick="deleteTask(this)">✕</button>
    `;

    taskList.appendChild(li);

    taskInput.value = "";

    updateTaskCount();
}


// Delete Task
function deleteTask(button) {
    button.parentElement.remove();
    updateTaskCount();
}


// Update Task Count
function updateTaskCount() {
    const taskCount = document.querySelectorAll("#taskList .task").length;

    document.getElementById("taskCount").textContent = taskCount;
}


// Enter key se bhi task add hoga
document.getElementById("taskInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});