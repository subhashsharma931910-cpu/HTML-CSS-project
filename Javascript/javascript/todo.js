const todoList = [{
  name:'milk',
  dueDate:'22-10-2026'
},{
  name:'milk',
  dueDate:'22-10-2026'
}];

renderTodoList()

function renderTodoList() {
  let todoListHtml = '';

  for (let i = 0; i < todoList.length; i++) {
    const todoObject = todoList[i];
    const {name, dueDate} = todoObject;
    const html = `

    <div>${name}</div>
    <div>${dueDate}</div>
    <button
    class = "delete-todo-button"
    onClick="
    todoList.splice(${i},1)
    renderTodoList()
    ">Delete</button>
    `;
    todoListHtml += html;
  }

  document.querySelector(".js-todo-list").innerHTML = todoListHtml;
}

function addTodo() {
  const inputElement = document.querySelector(".js-name-input");
  const inputDateElemment = document.querySelector('.js-date-input')


  const name = inputElement.value;
  const date = inputDateElemment.value;

  todoList.push({
    name,
    date
   });
  inputElement.value = '';

  renderTodoList();
}
