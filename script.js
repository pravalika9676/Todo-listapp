let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const total = document.getElementById("total");
const completed = document.getElementById("completed");
const pending = document.getElementById("pending");

const clearBtn = document.getElementById("clearBtn");

function saveTasks(){

    localStorage.setItem("tasks",JSON.stringify(tasks));

}

function renderTasks(){

    taskList.innerHTML="";

    tasks.forEach((task,index)=>{

        const li=document.createElement("li");

        const left=document.createElement("div");
        left.className="left";

        const checkbox=document.createElement("input");

        checkbox.type="checkbox";

        checkbox.checked=task.completed;

        checkbox.onchange=function(){

            tasks[index].completed=!tasks[index].completed;

            saveTasks();

            renderTasks();

        };

        const span=document.createElement("span");

        span.className="task";

        if(task.completed){

            span.classList.add("completed");

        }

        span.innerText=task.text;

        span.ondblclick=function(){

            let newTask=prompt("Edit Task",task.text);

            if(newTask!==null && newTask.trim()!==""){

                tasks[index].text=newTask;

                saveTasks();

                renderTasks();

            }

        };

        const del=document.createElement("i");

        del.className="fa-solid fa-trash delete";

        del.onclick=function(){

            tasks.splice(index,1);

            saveTasks();

            renderTasks();

        };

        left.appendChild(checkbox);

        left.appendChild(span);

        li.appendChild(left);

        li.appendChild(del);

        taskList.appendChild(li);

    });

    updateStats();

}

function addTask(){

    const text=taskInput.value.trim();

    if(text===""){

        alert("Please enter a task");

        return;

    }

    tasks.push({

        text:text,

        completed:false

    });

    taskInput.value="";

    saveTasks();

    renderTasks();

}

function updateStats(){

    total.innerText=tasks.length;

    const completedTasks=tasks.filter(task=>task.completed).length;

    completed.innerText=completedTasks;

    pending.innerText=tasks.length-completedTasks;

}

addBtn.onclick=addTask;

taskInput.addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        addTask();

    }

});

clearBtn.onclick=function(){

    tasks=tasks.filter(task=>!task.completed);

    saveTasks();

    renderTasks();

};

renderTasks();