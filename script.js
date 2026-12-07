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
      const show = (menuCategory.value === 'all' || group.dataset.category === menuCategory.value) && normalize(item.dataset.name).includes(query);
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

const bag = new Map();
const products = new Map([...document.querySelectorAll('.menu-item')].map(card => [card.dataset.id, {id:card.dataset.id,name:card.dataset.name,cents:Math.round(Number(card.dataset.price)*100),card}]));
const bagPanel = document.querySelector('#basket-panel');
const bagHome = document.querySelector('.basket-desktop');
const bagDialog = document.querySelector('#basket-dialog');
const mobileBag = document.querySelector('#mobile-basket');
const money = cents => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(cents/100);
const say = (en,es) => document.documentElement.lang === 'es' ? es : en;
function element(tag,text,className) { const el=document.createElement(tag); if(text)el.textContent=text; if(className)el.className=className; return el; }
function renderBag() {
  const container=document.querySelector('#basket-items'); container.replaceChildren();
  let total=0,count=0;
  for(const [id,quantity] of bag) {
    const product=products.get(id);count+=quantity;total+=product.cents*quantity;
    const row=element('div',null,'bag-row');
    const title=element('div',null,'bag-row-title');title.append(element('strong',product.name),element('span',money(product.cents*quantity)));row.append(title);
    const controls=element('div',null,'quantity-controls');
    const minus=element('button',say('Less','Menos'));minus.type='button';minus.dataset.change='-1';minus.dataset.id=id;minus.setAttribute('aria-label',say('Remove one ','Quitar uno de ')+product.name);
    const number=element('span',String(quantity));number.setAttribute('aria-label',say('Quantity','Cantidad'));
    const plus=element('button',say('More','Más'));plus.type='button';plus.dataset.change='1';plus.dataset.id=id;plus.disabled=quantity>=99;plus.setAttribute('aria-label',say('Add one ','Agregar uno de ')+product.name);
    const remove=element('button',say('Remove','Quitar'),'remove-item');remove.type='button';remove.dataset.remove=id;remove.setAttribute('aria-label',say('Remove ','Quitar ')+product.name);
    controls.append(minus,number,plus,remove);row.append(controls);container.append(row);
  }
  if(!count) {container.append(element('p',say('Your bag is empty.','Tu pedido está vacío.'),'empty-bag-title'),element('p',say('Add a dish to start building your pickup order.','Agrega un platillo para empezar tu pedido.'),'empty-bag-copy'));}
  document.querySelector('#basket-summary').hidden=!count;
  document.querySelector('#basket-total').textContent=money(total);
  document.querySelector('#mobile-basket-label').textContent=say(`View bag (${count})`,`Ver pedido (${count})`);
  document.querySelector('#mobile-basket-total').textContent=money(total);
  mobileBag.hidden=!count;
  document.body.classList.toggle('has-bag',count>0);
  products.forEach((product,id)=>{const qty=bag.get(id)||0;product.card.querySelector('.dish-selected').textContent=qty?say(`${qty} in bag`,`${qty} en tu pedido`):'';const add=product.card.querySelector('.add-item');add.disabled=qty>=99;add.setAttribute('aria-label',say('Add ','Agregar ')+product.name);});
}
document.querySelector('.menu-groups').addEventListener('click',event=>{const btn=event.target.closest('[data-add]');if(!btn)return;const id=btn.dataset.add;bag.set(id,Math.min(99,(bag.get(id)||0)+1));renderBag();});
bagPanel.addEventListener('click',event=>{const change=event.target.closest('[data-change]');const remove=event.target.closest('[data-remove]');if(change){const id=change.dataset.id;const quantity=(bag.get(id)||0)+Number(change.dataset.change);if(quantity<=0)bag.delete(id);else bag.set(id,Math.min(99,quantity));renderBag();}else if(remove){bag.delete(remove.dataset.remove);renderBag();}});
document.querySelector('#clear-basket').addEventListener('click',()=>{bag.clear();renderBag();});
mobileBag.addEventListener('click',()=>{bagDialog.append(bagPanel);bagDialog.showModal();document.querySelector('#close-basket').focus();});
document.querySelector('#close-basket').addEventListener('click',()=>bagDialog.close());
bagDialog.addEventListener('close',()=>{bagHome.append(bagPanel);if(!mobileBag.hidden)mobileBag.focus();});
window.matchMedia('(min-width: 1100px)').addEventListener('change',event=>{if(event.matches&&bagDialog.open)bagDialog.close();});
toggle.addEventListener('click',renderBag);
renderBag();
