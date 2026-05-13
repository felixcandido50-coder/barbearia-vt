let carrinho = [];

// UI do carrinho
const cartUI = document.createElement("div");



cartUI.id = "cart";
cartUI.style.position = "fixed";
cartUI.style.right = "20px";
cartUI.style.bottom = "auto";
cartUI.style.width = "300px";
cartUI.style.maxHeight = "400px";
cartUI.style.overflowY = "auto";
cartUI.style.background = "#111";
cartUI.style.color = "#fff";
cartUI.style.padding = "15px";
cartUI.style.borderRadius = "10px";
cartUI.style.boxShadow = "0 0 10px rgba(0,0,0,0.5)";
cartUI.style.zIndex = "1000";
cartUI.style.display = "none"; // oculto até ter itens

cartUI.innerHTML = `
    <h3>🛒 Carrinho</h3>
    <div id="cart-items"></div>
    <p id="total"></p>

    <button 
        onclick="finalizarPedido()" 
        style="
            width:100%;
            padding:10px;
            margin-top:10px;
            background:green;
            color:white;
            border:none;
            border-radius:5px;
            cursor:pointer;
        "
    >
        Finalizar Pedido
    </button>
`;

document.body.appendChild(cartUI);

// Posicionar carrinho colado próximo da seção #trabalhos
function atualizarPosicaoCartColado() {
    const anchor = document.getElementById('cart-anchor');
    const cart = document.getElementById('cart');
    if (!anchor || !cart) return;

    const anchorRect = anchor.getBoundingClientRect();
    const cartRect = cart.getBoundingClientRect();
    const offset = 10;

    const bottomPx = window.innerHeight - anchorRect.top - cartRect.height + offset;
    cart.style.bottom = `${Math.max(10, bottomPx)}px`;
}

window.addEventListener('scroll', atualizarPosicaoCartColado);
window.addEventListener('resize', atualizarPosicaoCartColado);
atualizarPosicaoCartColado();

// Adicionar item — recebe o nome do serviço diretamente como string
function adicionar(nome) {
    if (!nome) return;
    carrinho.push(nome);
    atualizarCarrinho();
}

// Torna funções acessíveis para onclick (HTML)
window.adicionar = adicionar;


// Remover item pelo índice
function remover(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

// Torna função acessível para onclick (HTML)
window.remover = remover;


// Atualizar carrinho
function atualizarCarrinho() {
    const items = document.getElementById("cart-items");
    const total = document.getElementById("total");
    const cart = document.getElementById("cart");

    items.innerHTML = "";

    carrinho.forEach((item, index) => {
        items.innerHTML += `
            <div style="display:flex; justify-content:space-between; align-items:center; padding:5px 0; border-bottom:1px solid #333;">
                <span>${index + 1}. ${item}</span>
                <button 
                    onclick="remover(${index})"
                    style="
                        background:transparent;
                        border:1px solid #e74c3c;
                        color:#e74c3c;
                        border-radius:5px;
                        padding:2px 8px;
                        cursor:pointer;
                        font-size:0.8rem;
                    "
                    title="Remover serviço"
                >✕</button>
            </div>
        `;
    });

    total.innerText = `Total de itens: ${carrinho.length}`;

    // Mostra/oculta o carrinho conforme tiver itens
    cart.style.display = carrinho.length > 0 ? "block" : "none";

    atualizarPosicaoCartColado();
}

// Finalizar pedido
function finalizarPedido() {

    if (carrinho.length === 0) {
        alert("Carrinho vazio!");
        return;
    }

    const numeroWhatsapp = "55991343917";
    const mensagem = `Olá, gostaria de fazer um pedido:\n\n${carrinho.map((item, index) => `${index + 1}. ${item}`).join("\n")}\n\nTotal de itens: ${carrinho.length}`;
    const url = `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(mensagem)}`;

    carrinho = [];
    atualizarCarrinho();

    window.open(url, "_blank");
}

// Torna função acessível para onclick (HTML)
window.finalizarPedido = finalizarPedido;

