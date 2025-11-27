// Function to add a new task
function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskText = taskInput.value.trim();

    if (taskText !== "") {
        const taskList = document.getElementById("taskList");

        // Create a new list item
        const li = document.createElement("li");
        li.innerHTML = `
            ${taskText}
            <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
        `;

        // Append the list item to the task list
        taskList.appendChild(li);

        // Clear the input field
        taskInput.value = "";
    }
}

// Function to delete a task
function deleteTask(button) {
    const li = button.parentElement;
    const taskList = li.parentElement;
    taskList.removeChild(li);
}
