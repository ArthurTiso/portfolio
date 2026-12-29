const raiz = document.documentElement;
const todos = (seletor) => [...document.querySelectorAll(seletor)];
const marcar = (botoes, ativo) =>
  botoes.forEach((b) => b.setAttribute('aria-pressed', b === ativo));

// Tema: Mata é o padrão; a escolha do visitante fica salva no navegador
const botoesTema = todos('button[data-tema]');
function usarTema(tema) {
  raiz.dataset.tema = tema;
  marcar(botoesTema, botoesTema.find((b) => b.dataset.tema === tema));
}
let salvo = null;
try { salvo = localStorage.getItem('tema'); } catch {}
usarTema(salvo === 'mar' ? 'mar' : 'mata');
botoesTema.forEach((b) => b.addEventListener('click', () => {
  usarTema(b.dataset.tema);
  try { localStorage.setItem('tema', b.dataset.tema); } catch {}
}));

// Filtro de projetos por tipo
const filtros = todos('[data-f]');
filtros.forEach((b) => b.addEventListener('click', () => {
  marcar(filtros, b);
  todos('.post').forEach((p) => {
    p.hidden = b.dataset.f !== '' && !p.dataset.t.split(' ').includes(b.dataset.f);
  });
}));

// Relógio da barra
const hora = document.querySelector('.hora');
const atualizar = () => {
  hora.textContent = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
};
atualizar();
setInterval(atualizar, 20000);
