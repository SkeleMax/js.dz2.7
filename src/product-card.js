import Handlebars from 'handlebars';

const source = `
<li class="product-item" data-id="{{id}}">
  <h2>{{name}}</h2>
  <p>Цена: \${{price}}</p>
  <p>{{description}}</p>
  <button type="button" class="delete-btn">Удалить</button>
</li>
`;

export const productCardTemplate = Handlebars.compile(source);