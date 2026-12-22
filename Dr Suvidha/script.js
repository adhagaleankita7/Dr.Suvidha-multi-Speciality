const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement && window.matchMedia("(max-width: 760px)").matches) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      primaryNav.classList.remove("is-open");
    }
  });
}

const dateInput = document.querySelector('input[name="date"]');
if (dateInput instanceof HTMLInputElement) {
  dateInput.min = new Date().toISOString().slice(0, 10);
}

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());

const bookingForm = document.querySelector("#booking-form");
const formFeedback = document.querySelector("#form-feedback");
const phoneInput = document.querySelector('#booking-form [name="phone"]');

if (bookingForm instanceof HTMLFormElement && formFeedback && phoneInput instanceof HTMLInputElement) {
  phoneInput.addEventListener("input", () => phoneInput.setCustomValidity(""));

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formFeedback.textContent = "";

    phoneInput.setCustomValidity(
      /^[0-9+().\s-]{8,18}$/.test(phoneInput.value.trim()) ? "" : "Please enter a valid phone number."
    );
    if (!bookingForm.reportValidity()) return;

    const formData = new FormData(bookingForm);
    const lines = [
      "Hello, I would like to enquire about an appointment.",
      `Name: ${formData.get("name")}`,
      `Phone: ${formData.get("phone")}`,
    ];
    const optionalFields = [
      ["Email", formData.get("email")],
      ["Treatment", formData.get("treatment")],
      ["Preferred date", formData.get("date")],
      ["Preferred time", formData.get("time")],
      ["Message", formData.get("message")],
    ];

    for (const [label, value] of optionalFields) {
      if (typeof value === "string" && value.trim()) lines.push(`${label}: ${value.trim()}`);
    }

    const whatsappUrl = `https://wa.me/919529665542?text=${encodeURIComponent(lines.join("\n"))}`;
    const whatsappWindow = window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    if (whatsappWindow) {
      formFeedback.textContent = "WhatsApp opened with your enquiry. Review it there to send; your appointment is not yet confirmed.";
    } else {
      formFeedback.innerHTML = `Your enquiry is ready. <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer">Open WhatsApp to review and send it ↗</a>`;
    }
  });
}
