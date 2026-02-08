// This function sits outside so the HTML button can "see" it for the popup
function openCheckout() {
    window.location.href = "checkout.html";
}

window.onload = function() {
    
    // --- 1. IMAGE SWAPPER LOGIC ---
    const urlParams = new URLSearchParams(window.location.search);
    const productImgName = urlParams.get('img'); 
    const mainImgElement = document.getElementById('main-product-img');

    if (productImgName && mainImgElement) {
        mainImgElement.src = "./" + productImgName;
        console.log("Image swapped to:", productImgName);
    }

    // --- 2. SIZE SELECTOR LOGIC ---
    const sizeButtons = document.querySelectorAll('.size-btn');
    const displayLabel = document.getElementById('selected-size');

    sizeButtons.forEach(btn => {
        btn.onclick = function() {
            sizeButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            if(displayLabel) {
                displayLabel.innerText = this.innerText;
            }
        };
    });

    // --- 3. QUANTITY SELECTOR LOGIC ---
    const minus = document.querySelector('.minus');
    const plus = document.querySelector('.plus');
    const input = document.getElementById('qty-input');

    if(plus && minus && input) {
        plus.onclick = function() {
            input.value = parseInt(input.value) + 1;
        };

        minus.onclick = function() {
            let current = parseInt(input.value);
            if(current > 1) {
                input.value = current - 1;
            }
        };
    }

    // --- 4. ADD TO CART POPUP LOGIC ---
    const addToCartBtn = document.querySelector('.btn-outline');
    const cartPopup = document.getElementById('cart-popup');

    if(addToCartBtn && cartPopup) {
        addToCartBtn.onclick = function() {
            cartPopup.classList.add('show');
            setTimeout(() => {
                cartPopup.classList.remove('show');
            }, 4000);
        };
    }
    // Add this as the first thing inside window.onload
const loader = document.getElementById('loader');
if (loader) {
    loader.classList.add('loader-hidden');
}
};