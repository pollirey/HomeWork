const images = [
    {
        id: 1,
        title: 'Горы',
        big: 'images/photo1.jpg',
        small: 'images/thumb1.jpg'
    },
    {
        id: 2,
        title: 'Море',
        big: 'images/photo2.jpg',
        small: 'images/thumb2.jpg'
    },
    {
        id: 3,
        title: 'Город',
        big: 'images/photo3.jpg',
        small: 'images/thumb3.jpg'
    },
    {
        id: 4,
        title: 'Лес',
        big: 'images/photo4.jpg',
        small: 'images/thumb4.jpg'
    }
];


const container = document.getElementById('thumbnails');
const mainImage = document.getElementById('mainImage');

function renderThumbnails(images) {
    container.innerHTML = '';
    
    images.forEach((image, index) => {
        const img = document.createElement('img');
        img.src = image.small;
        img.alt = `Фото ${image.id}: ${image.title}`;
        img.dataset.big = image.big;
        
        img.addEventListener('click', function() {
            const allImages = container.querySelectorAll('img');
        allImages.forEach(img => img.classList.remove('active'));

        this.classList.add('active');
          mainImage.src = image.big;
        });
        
        container.appendChild(img);
        
        if (index === 0) {
            img.classList.add('active');
            mainImage.src = image.big; 
        }
    });
};

renderThumbnails(images);
