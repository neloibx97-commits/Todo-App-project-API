const displayTodos = document.getElementById("todos");

async function getAPI() {
  try {
    const response = await fetch("https://dummyjson.com/todos");
    const data = await response.json();
    console.log(data.todos);
    const todos = data.todos;

    displayTodos.innerHTML += todos
      .map(
        (todo) =>
          `
        <div class="bg-orange-300 shadow-lg rounded-xl p-5 flex flex-col justify-between h-30 gap-3 transition-all duration-200 hover:scale-105">
   
      <div class="todo-header ">
      
        
          <div>
           
              <h3 class="text-lg font-semibold"><span></span> ${todo.todo}</h3>
          </div>
      </div>

      <div class="todo-body text-md text-gray-500 font-semibold mb-6 pd-5"> 
      
      ${todo.completed ? "<input type='checkbox' checked/>" : "<input type='checkbox'/>"} ${todo.completed}</div>

      <div class="todo-footer text-sm mb-2 text-red-600">
          <div> 
              <p> <span>👤</span> ${todo.userId}</p>
          </div>
      </div>
</div>

       
      `,
      )
      .join("");
  } catch (error) {
    console.log("oops, something went wrong");
  }
}
getAPI();
