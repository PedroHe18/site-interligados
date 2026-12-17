
// ======================================
//       SISTEMA DO CARRINHO
// ======================================

// Recuperar produtos salvos
let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];


// Elementos do carrinho
const btnCarrinho = document.getElementById('btn-carrinho');
const carrinhoSidebar = document.getElementById('carrinho-sidebar');
const fecharCarrinho = document.getElementById('fechar-carrinho');

const areaProdutos = document.querySelector('.carrinho-produtos');
const totalCarrinho = document.querySelector('.carrinho-total strong');


// ======================================
//       ABRIR E FECHAR CARRINHO
// ======================================

btnCarrinho?.addEventListener('click', () => {
    carrinhoSidebar?.classList.add('aberto');
});

fecharCarrinho?.addEventListener('click', () => {
    carrinhoSidebar?.classList.remove('aberto');
});


// ======================================
//       ADICIONAR PRODUTOS
// ======================================

function adicionarCarrinho() {

    const nomeElemento = document.querySelector('.nome-produto');
    const precoElemento = document.querySelector('.valor');
    const imagemElemento = document.querySelector('#img-zoom');

    if (!nomeElemento || !precoElemento || !imagemElemento) {
        return;
    }

    const nome = nomeElemento.innerText.trim();

    const textoPreco = precoElemento.innerText;

    const preco = Number(
        textoPreco
            .replace('R$', '')
            .replace(/\./g, '')
            .replace(',', '.')
            .trim()
    );

    const artigo = nomeElemento.closest('article');
    const imagem = artigo.dataset.imagemCarrinho;

    // Capturar tamanho, se houver seleção na página
    const seletorTamanho = document.getElementById('tamanho-produto');

    const tamanho = seletorTamanho ? seletorTamanho.value : 'Único';

    // Exigir escolha de tamanho quando houver seletor
    if (seletorTamanho && tamanho === '') {
        alert('Por favor, selecione um tamanho.');
        return;
    }

    const idProduto = artigo?.dataset.produtoId || nome;

    // Identificar produto + tamanho
    const id = `${idProduto}-${tamanho}`;


    if (!Number.isFinite(preco)) {
        console.error('Preço inválido:', textoPreco);
        return;
    }

    // Verificar se o produto já existe
    const produtoExistente = carrinho.find(
        produto => produto.id === id
    );

    if (produtoExistente) {

        produtoExistente.quantidade++;

    } else {

        carrinho.push({
            id: id,
            nome: nome,
            preco: preco,
            imagem: imagem,
            tamanho: tamanho,
            quantidade: 1
        });

    }

    atualizarCarrinho();

    carrinhoSidebar?.classList.add('aberto');
}


// Identificar os botões de compra
document.querySelectorAll(
    '.comprar, .box-comprar .icon-carrinho'
).forEach(botao => {

    botao.addEventListener('click', adicionarCarrinho);

});


// ======================================
//       ATUALIZAR CARRINHO
// ======================================

function atualizarCarrinho() {

    if (!areaProdutos || !totalCarrinho) return;

    areaProdutos.innerHTML = '';

    let total = 0;

    if (carrinho.length === 0) {

        areaProdutos.innerHTML = `
            <div class="carrinho-vazio">
                <p>Seu carrinho está vazio.</p>
            </div>
        `;

    }

    carrinho.forEach((produto, indice) => {

        total += produto.preco * produto.quantidade;

        const item = document.createElement('div');

        item.classList.add('item-carrinho');

        const imagem = document.createElement('img');
        imagem.src = produto.imagem;
        imagem.alt = produto.nome;

        const info = document.createElement('div');
        info.classList.add('info-carrinho');

        const nome = document.createElement('h3');
        nome.textContent = produto.nome;

        const tamanhoProduto = document.createElement('p');

        if (produto.tamanho && produto.tamanho !== 'Único') {
            tamanhoProduto.textContent = `Tamanho: ${produto.tamanho}`;
        }

        const preco = document.createElement('p');
        preco.textContent =
            `R$ ${produto.preco.toFixed(2).replace('.', ',')}`;

        const quantidade = document.createElement('div');
        quantidade.classList.add('quantidade');

        const diminuir = document.createElement('button');
        diminuir.textContent = '-';
        diminuir.dataset.acao = 'diminuir';
        diminuir.dataset.indice = indice;

        const numero = document.createElement('span');
        numero.textContent = produto.quantidade;

        const aumentar = document.createElement('button');
        aumentar.textContent = '+';
        aumentar.dataset.acao = 'aumentar';
        aumentar.dataset.indice = indice;

        const remover = document.createElement('button');
        remover.textContent = 'Remover';
        remover.dataset.acao = 'remover';
        remover.dataset.indice = indice;

        quantidade.append(diminuir, numero, aumentar);

        info.append(nome);

        if (produto.tamanho && produto.tamanho !== 'Único') {
            info.append(tamanhoProduto);
        }

        info.append(preco, quantidade, remover);

        item.append(imagem, info);

        areaProdutos.appendChild(item);

    });

    totalCarrinho.innerText =
        `R$ ${total.toFixed(2).replace('.', ',')}`;

    // Salvar no navegador
    localStorage.setItem(
        'carrinho',
        JSON.stringify(carrinho)
    );

}


// ======================================
//       ALTERAR QUANTIDADE E REMOVER
// ======================================

areaProdutos?.addEventListener('click', (evento) => {

    const botao = evento.target.closest('button[data-acao]');

    if (!botao) return;

    const indice = Number(botao.dataset.indice);

    const acao = botao.dataset.acao;

    if (!carrinho[indice]) return;

    if (acao === 'aumentar') {

        carrinho[indice].quantidade++;

    }

    if (acao === 'diminuir') {

        carrinho[indice].quantidade--;

        if (carrinho[indice].quantidade <= 0) {
            carrinho.splice(indice, 1);
        }

    }

    if (acao === 'remover') {

        carrinho.splice(indice, 1);

    }

    atualizarCarrinho();

});


// ======================================
//       INICIAR CARRINHO
// ======================================

atualizarCarrinho();