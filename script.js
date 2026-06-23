const taskInput = document.getElementById( "taskInput" );

const taskDate = document.getElementById( "taskDate" );

const taskTime = document.getElementById( "taskTime" );

const addBtn = document.getElementById( "addBtn" );

const taskList = document.getElementById( "taskList" );

addBtn.addEventListener( "click", addTask );

function addTask() {

    if ( taskInput.value.trim() === "" ) {
        return;
    }

    const li = document.createElement( "li" );

    li.className = "task";

    const taskText = document.createElement( "span" );

    taskText.innerHTML = "<strong>" + taskInput.value +"</strong><br>" + taskDate.value + " at " + taskTime.value;

    li.appendChild( taskText );

    const buttonGroup =
        document.createElement( "div" );

    buttonGroup.className = "buttons";

    const completeBtn =
        document.createElement( "button" );

    completeBtn.textContent = "✓";

    completeBtn.addEventListener(
        "click",
        function () {

            taskText.classList.toggle(
                "completed"
            );

        }
    );

    const editBtn =
        document.createElement( "button" );

    editBtn.textContent = "Edit";

    editBtn.addEventListener(
        "click",
        function () {

            const updatedTask =
                prompt(
                    "Edit Task",
                    taskText.textContent
                );

            if ( updatedTask ) {

                taskText.textContent =
                    updatedTask;

            }

        }
    );

    const deleteBtn =
        document.createElement( "button" );

    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener(
        "click",
        function () {

            li.remove();

        }
    );

    buttonGroup.appendChild(
        completeBtn
    );

    buttonGroup.appendChild(
        editBtn
    );

    buttonGroup.appendChild(
        deleteBtn
    );

    li.appendChild(
        buttonGroup
    );

    taskList.appendChild(
        li
    );

    taskInput.value = "";

    taskDate.value = "";

    taskTime.value = "";

}