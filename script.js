let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function showTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

   let filter = document.getElementById("filter").value;

tasks.forEach((task, index) => {
    if (filter !== "All" && task.subject !== filter) return;
        let li = document.createElement("li");

        let span = document.createElement("span");
        span.textContent = task.subject + " - " + task.text;

        if (task.done) {
            span.style.textDecoration = "line-through";
        }

        span.onclick = function () {
            tasks[index].done = !tasks[index].done;
            saveTasks();
        };

        let delBtn = document.createElement("button");
        delBtn.textContent = "❌";
        delBtn.onclick = function () {
            tasks.splice(index, 1);
            saveTasks();
        };

        li.appendChild(span);
        li.appendChild(delBtn);
        list.appendChild(li);
    });
let completed = tasks.filter(t => t.done).length;
let total = tasks.length;

let percent = total === 0 ? 0 : Math.round((completed / total) * 100);

document.getElementById("progressText").textContent = "Progress: " + percent + "%";
document.getElementById("progressFill").style.width = percent + "%";
}

function addTask() {
    let input = document.getElementById("taskInput");
    let subject = document.getElementById("subject").value;

    if (input.value === "") return;

    tasks.push({
        text: input.value,
        subject: subject,
        done: false
    });

    saveTasks();
    input.value = "";
}}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    showTasks();
}

// Load tasks on start
showTasks();