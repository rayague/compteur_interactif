// polling.js — interacts with REST API and polls every 5 seconds
const pollValueEl = document.getElementById('poll-value');
const pollInc = document.getElementById('poll-inc');
const pollDec = document.getElementById('poll-dec');

async function fetchCounter() {
  try {
    const res = await fetch('/api/counter');
    const obj = await res.json();
    pollValueEl.textContent = obj.value;
  } catch (e) {
    console.warn('poll error', e);
  }
}

async function sendAction(action) {
  try {
    const res = await fetch('/api/update', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({action})
    });
    const obj = await res.json();
    pollValueEl.textContent = obj.value;
  } catch (e) {
    console.warn('sendAction error', e);
  }
}

pollInc.addEventListener('click', () => sendAction('inc'));
pollDec.addEventListener('click', () => sendAction('dec'));

// initial load
fetchCounter();
// poll every 5 seconds
setInterval(fetchCounter, 5000);
