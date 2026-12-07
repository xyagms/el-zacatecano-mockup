const toggle = document.querySelector('#language');
toggle.addEventListener('click', () => {
  const lang = document.documentElement.lang === 'en' ? 'es' : 'en';
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-en][data-es]').forEach(element => {
    element.replaceChildren(...element.dataset[lang].split('<br>').flatMap((line,index) => index ? [document.createElement('br'),document.createTextNode(line)] : [document.createTextNode(line)]));
  });
  toggle.textContent = lang === 'en' ? 'ESPAÑOL ' : 'ENGLISH ';
  toggle.setAttribute('aria-label',lang === 'en' ? 'Switch to Spanish' : 'Cambiar a inglés');
});

const menuSearch = document.querySelector('#menu-search');
const menuCategory = document.querySelector('#menu-category');
const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function filterMenu() {
  const query = normalize(menuSearch.value.trim());
  let count = 0;
  document.querySelectorAll('.menu-group').forEach(group => {
    let matches = 0;
    group.querySelectorAll('.menu-item').forEach(item => {
      const show = (menuCategory.value === 'all' || group.dataset.category === menuCategory.value) && normalize(item.querySelector('div').textContent).includes(query);
      item.hidden = !show;
      if (show) matches++;
    });
    group.hidden = matches === 0;
    count += matches;
  });
  document.querySelector('#menu-count').textContent = `${count} ${document.documentElement.lang === 'es' ? 'platillos' : 'items'}`;
  document.querySelector('#menu-empty').hidden = count !== 0;
}
menuSearch.addEventListener('input', filterMenu);
menuCategory.addEventListener('change', filterMenu);
toggle.addEventListener('click', filterMenu);
