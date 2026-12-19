const categories = document.getElementById('categories');
const phraseList = document.getElementById('phraseList');
const categoryTitle = document.getElementById('categoryTitle');
const search = document.getElementById('search');
let activeCategory = 0;
function renderCategories(){
  categories.innerHTML = PHRASES.map((group,i)=>`<button class="category-btn ${i===activeCategory?'active':''}" data-index="${i}">${String(i+1).padStart(2,'0')} · ${group.category}</button>`).join('');
  categories.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{activeCategory=Number(button.dataset.index);search.value='';renderCategories();renderPhrases();}));
}
function renderPhrases(){
  const group=PHRASES[activeCategory]; categoryTitle.textContent=group.category;
  const term=search.value.trim().toLocaleLowerCase();
  const matches=group.items.map((item,i)=>({...item,index:i})).filter(item=>!term||item.bangla.toLocaleLowerCase().includes(term)||item.hungarian.toLocaleLowerCase().includes(term));
  phraseList.innerHTML=matches.map(item=>`<article class="phrase"><div class="phrase-number">PHRASE ${activeCategory*10+item.index+1}</div><div class="bangla" lang="bn">${item.bangla}</div><div class="hungarian" lang="hu">${item.hungarian}</div></article>`).join('');
  document.getElementById('noResults').classList.toggle('hidden',matches.length!==0);
}
search.addEventListener('input',renderPhrases);
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('nav').classList.toggle('open'));
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>{document.getElementById('nav').classList.remove('open');document.querySelectorAll('#nav a').forEach(x=>x.classList.toggle('active',x===a));}));
document.getElementById('year').textContent=new Date().getFullYear();
renderCategories();renderPhrases();
