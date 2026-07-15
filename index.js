const products = [
    {
        name: "iPhone 15 Pro",
        price: 999,
        color: "Титан"
    },
    {
        name: "Samsung Galaxy S24",
        price: 899,
        color: "Фиолетовый"
    },
    {
        name: "Google Pixel 8",
        price: 699,
        color: "Черный"
    },
    {
        name: "Xiaomi 14",
        price: 599,
        color: "Белый"
    },
    {
        name: "OnePlus 12",
        price: 799,
        color: "Зеленый"
    }
];

const container = document.getElementById('products-container');

function renderProducts(products) {
    container.innerHTML = '';
    let productsHTML = '';
    
    products.forEach(product => {
        productsHTML += `
        <div class="product-card">
            <h3>${product.name}</h3>
            <p>Цена: ${product.price} $</p>
            <p>Цвет: ${product.color}</p>
        </div>
        `;
    });
    
    container.innerHTML = productsHTML;
}

renderProducts(products);