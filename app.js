const els = {
  zoneInput: document.getElementById('zone-input'),
  addBtn: document.getElementById('add-btn'),
  statusMsg: document.getElementById('status-msg'),
  zoneList: document.getElementById('zone-list'),
  localTime: document.getElementById('local-time'),
  localDate: document.getElementById('local-date')
};

const defaultZones = [
  'America/Mexico_City',
  'America/New_York',
  'Europe/Madrid',
  'Asia/Tokyo'
];

const state = {
  zones: [...defaultZones]
};

function isValidTimeZone(zone) {
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: zone }).format();
    return true;
  } catch (error) {
    return false;
  }
}

function getOffsetMinutes(date, zone) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: zone,
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  }).formatToParts(date);
  const map = {};
  parts.forEach((part) => {
    if (part.type !== 'literal') {
      map[part.type] = part.value;
    }
  });
  const zoneUtc = Date.UTC(
    Number(map.year),
    Number(map.month) - 1,
    Number(map.day),
    Number(map.hour),
    Number(map.minute),
    Number(map.second)
  );
  return (zoneUtc - date.getTime()) / 60000;
}

function formatOffset(diffMinutes) {
  const sign = diffMinutes >= 0 ? '+' : '-';
  const abs = Math.abs(diffMinutes);
  const hours = Math.floor(abs / 60);
  const minutes = Math.round(abs % 60);
  return `${sign}${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

function formatZoneTime(date, zone) {
  const time = new Intl.DateTimeFormat('es-ES', {
    timeZone: zone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).format(date);

  const dateText = new Intl.DateTimeFormat('es-ES', {
    timeZone: zone,
    weekday: 'short',
    day: '2-digit',
    month: 'short'
  }).format(date);

  const localOffset = -date.getTimezoneOffset();
  const zoneOffset = getOffsetMinutes(date, zone);
  const diff = zoneOffset - localOffset;
  return { time, dateText, diff };
}

function updateLocal(date) {
  const time = new Intl.DateTimeFormat('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).format(date);
  const dateText = new Intl.DateTimeFormat('es-ES', {
    weekday: 'short',
    day: '2-digit',
    month: 'short'
  }).format(date);
  els.localTime.textContent = time;
  els.localDate.textContent = dateText;
}

function setStatus(message) {
  els.statusMsg.textContent = message;
}

function clearStatus() {
  els.statusMsg.textContent = '';
}

function addZone() {
  const zone = els.zoneInput.value.trim();
  if (!zone) {
    setStatus('Ingresa una zona horaria IANA.');
    return;
  }
  if (!isValidTimeZone(zone)) {
    setStatus('Zona invalida. Usa un formato IANA valido.');
    return;
  }
  if (state.zones.includes(zone)) {
    setStatus('Esa zona ya esta en la lista.');
    return;
  }
  state.zones.push(zone);
  els.zoneInput.value = '';
  clearStatus();
  render();
}

function removeZone(zone) {
  state.zones = state.zones.filter((item) => item !== zone);
  render();
}

function render() {
  const now = new Date();
  updateLocal(now);
  els.zoneList.innerHTML = '';
  state.zones.forEach((zone) => {
    const card = document.createElement('article');
    card.className = 'zone-card';

    const header = document.createElement('div');
    header.className = 'zone-header';

    const name = document.createElement('span');
    name.className = 'zone-name';
    name.textContent = zone;

    const removeBtn = document.createElement('button');
    removeBtn.className = 'remove-btn';
    removeBtn.textContent = 'Quitar';
    removeBtn.dataset.zone = zone;

    header.appendChild(name);
    header.appendChild(removeBtn);

    const content = document.createElement('div');
    const info = formatZoneTime(now, zone);
    const timeEl = document.createElement('div');
    timeEl.className = 'zone-time';
    timeEl.textContent = info.time;

    const meta = document.createElement('div');
    meta.className = 'zone-meta';
    meta.innerHTML = `${info.dateText} · <span class="zone-offset">${formatOffset(info.diff)}</span> vs local`;

    content.appendChild(timeEl);
    content.appendChild(meta);

    card.appendChild(header);
    card.appendChild(content);
    els.zoneList.appendChild(card);
  });
}

els.addBtn.addEventListener('click', addZone);

els.zoneInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    addZone();
  }
});

els.zoneList.addEventListener('click', (event) => {
  const btn = event.target.closest('.remove-btn');
  if (!btn) return;
  removeZone(btn.dataset.zone);
});

render();
setInterval(render, 1000);
