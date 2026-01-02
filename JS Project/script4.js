    function addTask() {
    let taskText = document.getElementById("task").value;

    if (taskText === "") {
        return; 
    }

    let li = document.createElement("li");
    li.innerText = taskText;

    document.getElementById("list").appendChild(li);

    document.getElementById("task").value = "";
 }