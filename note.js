// make the display of the input modal to be none
// make it display to be block when they click on the button
// get the inputelement.value of the heading and add it to the div

const noteArea = document.getElementById("note-area");
const dialog = document.querySelector(".modal-container");
const container = document.querySelector(".container");
const form = document.getElementById("form");
const headingInput = document.getElementById("heading-input");
const dateSelect = document.getElementById("date-input");
const head = document.getElementById("heading-input");
const text = document.getElementById("main-text");
let del = document.querySelectorAll(".delete");
let edit = document.querySelectorAll(".edit");
const noNote = document.querySelector(".no-note");
const changeTheme = document.querySelector(".change-theme");

function changeToDark(){
  const isDark = document.body.classList.toggle("dark-theme");
  localStorage.setItem("white", isDark ? "darkblack" : "lightwhite");
  changeTheme.innerHTML = isDark ? "☀️" : "🌙"; 
}
function applyTheme(){
  if(localStorage.getItem("white") === 'darkblack'){
    document.body.classList.add("dark-theme");
    changeTheme.innerHTML =  "☀️"; 
  }
}
document.addEventListener('DOMContentLoaded', function(){
  applyTheme();
});

function addNote(event) {
  event.preventDefault();
  let noteContainer = document.createElement("div");
  noteContainer.classList.add("note-container");
  noteArea.prepend(noteContainer);
  let span = document.createElement("span");
  span.classList.add("delete");
  span.innerHTML = "\u00d7";
  // let edit = document.createElement("span");
  // edit.classList.add("edit");
  // edit.innerHTML = "\u00d8";
  //noteContainer.appendChild(edit);
  noteContainer.appendChild(span);
  let date = document.createElement("h3");
  date.classList.add("date")
  date.innerHTML = dateSelect.value;
  noteContainer.appendChild(date);
  let heading = document.createElement("h2");
  heading.classList.add("note-heading");
  heading.innerHTML = head.value;
  noteContainer.appendChild(heading);
  let paragraph = document.createElement("p");
  paragraph.classList.add("main-note");
  paragraph.innerHTML = text.value;
  noteContainer.appendChild(paragraph);
  head.value = "";
  text.value = ""; 
  dateSelect.value = "";
  dialog.style.display = "none";
  container.style.filter = "none";
  saveNote();
}
noteArea.addEventListener("click", (e)=>{
  if(e.target.className === "delete"){
    e.target.parentElement.remove();
    saveNote();
  }
  // if(e.target.className === "edit"){
  //   editNote();
  //   saveNote();
  // }
}) 
// function editNote(){
//   dialog.style.display = "block";
//   document.querySelector(".form-heading").textContent = "Edit This Note";
//   document.getElementById("submit").textContent = "Edit Note"; 
//   const all = document.querySelector(".edit") 
//   // const noteToEdit = notes.find((parentElement => head.parentElement == all.parentElement));
  
//   if(all.parentElement = all.parentNode && all.parentElement == document.querySelector(".note-heading").parentElement){
//     let trouble = document.querySelector(".note-heading");//try and make it to diaply the h2 of it parent element
//     head.value = trouble.innerHTML;
//     text.value = `${document.querySelector(".main-note").innerHTML}`;
//   }

// }

function openModal(){
  dialog.style.display = "block";
  document.querySelector(".form-heading").textContent = "Add New Note";
  document.getElementById("submit").textContent = "Add Note";  
  headingInput.focus();
  container.style.filter = "blur(15px)"
  container.style.filter = "opacity(60%)"
}
function closeModal() {
  dialog.style.display = "none";
  container.style.filter = "none"
  head.value = "";
  text.value = ""; 
  dateSelect.value = "";
  dialog.style.display = "none";
  container.style.filter = "none";
}
function closeModalOnBodyClick(){
  if(dialog.style.display = "block"){
    closeModal();
  }
}

form.addEventListener("submit", addNote);

function saveNote(){
  localStorage.setItem("note", noteArea.innerHTML);
}
function getNote(){
  noteArea.innerHTML = localStorage.getItem("note");
}
getNote();

