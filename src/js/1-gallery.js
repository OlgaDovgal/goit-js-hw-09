import { images } from './gallery-data';
import SimpleLightbox from 'simplelightbox';
const markup = images.map(({ preview, original, description }) => {
  return `<li class="gallery-item">
    <a class="gallery-link" href="${original}">
      <img
        class="gallery-image"
        src="${preview}"
        alt="${description}"/>
    </a>
  </li>`;
});
const imagesListEl = document.querySelector('.gallery');
imagesListEl.insertAdjacentHTML('afterbegin', markup.join(''));
new SimpleLightbox('.gallery a', {
  captionsData: 'alt',
  captionDelay: 250,
});
