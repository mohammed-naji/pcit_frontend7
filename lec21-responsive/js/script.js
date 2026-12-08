const btn = document.querySelector("header nav button");
const menu = document.querySelector("header nav ul");

btn.onclick = () => {
  menu.classList.toggle("active");
};
