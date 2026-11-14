/* =========================================================
   CASAMENTO ANDRYELLY & MARCELO
   Interações do siteS
   ========================================================= */

// 1. MENU PARA CELULAR
// Abre/fecha a navegação e fecha o menu depois de escolher uma seção.
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    mainNav.classList.toggle("is-open", !isOpen);
    menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menu");
    });
  });
}

// 2. ANIMAÇÕES DE ENTRADA
// Os elementos com a classe .reveal aparecem suavemente quando entram na tela.
// Se o navegador não oferecer IntersectionObserver, todos ficam visíveis.
const revealElements = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target); // anima uma vez para evitar repetição constante
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

// 3. CONFIRMAÇÃO DE PRESENÇA PELO WHATSAPP

const WHATSAPP_NOIVOS = "5524992821244"; 

const telefoneConfigurado = /^55\d{10,11}$/.test(WHATSAPP_NOIVOS);

const rsvpButton = document.getElementById("whatsapp-rsvp");
if (rsvpButton) {
  const mensagem = "Olá, Andryelly e Marcelo! Gostaria de confirmar minha presença no casamento de vocês, em 26/12/2026.";
  if (telefoneConfigurado) {
    rsvpButton.href = `https://wa.me/${WHATSAPP_NOIVOS}?text=${encodeURIComponent(mensagem)}`;
  } else {
    rsvpButton.href = "#confirmacao";
    rsvpButton.addEventListener("click", (event) => {
      event.preventDefault();
      alert("O WhatsApp dos noivos ainda não foi configurado. Atualize WHATSAPP_NOIVOS no arquivo script.js.");
    });
  }
}

// 4. PRESENTES DA LUA DE MEL PELO WHATSAPP
// Cada botão monta uma mensagem com o nome e o valor da experiência escolhida.
const giftButtons = document.querySelectorAll(".gift-whatsapp");
giftButtons.forEach((button) => {
  const nomePresente = button.dataset.gift;
  const valorPresente = button.dataset.price;
  const mensagemPresente = `Olá, Andryelly e Marcelo! Gostaria de presentear vocês com: ${nomePresente} (${valorPresente}) para a lua de mel em Cancún. Como posso fazer a contribuição?`;

  if (telefoneConfigurado) {
    button.href = `https://wa.me/${WHATSAPP_NOIVOS}?text=${encodeURIComponent(mensagemPresente)}`;
  } else {
    button.href = "#presentes";
    button.addEventListener("click", (event) => {
      event.preventDefault();
      alert("O WhatsApp dos noivos ainda não foi configurado. Atualize WHATSAPP_NOIVOS no arquivo script.js.");
    });
  }
});

// 5. INSTAGRAM
// No final de index.html, Tem os perfis do insta dos noivos.
