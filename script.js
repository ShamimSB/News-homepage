const menuOpen = document.getElementById("menuOpen");
const menuClose = document.getElementById("menuClose");
const navMenu = document.getElementById("navMenu");
const overlay = document.getElementById("overlay");

menuOpen.addEventListener("click",()=>{
  navMenu.classList.add("active");
  overlay.classList.add("active");
});
menuClose.addEventListener("click",()=>{
  navMenu.classList.remove("active");
  overlay.classList.remove("active");
});
overlay.addEventListener("click",()=>{
  navMenu.classList.remove("active");
  navMenu.classList.remove("active");
})