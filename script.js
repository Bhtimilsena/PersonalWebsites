const WHATSAPP_NUMBER = "61420717327";

const header = document.querySelector(".header");
const nav = document.querySelector(".nav");
const navToggle = document.querySelector(".nav-toggle");
const year = document.querySelector("#year");
const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");

year.textContent = String(new Date().getFullYear());

const onScroll = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
};

onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(open));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const revealItems = document.querySelectorAll(".service, .education-grid, .contact-grid");
revealItems.forEach((item) => item.setAttribute("data-reveal", ""));

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-in"));
}

const fields = {
  name: {
    el: form.elements.name,
    error: document.querySelector("#name-error"),
    check(value) {
      if (value.trim().length < 2) return "Please enter your name.";
      return "";
    },
  },
  email: {
    el: form.elements.email,
    error: document.querySelector("#email-error"),
    check(value) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
        return "Enter a valid email address.";
      }
      return "";
    },
  },
  service: {
    el: form.elements.service,
    error: document.querySelector("#service-error"),
    check(value) {
      if (!value) return "Choose what you would like to talk about.";
      return "";
    },
  },
  message: {
    el: form.elements.message,
    error: document.querySelector("#message-error"),
    check(value) {
      if (value.trim().length < 8) return "Add a short message.";
      return "";
    },
  },
};

function showError(key, message) {
  const field = fields[key];
  field.error.textContent = message;
  field.el.closest(".field").classList.toggle("is-invalid", Boolean(message));
  if (message) field.el.setAttribute("aria-invalid", "true");
  else field.el.removeAttribute("aria-invalid");
}

Object.keys(fields).forEach((key) => {
  fields[key].el.addEventListener("input", () => {
    if (fields[key].error.textContent) {
      showError(key, fields[key].check(fields[key].el.value));
    }
  });
});

function whatsappUrl(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  status.textContent = "";

  let firstInvalid = null;
  Object.keys(fields).forEach((key) => {
    const message = fields[key].check(fields[key].el.value);
    showError(key, message);
    if (message && !firstInvalid) firstInvalid = fields[key].el;
  });

  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  const text = [
    "Hello Bhupendra,",
    "",
    `Name: ${fields.name.el.value.trim()}`,
    `Email: ${fields.email.el.value.trim()}`,
    `Interest: ${fields.service.el.value}`,
    "",
    fields.message.el.value.trim(),
  ].join("\n");

  const url = whatsappUrl(text);
  const opened = window.open(url, "_blank", "noopener,noreferrer");

  if (opened) {
    status.textContent = "WhatsApp is opening with your message. Press send there.";
    form.reset();
    return;
  }

  status.innerHTML = `Pop-ups were blocked. <a href="${url}" target="_blank" rel="noopener noreferrer">Open WhatsApp with this message</a>.`;
});
