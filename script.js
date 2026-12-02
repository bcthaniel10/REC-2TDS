// Troque pelo WhatsApp real da loja (55 + DDD + Número)
const telefoneWhatsApp = "5542999999999";

const produtos = [
  {
    id: 1,
    nome: "Planner Anual Minimalista",
    categoria: "cadernos",
    preco: 68.90,
    destaque: "Mais Vendido",
    descricao: "Capa dura com toque aveludado, visão semanal e 12 divisórias.",
    imagem: "https://unsplash.com"
  },
  {
    id: 2,
    nome: "Kit Canetas Gel Tons Pastel",
    categoria: "escrita",
    preco: 29.90,
    destaque: "Novidade",
    descricao: "Estojo com 6 canetas ponta fina 0.5mm de secagem rápida.",
    imagem: "https://unsplash.com"
  },
  {
    id: 3,
    nome: "Caderno Inteligente Terracota",
    categoria: "cadernos",
    preco: 84.90,
    destaque: "",
    descricao: "Sistema de discos reposicionáveis com 80 folhas pautadas 90g.",
    imagem: "https://unsplash.com"
  },
  {
    id: 4,
    nome: "Organizador de Mesa Madeira",
    categoria: "organizacao",
    preco: 59.00,
    destaque: "Exclusivo",
    descricao: "Porta-canetas e suporte para blocos de notas em pinus natural.",
    imagem: "https://unsplash.com"
  },
  {
    id: 5,
    nome: "Conjunto Lápis Grafite Aesthetic",
    categoria: "escrita",
    preco: 19.50,
    destaque: "",
    descricao: "Kit com 4 lápis HB com borracha na ponta e frases inspiradoras.",
    imagem: "https://unsplash.com"
  },
  {
    id: 6,
    nome: "Kit Washi Tapes Botânicas",
    categoria: "organizacao",
    preco: 34.90,
    destaque: "Promoção",
    descricao: "5 rolos de fitas decorativas em papel arroz para bullet journal.",
    imagem: "https://unsplash.com"
  }
];

let sacola = [];
let categoriaAtual = "todos";

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function renderizarProdutos(lista) {
  const container = document.getElementById("lista-produtos");
  container.innerHTML = "";

  if (lista.length === 0) {
    container.innerHTML = "<p>Nenhum produto encontrado com esse termo.</p>";
    return;
  }

  lista.forEach(prod => {
    const tagHTML = prod.destaque ? `<span class="tag-destaque">${prod.destaque}</span>` : "";

    container.innerHTML += `
      <div class="card">
        <div class="card-img-wrapper">
          ${tagHTML}
          <img src="${prod.imagem}" alt="${prod.nome}">
        </div>
        <div class="card-body">
          <div>
            <span class="card-cat">${prod.categoria}</span>
            <h3>${prod.nome}</h3>
            <p class="card-desc">${prod.descricao}</p>
          </div>
          <div class="card-footer">
            <span class="preco">${formatarMoeda(prod.preco)}</span>
            <button class="btn-add" onclick="adicionarSacola(${prod.id})">+ Adicionar</button>
          </div>
        </div>
      </div>
    `;
  });
}

function filtrar(categoria, botao) {
  categoriaAtual = categoria;
  document.querySelectorAll(".filtro-btn").forEach(btn => btn.classList.remove("ativo"));
  botao.classList.add("ativo");
  buscarProdutos();
}

function buscarProdutos() {
  const termo = document.getElementById("campo-busca").value.toLowerCase();
  const filtrados = produtos.filter(p => {
    const bateCategoria = categoriaAtual === "todos" || p.categoria === categoriaAtual;
    const bateTexto = p.nome.toLowerCase().includes(termo) || p.descricao.toLowerCase().includes(termo);
    return bateCategoria && bateTexto;
  });
  renderizarProdutos(filtrados);
}

function adicionarSacola(id) {
  const item = produtos.find(p => p.id === id);
  sacola.push(item);
  atualizarSacola();
  abrirCarrinho();
}

function removerSacola(index) {
  sacola.splice(index, 1);
  atualizarSacola();
}

function atualizarSacola() {
  const container = document.getElementById("carrinho-itens");
  const contador = document.getElementById("contador-carrinho");
  const totalEl = document.getElementById("carrinho-total");

  contador.innerText = sacola.length;

  if (sacola.length === 0) {
    container.innerHTML = '<p class="carrinho-vazio">Sua sacola está vazia no momento.</p>';
    totalEl.innerText = "R$ 0,00";
    return;
  }

  let total = 0;
  container.innerHTML = "";

  sacola.forEach((item, index) => {
    total += item.preco;
    container.innerHTML += `
      <div class="item-sacola">
        <div class="item-info">
          <h4>${item.nome}</h4>
          <span>${formatarMoeda(item.preco)}</span>
        </div>
        <button class="btn-remover" onclick="removerSacola(${index})">Remover</button>
      </div>
    `;
  });

  totalEl.innerText = formatarMoeda(total);
}

function abrirCarrinho() {
  document.getElementById("carrinho-drawer").classList.add("aberto");
  document.getElementById("overlay").classList.add("ativo");
}

function fecharCarrinho() {
  document.getElementById("carrinho-drawer").classList.remove("aberto");
  document.getElementById("overlay").classList.remove("ativo");
}

function finalizarWhatsApp() {
  if (sacola.length === 0) {
    alert("Adicione pelo menos um produto na sacola antes de finalizar!");
    return;
  }

  let texto = "Olá! Gostaria de fazer o seguinte pedido na *Ateliê Papel & Cor*:%0A%0A";
  let total = 0;

  sacola.forEach(item => {
    texto += `• ${item.nome} - ${formatarMoeda(item.preco)}%0A`;
    total += item.preco;
  });

  texto += `%0A*Total:* ${formatarMoeda(total)}`;
  window.open(`https://wa.me{telefoneWhatsApp}?text=${texto}`, "_blank");
}

renderizarProdutos(produtos);
