const input = document.getElementById("write");
const selector = document.querySelector("form");
const dlete = document.getElementById("remove");
const taskList = document.getElementById("task-list");

selector.addEventListener("submit", (e) => {
  e.preventDefault();
  if (input.value.trim() === "") {
    return;
  }
  const task = document.createElement("li");
  const checkbox = document.createElement("input");
  task.textContent = input.value;
  taskList.appendChild(task);
  checkbox.type = "checkbox";
  task.appendChild(checkbox);
  input.value = "";
  checkbox.addEventListener("click", (e) => {
    task.remove();
  });
});
dlete.addEventListener("click", (e) => {
  taskList.innerHTML = "";
});
