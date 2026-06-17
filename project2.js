let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartBtn = document.getElementById("cartBtn");
const cartSidebar = document.getElementById("cartSidebar");
const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");
const cartCount = document.getElementById("cartCount");
const addBtns = document.querySelectorAll(".add-cart");
const darkBtn = document.getElementById("darkModeBtn");
const filterBtns = document.querySelectorAll(".filter-btn");
const foodCards = document.querySelectorAll(".food-card");
const searchInput = document.getElementById("searchInput");
const toast = document.getElementById("toast");
const topBtn = document.getElementById("topBtn");
const loader = document.querySelector(".loader");

window.addEventListener("load", () => {
    setTimeout(() => {
        loader.style.display = "none";
    }, 1000);

    renderCart();

    if(localStorage.getItem("theme") === "dark"){
        document.body.classList.add("dark");
    }
});

cartBtn.addEventListener("click", () => {
    cartSidebar.classList.toggle("active");
});

darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});

addBtns.forEach(btn => {
    btn.addEventListener("click", () => {

        const name = btn.dataset.name;
        const price = Number(btn.dataset.price);

        const existing = cart.find(item => item.name === name);

        if(existing){
            existing.qty++;
        } else {
            cart.push({
                name,
                price,
                qty: 1
            });
        }

        saveCart();
        renderCart();
        showToast();
    });
});

function saveCart(){
    localStorage.setItem("cart", JSON.stringify(cart));
}

function renderCart(){

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach((item,index)=>{

        total += item.price * item.qty;
        count += item.qty;

        const div = document.createElement("div");

        div.style.marginBottom = "15px";

        div.innerHTML = `
            <h4>${item.name}</h4>
            <p>₹${item.price} × ${item.qty}</p>

            <button onclick="increaseQty(${index})">+</button>

            <button onclick="decreaseQty(${index})">-</button>

            <button onclick="removeItem(${index})">
                Remove
            </button>

            <hr>
        `;

        cartItems.appendChild(div);
    });

    totalPrice.innerText = total;
    cartCount.innerText = count;
}

function increaseQty(index){
    cart[index].qty++;
    saveCart();
    renderCart();
}

function decreaseQty(index){

    if(cart[index].qty > 1){
        cart[index].qty--;
    } else {
        cart.splice(index,1);
    }

    saveCart();
    renderCart();
}

function removeItem(index){
    cart.splice(index,1);
    saveCart();
    renderCart();
}

filterBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        filterBtns.forEach(b =>
            b.classList.remove("active")
        );

        btn.classList.add("active");

        const category = btn.dataset.category;

        foodCards.forEach(card => {

            if(category === "all" ||
               card.dataset.category === category){

                card.style.display = "block";

            } else {

                card.style.display = "none";
            }
        });
    });
});

searchInput.addEventListener("keyup", () => {

    const value = searchInput.value.toLowerCase();

    foodCards.forEach(card => {

        const title =
        card.querySelector("h3")
        .innerText
        .toLowerCase();

        if(title.includes(value)){
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});

function showToast(){

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
});

const checkoutBtn =
document.querySelector(".checkout-btn");

checkoutBtn.addEventListener("click", () => {

    if(cart.length === 0){
        alert("Cart is empty!");
        return;
    }

    alert("Order placed successfully!");

    cart = [];

    saveCart();
    renderCart();

    cartSidebar.classList.remove("active");
});

document.querySelector(".newsletter button")
.addEventListener("click", () => {

    const email =
    document.querySelector(".newsletter input").value;

    if(email === ""){
        alert("Enter email!");
    } else {
        alert("Subscribed Successfully!");
    }
});

document.querySelector(".contact form")
.addEventListener("submit", e => {

    e.preventDefault();

    alert("Message Sent Successfully!");

    e.target.reset();
});