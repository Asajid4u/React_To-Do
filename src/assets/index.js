// script.js

const taskInput = document.getElementById("inputText");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("showTask");
const multiBtn = document.getElementById("multiBtn");


addBtn.addEventListener("click", addTask);

function addTask() {

  const taskText = taskInput.value;

  const li = document.createElement("li");  
    li.innerHTML = taskText;

    taskList.appendChild(li);
    taskInput.value = "";

    };

// Multi-function Button

    multiBtn.addEventListener("click", () => {
        taskList.textContent = "";
    });

    multiBtn.addEventListener("dblclick", () => {
        output.textContent = "Double click happend!";
    });
