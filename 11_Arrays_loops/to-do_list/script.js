const todoList = [{ name: '', dueDate: '' }];

renderTodoList();

function renderTodoList() {
  let todoListHTML = '';

  for (let i = 0; i < todoList.length; i++) {
    const todoObject = todoList[i];
    const { name, dueDate } = todoObject;

    const todoHTML = `<div>${name}</div>
    <div> ${dueDate}</div>
      <button onclick="
        todoList.splice(${i}, 1);
        renderTodoList();
      " class ="delete-todo-list">Delete</button>`;

    todoListHTML += todoHTML;
  }

  document.querySelector('.js-todo-list').innerHTML = todoListHTML;
}

function addTodo() {
  const inputElement = document.querySelector('.js-name-input');
  const dateInputElement = document.querySelector('.js-due-date-input');
  const dueDate = dateInputElement.value;
  const name = inputElement.value;

  todoList.push({ name, dueDate });
  inputElement.value = '';
  renderTodoList();
}