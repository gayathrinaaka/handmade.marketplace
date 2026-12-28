```javascript
// ========================================
// HANDMADE HUB - CLEAN WORKING JAVASCRIPT
// ========================================

// 1. DEFAULT PRODUCTS - 4 MODELS EACH

const defaultProducts = [
    {<
        id: 1,
        name: "Handmade Necklace",
        category: "Jewelry",
        variants: [
            {id:101, name:"Pearl Necklace", price:450, image:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400"},
            {id:102, name:"Beaded Necklace", price:350, image:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400"},
            {id:103, name:"Oxidized Necklace", price:550, image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400"},
            {id:104, name:"Terracotta Necklace", price:650, image:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400"}
        ]
    },
    {
        id: 2,
        name: "Decorative Pot",
        category: "Decor",
        variants: [
            {id:201, name:"Clay Pot", price:350, image:"https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=400"},
            {id:202, name:"Painted Pot", price:500, image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=400"},
            {id:203, name:"Flower Pot", price:450, image:"https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400"},
            {id:204, name:"Designer Pot", price:700, image:"https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=400"}
        ]
    },
    {
        id: 3,
        name: "Handmade Painting",
        category: "Art",
        variants: [
            {id:301, name:"Nature Painting", price:850, image:"https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400"},
            {id:302, name:"Abstract Painting", price:950, image:"https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400"},
            {id:303, name:"Canvas Painting", price:1100, image:"https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=400"},
            {id:304, name:"Traditional Painting", price:750, image:"https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=400"}
        ]
    },
    {
        id: 4,
        name: "Handmade Bag",
        category: "Bags",
        variants: [
            {id:401, name:"Cotton Bag", price:450, image:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400"},
            {id:402, name:"Jute Bag", price:550, image:"https://images.unsplash.com/photo-1544816155-12df9643f363?w=400"},
            {id:403, name:"Crochet Bag", price:750, image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400"},
            {id:404, name:"Designer Bag", price:850, image:"https://images.unsplash.com/photo-1591561954557-26941169b49e?w=400"}
        ]
    }
];

// 2. DATA

let products = defaultProducts.map(p => ({
    ...p,
    variants: p.variants.map(v => ({...v}))
}));

let cart = [];
let orders = [];

// 3. DISPLAY PRODUCTS

function renderProducts() {

    const productList = document.getElementById("productList");
    if (!productList) return;

    const search = (
        document.getElementById("search")?.value || ""
    ).trim().toLowerCase();

    const selectedCategory =
        document.getElementById("category")?.value || "All";

    // Handle category display names
    const categoryMap = {
        "Home Decor": "Decor",
        "Handmade Art": "Art",
        "Handmade Bags": "Bags"
    };

    const category = categoryMap[selectedCategory] || selectedCategory;

    const filtered = products.filter(product => {

        const categoryMatch =
            category === "All" || product.category === category;

        const searchMatch =
            product.name.toLowerCase().includes(search) ||
            product.variants.some(v =>
                v.name.toLowerCase().includes(search)
            );

        return categoryMatch && searchMatch;
    });

    if (filtered.length === 0) {
        productList.innerHTML = "<p>No products found.</p>";
        return;
    }

    productList.innerHTML = filtered.map(product => `

        <div class="product-card">

function renderProducts() {

    const productList = document.getElementById("productList");

    if (!productList) return;

    const search = document.getElementById("search").value.toLowerCase();

    const selectedCategory = document.getElementById("category").value;

    const categoryMap = {
        "Home Decor": "Decor",
        "Handmade Art": "Art",
        "Handmade Bags": "Bags"
    };

    const category = categoryMap[selectedCategory] || selectedCategory;

    const filteredProducts = products.filter(product => {

        const categoryMatch =
            category === "All" || product.category === category;

        const searchMatch =
            product.name.toLowerCase().includes(search) ||
            product.variants.some(variant =>
                variant.name.toLowerCase().includes(search)
            );

        return categoryMatch && searchMatch;

    });

    if (filteredProducts.length === 0) {
        productList.innerHTML = "<p>No products found.</p>";
        return;
    }

    productList.innerHTML = filteredProducts.map(product => {

        return `
            <div class="product-card">

                <h3>${escapeHTML(product.name)}</h3>

                <p>Category: ${escapeHTML(product.category)}</p>

                <div class="variant-list">

                    ${product.variants.map(variant => {

                        return `
                            <div class="variant-card">

                                <img
                                    src="${escapeHTML(variant.image)}"
                                    alt="${escapeHTML(variant.name)}"
                                    onerror="this.src='https://placehold.co/400x300?text=Handmade+Product'"
                                >

                                <h4>${escapeHTML(variant.name)}</h4>

                                <p>Price: ₹${variant.price}</p>

                                <button onclick="addToCart(${variant.id})">
                                    Add to Cart
                                </button>

                            </div>
                        `;

                    }).join("")}

                </div>

            </div>
        `;

    }).join("");
}
    `).join("");
}

// 4. ADD TO CART

function addToCart(variantId) {

    let selected = null;

    products.forEach(product => {
        product.variants.forEach(variant => {
            if (variant.id === variantId) {
                selected = variant;
            }
        });
    });

    if (!selected) return;

    const existing = cart.find(item => item.id === variantId);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...selected, quantity: 1});
    }

    renderCart();
    alert(selected.name + " added to cart!");
}

// 5. DISPLAY CART

function renderCart() {

    const cartItems = document.getElementById("cartItems");
    if (!cartItems) return;

    let total = 0;
    let count = 0;

    cartItems.innerHTML = cart.map(item => {

        total += item.price * item.quantity;
        count += item.quantity;

        return `
        function renderCart() {

    const cartItems = document.getElementById("cartItems");

    if (!cartItems) return;

    let total = 0;
    let count = 0;

    cartItems.innerHTML = cart.map(item => {

        total += item.price * item.quantity;
        count += item.quantity;

        return `
            <div class="cart-item">

                <h4>${escapeHTML(item.name)}</h4>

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
        `;

    }).join("");

    document.getElementById("total").innerText = total;
    document.getElementById("cartCount").innerText = count;
}

// 6. CHANGE QUANTITY

function changeQuantity(id, amount) {

    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== id);
    }

    renderCart();
}

// 7. REMOVE ITEM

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

    const name =
        document.getElementById("customerName").value.trim();

    const location =
        document.getElementById("customerLocation").value.trim();

    if (!name || !location) {
        alert("Please enter your name and delivery location.");
        return;
    }

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const order = {
        orderId: Date.now(),
        customerName: name,
        location: location,
        items: cart.map(item => ({...item})),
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

// 11. MY ORDERS

function renderOrders() {

    const orderList = document.getElementById("orderList");
    if (!orderList) return;

    orderList.innerHTML = orders.map(order => `

function renderCart() {

    const cartItems = document.getElementById("cartItems");

    if (!cartItems) return;

    let total = 0;
    let count = 0;

    cartItems.innerHTML = cart.map(item => {

        total += item.price * item.quantity;
        count += item.quantity;

        return `
            <div class="cart-item">

                <h4>${escapeHTML(item.name)}</h4>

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
    `).join("");
}

// 12. ADMIN ADD PRODUCT

function addProduct() {

    const name = document.getElementById("newName").value.trim();
    const price = Number(document.getElementById("newPrice").value);
    const category = document.getElementById("newCategory").value.trim();
    const image = document.getElementById("newImage").value.trim();

    if (!name || !category || !image ||
        !Number.isFinite(price) || price <= 0) {

        alert("Please enter valid product details.");
        return;
    }

    const newId = Date.now();

    products.push({
        id: newId,
        name: name,
        category: category,
        variants: [{
            id: newId + 1,
            name: name,
            price: price,
            image: image
        }]
    });

    renderProducts();
    renderAdminProducts();

    document.getElementById("newName").value = "";
    document.getElementById("newPrice").value = "";
    document.getElementById("newCategory").value = "";
    document.getElementById("newImage").value = "";

    alert("Product added successfully!");
}

// 13. ADMIN PRODUCT LIST

function renderAdminProducts() {

    const admin = document.getElementById("adminProducts");
    if (!admin) return;

    admin.innerHTML = products.map(product => `

       function renderAdminProducts() {

    const admin = document.getElementById("adminProducts");

    if (!admin) return;

    admin.innerHTML = products.map(product => {

        return `
            <div class="admin-product">

                <h4>${escapeHTML(product.name)}</h4>

                <p>Models: ${product.variants.length}</p>

                <button onclick="deleteProduct(${product.id})">
                    Delete Product
                </button>

            </div>
        `;

    }).join("");
}
    `).join("");
}

// 14. DELETE PRODUCT

function deleteProduct(id) {

    if (!confirm("Delete this product?")) return;

    products = products.filter(p => p.id !== id);

    const validIds = new Set(
        products.flatMap(p => p.variants.map(v => v.id))
    );

    cart = cart.filter(item => validIds.has(item.id));

    renderProducts();
    renderCart();
    renderAdminProducts();
}

// 15. ACCOUNT

function register() {
    alert("Registration is not required to place an order.");
}

function login() {
    alert("Login is not required to place an order.");
}

function logout() {
    document.getElementById("userStatus").innerText =
        "Not logged in";
}

// 16. SAFE TEXT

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

document.addEventListener("DOMContentLoaded", function() {

    renderProducts();
    renderCart();
    renderOrders();
    renderAdminProducts();

});
```
