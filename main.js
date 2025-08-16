const taskBox = document.getElementById("taskBox");
const addTask = document.getElementById("addTask");
const tbodyBox = document.getElementById("tbodyBox");
const trElement = document.getElementsByTagName("tr");
// const cbElement = document.getElementsByTagName("checkbox");

let tasks = [];

function getTask() {
    const task = taskBox.value;
    return task;
}

function preventTasks() {
    let i = 0;
    let tempTasks = '';
    for(const task of tasks){
        i++;
        tempTasks += `
        <tr id="tr">
            <td>${i}</td>
            <td>${task}</td>
            <td>Done <input type="checkbox"></td>
        </tr>
        `
    }
    // console.log(tempTasks);
    tbodyBox.innerHTML = tempTasks;
}

function saveTasks() {
    const task = JSON.stringify(tasks);
    localStorage.setItem("savedTasks", task);
}

function getSavedTasks() {
    const allTasks = localStorage.getItem("savedTasks");
    if (allTasks) {
        tasks = JSON.parse(allTasks);
        preventTasks();
    }
}

function addNewTask() {
    const task = getTask();
    tasks.push(task);
    preventTasks();
    saveTasks();
}


