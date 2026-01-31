// map.js — взаимодействие с SVG картой (object#worldMap)
// Ожидается, что элементы стран в SVG имеют data-country="XX" (ISO2) или id="country-XX"

const countryNames = { FR: 'Франция', IT: 'Италия', ES: 'Испания', US: 'США', NZ: 'Новая Зеландия', AU: 'Австралия' };

function setupMapInteractions() {
  const obj = document.getElementById('worldMap');
  if (!obj) return;

  obj.addEventListener('load', () => {
    const svgDoc = obj.contentDocument;
    if (!svgDoc) return;

    const countries = svgDoc.querySelectorAll('[data-country], [id^="country-"]');
    countries.forEach(el => {
      const code = el.getAttribute('data-country') || (el.id && el.id.split('-')[1]);
      if (!code) return;

      el.style.transition = 'fill 0.2s, transform 0.15s, stroke 0.15s';
      el.addEventListener('mouseenter', () => {
        el.dataset.prevFill = el.style.fill || '';
        el.style.fill = '#be123c';
        el.style.transform = 'scale(1.02)';
      });
      el.addEventListener('mouseleave', () => {
        if (!el.hasAttribute('data-selected')) {
          el.style.fill = el.dataset.prevFill || '';
          el.style.transform = '';
        }
      });

      el.style.cursor = 'pointer';
      el.addEventListener('click', () => {
        const name = countryNames[code] || code;
        if (window.showCountryInfo) window.showCountryInfo(code, name);

        clearSelected(svgDoc);
        el.setAttribute('data-selected', '1');
        el.style.stroke = '#7f1d1d';
        el.style.strokeWidth = '1.5';
        el.style.fill = '#9f1239';
      });
    });
  });
}

function clearSelected(svgDoc) {
  svgDoc.querySelectorAll('[data-selected="1"]').forEach(el => {
    el.removeAttribute('data-selected');
    el.style.stroke = '';
    el.style.strokeWidth = '';
    el.style.fill = '';
    el.style.transform = '';
  });
}

window.onSelectCountryFromApp = function(code) {
  const obj = document.getElementById('worldMap');
  if (!obj) return;
  const svgDoc = obj.contentDocument;
  if (!svgDoc) return;
  const el = svgDoc.querySelector(`[data-country="${code}"], #country-${code}`);
  if (el) {
    el.dispatchEvent(new Event('click'));
    // при необходимости можно добавить центровку/анимацию
  } else {
    if (window.showCountryInfo) window.showCountryInfo(code, code);
  }
};

document.addEventListener('DOMContentLoaded', setupMapInteractions);