// Catálogo oficial da Delícias da Lindy
const categories = [
    {
        name: "Bolos",
        products: [
            ["Bolo de Aipim", 30.00],
            ["Bolo de Carimã", 30.00],
            ["Bolo de Tapioca", 30.00],
            ["Bolo de Milho Cremoso", 30.00],
            ["Bolo de Chocolate", 30.00],
            ["Bolo Mesclado", 25.00],
            ["Bolo Romeu & Julieta", 25.00],
            ["Bolo Formigueiro", 25.00],
            ["Bolo de Laranja", 25.00],
            ["Bolo de Fubá de Milho", 25.00],
            ["Bolo de Cenoura com Calda de Chocolate", 42.00],
            ["Bolo de Chocolate com Calda de Chocolate", 42.00],
            ["Bolo de Tapioca com Cobertura de Doce de Leite", 42.00],
            ["Bolo de Chocolate com Cobertura de Chocolate", 42.00]
        ],
        image: "https://images.pexels.com/photos/18140854/pexels-photo-18140854.jpeg",
        alt: "Bolo decorado"
    },
    {
        name: "Salgados",
        products: [
            ["Coxinha", 1.80],
            ["Empada", 1.80],
            ["Croquete de Peito de Peru com Queijo", 1.80],
            ["Bolinho de Queijo", 1.80],
            ["Quibe", 1.80],
            ["Pastel de Frango", 1.80],
            ["Pastel de Carne", 1.80]
        ],
        image: "https://images.pexels.com/photos/6941026/pexels-photo-6941026.jpeg",
        alt: "Salgados variados"
    },
    {
        name: "Pães Delícia",
        products: [
            ["Pão Delícia", 1.20],
            ["Pão Delícia Recheado", 1.70]
        ],
        image: "https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg",
        alt: "Pães macios"
    }
].map(category => ({
    ...category,
    products: category.products.map(([name, price]) => ({
        name,
        price,
        category: category.name,
        img: category.image,
        alt: `${category.alt} — ${name}`
    }))
}));

const products = categories.flatMap(category => category.products);
const quantities = Array(products.length).fill(0);
const grid = document.getElementById("product-grid");

const money = value => value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
});

function renderProducts() {
    grid.innerHTML = categories.map((category, categoryIndex) => {
        const startIndex = categories
            .slice(0, categoryIndex)
            .reduce((total, item) => total + item.products.length, 0);

        return `
            <section class="product-category" aria-labelledby="category-${categoryIndex}">
                <h3 class="category-title" id="category-${categoryIndex}">${category.name}</h3>
                <div class="products">
                    ${category.products.map((product, offset) => {
                        const index = startIndex + offset;
                        return `
                            <article class="product">
                                <img src="${product.img}" alt="${product.alt}" loading="lazy">
                                <h3>${product.name}</h3>
                                <p class="price">${money(product.price)} por unidade</p>
                                <div class="stepper" aria-label="Quantidade de ${product.name}">
                                    <button type="button" data-index="${index}" data-change="-1"
                                        aria-label="Remover um ${product.name}" disabled>−</button>
                                    <span class="quantity" id="quantity-${index}" aria-live="polite">0</span>
                                    <button type="button" data-index="${index}" data-change="1"
                                        aria-label="Adicionar um ${product.name}">+</button>
                                </div>
                            </article>
                        `;
                    }).join("")}
                </div>
            </section>
        `;
    }).join("");
}

function update() {
    const selected = products.map((product, index) => ({
        ...product,
        quantity: quantities[index]
    })).filter(product => product.quantity > 0);

    const sum = selected.reduce((total, product) => total + product.price * product.quantity, 0);
    document.getElementById("header-count").textContent = quantities.reduce((total, quantity) => total + quantity, 0);
    document.getElementById("total").textContent = money(sum);

    const summaryList = document.getElementById("summary-list");
    summaryList.innerHTML = selected.length
        ? selected.map(product => `
            <div class="summary-item">
                <span>${product.quantity}× ${product.name}</span>
                <strong>${money(product.price * product.quantity)}</strong>
            </div>
        `).join("")
        : '<p class="empty">Sua seleção aparecerá aqui!</p>';

    products.forEach((product, index) => {
        document.getElementById(`quantity-${index}`).textContent = quantities[index];
        grid.querySelector(`[data-index="${index}"][data-change="-1"]`).disabled = quantities[index] === 0;
    });

    return { selected, sum };
}

grid.addEventListener("click", event => {
    const button = event.target.closest("button[data-index]");
    if (!button) return;
    const index = Number(button.dataset.index);
    quantities[index] = Math.max(0, quantities[index] + Number(button.dataset.change));
    update();
});

document.getElementById("header-cart").addEventListener("click", () => {
    document.getElementById("resumo").scrollIntoView({ behavior: "smooth", block: "center" });
});

document.getElementById("continue-button").addEventListener("click", () => {
    const { selected, sum } = update();
    if (selected.length === 0) {
        document.getElementById("product-grid").scrollIntoView({ behavior: "smooth", block: "start" });
        return;
    }

    document.getElementById("review-card").innerHTML = selected.map(product => `
        <div class="review-row">
            <span>${product.quantity}× ${product.name}</span>
            <strong>${money(product.quantity * product.price)}</strong>
        </div>
    `).join("") + `
        <div class="review-row review-total"><span>Total</span><strong>${money(sum)}</strong></div>
    `;

    const message = `Olá, Delícias da Lindy! Gostaria de fazer uma encomenda:\n\n${selected.map(product =>
        `• ${product.quantity}× ${product.name} — ${money(product.price * product.quantity)}`
    ).join("\n")}\n\nTotal: ${money(sum)}\n\nPodemos combinar disponibilidade, data e retirada ou entrega?`;

    document.getElementById("whatsapp-link").href = `https://wa.me/?text=${encodeURIComponent(message)}`;
    document.getElementById("shopping-section").style.display = "none";
    document.getElementById("revisao").classList.add("visible");
    document.getElementById("revisao").scrollIntoView({ behavior: "smooth" });
    lucide.createIcons();
});

document.getElementById("back-button").addEventListener("click", () => {
    document.getElementById("revisao").classList.remove("visible");
    document.getElementById("shopping-section").style.display = "";
    document.getElementById("produtos").scrollIntoView({ behavior: "smooth" });
});

renderProducts();
update();
lucide.createIcons();
