async function loadProduct(){
  const id = new URLSearchParams(location.search).get('id');
  if(!id) return document.getElementById('product').innerText = 'No product specified';
  const p = await api.get('/api/products/'+id);
  const el = document.getElementById('product');
  el.innerHTML = `
    <div class="product-detail">
      <img src="${p.imageUrl||'/assets/placeholder.png'}" style="width:300px;float:left;margin-right:16px">
      <h2>${p.name}</h2>
      <p>${p.description}</p>
      <div>${toCurrency(p.price)}</div>
      <div>
        <input id="qty" type="number" value="1" min="1" style="width:80px">
        <button id="addBtn" class="btn">Add to Cart</button>
      </div>
    </div>
  `;
  document.getElementById('addBtn').addEventListener('click', async ()=>{
    const qty = Number(document.getElementById('qty').value)||1;
    const res = await api.post('/api/cart/add',{productId:id,quantity:qty}, true);
    alert('Added to cart');
  });
}
window.addEventListener('load', loadProduct);
