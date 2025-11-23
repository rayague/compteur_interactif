// ws.js — WebSocket client for real-time updates
const wsValueEl = document.getElementById('ws-value');
const wsInc = document.getElementById('ws-inc');
const wsDec = document.getElementById('ws-dec');
const wsStatus = document.getElementById('ws-status');

function wsUrl() {
  const protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
  return protocol + '//' + location.host + '/ws';
}

let socket = null;

function connect() {
  socket = new WebSocket(wsUrl());
  
  socket.addEventListener('open', () => {
    wsStatus.textContent = '🟢 Connecté';
    wsStatus.classList.remove('animate-pulse', 'text-yellow-400', 'text-red-400');
    wsStatus.classList.add('text-green-400');
  });
  
  socket.addEventListener('message', (ev) => {
    try {
      const obj = JSON.parse(ev.data);
      if (typeof obj.value !== 'undefined') {
        wsValueEl.textContent = obj.value;
      }
    } catch (e) {
      console.warn('ws parse error:', e);
    }
  });
  
  socket.addEventListener('close', () => {
    wsStatus.textContent = '🔴 Déconnecté';
    wsStatus.classList.remove('text-green-400', 'text-yellow-400');
    wsStatus.classList.add('text-red-400', 'animate-pulse');
    setTimeout(connect, 2000);
  });
  
  socket.addEventListener('error', (e) => {
    console.warn('ws error:', e);
  });
}

function sendWsAction(action) {
  if (!socket || socket.readyState !== WebSocket.OPEN) return;
  socket.send(JSON.stringify({action}));
}

wsInc.addEventListener('click', () => sendWsAction('inc'));
wsDec.addEventListener('click', () => sendWsAction('dec'));

connect();
