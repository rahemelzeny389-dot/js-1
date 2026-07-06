 
//////////////////////////////////////////////////////////////////////////////////
 
const username = localStorage.getItem("username")
if (username) {
    document.querySelector(".brand").textContent = `Welcome:  ${username}`
    document.querySelector(".brand").removeAttribute("href")
    document.querySelector(".brand").classList.add("welcome")
    document.querySelector(".brand").style.fontSize = "18px"
    document.querySelector(".brand").style.color = "black"
    document.querySelector(".brand").style.fontWeight = "thick"
    document.querySelector(".brand").style.width = "150px"
    document.querySelector(".brand2").style.display = "none"
    document.querySelector(".brand").style.background = "none"
    
}
const logoutBtn = document.querySelector(".b-logout")
if (username) {
    logoutBtn.style.display = "block"
} else {
    logoutBtn.style.display = "none"
}
logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("username")
    localStorage.removeItem("password")
    localStorage.removeItem("cart")
    localStorage.removeItem("email")
    window.location.href = "register.html"
})
// /////////////////////////
let allProducts = document.querySelector(".products-container")
let products = [
    {
        id: 1,
        name: " iphone 17 pro max",
        price: 2500,
        image: "./Images/2.jpg"

    },
    {
     id: 2,
        name: " iphone 17 pro",
        price: 2000,
        image: "./Images/3.jpg"
    },
    {
        id: 3,
        name: " iphone 17",
        price: 1500,
        image: "./Images/4.jpg"
    },
    {
        id: 4,
        name: " iphone 16 pro max",
        price: 1800,
        image: "./Images/5.jpg"
    },
    {
        id: 5,
        name: " iphone 16 pro",
        price: 1500,
        image: "./Images/6.jpg"
    },
    {
        id: 6,
        name: " iphone 16",
        price: 1200,
        image: "./Images/7.jpg"
    },
    {
        id: 7,
        name: "watch series 11",
        price: 1000,
        image: "./Images/8.jpg"
    },
    {
        id: 8,
        name: "watch series 10",
        price: 800,
        image: "./Images/9.jpg"
    },
    {
        id: 9,
        name: "watch SE 3",
        price: 1600,
        image: "./Images/10.jpg"
    }

]
if (allProducts) {
function displayProducts() {
    let productsUI = products.map((item) => {
        return ` <div class="product-card">
        <img src="${item.image}" alt="Product 1">
        <div class="product-info"> 
        <h3>${item.name}</h3>
        <span class="price">price: ${item.price}</span>
        <button class="add-to-cart" data-id="${item.id}">Add to Cart</button>
        <button class="add-to-favorites" data-id="${item.id}">Favorites</button>
        </div>
    </div>`
    })
    allProducts.innerHTML = productsUI.join("")
}
// ////////
if (allProducts) {
    displayProducts();
}
}
// /////////////////////////////////
let searchInput = document.querySelector("#search")
 if (searchInput) {
searchInput.addEventListener("input", function (u) {
     let cards = document.querySelectorAll(".product-card")
    let searchValue = u.target.value.toLowerCase()
    cards.forEach((card) => {
        let productName = card.querySelector("h3").textContent.toLowerCase()
        if (productName.includes(searchValue)) {
            card.style.display = "block"
        } else {
            card.style.display = "none"
        }
    })
})
 }
///////////////////////`///////
let cartIcons = document.querySelector(".cart-icon i")
if (username) {
    cartIcons.style.display = "block"
} else {
    cartIcons.style.display = "none"
}
 let cartDropdown = document.querySelector(".cart-dropdown")
cartIcons.addEventListener("click", function () {
    cartDropdown.classList.toggle("show")
})
/////////////////////////////
  
function AddToCart(id){
     
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let item = products.find(p => p.id === id)
    let product = cart.find(item => item.id === id)
    let user = localStorage.getItem("username");
    if(!user){
        window.location.href = "register.html"
        
    }

    if(product){
        product.quantity++;
    } else{
        cart.push({
            id: item.id,
            name:item.name,
            price:item.price,
            img:item.image,
            quantity: 1
        })
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart()
     badge()
}
document.addEventListener("click", function(e){
        if(e.target.classList.contains("add-to-cart")){
            let id = Number(e.target.dataset.id);
            AddToCart(id);
        }
    })

let cartItems = document.querySelector(".cart-items");
function displayCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cartItems.innerHTML = "";
    cart.forEach((item) => {
        cartItems.innerHTML +=`
       <div class="cart-items">
                    <h4 class="h-cart">${item.name}</h4>
                    <p class="p-cart">${item.price*item.quantity}$</p>
                     <button class="plus" data-id=${item.id}>+<button/>
                    <h2>piece : ${item.quantity} </h2>
                    <button class="minus" data-id=${item.id}>-<button/>
                </div>
                `
    })
}
let cartCount = document.querySelector(".badge")
function badge(){
     let cart = JSON.parse(localStorage.getItem("cart")) || [];
      
     let total = 0;
     cart.forEach(item =>{
        total += item.quantity
     })
     if(total > 0){
        cartCount.style.display = "block"
        cartCount.textContent = total;
     }else{
        cartCount.style.display = "none"
     }
}
badge()
displayCart()
if (allProducts) {
displayProducts()
}
document.addEventListener("click", function (e) {

   
    if (e.target.classList.contains("plus")) {
        let id = Number(e.target.dataset.id);

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        let product = cart.find(item => item.id === id);

        product.quantity++;

        localStorage.setItem("cart", JSON.stringify(cart));

        displayCart();
        if (typeof refreshCart === "function") {
            refreshCart();
        }

        badge();
    }

    
    if (e.target.classList.contains("minus")) {
        let id = Number(e.target.dataset.id);

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        let product = cart.find(item => item.id === id);

        product.quantity--;

        if (product.quantity <= 0) {
            cart = cart.filter(item => item.id !== id);
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        displayCart();
        if (typeof refreshCart === "function") {
            refreshCart();
        }
        badge();
    }

});
// /////////////////////////////////////////////
let favoritesBtn = document.querySelectorAll(".add-to-favorites");

favoritesBtn.forEach((btn) => {
    btn.addEventListener("click", function () {

        let user = localStorage.getItem("username");

        if (!user) {
            window.location.href = "register.html";
            return;
        }

        let card = this.closest(".product-card");

        let product = {
            id: Number(this.dataset.id),
            name: card.querySelector("h3").textContent,
            price: card.querySelector(".price").textContent,
            image: card.querySelector("img").src
        };

        let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

        let found = favorites.find(item => item.id === product.id);

        if (!found) {
            favorites.push(product);
            this.textContent = "Un Favorites";
        } else {
            favorites = favorites.filter(item => item.id !== product.id);
            this.textContent = "Favorites";
        }

        localStorage.setItem("favorites", JSON.stringify(favorites));
    });
});