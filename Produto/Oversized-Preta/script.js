// Ampliar e diminuir logo do cabeçalho
window.addEventListener('scroll', function() {
  const header = document.getElementById('meu-header');
  
  if (window.scrollY > 150) {
    header.classList.add('rolado');
  } else {
    header.classList.remove('rolado');
  }
})

// Expandir menu da sacola
const btnCarrinho = document.getElementById('btn-carrinho')
const carrinhoSidebar = document.getElementById('carrinho-sidebar')
const fecharCarrinho = document.getElementById ('fechar-carrinho')

btnCarrinho.addEventListener('click', () => {
  carrinhoSidebar.classList.add('aberto')
})

fecharCarrinho.addEventListener('click', () => {
  carrinhoSidebar.classList.remove('aberto')
})

// Troca de Imagens

function mudarImagem(miniaturas) {
  const imgZoom = document.getElementById('img-zoom');

  if (imgZoom.src === miniaturas.src) return;

  let thumbs = document.querySelectorAll('.thumb');
  thumbs.forEach(t => t.classList.remove('active'));
  miniaturas.classList.add('active');

  imgZoom.classList.add('saindo');
  
  setTimeout(() => {
    imgZoom.src = miniaturas.src;
    imgZoom.classList.remove('saindo');
    imgZoom.classList.add('entrando');

    setTimeout(() => {
      imgZoom.classList.remove('entrando');
    }, 20);
  }, 250);
}

// Adicionar produtos ao carrinho

const botaoComprar = document.querySelector('.comprar');
const botaoAdicionar = document.querySelector('.icon-carrinho');

const areaProdutos = document.querySelector('.carrinho-produtos');
const totalCarrinho = document.querySelector('.carrinho-total strong')

let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

function adicionarCarrinho() {
  
  const nome = document.getElementById('nome-produto').innerText;

  const textPreco = document.getElementById('preco-produto').innerText;

  const preco = Number(
    textPreco
      .replace('R$', '')
      .replace(/\./g, '')
      .replace(',', '.')
      .trim()
  );

  const imagem = document.getElementById('img-zoom').src;

  // Verifica se o produto já existe no carrinho
  const produtoExistente = carrinho.find(produto => produto.nome === nome);

  if (produtoExistente) {

    // Se existir, aumenta a quantidade
    produtoExistente.quantidade++;

  } else {

    // Se não existir, adiciona um novo produto
    const produto = {
      nome: nome,
      preco: preco,
      imagem: imagem,
      quantidade: 1
    };

    carrinho.push(produto);

  }
  atualizarCarrinho();

  carrinhoSidebar.classList.add('aberto');
}

botaoComprar.addEventListener('click', adicionarCarrinho);
botaoAdicionar.addEventListener('click', adicionarCarrinho);

// Mostrar o produto no carrinho

function atualizarCarrinho() {
  
  areaProdutos.innerHTML = '';

  if (carrinho.length === 0) {
    
    areaProdutos.innerHTML = `
        <div class="carrinho-vazio">
            <p>Seu carrinho está vazio.</p>
        <div>
    `;
  }

  let total = 0;

  carrinho.forEach((produto, indice) => {

    total += produto.preco * produto.quantidade;

    areaProdutos.innerHTML += `
        <div class="item-carrinho">
            
            <img src="${produto.imagem}" alt="${produto.none}">
            
            <div class="info-carrinho">

                <h3>${produto.nome}</h3>

                <p style="margin-top: 8px;">R$ ${produto.preco.toFixed(2).replace('.', ',')}<p>

                <div class="quantidade">
                    <button onclick="alterarQuantidade(${indice}, -1)">-<button>

                    <span>${produto.quantidade}</span>

                    <button onclick="alterarQuantidade(${indice}, 1)">+</button>
                </div>

                <button onclick="removerProduto(${indice})">
                    Remover
                </button>

            </div>

        </div>
    `;
  });

  totalCarrinho.innerText = `R$ ${total.toFixed(2).replace('.',',')}`;

  localStorage.setItem('carrinho', JSON.stringify(carrinho));
}

// Botões de quantidade

function alterarQuantidade(indice, valor) {

  carrinho[indice].quantidade += valor;

  if (carrinho[indice].quantidade <= 0) {
    carrinho.splice(indice, 1);
  }

  atualizarCarrinho();

}

// Botão remover

window.removerProduto = function(indice) {

  carrinho.splice(indice, 1);

  atualizarCarrinho();

};

atualizarCarrinho();