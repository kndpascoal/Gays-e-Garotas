// Baile Místico, versão de teste no design da Mirtilus (dono, 03/12). As informações são as mesmas do /evento/.

// Links de pagamento (Mercado Pago, só para os ingressos do evento). Vazio ('') = o botão mostra "Em breve".
const LINK_PIX = 'https://mpago.li/2nY2zYL';      // R$ 240
const LINK_CARTAO = 'https://mpago.la/22gDmAh';   // R$ 265 em até 3x

const CONFIG = {
  inicio: '2026-12-12T14:00:00-03:00',
  // sem horário (dono, 03/12): o que vamos viver no evento
  programacao: [
    { titulo: 'Rodas de conversa', temas: ['Saúde mental', 'Empreendedorismo', 'Finanças', 'Marketing de influência', 'LinkedIn', 'TikTok', 'Instagram'] },
    { titulo: 'Dinâmicas surpresa para você fazer novas conexões e negócios' },
    { titulo: 'Open food' }
  ],
  experiencias: [
    { foto: '/img/experiencia/comunidade.jpg', titulo: 'Comunidade', texto: 'Um ambiente acolhedor e livre de preconceitos, feito por nós e para nós.' },
    { foto: '/img/experiencia/workshops.jpg', titulo: 'Dinâmicas', texto: 'Troque ideias e experiências com pessoas e especialistas de diversas áreas em dinâmicas de conexão.' },
    { foto: '/img/experiencia/conexoes.jpg', titulo: 'Conexões', texto: 'Faça networking com criadores e profissionais de nichos diversos.' },
    { foto: '/img/experiencia/experiencias.jpg', titulo: 'Experiências', texto: 'Ativações exclusivas das marcas parceiras.' }
  ],
  ambientes: [
    { nome: 'Luminária de cristal no balcão do Onze Onze House, com o palco ao fundo', foto: '/img/espaços/onze1.jpg' },
    { nome: 'Bar do Onze Onze House com luz vermelha no balcão', foto: '/img/espaços/onze2.jpg' },
    { nome: 'Escada iluminada em roxo e vermelho', foto: '/img/espaços/onze3.jpg' },
    { nome: 'Salão com mesas e luminárias', foto: '/img/espaços/onze4.jpg' }
  ],
  ingresso: {
    nome: 'Ingresso Baile Místico',
    pix: 'R$ 240',
    cartao: 'R$ 265',
    beneficios: [
      'Acesso completo às 8 horas de evento',
      'Open food incluído',
      'Pix com 9% de desconto ou cartão em até 3x sem juros'
    ]
  },
  depoimentos: [
    { autor: 'Carolina Queiroz', cargo: 'Videomaker', foto: '/img/feedbacks/carolina.jpeg', texto: 'Eu já fui em tanto evento grande e esse foi o que tive mais insights que realmente fizeram diferença, sabe?' },
    { autor: 'Gunther', cargo: 'Publicitário e Diretor Criativo', foto: '/img/feedbacks/gunther.jpeg', texto: 'Eles arrasam demais! Foi um dos melhores encontros que já participei. O Julio entrega muito! Vale demais fazer parte!' },
    { autor: 'Dr. Matheus Willin', cargo: 'Biomédico', foto: '/img/feedbacks/matheus.jpeg', texto: 'Você não imagina o quanto esse evento me incentivou e o quanto as conversas e as trocas enriqueceram a minha visão. Voltei para casa com a mente fervilhando de ideias e muito motivado.' },
    { autor: 'Eloá Sgrignoli', cargo: 'Estrategista de Vendas', foto: '/img/feedbacks/eloa.jpeg', texto: 'Fechei dois contratos logo na primeira edição do Gays e Garotas. É um público diverso e pronto para fazer conexões que realmente vão além do dia do evento.' }
  ],
  edicoes: [
    { foto: '/img/eventos/quarta-edicao.JPEG', titulo: '4ª edição', tag: 'Nossa história' },
    { foto: '/img/eventos/terceira-edicao.JPEG', titulo: '3ª edição', tag: 'Crescimento do Hub' },
    { foto: '/img/eventos/segunda-edicao.JPEG', titulo: '2ª edição', tag: 'Mudança para Hub' },
    { foto: '/img/eventos/primeira-edicao.JPEG', titulo: '1ª edição', tag: 'Quando éramos G&G do MKT' }
  ],
  faq: [
    ['Posso entrar e sair do evento?', 'Sim. A circulação é livre: você pode entrar e sair do espaço quando quiser, durante todo o evento.'],
    ['O evento é apenas para criadores de conteúdo?', 'Não. O Gays e Garotas Hub é o ponto de encontro de empreendedores, criadores e profissionais LGBTQIAPN+ que querem ampliar a rede de contatos, fechar parcerias e trocar experiências.'],
    ['Onde comprar o ingresso?', 'Aqui no site, na seção Ingressos: no Pix por R$ 240 ou no cartão por R$ 265, em até 3x sem juros. O pagamento é feito pelo Mercado Pago.'],
    ['Qual é o horário e a duração?', 'O evento começa às 14h e dura 8 horas. O encerramento está previsto para as 22h.']
  ]
};

const $ = id => document.getElementById(id);
const icone = (nome, classe = '') => `<svg class="ic ${classe}"><use href="#i-${nome}"/></svg>`;

// ---------- Contagem regressiva ----------
(function contagem() {
  const alvo = new Date(CONFIG.inicio).getTime();
  const campos = ['cd-dias', 'cd-horas', 'cd-min', 'cd-seg'].map($);
  const tick = () => {
    const d = Math.max(0, alvo - Date.now());
    const v = [d / 864e5, (d % 864e5) / 36e5, (d % 36e5) / 6e4, (d % 6e4) / 1e3];
    v.forEach((n, i) => {
      const t = String(Math.floor(n)).padStart(2, '0');
      if (campos[i].textContent !== t) campos[i].textContent = t;
    });
  };
  tick();
  setInterval(tick, 1000);
})();

// ---------- Conteúdo ----------
$('agenda').innerHTML = CONFIG.programacao
  .map(p => `<li class="surge"><span class="agenda-marca"><svg class="ic"><use href="#i-check"/></svg></span><div><strong>${p.titulo}</strong>${p.temas ? `<ul class="temas">${p.temas.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}</div></li>`).join('');

$('experiencias').innerHTML = CONFIG.experiencias.map(e => `
  <article class="cartao exp surge">
    <img src="${e.foto}" alt="" loading="lazy" decoding="async">
    <h3>${e.titulo}</h3>
    <p>${e.texto}</p>
  </article>`).join('');

$('ambientes').innerHTML = CONFIG.ambientes.map(a => `
  <div class="foto surge"><img src="${a.foto}" alt="${a.nome}" loading="lazy" decoding="async"></div>`).join('');

(function ingresso() {
  const t = CONFIG.ingresso;
  const botao = (link, texto) => link
    ? `<a href="${link}" target="_blank" rel="noopener noreferrer" class="pilula azul">${texto}</a>`
    : `<a class="pilula azul" aria-disabled="true">Em breve</a>`;
  $('ingresso').innerHTML = `
    <div class="cartao ingresso surge">
      <div class="ingresso-topo">
        <span class="icone-fundo">${icone('ticket')}</span>
        <div><h3>${t.nome}</h3><p>12 de dezembro, das 14h às 22h</p></div>
      </div>
      <div class="opcoes">
        <div class="opcao">
          <div class="opcao-info">
            <span class="opcao-nome"><span class="pix-nome">${icone('pix')}Pix</span><span class="selo">9% de desconto</span></span>
            <div class="preco verde">${t.pix}</div>
          </div>
          ${botao(LINK_PIX, 'Comprar no Pix')}
        </div>
        <div class="opcao">
          <div class="opcao-info">
            <span class="opcao-nome">Cartão de crédito</span>
            <div class="preco">${t.cartao}<small>em até 3x sem juros</small></div>
          </div>
          ${botao(LINK_CARTAO, 'Comprar no cartão')}
        </div>
      </div>
      <ul class="beneficios">${t.beneficios.map(b => `<li>${icone('check')}<span>${b}</span></li>`).join('')}</ul>
      <p class="ingresso-aviso">O pagamento é feito pelo Mercado Pago, em uma página segura.</p>
    </div>`;
})();

$('depoimentos').innerHTML = CONFIG.depoimentos.map(d => `
  <figure class="cartao depo surge">
    <blockquote>“${d.texto}”</blockquote>
    <figcaption>
      <img src="${d.foto}" alt="" loading="lazy" decoding="async">
      <div><strong>${d.autor}</strong><small>${d.cargo}</small></div>
    </figcaption>
  </figure>`).join('');

$('edicoesLista').innerHTML = CONFIG.edicoes.map(e => `
  <figure class="edicao surge">
    <img src="${e.foto}" alt="${e.titulo} do Gays e Garotas Hub" loading="lazy" decoding="async">
    <figcaption><small>${e.tag}</small><strong>${e.titulo}</strong></figcaption>
  </figure>`).join('');

// Perguntas: details nativo, com a altura animada ao abrir e fechar
$('faq').innerHTML = CONFIG.faq.map(([p, r]) => `
  <details class="faq-item">
    <summary>${p}${icone('chev')}</summary>
    <div class="faq-resposta"><p>${r}</p></div>
  </details>`).join('');
document.querySelectorAll('.faq-item').forEach(item => {
  const resp = item.querySelector('.faq-resposta');
  item.querySelector('summary').addEventListener('click', e => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault();
    if (item.open) {
      resp.style.height = resp.scrollHeight + 'px';
      requestAnimationFrame(() => { resp.style.height = '0px'; });
      resp.addEventListener('transitionend', () => { item.open = false; resp.style.height = ''; }, { once: true });
    } else {
      item.open = true;
      const h = resp.scrollHeight;
      resp.style.height = '0px';
      requestAnimationFrame(() => { resp.style.height = h + 'px'; });
      resp.addEventListener('transitionend', () => { resp.style.height = ''; }, { once: true });
    }
  });
});

// ---------- Empreenda LGBT+: as fotos dissolvem uma na outra ----------
(function empreenda() {
  const fotos = [...document.querySelectorAll('#empreendaFotos img')];
  const pontos = $('empreendaPontos');
  let atual = 0, timer;
  pontos.innerHTML = fotos.map((_, i) => `<button type="button" aria-label="Foto ${i + 1} de ${fotos.length}"${i ? '' : ' class="ativo"'}></button>`).join('');
  const botoes = [...pontos.children];
  const mostra = i => {
    fotos[atual].classList.remove('ativa'); botoes[atual].classList.remove('ativo');
    atual = (i + fotos.length) % fotos.length;
    fotos[atual].classList.add('ativa'); botoes[atual].classList.add('ativo');
  };
  const roda = () => { clearInterval(timer); timer = setInterval(() => mostra(atual + 1), 4500); };
  botoes.forEach((b, i) => b.addEventListener('click', () => { mostra(i); roda(); }));
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) roda();
})();

// ---------- Vídeo do Luize Talks: só carrega o YouTube ao tocar ----------
$('videoLuize').addEventListener('click', function () {
  this.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${this.dataset.id}?autoplay=1" title="Entrevista no Luize Talks" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
}, { once: true });

// ---------- Menu do celular ----------
(function menu() {
  const botao = $('menuBotao'), lista = $('menuLista');
  const fecha = () => { lista.hidden = true; botao.setAttribute('aria-expanded', 'false'); botao.innerHTML = icone('menu'); };
  botao.addEventListener('click', e => {
    e.stopPropagation();
    if (!lista.hidden) return fecha();
    lista.hidden = false; botao.setAttribute('aria-expanded', 'true'); botao.innerHTML = icone('close');
  });
  lista.addEventListener('click', e => { if (e.target.closest('a')) fecha(); });
  document.addEventListener('click', e => { if (!lista.hidden && !lista.contains(e.target)) fecha(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lista.hidden) { fecha(); botao.focus(); } });
})();

// ---------- Topo, barra de compra e voltar ao topo ----------
(function rolagem() {
  const topo = $('topo'), barra = $('barraCompra'), voltar = $('voltarTopo');
  const abertura = $('inicio'), ingressos = $('ingressos');
  // A barra some na parte dos ingressos (o cartão já está na tela) e no rodapé (para não cobrir os links)
  const vendo = new Set();
  const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? vendo.add(e.target) : vendo.delete(e.target)); atualiza(); }, { threshold: 0.05 });
  io.observe(ingressos); io.observe($('rodape'));
  function atualiza() {
    const y = scrollY;
    topo.classList.toggle('rolou', y > 8);
    const passou = y > abertura.offsetHeight * 0.7;
    const mostra = passou && vendo.size === 0;
    barra.classList.toggle('mostra', mostra);
    barra.setAttribute('aria-hidden', String(!mostra));
    barra.querySelector('a').tabIndex = mostra ? 0 : -1;
    voltar.classList.toggle('mostra', passou);
  }
  addEventListener('scroll', atualiza, { passive: true });
  atualiza();
})();

// ---------- Entrada suave: cada bloco aparece uma vez ao chegar na tela ----------
(function surge() {
  document.querySelectorAll('.secao h2, .secao .rotulo, .secao .intro, .endereco, .empreenda, .cartao.texto, .subtitulo')
    .forEach(el => el.classList.add('surge'));
  const io = new IntersectionObserver(entradas => entradas.forEach(e => {
    if (!e.isIntersecting) return;
    if (e.target.classList.contains('faixa')) [...e.target.children].forEach(c => c.classList.add('visivel'));
    e.target.classList.add('visivel');
    io.unobserve(e.target);
  }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.surge').forEach(el => {
    const irmaos = [...el.parentElement.children].filter(c => c.classList.contains('surge'));
    const i = irmaos.indexOf(el);
    if (irmaos.length > 2 && i > 0) el.style.transitionDelay = `${Math.min(i, 7) * 0.05}s`;
    // Nas faixas que passam para o lado, os cartões fora da tela aparecem junto com o primeiro
    // (acender cartão durante o arrasto fazia o Safari do iPhone voltar para o primeiro).
    if (el.parentElement.classList.contains('faixa')) io.observe(el.parentElement);
    else io.observe(el);
  });
})();
