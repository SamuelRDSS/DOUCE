// Produtos da loja
const produtos = [
    { id: 1, nome: "Cobertura de Chocolate", categoria: "coberturas", preco: "R$ 18,90", descricao: "Cobertura cremosa para sorvetes", icone: "🍫" },
    { id: 2, nome: "Cobertura de Morango", categoria: "coberturas", preco: "R$ 16,90", descricao: "Cobertura natural de morango", icone: "🍓" },
    { id: 3, nome: "Cobertura de Caramelo", categoria: "coberturas", preco: "R$ 19,90", descricao: "Caramelo cremoso e saboroso", icone: "🍯" },
    { id: 4, nome: "Emulsificante Neutro", categoria: "emulsificantes", preco: "R$ 24,90", descricao: "Para sorvetes cremosos", icone: "🥛" },
    { id: 5, nome: "Estabilizante para Sorvete", categoria: "emulsificantes", preco: "R$ 29,90", descricao: "Textura perfeita", icone: "✨" },
    { id: 6, nome: "Base para Sorvete", categoria: "bases", preco: "R$ 22,90", descricao: "Base neutra 500g", icone: "🍨" },
    { id: 7, nome: "Granulado Colorido", categoria: "granulados", preco: "R$ 12,90", descricao: "Granulado confete", icone: "🌈" },
    { id: 8, nome: "Chocolate Granulado", categoria: "granulados", preco: "R$ 14,90", descricao: "Chocolate ao leite", icone: "🍫" },
    { id: 9, nome: "Base para Sorvete Zero", categoria: "bases", preco: "R$ 26,90", descricao: "Sem açúcar - 500g", icone: "🍦" },
    { id: 10, nome: "Cobertura de Doce de Leite", categoria: "coberturas", preco: "R$ 21,90", descricao: "Doce de leite cremoso", icone: "🥛" },
    { id: 11, nome: "Cobertura de Chocolate Branco", categoria: "coberturas", preco: "R$ 19,90", descricao: "Cobertura cremosa de chocolate branco", icone: "🍫" },
    { id: 12, nome: "Emulsificante Premium", categoria: "emulsificantes", preco: "R$ 34,90", descricao: "Alta qualidade para sorvetes gourmet", icone: "⭐" }
];

let produtosFiltrados = [...produtos];

// Função para renderizar os produtos na tela
function renderizarProdutos() {
    const grid = document.getElementById('productsGrid');
    
    if (!grid) return;
    
    grid.innerHTML = '';
    
    if (produtosFiltrados.length === 0) {
        grid.innerHTML = '<p style="text-align: center; grid-column: 1/-1;">Nenhum produto encontrado nesta categoria.</p>';
        return;
    }
    
    produtosFiltrados.forEach(produto => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">${produto.icone}</div>
            <div class="product-info">
                <h3>${produto.nome}</h3>
                <p>${produto.descricao}</p>
                <div class="product-price">${produto.preco}</div>
                <button class="btn-buy" data-produto-id="${produto.id}" data-produto-nome="${produto.nome}" data-produto-preco="${produto.preco}">Comprar</button>
            </div>
        `;
        grid.appendChild(card);
    });
    
    // Adicionar eventos aos botões de compra
    document.querySelectorAll('.btn-buy').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const nome = this.getAttribute('data-produto-nome');
            const preco = this.getAttribute('data-produto-preco');
            comprarProduto(nome, preco);
        });
    });
}

// Função para filtrar produtos por categoria
function filtrarProdutos(categoria) {
    if (categoria === 'todos') {
        produtosFiltrados = [...produtos];
    } else {
        produtosFiltrados = produtos.filter(p => p.categoria === categoria);
    }
    renderizarProdutos();
}

// Função para comprar produto
function comprarProduto(nome, preco) {
    // Aqui você pode implementar a lógica do carrinho
    alert(`🛒 ${nome} - ${preco} adicionado ao carrinho!\n\nAproveite o frete grátis para compras acima de R$ 100,00`);
    
    // Exemplo de como adicionar ao localStorage (carrinho)
    let carrinho = JSON.parse(localStorage.getItem('carrinho') || '[]');
    carrinho.push({ nome, preco, quantidade: 1 });
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    
    console.log('Carrinho atual:', carrinho);
}

// Função para aceitar cookies
function aceitarCookies() {
    const banner = document.getElementById('cookieBanner');
    if (banner) {
        banner.style.display = 'none';
    }
    localStorage.setItem('cookiesAceitos', 'true');
    mostrarMensagem('✅ Cookies aceitos! Obrigado por confiar em nós.');
}

// Função para mostrar mensagem temporária
function mostrarMensagem(mensagem) {
    // Criar elemento de mensagem
    const msgDiv = document.createElement('div');
    msgDiv.textContent = mensagem;
    msgDiv.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: #ff9f4a;
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        z-index: 1000;
        animation: fadeInOut 3s ease-in-out;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    `;
    
    // Adicionar animação
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInOut {
            0% { opacity: 0; transform: translateY(20px); }
            15% { opacity: 1; transform: translateY(0); }
            85% { opacity: 1; transform: translateY(0); }
            100% { opacity: 0; transform: translateY(-20px); }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(msgDiv);
    
    setTimeout(() => {
        msgDiv.remove();
    }, 3000);
}

// Configurar eventos dos botões de categoria
function configurarEventosCategorias() {
    const botoesCategoria = document.querySelectorAll('.category-btn');
    
    botoesCategoria.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remover classe active de todos
            botoesCategoria.forEach(b => b.classList.remove('active'));
            // Adicionar classe active ao clicado
            this.classList.add('active');
            
            const categoria = this.getAttribute('data-category');
            filtrarProdutos(categoria);
        });
    });
}

// Verificar cookies ao carregar a página
function verificarCookies() {
    const cookiesAceitos = localStorage.getItem('cookiesAceitos');
    const banner = document.getElementById('cookieBanner');
    
    if (cookiesAceitos === 'true' && banner) {
        banner.style.display = 'none';
    }
}

// Inicializar a aplicação
function init() {
    renderizarProdutos();
    configurarEventosCategorias();
    verificarCookies();
    
    // Configurar evento do botão de aceitar cookies
    const acceptBtn = document.getElementById('acceptCookiesBtn');
    if (acceptBtn) {
        acceptBtn.addEventListener('click', aceitarCookies);
    }
}

// Aguardar o DOM carregar completamente
document.addEventListener('DOMContentLoaded', init);