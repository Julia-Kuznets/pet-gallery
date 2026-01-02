// Константы для API
const API_URL = 'https://dog.ceo/api/breeds/image/random/12';

// Элементы DOM
const loadButton = document.getElementById('load-btn');
const galleryContainer = document.getElementById('gallery');
const loaderElement = document.getElementById('loader');
const errorMessage = document.getElementById('error-msg');

/**
 * Функция для создания HTML-разметки одной картинки
 * @param {string} imageUrl - ссылка на изображение
 * @returns {HTMLElement} - готовый DOM-элемент
 */
function createGalleryItem(imageUrl) {

    const itemElement = document.createElement('div');
    itemElement.classList.add('gallery__item');


    const imgElement = document.createElement('img');
    imgElement.classList.add('gallery__image');
    imgElement.src = imageUrl;
    imgElement.alt = 'Случайный котик';


    itemElement.appendChild(imgElement);

    return itemElement;
}

/**
 * Основная асинхронная функция загрузки данных
 */
async function fetchAndRenderImages() {
    loadButton.disabled = true;
    errorMessage.classList.add('hidden');
    galleryContainer.innerHTML = '';
    loaderElement.classList.remove('hidden');

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`Ошибка HTTP: ${response.status}`);
        }

        const data = await response.json();

        data.message.forEach(imageUrl => {
            const galleryItem = createGalleryItem(imageUrl);
            galleryContainer.appendChild(galleryItem);
        });

    } catch (error) {
        console.error('Ошибка при загрузке:', error);
        errorMessage.classList.remove('hidden');
    } finally {
        loaderElement.classList.add('hidden');
        loadButton.disabled = false;
    }
}


loadButton.addEventListener('click', (event) => {
    event.preventDefault();
    fetchAndRenderImages();
});