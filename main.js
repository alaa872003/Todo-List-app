
    const addBtn =document.getElementById('add-btn');
    const taskInput =document.getElementById('task-input');
    let todos=[]
    let text=""
    let search =""
    let filter = "all"
   addBtn.addEventListener('click',addTodo);
   function addTodo(){
    const text = taskInput.value.trim();
    if(!text) return
    console.log("task ");
    todos.push({
        id:Date.now(),
        title:text,
        achived:false
    })
    console.log("task added");
    

    taskInput.value=""
    showTodos();

   }



function toggleTodo(id){
    todos=todos.map(todo=>todo.id===id?{...todo,achived:!todo.achived}:todo);
    showTodos()
}


function deleteTodo(id){
    console.log("in delete");
    
   todos=todos.filter(todo=>todo.id!==id);
    showTodos();
    console.log("ideleted");
}


const filters = document.querySelectorAll(".filter");

[...filters].map(btn=>{
    btn.addEventListener('click',()=>{
       filter=btn.textContent.toLowerCase();
       showTodos();
    });
});

const searchInput= document.getElementById('search-input');

searchInput.addEventListener('input',e=>{
    search=e.target.value.toLowerCase();
    showTodos();
})

   const todoList =document.querySelector('ul')

   function showTodos(){
    todoList.innerText= ""
    let filteredTodos=todos.filter(todo=>{
        if(filter==='achived') return todo.achived;
        if(filter==='not') return !todo.achived;
        return true
    }).filter(todo=>todo.title.toLowerCase().includes(search.toLowerCase().trim()));

    filteredTodos.map(todo=>{
        const li =document.createElement("li");
      
         const span = document.createElement("span");
    span.textContent = todo.title;
    if (todo.achived) span.style.textDecoration = "line-through";

    const actionDiv = document.createElement("div");
    actionDiv.className = "action-section";

    const deleteBtn = document.createElement("button");
deleteBtn.className = "icon-btn delete";

const trashIcon = document.createElement("i");
trashIcon.className = "fa-solid fa-trash";

deleteBtn.appendChild(trashIcon);
deleteBtn.onclick = () => deleteTodo(todo.id);
    const toggleBtn = document.createElement("button");
toggleBtn.className = "icon-btn toggle";

const icon = document.createElement("i");
icon.className = todo.achived ? "fa-solid fa-rotate-left" : "fa-solid fa-check";

toggleBtn.appendChild(icon);
    toggleBtn.onclick = () => toggleTodo(todo.id);

    actionDiv.append(deleteBtn, toggleBtn);
    li.append(span, actionDiv);
    todoList.appendChild(li);
    })
   }
