//grabin the elements from the DOM
const menuBtn = document.querySelector('.mobile-menu-button');
const mobileMenu = document.querySelector('.mobile-menu');

//event listener for the menu button
menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle("hidden");
});


//image carousel
const imageCarousel = [
    "assets/waves.png",
    "assets/waterDrain.jpg",
    "assets/laboratory.jpg",
    "assets/grasswitwater.jpg",
    "assets/construction.png"
]

currentImageIndex = 0;

//grabbing the buttons and background image element
const buttonLeft = document.querySelector('.button-arrow-left');
const buttonRight = document.querySelector('.button-arrow-right');
const backgroundImage = document.querySelector('.background-image');

//event listener for the left button
buttonLeft.addEventListener('click', () => {
    currentImageIndex--;
    if (currentImageIndex < 0) {
        currentImageIndex = imageCarousel.length - 1;
    }
    backgroundImage.style.backgroundImage = `url('${imageCarousel[currentImageIndex]}')`;
});

//event listener for the right button
buttonRight.addEventListener('click', () => {
    currentImageIndex++;    
    if (currentImageIndex >= imageCarousel.length) {
        currentImageIndex = 0;
    }
    backgroundImage.style.backgroundImage = `url('${imageCarousel[currentImageIndex]}')`;
});