// --------- CART HELPERS USING sessionStorage ---------

function getCart() {
    const cartJSON = sessionStorage.getItem("cart");
    return cartJSON ? JSON.parse(cartJSON) : [];
}

function saveCart(cart) {
    sessionStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartStatus() {
    const cart = getCart();
    const cartStatus = document.getElementById("cartStatus");
    if (cartStatus) {
        cartStatus.textContent = `Cart: ${cart.length} item${cart.length !== 1 ? "s" : ""}`;
    }
}

function addClassToCart(className) {
    const cart = getCart();
    cart.push({ name: className });
    saveCart(cart);
    updateCartStatus();
    alert(`${className} was added to your cart.`);
}

function displayCartInModal() {
    const cart = getCart();
    const cartItemsList = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    if (!cartItemsList || !cartTotal) return;

    cartItemsList.innerHTML = "";

    if (cart.length === 0) {
        const li = document.createElement("li");
        li.textContent = "Your cart is empty.";
        cartItemsList.appendChild(li);
        cartTotal.textContent = "";
        return;
    }

    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.textContent = `${index + 1}. ${item.name}`;
        cartItemsList.appendChild(li);
    });

    cartTotal.textContent = `Total classes: ${cart.length}`;
}

function clearCart() {
    sessionStorage.removeItem("cart");
    updateCartStatus();
    displayCartInModal();
}

function processOrder() {
    const cart = getCart();

    if (cart.length === 0) {
        alert("Your cart is empty. Add a class before processing the order.");
        return;
    }

    const classNames = cart.map(item => item.name).join(", ");

    alert(`Thank you! Your order has been processed for: ${classNames}.`);
    sessionStorage.removeItem("cart");
    updateCartStatus();
    displayCartInModal();
}

// --------- CUSTOM ORDER FORM USING localStorage (ABOUT PAGE) ---------

function saveCustomOrderToLocalStorage(orderData) {
    // Save the most recent order
    localStorage.setItem("customOrder", JSON.stringify(orderData));

    // Also keep a history list if you want
    const existing = localStorage.getItem("customOrderHistory");
    const orders = existing ? JSON.parse(existing) : [];
    orders.push(orderData);
    localStorage.setItem("customOrderHistory", JSON.stringify(orders));
}

// --------- SUBSCRIBE FORM USING localStorage (FOOTER) ---------

function saveSubscriptionEmail(email) {
    localStorage.setItem("lastSubscribedEmail", email);

    const existing = localStorage.getItem("subscribedEmails");
    const emails = existing ? JSON.parse(existing) : [];
    emails.push({ email: email, subscribedAt: new Date().toISOString() });
    localStorage.setItem("subscribedEmails", JSON.stringify(emails));
}

// --------- MAIN EVENT LISTENERS ---------

document.addEventListener("DOMContentLoaded", () => {
    // ----- CLASS CART (classes.html) -----
    const addButtons = document.querySelectorAll(".addCartBtn");
    addButtons.forEach(button => {
        button.addEventListener("click", () => {
            const card = button.closest(".class-card");
            if (!card) return;
            const titleElement = card.querySelector("h3");
            const className = titleElement ? titleElement.textContent.trim() : "Class";
            addClassToCart(className);
        });
    });

    updateCartStatus();

    const viewCartBtn = document.getElementById("viewCart");
    const cartModal = document.getElementById("cartModal");
    const closeCart = document.getElementById("closeCart");

    if (viewCartBtn && cartModal && closeCart) {
        viewCartBtn.addEventListener("click", () => {
            displayCartInModal();
            cartModal.style.display = "block";
        });

        closeCart.addEventListener("click", () => {
            cartModal.style.display = "none";
        });

        window.addEventListener("click", (event) => {
            if (event.target === cartModal) {
                cartModal.style.display = "none";
            }
        });
    }

    const clearCartBtn = document.getElementById("clearCart");
    if (clearCartBtn) {
        clearCartBtn.addEventListener("click", clearCart);
    }

    const processOrderBtn = document.getElementById("processOrder");
    if (processOrderBtn) {
        processOrderBtn.addEventListener("click", processOrder);
    }

    // ----- CUSTOM ORDER FORM (about.html) -----
    const customOrderForm = document.getElementById("customOrderForm");
    if (customOrderForm) {
        customOrderForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const orderData = {
                name: document.getElementById("customerName").value.trim(),
                email: document.getElementById("customerEmail").value.trim(),
                phone: document.getElementById("customerPhone").value.trim(),
                preferredClass: document.getElementById("preferredClass").value,
                orderDetails: document.getElementById("orderDetails").value.trim(),
                preferredContact: document.getElementById("preferredContact").value,
                timestamp: new Date().toISOString()
            };

            saveCustomOrderToLocalStorage(orderData);

            alert("Your custom order has been saved. We will contact you soon!");

            customOrderForm.reset();
        });
    }

    // ----- SUBSCRIBE FORM (footer on pages) -----
    const subscribeBtn = document.getElementById("subscribeBtn");
    const subscribeEmailInput = document.getElementById("subscribeEmail");

    if (subscribeBtn && subscribeEmailInput) {
        subscribeBtn.addEventListener("click", () => {
            const email = subscribeEmailInput.value.trim();
            if (email === "") {
                alert("Please enter an email address.");
                return;
            }

            saveSubscriptionEmail(email);
            alert("Thank you for subscribing!");
            subscribeEmailInput.value = "";
        });
    }
});
