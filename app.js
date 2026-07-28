"use strict";

/*
  PIPILOUSCAN
  Número de WhatsApp configurado:
  +54 9 11 6113-7106

  Para cambiarlo, modificá solamente esta constante.
*/
const WHATSAPP_NUMBER = "5491161137106";

/* MENÚ PARA CELULAR */

const menuButton = document.getElementById("menuButton");
const mainNav = document.getElementById("mainNav");
const navLinks = mainNav.querySelectorAll("a");

function closeMenu() {
  menuButton.classList.remove("active");
  mainNav.classList.remove("active");
  document.body.classList.remove("menu-open");
  menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("active");

  menuButton.classList.toggle("active", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

/* ANIMACIONES AL HACER SCROLL */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("visible");
  });
}

/* ELEGIR SERVICIO DESDE LAS TARJETAS */

const serviceButtons = document.querySelectorAll(".service-select");
const serviceSelect = document.getElementById("service");
const bookingSection = document.getElementById("turnos");

serviceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedService = button.dataset.service;

    serviceSelect.value = selectedService;

    bookingSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    window.setTimeout(() => {
      serviceSelect.focus();
    }, 650);
  });
});

/* RECOMENDADOR */

const recommendSize = document.getElementById("recommendSize");
const recommendHair = document.getElementById("recommendHair");
const recommendGoal = document.getElementById("recommendGoal");
const recommendButton = document.getElementById("recommendButton");
const recommendationResult = document.getElementById(
  "recommendationResult"
);

recommendButton.addEventListener("click", () => {
  const size = recommendSize.value;
  const hair = recommendHair.value;
  const goal = recommendGoal.value;

  recommendationResult.classList.add("active");

  if (!size || !hair || !goal) {
    recommendationResult.innerHTML = `
      <strong>Nos falta un poquito de información 🐾</strong>
      <p>Completá las tres opciones para recibir una recomendación.</p>
    `;

    return;
  }

  let recommendedService = "Baño";

  let explanation =
    "Es una buena opción para mantener la higiene y el pelo limpio.";

  if (goal === "caida" || hair === "doble") {
    recommendedService = "Baño y corte deslanado";

    explanation =
      "Ayuda a retirar pelo muerto, cepillar profundamente y disminuir la caída.";
  } else if (
    goal === "corte" ||
    hair === "largo" ||
    hair === "nudos"
  ) {
    recommendedService = "Baño y corte";

    explanation =
      "Permite higienizar, ordenar el pelo y realizar una terminación personalizada.";
  } else if (goal === "zonas") {
    recommendedService = "Corte higiénico";

    explanation =
      "Es ideal para mantener limpias y prolijas las zonas que más lo necesitan.";
  }

  recommendationResult.innerHTML = `
    <strong>Te recomendamos: ${recommendedService}</strong>

    <p>${explanation}</p>

    <button
      type="button"
      class="service-select"
      id="useRecommendation"
    >
      Reservar este servicio
      <i class="fa-solid fa-arrow-right"></i>
    </button>
  `;

  const useRecommendation = document.getElementById(
    "useRecommendation"
  );

  useRecommendation.addEventListener("click", () => {
    serviceSelect.value = recommendedService;

    bookingSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});
/* =====================================
   CARRUSEL DE ANTES Y DESPUÉS
===================================== */

const beforeAfterSlider = document.getElementById(
  "beforeAfterSlider"
);

const beforeAfterTrack = document.getElementById(
  "beforeAfterTrack"
);

const beforeAfterSlides = document.querySelectorAll(
  ".before-after-slide"
);

const beforeAfterPrevious = document.getElementById(
  "beforeAfterPrevious"
);

const beforeAfterNext = document.getElementById(
  "beforeAfterNext"
);

const beforeAfterDots = document.getElementById(
  "beforeAfterDots"
);

if (
  beforeAfterSlider &&
  beforeAfterTrack &&
  beforeAfterSlides.length > 0 &&
  beforeAfterPrevious &&
  beforeAfterNext &&
  beforeAfterDots
) {
  let currentSlide = 0;
  let autoplayInterval;

  function createDots() {
    beforeAfterDots.innerHTML = "";

    beforeAfterSlides.forEach((slide, index) => {
      const dot = document.createElement("button");

      dot.type = "button";
      dot.classList.add("before-after-slider__dot");

      dot.setAttribute(
        "aria-label",
        `Ver transformación ${index + 1}`
      );

      dot.addEventListener("click", () => {
        showSlide(index);
        restartAutoplay();
      });

      beforeAfterDots.appendChild(dot);
    });
  }

  function updateDots() {
    const dots = beforeAfterDots.querySelectorAll(
      ".before-after-slider__dot"
    );

    dots.forEach((dot, index) => {
      dot.classList.toggle(
        "active",
        index === currentSlide
      );
    });
  }

  function showSlide(index) {
    if (index < 0) {
      currentSlide = beforeAfterSlides.length - 1;
    } else if (index >= beforeAfterSlides.length) {
      currentSlide = 0;
    } else {
      currentSlide = index;
    }

    beforeAfterTrack.style.transform =
      `translateX(-${currentSlide * 100}%)`;

    updateDots();
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function previousSlide() {
    showSlide(currentSlide - 1);
  }

  function startAutoplay() {
    stopAutoplay();

    autoplayInterval = window.setInterval(() => {
      nextSlide();
    }, 4000);
  }

  function stopAutoplay() {
    if (autoplayInterval) {
      window.clearInterval(autoplayInterval);
    }
  }

  function restartAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  beforeAfterPrevious.addEventListener("click", () => {
    previousSlide();
    restartAutoplay();
  });

  beforeAfterNext.addEventListener("click", () => {
    nextSlide();
    restartAutoplay();
  });

  beforeAfterSlider.addEventListener(
    "mouseenter",
    stopAutoplay
  );

  beforeAfterSlider.addEventListener(
    "mouseleave",
    startAutoplay
  );

  createDots();
  showSlide(0);
  startAutoplay();
}

/* MODAL DE GALERÍA */

const workCards = document.querySelectorAll(".work-card");
const galleryModal = document.getElementById("galleryModal");
const modalImage = document.getElementById("modalImage");
const modalClose = document.getElementById("modalClose");

function openModal(imageSource) {
  modalImage.src = imageSource;

  galleryModal.classList.add("active");
  galleryModal.setAttribute("aria-hidden", "false");

  document.body.classList.add("modal-open");
}

function closeModal() {
  galleryModal.classList.remove("active");
  galleryModal.setAttribute("aria-hidden", "true");

  document.body.classList.remove("modal-open");

  modalImage.src = "";
}

workCards.forEach((card) => {
  card.addEventListener("click", () => {
    openModal(card.dataset.image);
  });
});

modalClose.addEventListener("click", closeModal);

galleryModal.addEventListener("click", (event) => {
  if (event.target === galleryModal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    galleryModal.classList.contains("active")
  ) {
    closeModal();
  }
});

/* PREGUNTAS FRECUENTES */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");

  question.addEventListener("click", () => {
    const isOpen = item.classList.contains("active");

    faqItems.forEach((otherItem) => {
      otherItem.classList.remove("active");

      const otherAnswer =
        otherItem.querySelector(".faq-answer");

      otherAnswer.style.maxHeight = null;
    });

    if (!isOpen) {
      item.classList.add("active");

      answer.style.maxHeight =
        `${answer.scrollHeight}px`;
    }
  });
});

/* FECHA MÍNIMA */

const bookingDate = document.getElementById("bookingDate");
const bookingTime = document.getElementById("bookingTime");

function getLocalDateString(date) {
  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    date.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

bookingDate.min = getLocalDateString(new Date());

/* HORARIOS DISPONIBLES */

const weekdaySlots = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00"
];

const saturdaySlots = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00"
];

function updateTimeSlots() {
  bookingTime.innerHTML = "";

  if (!bookingDate.value) {
    bookingTime.disabled = false;

    bookingTime.innerHTML = `
      <option value="">
        Primero elegí una fecha
      </option>
    `;

    return;
  }

  /*
    Se usa T12:00 para evitar cambios de día
    por diferencias de zona horaria.
  */
  const selectedDate = new Date(
    `${bookingDate.value}T12:00:00`
  );

  const weekday = selectedDate.getDay();

  if (weekday === 0) {
    bookingTime.disabled = true;

    bookingTime.innerHTML = `
      <option value="">
        Los domingos no hay atención
      </option>
    `;

    return;
  }

  bookingTime.disabled = false;

  const slots =
    weekday === 6
      ? saturdaySlots
      : weekdaySlots;

  bookingTime.innerHTML = `
    <option value="">
      Seleccionar horario
    </option>
  `;

  slots.forEach((slot) => {
    const option = document.createElement("option");

    option.value = slot;
    option.textContent = `${slot} hs`;

    bookingTime.appendChild(option);
  });
}

bookingDate.addEventListener(
  "change",
  updateTimeSlots
);

/* ENVÍO DEL TURNO POR WHATSAPP */

const bookingForm = document.getElementById(
  "bookingForm"
);

const formMessage = document.getElementById(
  "formMessage"
);

function formatDate(dateValue) {
  const date = new Date(
    `${dateValue}T12:00:00`
  );

  return new Intl.DateTimeFormat("es-AR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric"
  }).format(date);
}

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  formMessage.className = "form-message";
  formMessage.textContent = "";

  const ownerName = document
    .getElementById("ownerName")
    .value
    .trim();

  const petName = document
    .getElementById("petName")
    .value
    .trim();

  const phone = document
    .getElementById("phone")
    .value
    .trim();

  const petBreed = document
    .getElementById("petBreed")
    .value
    .trim();

  const petSize = document.getElementById(
    "petSize"
  ).value;

  const selectedService = serviceSelect.value;

  const selectedDate = bookingDate.value;
  const selectedTime = bookingTime.value;

  const notes = document
    .getElementById("notes")
    .value
    .trim();

  const acceptedTerms = document.getElementById(
    "terms"
  ).checked;

  if (
    !ownerName ||
    !petName ||
    !phone ||
    !petSize ||
    !selectedService ||
    !selectedDate ||
    !selectedTime
  ) {
    formMessage.classList.add("error");

    formMessage.textContent =
      "Por favor, completá todos los campos obligatorios.";

    return;
  }

  if (!acceptedTerms) {
    formMessage.classList.add("error");

    formMessage.textContent =
      "Tenés que aceptar que el turno se confirma por WhatsApp.";

    return;
  }

  const formattedDate = formatDate(
    selectedDate
  );

  const message = [
    "Hola Ariel, ¿cómo estás? 🐾",
    "",
    "Quiero solicitar un turno en *Pipilouscan*.",
    "",
    "*Datos del responsable:*",
    `Nombre: ${ownerName}`,
    `Teléfono: ${phone}`,
    "",
    "*Datos de la mascota:*",
    `Nombre: ${petName}`,
    `Raza: ${petBreed || "No indicada"}`,
    `Tamaño: ${petSize}`,
    "",
    "*Servicio solicitado:*",
    selectedService,
    "",
    "*Fecha y horario preferido:*",
    `${formattedDate} a las ${selectedTime} hs`,
    "",
    "*Observaciones:*",
    notes || "Sin observaciones.",
    "",
    "Quedo a la espera de la confirmación. ¡Gracias!"
  ].join("\n");

  const whatsappUrl =
    `https://wa.me/${WHATSAPP_NUMBER}` +
    `?text=${encodeURIComponent(message)}`;

  formMessage.classList.add("success");

  formMessage.textContent =
    "Solicitud preparada. Se abrirá WhatsApp para enviarla.";

  window.setTimeout(() => {
    window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );
  }, 400);
});

/* AÑO AUTOMÁTICO */

document.getElementById(
  "currentYear"
).textContent = new Date().getFullYear();