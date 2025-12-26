const addbutton = document.querySelector("#addbtn");
const taskvalue = document.querySelector("#add-task");
const list = document.querySelector("#list");
const totalTaskCount = document.querySelector("#totalcount");
const completedTaskCount = document.querySelector("#completedcount");
const clearCompleted = document.querySelector("#clearbtn");

// 1. Helper to update stats and storage
function updateUI() {
    const tasks = document.querySelectorAll(".task-list");
    const completed = document.querySelectorAll(".done");
    
    totalTaskCount.textContent = tasks.length;
    completedTaskCount.textContent = completed.length;
    
    // Save to LocalStorage
    const tasksArray = [];
    tasks.forEach(task => {
        tasksArray.push({
            text: task.querySelector(".task-text").textContent,
            completed: task.classList.contains("done")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasksArray));
}

// 2. Core function to build a task item
function createTaskElement(text, isCompleted = false) {
    const li = document.createElement("li");
    li.classList.add("task-list");
    if (isCompleted) li.classList.add("done");

    li.innerHTML = `
        <input class="task-checkbox" type="checkbox" ${isCompleted ? 'checked' : ''} />
        <span class="task-text">${text}</span>
        <button class="task-delete-btn">Delete</button>
    `;

    // Event: Toggle Done
    li.querySelector(".task-checkbox").addEventListener("change", (e) => {
        li.classList.toggle("done", e.target.checked);
        updateUI();
    });

    // Event: Delete
    li.querySelector(".task-delete-btn").addEventListener("click", () => {
        li.remove();
        updateUI();
    });

    list.appendChild(li);
}

// 3. Event Listeners
addbutton.addEventListener("click", () => {
    const text = taskvalue.value.trim();
    if (text !== "") {
        createTaskElement(text);
        taskvalue.value = "";
        updateUI();
    }
});

taskvalue.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addbutton.click();
});

clearCompleted.addEventListener("click", () => {
    document.querySelectorAll(".done").forEach(task => task.remove());
    updateUI();
});

// 4. Initial Load
function loadTasks() {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    savedTasks.forEach(task => createTaskElement(task.text, task.completed));
    updateUI();
}

loadTasks();