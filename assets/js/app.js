// app.js — загрузка данных вин, рендер каталога и боковой панели

let wines = [];

async function loadWinesData() {
  try {
    const res = await fetch('data/wines.json');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    wines = await res.json();
    renderWineGrid(wines);
    renderCountryButtons();
  } catch (err) {
    console.error('Не удалось загрузить data/wines.json', err);
    document.getElementById('wineGrid').innerHTML = '<p class="text-red-500">Ошибка загрузки данных.</p>';
  }
}

function renderWineGrid(list) {
  const grid = document.getElementById('wineGrid');
  grid.innerHTML = '';
  list.forEach(w => {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-2xl p-4 shadow';
    card.innerHTML = `
      <h4 class="font-semibold">${w.name} <span class="text-rose-700 text-sm font-serif">${w.price}</span></h4>
      <p class="text-sm text-gray-500">${w.region} • ${w.year}</p>
      <p class="mt-2 text-gray-700 text-sm">${w.description}</p>
      <button class="mt-3 px-3 py-2 bg-rose-700 text-white rounded-full text-sm" onclick="openWine(${w.id})">Подробнее</button>
    `;
    grid.appendChild(card);
  });
}

function renderCountryButtons() {
  const container = document.getElementById('countryButtons');
  container.innerHTML = '';
  const countries = [...new Set(wines.map(w => w.country))];
  const map = { FR: 'Франция', IT: 'Италия', ES: 'Испания', US: 'США', NZ: 'Новая Зеландия', AU: 'Австралия' };
  countries.forEach(code => {
    const btn = document.createElement('button');
    btn.className = 'px-3 py-1 bg-gray-100 rounded-full text-sm';
    btn.textContent = map[code] || code;
    btn.onclick = () => selectCountryFromApp(code);
    container.appendChild(btn);
  });
}

function selectCountryFromApp(code) {
  if (window.onSelectCountryFromApp) window.onSelectCountryFromApp(code);
}

function openWine(id) {
  const w = wines.find(x => x.id === id);
  if (!w) return;
  document.getElementById('modalTitle').textContent = w.name;
  document.getElementById('modalBody').innerHTML = `
    <p><strong>Регион:</strong> ${w.region} (${w.country})</p>
    <p><strong>Год:</strong> ${w.year}</p>
    <p class="mt-2">${w.description}</p>
    <div class="mt-4">
      <button class="px-4 py-2 bg-rose-700 text-white rounded-full" onclick="closeModal()">Закрыть</button>
    </div>
  `;
  document.getElementById('modal').classList.remove('hidden');
  document.getElementById('modal').classList.add('flex');
}

function closeModal() {
  document.getElementById('modal').classList.add('hidden');
  document.getElementById('modal').classList.remove('flex');
}

function showCountryInfo(countryCode, countryName) {
  const list = wines.filter(w => w.country === countryCode);
  document.getElementById('countryTitle').textContent = countryName;
  document.getElementById('countryInfo').innerHTML = list.length
    ? `<ul class="list-disc pl-5">${list.map(w => `<li><strong>${w.name}</strong> — ${w.region} (${w.year})</li>`).join('')}</ul>`
    : '<p class="text-gray-600">В базе пока нет вин для этой страны.</p>';
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', loadWinesData);