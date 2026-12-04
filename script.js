const images = document.querySelectorAll('.project-image img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.lightbox-close');

// Відкриття зображення
images.forEach(image => {
    image.addEventListener('click', () => {
        lightboxImg.src = image.src;
        lightbox.style.display = 'flex';
    });
});

// Закриття через хрестик
closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

// Закриття при натисканні поза зображенням
lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
        lightbox.style.display = 'none';
    }
});

// Закриття клавішею Escape
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        lightbox.style.display = 'none';
    }
});