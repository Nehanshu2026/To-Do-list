let addBtn = document.querySelector(".add-btn")
let todoContainer = document.querySelector(".todo-container")
let inputBox = document.querySelector(".input-box")

window.addEventListener("load",function(){
  let todos=JSON.parse(localStorage.getItem("todos") || [])
  if(todos.length > 0){
    todoContainer.style.display = "block";
  }
  todos.forEach((item,index) => (creatContainer(item,index)))
})

addBtn.addEventListener("click", function () {
  let inputText = inputBox.innerText
   if (!inputText.trim()) {
  alert("Write something in input box")
  return
}
  let todos=JSON.parse(localStorage.getItem("todos") || [])
  todos.push(inputText)
  localStorage.setItem("todos",JSON.stringify(todos))

creatContainer(inputText,todos.length-0)

  todoContainer.style.display = "block";

 
 inputBox.textContent = "Write Here"
})

function creatContainer(inputText,index){
   let todoItem = document.createElement("div")
  todoItem.classList.add("todo-item")

  let hiddenInput = document.createElement("input")
  hiddenInput.classList = "hidden-input"

  let textSpan = document.createElement("span")
  textSpan.classList = "todo-text"
  textSpan.setAttribute("contenteditable", "false")
  textSpan.innerText = inputText

  let editBtn = document.createElement("button")
  editBtn.classList = "edit-btn"
  editBtn.innerText = "Edit"

  let deleteBtn = document.createElement("button")
  deleteBtn.classList = "delete-btn"
  deleteBtn.innerText = "Delete"

  todoItem.appendChild(hiddenInput)
  todoItem.appendChild(textSpan)
  todoItem.appendChild(editBtn)
  todoItem.appendChild(deleteBtn)

  document.querySelector(".todo-container").appendChild(todoItem)

  deleteBtn.addEventListener("click", function () {
    todoItem.remove()
    let todos=JSON.parse(localStorage.getItem("todos") || [])
    todos.splice(index,1)
    localStorage.setItem("todos",JSON.stringify(todos))
    if(todos.length === 0){
 todoContainer.style.display = "none";
    }


  })

  editBtn.addEventListener("click", function () {
    if (textSpan.getAttribute("contenteditable") === "false") {
      textSpan.setAttribute("contenteditable", "true")
      textSpan.focus()
      editBtn.innerText = "Save"
      editBtn.style.backgroundColor = "#ffdc00ba"
      editBtn.style.borderColor = "#ffdc00ba"
      editBtn.style.color="black"



    } else {
      textSpan.setAttribute("contenteditable", "false")
      editBtn.innerText = "Edit"
        editBtn.style.backgroundColor = "green"
      editBtn.style.borderColor = "green"
      editBtn.style.color="white"

    let todos=JSON.parse(localStorage.getItem("todos") || [])
    todos[index] = textSpan.innerText
    localStorage.setItem("todos",JSON.stringify(todos))
      
    }
  })

  



}