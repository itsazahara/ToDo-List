const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const filterButtons = document.querySelectorAll(".filters button");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";

renderTodos();

todoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    addTodo(todoInput.value);
    todoInput.value = "";
});

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        renderTodos();
    });
});

function addTodo(task) {
    const todo = { task, completed: false, created: new Date().toLocaleString() };
    todos.push(todo);
    saveTodos();
    renderTodos();
}

function toggleComplete(index) {
    todos[index].completed = !todos[index].completed;
    saveTodos();
    renderTodos();
}

function deleteTodo(index) {
    todos.splice(index, 1);
    saveTodos();
    renderTodos();
}

function renderTodos() {
    todoList.innerHTML = "";
    todos
        .filter((todo) => {
            if (currentFilter === "all") return true;
            if (currentFilter === "pending") return !todo.completed;
            if (currentFilter === "completed") return todo.completed;
        })
        .forEach((todo, index) => {
            const li = document.createElement("li");
            li.innerHTML = `
        <span class="${todo.completed ? "completed" : ""}">${todo.task} <small>(${todo.created})</small></span>
        <div>
          <button onclick="toggleComplete(${index})"><i class="fa-solid fa-check"></i></i></button>
          <button onclick="deleteTodo(${index})"><i class="fa-solid fa-trash"></i></button>
        </div>
      `;
            todoList.appendChild(li);
        });
}

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}
