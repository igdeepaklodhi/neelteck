gsap.registerPlugin(ScrollTrigger);


var main = document.querySelector("body")
var cursor = document.querySelector(".cursor")



document.addEventListener("mousemove", function (e) {
  gsap.to(cursor, {
    x: e.pageX,
    y: e.pageY,
    duration: 1,
    ease: "back.out",
  });
});

const texts = document.querySelectorAll(".hover-text");

texts.forEach((text) => {
  text.addEventListener("mousemove", (event) => {
    const rect = text.getBoundingClientRect(); // Get the position and size of the element
    const offsetX = (event.clientX - rect.left - rect.width / 2) / 5; // Horizontal movement
    const offsetY = (event.clientY - rect.top - rect.height / 2) / 5; // Vertical movement

    // Apply GSAP animation for smooth movement
    gsap.to(text, {
      x: offsetX,
      y: offsetY,
      duration: 0.3,
      ease: "power2.out",
    });
  });

  text.addEventListener("mouseleave", () => {

    gsap.to(text, {
      x: 0,
      y: 0,
      duration: 0.3,
      ease: "power2.out",
    });
  });
});




const navAnimated = document.querySelectorAll(".nav-animation");
navAnimated.forEach((navAnimated) => {
  navAnimated.addEventListener("mouseenter", function () {
    gsap.to(cursor, {
      scale: 7,
      backgroundColor: "white",
      mixBlendMode: 'difference'


    });

  });

  navAnimated.addEventListener("mouseleave", function () {
    gsap.to(cursor, {
      scale: 1,
      backgroundColor: "black",
      mixBlendMode: 'normal'

    });
  });
});





// document.querySelectorAll(".counter").forEach(counter => {
//   const target = +counter.getAttribute("data-target");
//   const obj = { val: 0 };

//   gsap.to(obj, {
//     val: target,
//     duration: 2,
//     roundProps: "val",
//     ease: "power1.out",
//     scrollTrigger: {
//       trigger: counter,
//       start: "top 80%",
//     },
//     onUpdate: () => {
//       counter.textContent = obj.val;
//     }
//   });
// });



// Pin only the image section
ScrollTrigger.create({
  trigger: ".step-images",
  start: "top top",
  endTrigger: ".steps",
  end: "bottom bottom",
  pin: true,
  pinSpacing: false
});

// Change image on scroll
document.querySelectorAll(".step").forEach(step => {
  ScrollTrigger.create({
    trigger: step,
    start: "top center",
    end: "bottom center",
    onEnter: () => setActiveImage(step.dataset.step),
    onEnterBack: () => setActiveImage(step.dataset.step),
  });
});



function setActiveImage(stepNumber) {
  document.querySelectorAll(".step-image").forEach(img => {
    img.classList.toggle("active", img.dataset.step === stepNumber);
  });
}

function setActiveImage(stepNumber) {
  const currentStep = document.querySelector(`.step[data-step="${stepNumber}"]`);
  const bgColor = currentStep.dataset.bg;

  // Change image
  document.querySelectorAll(".step-image").forEach(img => {
    img.classList.toggle("active", img.dataset.step === stepNumber);
  });

  // Change background color with animation
  gsap.to(".how-it-does", {
    backgroundColor: bgColor,
    duration: 0.5,
    ease: "power2.out"
  });
}



gsap.utils.toArray(".left-card").forEach(card => {
  gsap.to(card, {
    x: -80,
    scale: 1.1,
    scrollTrigger: {
      trigger: "#online-presence",
      start: "top 0",
      end: "bottom bottom",
      scrub: 1
    }
  });
});

gsap.utils.toArray(".right-card").forEach(card => {
  gsap.to(card, {
    x: 80,
    scale: 1.1,
    scrollTrigger: {
      trigger: "#online-presence",
      start: "top 0",
      end: "bottom bottom",
      scrub: 1
    }
  });
});




let lastDirection = 1; // 1 = down, -1 = up
const box = document.querySelector(".logo-track");

ScrollTrigger.create({
  start: 0,
  end: "max",
  onUpdate: (self) => {
    if (self.direction !== lastDirection) {
      lastDirection = self.direction;

      if (self.direction === 1) {
        // Scroll Down
        box.classList.remove("reverse");
      } else {
        // Scroll Up
        box.classList.add("reverse");
      }
    }
  }
});



const menuBtn = document.querySelectorAll(".menu-btn");
const closeBtns = document.getElementById("close-btn");
const nav = document.getElementById("nav-mobile");

const nv = gsap.timeline({
  paused: true,
  onStart: () => {

    gsap.from("#header-menu", {
      opacity: 0,
      y: -40,
      duration: 0.6,
      delay: 0.8
    });
    gsap.from(".mobile-time", {
      opacity: 0,
      y: 40,
      duration: 0.6,
      delay: 0.8
    });
    gsap.from(".responsive-content ul li", {
      opacity: 0,
      y: 20,
      stagger: 0.2,
      duration: 0.6,
      delay: 0.8,
    });
    gsap.from(".media-responsive ul li", {
      opacity: 0,
      y: 20,
      stagger: 0.2,
      duration: 0.6,
      delay: 0.8,
    });
  }
});


nv.to(nav, {
  opacity: 1,
  visibility: "visible",
  duration: 0.5,
  ease: "power2.out"
})

  .to(".before-nav-anim", {
    y: "-100%",
    stagger: 0.2,
    duration: 0.2
  }, "-=0.1")

  .to(".befor-nav-animate", {
    zIndex: "-1"
  });



menuBtn.forEach(btn => {
  btn.addEventListener("click", () => {
    nv.play();
  });
});

// menuBtn.addEventListener("click", () => {
//     nv.play();
// });

closeBtns.addEventListener("click", () => {
  nv.reverse();
});




const elementt = document.querySelector("#nfc-card-details .nfc-blob");
const triggerElement = document.querySelector(".nfc-blob");

if (elementt && triggerElement) {
  gsap.from(elementt, {
    scale: 0.8,
    scrollTrigger: {
      trigger: triggerElement,
      start: "top 50%",
      end: "bottom 50%",
      scrub: true,

    }
  });
}







var swiper = new Swiper(".mySwiper", {
  effect: "cards",
  grabCursor: true,
});


$(document).ready(function () {
  $(".btn-popup-text, .whatsapp-icon").click(function () {
    $(".whats-app").toggleClass("whatsapp-toggle");
  });
});


function openCity(evt, tabId) {
  const tabContainer = evt.currentTarget.closest(".tab-container");

  // Remove active class and hide all tabcontent in this section
  const tabContents = tabContainer.querySelectorAll(".tabcontent");
  tabContents.forEach(tab => {
    tab.style.display = "none";
    tab.classList.remove("active-1");
  });

  // Remove active class from all tablinks in this section
  const tabLinks = tabContainer.querySelectorAll(".tablinks");
  tabLinks.forEach(link => link.classList.remove("active-1"));

  // Show the clicked tab content
  const activeTab = tabContainer.querySelector("#" + tabId);
  if (activeTab) {
    activeTab.style.display = "flex";
    activeTab.classList.add("active-1");
  }

  // Add active class to the clicked tab button
  evt.currentTarget.classList.add("active-1");
}

$(document).ready(function () {
  $('.play').click(function () {
    $('#main-container').addClass('play-video');
  });

  $('.cross-btn').click(function () {
    $('#main-container').removeClass('play-video');
  });
});



$(window).scroll(function () {
  if ($(this).scrollTop() > 400) {
    $('body').addClass("sticky");
  }
  else {
    $('body').removeClass("sticky");
  }
});

const reelBox = document.getElementById("reelBox");
const closeBtn = document.getElementById("closeBtn");
const video = document.getElementById("reelVideo");

let zoomed = false;
let removed = false;

// Click on video box to zoom + unmute
reelBox.addEventListener("click", function (e) {
  if (e.target === closeBtn || removed) return;

  if (!zoomed) {
    reelBox.classList.add("zoomed");
    video.muted = false;
    video.play();
    zoomed = true;
  }
});

// Click on × button to zoom out or remove
closeBtn.addEventListener("click", function (e) {
  e.stopPropagation();

  if (zoomed) {
    reelBox.classList.remove("zoomed");
    video.muted = true;
    zoomed = false;
  } else {
    reelBox.remove();
    removed = true;
  }
});


const accordions = document.querySelectorAll('.accordion__item');
accordions.forEach(accordion => {
  const title = accordion.querySelector('.accordion__title');
  const content = accordion.querySelector('.accordion__content');
  title.addEventListener('click', () => {
    if (accordion.classList.contains('tab-open')) {
      accordion.classList.remove('tab-open');
      content.style.maxHeight = '0';
    } else {
      accordions.forEach(item => {
        item.classList.remove('tab-open');
        item.querySelector('.accordion__content').style.maxHeight = '0';
      });
      accordion.classList.add('tab-open');
      content.style.maxHeight = content.scrollHeight + 'px';
    }
  });
});



var featureSwiper = new Swiper(".featureSwiper", {
  loop: true,
  spaceBetween: 20,
  autoplay: {
    delay: 1,
    disableOnInteraction: false,
  },
  speed: 4000,
  loopedSlides: 5,
  breakpoints: {
    0: { slidesPerView: 1 },       // Fix for phones
    480: { slidesPerView: 2 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 }
  }
});




var cardTexts = ['SOS Card', 'Professional Card', 'Premium Mate Card', 'Metal Card'];
var textIndex = 0;
var charIndex = 0;
var speed = 100; // typing speed
var delayBetweenTexts = 1000; // delay after each word

function typeWriter() {
  if (charIndex < cardTexts[textIndex].length) {
    document.getElementById("typin-effect").innerHTML += cardTexts[textIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeWriter, speed);
  } else {
    setTimeout(() => {
      charIndex = 0;
      textIndex = (textIndex + 1) % cardTexts.length; // Loop
      document.getElementById("typin-effect").innerHTML = ""; // Clear text
      typeWriter();
    }, delayBetweenTexts);
  }
}

typeWriter(); // Start typing



// var counted = 0;
// $(window).scroll(function () {
// var oTop = $('#counter').offset().top - window.innerHeight;
// if (counted == 0 && $(window).scrollTop() > oTop) {
// $('.count').each(function () {
// var $this = $(this),
// countTo = $this.attr('data-count');
// $({
// countNum: $this.text()
// }).animate({
// countNum: countTo
// },
// {
// duration: 2000,
// easing: 'swing',
// step: function () {
// $this.text(Math.floor(this.countNum));
// },
// complete: function () {
// $this.text(this.countNum);
// //alert('finished');
// }
// });
// });
// counted = 1;
// }
// });



