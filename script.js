/* =========================================================
   CASAMENTO ANDRYELLY & MARCELO
   Interações do site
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
// No final de index.html, nos href="-" os perfis da Andryelly e do Marcelo.


// 6. CHAVE PIX 
// Abaixo a chave PIX real dos noivos - chave aleatória).
// Enquanto estiver com o texto de exemplo (PIX DOS NOIVOS), o botão informa que a chave ainda não foi configurada.
const PIX_COPIA_E_COLA = "a5d975f1-4931-41dd-b764-b8d67f51722b";

const pixDisplay = document.getElementById("pix-key-display");
const copyPixButton = document.getElementById("copy-pix-button");
const pixFeedback = document.getElementById("pix-feedback");
const pixConfigurado = PIX_COPIA_E_COLA.trim() !== "" &&
  PIX_COPIA_E_COLA !== "PIX DOS NOIVOS";

if (pixDisplay && copyPixButton) {
  if (pixConfigurado) {
    pixDisplay.textContent = PIX_COPIA_E_COLA;
  } else {
    copyPixButton.disabled = false;
  }

  copyPixButton.addEventListener("click", async () => {
    if (!pixConfigurado) {
      if (pixFeedback) pixFeedback.textContent = "A chave PIX será adicionada pelos noivos em breve.";
      return;
    }

    try {
      await navigator.clipboard.writeText(PIX_COPIA_E_COLA);
      if (pixFeedback) pixFeedback.textContent = "Chave PIX copiada! Agora é só colar no aplicativo do seu banco.";
    } catch (erro) {
      // Alternativa para navegadores que bloqueiam a Clipboard API.
      const campoTemporario = document.createElement("textarea");
      campoTemporario.value = PIX_COPIA_E_COLA;
      campoTemporario.setAttribute("readonly", "");
      campoTemporario.style.position = "absolute";
      campoTemporario.style.left = "-9999px";
      document.body.appendChild(campoTemporario);
      campoTemporario.select();
      const copiou = document.execCommand("copy");
      campoTemporario.remove();
      if (pixFeedback) {
        pixFeedback.textContent = copiou
          ? "Chave PIX copiada! Agora é só colar no aplicativo do seu banco."
          : "Não foi possível copiar automaticamente. Selecione e copie a chave acima.";
      }
    }
  });
}
