// ================================
// DATA PRODUK (sementara hardcode)
// ================================
if (!localStorage.getItem("products")) {
    const defaultProducts = [
        {
            id: 1,
            name: "Nasi Goreng Spesial",
            price: 15000,
            image: "https://images.unsplash.com/photo-1604908177573-81822d6f99f8?auto=format&fit=crop&w=700&q=60"
        },
        {
            id: 2,
            name: "Ayam Geprek",
            price: 18000,
            image: "https://images.unsplash.com/photo-1600166897854-59c881b93856?auto=format&fit=crop&w=700&q=60"
        },
        {
            id: 3,
            name: "Mie Goreng",
            price: 12000,
            image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=700&q=60"
        }
    ];
    localStorage.setItem("products", JSON.stringify(defaultProducts));
}

// ================================
// RENDER PRODUK PADA INDEX
// ================================
function renderProducts() {
    const productList = document.getElementById("productList");
    const products = JSON.parse(localStorage.getItem("products")) || [];

    productList.innerHTML = "";

    products.forEach(product => {
        const card = document.createElement("div");
        card.classList.add("product-card");

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <h3>${product.name}</h3>
            <p>Rp ${product.price.toLocaleString()}</p>
            <button onclick="addToCart(${product.id})">Tambah ke Keranjang</button>
        `;

        productList.appendChild(card);
    });
}

// ================================
// KERANJANG / CART
// ================================
function addToCart(id) {
    const products = JSON.parse(localStorage.getItem("products"));
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Berhasil ditambahkan ke keranjang!");
}

// ================================
// RENDER KERANJANG PADA cart.html
// ================================
function renderCart() {
    const cartList = document.getElementById("cartList");
    const totalPriceEl = document.getElementById("totalPrice");
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    let total = 0;

    cartList.innerHTML = "";

    cart.forEach(item => {
        total += item.price * item.qty;

        const row = document.createElement("div");
        row.classList.add("cart-item");

        row.innerHTML = `
            <img src="${item.image}" class="cart-img">
            <h4>${item.name}</h4>
            <p>Rp ${item.price.toLocaleString()}</p>
            <div class="qty-box">
                <button onclick="changeQty(${item.id}, -1)">-</button>
                <span>${item.qty}</span>
                <button onclick="changeQty(${item.id}, 1)">+</button>
            </div>
            <strong>Rp ${(item.price * item.qty).toLocaleString()}</strong>
        `;

        cartList.appendChild(row);
    });

    totalPriceEl.innerText = "Total: Rp " + total.toLocaleString();
}

// ================================
// UPDATE QTY
// ================================
function changeQty(id, amount) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const item = cart.find(i => i.id === id);

    item.qty += amount;
    if (item.qty <= 0) cart = cart.filter(i => i.id !== id);

    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}
function showPaymentDetails() {
    const method = document.getElementById("paymentMethod").value;
    const detailsBox = document.getElementById("paymentDetails");

    let html = "";

    if (method === "Transfer Bank") {
        html = `
            <h4>Transfer Bank</h4>
            <p>Bank BRI - 08297454730372</p>
            <p>a/n Andro Josua Pratama Sagala</p>
        `;
    } else if (method === "QRIS") {
        html = `
            <h4>QRIS Pembayaran</h4>
            <img src="qris.png" class="qris-img">
            <p>Scan untuk melakukan pembayaran</p>
        `;
    } else if (method === "E-Wallet") {
        html = `
            <h4>E-Wallet</h4>
            <p>DANA: 0812-3456-7890</p>
            <p>OVO : 0812-3456-7890</p>
            <p>Gopay: 0812-3456-7890</p>
        `;
    } else {
        html = ""; // COD tidak perlu detail
    }

    detailsBox.innerHTML = html;
}

// ================================
// CHECKOUT
// ================================
function checkout() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        alert("Keranjang masih kosong");
        return;
    }

    // Simpan cart sebagai data invoice
    localStorage.setItem("invoiceData", JSON.stringify(cart));

    // Reset cart
    localStorage.removeItem("cart");

    // Redirect ke invoice.html
    window.location.href = "invoice.html";
}


function renderInvoice() {
    const box = document.getElementById("invoiceDetails");

    const payment = localStorage.getItem("paymentMethod");
    const total = localStorage.getItem("lastTotal");

    box.innerHTML = `
        <p><strong>Metode Pembayaran:</strong> ${payment}</p>
        <p><strong>Total Pembayaran:</strong> Rp ${parseInt(total).toLocaleString()}</p>
        <p>Silakan selesaikan pembayaran sesuai instruksi pada metode yang dipilih.</p>
    `;
}

// ================================
// ADD PRODUCT (ADMIN)
// ================================
const addProductForm = document.getElementById("addProductForm");

if (addProductForm) {
    addProductForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("productName").value;
        const price = parseInt(document.getElementById("productPrice").value);
        const imageFile = document.getElementById("productImage").files[0];

        const reader = new FileReader();
        reader.onloadend = function () {
            const newProduct = {
                id: Date.now(),
                name: name,
                price: price,
                image: reader.result    // base64 image
            };

            const products = JSON.parse(localStorage.getItem("products")) || [];
            products.push(newProduct);
            localStorage.setItem("products", JSON.stringify(products));

            alert("Produk berhasil ditambahkan!");
            window.location.href = "index.html";
        };

        reader.readAsDataURL(imageFile);
    });
}
function checkout() {
    const paymentMethod = document.getElementById("paymentMethod").value;

    if (!paymentMethod) {
        alert("Silakan pilih metode pembayaran terlebih dahulu");
        return;
    }

    alert("Pesanan berhasil dibuat dengan metode pembayaran: " + paymentMethod);
    localStorage.removeItem("cart");
    window.location.href = "index.html";
}
function loadInvoice() {
    const data = JSON.parse(localStorage.getItem("invoiceData")) || [];
    const container = document.getElementById("invoiceData");

    if (data.length === 0) {
        container.innerHTML = "<p>Tidak ada data invoice.</p>";
        return;
    }

    let total = 0;
    let html = "<ul>";

    data.forEach(item => {
        html += `
            <li>
            <img src="${item.image}" width="60">
            ${item.name} - ${item.price} x ${item.qty}
            </li>
        `;
        total += item.price * item.qty;
    });

    html += `</ul><h3>Total Pembayaran: Rp ${total.toLocaleString()}</h3>`;
    container.innerHTML = html;
}
