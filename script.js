const toggle = document.querySelector('#language');
toggle.addEventListener('click', () => {
  const lang = document.documentElement.lang === 'en' ? 'es' : 'en';
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-en][data-es]').forEach(element => {
    element.replaceChildren(...element.dataset[lang].split('<br>').flatMap((line,index) => index ? [document.createElement('br'),document.createTextNode(line)] : [document.createTextNode(line)]));
  });
  toggle.textContent = lang === 'en' ? 'ESPAÑOL ↗' : 'ENGLISH ↗';
  toggle.setAttribute('aria-label',lang === 'en' ? 'Switch to Spanish' : 'Cambiar a inglés');
});
