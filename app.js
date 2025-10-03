    let input = document.getElementById("taskInput");
    let list = document.getElementById("taskList");

    function addTask() {
      let taskText = input.value;   

      if (taskText === "") {        
        alert("Please write something!");
        return;
      }

      let li = document.createElement("li");

      li.textContent = taskText + " ";

      let editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.onclick = function() {
        let newText = prompt("Edit task:", taskText);
        if (newText !== null && newText.trim() !== "") {
          li.firstChild.textContent = newText + " ";
          taskText = newText; 
        }
      };

      let delBtn = document.createElement("button");
      delBtn.textContent = "Delete";
      delBtn.onclick = function() {
        li.remove(); 
      };

      li.appendChild(editBtn);
      li.appendChild(delBtn);

      list.appendChild(li);

      input.value = "";
    }