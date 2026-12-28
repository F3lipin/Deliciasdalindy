// Catálogo oficial da Delícias da Lindy
const categories = [
    {
        name: "Bolos",
        products: [
            ["Bolo de Aipim", 30.00, "https://www.receitasnestle.com.br/sites/default/files/styles/recipe_detail_desktop_new/public/srh_recipes/a892c5c69c96c734055a8068a0e56945.jpeg?itok=Zy9VZT3Y"],
            ["Bolo de Carimã", 30.00, "https://static.itdg.com.br/images/1200-675/9d0fd660dff649fc3d1ee30b5ca7f986/246055-original.jpg"],
            ["Bolo de Tapioca", 30.00, "https://focalizando.com.br/sites/default/files/2025-02/como-preparar-o-delicioso-bolo-de-tapioca-uma-receita-simples-e-irresistivel.jpg"],
            ["Bolo de Milho Cremoso", 30.00, "https://anamariabrogui.com.br/assets/uploads/receitas/fotos/d6511594f6d03d924d1dfd5b9907c3ab5efff21f.png"],
            ["Bolo de Chocolate", 30.00, "https://img-global.cpcdn.com/recipes/a72c3d68c95f0ceb/1200x630cq80/photo.jpg"],
            ["Bolo Mesclado", 25.00, "https://receitatodahora.com.br/wp-content/uploads/2025/06/bolo-mesclado-30-05-1024x683.jpeg"],
            ["Bolo Romeu & Julieta", 25.00, "https://images.a12.com/source/files/c/257924/bolo_de_romeu_e_julieta_ou_goiabada_com_queijo-038682_1000-750-0-0.jpg"],
            ["Bolo Formigueiro", 25.00, "https://feed.continente.pt/media/vg4jpqn5/bolo-formigueiro.jpg?anchor=center&format=webp&height=620&mode=crop&rnd=134165820908700000&width=826"],
            ["Bolo de Laranja", 25.00, "https://d135llbe2j366l.cloudfront.net/compressed/bolo-de-laranja-caseiro-receita-simples-e-deliciosa-google.webp"],
            ["Bolo de Fubá de Milho", 25.00, "https://static.itdg.com.br/images/640-440/6e568c96326ae47d7a75bf9d2e96bb60/bolo-de-fuba-simples.jpg"],
            ["Bolo de Cenoura com Calda de Chocolate", 42.00, "https://www.sabornamesa.com.br/media/k2/items/cache/fd2436c23111d947c615d80fa5115911_XL.jpg"],
            ["Bolo de Chocolate com Calda de Chocolate", 42.00, "https://d135llbe2j366l.cloudfront.net/compressed/bolo-de-chocolate-molhado-com-calda-google.webp"],
            ["Bolo de Tapioca com Cobertura de Doce de Leite", 42.00, "https://s2-receitas.glbimg.com/ylx1Zh6wA_zOQ-m39yGZARSCUaM%3D/1200x/smart/filters%3Acover%28%29%3Astrip_icc%28%29/i.s3.glbimg.com/v1/AUTH_e84042ef78cb4708aeebdf1c68c6cbd6/internal_photos/bs/2020/d/y/geiDLbRwAtoqPMtXpvAg/whatsapp-image-2020-06-22-at-11.40.55.jpeg"],
            ["Bolo de Chocolate com Cobertura de Chocolate", 42.00, "https://www.sabornamesa.com.br/media/k2/items/cache/7b74cb7c1df98e92e969c64cad239390_L.jpg"]
        ],
    },
    {
        name: "Salgados",
        products: [
            ["Coxinha", 1.80, "https://assets.afcdn.com/story/20240725/2259990_w1200h630c1cx2736cy1824cxt0cyt0cxb5472cyb3648.jpg"],
            ["Empada", 1.80, "https://www.netdeal.com.br/api/images/producao.spayce.com.br/1776102506018_2024_12_06_edicaseempada_de_camarao_imagem_flanovais_shutterstock_t5nz620s.jpg"],
            ["Croquete de Peito de Peru com Queijo", 2.00, "https://gmc-images-public.s3.us-east-2.amazonaws.com/compressed/bolinhos-de-queijo-e-peru-defumado-google.webp"],
            ["Bolinho de Queijo", 1.80, "https://www.receitadevovo.com.br/_next/image?q=75&url=https%3A%2F%2Fd2qcpt1idvpipw.cloudfront.net%2Frecipes%2F2023%2F05%2Fbolinho+de+queijo.jpg&w=3840"],
            ["Quibe", 2.00, "https://sabores-new.s3.amazonaws.com/public/2024/11/quibe-pratico.jpg"],
            ["Pastel de Frango", 1.80, "https://static.wixstatic.com/media/540f1d_d898f56a6147493ca6cbf0f0d8d99741~mv2.jpg/v1/fill/w_814%2Ch_542%2Cal_c%2Clg_1%2Cq_85/540f1d_d898f56a6147493ca6cbf0f0d8d99741~mv2.jpg"],
            ["Pastel de Carne", 1.80, "https://newr7-r7-prod.web.arc-cdn.net/resizer/v2/H5UYA4F5YROKVJ62PHYZ7WXXIM.jpg?auth=c03a380929a48e946c2c38d98696531df509bc5fe318e98777849bac202b2b50&height=667&width=1000"]
        ],
    },
    {
        name: "Pães Delícia",
        products: [
            ["Pão Delícia", 1.20, "https://midias.correio24horas.com.br/2025/12/11/auto-upload-3053241.png"],
            ["Pão Delícia Recheado", 1.70, "https://assets.instabuy.app.br/ib.item.image.large/l-df7cf743adf5447582b1080dfe2f64a8.jpeg"]
        ],
    }
].map(category => ({
    ...category,
    products: category.products.map(([name, price, img]) => ({
        name,
        price,
        category: category.name,
        img,
        alt: name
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
