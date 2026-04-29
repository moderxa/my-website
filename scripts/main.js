document.addEventListener('DOMContentLoaded', function() {
    console.log('Сайт полностью загружен');
    
    // Анимация для карточек
    const cards = document.querySelectorAll('.feature-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `all 0.5s ease ${index * 0.1}s`;
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100);
    });
});
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Форма отправлена! (Это демо, данные никуда не отправляются)');
        this.reset();
    });
}
// Галерея изображений
const images = [
    'https://picsum.photos/id/101/800/400',   // Пейзаж
    'https://picsum.photos/id/102/800/400',   // Природа
    'https://picsum.photos/id/103/800/400',   // Водопад
    'https://picsum.photos/id/104/800/400',   // Собака
    'https://picsum.photos/id/105/800/400',   // Цветок
    'https://picsum.photos/id/106/800/400'    // Горы
];

let currentImageIndex = 0;

function updateGallery() {
    const mainImage = document.getElementById('mainImage');
    const currentIndexSpan = document.getElementById('currentIndex');
    
    if (mainImage) {
        mainImage.src = images[currentImageIndex];
        currentIndexSpan.textContent = currentImageIndex + 1;
    }
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % images.length;
    updateGallery();
}

function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
    updateGallery();
}

function setImage(index) {
    currentImageIndex = index;
    updateGallery();
}

// Создаем миниатюры
function createThumbnails() {
    const thumbnailsDiv = document.getElementById('thumbnails');
    if (thumbnailsDiv) {
        images.forEach((img, index) => {
            const thumb = document.createElement('img');
            thumb.src = img;
            thumb.alt = `Thumbnail ${index + 1}`;
            thumb.onclick = () => setImage(index);
            thumbnailsDiv.appendChild(thumb);
        });
    }
}

// Запускаем создание миниатюр при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    createThumbnails();
    updateGallery();
});
