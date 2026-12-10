

let cart = []; 

const cartBox = document.getElementById("cart");
const fon = document.getElementById("fon");
const cartItems = document.getElementById("cartItems");
const countEl = document.getElementById("count");
const totalEl = document.getElementById("total");


const addBtns = document.querySelectorAll(".add");

addBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const food = btn.parentElement;

        const name = food.querySelector("h3").textContent;
        const price = Number(food.querySelector("p").textContent.replace("$", ""));
        const img = food.querySelector("img").src;

        
        const item = cart.find(function (i) {
            return i.name === name;
        });

        if (item) {
            item.qty++;
        } else {
            cart.push({ name: name, price: price, img: img, qty: 1 });
        }

        showCart();


        btn.textContent = "Added ✓";
        setTimeout(function () {
            btn.textContent = "Add to cart";
        }, 1000);
    });
});



function showCart() {
    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty">Cart is empty</p>';
    }

    cart.forEach(function (item, index) {
        total += item.price * item.qty;
        count += item.qty;

        cartItems.innerHTML += `
            <div class="cart-item">
                <img src="${item.img}" alt="">
                <div class="info">
                    <h4>${item.name}</h4>
                    <p>$${item.price}</p>
                </div>
                <div class="qty">
                    <button onclick="minus(${index})">-</button>
                    <b>${item.qty}</b>
                    <button onclick="plus(${index})">+</button>
                </div>
            </div>
        `;
    });

    totalEl.textContent = total;
    countEl.textContent = count;
}


function plus(index) {
    cart[index].qty++;
    showCart();
}

function minus(index) {
    cart[index].qty--;
    if (cart[index].qty === 0) {
        cart.splice(index, 1); // удаляем товар
    }
    showCart();
}



function openCart() {
    cartBox.classList.add("open");
    fon.classList.add("open");
}

function closeCart() {
    cartBox.classList.remove("open");
    fon.classList.remove("open");
}

document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("close").addEventListener("click", closeCart);
fon.addEventListener("click", closeCart);



document.getElementById("clear").addEventListener("click", function () {
    cart = [];
    showCart();
});



document.getElementById("order").addEventListener("click", function () {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    alert("Thank you! Your order is $" + totalEl.textContent);
    cart = [];
    showCart();
    closeCart();
});
