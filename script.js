const t = (s) => [...document.querySelectorAll(s)];
const marcar = (l, b) => l.forEach((x) => x.setAttribute("aria-pressed", x === b));
const hb = t("[data-h]");
const usar = (h) => {
  document.documentElement.dataset.hora = h;
  marcar(
    hb,
    hb.find((b) => b.dataset.h === h),
  );
};
let salvo = null;
try {
  salvo = localStorage.getItem("hora");
} catch {}
usar(salvo === "noite" ? "noite" : "dia");
hb.forEach((b) =>
  b.addEventListener("click", () => {
    usar(b.dataset.h);
    try {
      localStorage.setItem("hora", b.dataset.h);
    } catch {}
  }),
);
const fb = t("[data-f]");
fb.forEach((b) =>
  b.addEventListener("click", () => {
    marcar(fb, b);
    t(".post").forEach((p) => {
      p.hidden = b.dataset.f !== "" && !p.dataset.t.split(" ").includes(b.dataset.f);
    });
  }),
);
const sec = t(".s");
const onde = () => {
  let i = 0;
  sec.forEach((s, k) => {
    if (s.getBoundingClientRect().top < innerHeight * 0.45) i = k;
  });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) i = sec.length - 1;
  t(".trilha a,.nav a").forEach((a) =>
    a.getAttribute("href") === "#" + sec[i].id
      ? a.setAttribute("aria-current", "true")
      : a.removeAttribute("aria-current"),
  );
};
addEventListener("scroll", onde, { passive: true });
onde();
// Idioma: o HTML está em português; en.js guarda as traduções.
// Ordem: ?lang= no endereço, última escolha do visitante, idioma do navegador.
let ingles = false;
const limpo = (x) => x.replace(/\s+/g, " ").trim(),
  alvos = [];
const passeio = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (passeio.nextNode()) {
  const n = passeio.currentNode,
    k = limpo(n.data);
  if (EN[k]) {
    const pt = n.data;
    alvos.push((v) => {
      n.data = v ? pt.replace(/\S[\s\S]*\S|\S/, () => EN[k]) : pt;
    });
  }
}
const traduz = (x) =>
  EN[x] ||
  x
    .replace(/^Ampliar: (.*)$/, (_, y) => "Enlarge: " + (EN[y] || y))
    .replace(/^Imagens de (.*)$/, (_, y) => "Images of " + (EN[y] || y));
t("[aria-label],[alt],[data-leg],meta[name=description]").forEach((e) =>
  ["aria-label", "alt", "data-leg", "content"].forEach((a) => {
    const pt = e.getAttribute(a);
    if (!pt || e.matches(".lingua")) return;
    const en = traduz(limpo(pt));
    if (en !== pt) alvos.push((v) => e.setAttribute(a, v ? en : pt));
  }),
);
const tituloPt = document.title,
  botao = document.querySelector(".lingua");
const idioma = (v) => {
  ingles = v;
  alvos.forEach((f) => f(v));
  document.documentElement.lang = v ? "en" : "pt-BR";
  document.title = v ? EN[tituloPt] : tituloPt;
  botao.textContent = v ? "PT" : "EN";
  botao.lang = v ? "pt-BR" : "en";
  botao.setAttribute("aria-label", v ? "Ver em português" : "View in English");
  dispatchEvent(new Event("idioma"));
};
botao.addEventListener("click", () => {
  idioma(!ingles);
  try {
    localStorage.setItem("idioma", ingles ? "en" : "pt");
  } catch {}
});
const h = document.querySelector(".hora"),
  r = () =>
    (h.textContent = new Date().toLocaleTimeString(ingles ? "en-US" : "pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    }));
r();
setInterval(r, 2e4);

// Carrossel de cada projeto: setas, teclado, toque e ampliação
const zoom = document.querySelector(".zoom"),
  calmo = matchMedia("(prefers-reduced-motion:reduce)");
t(".gal").forEach((g) => {
  const fita = g.querySelector(".fita"),
    fotos = [...g.querySelectorAll(".foto")],
    bt = [...g.querySelectorAll(".ctrl button")];
  let i = 0;
  const mostrar = () => {
    g.querySelector(".num").textContent = `${i + 1}/${fotos.length}`;
    g.querySelector(".leg").textContent = fotos[i].dataset.leg;
    bt[0].disabled = i === 0;
    bt[1].disabled = i === fotos.length - 1;
    fotos.forEach((f, k) => {
      f.tabIndex = k === i ? 0 : -1;
    });
  };
  const ir = (n) => {
    n = Math.max(0, Math.min(fotos.length - 1, n));
    fita.scrollTo({ left: n * fita.clientWidth, behavior: calmo.matches ? "auto" : "smooth" });
  };
  fita.addEventListener(
    "scroll",
    () => {
      const n = Math.round(fita.scrollLeft / fita.clientWidth);
      if (n !== i) {
        i = n;
        mostrar();
      }
    },
    { passive: true },
  );
  bt.forEach((b) => b.addEventListener("click", () => ir(i + Number(b.dataset.d))));
  fita.addEventListener("keydown", (e) => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (d) {
      e.preventDefault();
      ir(i + d);
    }
  });
  fotos.forEach((f) =>
    f.addEventListener("click", () => {
      const m = f.querySelector("img");
      zoom.querySelector("img").src = m.src;
      zoom.querySelector("img").alt = m.alt;
      zoom.querySelector("span").textContent = f.dataset.leg;
      zoom.showModal();
    }),
  );
  mostrar();
  addEventListener("idioma", mostrar);
});
zoom.addEventListener("click", (e) => {
  if (e.target === zoom) zoom.close();
});

addEventListener("idioma", r);
let guardado = null;
try {
  guardado = localStorage.getItem("idioma");
} catch {}
const pedido = new URLSearchParams(location.search).get("lang") || guardado || navigator.language || "pt";
if (!pedido.toLowerCase().startsWith("pt")) idioma(true);
