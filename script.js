// Select Dom Elements
const input = document.getElementById("to-do-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("to-do-list");

// Try to load saved todos from local storage (if any)
const saved = localStorage.getItem("todos");
const todos = saved ? JSON.parse(saved) : [];

function saveTodos() {
    // save current todos array to localstorage
    localStorage.setItem("todos", JSON.stringify(todos));
}

// Create a dom node of to-do object and append it to the list
function createTodoNode(todo, index) {
    const li = document.createElement("li");

    // checkbox to toggle completion
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", () => {
        todo.completed = checkbox.checked;
        render();
        saveTodos();
    });

    // Text of the to-do
    const textSpan = document.createElement("span");
    textSpan.textContent = todo.text;
    textSpan.style.margin = "0 8px";
    if (todo.completed) {
        textSpan.style.textDecoration = "line-through";
    }

    // Add double click event listener to edit todo
    textSpan.addEventListener("dblclick", () => {
        const newText = prompt("Edit todo", todo.text);
        if (newText !== null && newText.trim() !== "") {
            todo.text = newText.trim();
            render();
            saveTodos();
        }
    });

    // Delete to-do button
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
        todos.splice(index, 1);
        render();
        saveTodos();
    });

    // Add elements
    li.appendChild(checkbox);
    li.appendChild(textSpan);
    li.appendChild(delBtn);
    return li;
}

// Render the whole todo list from todo array
function render() {
    list.innerHTML = "";
    todos.forEach((todo, index) => {
        const node = createTodoNode(todo, index);
        list.appendChild(node);
    });
}

// Add todo
function addTodo() {
    const text = input.value.trim();
    if (text === "") {
        return;
    }
    todos.push({ text: text, completed: false });
    input.value = "";
    render();
    saveTodos();
}

addBtn.addEventListener("click", addTodo);

// Bonus: let Enter key also add a todo (your placeholder text mentions this, but it wasn't wired up)
input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTodo();
    }
});

render();