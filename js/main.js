
// Select the arrow line and arrowhead
const arrowLine = document.querySelector(".about-arrow-line ");
const arrowHead = document.querySelector(".about-arrow-angle");

// Get the total length of the path
const lineLength = arrowLine.getTotalLength();

// Set initial stroke-dasharray and stroke-dashoffset values for the line
arrowLine.style.strokeDasharray = lineLength;
arrowLine.style.strokeDashoffset = lineLength;

// GSAP animation for the line
gsap.to(arrowLine, {
  strokeDashoffset: 0, // Animate to reveal the line
  duration: 3, // Animation duration
  scrollTrigger: {
    trigger: ".about-arrow-line",
    scroller: "#main-container", // Element to trigger the animation
    start: "top 15%", // Start when the SVG enters the viewport
    end: "top 0%",
    scrub: true,



  },
});

// GSAP animation for the arrowhead (fade in)
gsap.fromTo(
  arrowHead,
  { opacity: 0, scale: 0.5 }, // Start with transparency and smaller size
  {
    opacity: 1,
    scale: 1,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".about-arrow-angle",
      scroller: "#main-container",

      start: "top 15%", // Arrowhead appears after the line is mostly drawn
      end: "top 0%",
      scrub: true,


    },
  }
);



gsap.from(".step-box-design .process-col", {
  y: 100,
  opacity: 0,

  stagger: 0.5,
  scrollTrigger: {
    trigger: ".step-box-design",
    scroller: "#main-container",
    start: "top top",
    end: "+=1200",
    scrub: true,
    pin: true,

  }
});



let mm = gsap.matchMedia();

mm.add("(min-width: 1001px)", () => {
  gsap.to("#projects .project-details", {
    x: "-115%",
    scrollTrigger: {
      trigger: "#projects",
      scroller: "#main-container",
      start: "top top",
      end: "+=1800",
      scrub: true,
      pin: true,
    },
  });
});

mm.add("(max-width: 1000px) and (min-width: 768px)", () => {
  // Medium screens (between 577px and 767px)
  gsap.to("#projects .project-details", {
    x: "-200%",
    scrollTrigger: {
      trigger: "#projects",
      scroller: "#main-container",
      start: "top top",
      end: "+=1200",
      scrub: true,
      pin: true,
    },
  });
});

mm.add("(max-width: 767px) and (min-width: 577px)", () => {
  // Medium screens (between 577px and 767px)
  gsap.to("#projects .project-details", {
    x: "-250%",
    scrollTrigger: {
      trigger: "#projects",
      scroller: "#main-container",
      start: "top top",
      end: "+=1200",
      scrub: true,
      pin: true,
    },
  });
});
mm.add("(max-width: 576px)", () => {
  gsap.to("#projects .project-details", {
    x: "-400%",
    scrollTrigger: {
      trigger: "#projects",
      scroller: "#main-container",
      start: "top top",
      end: "+=1200", // Adjust for smaller screens
      scrub: true,
      pin: true,
    },
  });
});


gsap.from(".start-animate", {
  opacity: 0,
  rotateX: -90,
  
  y: "200%",
  scale: 0.7,
  transform: "perspective(0px)",
  duration: 2,
  // ease: "power4.out",
  transformOrigin: "50% 50%",

});





const imgDivs = document.querySelectorAll(".imaget");
imgDivs.forEach((imgDiv) => {
  imgDiv.addEventListener("mouseenter", function () {
    cursor.innerHTML = "View";
    gsap.to(cursor, {
      scale: 6,
      padding: 5,
      lineHeight: 1,

    });
  });

  imgDiv.addEventListener("mouseleave", function () {
    cursor.innerHTML = "";
    gsap.to(cursor, {
      scale: 1,
      padding: 0,
    });
  });
});




function addVideoHoverEffect(elements, videoSrc) {
  elements.forEach((item) => {
    item.addEventListener("mouseenter", function () {
      // Create a video element dynamically
      const videoElement = document.createElement("video");
      videoElement.src = videoSrc; // Video source passed as an argument
      videoElement.autoplay = true;
      videoElement.loop = true;
      videoElement.muted = true;
      videoElement.style.width = "100%"; // Match the size of the cursor
      videoElement.style.height = "100%";
      videoElement.style.objectFit = "cover"; // Ensures the video fits within the cursor
      videoElement.id = "cursor-video"; // Add an ID for easy reference

      // Clear any existing content in the cursor and append the video
      cursor.innerHTML = "";
      cursor.appendChild(videoElement);

      // Animate the cursor on hover
      gsap.to(cursor, {
        scale: 12,
        backgroundColor: "transparent", // Make background transparent for the video
        // Optional blend mode
      });
    });

    item.addEventListener("mouseleave", function () {
      // Remove the video from the cursor
      const videoElement = document.querySelector("#cursor-video");
      if (videoElement) {
        videoElement.remove();
      }

      // Clear the cursor content and reset its styles
      cursor.innerHTML = "";
      gsap.to(cursor, {
        scale: 1,
        backgroundColor: "black", // Reset background color
        // Reset blend mode
      });
    });
  });
}

// Add hover effect for .brand-text with its video
const brandTextElements = document.querySelectorAll(".brand-text");
addVideoHoverEffect(brandTextElements, "video/cursor-websites.mp4");

// Add hover effect for .experience-text with its video
const experienceTextElements = document.querySelectorAll(".experience");
addVideoHoverEffect(experienceTextElements, "video/cursor-brands.mp4");


gsap.to("#testimonials .testimonials-compliment", {
  x: "-100%",
  scrollTrigger: {
    trigger: "#testimonials",
    scroller: "#main-container",
    start: "top top",
    end: "+=700",
    scrub: 0.5,
    pin: true,
    duration: 1,


  }
});



gsap.to(".design-purpose .btn-loop", {
  x: "-130%",
  duration: 20,
  repeat: -1,
  ease: "linear",

});

gsap.utils.toArray(".aerosal span").forEach((span) => {
  gsap.fromTo(
    span,
    {
      y: "100%", // aerosal के नीचे से शुरू होगा
      opacity: 1, // पूरी तरह दिखेगा
    },
    {
      y: "-100%", // ऊपर जाएगा और गायब हो जाएगा
      opacity: 0,
      duration: gsap.utils.random(4, 7), 
      delay: gsap.utils.random(0, 2), 
      repeat: -1, // Infinite loop
      ease: "power1.out" // Smooth animation effect
    }
  );
});






const vidDivs = document.querySelectorAll(".video-pl");

vidDivs.forEach((vidDiv) => {
  vidDiv.addEventListener("mouseenter", function () {
    cursor.innerHTML = "Play";
    gsap.to(cursor, {
      scale: 6,
      padding: 5,
      lineHeight: 1,
    });
  });

  vidDiv.addEventListener("mouseleave", function () {
    cursor.innerHTML = "";
    gsap.to(cursor, {
      scale: 1,
      padding: 0,
    });
  });

  // Toggle fullscreen on click
  vidDiv.addEventListener("click", function (event) {
    // Prevent default play/pause behavior
    event.preventDefault();

    // Toggle fullscreen
    if (!document.fullscreenElement) {
      vidDiv.requestFullscreen()
        .then(() => console.log("Entered fullscreen"))
        .catch((err) => console.error("Error entering fullscreen:", err));
    } else {
      document.exitFullscreen()
        .then(() => console.log("Exited fullscreen"))
        .catch((err) => console.error("Error exiting fullscreen:", err));
    }
  });
});



function addImageHoverEffect(elements, imageSrc) {
  elements.forEach((item) => {
    item.addEventListener("mouseenter", function () {
      // Create an image element dynamically
      const imageElement = document.createElement("img");
      imageElement.src = imageSrc; // Image source passed as an argument
      imageElement.style.width = "100%"; // Match the size of the cursor
      imageElement.style.height = "100%";
      imageElement.style.objectFit = "cover";
      imageElement.id = "cursor-image"; // Add an ID for easy reference

      // Clear any existing content in the cursor and append the image
      cursor.innerHTML = "";
      cursor.appendChild(imageElement);

      // Animate the cursor on hover
      gsap.to(cursor, {
        scale: 22,
        backgroundColor: "transparent",
        borderRadius:0, // Make background transparent for the image
      });
    });

    item.addEventListener("mouseleave", function () {
      // Remove the image from the cursor
      const imageElement = document.querySelector("#cursor-image");
      if (imageElement) {
        imageElement.remove();
      }

      cursor.innerHTML = "";
      gsap.to(cursor, {
        scale: 1,
        backgroundColor: "black",
        borderRadius:"50%", 
      });
    });
  });
}


const webTextElements = document.querySelectorAll(".web-element");
addImageHoverEffect(webTextElements, "images/web-elem.png");


const graphicTextElements = document.querySelectorAll(".graphic-element");
addImageHoverEffect(graphicTextElements, "images/e-commerce-ele.png");

const wordpressTextElements = document.querySelectorAll(".woedpress-element");
addImageHoverEffect(wordpressTextElements, "images/wordpress-ele.png");

const seoTextElements = document.querySelectorAll(".seo-element");
addImageHoverEffect(seoTextElements, "images/web-ele.png");

const hostTextElements = document.querySelectorAll(".hosting-element");
addImageHoverEffect(hostTextElements, "images/seo-ele.png");





const skewa = document.querySelectorAll(".skew-div");

// Loop through each element with the class .skew-div
skewa.forEach((skewas) => {
  let scrollTrigger = ScrollTrigger.create({
    trigger: skewas,
    scroller: "#main-container",
    start: "top 50%",
    end: "bottom top",
    scrub: 0.5,
    onUpdate: (self) => {
      // Update the skew based on scroll velocity
      let skewValue = self.getVelocity() / 200; // Adjust divisor for smoother skew
      gsap.to(skewas, {
        skewY: skewValue,
        duration: 0.3,
        ease: "power3.out",
      });
    },
    onLeave: () => resetSkew(skewas),
    onEnterBack: () => resetSkew(skewas),
    onLeaveBack: () => resetSkew(skewas),
  });

  // Function to reset the skew
  function resetSkew(element) {
    gsap.to(element, {
      skewY: 0, // Reset to the original state
      duration: 0.5,
      ease: "power1.out",
    });
  }
});

