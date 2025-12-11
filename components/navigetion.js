// navigation
const btnMode = document.querySelector(`.mode`);
const body = document.querySelector(`body`);
const btnHumberger = document.querySelector(`.humberger`);
const navLink = document.querySelector(`.nav-link`);
const link = document.querySelectorAll(`.link`);
const figcaption = document.querySelector(`figcaption`);
console.log(figcaption);
function changeBackround() {
  body.classList.toggle(`bodyActive`);
  btnMode.classList.toggle(`active`);
  figcaption.classList.toggle(`txtActive`);
}
btnMode.addEventListener(`click`, changeBackround);
btnHumberger.onclick = () => {
  btnHumberger.classList.toggle(`active`);
  navLink.classList.toggle(`active`);
};
navLink.addEventListener("click", (e) => {
  console.log(e.target);
  link.forEach((links) => {
    const checking = e.target.classList.contains(`link`);
    if (checking) {
      links.classList.remove(`active`);
      e.target.classList.add(`active`);
    }
  });
});
