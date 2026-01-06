
// Responsive Menu
const navMenu = document.querySelector('.nav__items');
const openBtn = document.getElementById('open__nav-btn');
const closeBtn = document.getElementById('close__nav-btn');

openBtn.addEventListener('click', () => {
    navMenu.classList.add('show');
    openBtn.style.display = 'none';
    closeBtn.style.display = 'inline-block';
});

closeBtn.addEventListener('click', () => {
    navMenu.classList.remove('show');
    closeBtn.style.display = 'none';
    openBtn.style.display = 'inline-block';
});


// Scroll
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});


// Latest Update Section List
const listItems = document.querySelectorAll(".list-item li");
const images = document.querySelectorAll(".list-image img");

listItems[0].classList.add("active");
images.forEach((img, index) => {
    img.style.display = index === 0 ? "block" : "none";
});

listItems.forEach((item, index) => {
    item.addEventListener("click", () => {

        listItems.forEach(li => li.classList.remove("active"));

        images.forEach(img => img.style.display = "none");

        item.classList.add("active");
        images[index].style.display = "block";
    });
});

