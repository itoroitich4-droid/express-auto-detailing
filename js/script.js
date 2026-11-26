
// =========================================
// EXPRESS AUTO DETAILING
// WEBSITE INTERACTIONS
// =========================================


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", String(isOpen));

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );

  menuToggle.innerHTML = isOpen
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});


// CLOSE MOBILE MENU AFTER CLICKING A LINK

const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");

    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});


// UPDATE COPYRIGHT YEAR

const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();


// SERVICE ENQUIRY BUTTONS

const serviceButtons = document.querySelectorAll(".service-link");
const serviceSelect = document.getElementById("serviceSelect");

serviceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedService = button.dataset.service;

    serviceSelect.value = selectedService;

    document.getElementById("contact").scrollIntoView({
      behavior: "smooth"
    });
  });
});


// CONTACT FORM - WHATSAPP INTEGRATION

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const customerName = document
    .getElementById("customerName")
    .value.trim();

  const customerPhone = document
    .getElementById("customerPhone")
    .value.trim();

  const vehicleType = document
    .getElementById("vehicleType")
    .value.trim();

  const selectedService = serviceSelect.value;

  const customerMessage = document
    .getElementById("customerMessage")
    .value.trim();


  // VALIDATE REQUIRED FIELDS

  if (!customerName || !customerPhone || !selectedService) {
    alert("Please fill in your name, phone number and required service.");
    return;
  }


  // CREATE WHATSAPP MESSAGE

  const message = `
Hello Express Auto Detailing Care Centre,

I would like to make an enquiry.

Name: ${customerName}

Phone Number: ${customerPhone}

Vehicle: ${vehicleType || "Not specified"}

Service Required: ${selectedService}

Additional Details:
${customerMessage || "No additional details provided."}

Thank you.
  `;


  // OPEN WHATSAPP

  const whatsappURL =
    "https://wa.me/254721711058?text=" +
    encodeURIComponent(message);

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});
