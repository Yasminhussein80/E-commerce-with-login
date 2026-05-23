let cart = JSON.parse(localStorage.getItem("cart")) || [];
let container = document.querySelector(".cart_container");
let grandTotalDisplay = document.getElementById("grand_total");

function renderCart() {
    cart = JSON.parse(localStorage.getItem("cart")) || [];
    container.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        container.innerHTML += 
            `<div class="cart_item">
                <img src="${item.img}" alt="${item.name}">
                <div class="item_details">
                    <h3>${item.name}</h3>
                    <div class="item_price"> $ ${item.price.toFixed(2)}</div>
                    <div class="quantity_controls">
                        <button onclick="decrease(${index})">−</button>
                        <span>${item.quantity}</span>
                        <button onclick="increase(${index})">+</button>
                    </div>
                </div>
                <span onclick="removeItem(${index})" style="cursor:pointer">🗑️</span>
            </div>`
        ;
    });

    grandTotalDisplay.innerText = `$ ${total.toFixed(2)}`;
}
window.increase = (i) => {
    cart[i].quantity++;
    saveCart();
};

window.decrease = (i) => {
    if (cart[i].quantity > 1) cart[i].quantity--;
    else cart.splice(i, 1);
    saveCart();
};

window.removeItem = (i) => {
    cart.splice(i, 1);
    saveCart();
};

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

renderCart();

let checkoutBtn = document.querySelector(".checkout_btn");
let checkoutModal = document.querySelector(".checkout_modal");
let closeCheckout = document.querySelector(".close_checkout");
let finalTotal = document.getElementById("final_total");

checkoutBtn.addEventListener("click", () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    finalTotal.innerText = `Total: $ ${total.toFixed(2)}`;

    checkoutModal.style.display = "flex";
});

closeCheckout.addEventListener("click", () => {
    checkoutModal.style.display = "none";
});

let confirmOrder = document.querySelector(".confirm_order");

confirmOrder.addEventListener("click", () => {
    let name = document.querySelector(".checkout_name").value;
    let address = document.querySelector(".checkout_address").value;
    let phone = document.querySelector(".checkout_phone").value;

    if (!name || !address || !phone) {
        alert("Please fill all fields");
        return;
    }

    let order = {
        id: Date.now(),
        name,
        address,
        phone,
        items: JSON.parse(localStorage.getItem("cart")) || [],
        total: document.getElementById("final_total").innerText
    };

    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(order);

    localStorage.setItem("orders", JSON.stringify(orders));

    localStorage.removeItem("cart");

    alert("Order placed successfully 🎉");

    window.location.reload();
});