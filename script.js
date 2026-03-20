let input = document.getElementById("input");
let btn = document.getElementById("btn");
let sms = document.getElementById("sms");
let box = document.querySelector(".box");

function add(event) {
  event.preventDefault();
  if (input.value === "") {
    sms.textContent = "nonon";

    return;
  } else {
    sms.textContent = "";
  }

  let div = document.createElement("div");
  div.className = "task";

  div.innerHTML = `
    <p id="p">${input.value}</p>
    <i onclick="e(this)"  class="fa-solid fa-pen-to-square"></i>
    <i onclick="x(this)" class="fa-solid fa-trash"></i>
 
  `;

  box.appendChild(div);

  input.value = "";

  btn.textContent = "Add";
}

function x(element) {
  element.parentElement.remove();
}
function e(element) {
  input.value = element.parentElement.children[0].textContent;
  element.parentElement.remove();
  btn.textContent = "edit";
}
