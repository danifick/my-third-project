const todoInput = document.querySelector(".todo__input")
const todoList = document.querySelector(".todo__list")
const todoCount = document.querySelector(".todo__count")
const filterButtons = document.querySelectorAll(".todo__button")
const todoClear = document.querySelector(".todo__clear")
const todoTheme = document.querySelector(".todo__theme-toggle")
const savedTheme = localStorage.getItem("theme")
const loadedTasks = localStorage.getItem("todoTasks")
let currentFilter = "all"
let todoTasks = []

function savedTasks() {
  localStorage.setItem("todoTasks" , JSON.stringify(todoTasks))
}



if (savedTheme === "light") {
  document.body.classList.add("light")
}

if (loadedTasks) {
  todoTasks = JSON.parse(loadedTasks)
  todoTasks.forEach(task => {
   const newTodo = document.createElement("li") 
   if(task.completed) {
    newTodo.classList.add("todo__item--completed")
   }
    newTodo.classList.add("todo__item")
    newTodo.innerHTML = `<span class="todo__checkbox-circle"></span> <p class = "todo__text"> ${task.text} </p> <img class="todo__cross" src="images/icon-cross.svg" alt="">`
    todoList.append(newTodo)
  })
} else {
  todoTasks = [
    {text: "Complete online JavaScript course" , completed: true},
    {text: "Jog around the park 3x" , completed: false},
    {text: "10 minutes meditation" , completed: false},
    {text: "Read for 1 hour" , completed: false},
    {text: "Pick up groceries" , completed: false},
    {text: "Complete Todo App on Frontend Mentor" , completed: false}
  ]
  savedTasks()
   todoTasks.forEach(task => {
   const newTodo = document.createElement("li") 
   if(task.completed) {
    newTodo.classList.add("todo__item--completed")
   }
    newTodo.classList.add("todo__item")
    newTodo.innerHTML = `<span class="todo__checkbox-circle"></span> <p class = "todo__text"> ${task.text} </p> <img class="todo__cross" src="images/icon-cross.svg" alt="">`
    todoList.append(newTodo)
  })
}

todoInput.addEventListener("keydown" , function(event) {
if (event.key === "Enter") {
  if (todoInput.value.trim() === "") {
   return 
  }
    const newTodo = document.createElement("li") 
    newTodo.classList.add("todo__item")
    newTodo.innerHTML = `<span class="todo__checkbox-circle"></span> <p class = "todo__text"> ${todoInput.value.trim()} </p> <img class="todo__cross" src="images/icon-cross.svg" alt="">`
    todoList.append(newTodo)
    const taskObj = {
      text: todoInput.value.trim() ,
      completed: false
    }

    todoTasks.push(taskObj)
    savedTasks()
  todoInput.value = ""
  updateItems()
  filterTasks()
}
})

todoList.addEventListener("click" , function(c) {
  if (c.target.classList.contains("todo__cross")) {
    const taskText = c.target.parentElement.querySelector(".todo__text").textContent.trim()
    todoTasks = todoTasks.filter(task => task.text !== taskText)
    savedTasks()
    c.target.parentElement.remove()
  }

  if(c.target.classList.contains("todo__checkbox-circle")) {
    c.target.parentElement.classList.toggle("todo__item--completed")

  const taskText = c.target.parentElement.querySelector(".todo__text").textContent.trim()
  const foundTask = todoTasks.find(task => task.text === taskText)

  if (foundTask) {
    foundTask.completed = !foundTask.completed
  }
  savedTasks()
  }

  updateItems()
  filterTasks()
})


filterButtons.forEach(btn => {
btn.addEventListener("click" , function() {
currentFilter = btn.textContent.toLowerCase()
filterButtons.forEach(b => {
b.classList.remove("todo__button--active")
})
btn.classList.add("todo__button--active")
filterTasks()
})
})

function filterTasks () {
  const todoItems = document.querySelectorAll(".todo__item")
  todoItems.forEach(item => {
    item.style.display = "flex"
   if ( currentFilter === "completed" && !item.classList.contains("todo__item--completed") )  {
    item.style.display = "none"
   }

   if ( currentFilter === "active" && item.classList.contains("todo__item--completed")) {
    item.style.display = "none"
   }
   

  })
}

todoClear.addEventListener("click" , function() {
const todoCompl = document.querySelectorAll(".todo__item--completed")
todoCompl.forEach(itemCompl => {
itemCompl.remove()
})
todoTasks = todoTasks.filter(compl => !compl.completed )
savedTasks()
updateItems()
})

updateItems()

todoTheme.addEventListener("click", function() {
document.body.classList.toggle("light")

 if (document.body.classList.contains("light")) {
  localStorage.setItem("theme" , "light") 
 } else {
  localStorage.setItem("theme" , "dark")
 }

})

function updateItems() {
const allItems = document.querySelectorAll(".todo__item").length
const complItems = document.querySelectorAll(".todo__item--completed").length
todoCount.textContent = allItems - complItems + " items left"
}
