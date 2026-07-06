// Small helper utilities for the frontend
const api = {
  get: (url) => fetch(url).then(r => r.json()),
  post: (url, data, auth=false) => fetch(url, {method:'POST',headers:Object.assign({'Content-Type':'application/json'}, auth?{Authorization:'Bearer '+localStorage.getItem('token')}:{}),body:JSON.stringify(data)}).then(r=>r.json()),
  put: (url, data, auth=false) => fetch(url, {method:'PUT',headers:Object.assign({'Content-Type':'application/json'}, auth?{Authorization:'Bearer '+localStorage.getItem('token')}:{}),body:JSON.stringify(data)}).then(r=>r.json()),
  del: (url, auth=false) => fetch(url, {method:'DELETE',headers: auth?{Authorization:'Bearer '+localStorage.getItem('token')}:{} }).then(r=>r.json())
};

function toCurrency(n){return '$'+Number(n).toFixed(2)}

// Expose
window.api = api;
window.toCurrency = toCurrency;
