'use strict';
const credentials = [
  {name:'AI Fundamentals with IBM SkillsBuild', issuer:'Cisco', date:'Nov 2026', id:'7f79eb81-c80b-47d3-8144-fa3a6cb82db1'},
  {name:'HTML Essentials', issuer:'Cisco', date:'Nov 2026', id:'863c41c5-bb3f-464c-9457-db0bcc42b7b5'},
  {name:'Python Programming with Red Hat (AD141 - RHA) - Ver. 9.0', issuer:'Red Hat', date:'Jun 2026', id:'82bb6f08-b7bc-429b-97a8-ed90c08370e2'},
  {name:'Red Hat System Administration I (RH124 - RHA) - Ver. 10', issuer:'Red Hat', date:'Jun 2026', id:'a4da6f1e-032d-4937-a26a-092d91cafe23'},
  {name:'Artificial Intelligence Fundamentals', issuer:'IBM SkillsBuild', date:'May 2026', id:'bda79f25-8582-4b0b-9c02-6a647bae2f4f'},
  {name:'Cloud Security', issuer:'IBM SkillsBuild', date:'Jul 2025', id:'300f2245-31a0-4766-b375-4590fecab801'},
  {name:'Incident Response and Systems Forensics', issuer:'IBM SkillsBuild', date:'Jul 2025', id:'fcb09850-0c9d-4e35-95e9-e4970aedecac'},
  {name:'Security Operations and Management', issuer:'IBM SkillsBuild', date:'Jul 2025', id:'9b7194de-a113-46f0-bc69-e7485a951b72'},
  {name:'System and Network Security', issuer:'IBM SkillsBuild', date:'Jul 2025', id:'dc59d130-a3cc-4b75-8dac-b887f92d8fd0'},
  {name:'Vulnerability Management', issuer:'IBM SkillsBuild', date:'Jul 2025', id:'80fbfb70-947c-416a-9a38-530cbfa7f7ba'},
  {name:'Governance, Risk, Compliance, and Data Privacy', issuer:'IBM SkillsBuild', date:'Jul 2025', id:'0871f9e8-31e7-4732-9c2c-0d22677e3562'}
];
const grid = document.querySelector('#credential-grid');
credentials.forEach(c => {
  const card = document.createElement('article');
  card.className = 'credential';
  card.dataset.issuer = c.issuer;
  const top = document.createElement('div'); top.className = 'credential-top';
  const mark = document.createElement('span');
  mark.className = 'issuer-mark ' + (c.issuer === 'Red Hat' ? 'redhat' : c.issuer === 'IBM SkillsBuild' ? 'ibm' : 'cisco');
  mark.textContent = c.issuer === 'IBM SkillsBuild' ? 'IBM' : c.issuer;
  mark.setAttribute('aria-hidden','true');
  const date = document.createElement('span'); date.className = 'credential-year'; date.textContent = c.date;
  top.append(mark,date);
  const title = document.createElement('h3'); title.textContent = c.name;
  const issuer = document.createElement('p'); issuer.className = 'credential-issuer'; issuer.textContent = c.issuer;
  const link = document.createElement('a'); link.href = 'https://www.credly.com/badges/' + c.id; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.textContent = 'Verify credential'; link.setAttribute('aria-label','Verify ' + c.name + ' on Credly');
  card.append(top,title,issuer,link); grid.append(card);
});
document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(b => {const active = b === button; b.classList.toggle('active',active); b.setAttribute('aria-pressed',String(active));});
    let shown = 0;
    grid.querySelectorAll('.credential').forEach(card => {card.hidden = filter !== 'All' && card.dataset.issuer !== filter; if(!card.hidden) shown++;});
    document.querySelector('#filter-status').textContent = `Showing ${shown} credentials${filter === 'All' ? '' : ' from ' + filter}.`;
  });
});
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
toggle.addEventListener('click',()=>{const open = toggle.getAttribute('aria-expanded') !== 'true'; toggle.setAttribute('aria-expanded',String(open)); nav.classList.toggle('open',open);});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{toggle.setAttribute('aria-expanded','false');nav.classList.remove('open');}));
document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('open')){toggle.setAttribute('aria-expanded','false');nav.classList.remove('open');toggle.focus();}});
document.querySelector('#print-cv').addEventListener('click',()=>window.print());
document.querySelector('#year').textContent = new Date().getFullYear();
