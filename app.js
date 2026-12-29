(function(){'use strict';
/* a : année de formation. Pour ajouter un module : une ligne ici, son fichier , ses calculs dans gen.js et son dessin dans wave(). */
var MODS=[
{id:'M104',a:1,name:'Analyse de circuits à courant continu',nc:23,tp:17},
{id:'M105',a:1,name:'Analyse de circuits à courant alternatif',nc:26,tp:20},
{id:'M201',a:2,name:'Logique combinatoire',nc:17,tp:10},{id:'M202',a:2,name:'Logique séquentielle',nc:17,tp:12},
{id:'M209',a:2,name:'Commande électronique de moteurs',nc:19,tp:16},{id:'M210',a:2,name:'Instrumentation industrielle',nc:20,tp:16}];
var YEARS=[[1,'1ère année'],[2,'2e année']];
var VER='3.0',DRIVE='https://drive.google.com/drive/folders/1uflqxLZwnqUuxkUiE5Va5dfmPNRSXDlC?usp=sharing';
window.D={};
var $=function(i){return document.getElementById(i);},V=$('v'),BAR=$('bar'),OV=$('ov');
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function bar1(s){return s.replace(/~([^~]*)~/g,'<i class="b1">$1</i>');}      /* complément logique */
/* --- stockage --- */
function get(k,d){try{var v=localStorage.getItem('esa_'+k);return v?JSON.parse(v):d;}catch(e){return d;}}
function set(k,v){try{localStorage.setItem('esa_'+k,JSON.stringify(v));}catch(e){}}
var READ=get('lu',{}),BEST=get('best',{}),HIST=get('hist',[]),ANS=get('rep',{}),SET=get('regl',{dark:false,fs:16});
function applySet(){document.documentElement.className=SET.dark?'dark':'';document.documentElement.style.fontSize=SET.fs+'px';}
applySet();
try{localStorage.removeItem('esa_profil');}catch(e){}
function mod(id){for(var i=0;i<MODS.length;i++)if(MODS[i].id===id)return MODS[i];return MODS[0];}
function load(id,cb){if(D[id])return cb(D[id]);var s=document.createElement('script');s.src=''+id+'.js';s.onload=function(){cb(D[id]);};s.onerror=function(){s.remove();toast('Contenu non chargé. Vérifiez la connexion Internet, puis réessayez.');};document.head.appendChild(s);}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function toast(t){var o=document.querySelector('.toast');if(o)o.remove();var d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove();},3200);}
function now(){var d=new Date(),z=function(n){return(n<10?'0':'')+n;};return z(d.getDate())+'/'+z(d.getMonth()+1)+'/'+d.getFullYear()+' '+z(d.getHours())+'h'+z(d.getMinutes());}
function pc(a,b){return b?Math.round(100*a/b):0;}
/* --- icônes --- */
var IC={back:'<path d="M15 5l-7 7 7 7"/>',find:'<circle cx="11" cy="11" r="6"/><path d="M16 16l5 5"/>',gear:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>'};
function ic(n){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[n]+'</svg>';}
function head(t,s,home){document.title=home?'ELKHALIDI ESA':t+(s?', '+s:'')+' | ELKHALIDI ESA';BAR.innerHTML=(home?'':'<button data-go="back" aria-label="Retour">'+ic('back')+'</button>')+'<div class="ti"><b>'+esc(t)+'</b>'+(s?'<span>'+esc(s)+'</span>':'')+'</div><button data-go="#/rech" aria-label="Rechercher">'+ic('find')+'</button><button data-go="#/profil" aria-label="Réglages">'+ic('gear')+'</button>';}
function wave(id){var p='';
 if(id==='M104'){p='<path d="M0 16H24l5-9 9 18 9-18 9 18 9-18 9 18 5-9H150l5-9 9 18 9-18 9 18 9-18 9 18 5-9H300M112 16V50M252 16V50"/><path d="M0 50';for(var x=1;x<=60;x++)p+='L'+(x*5)+' '+(50-26*(1-Math.exp(-x/11))).toFixed(1);p+='" stroke="#c2571a" stroke-width="2.4"/>';}
 if(id==='M105'){for(var c=0;c<3;c++){p+='<path d="M0 '+(29-20*Math.sin(-c*2*Math.PI/3)).toFixed(1);for(x=1;x<=75;x++)p+='L'+(x*4)+' '+(29-20*Math.sin(x/75*5*Math.PI-c*2*Math.PI/3)).toFixed(1);p+='"'+(c?'':' stroke="#c2571a" stroke-width="2.4"')+'/>';}}
 if(id==='M201')p='<path d="M20 22h60M20 38h60M126 30h50M176 22v24h22a12 12 0 0 0 0-24zM210 34h40M20 50h130v-8h26"/><path d="M80 16v28h24a14 14 0 0 0 0-28zM118 30h10"/>';
 if(id==='M202'){p='<path d="M0 26';for(var i=0;i<10;i++)p+='h15V8h15v18';p+='"/><path d="M0 50h15V36h60v14h60V36h60v14h60V36h45"/>';}
 if(id==='M209'){p='<path d="M0 30';for(i=0;i<24;i++){var w=Math.sin((i+.5)/24*4*Math.PI),h=Math.abs(w)*10.5,g=(12.5-h)/2,y=w>0?10:50;p+='h'+g.toFixed(1)+'V'+y+'h'+h.toFixed(1)+'V30h'+g.toFixed(1);}p+='"/><path d="M0 30';for(i=1;i<=60;i++)p+='L'+(i*5)+' '+(30-20*Math.sin(i/60*4*Math.PI)).toFixed(1);p+='" stroke="#c2571a" stroke-width="2.4"/>';}
 if(id==='M210'){p='<path d="M0 20H300" stroke-dasharray="5 5" stroke-width="1.4"/><path d="M0 50H30';for(i=1;i<=54;i++){var t=i/6;p+='L'+(30+i*5)+' '+(20+30*Math.exp(-t*.55)*Math.cos(t*1.5)).toFixed(1);}p+='" stroke="#c2571a" stroke-width="2.4"/>';}
 return'<svg class="w" viewBox="0 0 300 58" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">'+p+'</svg>';}
var FOOT='<p class="foot">© 2026 ELKHALIDI. Tous droits réservés.</p>';
function hint(o){var w=o.querySelectorAll('.tw'),i,n;for(i=0;i<w.length;i++)if(w[i].scrollWidth>w[i].clientWidth+6){n=document.createElement('p');n.className='hs';n.textContent='Tableau large : faites-le glisser vers la gauche.';w[i].parentNode.insertBefore(n,w[i]);}}
function show(h){V.className='';V.innerHTML=h+FOOT;hint(V);window.scrollTo(0,0);}
function prog(m){var n=0,q=0;for(var i=0;i<m.nc;i++){if(READ[m.id+'.'+i])n++;if(BEST[m.id+'.'+i]!==undefined)q++;}return{n:n,q:q,p:Math.round(100*(n+q)/(2*m.nc))};}
/* --- corrections --- */
function solBlock(h){return'<button class="btn c" data-sol aria-expanded="false">Voir la correction</button><div class="sol" hidden><p class="bt"><b>Correction</b></p>'+h+'</div>';}
function saveRes(r){HIST.unshift(r);HIST=HIST.slice(0,300);set('hist',HIST);}
/* --- pages --- */
function pHome(){head('ELKHALIDI ESA','Filière ESA, 1ère et 2e année',true);
 var h='<div class="hero"><img class="lg" src="logo.svg" alt="ELKHALIDI ESA"><div><h1>Cours, TP, exercices et quiz</h1><p>Les modules de 1ère et de 2e année de la filière ESA, avec les corrections.</p></div></div>'+WEB.block();
 YEARS.forEach(function(y){h+='<h2 class="sec yr">'+y[1]+'</h2><div class="mods">';
 MODS.forEach(function(m){if(m.a!==y[0])return;var g=prog(m);h+='<button class="mod" data-go="#/m/'+m.id+'">'+wave(m.id)+'<span class="in"><span class="co">'+m.id+'</span><span class="na">'+m.name+'</span><span class="pg"><i style="width:'+g.p+'%"></i></span><span class="sm">'+g.n+' / '+m.nc+' chapitres lus, '+g.q+' / '+m.nc+' quiz faits</span></span></button>';});
 h+='</div>';});h+='<h2 class="sec">Ressources</h2><a class="btn l" href="'+DRIVE+'" target="_blank" rel="noopener">Documents à télécharger<small>Cours, examens de fin de formation, livres. S’ouvre dans Google Drive, connexion Internet nécessaire.</small></a><button class="btn" data-go="#/res">Mes résultats</button><button class="btn" data-go="#/apropos">À propos</button>';show(h);V.className='home';}
function pMod(id){load(id,function(d){var m=mod(id);head(id,m.name);
 var h='<h2 class="sec" style="margin-top:0">Cours par chapitres</h2><div class="list">';
 d.ch.forEach(function(c,i){if(!c.n)return;var k=id+'.'+i,b=BEST[k];
  h+='<button class="it" data-go="#/c/'+id+'/'+i+'/cours"><span class="n'+(READ[k]?' r':'')+'">'+c.n+'</span><span class="tx">'+esc(c.title)+'<small>'+(READ[k]?'Cours lu':'À lire')+(c.ex.length?', '+c.ex.length+' exercices corrigés':'')+'</small></span>'+(b!==undefined?'<span class="sc '+(b>=50?'good':'bad')+'">'+b+' %</span>':'')+'</button>';});
 h+='</div><h2 class="sec">Travaux pratiques</h2><button class="btn l" data-go="#/tp/'+id+'">Les '+d.tp.length+' TP du module<small>But, matériel, schéma, étapes et relevés</small></button><h2 class="sec">S’entraîner</h2><button class="btn l" data-go="#/r/'+id+'">Quiz de révision<small>20 questions sur tout le module, avec la correction</small></button><button class="btn l" data-go="#/t/'+id+'">Exercices de calcul corrigés<small>Valeurs différentes à chaque essai, correction détaillée</small></button><h2 class="sec">Annexes</h2><div class="list">';
 d.ch.forEach(function(c,i){if(!c.n)h+='<button class="it" data-go="#/c/'+id+'/'+i+'/cours"><span class="tx">'+esc(c.title.replace(/^Annexe (\w)\. /,'$1. '))+'</span></button>';});
 h+='</div>';if(d.intro)h+='<h2 class="sec">Avant de commencer</h2><div class="co">'+d.intro+'</div>';show(h);});}
function pChap(id,i,tab){load(id,function(d){var c=d.ch[i];if(!c)return pMod(id);
 head(c.n?'Chapitre '+c.n:'Annexe',id+' '+d.name);var k=id+'.'+i,h='';
 if(c.n){var T=[['cours','Cours']];if(c.ex.length)T.push(['exos','Exercices']);T.push(['quiz','Quiz']);h+='<div class="tabs" role="tablist">';T.forEach(function(t){h+='<button role="tab" aria-selected="'+(t[0]===tab)+'" class="'+(t[0]===tab?'on':'')+'" data-rep="#/c/'+id+'/'+i+'/'+t[0]+'">'+t[1]+'</button>';});h+='</div>';}
 if(tab==='cours'){h+='<div class="co"><h1>'+esc(c.title.replace(/^Annexe \w\. /,''))+'</h1>'+c.html+'</div>';
  if(c.n){h+='<button class="btn" data-act="lu">'+(READ[k]?'Chapitre lu. Marquer comme non lu':'Marquer ce chapitre comme lu')+'</button>';
   if(c.ex.length)h+='<button class="btn" data-rep="#/c/'+id+'/'+i+'/exos">Exercices et corrections</button>';h+='<button class="btn p" data-rep="#/c/'+id+'/'+i+'/quiz">Passer le quiz</button>';
   if(d.ch[i+1]&&d.ch[i+1].n)h+='<button class="btn" data-rep="#/c/'+id+'/'+(i+1)+'/cours">Chapitre suivant : '+esc(d.ch[i+1].title)+'</button>';}
  show(h);acts={lu:function(){if(READ[k])delete READ[k];else READ[k]=1;set('lu',READ);route(true);}};}
 else if(tab==='exos'){h+='<div class="co"><p class="sm">Cherchez d’abord la réponse, puis ouvrez la correction pour vérifier. Ce que vous écrivez reste enregistré sur cet appareil, dans ce navigateur.</p>'+c.exi;
  c.ex.forEach(function(e){var ak=id+'.'+e.id;h+='<div class="ex"><h3>Exercice '+e.id+(e.title?' : '+esc(e.title):'')+'</h3>'+e.html+'<label class="lb" for="a'+e.id+'">Ma réponse</label><textarea id="a'+e.id+'" data-ans="'+ak+'">'+esc(ANS[ak]||'')+'</textarea>'+solBlock(e.sol)+'</div>';});
  h+='</div><button class="btn p" data-rep="#/c/'+id+'/'+i+'/quiz">Passer le quiz</button>';show(h);}
 else runQuiz('c/'+k,h,function(){return c.qz;},{m:id,t:'Quiz du chapitre '+c.n+' : '+c.title,k:k});
});}
/* --- travaux pratiques --- */
function pTP(id,k){load(id,function(d){var h;
 if(!k){head('Travaux pratiques',id+' '+d.name);h='<p class="sm">Les TP se font à l’atelier, avec l’accord du formateur.</p><div class="list">';
  d.tp.forEach(function(t){h+='<button class="it" data-go="#/tp/'+id+'/'+t.k+'"><span class="n">'+t.k+'</span><span class="tx">'+esc(t.title)+'<small>'+esc(t.d)+'</small></span></button>';});return show(h+'</div>');}
 var t=d.tp[k-1],c;if(!t)return pTP(id);c=d.ch[t.c];head('TP n° '+t.k,id+' '+d.name);
 h='<div class="co"><h1>'+esc(t.title)+'</h1>'+(t.d?'<p class="meta">'+esc(t.d.charAt(0).toUpperCase()+t.d.slice(1))+'</p>':'')+t.html+'</div><button class="btn" data-go="#/c/'+id+'/'+t.c+'/cours">Revoir le cours : '+esc(c.title)+'</button>';
 if(d.tp[k])h+='<button class="btn" data-rep="#/tp/'+id+'/'+(k+1)+'">TP suivant : '+esc(d.tp[k].title)+'</button>';show(h);});}
/* --- quiz --- */
var QZ={},acts={};
function newQuiz(src){return{i:0,s:0,sel:null,rows:[],q:shuffle(src).map(function(x){return{q:x[0],e:x[5],a:x[1],o:shuffle([x[1],x[2],x[3],x[4]])};})};}
function runQuiz(key,pre,src,info){var z=QZ[key]||(QZ[key]=newQuiz(src()));
 function draw(){var h=pre;acts={};
  if(z.i>=z.q.length){var p=pc(z.s,z.q.length);
   h+='<div class="ctr"><p class="big '+(p>=50?'good':'bad')+'">'+z.s+' / '+z.q.length+'</p><p>'+(p>=80?'Très bon résultat.':p>=50?'Résultat correct. Revoyez les questions manquées.':'Relisez le cours, puis recommencez.')+'</p></div><button class="btn p" data-act="again">Recommencer le quiz</button>';
   h+='<h2 class="sec">Correction complète</h2>';z.rows.forEach(function(r,i){h+='<div class="ex"><p style="margin-top:0"><b>'+(i+1)+'. '+bar1(esc(r.q))+'</b></p>'+(r.ok?'':'<p class="bad">Votre réponse : '+bar1(esc(r.c))+'</p>')+'<p class="good">'+(r.ok?'Juste : ':'Bonne réponse : ')+bar1(esc(r.a))+'</p><p style="margin-bottom:0">'+bar1(esc(r.e))+'</p></div>';});
   show(h);
   acts={again:function(){delete QZ[key];runQuiz(key,pre,src,info);}};return;}
  var q=z.q[z.i],dn=z.sel!==null;
  h+='<div class="qh"><span>Question '+(z.i+1)+' / '+z.q.length+'</span><span>'+z.s+' juste'+(z.s>1?'s':'')+'</span></div><span class="pg"><i style="width:'+100*(z.i+(dn?1:0))/z.q.length+'%"></i></span><p class="q">'+bar1(esc(q.q))+'</p>';
  q.o.forEach(function(o,j){h+='<button class="o'+(dn?(o===q.a?' y':j===z.sel?' x':''):'')+'" '+(dn?'disabled':'data-opt="'+j+'"')+'><span class="m">'+'ABCD'[j]+'</span><span>'+bar1(esc(o))+'</span></button>';});
  if(dn)h+='<div class="fb" role="status"><b class="'+(q.o[z.sel]===q.a?'good':'bad')+'">'+(q.o[z.sel]===q.a?'Juste':'Faux')+'</b>'+bar1(esc(q.e))+'</div><button class="btn p" data-act="next">'+(z.i+1<z.q.length?'Question suivante':'Voir mon résultat')+'</button>';
  var y=window.pageYOffset;show(h);if(dn){window.scrollTo(0,y);var n=V.querySelector('[data-act=next]');if(n&&n.scrollIntoView)n.scrollIntoView(false);}
  acts={next:function(){z.i++;z.sel=null;if(z.i>=z.q.length){z.d=now();var p=pc(z.s,z.q.length);saveRes({m:info.m,t:info.t,s:z.s,n:z.q.length,d:z.d});if(info.k&&(BEST[info.k]===undefined||BEST[info.k]<p)){BEST[info.k]=p;set('best',BEST);}}draw();},
   opt:function(j){if(z.sel!==null)return;z.sel=j;var ok=q.o[j]===q.a;if(ok)z.s++;z.rows.push({q:q.q,c:q.o[j],a:q.a,e:q.e,ok:ok});draw();}};}
 draw();}
function pRev(id){load(id,function(d){head('Quiz de révision',id+' '+d.name);runQuiz('r/'+id,'',function(){var a=[];d.ch.forEach(function(c){a=a.concat(c.qz||[]);});return shuffle(a).slice(0,20);},{m:id,t:'Quiz de révision du module'});});}
/* --- exercices de calcul --- */
function pTrain(id){var m=mod(id);head('Exercices de calcul',id+' '+m.name);var key='t/'+id;
 var z=QZ[key]||(QZ[key]={i:0,s:0,st:0,rows:[],q:shuffle(GEN[id]).slice(0,10).map(function(f){return f();})});
 function draw(){var h='',n=z.q.length;acts={};
  if(z.i>=n){var p=pc(z.s,n);h='<div class="ctr"><p class="big '+(p>=50?'good':'bad')+'">'+z.s+' / '+n+'</p><p>Série de '+n+' exercices de calcul terminée.</p></div><button class="btn p" data-act="again">Nouvelle série, nouvelles valeurs</button><h2 class="sec">Correction</h2>';
   z.rows.forEach(function(r){h+='<div class="ex"><p style="margin-top:0">'+r.q+'</p><p class="'+(r.ok?'good':'bad')+'">Votre réponse : '+esc(r.c)+(r.ok?' (juste)':' (faux)')+'</p><p style="margin-bottom:0">'+r.e+'</p></div>';});show(h);
   acts={again:function(){delete QZ[key];pTrain(id);}};return;}
  var g=z.q[z.i];
  h='<div class="qh"><span>Exercice '+(z.i+1)+' / '+n+'</span><span>'+z.s+' juste'+(z.s>1?'s':'')+'</span></div><span class="pg"><i style="width:'+100*(z.i+z.st)/n+'%"></i></span><h2 class="sec">'+g.t+'</h2><p class="q" style="margin-top:0;font-weight:400">'+g.q+'</p>';
  if(!z.st)h+='<label class="lb" for="rep">Ma réponse'+(g.u?' (en '+g.u+')':'')+'</label><div class="inl"><input type="text" id="rep" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="'+(g.kind==='hex'||(g.v!==undefined&&g.v<0)?'text':'decimal')+'">'+(g.u?'<span>'+g.u+'</span>':'')+'</div><p class="sm">'+(g.s!==undefined?'Écrivez seulement les chiffres, sans indiquer la base.':'La virgule et le point sont acceptés. Une petite erreur d’arrondi est tolérée.')+'</p><button class="btn p" data-act="ok">Valider</button>';
  else{var r=z.rows[z.i];h+='<p>Votre réponse : <b>'+esc(r.c)+'</b></p><div class="fb" role="status"><b class="'+(r.ok?'good':'bad')+'">'+(r.ok?'Juste':'Faux. Réponse attendue : '+esc(r.a))+'</b>'+g.sol+'</div><button class="btn p" data-act="next">'+(z.i+1<n?'Exercice suivant':'Voir mon résultat')+'</button>';}
  show(h);
  var ok=function(){var a=$('rep').value.trim();if(!a)return toast('Écrivez une réponse.');var c=GENCHECK(g,a);if(c===null)return toast('Écrivez un nombre, sans unité.');if(c)z.s++;z.rows.push({q:g.q,c:a,a:GENANS(g),e:g.sol,ok:c});z.st=1;draw();};
  acts={ok:ok,next:function(){z.i++;z.st=0;if(z.i>=n){z.d=now();saveRes({m:id,t:'Exercices de calcul',s:z.s,n:n,d:z.d});}draw();}};
  if($('rep'))$('rep').onkeydown=function(e){if(e.key==='Enter')ok();};}
 draw();}
/* --- résultats, profil, recherche --- */
function pRes(){head('Mes résultats');var h='';
 if(!HIST.length)h='<p>Aucun résultat pour le moment. Passez un quiz ou une série d’exercices de calcul : votre score s’affichera ici.</p><button class="btn p" data-go="#/">Choisir un module</button>';
 else{h='<div class="list">';HIST.forEach(function(r){var p=pc(r.s,r.n);h+='<div class="it"><span class="tx">'+r.m+' : '+esc(r.t)+'<small>'+r.d+'</small></span><span class="sc '+(p>=50?'good':'bad')+'">'+r.s+' / '+r.n+'</span></div>';});h+='</div>';}
 show(h);}
function pProfil(){head('Réglages');
 show('<h2 class="sec" style="margin-top:0">Affichage</h2><div class="row"><button class="btn" data-act="moins">Texte plus petit</button><button class="btn" data-act="plus">Texte plus grand</button></div><button class="btn" data-act="dark">'+(SET.dark?'Passer en mode clair':'Passer en mode sombre')+'</button><button class="btn" data-go="#/res">Mes résultats</button><button class="btn" data-go="#/apropos">À propos</button>');
 var disp=function(f){return function(){f();set('regl',SET);applySet();if(f.r)pProfil();};};var dk=function(){SET.dark=!SET.dark;};dk.r=1;
 acts={moins:disp(function(){SET.fs=Math.max(13,SET.fs-1);}),plus:disp(function(){SET.fs=Math.min(24,SET.fs+1);}),dark:disp(dk)};}
function pApropos(){head('À propos');show('<div class="co"><img class="lga" src="logo-carre.svg" alt=""><h1>ELKHALIDI ESA</h1><p class="meta">Version web '+VER+'</p><p>Application de cours pour les stagiaires de la filière ESA : cours par chapitres, travaux pratiques, exercices et quiz corrigés.</p>'+YEARS.map(function(y){return'<p><b>'+y[1]+' :</b> '+MODS.filter(function(m){return m.a===y[0];}).map(function(m){return m.id+' '+m.name;}).join(', ')+'.</p>';}).join('')+'<p><b>Formateur :</b> EL KHALIDI ISMAIL</p><div class="box warn"><p class="bt"><b>Sécurité</b></p><p>Les travaux pratiques se font à l’atelier, avec l’accord et sous la surveillance du formateur. La fiche technique du composant et le manuel de l’appareil utilisé font toujours foi.</p></div><p>Les réponses et les résultats restent sur cet appareil, dans ce navigateur, et ne sont pas envoyés. Le bouton « Documents à télécharger » ouvre le dossier Google Drive du formateur.</p><p><b>© 2026 ELKHALIDI. Tous droits réservés.</b> Toute reproduction ou diffusion sans l’accord de l’auteur est interdite.</p></div>');}
var IDX=null,LASTQ='';
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/’/g,"'");}
function pRech(){head('Rechercher');show('<label class="lb" for="rq" style="margin-top:0">Mot ou expression</label><input type="text" id="rq" autocomplete="off" value="'+esc(LASTQ)+'"><div id="rr" style="margin-top:14px"></div>');
 var go=function(){LASTQ=$('rq').value;var q=norm(LASTQ.trim()),h='',n=0;if(q.length<2){$('rr').innerHTML='<p class="sm">Exemples : Thévenin, Karnaugh, thyristor, NE555, Pt100.</p>';return;}
  for(var i=0;i<IDX.length&&n<40;i++){var e=IDX[i],j=e.x.indexOf(q);if(j<0)continue;n++;var a=Math.max(0,j-45);h+='<button class="it" data-go="'+e.h+'"><span class="tx">'+e.m+' : '+esc(e.t)+'<small>…'+esc(e.o.slice(a,j))+'<mark>'+esc(e.o.slice(j,j+q.length))+'</mark>'+esc(e.o.slice(j+q.length,j+70))+'…</small></span></button>';}
  $('rr').innerHTML=n?'<div class="list">'+h+'</div>':'<p>Aucun résultat. Essayez un mot plus court ou sans accord.</p>';};
 var k=0;MODS.forEach(function(m){load(m.id,function(){if(++k<MODS.length)return;if(!IDX){IDX=[];MODS.forEach(function(m){var add=function(t,ht,go){var o=(t+'. '+ht.replace(/<\/(p|td|th|h2|h3|li|div)>/g,' ').replace(/<[^>]+>/g,'')).replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').normalize('NFC');var x=norm(o);if(x.length!==o.length)o=x;IDX.push({m:m.id,h:go,t:t,o:o,x:x});};D[m.id].ch.forEach(function(c,i){add(c.title,c.html,'#/c/'+m.id+'/'+i+'/cours');});D[m.id].tp.forEach(function(t){add('TP n° '+t.k+', '+t.title,t.html,'#/tp/'+m.id+'/'+t.k);});});}
  if($('rq')){$('rq').oninput=go;go();}});});}
/* --- navigation --- */
var DEP=0,REP=true;
function up(){var a=(location.hash||'#/').slice(2).split('/');return(a[0]==='c'||a[0]==='r'||a[0]==='t'||(a[0]==='tp'&&!a[2]))?'#/m/'+a[1]:a[0]==='tp'?'#/tp/'+a[1]:'#/';}
function depth(){var s=history.state;if(s&&typeof s.d==='number')DEP=s.d;else{if(!REP)DEP++;try{history.replaceState({d:DEP},'');}catch(e){}}REP=false;}
function route(keep){closeOv();if(keep!==true)depth();var y=window.pageYOffset,a=(location.hash||'#/').slice(2).split('/');acts={};
 switch(a[0]){case'm':pMod(a[1]);break;case'c':pChap(a[1],+a[2],a[3]||'cours');break;case'tp':pTP(a[1],+a[2]);break;case'r':pRev(a[1]);break;case't':pTrain(a[1]);break;case'res':pRes();break;case'profil':pProfil();break;case'apropos':pApropos();break;case'rech':pRech();break;default:pHome();}
 if(keep===true)window.scrollTo(0,y);}
window.addEventListener('hashchange',route);
/* Android : bouton Retour. Renvoie true si la page a traité l'action. */
window.appBack=function(){if(OV.style.display==='block'){closeOv();return true;}if((location.hash||'#/')==='#/')return false;history.back();return true;};
document.addEventListener('click',function(e){var t=e.target,b=t.closest?t.closest('button'):null;
 if(b){if(b.hasAttribute('data-sol')){var sl=b.nextSibling,op=sl.hidden;sl.hidden=!op;b.setAttribute('aria-expanded',op);if(op&&!b.hasAttribute('data-l'))hint(sl);if(op)b.setAttribute('data-l',b.textContent);b.textContent=op?'Masquer la correction':b.getAttribute('data-l');return;}
  var g=b.getAttribute('data-go'),r=b.getAttribute('data-rep'),a=b.getAttribute('data-act'),o=b.getAttribute('data-opt');
  if(g==='back'){if(DEP>0)history.back();else{REP=true;location.replace(up());}}else if(g)location.hash=g;else if(r){REP=true;location.replace(r);}else if(a&&acts[a])acts[a]();else if(o!==null&&acts.opt)acts.opt(+o);return;}
 if(t.tagName==='IMG'&&t.parentNode.tagName==='FIGURE')openOv(t);});
document.addEventListener('input',function(e){var k=e.target.getAttribute&&e.target.getAttribute('data-ans');if(k){ANS[k]=e.target.value;set('rep',ANS);}});
/* --- zoom des schémas --- */
var Z=null;
function openOv(im){OV.innerHTML='<img alt="" src="'+im.getAttribute('src')+'"><button>Fermer</button><p>Deux doigts ou molette de la souris pour zoomer</p>';OV.style.display='block';var g=OV.firstChild,w=im.naturalWidth,h=im.naturalHeight,W=OV.clientWidth,H=OV.clientHeight,s=Math.min(W/w,H/h)*.97;
 Z={s:s,min:s,x:(W-w*s)/2,y:(H-h*s)/2,g:g,w:w,h:h,p:null};tr();OV.querySelector('button').onclick=function(ev){ev.stopPropagation();closeOv();};}
function tr(){var W=OV.clientWidth,H=OV.clientHeight,a=Z.w*Z.s,b=Z.h*Z.s;Z.x=a<=W?(W-a)/2:Math.min(0,Math.max(W-a,Z.x));Z.y=b<=H?(H-b)/2:Math.min(0,Math.max(H-b,Z.y));Z.g.style.transform='translate('+Z.x+'px,'+Z.y+'px) scale('+Z.s+')';}
function closeOv(){OV.style.display='none';OV.innerHTML='';Z=null;}
function pts(e){var t=e.touches,a=t[0],b=t[1]||a;return{n:t.length,x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2,d:Math.sqrt(Math.pow(a.clientX-b.clientX,2)+Math.pow(a.clientY-b.clientY,2))};}
var tap=0;
OV.addEventListener('touchstart',function(e){if(!Z)return;Z.p=pts(e);if(e.touches.length===1&&e.target.tagName!=='BUTTON'){var n=Date.now();if(n-tap<300){var f=Z.s>Z.min*1.2?Z.min/Z.s:2.5;Z.x=Z.p.x-(Z.p.x-Z.x)*f;Z.y=Z.p.y-(Z.p.y-Z.y)*f;Z.s*=f;tr();}tap=n;}});
OV.addEventListener('touchmove',function(e){if(!Z||!Z.p)return;e.preventDefault();var q=pts(e),p=Z.p;if(q.n!==p.n){Z.p=q;return;}var f=q.n>1&&p.d?q.d/p.d:1,s=Math.max(Z.min,Math.min(Z.min*8,Z.s*f));f=s/Z.s;Z.x=q.x-(p.x-Z.x)*f;Z.y=q.y-(p.y-Z.y)*f;Z.s=s;Z.p=q;tr();},{passive:false});
OV.addEventListener('touchend',function(e){if(Z)Z.p=e.touches.length?pts(e):null;});
function zoomAt(x,y,f){var s=Math.max(Z.min,Math.min(Z.min*8,Z.s*f));f=s/Z.s;Z.x=x-(x-Z.x)*f;Z.y=y-(y-Z.y)*f;Z.s=s;tr();}
var drag=null;
OV.addEventListener('wheel',function(e){if(!Z)return;e.preventDefault();zoomAt(e.clientX,e.clientY,Math.exp(-e.deltaY*(e.deltaMode?.05:.002)));},{passive:false});
OV.addEventListener('mousedown',function(e){if(!Z||e.target.tagName==='BUTTON')return;e.preventDefault();drag={x:e.clientX,y:e.clientY};OV.className='g';});
window.addEventListener('mousemove',function(e){if(!Z||!drag)return;Z.x+=e.clientX-drag.x;Z.y+=e.clientY-drag.y;drag={x:e.clientX,y:e.clientY};tr();});
window.addEventListener('mouseup',function(){drag=null;OV.className='';});
OV.addEventListener('dblclick',function(e){if(Z)zoomAt(e.clientX,e.clientY,Z.s>Z.min*1.2?Z.min/Z.s:2.5);});
document.addEventListener('keydown',function(e){if(Z&&e.key==='Escape')closeOv();});
window.addEventListener('resize',function(){if(Z){var s=Math.min(OV.clientWidth/Z.w,OV.clientHeight/Z.h)*.97;Z.min=s;Z.s=Math.max(s,Z.s);tr();}});
route();
})();
