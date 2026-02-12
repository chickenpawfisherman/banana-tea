const products = [
    { name: "The Classic Cavendish", price: "$0.99 / lb", emoji: "🍌", desc: "Reliable. Yellow. The banana you know and love." },
    { name: "Lady Finger (Sugar)", price: "$2.50 / lb", emoji: "🤏", desc: "Sweet, petite, and perfect for tea time." },
    { name: "Red Dacca", price: "$3.00 / lb", emoji: "🔴", desc: "A raspberry hint in a banana body. Scandalous." },
    { name: "Plantain Power", price: "$1.50 / lb", emoji: "🍳", desc: "Cook it. Fry it. Don't eat it raw, darling." }
];

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.querySelector('.product-grid');
    
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <span class="product-emoji">${product.emoji}</span>
            <h3>${product.name}</h3>
            <p>${product.desc}</p>
            <span class="price">${product.price}</span>
            <button class="add-to-cart" onclick="addToCart('${product.name}')">Add to Cart</button>
        `;
        grid.appendChild(card);
    });
});

function addToCart(productName) {
    alert(`Splendid choice! Added ${productName} to your cart.`);
}