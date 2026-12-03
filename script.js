/* ========== CONFIGURAÇÕES DE CAPTAÇÃO ========== 
   1. Substitua endpoint pela URL do webhook (ex.: n8n, Make, Formspree ou API própria).
   2. Configure privacyUrl para a URL pública da política de privacidade real da HOOP.
   3. Sem endpoint, o formulário fica em MODO DEMONSTRAÇÃO e não envia dados.
   4. Nunca coloque segredos/tokens privados neste JavaScript público.
*/
const CONFIG = {
  endpoint: "", // Ex.: 'https://seu-dominio.com/api/leads'
  privacyUrl: "", // Ex.: 'https://seudominio.com/politica-de-privacidade'
  instagramUrl: "https://www.instagram.com/hoopuniformes/",
};

/* ========== VITRINE INTERATIVA: edite produtos aqui ========== */
const carousel = document.getElementById("showcaseStage");
const PRODUCTS = [
  {
    title: "Camisetas.",
    description:
      "Vista sua marca com peças pensadas para equipes, eventos e ações promocionais.",
    image: carousel.dataset.imageCamisetas,
    alt: "Camiseta branca HOOP personalizada",
    interest: "Uniformes personalizados",
    color: "#ef7310",
  },
  {
    title: "Garrafas.",
    description:
      "Um brinde que vai junto para o trabalho, academia e eventos. Sua marca presente na rotina.",
    image: carousel.dataset.imageGarrafas,
    alt: "Garrafa azul personalizada HOOP",
    interest: "Brindes corporativos",
    color: "#c8e9f5",
  },
  {
    title: "Kits corporativos.",
    description:
      "Combine produtos diferentes em uma experiência de marca consistente.",
    image: carousel.dataset.imageKits,
    alt: "Kit de brindes e uniformes personalizados HOOP",
    interest: "Uniformes e brindes",
    color: "#e9e8f6",
  },
  {
    title: "Polos e moletons.",
    description:
      "Uniformes que combinam apresentação, praticidade e identidade visual.",
    image: carousel.dataset.imagePolos,
    alt: "Exemplos de polos e moletons no conjunto HOOP",
    interest: "Uniformes personalizados",
    color: "#d9e3f5",
  },
  {
    title: "Canecas e copos.",
    description:
      "Transforme pausas e encontros em oportunidades de ser lembrado.",
    image: carousel.dataset.imageCopos,
    alt: "Canecas e copos personalizados no conjunto HOOP",
    interest: "Brindes corporativos",
    color: "#ffe0c0",
  },
  {
    title: "Ecobags e papelaria.",
    description:
      "Peças úteis para ações promocionais, eventos e relacionamento com clientes.",
    image: carousel.dataset.imageEcobags,
    alt: "Ecobag e cadernos personalizados no conjunto HOOP",
    interest: "Brindes corporativos",
    color: "#eae0d2",
  },
];
const productImage = document.getElementById("showcaseImage"),
  productTitle = document.getElementById("showcaseTitle"),
  productDescription = document.getElementById("showcaseDescription"),
  productCounter = document.getElementById("showcaseCounter"),
  productCTA = document.getElementById("showcaseCTA"),
  productDots = document.getElementById("showcaseDots");
// Use a coleção como apoio enquanto uma nova imagem ainda não foi adicionada.
productImage.addEventListener("error", () => {
  const fallback = carousel.dataset.imageKits;
  if (productImage.getAttribute("src") !== fallback)
    productImage.src = fallback;
});
const showcaseScroll = document.getElementById("showcaseScroll");
const previewImage = document.getElementById("showcasePreviewImage");
const previewTitle = document.getElementById("showcasePreviewTitle");
const previewButton = document.getElementById("showcasePreview");
const scrollPresentation = window.matchMedia(
  "(min-height: 701px) and (prefers-reduced-motion: no-preference)",
);
previewImage.addEventListener("error", () => {
  const fallback = carousel.dataset.imageKits;
  if (previewImage.getAttribute("src") !== fallback)
    previewImage.src = fallback;
});
let productIndex = 0;
let carouselTimer;
PRODUCTS.forEach((product, index) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.setAttribute("aria-label", `Ver ${product.title}`);
  dot.addEventListener("click", () => showProduct(index));
  productDots.append(dot);
});
function showProduct(next, syncScroll = true) {
  productIndex = (next + PRODUCTS.length) % PRODUCTS.length;
  const product = PRODUCTS[productIndex];
  if (syncScroll && scrollPresentation.matches) {
    const top = window.scrollY + showcaseScroll.getBoundingClientRect().top;
    const distance = showcaseScroll.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: top + (productIndex / (PRODUCTS.length - 1)) * distance,
      behavior: "instant",
    });
  }
  clearTimeout(carouselTimer);
  productImage.classList.add("is-changing");
  carouselTimer = setTimeout(
    () => {
      productImage.src = product.image;
      productImage.alt = product.alt;
      productTitle.textContent = product.title;
      productDescription.textContent = product.description;
      productCounter.textContent = `${String(productIndex + 1).padStart(2, "0")} / ${String(PRODUCTS.length).padStart(2, "0")} — PERSONALIZAÇÕES`;
      carousel.style.setProperty("--product-color", product.color);
      const upcoming = PRODUCTS[(productIndex + 1) % PRODUCTS.length];
      previewImage.src = upcoming.image;
      previewTitle.textContent = upcoming.title;
      previewButton.setAttribute(
        "aria-label",
        `Ver próximo produto: ${upcoming.title}`,
      );
      productCTA.dataset.service = product.interest;
      [...productDots.children].forEach((dot, i) =>
        dot.setAttribute("aria-current", String(i === productIndex)),
      );
      productImage.classList.remove("is-changing");
    },
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 180,
  );
}
document
  .getElementById("showcasePrev")
  .addEventListener("click", () => showProduct(productIndex - 1));
document
  .getElementById("showcaseNext")
  .addEventListener("click", () => showProduct(productIndex + 1));
carousel.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") {
    e.preventDefault();
    showProduct(productIndex + 1);
  }
  if (e.key === "ArrowLeft") {
    e.preventDefault();
    showProduct(productIndex - 1);
  }
});
let swipeX = null;
carousel.addEventListener(
  "touchstart",
  (e) => {
    swipeX = e.changedTouches[0].clientX;
  },
  { passive: true },
);
carousel.addEventListener(
  "touchend",
  (e) => {
    if (swipeX === null) return;
    const d = e.changedTouches[0].clientX - swipeX;
    if (Math.abs(d) > 55) showProduct(productIndex + (d < 0 ? 1 : -1));
    swipeX = null;
  },
  { passive: true },
);
productCTA.addEventListener("click", () => {
  document.getElementById("interesse").value = productCTA.dataset.service;
});
previewButton.addEventListener("click", () => showProduct(productIndex + 1));
let scrollFrame = 0;
function updateProductFromScroll() {
  scrollFrame = 0;
  if (!scrollPresentation.matches) return;
  const rect = showcaseScroll.getBoundingClientRect();
  const distance = showcaseScroll.offsetHeight - window.innerHeight;
  if (distance <= 0) return;
  const progress = Math.max(0, Math.min(1, -rect.top / distance));
  const index = Math.round(progress * (PRODUCTS.length - 1));
  if (index !== productIndex) showProduct(index, false);
}
window.addEventListener(
  "scroll",
  () => {
    if (!scrollFrame)
      scrollFrame = requestAnimationFrame(updateProductFromScroll);
  },
  { passive: true },
);
window.addEventListener("resize", updateProductFromScroll);
scrollPresentation.addEventListener("change", updateProductFromScroll);
showProduct(0, false);
updateProductFromScroll();
/* MÉTRICAS REAIS: substitua null somente por números confirmados. */
const METRICS = { clientes: null, anos: null, projetos: null };
document.querySelectorAll("[data-metric]").forEach((el) => {
  const value = METRICS[el.dataset.metric];
  if (value !== null)
    el.textContent =
      new Intl.NumberFormat("pt-BR").format(value) +
      (el.dataset.metric === "anos" ? "" : "+");
});

document.getElementById("year").textContent = new Date().getFullYear();
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  }),
);
const observer =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 },
      )
    : null;
document
  .querySelectorAll(".reveal")
  .forEach((el) =>
    observer ? observer.observe(el) : el.classList.add("visible"),
  );
const interesse = document.getElementById("interesse");
document.querySelectorAll("[data-service]").forEach((el) =>
  el.addEventListener("click", () => {
    interesse.value = el.dataset.service;
  }),
);
const privacyLinks = [
  document.getElementById("privacyLink"),
  document.getElementById("footerPrivacy"),
];
if (CONFIG.privacyUrl) {
  privacyLinks.forEach((el) => {
    el.href = CONFIG.privacyUrl;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  });
} else {
  privacyLinks.forEach((el) =>
    el.addEventListener("click", (e) => {
      e.preventDefault();
      alert(
        "A política de privacidade será disponibilizada aqui antes da publicação do site.",
      );
    }),
  );
}
const form = document.getElementById("leadForm"),
  status = document.getElementById("formStatus"),
  submitBtn = document.getElementById("submitBtn");
function setStatus(message, type = "") {
  status.textContent = message;
  status.className = "form-status " + type;
}
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    setStatus("Confira os campos obrigatórios e aceite o contato.", "error");
    return;
  }
  const phoneDigits = document
    .getElementById("telefone")
    .value.replace(/\D/g, "");
  if (phoneDigits.length < 10 || phoneDigits.length > 13) {
    setStatus("Informe um telefone com DDD válido.", "error");
    document.getElementById("telefone").focus();
    return;
  }
  if (!CONFIG.privacyUrl) {
    setStatus(
      "Antes de publicar, configure a Política de Privacidade da empresa.",
      "error",
    );
    return;
  }
  if (!CONFIG.endpoint) {
    setStatus(
      "Modo demonstração: formulário validado. Configure o endpoint no código para receber os leads.",
      "error",
    );
    return;
  }
  const payload = {
    nome: document.getElementById("nome").value.trim(),
    telefone: document.getElementById("telefone").value.trim(),
    empresa: document.getElementById("empresa").value.trim(),
    interesse: document.getElementById("interesse").value,
    detalhes: document.getElementById("detalhes").value.trim(),
    consentimento: true,
    origem: "LP HOOP",
    enviadoEm: new Date().toISOString(),
  };
  submitBtn.disabled = true;
  submitBtn.textContent = "Enviando...";
  setStatus("");
  try {
    const response = await fetch(CONFIG.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error("Falha no envio");
    form.reset();
    setStatus(
      "Solicitação enviada! Nossa equipe entrará em contato.",
      "success",
    );
  } catch (error) {
    setStatus(
      "Não foi possível enviar agora. Tente novamente em instantes.",
      "error",
    );
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML =
      'Enviar solicitação <span aria-hidden="true">↗</span>';
  }
});

/* Feedbacks: configure as fotos nos atributos data-feedback-image do HTML. */
const feedbackDialog = document.getElementById("feedbackDialog");
const feedbackFullImage = document.getElementById("feedbackFullImage");
document.querySelectorAll("[data-feedback-image]").forEach((card) => {
  const source = card.dataset.feedbackImage.trim();
  if (!source) return;
  const photo = new Image();
  photo.alt = card.dataset.feedbackAlt;
  photo.decoding = "async";
  photo.addEventListener(
    "load",
    () => {
      card.querySelector(".feedback-placeholder").replaceWith(photo);
      card.disabled = false;
      card.setAttribute("aria-label", `Ampliar: ${photo.alt}`);
      card.setAttribute("aria-haspopup", "dialog");
    },
    { once: true },
  );
  photo.src = source;
  card.addEventListener("click", () => {
    feedbackFullImage.src = source;
    feedbackFullImage.alt = photo.alt;
    feedbackDialog.showModal();
  });
});
feedbackDialog.addEventListener("click", (event) => {
  if (event.target !== feedbackDialog) return;
  const bounds = feedbackDialog.getBoundingClientRect();
  if (
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom
  ) {
    feedbackDialog.close();
  }
});
