
let products = JSON.parse(localStorage.getItem("products")) || [
    {id:1,name:"Handmade Necklace",price:450,category:"Jewelry",image:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400"},
    {id:2,name:"Decorative Pot",price:650,category:"Decor",image:"https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=400"},
    {id:3,name:"Handmade Painting",price:850,category:"Art",image:"https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400"},
    {id:4,name:"Crafted Bag",price:550,category:"Bags",image:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400"}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];
let users = JSON.parse(localStorage.getItem("users")) || [];
let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;

function saveData() {
    localStorage.setItem("products", JSON.stringify(products));
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
}

function renderProducts() {
    const search = document.getElementById("search").value.toLowerCase();
    const category = document.getElementById("category").value;

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(search) &&
        (category === "All" || p.category === category)
    );

    document.getElementById("productList").innerHTML =
        filtered.map(p => `
        <div class="product">
            <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}">
            <h3>${escapeHTML(p.name)}</h3>
            <p>₹${p.price}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>`).join("") || "No products found.";

    renderAdmin();
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&":"&amp;", "<":"&lt;", ">":"&gt;",
        '"':"&quot;", "'":"&#39;"
    })[char]);
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) existing.quantity++;
    else cart.push({...product, quantity:1});

    saveData();
    renderCart();
}

function renderCart() {
    let total = 0;

    document.getElementById("cartItems").innerHTML =
        cart.map(item => {
            total += item.price * item.quantity;

            return `
            <div class="product">
                ${escapeHTML(item.name)}
                ₹${item.price}
                <button onclick="changeQuantity(${item.id},-1)">-</button>
                ${item.quantity}
                <button onclick="changeQuantity(${item.id},1)">+</button>
                <button onclick="removeItem(${item.id})">Remove</button>
            </div>`;
        }).join("") || "Your cart is empty.";

    document.getElementById("total").innerText = total;
    document.getElementById("cartCount").innerText =
        cart.reduce((sum,item) => sum + item.quantity,0);
}

function changeQuantity(id, amount) {
    const item = cart.find(p => p.id === id);
    if (!item) return;

    item.quantity += amount;
    if (item.quantity <= 0) removeItem(id);
    else {
        saveData();
        renderCart();
    }
}

function removeItem(id) {
    cart = cart.filter(p => p.id !== id);
    saveData();
    renderCart();
}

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

    users.push({name,email,password});
    saveData();
    alert("Registration successful! Please login.");
}

function login() {
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        alert("Invalid email or password.");
        return;
    }

    currentUser = {name:user.name,email:user.email};
    saveData();
    updateAccount();
    alert("Login successful!");
}

function logout() {
    currentUser = null;
    saveData();
    updateAccount();
}

function updateAccount() {
    document.getElementById("userStatus").innerText =
        currentUser ? "Welcome, " + currentUser.name : "Not logged in";
}

function checkout() {
    if (!currentUser) {
        alert("Please login before placing an order.");
        location.hash = "account";
        return;
    }

    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    const total = cart.reduce(
        (sum,item) => sum + item.price * item.quantity,0
    );

    const order = {
        id:Date.now(),
        email:currentUser.email,
        items:cart.map(item => ({...item})),
        total,
        date:new Date().toLocaleString(),
        status:"Placed"
    };

    orders.push(order);
    cart = [];

    saveData();
    renderCart();
    renderOrders();

    alert("Order placed successfully! Demo order only.");
}

function renderOrders() {
    const myOrders = currentUser
        ? orders.filter(o => o.email === currentUser.email)
        : [];

    document.getElementById("orderList").innerHTML =
        myOrders.map(o => `
        <div class="product">
            <h3>Order #${o.id}</h3>
            <p>Date: ${escapeHTML(o.date)}</p>
            <p>Total: ₹${o.total}</p>
            <p>Status: ${escapeHTML(o.status)}</p>
        </div>`).join("") || "No orders found.";
}

function addProduct() {
    if (!currentUser || currentUser.email !== "admin@handmadehub.com") {
        alert("Admin access required. This is a frontend demo, not secure authorization.");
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
        alert("Please use an HTTPS image URL.");
        return;
    }

    products.push({
        id:Date.now(),name,price,category,
        image:image || "https://placehold.co/400x300?text=Handmade"
    });

    saveData();
    renderProducts();

    alert("Product added successfully!");
}

function renderAdmin() {
    document.getElementById("adminProducts").innerHTML =
        products.map(p => `
        <div class="product">
            ${escapeHTML(p.name)} - ₹${p.price}
            <button onclick="deleteProduct(${p.id})">Delete</button>
        </div>`).join("");
}

function deleteProduct(id) {
    if (!currentUser || currentUser.email !== "admin@handmadehub.com") {
        alert("Admin access required.");
        return;
    }

    products = products.filter(p => p.id !== id);
    cart = cart.filter(p => p.id !== id);

    saveData();
    renderProducts();
    renderCart();
}

function init() {
    renderProducts();
    renderCart();
    updateAccount();
    renderOrders();
}

init();
