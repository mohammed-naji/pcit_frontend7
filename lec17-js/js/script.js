// DOM => Document Object Model
// BOM => Browser Object Model

// selector . event = action
// alert("Done");
// void
// return
// console.log(confirm("Are you sure"));
// let name = prompt("Enter your name");
// let age = prompt("Enter your age");
// age <= 6 => free
// age > 6 && age <= 18 => 5
// age > 18 => 15
// if (age <= 6) {
//   console.log("Free");
// } else if (age > 6 && age <= 18) {
//   console.log("5");
// } else {
//   console.log("10");
// }
// let user_name = "Mohammed";
// let user_age = 32;

// let user = {
//   name: "Mohammed",
//   age: 32,
// };

// console.log(user.name);

// window => BOM
// document => DOM

// selector . event = action
// document.oncopy = function () {
//   return false;
// };

// document.onselectstart = function () {
//   return false;
// };

// document.addEventListener('copy', function() {

// })
// document.removeEventListener('copy')
// document.oncopy = function() {

// }

document.addEventListener("copy", function () {
  let selectedText = window.getSelection().toString();
  if (selectedText.length > 50) {
    let url = window.location.href;
    let fullText = selectedText + "\n\nRead More : " + url;
    navigator.clipboard.writeText(fullText);
  }
});

// anonymous, callback, closure

window.oncontextmenu = function (event) {
  document.querySelector(".menu").style.display = "block";
  document.querySelector(".menu").style.top = event.clientY + "px";
  document.querySelector(".menu").style.left = event.clientX + "px";
  return false;
};

document.onclick = function () {
  document.querySelector(".menu").style.display = "none";
};

const btn_hide = document.getElementById("hide");
const btn_show = document.getElementById("show");
const btn_both = document.getElementById("both");
const text = document.getElementById("text");
btn_hide.onclick = function () {
  text.style.display = "none";
};
btn_show.onclick = function () {
  text.style.display = "block";
};

btn_both.onclick = function () {
  if (text.style.display == "none") {
    text.style.display = "block";
    btn_both.textContent = "Hide";
  } else {
    text.style.display = "none";
    btn_both.textContent = "Show";
  }
};
