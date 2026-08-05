/* theme-toggle.js — Dark/light theme toggle (dark mode is default) */
/* ============ theme toggle ============ */
/* Dark mode is the primary premium experience — on by default. */
let dark = true;
document.documentElement.classList.add("dark");
document.getElementById("themeIcon").innerHTML = '<use href="#i-sun"/>';
document.getElementById("themeToggle").addEventListener("click", ()=>{
  dark = !dark;
  document.documentElement.classList.toggle("dark", dark);
  document.getElementById("themeIcon").innerHTML = dark ? '<use href="#i-sun"/>' : '<use href="#i-moon"/>';
});
