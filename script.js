// Substitua pelo número de WhatsApp da papelaria (com DDI 55 e DDD)
const telefoneWhatsApp = "5542999999999";

const produtos = [
  { nome: "Kit Canetas Gel Pastel (6 cores)", categoria: "escrita", preco: "R$ 24,90", icone: "🖊️" },
  { nome: "Caderno Inteligente Discos A5", categoria: "cadernos", preco: "R$ 69,90", icone: "📓" },
  { nome: "Marca-Texto Tons Pastel", categoria: "escrita", preco: "R$ 18,50", icone: "🖍️" },
  { nome: "Organizador de Mesa Acrílico", categoria: "escritorio", preco: "R$ 45,00", icone: "🗂️" },
  { nome: "Bloco de Notas Adesivas (Post-it)", categoria: "escritorio", preco: "R$ 12,90", icone: "🗒️" },
  { nome: "Planner Anual Sem Data", categoria: "cadernos", preco: "R$ 54,90", icone: "📅" }
];

function renderizarProdutos(filtro = 'todos') {
  const container = document.getElementById('lista-produtos');
  container.innerHTML = '';

  const filtrados = filtro === 'todos' 
    ? produtos 
    : produtos.filter(p => p.categoria === filtro);

  filtrados.forEach(produto => {
    const mensagem = encodeURIComponent(`Olá! Gostaria de encomendar o item: ${produto.nome} (${produto.preco}).`);
    const linkWhats = `https://wa.me{telefoneWhatsApp}?text=${mensagem}`;

    container.innerHTML += `
      <div class="card">
        <div>
          <div class="icone-produto">${produto.icone}</div>
          <span class="categoria-tag">${produto.categoria}</span>
          <h3>${produto.nome}</h3>
          <p class="preco">${produto.preco}</p>
        </div>
        <a href="${linkWhats}" target="_blank" class="btn-comprar">Pedir no WhatsApp</a>
      </div>
    `;
  });
}

function filtrar(categoria, botao) {
  document.querySelectorAll('nav button').forEach(btn => btn.classList.remove('ativo'));
  botao.classList.add('ativo');
  renderizarProdutos(categoria);
}

renderizarProdutos();
