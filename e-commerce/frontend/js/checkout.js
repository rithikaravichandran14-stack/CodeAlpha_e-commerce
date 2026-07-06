window.addEventListener('load', async ()=>{
  const res = await api.get('/api/cart');
  const el = document.getElementById('checkout');
  if(!res || !res.items || res.items.length===0) return el.innerHTML = '<p>Cart empty</p>';
  let total = 0;
  el.innerHTML = '<ul>'+res.items.map(i=>{ total+=i.product.price*i.quantity; return `<li>${i.product.name} x ${i.quantity} - ${toCurrency(i.product.price*i.quantity)}</li>` }).join('')+'</ul>';
  el.innerHTML += `<h3>Total: ${toCurrency(total)}</h3>`;
  document.getElementById('placeOrder').addEventListener('click', async ()=>{
    const r = await api.post('/api/orders/place', {}, true);
    if(r._id) { alert('Order placed'); location.href='/orders.html'; }
    else alert(r.message || 'Error');
  });
});
