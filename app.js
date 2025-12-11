// navigation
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
// end navigation***********************************************************************
// slies showing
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
  }, 2000);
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
// end slide showing
// testimonials
const img = document.querySelector(`.img-person img`);
const fullName = document.querySelector(`.person .name`);
const position = document.querySelector(`.person .position`);
const txt = document.querySelector(`.supporter p`);
const angleUp = document.querySelector(`.fa-angle-up`);
const angleDown = document.querySelector(`.fa-angle-down`);
const staff = [
  {
    imgPerson: `./images/Img_testimonial/person1.webp`,
    namePerson: `Mss. Sok Chandary`,
    positionPerson: `SUPREVISOR`,
    txtSupport: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum,
          dolor sit amet consectetur adipisicing elit. Iste, sint! Voluptatum
          accusantium nihil modi suscipit harum tenetur quis corrupti quidem.`,
  },
  {
    imgPerson: `./images/Img_testimonial/person2.webp`,
    namePerson: `Mr. somrith rathana`,
    positionPerson: `iT support`,
    txtSupport: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum,
          dolor sit amet consectetur adipisicing elit. Iste, sint! Voluptatum
          accusantium nihil modi suscipit harum tenetur quis corrupti quidem. it amet, consectetur adipiscing elit. Lorem ipsum,
          dolor sit amet consectetur adipisicing elit. Iste, sint! Voluptatum
          accusantium nihil modi suscipit harum tenetur qui`,
  },
  {
    imgPerson: `./images/Img_testimonial/person3.webp`,
    namePerson: `Mr. seng kaknika`,
    positionPerson: `Service supporter`,
    txtSupport: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum,
          dolor sit amet consectetur adipisicing elit. Iste, sint! Voluptatum
          accusantium nihil modi suscipit harum tenetur quis corrupti quidem. it amet, consectetur adipiscing elit. Lorem ipsum,
          dolor sit amet consectetur adipisicing`,
  },
  {
    imgPerson: `./images/Img_testimonial/person4.webp`,
    namePerson: `Mr. San chanthy`,
    positionPerson: `Service supporter`,
    txtSupport: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum,
          dolor sit amet consectetur adipisicing elit. Iste, sint! Voluptatum
          accusantium nihil modi suscipit harum tenetur quisisicing`,
  },
];
let indexPerson = 0;
function getPerson(i) {
  const p = staff[i];
  img.src = p.imgPerson;
  fullName.textContent = p.namePerson;
  position.textContent = p.positionPerson;
  txt.textContent = p.txtSupport;
}
// refresh window change card
const random = Math.floor(Math.random() * staff.length);
window.addEventListener(`DOMContentLoaded`, () => {
  getPerson(random);
});
angleDown.addEventListener(`click`, slideDown);
angleUp.addEventListener(`click`, slideUp);

function slideUp() {
  if (indexPerson >= staff.length - 1) {
    indexPerson = 0;
  } else {
    indexPerson++;
  }
  getPerson(indexPerson);
}
function slideDown() {
  if (indexPerson <= 0) {
    indexPerson = staff.length - 1;
  } else {
    indexPerson--;
  }
  getPerson(indexPerson);
}
function autoCard() {
  autos = setInterval(slideUp, 4000);
}
autoCard();
const supporter = document.querySelector(`.supporter`);
supporter.addEventListener(`mouseover`, () => {
  clearInterval(autos);
});
supporter.addEventListener(`mouseout`, () => {
  autoCard();
});
// end testimonies************************************************************
// hero page
const listPro = document.querySelector(`.list-product`);
const listItem = document.querySelectorAll(`.type-pro`);
const computer = document.querySelector(`#computer`);
const computerList = document.querySelector(`#computer .computer-item`);
const computerItem = document.querySelectorAll(`#computer .computer-item >li`);
const btnRefresh = document.querySelector(`#refresh`);
const idALL = document.querySelector(`.list-product >li`); // call first list product
const card = document.querySelector(`.card`);

// listPro.addEventListener(`click`, function (e) {
//   // one way to apply activelsit
//   listItem.forEach((lists) => {
//     const checking = e.target.classList.contains(`type-pro`);
//     if (checking) {
//       lists.classList.remove(`active`);
//       e.target.classList.add(`active`);
//     }
//   });
// });

listPro.addEventListener(`click`, (e) => {
  // another way to apply active list products
  listItem.forEach((lists) => {
    if (e.target.dataset.id) {
      lists.classList.remove(`active`);
      e.target.classList.add(`active`);
    }
  });
  const check = e.target.dataset.id;
  if (
    check == `computer` ||
    check == "acer" ||
    check == "asus" ||
    check == "msi"
  ) {
    computerList.style.display = "block";
  } else {
    closeActiveListComputer();
  }
  closeActiveImgBrand();
});
computerList.addEventListener(`click`, (a) => {
  computerItem.forEach((items) => {
    if (a.target.dataset.id) {
      items.classList.remove(`active`);
      a.target.classList.add(`active`);
    }
  });
});
// ----------------------------------------------------------------

const allproducts = [
  {
    categoryPro: `computer`,
    computerId: `acer`,
    imgPro: `./images/acer/acer-1.jfif`,
    name: `laptop acer1`,
    discount: `100`,
    total: `800`,
  },
  {
    categoryPro: `computer`,
    computerId: `acer`,
    imgPro: `./images/acer/acer-2.jfif`,
    name: `laptop acer2`,
    discount: `80`,
    total: `400`,
  },
  {
    categoryPro: `computer`,
    computerId: `acer`,
    imgPro: `./images/acer/acer-3.jfif`,
    name: `laptop acer3`,
    discount: `120`,
    total: `580`,
  },
  {
    categoryPro: `computer`,
    computerId: `acer`,
    imgPro: `./images/acer/acer-4.jfif`,
    name: `laptop acer4`,
    discount: `90`,
    total: `380`,
  },
  {
    categoryPro: `computer`,
    computerId: `acer`,
    imgPro: `./images/acer/acer-5.jfif`,
    name: `laptop acer5`,
    discount: `150`,
    total: `540`,
  },
  {
    categoryPro: `computer`,
    computerId: `acer`,
    imgPro: `./images/acer/acer-6.jfif`,
    name: `laptop acer6`,
    discount: `100`,
    total: `600`,
  },
  {
    categoryPro: `computer`,
    computerId: `acer`,
    imgPro: `./images/acer/acer-7.jfif`,
    name: `laptop acer7`,
    discount: `120`,
    total: `400`,
  },
  {
    categoryPro: `computer`,
    computerId: `acer`,
    imgPro: `./images/acer/acer-8.jfif`,
    name: `laptop acer8`,
    discount: `600`,
    total: `240`,
  },
  {
    categoryPro: `computer`,
    computerId: `acer`,
    imgPro: `./images/acer/acer-9.jfif`,
    name: `laptop acer9`,
    discount: `120`,
    total: `600`,
  },
  {
    categoryPro: `computer`,
    computerId: `asus`,
    imgPro: `./images/asus/asus-1.jfif`,
    name: `laptop asus1`,
    discount: `120`,
    total: `800`,
  },
  {
    categoryPro: `computer`,
    computerId: `asus`,
    imgPro: `./images/asus/asus-2.jfif`,
    name: `laptop asus2`,
    discount: `100`,
    total: `670`,
  },
  {
    categoryPro: `computer`,
    computerId: `asus`,
    imgPro: `./images/asus/asus-3.jfif`,
    name: `laptop asus3`,
    discount: `80`,
    total: `300`,
  },
  {
    categoryPro: `computer`,
    computerId: `asus`,
    imgPro: `./images/asus/asus-4.jfif`,
    name: `laptop asus4`,
    discount: `120`,
    total: `760`,
  },
  {
    categoryPro: `computer`,
    computerId: `asus`,
    imgPro: `./images/asus/asus-5.jfif`,
    name: `laptop asus5`,
    discount: `150`,
    total: `800`,
  },
  {
    categoryPro: `computer`,
    computerId: `asus`,
    imgPro: `./images/asus/asus-6.jfif`,
    name: `laptop asus6`,
    discount: `60`,
    total: `560`,
  },
  {
    categoryPro: `computer`,
    computerId: `asus`,
    imgPro: `./images/asus/asus-7.jfif`,
    name: `laptop asus7`,
    discount: `60`,
    total: `450`,
  },
  {
    categoryPro: `computer`,
    computerId: `asus`,
    imgPro: `./images/asus/asus-rog.jfif`,
    name: `asus rog`,
    discount: `120`,
    total: `560`,
  },
  {
    categoryPro: `computer`,
    computerId: `asus`,
    imgPro: `./images/asus/asus-zanbook.jfif`,
    name: `asus zanbook`,
    discount: `120`,
    total: `860`,
  },
  {
    categoryPro: `computer`,
    computerId: `asus`,
    imgPro: `./images/asus/asuspro.jfif`,
    name: `asus pro`,
    discount: `100`,
    total: `780`,
  },
  {
    categoryPro: `iphone`,
    imgPro: `./images/iphone/iphone1.png`,
    name: `iphone 16 Pro`,
    discount: `100`,
    total: `1800`,
  },
  {
    categoryPro: `samsung`,
    imgPro: `./images/samsung/a15.png`,
    name: `galaxy a15`,
    discount: `120`,
    total: `800`,
  },
  {
    categoryPro: `samsung`,
    imgPro: `./images/samsung/a25.png`,
    name: `galaxy a25`,
    discount: `150`,
    total: `1200`,
  },
  {
    categoryPro: `samsung`,
    imgPro: `./images/samsung/a55.png`,
    name: `galaxy a55`,
    discount: `150`,
    total: `1500`,
  },
  {
    categoryPro: `iphone`,
    imgPro: `./images/iphone/black-9.jpg`,
    name: `iphone black9`,
    discount: `80`,
    total: `1400`,
  },
  {
    categoryPro: `iphone`,
    imgPro: `./images/iphone/black-11.png`,
    name: `iphone black`,
    discount: `100`,
    total: `1600`,
  },
  {
    categoryPro: `iphone`,
    imgPro: `./images/iphone/iphone-3.png`,
    name: `iphone 13`,
    discount: `50`,
    total: `1200`,
  },
  {
    categoryPro: `iphone`,
    imgPro: `./images/iphone/iphone-2.png`,
    name: `iphone 12`,
    discount: `50`,
    total: `1200`,
  },
  {
    categoryPro: `iphone`,
    imgPro: `./images/iphone/iphone-4.png`,
    name: `iphone 12`,
    discount: `80`,
    total: `1300`,
  },
  {
    categoryPro: `samsung`,
    imgPro: `./images/samsung/s23se.jpg`,
    name: `s23se`,
    discount: `100`,
    total: `1200`,
  },
  {
    categoryPro: `samsung`,
    imgPro: `./images/samsung/s23ultra.jpg`,
    name: `s23ultra`,
    discount: `100`,
    total: `1800`,
  },
  {
    categoryPro: `samsung`,
    imgPro: `./images/samsung/s24Ultra.png`,
    name: `s24ultra`,
    discount: `180`,
    total: `2000`,
  },
  {
    categoryPro: `iphone`,
    imgPro: `./images/iphone/iphone-15.png`,
    name: `iphone 15`,
    discount: `100`,
    total: `1800`,
  },
  {
    categoryPro: `iphone`,
    imgPro: `./images/iphone/iphone1.png`,
    name: `iphone 15`,
    discount: `100`,
    total: `1600`,
  },
  {
    categoryPro: `iphone`,
    imgPro: `./images/iphone/purple-6.jpg`,
    name: `iphone 16`,
    discount: `100`,
    total: `2000`,
  },
  {
    categoryPro: `computer`,
    computerId: `msi`,
    imgPro: `./images/msi/msi-1.jfif`,
    name: `laptop msi1`,
    discount: `120`,
    total: `800`,
  },
  {
    categoryPro: `computer`,
    computerId: `msi`,
    imgPro: `./images/msi/msi-2.jfif`,
    name: `laptop msi2`,
    discount: `140`,
    total: `1200`,
  },
  {
    categoryPro: `computer`,
    computerId: `msi`,
    imgPro: `./images/msi/msi-3.jfif`,
    name: `laptop msi3`,
    discount: `120`,
    total: `900`,
  },
  {
    categoryPro: `computer`,
    computerId: `msi`,
    imgPro: `./images/msi/msi-4.jfif`,
    name: `laptop msi4`,
    discount: `150`,
    total: `1300`,
  },
  {
    categoryPro: `computer`,
    computerId: `msi`,
    imgPro: `./images/msi/msi-5.jfif`,
    name: `laptop msi5`,
    discount: `80`,
    total: `600`,
  },
  {
    categoryPro: `computer`,
    computerId: `msi`,
    imgPro: `./images/msi/msi-6.jfif`,
    name: `laptop msi6`,
    discount: `100`,
    total: `120`,
  },
  {
    categoryPro: `computer`,
    computerId: `msi`,
    imgPro: `./images/msi/msi-5.jfif`,
    name: `laptop msi7`,
    discount: `50`,
    total: `780`,
  },
  {
    categoryPro: `computer`,
    computerId: `msi`,
    imgPro: `./images/msi/msi-2.jfif`,
    name: `laptop msi8`,
    discount: `50`,
    total: `680`,
  },
  {
    categoryPro: `computer`,
    computerId: `msi`,
    imgPro: `./images/msi/mis-9.jfif`,
    name: `laptop msi9`,
    discount: `130`,
    total: `1350`,
  },
  // end computer msi----------------------------------------------------------------
  {
    categoryPro: `iphone`,
    imgPro: `./images/iphone/purple-12.png`,
    name: `iphone 12`,
    discount: `100`,
    total: `1200`,
  },
  {
    categoryPro: `iphone`,
    imgPro: `./images/iphone/yellow-7.jpg`,
    name: `iphone 14`,
    discount: `120`,
    total: `1400`,
  },
  {
    categoryPro: `watch`,
    imgPro: `./images/watch/iwatch-1.jfif`,
    name: `iwatch 1`,
    discount: `50`,
    total: `400`,
  },
  {
    categoryPro: `watch`,
    imgPro: `./images/watch/iwatch-2.jfif`,
    name: `iwatch 2`,
    discount: `50`,
    total: `300`,
  },
  {
    categoryPro: `watch`,
    imgPro: `./images/watch/iwatch-3.jfif`,
    name: `iwatch 3`,
    discount: `20`,
    total: `300`,
  },
  {
    categoryPro: `watch`,
    imgPro: `./images/watch/iwatch-4.jfif`,
    name: `iwatch 4`,
    discount: `20`,
    total: `400`,
  },
  {
    categoryPro: `watch`,
    imgPro: `./images/watch/iwatch-5.jfif`,
    name: `iwatch 5`,
    discount: `50`,
    total: `200`,
  },
  {
    categoryPro: `watch`,
    imgPro: `./images/watch/iwatch-6.jfif`,
    name: `iwatch 6`,
    discount: `50`,
    total: `600`,
  },
  {
    categoryPro: `samsung`,
    imgPro: `./images/samsung/sum-1.png`,
    name: `galaxy 1`,
    discount: `150`,
    total: `1200`,
  },
  {
    categoryPro: `samsung`,
    imgPro: `./images/samsung/sum-2.png`,
    name: `galaxy 2`,
    discount: `100`,
    total: `1400`,
  },
  {
    categoryPro: `samsung`,
    imgPro: `./images/samsung/sum-3.png`,
    name: `galaxy 3`,
    discount: `150`,
    total: `1400`,
  },
  {
    categoryPro: `samsung`,
    imgPro: `./images/samsung/sum-4.png`,
    name: `galaxy 4`,
    discount: `100`,
    total: `900`,
  },
  {
    categoryPro: `samsung`,
    imgPro: `./images/samsung/sum-5.png`,
    name: `galaxy 5`,
    discount: `100`,
    total: `700`,
  },
  {
    categoryPro: `samsung`,
    imgPro: `./images/samsung/sum-6.png`,
    name: `galaxy 6`,
    discount: `100`,
    total: `1200`,
  },
  {
    categoryPro: `samsung`,
    imgPro: `./images/samsung/sum-7.png`,
    name: `galaxy 7`,
    discount: `100`,
    total: `1100`,
  },
  {
    categoryPro: `samsung`,
    imgPro: `./images/samsung/sum-8.png`,
    name: `galaxy 8`,
    discount: `40`,
    total: `400`,
  },
  {
    categoryPro: `samsung`,
    imgPro: `./images/samsung/sum-9.png`,
    name: `galaxy 9`,
    discount: `180`,
    total: `500`,
  },
  {
    categoryPro: `samsung`,
    imgPro: `./images/samsung/sum-10.png`,
    name: `galaxy 10`,
    discount: `50`,
    total: `600`,
  },
  //end samsung
  {
    categoryPro: `watch`,
    imgPro: `./images/watch/iwatch-8.jfif`,
    name: `iwatch 8`,
    discount: `20`,
    total: `120`,
  },
  {
    categoryPro: `watch`,
    imgPro: `./images/watch/iwatch-9.jfif`,
    name: `iwatch 9`,
    discount: `20`,
    total: `100`,
  },
  {
    categoryPro: `oppo`,
    imgPro: `./images/oppo/oppo-1.jfif`,
    name: `oppo rgb`,
    discount: `20`,
    total: `240`,
  },
  {
    categoryPro: `oppo`,
    imgPro: `./images/oppo/oppo-2.jfif`,
    name: `oppo amf`,
    discount: `30`,
    total: `180`,
  },
  {
    categoryPro: `oppo`,
    imgPro: `./images/oppo/oppo-3.jfif`,
    name: `oppo gds`,
    discount: `30`,
    total: `380`,
  },
  {
    categoryPro: `oppo`,
    imgPro: `./images/oppo/oppo-4.jfif`,
    name: `oppo senti`,
    discount: `20`,
    total: `240`,
  },
  {
    categoryPro: `oppo`,
    imgPro: `./images/oppo/oppo-5.jfif`,
    name: `oppo man`,
    discount: `50`,
    total: `310`,
  },
  {
    categoryPro: `oppo`,
    imgPro: `./images/oppo/oppo-6.jfif`,
    name: `oppo bgn`,
    discount: `20`,
    total: `190`,
  },
  {
    categoryPro: `oppo`,
    imgPro: `./images/oppo/oppo-7.jfif`,
    name: `oppo tmf`,
    discount: `20`,
    total: `320`,
  },
  {
    categoryPro: `oppo`,
    imgPro: `./images/oppo/oppo-8.jfif`,
    name: `oppo wanti`,
    discount: `50`,
    total: `260`,
  },
  {
    categoryPro: `oppo`,
    imgPro: `./images/oppo/oppo-1.jfif`,
    name: `oppo hks`,
    discount: `35`,
    total: `210`,
  },
  {
    categoryPro: `oppo`,
    imgPro: `./images/oppo/oppo-10.jfif`,
    name: `oppo amf`,
    discount: `30`,
    total: `280`,
  },
  {
    categoryPro: `nokia`,
    imgPro: `./images/nokia/nokia4.jfif`,
    name: `nokia 1`,
    discount: `8`,
    total: `20`,
  },
  {
    categoryPro: `nokia`,
    imgPro: `./images/nokia/nokia-2.jfif`,
    name: `nokia 2`,
    discount: `10`,
    total: `40`,
  },
  // nokia----------------------------------------------------------------
  {
    categoryPro: `nokia`,
    imgPro: `./images/nokia/nokia-9.jfif`,
    name: `nokia 3`,
    discount: `5`,
    total: `25`,
  },
  {
    categoryPro: `nokia`,
    imgPro: `./images/nokia/nokia8.jfif`,
    name: `nokia 4`,
    discount: `10`,
    total: `50`,
  },
  {
    categoryPro: `nokia`,
    imgPro: `./images/nokia/nokia7.jfif`,
    name: `nokia 5`,
    discount: `7`,
    total: `25`,
  },
  {
    categoryPro: `nokia`,
    imgPro: `./images/nokia/nokia-6.jfif`,
    name: `nokia 6`,
    discount: `4`,
    total: `16`,
  },
  {
    categoryPro: `nokia`,
    imgPro: `./images/nokia/nokia-7.jfif`,
    name: `nokia 7`,
    discount: `5`,
    total: `12`,
  },
  {
    categoryPro: `nokia`,
    imgPro: `./images/nokia/nokia-8.jfif`,
    name: `nokia 8`,
    discount: `3`,
    total: `10`,
  },
  {
    categoryPro: `nokia`,
    imgPro: `./images/nokia/nokia-9.jfif`,
    name: `nokia 9`,
    discount: `8`,
    total: `20`,
  },
];
//-----------------------------------------------------------------------------------------
// time count time -- for sell products discount
let num = `0`;
let hour = 124;
let minute = 60;
let second = 60;
function time() {
  const discound = document.querySelectorAll(`.discound`);
  const time = document.querySelectorAll("#Time");
  const payment = document.querySelectorAll(`.payment`);
  const total = document.querySelectorAll("#total");
  second--;
  if (second <= 0) {
    second = 59;
    minute--;
    if (minute <= 0) {
      minute = 59;
      hour--;
      if (hour < 0) {
        hour = 0;
        minute = 0;
        second = 0;
        clearInterval(clearTime);
        discound.forEach((d) => {
          d.style.textDecoration = "line-through";
        });
        payment.forEach((p) => {
          p.style.textDecoration = "line-through";
        });
        total.forEach((t) => {
          t.style.textDecoration = `none`;
        });
      }
    }
  }
  time.forEach((r) => {
    r.textContent = `${hour}h : ${minute}mn : ${second}s`;
  });
}
const clearTime = setInterval(time, 1000);
// eend----------------------------------------------------------------
// map() chab tk proucts show
function addProduts(product) {
  const Products = product
    .map((p) => {
      return `<article class="card-item" data-aos="zoom-out-down">
      <div class="img-icon">
      <img src="icon/New-icon.png" alt="New-icon" class="new-icon" />
      <img src="icon/warranty.png" alt="warranty" class="warranty" />
              <img
              src="${p.imgPro}"
              alt="${p.name}"
              class="img-card"
              />
            </div>
            <div class="info-item flex gap">
              <h3 class="bg-secondary">${p.name}</h3>
              <span class="discound">$${p.discount} off</span>
              <div class="price flex">
                <span class="payment">$${p.total - p.discount}</span>
                <span id="total">$${p.total}</span>
              </div>
              <div class="foot-card">
                <i class="fa-regular fa-clock"></i>
                <span>Deal ends in  10 days for sell <span id="Time">hh:mn:ss</span></span>
              </div>
              <button class="btn-buy flex bg-primary pd-primary">
                <i class="fa-solid fa-cart-shopping"></i>
                <p class="txt-small">Add to Chat</p>
              </button>
              </div>
              </article>`;
    })
    .join(``);
  card.innerHTML = Products;
}

// add all products to DOM content by showing array origenal
window.addEventListener("DOMContentLoaded", addProduts(allproducts)); //fuction have paramater

// products filter by category
listItem.forEach((elist) => {
  elist.addEventListener(`click`, (lists) => {
    const category = lists.target.dataset.id;
    const filterProduct = allproducts.filter((e) => {
      return e.categoryPro === category || e.computerId === category;
    });
    if (category === `all`) {
      addProduts(allproducts);
    } else {
      addProduts(filterProduct);
    }
  });
});
// end filter product ----------------------------------------------------------------

// btnrfresh product--------------------------------------------------------

btnRefresh.addEventListener("click", function () {
  addProduts(allproducts);
  closeActiveListProduct();
  closeActiveImgBrand();
  idALL.classList.add(`active`);
});
// end btn refresh producs to all products----------------------------------------------------------------
// function to click image brand filter product
const imgBrand = document.querySelectorAll(`.img-brand >img`);
const imgwrapper = document.querySelector(`.img-brand`);
// img brand active when user click
imgwrapper.addEventListener("click", imgBrandActive);
function imgBrandActive(a) {
  let imgbrand = a.target.dataset.name;
  imgBrand.forEach((c) => {
    if (imgbrand) {
      c.classList.remove("active");
      a.target.classList.add("active");
    }
  });
  closeActiveListProduct();
}
imgBrand.forEach((img) => {
  img.addEventListener("click", (e) => {
    const nameBrand = e.target.dataset.name;
    const filterBrand = allproducts.filter((f) => {
      return nameBrand === f.categoryPro || nameBrand === f.computerId;
    });
    if (nameBrand === `vivo` || nameBrand === `huawei`) {
      card.innerHTML = `Sorry Product is Not! Will Soon In Card &#128512; &#128187; &#128242;`;
    } else {
      addProduts(filterBrand);
    }
  });
});
// end imgBran filter0----------------------------------------------------------------
function closeActiveListProduct() {
  listItem.forEach((lists) => {
    lists.classList.remove(`active`);
  });
  computerItem.forEach((items) => {
    items.classList.remove(`active`);
  });
  computerList.style.display = "none";
}
function closeActiveImgBrand() {
  imgBrand.forEach((c) => {
    c.classList.remove("active");
  });
}
function closeActiveListComputer() {
  computerItem.forEach((items) => {
    items.classList.remove(`active`);
  });
  computerList.style.display = "none";
}
// **************************************************end hero section**********************************************
// end hero page **********************************
// feed back
const commentWrapper = document.querySelector(`.comments`);
const inputText = document.querySelector(`.comment-form >input`);
const btnSubmit = document.querySelector(`.comment-form >button`);
btnSubmit.addEventListener("click", addComment);
function addComment() {
  const comment = document.createElement(`li`);
  const iconDelete = document.createElement(`img`);
  comment.classList.add(`comment`, `bg-secondary`, `flex`, `txt-small`);
  if (inputText.value === ``) {
    return null;
  } else {
    iconDelete.src = "./icon/delete.png";
    comment.textContent = inputText.value;
    commentWrapper.appendChild(comment);
    comment.appendChild(iconDelete);
    inputText.value = "";
  }
  //   iconDelete.addEventListener("click", () => { //one way to remove parent element
  //     comment.remove();
  //   });
  commentWrapper.addEventListener("click", (e) => {
    if (e.target.tagName === `IMG`) {
      e.target.parentElement.remove();
      console.dir(e.target);
    }
  });
}
// end feedback****************************************************************
