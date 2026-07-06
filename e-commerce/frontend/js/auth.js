document.getElementById('loginForm')?.addEventListener('submit', async e=>{
  e.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const res = await api.post('/api/auth/login',{email,password});
  if(res.token){ localStorage.setItem('token', res.token); alert('Logged in'); location.href='/'; }
  else alert(res.message || 'Login failed');
});

document.getElementById('registerForm')?.addEventListener('submit', async e=>{
  e.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const phone = document.getElementById('phone')?.value;
  const address = document.getElementById('address')?.value;
  const res = await api.post('/api/auth/register',{name,email,password,phone,address});
  if(res.token){ localStorage.setItem('token', res.token); alert('Registered'); location.href='/'; }
  else alert(res.message || 'Registration failed');
});
