
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function renderCart() {
    const cart = getCart();

    const container = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");
    const summaryTotal = document.getElementById("summary-total");

    let total = 0;

    if (cart.length === 0) {
        container.innerHTML = `
            <div style="text-align:center;padding:40px;color:white">
                <h2>سلتك فارغة 🛒</h2>
                <p>اكتشف منتجاتنا وأضف ما يعجبك!</p>
                <a href="products.html" style="color:#b99aff">
                    تصفح المنتجات
                </a>
            </div>
        `;

        totalElement.textContent = "0 ر.ع";
        summaryTotal.textContent = "0 ر.ع";
        return;
    }

    container.innerHTML = cart.map((item, index) => {
        const quantity = Math.max(1, Number(item.quantity) || 1);
        const price = Number(item.price) || 0;

        total += price * quantity;

        const image = item.image ||
            "https://placehold.co/120x100/171426/ffffff?text=ASR";

        return `
            <div class="cart-item">

                <div class="cart-product-info">

                    <img src="${image}" alt="${item.name}">

                    <div>
                        <h3>${item.name}</h3>

                        <p>السعر: ${price.toFixed(2)} ر.ع</p>

                        <div class="cart-controls">

                            <button onclick="changeQuantity(${index}, -1)">
                                −
                            </button>

                            <strong>${quantity}</strong>

                            <button onclick="changeQuantity(${index}, 1)">
                                +
                            </button>

                            <button onclick="removeItem(${index})">
                                حذف
                            </button>

                        </div>
                    </div>

                </div>

                <strong>
                    ${(price * quantity).toFixed(2)} ر.ع
                </strong>

            </div>
        `;
    }).join("");

    totalElement.textContent = total.toFixed(2) + " ر.ع";
    summaryTotal.textContent = total.toFixed(2) + " ر.ع";
}

function changeQuantity(index, amount) {
    const cart = getCart();

    if (!cart[index]) return;

    cart[index].quantity = Math.max(
        1,
        (Number(cart[index].quantity) || 1) + amount
    );

    saveCart(cart);
    renderCart();
}

function removeItem(index) {
    const cart = getCart();

    cart.splice(index, 1);

    saveCart(cart);
    renderCart();
}

function clearCart() {
    saveCart([]);
    renderCart();
}

renderCart();
