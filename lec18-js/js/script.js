// function printInfo(name, year) {
//   let age = 2026 - year;
//   // alert("Welcome " + name + ", your age is " + age);
//   if (age < 16) {
//     alert(`Welcome ${name}, your age is ${age}`);
//   } else {
//     alert(`Welcome ${name}, your age is ${age}`);
//   }
// }

// const btn = document.getElementById("btn");
// const txt = document.getElementById("txt");
// btn.onclick = function () {
//   // txt.textContent // get the actual content
//   // txt.textContent = "Newwwwww Contentttttt";
//   // txt.style.color = "#f00";
//   // console.log();
//   txt.classList.add("box");
//   // txt.classList.remove();
//   // txt.classList.toggle();
//   // txt.classList.replace();
// };

const text = document.getElementById("text");
function applyClass(className) {
  text.classList = "";
  text.classList.add("alert");
  text.classList.add(className);
}
