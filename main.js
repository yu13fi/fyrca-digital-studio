const CONTACT = Object.freeze({
  email: "fyrcatech@gmail.com",
  whatsapp: "5491130962275"
});

function initializeNavigation() {
  const menuToggle = document.querySelector("#menuToggle");
  const navLinks = document.querySelector("#navLinks");

  if (!menuToggle || !navLinks) return;

  function setMenuOpen(isOpen) {
    navLinks.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    menuToggle.textContent = isOpen ? "×" : "☰";
  }

  menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });
}

function initializeContactForm() {
  const form = document.querySelector("#contactForm");
  const formNote = document.querySelector("#formNote");

  if (!form || !formNote) return;

  const emailInput = form.elements.email;
  const emailConfirmation = form.elements.emailConfirm;

  function validateEmailConfirmation() {
    const email = emailInput.value.trim().toLowerCase();
    const confirmation = emailConfirmation.value.trim().toLowerCase();
    const mismatch = confirmation && email !== confirmation;

    emailConfirmation.setCustomValidity(
      mismatch ? "Los correos no coinciden. Revisá ambos campos." : ""
    );
  }

  emailInput.addEventListener("input", validateEmailConfirmation);
  emailConfirmation.addEventListener("input", validateEmailConfirmation);

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (form.elements.website?.value.trim()) {
      formNote.textContent = "No se pudo preparar el mensaje. Revisá los datos e intentá de nuevo.";
      return;
    }

    validateEmailConfirmation();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const nombre = String(formData.get("nombre") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const mensaje = String(formData.get("mensaje") ?? "").trim();
    const texto = [
      "Hola, quiero hacer una consulta a FYRCA.",
      "",
      `Nombre: ${nombre}`,
      `Correo: ${email}`,
      "",
      "Consulta:",
      mensaje
    ].join("\n");

    if (event.submitter?.value === "email") {
      const asunto = encodeURIComponent(`Consulta para FYRCA de ${nombre}`);
      const cuerpo = encodeURIComponent(texto);
      window.location.href = `mailto:${CONTACT.email}?subject=${asunto}&body=${cuerpo}`;
      formNote.textContent =
        "Se abrió tu aplicación de correo con la consulta preparada. Revisala y enviá el email.";
      return;
    }

    const url = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    formNote.textContent =
      "Se abrió WhatsApp con tu consulta. Revisala y tocá Enviar para compartirla.";
  });
}

function initializeCurrentYear() {
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
}

initializeNavigation();
initializeContactForm();
initializeCurrentYear();


function initializeStoreCheckForm() {
  const form = document.querySelector("#storeCheckForm");
  const note = document.querySelector("#storeCheckNote");
  if (!form || !note) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (form.elements.website?.value.trim()) {
      note.textContent = "No se pudo preparar el mensaje. Revisá los datos e intentá de nuevo.";
      return;
    }
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = new FormData(form);
    const mensaje = [
      "Hola, quiero solicitar el análisis inicial de mi tienda con FYRCA Store Check.",
      "",
      `Nombre: ${String(data.get("nombre") ?? "").trim()}`,
      `Tienda: ${String(data.get("url") ?? "").trim()}`,
      `Plataforma: ${String(data.get("plataforma") ?? "").trim()}`,
      `Qué quiero mejorar: ${String(data.get("objetivo") ?? "").trim()}`
    ].join("\n");
    const url = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    note.textContent = "Se abrió WhatsApp con tu solicitud preparada. Revisala y tocá Enviar para compartirla.";
  });
}


initializeStoreCheckForm();

function initializeScrollMascot() {
  const mascot = document.querySelector("#scrollMascot");
  const image = document.querySelector("#scrollMascotImage");
  const sections = [...document.querySelectorAll("main section[data-mascot-pose]")];
  if (!mascot || !image || !sections.length) return;

  const poses = {
    inicio: "assets/images/mascota/approved-inicio.webp",
    ecommerce: "assets/images/mascota/approved-ecommerce.webp",
    qa: "assets/images/mascota/approved-qa.webp",
    programacion: "assets/images/mascota/approved-programacion.webp"
  };
  const loadedSections = new Set();
  let currentPose = "inicio";
  let currentSection = "inicio";
  let swapTimer;

  mascot.dataset.pose = currentPose;
  mascot.classList.add("is-moving");

  Object.values(poses).forEach((src) => {
    const preload = new Image();
    preload.src = src;
  });

  image.addEventListener("animationend", () => mascot.classList.remove("is-moving"));

  function showPose(pose, sectionId) {
    const src = poses[pose];
    if (!src || sectionId === currentSection) return;
    const poseChanged = pose !== currentPose;
    currentSection = sectionId;
    currentPose = pose;
    window.clearTimeout(swapTimer);
    mascot.classList.remove("is-moving");

    function playSectionResponse() {
      image.src = src;
      mascot.dataset.pose = pose;
      mascot.classList.remove("is-changing");
      void image.offsetWidth;
      mascot.classList.add("is-moving");
    }

    if (poseChanged) {
      mascot.classList.add("is-changing");
      swapTimer = window.setTimeout(playSectionResponse, 140);
    } else {
      playSectionResponse();
    }
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) loadedSections.add(entry.target);
        else loadedSections.delete(entry.target);
      });

      const viewportCenter = window.innerHeight / 2;
      const activeSection = [...loadedSections].sort((a, b) => {
        const aCenter = a.getBoundingClientRect().top + a.getBoundingClientRect().height / 2;
        const bCenter = b.getBoundingClientRect().top + b.getBoundingClientRect().height / 2;
        return Math.abs(aCenter - viewportCenter) - Math.abs(bCenter - viewportCenter);
      })[0];

      if (activeSection) showPose(activeSection.dataset.mascotPose, activeSection.id);
    }, { rootMargin: "-40% 0px -40% 0px", threshold: 0 });

    sections.forEach((section) => observer.observe(section));
    return;
  }

  let scheduled = false;
  function updatePoseFromScroll() {
    const marker = window.innerHeight * 0.5;
    const activeSection = sections.find((section) => {
      const bounds = section.getBoundingClientRect();
      return bounds.top <= marker && bounds.bottom >= marker;
    });
    if (activeSection) showPose(activeSection.dataset.mascotPose, activeSection.id);
    scheduled = false;
  }

  window.addEventListener("scroll", () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(updatePoseFromScroll);
  }, { passive: true });
  updatePoseFromScroll();
}

initializeScrollMascot();

function initializeScrollReveals() {
  if (!("IntersectionObserver" in window)) return;

  const fadeUpSelectors = [
    ".hero-content > :not(h1)",
    ".hero-art",
    ".hero-bottom > span",
    "main section:not(.hero) .section-head > .eyebrow",
    "main section:not(.hero) .section-head > p",
    ".service-card",
    ".platforms-intro > :not(h2)",
    ".platform-item",
    ".store-check-copy > :not(h2)",
    ".store-check-points > div",
    ".store-check-panel",
    ".portfolio-card",
    ".method-grid > div > :not(h2)",
    ".step",
    ".about-mark",
    ".about-copy > :not(h2)",
    ".contact-intro > :not(h2)",
    ".contact-panel"
  ];

  const textRevealSelectors = [".hero h1", "main section:not(.hero) h2"];
  const fadeUpElements = new Set(
    fadeUpSelectors.flatMap((selector) => [...document.querySelectorAll(selector)])
  );
  const textRevealElements = new Set(
    textRevealSelectors.flatMap((selector) => [...document.querySelectorAll(selector)])
  );
  if (!fadeUpElements.size && !textRevealElements.size) return;

  document.documentElement.classList.add("has-scroll-reveal");
  const observer = new IntersectionObserver((entries, revealObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0, rootMargin: "0px" });

  [...fadeUpElements].forEach((element) => {
    element.classList.add("reveal-up");
    const siblingIndex = [...element.parentElement.children].indexOf(element);
    element.style.setProperty("--reveal-delay", `${Math.min(siblingIndex * 95, 380)}ms`);
    observer.observe(element);
  });

  textRevealElements.forEach((element) => {
    element.classList.add("reveal-text");
    observer.observe(element);

    const bounds = element.getBoundingClientRect();
    if (bounds.top < window.innerHeight && bounds.bottom > 0) {
      window.requestAnimationFrame(() => element.classList.add("is-visible"));
      observer.unobserve(element);
    }
  });
}

initializeScrollReveals();

function initializeMobileBottomSheet() {
  const body = document.body;
  const sheet = document.querySelector("#siteSheet");
  const backdrop = document.querySelector("#sheetBackdrop");
  const launcher = document.querySelector("#sheetLauncher");
  const minimize = document.querySelector("#sheetMinimize");
  const browserButton = document.querySelector("#instagramBrowserLink");
  const browserHelp = document.querySelector("#instagramBrowserHelp");
  const mobileQuery = window.matchMedia("(max-width: 768px)");
  const isInstagram = /Instagram/i.test(navigator.userAgent);
  let isOpen = false;
  let dragStartY = null;
  const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  if (!sheet || !backdrop || !launcher || !minimize) return;
  const supportsInert = "inert" in sheet;

  function setSheetInert(isInert) {
    if (supportsInert) {
      sheet.inert = isInert;
      return;
    }
    sheet.querySelectorAll(focusableSelector).forEach((element) => {
      if (isInert) {
        if (!element.hasAttribute("data-sheet-tabindex")) {
          element.setAttribute("data-sheet-tabindex", element.getAttribute("tabindex") ?? "__none__");
        }
        element.setAttribute("tabindex", "-1");
      } else if (element.hasAttribute("data-sheet-tabindex")) {
        const originalTabindex = element.getAttribute("data-sheet-tabindex");
        element.removeAttribute("data-sheet-tabindex");
        if (originalTabindex === "__none__") element.removeAttribute("tabindex");
        else element.setAttribute("tabindex", originalTabindex);
      }
    });
  }

  function updateViewportHeight() {
    const viewportHeight = window.visualViewport?.height || window.innerHeight;
    document.documentElement.style.setProperty("--app-height", `${Math.round(viewportHeight)}px`);
  }

  function getFocusableElements() {
    return [...sheet.querySelectorAll(focusableSelector)]
      .filter((element) => element.getClientRects().length > 0 && !element.closest("[hidden]"));
  }

  function openSheet({ moveFocus = false } = {}) {
    if (!isInstagram || !mobileQuery.matches || isOpen) return;
    isOpen = true;
    setSheetInert(false);
    sheet.setAttribute("aria-hidden", "false");
    sheet.setAttribute("aria-modal", "true");
    minimize.setAttribute("aria-expanded", "true");
    sheet.classList.add("is-open");
    body.classList.add("sheet-is-open");
    backdrop.classList.add("is-visible");
    launcher.hidden = true;
    launcher.setAttribute("aria-expanded", "true");
    if (moveFocus) window.requestAnimationFrame(() => minimize.focus());
  }

  function closeSheet({ restoreFocus = true } = {}) {
    if (!isInstagram || !mobileQuery.matches || !isOpen) return;
    isOpen = false;
    sheet.classList.remove("is-open");
    sheet.setAttribute("aria-hidden", "true");
    sheet.removeAttribute("aria-modal");
    minimize.setAttribute("aria-expanded", "false");
    setSheetInert(true);
    body.classList.remove("sheet-is-open");
    backdrop.classList.remove("is-visible");
    launcher.hidden = false;
    launcher.setAttribute("aria-expanded", "false");
    if (restoreFocus) window.requestAnimationFrame(() => launcher.focus());
  }

  function enableMobileSheet() {
    if (!isInstagram || !mobileQuery.matches) return;
    body.classList.add("has-bottom-sheet");
    if (isInstagram) body.classList.add("is-instagram-browser");
    sheet.setAttribute("role", "dialog");
    sheet.setAttribute("aria-labelledby", "hero-title");
    setSheetInert(true);
    sheet.setAttribute("aria-hidden", "true");
    backdrop.hidden = false;
    launcher.hidden = true;
    if (browserButton && isInstagram) browserButton.hidden = false;
    updateViewportHeight();
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => openSheet()));
  }

  function disableMobileSheet() {
    isOpen = false;
    body.classList.remove("has-bottom-sheet", "sheet-is-open", "is-instagram-browser");
    sheet.classList.remove("is-open");
    sheet.removeAttribute("role");
    sheet.removeAttribute("aria-modal");
    sheet.removeAttribute("aria-hidden");
    sheet.removeAttribute("aria-labelledby");
    setSheetInert(false);
    minimize.setAttribute("aria-expanded", "false");
    backdrop.hidden = true;
    backdrop.classList.remove("is-visible");
    launcher.hidden = true;
    launcher.setAttribute("aria-expanded", "false");
    if (browserButton) browserButton.hidden = true;
    if (browserHelp) browserHelp.hidden = true;
  }

  launcher.addEventListener("click", () => openSheet({ moveFocus: true }));
  minimize.addEventListener("click", () => closeSheet());
  backdrop.addEventListener("click", () => closeSheet());

  minimize.addEventListener("pointerdown", (event) => {
    dragStartY = event.clientY;
    minimize.setPointerCapture?.(event.pointerId);
  });
  minimize.addEventListener("pointerup", (event) => {
    if (dragStartY !== null && event.clientY - dragStartY > 56) closeSheet();
    dragStartY = null;
  });
  minimize.addEventListener("pointercancel", () => { dragStartY = null; });

  document.addEventListener("keydown", (event) => {
    if (!isInstagram || !mobileQuery.matches || !isOpen) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeSheet();
      return;
    }
    if (event.key !== "Tab") return;

    const focusable = getFocusableElements();
    if (!focusable.length) {
      event.preventDefault();
      minimize.focus();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || !sheet.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !sheet.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  });

  browserButton?.addEventListener("click", () => {
    if (browserHelp) browserHelp.hidden = false;
    const pageUrl = window.location.href;
    if (/Android/i.test(navigator.userAgent) && /^https?:$/.test(window.location.protocol)) {
      const scheme = window.location.protocol.slice(0, -1);
      const destination = `${window.location.host}${window.location.pathname}${window.location.search}${window.location.hash}`;
      window.location.href = `intent://${destination}#Intent;scheme=${scheme};package=com.android.chrome;end`;
      return;
    }
    window.open(pageUrl, "_blank", "noopener,noreferrer");
  });

  const handleMediaChange = (event) => {
    if (event.matches && isInstagram) enableMobileSheet();
    else disableMobileSheet();
  };
  if (mobileQuery.addEventListener) mobileQuery.addEventListener("change", handleMediaChange);
  else mobileQuery.addListener(handleMediaChange);

  window.addEventListener("resize", updateViewportHeight, { passive: true });
  window.visualViewport?.addEventListener("resize", updateViewportHeight, { passive: true });

  if (mobileQuery.matches && isInstagram) enableMobileSheet();
  else disableMobileSheet();
}

initializeMobileBottomSheet();
