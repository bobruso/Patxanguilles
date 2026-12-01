(()=>{
  'use strict';

  const VERSION='239';
  const DISPLAY_VERSION='239';

  function historyEntryHtml(){
    return `<section class="history-change-section" data-history-version="${VERSION}"><div class="history-section-number">${VERSION}</div><div class="history-section-content"><h2>Ajustar alineaciones sin bloqueo</h2><ul><li>Al ajustar alineaciones, la pantalla mantiene el desplazamiento después de cada cambio: ya se pueden hacer varios seguidos sin recargar.</li></ul></div></section>`;
  }

  /* Esta capa se ejecuta después de patx-v237-release.js y vuelve a fijar la
     cabecera y a colocar la entrada v239 como primera. */
  function injectHistoryV239(){
    const history=document.querySelector('#changeHistory .history-wrap');
    const header=history?.querySelector('.history-header');
    if(!history||!header)return;

    const versionLabel=header.querySelector('.history-version');
    if(versionLabel)versionLabel.textContent='VERSIÓN v'+DISPLAY_VERSION;

    let section=history.querySelector(`[data-history-version="${VERSION}"]`);
    if(!section){
      header.insertAdjacentHTML('afterend',historyEntryHtml());
      section=history.querySelector(`[data-history-version="${VERSION}"]`);
    }
    if(section&&header.nextElementSibling!==section){
      header.insertAdjacentElement('afterend',section);
    }
  }

  function syncHomeVersionLink(){
    const link=document.querySelector('.home-version-link a');
    if(link)link.textContent='v'+DISPLAY_VERSION+' - Historial cambios';
  }

  function boot(){
    injectHistoryV239();
    syncHomeVersionLink();
    setTimeout(()=>{injectHistoryV239();syncHomeVersionLink()},0);
    setTimeout(()=>{injectHistoryV239();syncHomeVersionLink()},900);
  }

  window.PatxReleaseV239={inject:injectHistoryV239,syncLink:syncHomeVersionLink};

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});
  else boot();
  window.addEventListener('load',boot,{once:true});
})();
