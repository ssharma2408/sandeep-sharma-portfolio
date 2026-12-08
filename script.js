const grid=document.getElementById('project-grid');
const filters=[...document.querySelectorAll('.filter')];
const count=document.getElementById('results-count');
document.getElementById('all-count').textContent=`(${window.PORTFOLIO_PROJECTS.length})`;
function renderProjects(type='All'){
  const list=window.PORTFOLIO_PROJECTS.filter(p=>type==='All'||p.kind===type);
  count.textContent=`${list.length} PROJECTS`;
  grid.innerHTML=list.map(p=>`<article class="project-card">
    <h3>${p.name}</h3><p>${p.role}</p>
    <div class="chips">${p.tech.map(t=>`<span>${t}</span>`).join('')}</div>
    ${p.url?`<a class="project-open" href="${p.url}" target="_blank" rel="noreferrer">Visit project ↗</a>`:`<span class="no-link">Public URL not supplied</span>`}
  </article>`).join('');
}
filters.forEach(btn=>btn.addEventListener('click',()=>{
  filters.forEach(b=>b.classList.remove('active'));btn.classList.add('active');renderProjects(btn.dataset.filter);
}));
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();
renderProjects();