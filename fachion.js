document.addEventListener("DOMContentLoaded", function() {
    let cartCount = 0;
    const cartButton = document.querySelector(".add-to-cart");
    const cartCounter = document.createElement("span");
    cartCounter.id = "cart-counter";
    cartCounter.style.background = "red";
    cartCounter.style.color = "white";
    cartCounter.style.padding = "5px 10px";
    cartCounter.style.borderRadius = "50%";
    cartCounter.style.marginLeft = "10px";
    cartCounter.textContent = cartCount;
    
    document.querySelector(".cart-icon").appendChild(cartCounter);
    
    cartButton.addEventListener("click", function() {
        cartCount++;
        cartCounter.textContent = cartCount;
        showCartPopup();
    });

    function showCartPopup() {
        const popup = document.createElement("div");
        popup.textContent = "Product added to cart!";
        popup.style.position = "fixed";
        popup.style.bottom = "20px";
        popup.style.right = "20px";
        popup.style.background = "green";
        popup.style.color = "white";
        popup.style.padding = "10px";
        popup.style.borderRadius = "5px";
        popup.style.zIndex = "1000";
        document.body.appendChild(popup);
        setTimeout(() => popup.remove(), 2000);
    }

    // Search functionality
    const searchInput = document.querySelector("#search-input");
    searchInput.addEventListener("keyup", function() {
        let filter = searchInput.value.toLowerCase();
        let products = document.querySelectorAll(".product");
        let found = false;
        products.forEach(product => {
            let productName = product.querySelector("h2").textContent.toLowerCase();
            if (productName.includes(filter)) {
                product.style.display = "block";
                found = true;
            } else {
                product.style.display = "none";
            }
        });
        document.querySelector("#no-results").style.display = found ? "none" : "block";
    });

    // No results message
    const noResults = document.createElement("div");
    noResults.id = "no-results";
    noResults.textContent = "No matching products found.";
    noResults.style.textAlign = "center";
    noResults.style.marginTop = "20px";
    noResults.style.display = "none";
    document.body.appendChild(noResults);
});
