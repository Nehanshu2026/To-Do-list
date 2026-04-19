let addBtn = document.querySelector(".add-btn")
let todoContainer = document.querySelector(".todo-container")
let inputBox = document.querySelector(".input-box")

addBtn.addEventListener("click", function () {

  let inputText = inputBox.innerText
 if (!inputText.trim()) {
  alert("Write something in input box")
  return
}

  todoContainer.style.display = "block";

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
      
    }
  })


 inputBox.textContent = "Write Here"
})