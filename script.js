
      const taskInput = document.getElementById("taskInput");
      const addBtn = document.getElementById("addBtn");
      const taskList = document.getElementById("taskList");
      const themeToggle = document.querySelector(".theme-toggle");
      let darkMode = false;

      // Add task
      addBtn.addEventListener("click", () => {
        const taskText = taskInput.value.trim();
        if (taskText === "") return alert("Please enter a task!");
        createTask(taskText);
        taskInput.value = "";
      });

      // Create task element
      function createTask(text) {
        const li = document.createElement("li");
        const input = document.createElement("input");
        input.type = "text";
        input.value = text;
        input.setAttribute("readonly", true);

        const btns = document.createElement("div");
        btns.classList.add("buttons");

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.classList.add("edit");

        const saveBtn = document.createElement("button");
        saveBtn.textContent = "Save";
        saveBtn.classList.add("save");
        saveBtn.style.display = "none";

        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.classList.add("delete");

        btns.append(editBtn, saveBtn, delBtn);
        li.append(input, btns);
        taskList.appendChild(li);

        // Edit
        editBtn.addEventListener("click", () => {
          input.removeAttribute("readonly");
          input.focus();
          editBtn.style.display = "none";
          saveBtn.style.display = "inline-block";
        });

        // Save
        saveBtn.addEventListener("click", () => {
          input.setAttribute("readonly", true);
          editBtn.style.display = "inline-block";
          saveBtn.style.display = "none";
        });

        // Delete
        delBtn.addEventListener("click", () => {
          li.remove();
        });
      }

      // Dark / Light Mode
      themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        darkMode = !darkMode;
        themeToggle.textContent = darkMode ? "🌙 Dark Mode" : "🌞 Light Mode";
      });

      // Add task with Enter key
      taskInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") addBtn.click();
      });