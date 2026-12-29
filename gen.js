/* Exercices de calcul à valeurs aléatoires, corrigés automatiquement */
(function(){
function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
function pick(t){return t[ri(0,t.length-1)];}
function pad(s,n){while(s.length<n)s='0'+s;return s;}
function bin(n,l){return pad(n.toString(2),l||1);}
function hex(n,l){return pad(n.toString(16).toUpperCase(),l||1);}
function grp(s,k){var r='';for(var i=s.length;i>0;i-=k)r=s.slice(Math.max(0,i-k),i)+(r?' '+r:'');return r;}
function fr(x,d){var p=Math.pow(10,d===undefined?2:d);var s=String(Math.round(x*p)/p).replace('.',',');return s;}
/* n : réponse numérique ; s : réponse texte */
function N(t,q,v,u,sol,tol){return{t:t,q:q,v:v,u:u,sol:sol,tol:tol||0.015};}
function S(t,q,v,sol,kind){return{t:t,q:q,s:v,kind:kind||'bin',sol:sol};}
function bits(n){var o=[],p=1;while(p<=n){if(n&p)o.unshift(p);p*=2;}return o.join(' + ');}
var rad=Math.PI/180;
window.GEN={
M201:[
function(){var n=ri(17,250),b=bin(n);return N('Binaire vers décimal','Convertir <b>'+b+'₂</b> en décimal.',n,'',bits(n)+' = '+n+'.',1e-9);},
function(){var n=ri(20,250);return S('Décimal vers binaire','Convertir <b>'+n+'₁₀</b> en binaire.',bin(n),n+' = '+bits(n)+', donc '+bin(n)+'₂.');},
function(){var n=ri(33,4000),h=hex(n),d=h.split('').map(function(c,i){return parseInt(c,16)+' × '+Math.pow(16,h.length-1-i);});return N('Hexadécimal vers décimal','Convertir <b>'+h+'₁₆</b> en décimal.',n,'',d.join(' + ')+' = '+n+'.',1e-9);},
function(){var n=ri(100,1023),b=bin(n);return S('Binaire vers hexadécimal','Convertir <b>'+b+'₂</b> en hexadécimal.',hex(n),'Groupes de 4 bits à partir de la droite : '+grp(pad(b,Math.ceil(b.length/4)*4),4)+' = '+hex(n)+'₁₆.','hex');},
function(){var n=ri(64,500),b=bin(n),o=n.toString(8);return S('Binaire vers octal','Convertir <b>'+b+'₂</b> en octal.',o,'Groupes de 3 bits à partir de la droite : '+grp(pad(b,Math.ceil(b.length/3)*3),3)+' = '+o+'₈.','bin');},
function(){var a=ri(9,60),b=ri(9,60);return S('Addition binaire','Calculer <b>'+bin(a)+' + '+bin(b)+'</b> en binaire.',bin(a+b),'Contrôle en décimal : '+a+' + '+b+' = '+(a+b)+' = '+bin(a+b)+'₂.');},
function(){var n=ri(10,99),s=String(n).split('').map(function(c){return bin(+c,4);}).join(' ');return S('Décimal vers BCD','Coder <b>'+n+'</b> en BCD (8 bits).',s.replace(' ',''),'Chaque chiffre sur 4 bits : '+s+'.','fix');},
function(){var n=ri(1,15),g=n^(n>>1);return S('Binaire vers Gray','Convertir <b>'+bin(n,4)+'₂</b> en code Gray (4 bits).',bin(g,4),'Le bit de gauche est recopié, puis OU exclusif des bits voisins : '+bin(g,4)+'.','fix');},
function(){var n=ri(3,120),c=256-n;return S('Complément à 2','Écrire <b>− '+n+'</b> sur 8 bits en complément à 2.',bin(c,8),n+' = '+bin(n,8)+' ; inverse : '+bin(255-n,8)+' ; + 1 : '+bin(c,8)+'.','fix');},
function(){var a=ri(20,120),b=ri(20,120);return S('Addition hexadécimale','Calculer <b>'+hex(a)+'₁₆ + '+hex(b)+'₁₆</b> en hexadécimal.',hex(a+b),'Contrôle en décimal : '+a+' + '+b+' = '+(a+b)+' = '+hex(a+b)+'₁₆.','hex');},
function(){var v=pick([5,9,12]),vf=pick([1.8,2,2.2]),r=pick([220,330,470,680]),i=(v-vf)/r*1000;return N('Courant d’une DEL','Une DEL (tension '+fr(vf)+' V) est en série avec '+r+' Ω sous '+v+' V. Calculer le courant.',i,'mA','I = ('+v+' − '+fr(vf)+') / '+r+' = '+fr(i,1)+' mA.',0.03);}
],
M202:[
function(){var t=pick([2,4,5,8,10,20,25,40,50]),f=1000/t;return N('Fréquence et période','Une horloge a une période de <b>'+t+' ms</b>. Calculer sa fréquence.',f,'Hz','f = 1 / T = 1 / '+fr(t/1000,3)+' = '+fr(f)+' Hz.');},
function(){var r1=pick([1,4.7,10]),r2=pick([22,33,47,68,100]),c=pick([1,4.7,10,22]),f=1.44/((r1+2*r2)*1e3*c*1e-6);return N('NE555 astable','R1 = '+fr(r1)+' kΩ, R2 = '+r2+' kΩ, C = '+fr(c)+' µF. Calculer la fréquence.',f,'Hz','f = 1,44 / ((R1 + 2·R2)·C) = 1,44 / ('+fr((r1+2*r2)*1000,0)+' × '+fr(c)+'·10⁻⁶) = '+fr(f,f<1?3:2)+' Hz.',0.03);},
function(){var r=pick([10,22,47,100,180,220]),c=pick([1,4.7,10,22,47]),t=1.1*r*c/1000;return N('NE555 monostable','R = '+r+' kΩ et C = '+fr(c)+' µF. Calculer la durée de l’impulsion.',t,'s','T = 1,1·R·C = 1,1 × '+r+'·10³ × '+fr(c)+'·10⁻⁶ = '+fr(t,3)+' s.',0.03);},
function(){var n=ri(5,200),b=Math.ceil(Math.log(n)/Math.LN2-1e-9);return N('Nombre de bascules','Combien de bascules faut-il pour un compteur <b>modulo '+n+'</b> ?',b,'','2^'+b+' = '+Math.pow(2,b)+' ≥ '+n+', et 2^'+(b-1)+' = '+Math.pow(2,b-1)+' est insuffisant.',1e-9);},
function(){var n=ri(2,5),f=pick([8,16,32,64,96]);return N('Division de fréquence','On applique <b>'+f+' kHz</b> à '+n+' bascules T en cascade (T = 1). Fréquence de la dernière sortie ?',f*1000/Math.pow(2,n),'Hz','f / 2ⁿ = '+f*1000+' / '+Math.pow(2,n)+' = '+fr(f*1000/Math.pow(2,n))+' Hz.');},
function(){var n=ri(3,8),t=pick([10,15,20,25,30]),f=1000/(n*t);return N('Fréquence limite','Un compteur asynchrone a '+n+' bascules de '+t+' ns. Calculer la fréquence limite.',f,'MHz','Retard total : '+n+' × '+t+' = '+n*t+' ns ; f = 1 / '+n*t+' ns = '+fr(f,1)+' MHz.',0.03);},
function(){var n=pick([4,8,16,24]),f=pick([1,2,5,10,20]);return N('Chargement série','Un registre reçoit <b>'+n+' bits</b> en série à '+f+' kHz. Durée du chargement ?',n/f,'ms','t = n / f = '+n+' / '+f+' kHz = '+fr(n/f)+' ms.');},
function(){var a=ri(4,12),m=pick([8,16]);return N('Capacité mémoire','Une mémoire a <b>'+a+' lignes d’adresse</b> et des mots de '+m+' bits. Capacité en octets ?',Math.pow(2,a)*m/8,'octets','2^'+a+' = '+Math.pow(2,a)+' mots × '+m/8+' octet(s) = '+Math.pow(2,a)*m/8+' octets.',1e-9);},
function(){var c=ri(0,15),e=ri(0,1),r=(c>>1)|(e<<3);return S('Décalage à droite','Un registre QA QB QC QD contient <b>'+bin(c,4)+'</b>. On décale à droite avec <b>'+e+'</b> en entrée série. Contenu après un front ?',bin(r,4),'Le '+e+' entre par QA, les autres bits avancent d’une case : '+bin(r,4)+'.','fix');},
function(){var c=ri(0,15),e=ri(0,1),r=((c<<1)&15)|e;return S('Décalage à gauche','Un registre QA QB QC QD contient <b>'+bin(c,4)+'</b>. On décale à gauche avec <b>'+e+'</b> en entrée série. Contenu après un front ?',bin(r,4),'Le '+e+' entre par QD, les autres bits avancent vers QA : '+bin(r,4)+'.','fix');},
function(){var v=pick([5,12,24]),vf=pick([1.8,2,2.2]),i=pick([8,10,15,20]),r=(v-vf)/i*1000;return N('Résistance d’une DEL','DEL avec Vf = '+fr(vf)+' V, alimentée sous '+v+' V avec '+i+' mA. Calculer la résistance.',r,'Ω','R = (Vcc − Vf) / I = ('+v+' − '+fr(vf)+') / '+fr(i/1000,3)+' = '+fr(r,0)+' Ω.',0.03);},
function(){var c=pick([2,3.2,4,5,6.4,8]),b=pick([0.1,0.2,0.5,1,2]),T=c*b;return N('Lecture d’oscilloscope','Une période occupe <b>'+fr(c)+' carreaux</b> à '+fr(b)+' ms par carreau. Calculer la fréquence.',1000/T,'Hz','T = '+fr(c)+' × '+fr(b)+' = '+fr(T)+' ms ; f = 1 / T = '+fr(1000/T,1)+' Hz.',0.02);}
],
M209:[
function(){var v=pick([24,48,110,127,230]);return N('Pont de Graetz','Un pont de Graetz à diodes est alimenté sous <b>'+v+' V</b> efficaces. Calculer Umoy.',0.9*v,'V','Umoy = 0,9·V = 0,9 × '+v+' = '+fr(0.9*v,1)+' V.',0.02);},
function(){var u=pick([200,230,380,400,440,480]);return N('Pont triphasé PD3','Un pont PD3 à diodes est alimenté en <b>'+u+' V</b> entre phases. Calculer Umoy.',1.35*u,'V','Umoy = 1,35·U = 1,35 × '+u+' = '+fr(1.35*u,1)+' V.',0.02);},
function(){var a=pick([0,30,45,60,75]);return N('PD2 tout thyristors','Pont PD2 tout thyristors, V = 230 V, conduction continue, <b>α = '+a+'°</b>. Calculer Umoy.',207*Math.cos(a*rad),'V','Umoy = 0,9·V·cos α = 207 × '+fr(Math.cos(a*rad),3)+' = '+fr(207*Math.cos(a*rad),1)+' V.',0.02);},
function(){var a=pick([30,45,60,120,135]);return N('PD3 tout thyristors','Pont PD3 tout thyristors, U = 400 V, conduction continue, <b>α = '+a+'°</b>. Calculer Umoy (avec son signe).',540*Math.cos(a*rad),'V','Umoy = 1,35·U·cos α = 540 × '+fr(Math.cos(a*rad),3)+' = '+fr(540*Math.cos(a*rad),1)+' V.'+(a>90?' Le signe négatif correspond à l’onduleur assisté.':''),0.02);},
function(){var a=pick([30,45,60,90,120]);return N('Pont mixte monophasé','Pont mixte monophasé, V = 230 V, <b>α = '+a+'°</b>. Calculer Umoy.',103.5*(1+Math.cos(a*rad)),'V','Umoy = 0,45·V·(1 + cos α) = 103,5 × '+fr(1+Math.cos(a*rad),3)+' = '+fr(103.5*(1+Math.cos(a*rad)),1)+' V.',0.02);},
function(){var e=pick([24,48,72,110,220]),a=ri(2,18)/20;return N('Hacheur série','E = <b>'+e+' V</b> et rapport cyclique <b>α = '+fr(a)+'</b>. Calculer Umoy.',a*e,'V','Umoy = α·E = '+fr(a)+' × '+e+' = '+fr(a*e,2)+' V.');},
function(){var e=pick([48,72,110]),a=pick([0.3,0.4,0.5,0.6,0.7]),l=pick([1,2,5]),f=pick([5,10,16,20]),d=a*(1-a)*e/(l*f);return N('Ondulation du courant','Hacheur : E = '+e+' V, α = '+fr(a)+', L = '+l+' mH, f = '+f+' kHz. Calculer Δi.',d,'A','Δi = α·(1 − α)·E / (L·f) = '+fr(a*(1-a),2)+' × '+e+' / '+l*f+' = '+fr(d,3)+' A.',0.03);},
function(){var f=pick([10,15,20,30,35,40,45]);return N('Loi U/f','Moteur <b>400 V / 50 Hz</b>. Quelle tension faut-il à <b>'+f+' Hz</b> ?',8*f,'V','U / f = 400 / 50 = 8 V/Hz ; U = 8 × '+f+' = '+8*f+' V.');},
function(){var f=pick([20,25,30,40,50,60]),p=pick([1,2,3]);return N('Vitesse de synchronisme','Moteur asynchrone à <b>'+2*p+' pôles</b> alimenté à <b>'+f+' Hz</b>. Calculer ns.',60*f/p,'tr/min','p = '+p+' paire(s) de pôles ; ns = 60·f / p = '+60*f/p+' tr/min.');},
function(){var n=pick([1380,1410,1430,1440,1455,1470]);return N('Glissement','Un moteur 4 pôles sous 50 Hz tourne à <b>'+n+' tr/min</b>. Calculer le glissement en %.',(1500-n)/15,'%','g = (1 500 − '+n+') / 1 500 = '+fr((1500-n)/15,1)+' %.',0.03);},
function(){var i=pick([6,8,10,12,14,16,18]),m=(i-4)/16;return N('Consigne 4–20 mA','Une consigne 4–20 mA commande 0 à 50 Hz. Quelle fréquence pour <b>'+i+' mA</b> ?',50*m,'Hz','% = ('+i+' − 4) / 16 = '+fr(100*m,1)+' % ; f = '+fr(50*m,2)+' Hz.',0.02);},
function(){var t=pick([3,4,5,6,8,10]),f=pick([25,30,40,45]);return N('Rampe d’accélération','FrS = 50 Hz. On veut atteindre <b>'+f+' Hz</b> en <b>'+t+' s</b>. Quelle valeur de ACC régler ?',t*50/f,'s','ACC = t1 × FrS / f1 = '+t+' × 50 / '+f+' = '+fr(t*50/f,2)+' s.',0.02);},
function(){var i=pick([3.4,6.5,8.5,11,15]),c=pick([0.78,0.82,0.85]),p=Math.sqrt(3)*400*i*c;return N('Puissance triphasée','Moteur 400 V, <b>'+fr(i)+' A</b>, cos φ = '+fr(c)+'. Calculer la puissance absorbée.',p,'W','P = √3·U·I·cos φ = 1,732 × 400 × '+fr(i)+' × '+fr(c)+' = '+fr(p,0)+' W.',0.02);}
],
M210:[
function(){var m=pick([4,6,10,16,25]),x=Math.round(m*ri(1,19)*5)/100,i=4+16*x/m;return N('Grandeur vers courant','Transmetteur <b>0–'+m+' bar</b> / 4–20 mA. Quel courant pour <b>'+fr(x)+' bar</b> ?',i,'mA','% = '+fr(x/m*100,1)+' % ; I = 4 + 16 × '+fr(x/m,3)+' = '+fr(i,2)+' mA.',0.006);},
function(){var a=pick([-50,-20,0]),b=pick([80,100,150,200]),i=ri(9,38)/2,x=a+(b-a)*(i-4)/16;return N('Courant vers grandeur','Transmetteur <b>'+(a<0?'− '+(-a):a)+' à '+b+' °C</b> / 4–20 mA. Quelle température pour <b>'+fr(i)+' mA</b> ?',x,'°C','% = ('+fr(i)+' − 4) / 16 = '+fr((i-4)/.16,2)+' % ; T = '+(a<0?'− '+(-a):a)+' + '+(b-a)+' × '+fr((i-4)/16,4)+' = '+fr(x,1)+' °C.',0.01);},
function(){var t=ri(2,18)*10,r=100*(1+0.00385*t);return N('Pt100 : résistance','Calculer la résistance d’une Pt100 à <b>'+t+' °C</b>.',r,'Ω','R = 100·(1 + 0,00385 × '+t+') = '+fr(r,1)+' Ω.',0.003);},
function(){var t=ri(10,180),r=Math.round((100+0.385*t)*10)/10;return N('Pt100 : température','Une Pt100 mesure <b>'+fr(r,1)+' Ω</b>. Quelle est la température ?',(r-100)/0.385,'°C','T = ('+fr(r,1)+' − 100) / 0,385 = '+fr((r-100)/.385,1)+' °C.',0.02);},
function(){var h=ri(4,40)/4,d=pick([1000,850,800,1200]),p=d*9.81*h/100;return N('Pression hydrostatique','Calculer la pression due à <b>'+fr(h)+' m</b> d’un liquide de masse volumique <b>'+d+' kg/m³</b>.',p,'mbar','P = ρ·g·h = '+d+' × 9,81 × '+fr(h)+' = '+fr(p*100,0)+' Pa = '+fr(p,1)+' mbar.',0.02);},
function(){var i=ri(9,38)/2;return N('Convertisseur I/P','Un I/P 4–20 mA / 20–100 kPa reçoit <b>'+fr(i)+' mA</b>. Quelle pression délivre-t-il ?',20+5*(i-4),'kPa','P = 20 + 80 × ('+fr(i)+' − 4) / 16 = '+fr(20+5*(i-4),1)+' kPa.',0.01);},
function(){var m=pick([6,10,16,25,40]),c=pick([0.1,0.25,0.5,1,1.6]);return N('Erreur maximale','Transmetteur <b>0–'+m+' bar</b> de classe <b>'+fr(c)+' %</b>. Erreur maximale ?',c*m/100,'bar','classe × étendue / 100 = '+fr(c)+' × '+m+' / 100 = ± '+fr(c*m/100,4)+' bar.');},
function(){var u=pick([24,28]),m=pick([10,10.5,11,12]);return N('Charge maximale','Transmetteur 2 fils alimenté en <b>'+u+' V</b>, Umin = <b>'+fr(m)+' V</b>. Calculer Rmax.',(u-m)/.02,'Ω','Rmax = ('+u+' − '+fr(m)+') / 0,02 = '+fr((u-m)/.02,0)+' Ω.');},
function(){var m=pick([10,100,250,400]),b=pick([10,12]);return N('Résolution d’un CAN','Un CAN <b>'+b+' bits</b> lit une échelle <b>0–'+m+' °C</b>. Calculer la résolution.',m/(Math.pow(2,b)-1),'°C','étendue / (2ⁿ − 1) = '+m+' / '+(Math.pow(2,b)-1)+' = '+fr(m/(Math.pow(2,b)-1),4)+' °C.',0.03);},
function(){var k=pick([0.8,1.25,2,2.5,4,5]);return N('Bande proportionnelle','Un régulateur a un gain <b>Kp = '+fr(k)+'</b>. Calculer la bande proportionnelle.',100/k,'%','BP = 100 / Kp = '+fr(100/k,1)+' %.');},
function(){var k=pick([1,1.5,2,2.5,3]),g=pick([1,1.5,2]),d=pick([5,10,20]);return N('Écart permanent','Action P seule : Kp = '+fr(k)+', Gs = '+fr(g)+', échelon de consigne de '+d+' %. Calculer l’écart permanent.',d/(1+k*g),'%','e = '+d+' / (1 + '+fr(k)+' × '+fr(g)+') = '+fr(d/(1+k*g),2)+' %.',0.03);},
function(){var g=pick([1,1.5,2]),l=pick([4,5,8,10,12]),r=pick([5,6,7,8]),k=.9*r/g;return N('Préréglage PI : gain','Gs = '+fr(g)+', L = '+l+' s, T = '+l*r+' s. Calculer Kp du régulateur PI (Ziegler-Nichols, boucle ouverte).',k,'','Kp = 0,9·T / (Gs·L) = 0,9 × '+l*r+' / '+fr(g*l)+' = '+fr(k,2)+'.',0.03);},
function(){var k=pick([2,3,4,5,6]),t=pick([20,30,40,50,60]);return N('Préréglage PI : intégrale','On relève Kc = '+k+' et Tc = '+t+' s. Calculer Ti du régulateur PI (Ziegler-Nichols, boucle fermée).',.83*t,'s','Ti = 0,83·Tc = 0,83 × '+t+' = '+fr(.83*t,1)+' s.',0.02);},
function(){var th=pick([4,8,12,16,20]),d=pick([-12,-8,-4,4,6,8,12])/100;return N('Erreur d’étalonnage','On attend '+fr(th)+' mA et on mesure <b>'+fr(th+d)+' mA</b>. Calculer l’erreur en % de l’étendue (avec son signe).',d/16*100,'%','('+fr(th+d)+' − '+th+') / 16 × 100 = '+fr(d/.16,3)+' %.',0.03);},
function(){var q=pick([40,50,80,100]),d=pick([4,9,16,25,36,49,64,81]);return N('Débit à diaphragme','Débit de <b>'+q+' m³/h</b> pour ΔP = 100 mbar. Quel débit pour ΔP = <b>'+d+' mbar</b> ?',q*Math.sqrt(d)/10,'m³/h','Q = '+q+' × √('+d+' / 100) = '+fr(q*Math.sqrt(d)/10,1)+' m³/h.',0.02);}
]};
window.GENCHECK=function(g,a){
 a=String(a).trim();if(!a)return false;
 if(g.s!==undefined){
  a=a.toUpperCase().replace(/[\s.₂₈]/g,'').replace(/₁₆|^0X/g,'');var s=g.s;
  if(g.kind!=='fix'){a=a.replace(/^0+(?=.)/,'');s=s.replace(/^0+(?=.)/,'');}
  return a===s;}
 a=a.replace(/[\s\u00a0\u202f]/g,'').replace(/[−–]/g,'-').replace(',','.');
 if(!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(a))return null;
 var x=parseFloat(a);return Math.abs(x-g.v)<=Math.max(Math.abs(g.v)*g.tol,1e-9)+(g.tol>1e-6?1e-6:0);
};
window.GENANS=function(g){if(g.s!==undefined)return g.s;var a=Math.abs(g.v);return fr(g.v,a<0.1?4:a<1?3:a<10?2:1)+(g.u?' '+g.u:'');};
})();
