```javascript
// ======================================
// HANDMADE HUB - COMPLETE JAVASCRIPT
// ======================================

// 1. DEFAULT PRODUCTS - 4 MODELS EACH

const defaultProducts = [
    {
        id: 1,
        name: "Handmade Necklace",
        category: "Jewelry",
        variants: [
            { id: 101, name: "Pearl Necklace", price: 450, image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400" },
            { id: 102, name: "Beaded Necklace", price: 350, image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400" },
            { id: 103, name: "Oxidized Necklace", price: 550, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400" },
            { id: 104, name: "Terracotta Necklace", price: 650, image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400" }
        ]
    },
    {
        id: 2,
        name: "Decorative Pot",
        category: "Decor",
        variants: [
            { id: 201, name: "Clay Pot", price: 350, image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=400" },
            { id: 202, name: "Painted Pot", price: 500, image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=400" },
            { id: 203, name: "Flower Pot", price: 450, image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400" },
            { id: 204, name: "Designer Pot", price: 700, image: "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=400" }
        ]
    },
    {
        id: 3,
        name: "Handmade Painting",
        category: "Art",
        variants: [
            { id: 301, name: "Nature Painting", price: 850, image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400" },
            { id: 302, name: "Abstract Painting", price: 950, image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400" },
            { id: 303, name: "Canvas Painting", price: 1100, image: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=400" },
            { id: 304, name: "Traditional Painting", price: 750, image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=400" }
        ]
    },
    {
        id: 4,
        name: "Handmade Bag",
        category: "Bags",
        variants: [
            { id: 401, name: "Cotton Bag", price: 450, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400" },
            { id: 402, name: "Jute Bag", price: 550, image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=400" },
            { id: 403, name: "Crochet Bag", price: 750, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400" },
            { id: 404, name: "Designer Bag", price: 850, image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=400" }
        ]
    }
];

// 2. CART AND ORDER DATA

let cart = [];
let orders = [];

let products = [...defaultProducts];

// 3. DISPLAY PRODUCTS AND ALL MODELS

function renderProducts() {

    const productList = document.getElementById("productList");

    if (!productList) return;

    const search = document.getElementById("search").value.toLowerCase();
    const category = document.getElementById("category").value;

    const filteredProducts = products.filter(product => {

        const matchesCategory =
            category === "All" || product.category === category;

        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.variants.some(v =>
                v.name.toLowerCase().includes(search)
            );

        return matchesCategory && matchesSearch;
    });

    productList.innerHTML = filteredProducts.map(product => `

        <div class="product-card">

            <h3>${product.name}</h3>
            <p>Category: ${product.category}</p>

            <div class="variant-list">

                ${product.variants.map(variant => `

                    <div class="variant-card">

                        <img
                            src="${variant.image}"
                            alt="${variant.name}"
                            onerror="this.src='https://placehold.co/400x300?text=Handmade+Product'"
                        >

                        <h4>${variant.name}</h4>

                        <p>Price: ₹${variant.price}</p>

                        <button onclick="addToCart(${variant.id})">
                            Add to Cart
                        </button>

                    </div>

                `).join("")}

            </div>

        </div>

    `).join("");

    if (filteredProducts.length === 0) {
        productList.innerHTML = "<p>No products found.</p>";
    }
}

// 4. ADD TO CART

function addToCart(variantId) {

    let selectedVariant = null;

    products.forEach(product => {
        product.variants.forEach(variant => {
            if (variant.id === variantId) {
                selectedVariant = variant;
            }
        });
    });

    if (!selectedVariant) return;

    const existingItem = cart.find(item => item.id === variantId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...selectedVariant,
            quantity: 1
        });
    }

    renderCart();

    alert(selectedVariant.name + " added to cart!");
}

// 5. DISPLAY CART

function renderCart() {

    const cartItems = document.getElementById("cartItems");

    let total = 0;
    let count = 0;

    cartItems.innerHTML = cart.map(item => {

        total += item.price * item.quantity;
        count += item.quantity;

        return `
            <div class="cart-item">

                <h4>${item.name}</h4>

                <p>₹${item.price} × ${item.quantity}</p>

                <button onclick="changeQuantity(${item.id}, -1)">
                    -
                </button>

                <button onclick="changeQuantity(${item.id}, 1)">
                    +
                </button>

                <button onclick="removeFromCart(${item.id})">
                    Remove
                </button>

            </div>
        `;

    }).join("");

    document.getElementById("total").innerText = total;
    document.getElementById("cartCount").innerText = count;
}

// 6. CHANGE QUANTITY

function changeQuantity(id, change) {

    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    renderCart();
}

// 7. REMOVE CART ITEM

function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    renderCart();
}

// 8. OPEN CHECKOUT

function openCheckout() {

    if (cart.length === 0) {
        alert("Please add products to your cart first!");
        return;
    }

    document.getElementById("checkoutForm").hidden = false;
    document.getElementById("orderSuccess").hidden = true;
}

// 9. CLOSE CHECKOUT

function closeCheckout() {

    document.getElementById("checkoutForm").hidden = true;
}

// 10. CONFIRM ORDER

function confirmOrder() {

    const customerName =
        document.getElementById("customerName").value.trim();

    const customerLocation =
        document.getElementById("customerLocation").value.trim();

    if (!customerName || !customerLocation) {
        alert("Please enter your name and delivery location.");
        return;
    }

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const order = {
        orderId: Date.now(),
   ```javascript
// ======================================
// HANDMADE HUB - COMPLETE JAVASCRIPT
// ======================================

// 1. DEFAULT PRODUCTS - 4 MODELS EACH

const defaultProducts = [
    {
        id: 1,
        name: "Handmade Necklace",
        category: "Jewelry",
        variants: [
            { id: 101, name: "Pearl Necklace", price: 450, image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400" },
            { id: 102, name: "Beaded Necklace", price: 350, image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400" },
            { id: 103, name: "Oxidized Necklace", price: 550, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400" },
            { id: 104, name: "Terracotta Necklace", price: 650, image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400" }
        ]
    },
    {
        id: 2,
        name: "Decorative Pot",
        category: "Decor",
        variants: [
            { id: 201, name: "Clay Pot", price: 350, image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=400" },
            { id: 202, name: "Painted Pot", price: 500, image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=400" },
            { id: 203, name: "Flower Pot", price: 450, image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400" },
            { id: 204, name: "Designer Pot", price: 700, image: "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=400" }
        ]
    },
    {
        id: 3,
        name: "Handmade Painting",
        category: "Art",
        variants: [
            { id: 301, name: "Nature Painting", price: 850, image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400" },
            { id: 302, name: "Abstract Painting", price: 950, image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400" },
            { id: 303, name: "Canvas Painting", price: 1100, image: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=400" },
            { id: 304, name: "Traditional Painting", price: 750, image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=400" }
        ]
    },
    {
        id: 4,
        name: "Handmade Bag",
        category: "Bags",
        variants: [
            { id: 401, name: "Cotton Bag", price: 450, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400" },
            { id: 402, name: "Jute Bag", price: 550, image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=400" },
            { id: 403, name: "Crochet Bag", price: 750, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400" },
            { id: 404, name: "Designer Bag", price: 850, image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=400" }
        ]
    }
];

// 2. CART AND ORDER DATA

let cart = [];
let orders = [];

let products = [...defaultProducts];

// 3. DISPLAY PRODUCTS AND ALL MODELS

function renderProducts() {

    const productList = document.getElementById("productList");

    if (!productList) return;

    const search = document.getElementById("search").value.toLowerCase();
    const category = document.getElementById("category").value;

    const filteredProducts = products.filter(product => {

        const matchesCategory =
            category === "All" || product.category === category;

        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.variants.some(v =>
                v.name.toLowerCase().includes(search)
            );

        return matchesCategory && matchesSearch;
    });

    productList.innerHTML = filteredProducts.map(product => `

        <div class="product-card">

            <h3>${product.name}</h3>
            <p>Category: ${product.category}</p>

            <div class="variant-list">

                ${product.variants.map(variant => `

                    <div class="variant-card">

                        <img
                            src="${variant.image}"
                            alt="${variant.name}"
                            onerror="this.src='https://placehold.co/400x300?text=Handmade+Product'"
                        >

                        <h4>${variant.name}</h4>

                        <p>Price: ₹${variant.price}</p>

                        <button onclick="addToCart(${variant.id})">
                            Add to Cart
                        </button>

                    </div>

                `).join("")}

            </div>

        </div>

    `).join("");

    if (filteredProducts.length === 0) {
        productList.innerHTML = "<p>No products found.</p>";
    }
}

// 4. ADD TO CART

function addToCart(variantId) {

    let selectedVariant = null;

    products.forEach(product => {
        product.variants.forEach(variant => {
            if (variant.id === variantId) {
                selectedVariant = variant;
            }
        });
    });

    if (!selectedVariant) return;

    const existingItem = cart.find(item => item.id === variantId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...selectedVariant,
            quantity: 1
        });
    }

    renderCart();

    alert(selectedVariant.name + " added to cart!");
}

// 5. DISPLAY CART

function renderCart() {

    const cartItems = document.getElementById("cartItems");

    let total = 0;
    let count = 0;

    cartItems.innerHTML = cart.map(item => {

        total += item.price * item.quantity;
        count += item.quantity;

        return `
            <div class="cart-item">

                <h4>${item.name}</h4>

                <p>₹${item.price} × ${item.quantity}</p>

                <button onclick="changeQuantity(${item.id}, -1)">
                    -
                </button>

                <button onclick="changeQuantity(${item.id}, 1)">
                    +
                </button>

                <button onclick="removeFromCart(${item.id})">
                    Remove
                </button>

            </div>
        `;

    }).join("");

    document.getElementById("total").innerText = total;
    document.getElementById("cartCount").innerText = count;
}

// 6. CHANGE QUANTITY

function changeQuantity(id, change) {

    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    renderCart();
}

// 7. REMOVE CART ITEM

function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    renderCart();
}

// 8. OPEN CHECKOUT

function openCheckout() {

    if (cart.length === 0) {
        alert("Please add products to your cart first!");
        return;
    }

    document.getElementById("checkoutForm").hidden = false;
    document.getElementById("orderSuccess").hidden = true;
}

// 9. CLOSE CHECKOUT

function closeCheckout() {

    document.getElementById("checkoutForm").hidden = true;
}

// 10. CONFIRM ORDER

function confirmOrder() {

    const customerName =
        document.getElementById("customerName").value.trim();

    const customerLocation =
        document.getElementById("customerLocation").value.trim();

    if (!customerName || !customerLocation) {
        alert("Please enter your name and delivery location.");
        return;
    }

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const order = {
        orderId: Date.now(),
        customerName: customerName,
        location: customerLocation,
        items: cart.map(item => ({ ...item })),
        total: cart.reduce(
            (sum, item) => sum + item.price * item.quantity, 0
        ),
        date: new Date().toLocaleString()
    };

    orders.push(order);

    renderOrders();

    cart = [];

    renderCart();

    document.getElementById("checkoutForm").hidden = true;
    document.getElementById("orderSuccess").hidden = false;

    document.getElementById("customerName").value = "";
    document.getElementById("customerLocation").value = "";
}

// 11. DISPLAY CUSTOMER ORDERS

function renderOrders() {

    const orderList = document.getElementById("orderList");

    if (!orderList) return;

    orderList.innerHTML = orders.map(order => `

        <div class="order-card">

            <h3>Order #${order.orderId}</h3>

            <p>Customer: ${escapeHTML(order.customerName)}</p>

            <p>Location: ${escapeHTML(order.location)}</p>

            <p>Date: ${order.date}</p>

            <h4>Products:</h4>

            ${order.items.map(item => `
                <p>${escapeHTML(item.name)} × ${item.quantity} - ₹${item.price * item.quantity}</p>
            `).join("")}

            <h3>Total: ₹${order.total}</h3>

            <p>Order Status: Placed Successfully</p>

        </div>

    `).join("");
}

// 12. ADD NEW PRODUCT FROM ADMIN

function addProduct() {

    const name = document.getElementById("newName").value.trim();
    const price = Number(document.getElementById("newPrice").value);
    const category = document.getElementById("newCategory").value.trim();
    const image = document.getElementById("newImage").value.trim();

    if (!name || !category || !image || !Number.isFinite(price) || price <= 0) {
        alert("Please enter valid product details.");
        return;
    }

    const newProduct = {
        id: Date.now(),
        name: name,
        category: category,
        variants: [{
            id: Date.now() + 1,
            name: name,
            price: price,
            image: image
        }]
    };

    products.push(newProduct);

    renderProducts();
    renderAdminProducts();

    document.getElementById("newName").value = "";
    document.getElementById("newPrice").value = "";
    document.getElementById("newCategory").value = "";
    document.getElementById("newImage").value = "";

    alert("New product added successfully!");
}

// 13. ADMIN PRODUCT LIST

function renderAdminProducts() {

    const adminProducts = document.getElementById("adminProducts");

    if (!adminProducts) return;

    adminProducts.innerHTML = products.map(product => `

        <div class="admin-product">

            <h4>${escapeHTML(product.name)}</h4>

            <p>Models: ${product.variants.length}</p>

            <button onclick="deleteProduct(${product.id})">
                Delete Product
            </button>

        </div>

    `).join("");
}

// 14. DELETE PRODUCT

function deleteProduct(id) {

    if (!confirm("Are you sure you want to delete this product?")) return;

    products = products.filter(product => product.id !== id);

    const validVariantIds = new Set(
        products.flatMap(product => product.variants.map(v => v.id))
    );

    cart = cart.filter(item => validVariantIds.has(item.id));

    renderProducts();
    renderCart();
    renderAdminProducts();
}

// 15. ACCOUNT FUNCTIONS
// Ordering does not require registration or login.

function register() {
    alert("Customer registration is not required to place an order.");
}

function login() {
    alert("Customer login is not required to place an order.");
}

function logout() {
    document.getElementById("userStatus").innerText = "Not logged in";
}

// 16. HTML TEXT SAFETY

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// 17. INITIALIZE WEBSITE

document.addEventListener("DOMContentLoaded", function () {

    renderProducts();
    renderCart();
    renderOrders();
    renderAdminProducts();

});

```     customerName: customerName,
        location: customerLocation,
        items: cart.map(item => ({ ...item })),
        total: cart.reduce(
            (sum, item) => sum + item.price * item.quantity, 0
        ),
        date: new Date().toLocaleString()
    };

    orders.push(order);

    renderOrders();

    cart = [];

    renderCart();

    document.getElementById("checkoutForm").hidden = true;
    document.getElementById("orderSuccess").hidden = false;

    document.getElementById("customerName").value = "";
    document.getElementById("customerLocation").value = "";
}

// 11. DISPLAY CUSTOMER ORDERS

function renderOrders() {

    const orderList = document.getElementById("orderList");

    if (!orderList) return;

    orderList.innerHTML = orders.map(order => `

        <div class="order-card">

            <h3>Order #${order.orderId}</h3>

            <p>Customer: ${escapeHTML(order.customerName)}</p>

            <p>Location: ${escapeHTML(order.location)}</p>

            <p>Date: ${order.date}</p>

            <h4>Products:</h4>

            ${order.items.map(item => `
                <p>${escapeHTML(item.name)} × ${item.quantity} - ₹${item.price * item.quantity}</p>
            `).join("")}

            <h3>Total: ₹${order.total}</h3>

            <p>Order Status: Placed Successfully</p>

        </div>

    `).join("");
}

// 12. ADD NEW PRODUCT FROM ADMIN

function addProduct() {

    const name = document.getElementById("newName").value.trim();
    const price = Number(document.getElementById("newPrice").value);
    const category = document.getElementById("newCategory").value.trim();
    const image = document.getElementById("newImage").value.trim();

    if (!name || !category || !image || !Number.isFinite(price) || price <= 0) {
        alert("Please enter valid product details.");
        return;
    }

    const newProduct = {
        id: Date.now(),
        name: name,
        category: category,
        variants: [{
            id: Date.now() + 1,
            name: name,
            price: price,
            image: image
        }]
    };

    products.push(newProduct);

    renderProducts();
    renderAdminProducts();

    document.getElementById("newName").value = "";
    document.getElementById("newPrice").value = "";
    document.getElementById("newCategory").value = "";
    document.getElementById("newImage").value = "";

    alert("New product added successfully!");
}

// 13. ADMIN PRODUCT LIST

function renderAdminProducts() {

    const adminProducts = document.getElementById("adminProducts");

    if (!adminProducts) return;

    adminProducts.innerHTML = products.map(product => `

        <div class="admin-product">

            <h4>${escapeHTML(product.name)}</h4>

            <p>Models: ${product.variants.length}</p>

            <button onclick="deleteProduct(${product.id})">
                Delete Product
            </button>

        </div>

    `).join("");
}

// 14. DELETE PRODUCT

function deleteProduct(id) {

    if (!confirm("Are you sure you want to delete this product?")) return;

    products = products.filter(product => product.id !== id);

    const validVariantIds = new Set(
        products.flatMap(product => product.variants.map(v => v.id))
    );

    cart = cart.filter(item => validVariantIds.has(item.id));

    renderProducts();
    renderCart();
    renderAdminProducts();
}

// 15. ACCOUNT FUNCTIONS
// Ordering does not require registration or login.

function register() {
    alert("Customer registration is not required to place an order.");
}

function login() {
    alert("Customer login is not required to place an order.");
}

function logout() {
    document.getElementById("userStatus").innerText = "Not logged in";
}

// 16. HTML TEXT SAFETY

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// 17. INITIALIZE WEBSITE

document.addEventListener("DOMContentLoaded", function () {

    renderProducts();
    renderCart();
    renderOrders();
    renderAdminProducts();

});

```
