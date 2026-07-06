async function renderCart(){
  const res = await api.get('/api/cart', {cache:'no-cache'});
  const container = document.getElementById('cart');
  if(!res || !res.items) return container.innerHTML = '<p>Your cart is empty.</p>';
  container.innerHTML = '';
  let total = 0;
  res.items.forEach(i=>{
    const div = document.createElement('div');
    div.innerHTML = `
      <div style="display:flex;gap:12px;align-items:center;border-bottom:1px solid #eee;padding:12px 0">
        <img src="${i.product.imageUrl||'/assets/placeholder.png'}" style="width:80px;height:60px;object-fit:cover">
        <div style="flex:1">
          <strong>${i.product.name}</strong>
          <div>${toCurrency(i.product.price)}</div>
        </div>
        <div>
          <input type="number" value="${i.quantity}" min="1" data-id="${i.product._id}" class="qty">
          <button data-id="${i.product._id}" class="remove">Remove</button>
        </div>
      </div>
    `;
    container.appendChild(div);
    total += i.product.price * i.quantity;
  });
  const t = document.createElement('div'); t.innerHTML = `<h3>Total: ${toCurrency(total)}</h3>`;
  container.appendChild(t);
  container.querySelectorAll('.qty').forEach(inp=>inp.addEventListener('change', async e=>{
    const id=e.target.dataset.id; const q=Number(e.target.value);
    await api.put('/api/cart/update',{productId:id,quantity:q}, true);
    renderCart();
  }));
  container.querySelectorAll('.remove').forEach(btn=>btn.addEventListener('click', async e=>{
    const id=e.target.dataset.id;
    await api.del('/api/cart/remove/'+id, true);
    renderCart();
  }));
}

window.addEventListener('load', renderCart);
