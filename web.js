/* Version web : installation sur l'écran d'accueil et copie hors connexion. Chargé avant app.js. */
window.WEB=(function(){'use strict';
var F=window.FICHIERS,frame=window.self!==window.top,inst=null,st={ok:0,n:F.img.length,done:false,err:false};
var alone=window.navigator.standalone===true||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches);
var ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
var can=!frame&&location.protocol!=='file:'&&'serviceWorker'in navigator&&'caches'in window;
function paint(){var e=document.getElementById('off');if(e)e.innerHTML=html();}
function html(){if(!can)return'';var h='';
 if(st.done)h='<p><b class="good">Prête à fonctionner sans connexion.</b></p>';
 else if(st.err)h='<p><b>Copie hors connexion incomplète.</b> Elle reprendra à la prochaine ouverture avec Internet.</p>';
 else h='<p><b>Préparation de l’utilisation sans connexion</b></p>'+(st.n<10?'':'<span class="pg"><i style="width:'+Math.round(100*st.ok/st.n)+'%"></i></span>')+'<p class="sm">Environ 15 Mo, une seule fois. Gardez cette page ouverte.</p>';
 if(!alone){
  if(inst)h+='<button class="btn" data-web="inst">Installer l’application</button>';
  else if(ios)h+='<p class="sm">Pour installer l’application sur iPhone ou iPad : dans Safari, touchez Partager, puis « Sur l’écran d’accueil ». Ouvrez-la ensuite depuis son icône, afin de conserver vos réponses et vos résultats.</p>';
  else h+='<p class="sm">Pour la retrouver facilement, installez-la depuis le menu du navigateur ou ajoutez cette page à vos favoris.</p>';}
 return'<div class="off">'+h+'</div>';}
/* Copie les schémas un par lot de 6 ; ce qui est déjà copié n'est pas repris. */
function copy(){caches.open(F.cache).then(function(c){var i=0;
 function one(){if(i>=F.img.length)return Promise.resolve();var u=F.img[i++];
  return c.match(u).then(function(r){return r||fetch(u).then(function(q){if(!q.ok)throw 0;return c.put(u,q);});}).then(function(){st.ok++;if(st.ok%12===0)paint();return one();});}
 var w=[];for(var k=0;k<6;k++)w.push(one());return Promise.all(w);}).then(function(){st.done=true;paint();},function(){st.err=true;paint();});}
if(can){
 window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();inst=e;paint();});
 window.addEventListener('appinstalled',function(){inst=null;alone=true;paint();});
 document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-web=inst]');if(b&&inst){inst.prompt();inst=null;paint();}});
 window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').then(function(g){var i=g.installing;if(i&&!g.active)i.addEventListener('statechange',function(){if(i.state==='redundant'){st.err=true;paint();}});return navigator.serviceWorker.ready;}).then(copy,function(){st.err=true;paint();});
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){});});
}
return{block:function(){return can?'<div id="off">'+html()+'</div>':'';},frame:frame};
})();
