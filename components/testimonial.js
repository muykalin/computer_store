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
  autoSlide = setInterval(slideUp, 1000);
}
autoCard();
const supporter = document.querySelector(`.supporter`);
supporter.addEventListener(`mouseover`, () => {
  clearInterval(autoSlide);
});
supporter.addEventListener(`mouseout`, () => {
  autoCard();
});
