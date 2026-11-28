(() => {
  'use strict';
  const c = window.MP_CONFIG || {};
  const validEmail = typeof c.correo === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.correo);
  document.querySelectorAll('[data-responsable]').forEach(el => el.textContent = c.responsable?.trim() || 'Equipo MiPresupuesto (nombre responsable pendiente de completar)');
  document.querySelectorAll('[data-contacto]').forEach(el => {
    if (validEmail) { el.textContent = c.correo; if(el.tagName === 'A') el.href = 'mailto:' + c.correo; }
    else { el.textContent = 'Correo oficial pendiente de configurar'; if(el.tagName === 'A') el.removeAttribute('href'); }
  });
  document.querySelectorAll('[data-pendiente]').forEach(el => el.hidden = !!(validEmail && c.responsable?.trim()));
  const deletion = document.querySelector('[data-delete-mail]');
  if (deletion && validEmail) {
    deletion.href = 'mailto:' + c.correo + '?subject=' + encodeURIComponent('MiPresupuesto - Solicitud de eliminación de cuenta') + '&body=' + encodeURIComponent('Solicito la eliminación de mi cuenta MiPresupuesto y de los datos asociados.\nCorreo registrado en la app: \n\nPor favor, confirmen la recepción y el proceso de verificación.');
    deletion.hidden = false;
  }
  const play = document.querySelector('[data-play]');
  if (play && typeof c.googlePlay === 'string' && /^https:\/\/play\.google\.com\/store\/apps\/details\?/.test(c.googlePlay)) { play.href=c.googlePlay; play.hidden=false; document.querySelector('[data-play-status]').hidden=true; }
  const key = 'mipresupuesto_preferencias_v1';
  const ttl = 180 * 24 * 60 * 60 * 1000;
  const banner = document.getElementById('cookie-banner');
  const panel = document.getElementById('cookie-config');
  const summary = document.getElementById('cookie-summary');
  let lastTrigger;
  function readChoice(){try{const val=JSON.parse(localStorage.getItem(key));if(val && typeof val.expira==='number' && val.expira>Date.now() && val.version===1 && ['aceptar','rechazar','configurar'].includes(val.decision))return val;localStorage.removeItem(key);}catch{}return null;}
  function openBanner(trigger, config=false){lastTrigger=trigger;banner.hidden=false;panel.hidden=!config;const b=document.getElementById('cookie-configurar');b.setAttribute('aria-expanded',String(config));if(trigger) (config?document.getElementById('cookie-save'):document.getElementById('cookie-aceptar')).focus();}
  function save(decision){let stored=true;try{localStorage.setItem(key,JSON.stringify({version:1,decision,necesarias:true,analitica:false,publicidad:false,expira:Date.now()+ttl}));}catch{stored=false;}
    summary.textContent=stored?'Preferencias guardadas. Puedes cambiarlas desde el pie de página.':'Preferencia aplicada en esta visita. El navegador no permitió guardarla.';
    banner.hidden=true;if(lastTrigger)lastTrigger.focus();}
  if(banner){document.getElementById('cookie-aceptar').addEventListener('click',()=>save('aceptar'));document.getElementById('cookie-rechazar').addEventListener('click',()=>save('rechazar'));document.getElementById('cookie-configurar').addEventListener('click',e=>{panel.hidden=!panel.hidden;e.currentTarget.setAttribute('aria-expanded',String(!panel.hidden));});document.getElementById('cookie-save').addEventListener('click',()=>save('configurar'));document.querySelectorAll('[data-cookie-open]').forEach(el=>el.addEventListener('click',()=>openBanner(el,true)));if(!readChoice())openBanner(null);}
})();
