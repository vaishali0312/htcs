// Fetch Todos from API and store first 20 in LocalStorage
async function fetchTodos() {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos");
    const todos = await response.json();

    const first20 = todos.slice(0, 20);

    localStorage.setItem("todos", JSON.stringify(first20));
    renderTodos();
}

// Retrieve todos from LocalStorage
function getTodos() {
    return JSON.parse(localStorage.getItem("todos")) || [];
}

// Render Todos to UI
function renderTodos() {
    const container = document.getElementById("todoContainer");
    const todos = getTodos();

    container.innerHTML = "";

    if (todos.length === 0) {
        container.innerHTML = `<p class='empty'>No Todos Available</p>`;
        return;
    }

    todos.forEach(todo => {
        const div = document.createElement("div");
        div.className = "todo";

        div.innerHTML = `
            <span class="${todo.completed ? 'completed' : ''}">
                ${todo.title}
            </span>
            
            <div>
                <button onclick="toggleComplete(${todo.id})">
                    ${todo.completed ? "Undo" : "Complete"}
                </button>

                <button onclick="deleteTodo(${todo.id})" style="background:red;color:white">
                    Delete
                </button>
            </div>
        `;

        container.appendChild(div);
    });
}

// Delete a todo
function deleteTodo(id) {
    const todos = getTodos();
    const filtered = todos.filter(todo => todo.id !== id);

    localStorage.setItem("todos", JSON.stringify(filtered));
    renderTodos();
}

// Toggle Completed Status
function toggleComplete(id) {
    const todos = getTodos();

    const updated = todos.map(todo => {
        if (todo.id === id) {
            return { ...todo, completed: !todo.completed };
        }
        return todo;
    });

    localStorage.setItem("todos", JSON.stringify(updated));
    renderTodos();
}

// Button event
document.getElementById("fetchBtn").addEventListener("click", fetchTodos);

// Initial Render
renderTodos();
