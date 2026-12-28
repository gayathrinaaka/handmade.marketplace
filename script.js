// ======================================
// HANDMADE HUB - MAIN JAVASCRIPT
// ======================================

// Default products with 4 models each

const defaultProducts = [
    {
        id: 1,
        name: "Handmade Necklace",
        category: "Jewelry",
        variants: [
            {id:101, name:"Pearl Necklace", price:450,
             image:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400"},
            {id:102, name:"Beaded Necklace", price:350,
             image:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400"},
            {id:103, name:"Oxidized Necklace", price:550,
             image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400"},
            {id:104, name:"Terracotta Necklace", price:650,
             image:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400"}
        ]
    },
    {
        id: 2,
        name: "Decorative Pot",
        category: "Decor",
        variants: [
            {id:201, name:"Clay Pot", price:350,
             image:"https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=400"},
            {id:202, name:"Painted Pot", price:500,
             image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=400"},
            {id:203, name:"Flower Pot", price:450,
             image:"https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400"},
            {id:204, name:"Designer Pot", price:700,
             image:"https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=400"}
        ]
    },
    {
        id: 3,
        name: "Handmade Painting",
        category: "Art",
        variants: [
            {id:301, name:"Nature Painting", price:850,
             image:"https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400"},
            {id:302, name:"Abstract Painting", price:950,
             image:"https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400"},
            {id:303, name:"Canvas Painting", price:1100,
             image:"https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=400"},
            {id:304, name:"Traditional Painting", price:750,
             image:"https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=400"}
        ]
    },
    {
        id: 4,
        name: "Handmade Bag",
        category: "Bags",
        variants: [
            {id:401, name:"Cotton Bag", price:450,
             image:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400"},
            {id:402, name:"Jute Bag", price:550,
             image:"https://images.unsplash.com/photo-1544816155-12df9643f363?w=400"},
            {id:403, name:"Crochet Bag", price:750,
             image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400"},
            {id:404, name:"Designer Bag", price:850,
             image:"https://images.unsplash.com/photo-1591561954557-26941169b49e?w=400"}
        ]
    }
];

// ======================================
// LOCAL STORAGE
// ======================================

function loadData(key, fallback) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : fallback;
    } catch (error) {
        return fallback;
    }
}

let products = loadData("products", null);
let cart = loadData("cart", []);
let orders = loadData("orders", []);
let users = loadData("users", []);
let currentUser = loadData("currentUser", null);

// Convert previously saved products into the new model structure
if (!Array.isArray(products)) {
    products = defaultProducts;
} else {
    products = products.map((p, index) => {
        if (Array.isArray(p.variants)) {
            return p;
        }

        return {
            id: p.id || index + 1,
            name: p.name,
            category: p.category || "Other",
            variants: [{
                id: (p.id || index + 1) * 1000 + 1,
                name: "Classic Model",
                price: Number(p.price) || 0,
                image: p.image || "https://placehold.co/400x300"
            }]
        };
    });
}

// Convert old cart entries to the new model structure
cart = Array.isArray(cart) ? cart.map(item => {
    if (item.variantId) return item;

    return {
        productId: item.id,
        variantId: item.id * 1000 + 1,
        productName: item.name,
        modelName: "Classic Model",
        price: Number(item.price) || 0,
        image: item.image || "",
        quantity: Number(item.quantity) || 1
    };
}) : [];

function saveData() {
    localStorage.setItem("products", JSON.stringify(products));
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
}

// ======================================
// SECURITY HELPER FOR DISPLAY TEXT
// ======================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&":"&amp;",
        "<":"&lt;",
        ">":"&gt;",
        '"':"&quot;",
        "'":"&#39;"
    })[char]);
}

// ======================================
// PRODUCT DISPLAY
// ======================================

function renderProducts() {

    const search = document.getElementById("search").value.toLowerCase();
    const category = document.getElementById("category").value;

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(search) &&
        (category === "All" || p.category === category)
    );

    document.getElementById("productList").innerHTML =
        filtered.map(p => {

            const first = p.variants[0];

            return `
            <div class="product">

                <img id="image-${p.id}"
                     src="${escapeHTML(first.image)}"
                     alt="${escapeHTML(p.name)}">

                <h3>${escapeHTML(p.name)}</h3>

                <p class="model-name" id="model-${p.id}">
                    ${escapeHTML(first.name)}
                </p>

                <p>
                    Price: ₹<span id="price-${p.id}">
                    ${first.price}</span>
                </p>

                <select class="model-select"
                        id="variant-${p.id}"
                        onchange="updateVariantDisplay(${p.id})">

                    ${p.variants.map(v => `
                        <option value="${v.id}">
                            ${escapeHTML(v.name)}
                        </option>
                    `).join("")}

                </select>

                <button onclick="addToCart(${p.id})">
                    Add to Cart
                </button>

            </div>`;
        }).join("") || "<p>No products found.</p>";

    renderAdmin();
}

// ======================================
// MODEL SELECTION
// ======================================

function updateVariantDisplay(productId) {

    const product = products.find(p => p.id === productId);
    if (!product) return;

    const selectedId = Number(
        document.getElementById("variant-" + productId).value
    );

    const variant = product.variants.find(v => v.id === selectedId);
    if (!variant) return;

    document.getElementById("image-" + productId).src = variant.image;
    document.getElementById("model-" + productId).innerText = variant.name;
    document.getElementById("price-" + productId).innerText = variant.price;
}

// ======================================
// ADD TO CART
// ======================================

function addToCart(productId) {

    const product = products.find(p => p.id === productId);
    if (!product) return;

    const selectedId = Number(
        document.getElementById("variant-" + productId).value
    );

    const variant = product.variants.find(v => v.id === selectedId);
    if (!variant) return;

    const existing = cart.find(item =>
        item.variantId === variant.id
    );

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            productId: product.id,
            variantId: variant.id,
            productName: product.name,
            modelName: variant.name,
            price: variant.price,
            image: variant.image,
            quantity: 1
        });
    }

    saveData();
    renderCart();

    alert(variant.name + " added to cart!");
}

// ======================================
// CART DISPLAY
// ======================================

function renderCart() {

    let total = 0;

    document.getElementById("cartItems").innerHTML =
        cart.map(item => {

            total += item.price * item.quantity;

            return `
            <div class="cart-item">

                <h3>${escapeHTML(item.productName)}</h3>

                <p>Model: ${escapeHTML(item.modelName)}</p>

                <p>Price: ₹${item.price}</p>

                <button onclick="changeQuantity(${item.variantId},-1)">
                    -
                </button>

                ${item.quantity}

                <button onclick="changeQuantity(${item.variantId},1)">
                    +
                </button>

                <p>Subtotal: ₹${item.price * item.quantity}</p>

                <button onclick="removeItem(${item.variantId})">
                    Remove
                </button>

            </div>`;
        }).join("") || "<p>Your cart is empty.</p>";

    document.getElementById("total").innerText = total;

    document.getElementById("cartCount").innerText =
        cart.reduce((sum, item) => sum + item.quantity, 0);
}

// ======================================
// CHANGE QUANTITY
// ======================================

function changeQuantity(variantId, amount) {

    const item = cart.find(p => p.variantId === variantId);
    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(variantId);
        return;
    }

    saveData();
    renderCart();
}

// ======================================
// REMOVE ITEM
// ======================================

function removeItem(variantId) {

    cart = cart.filter(p => p.variantId !== variantId);

    saveData();
    renderCart();
}

// ======================================
// PLACE ORDER
// NO LOGIN OR REGISTRATION REQUIRED
// ======================================

function openCheckout() {

    if (cart.length === 0) {
        alert("Your cart is empty. Please add products first.");
        return;
    }

    document.getElementById("checkoutForm").hidden = false;
    document.getElementById("orderSuccess").hidden = true;

    document.getElementById("checkoutForm").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

function closeCheckout() {
    document.getElementById("checkoutForm").hidden = true;
}

// ======================================
// CONFIRM ORDER
// ======================================

function confirmOrder() {

    const name = document.getElementById("customerName").value.trim();

    const location = document.getElementById("customerLocation").value.trim();

    if (!name || !location) {
        alert("Please enter your name and delivery location.");
        return;
    }

    if (cart.length === 0) {
        alert("Your cart is empty.");
        closeCheckout();
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const order = {
        id: Date.now(),
        customerName: name,
        location: location,
        items: cart.map(item => ({...item})),
        total: total,
        date: new Date().toLocaleString(),
        status: "Order Placed"
    };

    orders.push(order);

    cart = [];

    saveData();

    renderCart();
    renderOrders();

    document.getElementById("checkoutForm").hidden = true;

    document.getElementById("orderSuccess").hidden = false;

    document.getElementById("customerName").value = "";
    document.getElementById("customerLocation").value = "";

    document.getElementById("orderSuccess").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// ======================================
// ORDER HISTORY
// ======================================

function renderOrders() {

    document.getElementById("orderList").innerHTML =
        orders.map(order => `

        <div class="product">

            <h3>Order #${order.id}</h3>

            <p>Customer: ${escapeHTML(order.customerName || "Customer")}</p>

            <p>Delivery Location:
                ${escapeHTML(order.location || "")}
            </p>

            <p>Date: ${escapeHTML(order.date)}</p>

            <p>Status: ${escapeHTML(order.status)}</p>

            <h4>Ordered Products</h4>

            ${order.items.map(item => `
                <p>
                    ${escapeHTML(item.productName)}
                    - ${escapeHTML(item.modelName)}
                    × ${item.quantity}
                    = ₹${item.price * item.quantity}
                </p>
            `).join("")}

            <h3>Total: ₹${order.total}</h3>

        </div>

        `).join("") || "<p>No orders found.</p>";
}

// ======================================
// CUSTOMER REGISTRATION
// ======================================

function register() {

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const password = document.getElementById("regPassword").value;

    if (!name || !email || password.length < 6) {
        alert("Enter all details. Password must have at least 6 characters.");
        return;
    }

    if (users.some(u => u.email === email)) {
        alert("Email already registered.");
        return;
    }

    users.push({name, email, password});

    saveData();

    alert("Registration successful! Please login.");
}

// ======================================
// CUSTOMER LOGIN
// ======================================

function login() {

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const user = users.find(u =>
        u.email === email && u.password === password
    );

    if (!user) {
        alert("Invalid email or password.");
        return;
    }

    currentUser = {
        name: user.name,
        email: user.email
    };

    saveData();
    updateAccount();

    alert("Login successful!");
}

// ======================================
// LOGOUT
// ======================================

function logout() {

    currentUser = null;

    saveData();
    updateAccount();
}

function updateAccount() {

    document.getElementById("userStatus").innerText =
        currentUser
        ? "Welcome, " + currentUser.name
        : "Not logged in";
}

// ======================================
// ADMIN - ADD PRODUCT
// ======================================

function addProduct() {

    if (!currentUser ||
        currentUser.email !== "admin@handmadehub.com") {

        alert("Admin access required.");
        return;
    }

    const name = document.getElementById("newName").value.trim();

    const price = Number(document.getElementById("newPrice").value);

    const category = document.getElementById("newCategory").value.trim();

    const image = document.getElementById("newImage").value.trim();

    if (!name || !category || !Number.isFinite(price) || price <= 0) {
        alert("Enter valid product details.");
        return;
    }

    if (image && !/^https:\/\//i.test(image)) {
        alert("Please enter a valid HTTPS image URL.");
        return;
    }

    const newId = Date.now();

    products.push({
        id: newId,
        name: name,
        category: category,
        variants: [{
            id: newId * 10,
            name: "Classic Model",
            price: price,
            image: image || "https://placehold.co/400x300?text=Handmade"
        }]
    });

    saveData();
    renderProducts();

    document.getElementById("newName").value = "";
    document.getElementById("newPrice").value = "";
    document.getElementById("newCategory").value = "";
    document.getElementById("newImage").value = "";

    alert("Product added successfully!");
}

// ======================================
// ADMIN - DISPLAY PRODUCTS
// ======================================

function renderAdmin() {

    const container = document.getElementById("adminProducts");

    container.innerHTML = products.map(p => `

        <div class="product">

            <h3>${escapeHTML(p.name)}</h3>

            <p>Category: ${escapeHTML(p.category)}</p>

            <p>Models: ${p.variants.length}</p>

            <button onclick="deleteProduct(${p.id})">
                Delete Product
            </button>

        </div>

    `).join("");
}

// ======================================
// ADMIN - DELETE PRODUCT
// ======================================

function deleteProduct(id) {

    if (!currentUser ||
        currentUser.email !== "admin@handmadehub.com") {

        alert("Admin access required.");
        return;
    }

    products = products.filter(p => p.id !== id);

    const product = products.find(p => p.id === id);

    if (product) {
        const variantIds = product.variants.map(v => v.id);
        cart = cart.filter(item => !variantIds.includes(item.variantId));
    }

    saveData();

    renderProducts();
    renderCart();
}

// ======================================
// INITIALIZE WEBSITE
// ======================================

function init() {

    saveData();

    renderProducts();
    renderCart();
    renderOrders();
    updateAccount();
}

init();
