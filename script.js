
// ========================================
// PRODUTOS
// ========================================

const products = [
    {
        name: "Brigadeiro",
        price: 2.50,
        img: "https://images.pexels.com/photos/20030846/pexels-photo-20030846.jpeg",
        alt: "Brigadeiros de chocolate."
    },
    {
        name: "Beijinho",
        price: 2.50,
        img: "https://images.pexels.com/photos/18024779/pexels-photo-18024779.jpeg",
        alt: "Docinhos de coco."
    },
    {
        name: "Brigadeiro Gourmet",
        price: 3.50,
        img: "https://images.pexels.com/photos/38441749/pexels-photo-38441749.jpeg",
        alt: "Brigadeiros gourmet."
    },
    {
        name: "Cupcake",
        price: 5.00,
        img: "https://images.pexels.com/photos/14575927/pexels-photo-14575927.jpeg",
        alt: "Cupcakes decorados."
    },
    {
        name: "Brownie",
        price: 6.00,
        img: "https://images.pexels.com/photos/34601822/pexels-photo-34601822.jpeg",
        alt: "Brownies de chocolate."
    },
    {
        name: "Pão de Mel",
        price: 5.00,
        img: "https://images.pexels.com/photos/9501708/pexels-photo-9501708.jpeg",
        alt: "Pão de mel coberto com chocolate."
    },
    {
        name: "Cookie",
        price: 4.00,
        img: "https://images.pexels.com/photos/31116124/pexels-photo-31116124.jpeg",
        alt: "Cookie com gotas de chocolate."
    },
    {
        name: "Macaron",
        price: 4.00,
        img: "https://images.pexels.com/photos/30411006/pexels-photo-30411006.jpeg",
        alt: "Macarons decorados."
    }
];


// ========================================
// VARIÁVEIS
// ========================================

const quantities = Array(products.length).fill(0);

const grid = document.getElementById("product-grid");


// ========================================
// FORMATAÇÃO DE MOEDA
// ========================================

const money = (value) => {
    return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
};


// ========================================
// EXIBIR PRODUTOS NA TELA
// ========================================

function renderProducts() {

    grid.innerHTML = products.map((product, index) => {

        return `
            <article class="product">

                <img
                    src="${product.img}"
                    alt="${product.alt}"
                    loading="lazy"
                >

                <h3>${product.name}</h3>

                <p class="price">
                    ${money(product.price)}
                </p>

                <div class="stepper" aria-label="Quantidade de ${product.name}">

                    <button
                        type="button"
                        data-index="${index}"
                        data-change="-1"
                        aria-label="Remover um ${product.name}"
                    >
                        −
                    </button>

                    <span
                        class="quantity"
                        id="quantity-${index}"
                        aria-live="polite"
                    >
                        0
                    </span>

                    <button
                        type="button"
                        data-index="${index}"
                        data-change="1"
                        aria-label="Adicionar um ${product.name}"
                    >
                        +
                    </button>

                </div>

            </article>
        `;

    }).join("");

}


// ========================================
// ATUALIZAR RESUMO E TOTAL
// ========================================

function update() {

    const selected = products
        .map((product, index) => ({
            ...product,
            quantity: quantities[index]
        }))
        .filter(product => product.quantity > 0);


    const sum = selected.reduce((accumulator, product) => {
        return accumulator + product.price * product.quantity;
    }, 0);


    // Atualizar quantidade total no cabeçalho

    const totalItems = quantities.reduce((a, b) => a + b, 0);

    document.getElementById("header-count").textContent = totalItems;


    // Atualizar valor total

    document.getElementById("total").textContent = money(sum);


    // Atualizar lista do resumo

    const summaryList = document.getElementById("summary-list");

    if (selected.length > 0) {

        summaryList.innerHTML = selected.map(product => {

            return `
                <div class="summary-item">

                    <span>
                        ${product.quantity}× ${product.name}
                    </span>

                    <strong>
                        ${money(product.price * product.quantity)}
                    </strong>

                </div>
            `;

        }).join("");

    } else {

        summaryList.innerHTML = `
            <p class="empty">
                Sua seleção aparecerá aqui!
            </p>
        `;

    }


    // Atualizar quantidades individuais

    products.forEach((product, index) => {

        document.getElementById(`quantity-${index}`).textContent =
            quantities[index];

        const removeButton = grid.querySelector(
            `[data-index="${index}"][data-change="-1"]`
        );

        removeButton.disabled = quantities[index] === 0;

    });


    return {
        selected,
        sum
    };

}


// ========================================
// ADICIONAR E REMOVER PRODUTOS
// ========================================

grid.addEventListener("click", (event) => {

    const button = event.target.closest("button[data-index]");

    if (!button) return;


    const index = Number(button.dataset.index);

    const change = Number(button.dataset.change);


    quantities[index] = Math.max(
        0,
        quantities[index] + change
    );


    update();

});


// ========================================
// BOTÃO DO CARRINHO
// ========================================

document.getElementById("header-cart").addEventListener("click", () => {

    document.getElementById("resumo").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


// ========================================
// CONTINUAR PARA REVISÃO
// ========================================

document.getElementById("continue-button").addEventListener("click", () => {

    const { selected, sum } = update();


    // Impedir continuação sem produtos

    if (selected.length === 0) {

        document.getElementById("product-grid").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        return;

    }


    // Montar resumo da revisão

    const reviewCard = document.getElementById("review-card");


    reviewCard.innerHTML = selected.map(product => {

        return `
            <div class="review-row">

                <span>
                    ${product.quantity}× ${product.name}
                </span>

                <strong>
                    ${money(product.quantity * product.price)}
                </strong>

            </div>
        `;

    }).join("") + `

        <div class="review-row review-total">

            <span>Total</span>

            <strong>${money(sum)}</strong>

        </div>

    `;


    // Montar mensagem do WhatsApp

    const message = `
Olá, Doce Encanto! Gostaria de fazer uma encomenda:

${selected.map(product => {
    return `• ${product.quantity}× ${product.name} — ${money(product.quantity * product.price)}`;
}).join("\n")}

Total: ${money(sum)}

Podemos combinar disponibilidade, data e retirada ou entrega?
    `;


    document.getElementById("whatsapp-link").href =
        "https://wa.me/?text=" + encodeURIComponent(message);


    // Esconder produtos e mostrar revisão

    document.getElementById("shopping-section").style.display = "none";

    document.getElementById("revisao").classList.add("visible");


    // Ir para a revisão

    document.getElementById("revisao").scrollIntoView({
        behavior: "smooth"
    });


    // Atualizar ícones

    lucide.createIcons();

});


// ========================================
// VOLTAR PARA OS PRODUTOS
// ========================================

document.getElementById("back-button").addEventListener("click", () => {

    document.getElementById("revisao").classList.remove("visible");

    document.getElementById("shopping-section").style.display = "";


    document.getElementById("produtos").scrollIntoView({
        behavior: "smooth"
    });

});


// ========================================
// INICIALIZAÇÃO
// ========================================

renderProducts();

update();

lucide.createIcons();
