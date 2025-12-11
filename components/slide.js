const slideContainer = document.querySelector(`.slide-show`);
const slides = document.querySelectorAll(`.slide`);
const btnNext = document.querySelector(`.btn-next`);
const btnPrev = document.querySelector(`.btn-prev`);
const numSlide = document.querySelector(`.num-slide`);
// const dotContainer = document.querySelector(`.dot-wrapper`);
const dots = document.querySelectorAll(`.dot`);
let indexSlide = 0;
function nexSlide() {
  slides[indexSlide].style.animation = `next-out 0.8s forwards`;
  if (indexSlide >= slides.length - 1) {
    indexSlide = 0;
  } else {
    indexSlide++;
  }
  slides[indexSlide].style.animation = `next-in 0.8s forwards`;
  numSlide.textContent = `${indexSlide + 1}/${slides.length}`;
  dotActive();
}
function prevSlide() {
  slides[indexSlide].style.animation = `prev-out 0.8s forwards`;
  if (indexSlide <= 0) {
    indexSlide = slides.length - 1;
  } else {
    indexSlide--;
  }
  slides[indexSlide].style.animation = `prev-in 0.8s forwards`;
  numSlide.textContent = `${indexSlide + 1}/${slides.length}`;
  dotActive();
}
btnNext.addEventListener("click", nexSlide);
btnPrev.addEventListener("click", prevSlide);
// function automatically slide
function autoSlide() {
  slideAuto = setInterval(() => {
    nexSlide();
  }, 1000);
}
autoSlide();
// end function auto slide ----------------------------------------------------------------
// function hover stop setInterval ----------------------------------------------------------------
slideContainer.addEventListener("mouseover", () => {
  clearInterval(slideAuto);
});
slideContainer.addEventListener(`mouseleave`, () => {
  autoSlide();
});
// active dots follow index slide
function dotActive() {
  for (let i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(`active`, ``);
  }
  dots[indexSlide].className += " active";
}
// =================================================================
// press dotes to change slide
dots.forEach((allDot) => {
  allDot.addEventListener(`click`, (dot) => {
    dot.target.classList.add("active");
    const dotAttr = dot.target.getAttribute(`attr`);
    if (dotAttr > indexSlide) {
      slides[indexSlide].style.animation = `next-out 0.8s forwards`;
      indexSlide = dotAttr;
      slides[indexSlide].style.animation = `next-in 0.8s forwards`;
      numSlide.textContent = `${Number(dotAttr) + 1}/${slides.length}`;
    } else if (dotAttr == indexSlide) {
      //   return null;
      numSlide.textContent = `${Number(dotAttr) + 1}/${slides.length}`;
    } else {
      slides[indexSlide].style.animation = `prev-out 0.8s forwards`;
      indexSlide = dotAttr;
      slides[indexSlide].style.animation = `prev-in 0.8s forwards`;
      numSlide.textContent = `${Number(dotAttr) + 1}/${slides.length}`;
    }
    dotActive();
  });
});
// ----------------------------------------------------------------
