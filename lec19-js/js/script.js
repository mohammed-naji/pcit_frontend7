// const message = document.querySelector(".message");
// const count = document.querySelector(".count");
// message.onkeyup = function () {
//   count.innerHTML = message.value.length;
//   if (message.value.length > 50) {
//     message.classList.add("error");
//   } else {
//     message.classList.remove("error");
//   }
// };

// document.querySelector(".message").onkeydown = function () {
//   document.querySelector(".count").innerHTML =
//     document.querySelector(".message").value.length;
// };

const btn = document.querySelector(".btn");
const timer = document.querySelector(".timer");
const seconds = document.querySelector(".seconds");

// btn.onclick = function (e) {
//   e.preventDefault();
//   // show the timer message
//   timer.style.display = "block";
//   // start the timer
//   let counter = setInterval(function () {
//     // seconds.innerHTML = seconds.innerHTML - 1;
//     seconds.innerHTML -= 1;
//     if (seconds.innerHTML == 0) {
//       clearInterval(counter);
//       window.location.href = btn.href;
//     }
//   }, 1000);
// };

// setTimeout(function () {
//   console.log("setTimeout");
// }, 1000);

// setInterval(function () {
//   console.log("setInterval");
// }, 1000);

// modal example
const modal = document.querySelector(".modal");
const content = document.querySelector(".content");

setTimeout(() => {
  modal.classList.add("show");
}, 3000);

modal.onclick = () => {
  modal.classList.remove("show");
};

content.onclick = (e) => {
  e.stopPropagation();
  window.open("https://instagram.com", "blank");
};

// const send_btn = document.querySelector(".send_btn");
// send_btn.onclick = (e) => {
//   e.preventDefault();
// };

// const send_form = document.querySelector('.send_form')
// const send_form = document.getElementsByName("send_form");
// console.log(send_form);

// const list = document.querySelectorAll(".item");
// const list = document.getElementsByClassName(".item");
// console.log(list);
