// preloader
const preloader = document.getElementById("preloader");
setTimeout(() => {
  document.getElementById("preloder").classList.add("d_none");
  document.body.classList.remove("overflow_hidden");
}, 3000);
// back to top
function backtotop() {
  window.scroll(0, 0);
}
window.addEventListener("scroll", function () {
  let backtotop = document.getElementById("backtotop");
  if (window.scrollY > 250) {
    backtotop.style.display = "block";
  } else {
    backtotop.style.display = "none";
  }
});
let words = document.querySelectorAll(".word");
words.forEach((word) => {
  let letters = word.textContent.split("");
  word.textContent = "";
  letters.forEach((letter) => {
    let span = document.createElement("span");
    span.textContent = letter;
    span.className = "letter";
    word.append(span);
  });
});
let currentWordIndex = 0;
let maxWordIndex = words.length - 1;
words[currentWordIndex].style.opacity = "1";
let changeText = () => {
  let currentWord = words[currentWordIndex];
  let nextWord =
    currentWordIndex === maxWordIndex ? words[0] : words[currentWordIndex + 1];
  Array.from(currentWord.children).forEach((letter, i) => {
    setTimeout(() => {
      letter.className = "letter out";
    }, i * 80);
  });
  nextWord.style.opacity = "1";
  Array.from(nextWord.children).forEach((letter, i) => {
    letter.className = "letter behind";
    setTimeout(
      () => {
        letter.className = "letter in";
      },
      340 + i * 80,
    );
  });
  currentWordIndex =
    currentWordIndex === maxWordIndex ? 0 : currentWordIndex + 1;
};
changeText();
setInterval(changeText, 3000);
// ===================================circle animation============================================

const circles = document.querySelectorAll(".circle");
circles.forEach((elem) => {
  var dots = elem.getAttribute("data-dots");
  var marked = elem.getAttribute("data-percent");
  var percent = Math.floor((dots * marked) / 100);
  var points = "";
  var rotate = 360 / dots;
  for (let i = 0; i < dots; i++) {
    points += `<div class="points" style="--i:${i};--rot:${rotate}deg"></div>`;
  }
  elem.innerHTML = points;
  const pointsMarked = elem.querySelectorAll(".points");
  for (let i = 0; i < percent; i++) {
    pointsMarked[i].classList.add("marked");
  }
});
var mixer = mixitup(".portfolio-gallary");

//================================== nav bar===============================
let menuLi = document.querySelectorAll("header ul li a");
let section = document.querySelectorAll("section");

function activeMenu() {
  let len = section.length;
  while (--len && window.screenY + 97 < section[len].offsetTop)
    menuLi.forEach((sec) => sec.classList.remove("active"));
  menuLi[len].classList.add("active");
}
activeMenu();
window.addEventListener("scroll", activeMenu);
// =======================active navbar================================
const header = document.querySelector("header");
window.addEventListener("scroll", function () {
  header.classList.toggle("sticky", this.window.scrollY > 50);
});
//===================== navbar==============================
let view = document.querySelector("#nav");
let span1 = document.querySelector(".span1");
let span2 = document.querySelector(".span2");
let span3 = document.querySelector(".span3");
// navbar
function navbar() {
  view.classList.toggle("show");
  span1.classList.toggle("crossLine1");
  span2.classList.toggle("crossLine2");
  span3.classList.toggle("d_none");
  document.querySelector("body").classList.toggle("overflow_hidden");
}

function navbar2() {
  view.classList.toggle("show");
  span1.classList.toggle("crossLine1");
  span2.classList.toggle("crossLine2");
  span3.classList.toggle("d_none");
  document.querySelector("body").classList.remove("overflow_hidden");
}
// ==============================animation====================================
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = `${index * 0.3}s`;
      entry.target.classList.add("show-items");
      observer.unobserve(entry.target);
    }
  });
});

const scrollScale = document.querySelectorAll(".scroll-scale");
scrollScale.forEach((el, index) => {
  el.style.transitionDelay = `${index * 0.3}s`;
  observer.observe(el);
});
const scrollBottom = document.querySelectorAll(".scroll-bottom");
scrollBottom.forEach((el, index) => {
  el.style.transitionDelay = `${index * 0.3}s`;
  observer.observe(el);
});
const scrollTop = document.querySelectorAll(".scroll-top");
scrollTop.forEach((el, index) => {
  el.style.transitionDelay = `${index * 0.3}s`;
  observer.observe(el);
});

// ==============read more====================
document.querySelectorAll(".read-btn").forEach(function (btn) {
  btn.addEventListener("click", function (e) {
    e.preventDefault();
    let currentBox = this.closest(".box_more");
    let isOpen = !currentBox
      .querySelector(".more")
      .classList.contains("d_none");
    document.querySelectorAll(".box_more").forEach(function (box) {
      box.querySelector(".more").classList.add("d_none");
      box.querySelector(".read-btn").innerText = "Read More";
    });
    if (!isOpen) {
      currentBox.querySelector(".more").classList.remove("d_none");
      currentBox.querySelector(".read-btn").innerText = "Read Less";
    }
  });
});
//========== contact form==================
const form = document.getElementById("myForm");
const msg = document.getElementById("formMsg");
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const formData = new FormData(this);
  const data = {
    name: formData.get("name"),
    email: formData.get("email"),
    address: formData.get("address"),
    phone: formData.get("phone"),
    message: formData.get("message"),
  };

  console.log(data);
  alert("Your message has been sent successfully!");
  form.reset();
});
// year function

const currentYear = new Date();
const year = currentYear.getFullYear();
document.getElementById("year").innerHTML = year;
