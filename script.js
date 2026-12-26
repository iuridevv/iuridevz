// Verifica se a pessoa pediu menos animações no sistema
const menosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ===== 1. TEMA CLARO / ESCURO =====
const raiz = document.documentElement;
const botaoTema = document.getElementById("botao-tema");

function aplicarTema(tema) {
  raiz.dataset.tema = tema;
  botaoTema.textContent = tema === "claro" ? "🌙 Escuro" : "☀️ Claro";
}

let temaSalvo = "escuro";
try { temaSalvo = localStorage.getItem("tema") || "escuro"; } catch (e) {}
aplicarTema(temaSalvo);

botaoTema.addEventListener("click", () => {
  const novo = raiz.dataset.tema === "claro" ? "escuro" : "claro";
  aplicarTema(novo);
  try { localStorage.setItem("tema", novo); } catch (e) {}
});

// ===== 2. EFEITO DE DIGITAÇÃO =====
const alvo = document.getElementById("digitando");
const frase = alvo.textContent;

if (!menosMovimento) {
  let posicao = 0;
  function digitar() {
    alvo.textContent = frase.slice(0, posicao);
    posicao++;
    if (posicao <= frase.length) setTimeout(digitar, 50);
  }
  digitar();
}

// ===== 3. APARECER AO ROLAR (E ANIMAR AS BARRAS) =====
if (!menosMovimento && "IntersectionObserver" in window) {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.remove("oculto");
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".revelar").forEach((secao) => {
    secao.classList.add("oculto");
    observador.observe(secao);
  });
}

// ===== 4. ANO AUTOMÁTICO NO RODAPÉ =====
const anoEl = document.getElementById("ano");
if (anoEl) anoEl.textContent = new Date().getFullYear();