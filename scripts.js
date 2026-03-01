const taskTitle = document.getElementById("taskTitle")
const taskCategory = document.getElementById("taskCategory")
const taskDate = document.getElementById("taskDate")
const addTaskBtn = document.getElementById("addTask")

const taskList = document.getElementById("taskList")
const filters = document.querySelectorAll(".filter")
const taskCount = document.getElementById("taskCount")

let tasks = JSON.parse(localStorage.getItem("tasks")) || []

let currentFilter = "all"

function saveTasks(){
localStorage.setItem("tasks", JSON.stringify(tasks))
}

function updateCounter(){
const active = tasks.filter(task => !task.completed).length
taskCount.textContent = active
}

function renderTasks(){

taskList.innerHTML = ""

let filtered = tasks

if(currentFilter === "active"){
filtered = tasks.filter(t => !t.completed)
}

if(currentFilter === "completed"){
filtered = tasks.filter(t => t.completed)
}

filtered.forEach((task,index)=>{

const div = document.createElement("div")
div.classList.add("task")
if(task.completed) div.classList.add("completed")

div.setAttribute("draggable","true")
div.dataset.index = index

div.innerHTML = `

<div class="task-header">
<span class="task-title">${task.title}</span>
<span class="task-category">${task.category}</span>
</div>

<div class="task-date">Due: ${task.date || "No date"}</div>

<div class="task-actions">

<button class="complete">✓</button>
<button class="edit">Edit</button>
<button class="delete">Delete</button>

</div>

`

taskList.appendChild(div)

div.querySelector(".complete").onclick = ()=>{
tasks[index].completed = !tasks[index].completed
saveTasks()
renderTasks()
}

div.querySelector(".delete").onclick = ()=>{
tasks.splice(index,1)
saveTasks()
renderTasks()
}

div.querySelector(".edit").onclick = ()=>{
const newTitle = prompt("Edit task", task.title)

if(newTitle){
tasks[index].title = newTitle
saveTasks()
renderTasks()
}
}

})

updateCounter()

addDragEvents()

}

addTaskBtn.onclick = ()=>{

if(taskTitle.value.trim()==="") return

const task = {
title: taskTitle.value,
category: taskCategory.value,
date: taskDate.value,
completed:false
}

tasks.push(task)

taskTitle.value=""
taskDate.value=""

saveTasks()
renderTasks()

}

filters.forEach(btn=>{
btn.onclick = ()=>{
filters.forEach(b=>b.classList.remove("active"))
btn.classList.add("active")
currentFilter = btn.dataset.filter
renderTasks()
}
})

let dragStartIndex

function addDragEvents(){

const draggables = document.querySelectorAll(".task")

draggables.forEach(task =>{

task.addEventListener("dragstart", dragStart)

task.addEventListener("dragover", dragOver)

task.addEventListener("drop", dragDrop)

})

}

function dragStart(){

dragStartIndex = +this.dataset.index

}

function dragOver(e){

e.preventDefault()

}

function dragDrop(){

const dragEndIndex = +this.dataset.index

swapTasks(dragStartIndex, dragEndIndex)

renderTasks()

}

function swapTasks(from,to){

const temp = tasks[from]

tasks[from] = tasks[to]

tasks[to] = temp

saveTasks()

}

renderTasks()