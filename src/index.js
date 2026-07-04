import { products } from '../data.js';
import { productCardTemplate } from './product-card.js';

let currentProducts = [...products];

const productListEl = document.querySelector('#product-list');
const productFormEl = document.querySelector('#product-form');

function renderProducts() {
  const markup = currentProducts.map(product => productCardTemplate(product)).join('');
  productListEl.innerHTML = markup;
}

productFormEl.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = event.target.elements.name.value;
  const price = event.target.elements.price.value;
  const description = event.target.elements.description.value;

  const newProduct = {
    id: Date.now(),
    name,
    price: Number(price),
    description,
  };

  currentProducts.push(newProduct);
  renderProducts();
  productFormEl.reset();
});

productListEl.addEventListener('click', (event) => {
  if (event.target.classList.contains('delete-btn')) {
    const parentLi = event.target.closest('.product-item');
    const productId = Number(parentLi.dataset.id);

    currentProducts = currentProducts.filter(product => product.id !== productId);
    renderProducts();
  }
});

renderProducts();