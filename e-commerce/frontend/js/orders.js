window.addEventListener('load', async ()=>{
  const res = await api.get('/api/orders');
  const el = document.getElementById('orders');
  if(!res || res.length===0) return el.innerHTML = '<p>No orders yet.</p>';
  el.innerHTML = res.map(o=>`<div style="border:1px solid #eee;padding:12px;margin-bottom:8px"><strong>Order ${o._id}</strong><div>${o.items.map(i=>`${i.name} x ${i.quantity}`).join(', ')}</div><div>Total: ${toCurrency(o.totalAmount)}</div><div>Status: ${o.status}</div></div>`).join('');
});
