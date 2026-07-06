async function loadProducts(){
  const q = document.getElementById('q').value;
  const category = document.getElementById('category').value;
  const params = new URLSearchParams();
  if(q) params.set('q', q);
  if(category) params.set('category', category);
  const products = await api.get('/api/products?'+params.toString());
  const el = document.getElementById('products');
  el.innerHTML = '';
  products.forEach(p => {
    const node = document.createElement('div');
    node.className = 'product';
    node.innerHTML = `
      <img src="${p.imageUrl||'/assets/placeholder.png'}" alt="">
      <h3>${p.name}</h3>
      <p>${p.description||''}</p>
      <div>${toCurrency(p.price)}</div>
      <a class="btn" href="/product-details.html?id=${p._id}">View</a>
    `;
    el.appendChild(node);
  });
}

document.getElementById('searchBtn').addEventListener('click', loadProducts);
window.addEventListener('load', loadProducts);
