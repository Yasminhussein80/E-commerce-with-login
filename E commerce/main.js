let account = document.querySelector(".account");
let user = document.querySelector(".user");
let popup = document.querySelector(".popup");
let popup2 = document.querySelector(".popup2");
let user_panel = document.querySelector(".user_panel");
let toLog = document.querySelector(".toLog");
let toSign = document.querySelector(".toSign");
let signup = document.querySelector(".signUp");
let login = document.querySelector(".login");
let emailInput = document.querySelectorAll(".email");
let accMakerbtn = document.querySelectorAll(".accMakerbtn")
let close = document.querySelector(".close");
let close_panel = document.querySelector(".close_panel");
let logout = document.querySelector(".logout");
let new_account = document.querySelector(".new_account");
let userEmailText = document.querySelector(".user_email");
let avatar = document.querySelector(".avatar");


account.addEventListener("click", ()=>{
    popup.style.display = "flex";
     // always login first
    login.style.display = "block";
    signup.style.display = "none";
});
close.addEventListener("click", ()=>{
    popup.style.display = "none";
});

toSign.addEventListener("click", (e)=>{
    e.preventDefault();
    login.style.display = "none";
    signup.style.display = "block";
});
toLog.addEventListener("click", (e)=>{
    e.preventDefault();
    signup.style.display = "none";
    login.style.display = "block";
});

accMakerbtn.forEach(e => {
    e.addEventListener("click", ()=>{
    popup.style.display = "none";
    account.style.display = "none";
    user.style.display = "flex";
    let form = e.closest(".form");
    let email = form.querySelector(".email");
    let value = email.value;
    user.innerHTML = value.charAt(0).toUpperCase();
    userEmailText.innerHTML = value;
    avatar.innerHTML = value.charAt(0).toUpperCase();

    
});
    });

user.addEventListener("click", ()=>{
    popup2.style.display = "block";
    user_panel.style.right = 0 ;
});
close_panel.addEventListener("click", ()=>{
    popup2.style.display = "none";
});
logout.addEventListener("click", ()=>{
    popup2.style.display = "none";
    user.style.display = "none";
    account.style.display ="block";
});
new_account.addEventListener("click", ()=>{
    popup2.style.display = "none";
    popup.style.display= "flex";
});

// email validation
let valid_email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
emailInput.forEach((input) => {
    // create error message for each input
    let error = document.createElement("p");
    error.style.color = "red";
    error.style.fontSize = "12px";
    error.style.margin = "0";
    input.insertAdjacentElement("afterend", error);

    input.addEventListener("input", () => {
        let value = input.value;

        if (value === "") {
            error.textContent = "";
            input.style.border = "";
        } 
        else if (!valid_email.test(value)) {
            error.textContent = "Please enter a valid email";
            input.style.border = "3px solid red";
        } 
        else {
            error.textContent = "";
            input.style.border = "3px solid green";
        }
    });

});

// password validation
let signPass = signup.querySelector(".sign_pass");

let error = document.createElement("p");
error.style.color = "red";
error.style.fontSize = "12px";
error.style.margin = "0";
signPass.insertAdjacentElement("afterend", error);

signPass.addEventListener("input", () => {

    let value = signPass.value;

    let hasLetter = /[A-Za-z]/.test(value);
    let hasNumber = /[0-9]/.test(value);
    let hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(value);
    let hasLength = value.length >= 6;

    if (value === "") {
        error.textContent = "";
        signPass.style.border = "";
    }
    else if (!hasLength) {
        error.textContent = "Password must be at least 6 characters";
        signPass.style.border = "3px solid red";
    }
    else if (!hasLetter) {
        error.textContent = "Password must contain letters";
        signPass.style.border = "3px solid red";
    }
    else if (!hasNumber) {
        error.textContent = "Password must contain a number";
        signPass.style.border = "3px solid red";
    }
    else if (!hasSymbol) {
        error.textContent = "Password must contain a special character";
        signPass.style.border = "3px solid red";
    }
    else {
        error.textContent = "";
        signPass.style.border = "3px solid green";
    }

    checkFormValid();
});


// username generation
let first_name = signup.querySelector(".first_name");
let last_name = signup.querySelector(".last_name");
let username = signup.querySelector(".user_name");

function generateUsername() {

    let f = first_name.value.trim();
    let l = last_name.value.trim();

    if (f === "" || l === "") {
        username.value = "";
        return;
    }

    let randomNum = Math.floor(100 + Math.random() * 900);

    username.value =
        f[0].toUpperCase() +
        l[0].toUpperCase() +
        randomNum;
    checkFormValid();
}

first_name.addEventListener("input", generateUsername);
last_name.addEventListener("input", generateUsername);


// disable signupbtn
let signupBtn = signup.querySelector(".signupbtn");
let email = signup.querySelector(".email");

function checkFormValid() {

    let allFilled =
        first_name.value.trim() !== "" &&
        last_name.value.trim() !== "" &&
        username.value.trim() !== "" &&
        email.value.trim() !== "" &&
        signPass.value.trim() !== "";

    let emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value);

    let hasLetter = /[A-Za-z]/.test(signPass.value);
    let hasNumber = /[0-9]/.test(signPass.value);
    let hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(signPass.value);
    let hasLength = signPass.value.length >= 6;

    let passValid = hasLetter && hasNumber && hasSymbol && hasLength;

    let userValid = username.value.trim() !== "";

    if (allFilled && emailValid && passValid && userValid) {
        signupBtn.disabled = false;
        signupBtn.style.opacity = "1";
        signupBtn.style.cursor = "pointer";
    } else {
        signupBtn.disabled = true;
        signupBtn.style.opacity = "0.5";
        signupBtn.style.cursor = "not-allowed";
    }
}

checkFormValid();

// disable loginbtn
let loginBtn = document.querySelector(".loginbtn");
let loginEmail = document.querySelector(".login .email");
let loginPass = document.querySelector(".login .login_pass");

function checkLoginValid() {

    let allFilled =
        loginEmail.value.trim() !== "" &&
        loginPass.value.trim() !== "";

    if (allFilled) {
        loginBtn.disabled = false;
        loginBtn.style.opacity = "1";
        loginBtn.style.cursor = "pointer";
    } else {
        loginBtn.disabled = true;
        loginBtn.style.opacity = "0.5";
        loginBtn.style.cursor = "not-allowed";
    }
}
[loginEmail, loginPass].forEach(input => {
    input.addEventListener("input", checkLoginValid);
});
checkLoginValid();

/////////////////////// make catrs///////////////////////////////
const products = [
    { id: 1, name: "ariana perfum", price: 50, img: "photos/ariana perfum.jfif", category: "perfumes"},
    { id: 2, name: "sweat pant", price: 20, img: "photos/sweat_pant.jfif", category: "clothes" },
    { id: 3, name: "rare beauty bluser", price: 45, img: "photos/blusher.jfif", category: "makeup" },
    { id: 4, name: "maibllen mascara", price: 12, img: "photos/mascara.jfif", category: "makeup" },
    { id: 5, name: "dior au de sauvage", price: 35, img: "photos/dior.jfif", category: "perfumes" },
    { id: 6, name: "komra perfum", price: 22, img: "photos/komra.jfif", category: "perfumes" },
    { id: 7, name: "scarf", price: 5.5, img: "photos/scarf.jfif", category: "clothes" },
    { id: 8, name: "coco channel perfum", price: 110, img: "photos/coco_chanel.jfif", category: "perfumes" },
    { id: 9, name: "mac lipstick", price: 30, img: "photos/lipstick.jfif", category: "makeup" },
    { id: 10, name: "tank top", price: 19, img: "photos/tank top.jfif", category: "clothes" },
    { id: 11, name: "victoria secret perfum", price: 64, img: "photos/victoria perfum.jfif", category: "perfumes" }
];

let gallery = document.querySelector(".gallery");

function renderProducts(arr) {
    gallery.innerHTML = "";

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    arr.forEach(product => {

        gallery.innerHTML += `
            <div class="card">
                <img src="${product.img}" width="150">
                <h3>${product.name}</h3>
                <p>${product.price} $</p>
                <button data-id="${product.id}" class="AddToCart">
                    Add to Cart
                </button>
            </div>`
        ;
    });

    let buttons = document.querySelectorAll(".AddToCart");

    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            let id = btn.dataset.id;
            let selectedProduct = products.find(p => p.id == id);
            addToCart(selectedProduct);
        });
    });
}

renderProducts(products);

let switchLis = document.querySelectorAll(".switch li");

switchLis.forEach(li => {
    li.addEventListener("click", function () {

        switchLis.forEach(el => el.classList.remove("active"));
        this.classList.add("active");

        let category = this.dataset.category;

        if (category === "all") {
            renderProducts(products);
        } else {
            let filtered = products.filter(p => p.category === category);
            renderProducts(filtered);
        }
    });
});

let cartIcon = document.querySelector(".cart");

cartIcon.addEventListener("click", () => {
    window.location.href = "cart.html";
});

function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let existing = cart.find(p => p.id === product.id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    renderProducts(products);
    updateCartCount();
}

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let total = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartIcon.setAttribute("data-count", total);
}
updateCartCount();