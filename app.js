// Savatdagi mahsulotlar sonini hisoblash
let cartCount = 0;
const cartDisplay = document.getElementById('cart-count');
const addButtons = document.querySelectorAll('.add-to-cart');

addButtons.forEach(button => {
    button.addEventListener('click', () => {
        cartCount++;
        cartDisplay.innerText = cartCount;
        
        // Effekt uchun
        button.innerText = "Qo'shildi!";
        button.style.background = "#e67e22";
        
        setTimeout(() => {
            button.innerText = "Savatga qo'shish";
            button.style.background = "#27ae60";
        }, 1000);
    });
});

// Mobil menyuni ochish (Gamburger menyu)
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    // Mobil menyu bosilganda ko'rsatish yoki yashirish
    if (navLinks.style.display === "flex") {
        navLinks.style.display = "none";
    } else {
        navLinks.style.display = "flex";
        navLinks.style.flexDirection = "column";
        navLinks.style.position = "absolute";
        navLinks.style.top = "70px";
        navLinks.style.left = "0";
        navLinks.style.width = "100%";
        navLinks.style.background = "white";
        navLinks.style.padding = "20px";
        navLinks.style.boxShadow = "0 5px 10px rgba(0,0,0,0.1)";
    }
});

// Skrol qilganda menyuni avtomatik yopish
window.onscroll = () => {
    if (window.innerWidth <= 400) {
        navLinks.style.display = "none";
    }
}