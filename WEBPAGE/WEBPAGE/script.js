document.addEventListener("DOMContentLoaded", () => {
  /* === 1. Highlight Active Navigation Link === */
  const navLinks = document.querySelectorAll("nav a");
  const currentPage = window.location.pathname.split("/").pop();
  navLinks.forEach(link => {
    if (link.getAttribute("href").includes(currentPage)) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  /* === 2. Smooth Fade-In Animation for Page Sections === */
  const fadeSections = document.querySelectorAll("section, .hero, .container");
  fadeSections.forEach(section => {
    section.style.opacity = 0;
    section.style.transition = "opacity 1.5s ease-in";
    setTimeout(() => section.style.opacity = 1, 300);
  });

  /* === 3. Dynamic Year in Footer === */
  const footer = document.querySelector("footer, .site-footer");
  if (footer) {
    const year = new Date().getFullYear();
    footer.innerHTML = footer.innerHTML.replace(/202\d|20\d{2}/, year);
  }

  /* === 4. Generic Form Handler (works for all forms) === */
  const forms = document.querySelectorAll("form");
  forms.forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();

      const inputs = form.querySelectorAll("input, textarea, select");
      let valid = true;
      inputs.forEach(input => {
        if (input.hasAttribute("required") && !input.value.trim()) {
          input.style.border = "2px solid red";
          valid = false;
        } else {
          input.style.border = "1px solid #ccc";
        }
      });

      if (!valid) {
        alert("⚠️ Please complete all required fields before submitting.");
        return;
      }

      // Detect form purpose by checking for keywords
      if (form.innerHTML.toLowerCase().includes("donation")) {
        alert("💖 Thank you for your donation! Your support helps change lives.");
      } 
      else if (form.innerHTML.toLowerCase().includes("volunteer")) {
        alert("🤝 Thank you for signing up to volunteer! We'll contact you soon.");
      } 
      else if (form.innerHTML.toLowerCase().includes("enquiry")) {
        alert("📩 Your enquiry has been received. Our team will get back to you shortly.");
      } 
      else {
        alert("✅ Form submitted successfully!");
      }

      form.reset();
    });
  });

  /* === 5. Enquiry Page Logic (Show/Hide Extra Fields) === */
  const enquiryType = document.getElementById("enquiryType");
  if (enquiryType) {
    enquiryType.addEventListener("change", () => {
      const volunteerSection = document.querySelector("[data-section='volunteer']");
      const sponsorSection = document.querySelector("[data-section='sponsor']");

      if (volunteerSection) volunteerSection.style.display = "none";
      if (sponsorSection) sponsorSection.style.display = "none";

      const selected = enquiryType.value;
      if (selected === "volunteer" && volunteerSection) {
        volunteerSection.style.display = "block";
      } else if (selected === "sponsor" && sponsorSection) {
        sponsorSection.style.display = "block";
      }
    });
  }

  /* === 6. Scroll-to-Top Button (Optional Enhancement) === */
  const scrollBtn = document.createElement("button");
  scrollBtn.textContent = "↑ Top";
  scrollBtn.id = "scrollTopBtn";
  document.body.appendChild(scrollBtn);

  scrollBtn.style.position = "fixed";
  scrollBtn.style.bottom = "20px";
  scrollBtn.style.right = "20px";
  scrollBtn.style.padding = "10px 15px";
  scrollBtn.style.border = "none";
  scrollBtn.style.borderRadius = "6px";
  scrollBtn.style.backgroundColor = "#b22222";
  scrollBtn.style.color = "white";
  scrollBtn.style.cursor = "pointer";
  scrollBtn.style.display = "none";
  scrollBtn.style.zIndex = "1000";
  scrollBtn.style.transition = "opacity 0.3s";

  window.addEventListener("scroll", () => {
    scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
  });

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});


document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");

  form.addEventListener("submit", function (event) {
    let valid = true;
    clearErrors();

    const name = document.getElementById("name");
    const age = document.getElementById("age");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const skills = document.getElementById("skills");
    const terms = document.getElementById("terms");

    // Name validation
    if (name.value.trim().length < 3) {
      showError(name, "Please enter your full name (at least 3 characters)");
      valid = false;
    }

    // Age validation
    if (age.value < 18 || age.value > 70) {
      showError(age, "Age must be between 18 to 70");
      valid = false;
    }

    // Email validation
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email.value.trim())) {
      showError(email, "Please enter a valid email address");
      valid = false;
    }

    // Phone validation (South African format)
    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone.value.trim())) {
      showError(phone, "Please enter a valid 10-digit phone number");
      valid = false;
    }

    // Skills validation
    if (skills.value.trim().length < 5) {
      showError(skills, "Please describe your skills or interests (min 5 characters)");
      valid = false;
    }

    // Terms checkbox
    if (!terms.checked) {
      alert("You must agree to the Terms & Conditions before submitting.");
      valid = false;
    }

    // Stop form submission if invalid
    if (!valid) event.preventDefault();
  });

  // Helper function to show error message
  function showError(input, message) {
    const error = document.createElement("div");
    error.className = "error";
    error.innerText = message;
    input.parentNode.insertBefore(error, input.nextSibling);
  }

  // Helper function to clear errors before revalidation
  function clearErrors() {
    document.querySelectorAll(".error").forEach(e => e.remove());
  }
});

const btn = document.getElementById("hambtn");
const mobile = document.getElementById("mobileMenu");
const overlay = document.getElementById("overlay");
const closeBtn = document.getElementById("closeBtn");

function openMenu() {
  btn.setAttribute("aria-expanded", "true");
  mobile.classList.add("open");
  mobile.setAttribute("aria-hidden", "false");
  overlay.classList.add("show");
  overlay.setAttribute("aria-hidden", "false");
  document.documentElement.style.overflow = "hidden";
}

function closeMenu() {
  btn.setAttribute("aria-expanded", "false");
  mobile.classList.remove("open");
  mobile.setAttribute("aria-hidden", "true");
  overlay.classList.remove("show");
  overlay.setAttribute("aria-hidden", "true");
  document.documentElement.style.overflow = "";
}

btn.addEventListener("click", () => {
  btn.getAttribute("aria-expanded") === "true" ? closeMenu() : openMenu();
});

closeBtn.addEventListener("click", closeMenu);
overlay.addEventListener("click", closeMenu);

document.querySelectorAll(".mobile-nav nav a").forEach(link => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeMenu();
});
