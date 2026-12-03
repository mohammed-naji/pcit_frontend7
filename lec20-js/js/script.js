// document.getElementById("herovid").style.height = window.innerHeight + "px";

const header = document.querySelector("header");
window.onscroll = () => {
  // if (window.scrollY > 10) {
  //   header.classList.add("bg");
  // } else {
  //   header.classList.remove("bg");
  // }
  // let op = window.scrollY / 1000;
  let op = window.scrollY / window.innerHeight;
  header.style.backgroundColor = `rgba(145,120,75,${op})`;
};

// Search popup
const btn_open = document.querySelector(".search-open");
// const btn_close = document.querySelector(".search-close");
const wrapper = document.querySelector(".search-wrapper");
const search_form = document.querySelector(".search-wrapper form");
btn_open.onclick = (e) => {
  e.preventDefault();
  wrapper.classList.add("active");
};
wrapper.onclick = () => wrapper.classList.remove("active");
search_form.onclick = (e) => e.stopPropagation();
