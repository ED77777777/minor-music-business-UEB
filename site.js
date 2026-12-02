(()=>{'use strict';
const pages=[...document.querySelectorAll('body > main > section[id]')];
const links=[...document.querySelectorAll('nav a')];
function show(scroll=true){let id=location.hash.slice(1)||'s0';if(!pages.some(p=>p.id===id))id='s0';pages.forEach(p=>p.hidden=p.id!==id);links.forEach(a=>{if(a.getAttribute('href')==='#'+id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});if(scroll)window.scrollTo(0,0);}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#s"]');if(!a)return;const hash=a.getAttribute('href');if(!pages.some(p=>'#'+p.id===hash))return;e.preventDefault();if(location.hash!==hash)history.pushState(null,'',hash);show();});
window.addEventListener('hashchange',()=>show());window.addEventListener('popstate',()=>show());show(false);
const raw=window.MUSIC_BUSINESS_CONFIG?.FORM_URL||'';if(raw){try{const u=new URL(raw);if(u.protocol!=='https:')throw new Error('URL no válida');const a=document.getElementById('mb-form-link');a.href=u.href;a.hidden=false;document.getElementById('mb-form-status').textContent='Selecciona inscripción u orientación en el formulario institucional. El envío no constituye matrícula automática.';}catch(e){console.warn('Revisa FORM_URL en config.js');}}
})();