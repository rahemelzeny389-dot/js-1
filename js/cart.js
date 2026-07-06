 function refreshCart(){
 let cart = JSON.parse(localStorage.getItem('cart')) || [];
 let cartItemsContainer = document.querySelector('.cart-items-container');
// if (document.querySelector('.cart-items-container')) {
//     refreshCart();
// }
 cartItemsContainer.innerHTML = '';
 cart.forEach(item => {
   cartItemsContainer.innerHTML += `
     <div class="cart-item-2c">
     <img src="${item.img}" alt="${item.name}">
     <div class="cart-item-details">
       <h4>${item.name}</h4>
       <p>Price: $${item.price}</p>
       <p>Quantity: ${item.quantity}</p>
       <span>Total: $${(item.price * item.quantity)}</span>
       <div class="cart-item-controls">
       <button class="plus" data-id="${item.id}">+</button>
       
         <button class="minus" data-id="${item.id}">-</button>
         </div>
        
         <button class="remove" data-id="${item.id}">Remove</button>
       </div>
     </div>
   `;
 });
 let total = cart.reduce((sum, item) =>{
return sum + (item.price * item.quantity);
} , 0);
document.querySelector(".total-price").innerHTML = `Total: $${total}`;
    
}
refreshCart();
// location.reload();
// window.refreshCart = refreshCart;
document.addEventListener("click", function(e){
 if (e.target.classList.contains("remove")) {
        let id = Number(e.target.dataset.id);
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        cart = cart.filter(item => item.id !== id);
        localStorage.setItem("cart", JSON.stringify(cart));
        refreshCart();
        badge();
        if (typeof refreshCart === "function") {
            refreshCart();
        }
    }
});
let favoriteItems = document.querySelector(".fovorites-items");
let favoriteProducts = JSON.parse(localStorage.getItem("favorites")) || [];
function displayFavorite() {
    
    let favoriteProducts = JSON.parse(localStorage.getItem("favorites")) || [];
    favoriteItems.innerHTML = "";
    favoriteProducts = favoriteProducts.filter(item => item !== null);
    favoriteProducts.forEach((item) => {
        favoriteItems.innerHTML += `
        <div class="favorite-item2">
            <img src="${item.image}" alt="">
            <div class="favorite-item-details">
            <h4>${item.name}</h4>
            <p> ${item.price}$</p>
            <button class="remove-favorite" data-id="${item.id}">Remove</button>
            </div>
        </div>
        `;
    });
}
displayFavorite();
 document.addEventListener("click", function(e){
 if (e.target.classList.contains("remove-favorite")) {
        let id = Number(e.target.dataset.id);
        let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
        favorites = favorites.filter(item => item.id !== id);
        localStorage.setItem("favorites", JSON.stringify(favorites));
        displayFavorite();
    }
});
       