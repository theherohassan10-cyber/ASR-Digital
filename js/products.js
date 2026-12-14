
const productImages = [
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600",
    "https://images.unsplash.com/photo-1558655146-d09347e92766?w=600",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600",
    "https://images.unsplash.com/photo-1523726491678-bf852e717f6a?w=600",
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600",
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600"
];

// إضافة صور المنتجات
document.querySelectorAll(".product-card").forEach((card, index) => {
    let img = card.querySelector("img");

    if (!img) {
        img = document.createElement("img");
        card.prepend(img);
    }

    img.src = productImages[index % productImages.length];
    img.alt = "ASR Digital";
    img.style.width = "100%";
    img.style.height = "190px";
    img.style.objectFit = "cover";
});

// إضافة المنتجات إلى السلة
const buttons = document.querySelectorAll(".product-card button");

buttons.forEach((button) => {
    button.addEventListener("click", () => {

        const product = button.closest(".product-card");

        const headings = product.querySelectorAll("h3");

        const name = headings[0].textContent.trim();

        const price = Number(
            headings[1].textContent
                .replace("ر.ع", "")
                .trim()
        );

        const image = product.querySelector("img").src;

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        const existing = cart.find(item => item.name === name);

        if (existing) {
            existing.quantity = (Number(existing.quantity) || 1) + 1;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1,
                image: image
            });
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        alert("تمت إضافة المنتج إلى السلة!");
    });
});
