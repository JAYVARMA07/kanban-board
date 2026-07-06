let draggedTask = null;

function addTask(){

    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    if(text === ""){
        return;
    }

    const task = createTask(text);

    document
        .getElementById("backlog")
        .appendChild(task);

    input.value = "";

    saveBoard();
}

function createTask(text){

    const task = document.createElement("div");

    task.className = "task";
    task.draggable = true;

    task.innerHTML = `
        <div class="task-text">${text}</div>
        <button class="delete-btn">Delete</button>
    `;

    task.addEventListener("dragstart",()=>{
        draggedTask = task;
    });

    task.querySelector(".delete-btn")
        .addEventListener("click",()=>{
            task.remove();
            saveBoard();
        });

    return task;
}

document.querySelectorAll(".task-list").forEach(column=>{

    column.addEventListener("dragover",(e)=>{
        e.preventDefault();
    });

    column.addEventListener("drop",()=>{

        if(draggedTask){
            column.appendChild(draggedTask);
            saveBoard();
        }
    });

});

function saveBoard(){

    const data = {};

    document.querySelectorAll(".task-list")
        .forEach(column=>{
            data[column.id] = column.innerHTML;
        });

    localStorage.setItem(
        "kanbanData",
        JSON.stringify(data)
    );
}

function restoreEvents(){

    document.querySelectorAll(".task")
        .forEach(task=>{

            task.draggable = true;

            task.addEventListener("dragstart",()=>{
                draggedTask = task;
            });

            const deleteBtn =
                task.querySelector(".delete-btn");

            if(deleteBtn){
                deleteBtn.onclick = ()=>{
                    task.remove();
                    saveBoard();
                };
            }
        });
}

function loadBoard(){

    const data =
        JSON.parse(
            localStorage.getItem("kanbanData")
        );

    if(!data) return;

    Object.keys(data).forEach(id=>{
        const column =
            document.getElementById(id);

        if(column){
            column.innerHTML = data[id];
        }
    });

    restoreEvents();
}

loadBoard();