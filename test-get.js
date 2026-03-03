const fetch = globalThis.fetch || require('node-fetch');

(async () => {
  try {
    const res = await fetch('http://localhost:3000/api/feedback');
    const data = await res.json();
    console.log('GET response length:', data.length);
    console.log(data[0]);
  } catch (err) {
    console.error('GET failed', err);
  }
})();
