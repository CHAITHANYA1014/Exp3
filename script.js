let cart = [];

// Function to toggle the cart popup
function toggleCart() {
    const cartPopup = document.getElementById('cart-popup');
    cartPopup.style.display = cartPopup.style.display === 'none' || !cartPopup.style.display ? 'flex' : 'none';
    updateCart();
}

// Function to update cart items and total
function updateCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');

    // Clear existing items
    cartItemsContainer.innerHTML = '';
    
    // Add items to cart popup
    let total = 0;
    cart.forEach(item => {
        const itemElement = document.createElement('p');
        itemElement.textContent = `${item.name} - $${item.price}`;
        cartItemsContainer.appendChild(itemElement);
        total += item.price;
    });

    // Update cart count and total
    cartCount.textContent = cart.length;
    cartTotal.textContent = total.toFixed(2);
}

// Function to add items to the cart
function addToCart(id, name, price) {
    cart.push({ id, name, price });
    updateCart();
}

// Function to checkout (dummy function for now)
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Thank you for your purchase!");
        cart = []; // Clear the cart
        updateCart();
        toggleCart(); // Close the cart popup
    }
}
