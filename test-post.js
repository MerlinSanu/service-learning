const fetch = globalThis.fetch || require('node-fetch');

(async () => {
  try {
    const res = await fetch('http://localhost:3000/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'NodeTest', rating: '5', comment: 'Test from node script' })
    });

    const text = await res.text();
    console.log('POST response:', text);
  } catch (err) {
    console.error('POST failed', err);
  }
})();
