let taskInput = document.querySelector("#task-input");
let addBtn = document.querySelector("#addTask-btn");

function addTask(){
    let enterdInput = taskInput.value;
    if(enterdInput==="" || enterdInput===" "){
        return;
    }
    else{
        tasks.push({
            id:Date.now(),
            taskName:enterdInput,
            isComplete:false
        });
    }
   
    updateTasks();
    renderTasks(tasks);
    console.log(tasks);
    taskInput.value = "";
}

let tasks = JSON.parse(localStorage.getItem("task")||"[]");
addBtn.addEventListener("click", ()=>{
    addTask();
})

document.addEventListener("keydown", (event)=>{
    if(event.key === "Enter"){
        addTask();
    }
    else{
        return;
    }
})

// const clearBtn = document.querySelector("#clear-everything");
// clearBtn.addEventListener("click",()=>{
//     alert("clicked");
//     localStorage.clear();
//     tasks = [];
//     renderTasks(tasks);
// })

const displayTasks = document.querySelector(".display-task");
function renderTasks(tasksToRender){
    displayTasks.innerHTML = tasksToRender.map(task=>`
        <div class="displayTask-container" data-id="${task.id}">
            <div class="first-box">
                <input type="checkbox" class="checkbox" data-id="${task.id}" ${task.isComplete ? 'checked': ''}>
                <h4 class="task">${task.taskName}</h4>
            </div>
            <div class="second-box">
                <button class="delete-task-btn" data-id="${task.id}">Delete</button>
            </div>
        </div>
    `).join("");

    
    // localStorage.setItem("task", JSON.stringify(tasksToRender));
    const completedCheck = document.querySelectorAll(".checkbox");
    completedCheck.forEach(check=>{
        check.addEventListener("change", (e)=>{
            if(check.checked){
                const task = tasks.find(task => task.id === Number(e.target.dataset.id));
                console.log(task);
                task.isComplete = true;
                // console.log(task);
                updateTasks();
            }
        })
    })

    let taskDelete_btn = document.querySelectorAll(".delete-task-btn");
    taskDelete_btn.forEach(button=>{
        button.addEventListener("click", (e)=>{
            alert("Do you want to Delete the task?");
            tasks = tasks.filter(task=>task.id !== Number(e.target.dataset.id));
            updateTasks();
            renderTasks(tasks);
        })
    })
}

function updateTasks(){
    localStorage.setItem("task", JSON.stringify(tasks));
}

renderTasks(tasks);
// Completed tasks logic

//------------------------------------------------------------------------------------------------------------------------------
//                                                    FILTER BUTTONS
//-----------------------------------------------------------------------------------------------------------------------------------
const filterAll = document.querySelector("#filter-all");
const filterComplete = document.querySelector("#filter-complete");
const filterIncomplete = document.querySelector("#filter-incomplete");

filterAll.addEventListener("click", ()=>{
    alert("all tasks btn clicked");
    renderTasks(tasks);
})

filterComplete.addEventListener("click", ()=>{
    alert("completed tasks btn clicked");
    const completedTasks = tasks.filter(task=>task.isComplete===true);
    updateTasks();
    renderTasks(completedTasks)
    console.log(completedTasks);
})

filterIncomplete.addEventListener("click", ()=>{
    alert("incomplete tasks btn clicked")
    const incompleteTasks = tasks.filter(task=>task.isComplete===false);
    updateTasks();
    renderTasks(incompleteTasks);
    console.log(incompleteTasks);
})

// THIS IS REMAINED
// 6. Task Counter- Display remaining active tasks.
// -----------------------------------------------------------------------------------------------------------------------------

// HAMBURGER LOGIC
let hamburger = document.querySelector('.hamburger');
let navBox = document.querySelector('.nav-box');

hamburger.addEventListener('click', function () {
  navBox.style.display = navBox.style.display === 'none' ? 'none' : 'flex';
  hamburger.style.display = 'none';
});



