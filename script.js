/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const closeMenu = document.getElementById("closeMenu");

/* OPEN MENU */
menuToggle.addEventListener("click", () => {
  mobileMenu.classList.add("active");
  document.body.style.overflow = "hidden";
});

/* CLOSE MENU */
closeMenu.addEventListener("click", () => {
  mobileMenu.classList.remove("active");
  document.body.style.overflow = "auto";
});

/* CLOSE ON LINK CLICK */
document.querySelectorAll(".menu-links a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
  });
});

/* SMOOTH SCROLL*/

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});

/*  APPOINTMENT FORM*/

const bookBtn = document.querySelector(".book-btn");

if (bookBtn) {
  bookBtn.addEventListener("click", function () {
    const name = document.querySelector('input[placeholder="Your Name"]').value;
    const phone = document.querySelector(
      'input[placeholder="Phone Number"]',
    ).value;
    const service = document.querySelector("select").value;

    if (name === "" || phone === "") {
      alert("Please fill all required fields.");
      return;
    }

    alert(
      "Thank you " +
        name +
        "! Your appointment request for " +
        service +
        " has been submitted. We will call you shortly.",
    );
  });
}

/* CALL BUTTON ACTION */

const callBtn = document.querySelector(".phone-btn");

if (callBtn) {
  callBtn.addEventListener("click", () => {
    window.location.href = "tel:+919430182048";
  });
}

/* CONSULTATION BUTTON */

const consultBtn = document.querySelector(".consult-btn");

if (consultBtn) {
  consultBtn.addEventListener("click", () => {
    document.querySelector(".hero").scrollIntoView({
      behavior: "smooth",
    });
  });
}

/*FAQ ACCORDION */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");

  if (question) {
    question.addEventListener("click", () => {
      item.classList.toggle("active");
    });
  }
});

/*SCROLL ANIMATION*/

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.2,
  },
);

document.querySelectorAll(".animate").forEach((el) => {
  observer.observe(el);
});

/* SERVICE CARD INTERACTION */

const serviceCards = document.querySelectorAll(".service-card");

serviceCards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-10px)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)";
  });
});

/* VIEW SERVICES BUTTON */

const viewServices = document.querySelector(".view-services");

if (viewServices) {
  viewServices.addEventListener("click", () => {
    alert("Redirecting to all dental services page.");
  });
}

/* COUNTER ANIMATION */

const counters = document.querySelectorAll(".counter");

const speed = 200;

counters.forEach((counter) => {
  const updateCount = () => {
    const target = +counter.getAttribute("data-target");
    const count = +counter.innerText;

    const increment = target / speed;

    if (count < target) {
      counter.innerText = Math.ceil(count + increment);

      setTimeout(updateCount, 20);
    } else {
      counter.innerText = target;
    }
  };

  updateCount();
});

/* VIDEO POPUP */

const playBtn = document.getElementById("playVideo");
const videoPopup = document.getElementById("videoPopup");
const closeVideo = document.getElementById("closeVideo");

if (playBtn) {
  playBtn.addEventListener("click", () => {
    videoPopup.style.display = "flex";
  });
}

if (closeVideo) {
  closeVideo.addEventListener("click", () => {
    videoPopup.style.display = "none";
  });
}
/* TESTIMONIAL AUTO HIGHLIGHT */

const testimonials = document.querySelectorAll(".testimonial-card");

let index = 0;

function highlightTestimonial() {
  testimonials.forEach((card) => card.classList.remove("active"));

  testimonials[index].classList.add("active");

  index++;

  if (index >= testimonials.length) {
    index = 0;
  }
}

setInterval(highlightTestimonial, 3000);

const images = document.querySelectorAll(".tour-card img");

images.forEach((img) => {
  img.addEventListener("click", () => {
    const overlay = document.createElement("div");
    overlay.classList.add("img-preview");

    overlay.innerHTML = `<img src="${img.src}">`;

    document.body.appendChild(overlay);

    overlay.addEventListener("click", () => {
      overlay.remove();
    });
  });
});

document.querySelector(".whatsapp").addEventListener("click", function () {
  window.open("https://wa.me/919430182048", "_blank");
});

document.querySelectorAll(".footer a").forEach((link) => {
  link.addEventListener("click", function (e) {
    if (this.getAttribute("href").startsWith("#")) {
      e.preventDefault();

      document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});
