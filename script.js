/* ============ VIDEOS DE VIMEO — EDITA SOLO ESTAS DOS LÍNEAS ============
   Pega entre las comillas el enlace de tu video de Vimeo (ej. https://vimeo.com/123456789)
   o solo su número. Si las dejas vacías '', se ve el recuadro / las fotos como ahora. */
var VIMEO_PORTADA='https://vimeo.com/1251627264?share=copy&fl=sv&fe=ci';
var VIMEO_DANZA='https://vimeo.com/1251631643?share=copy&fl=sv&fe=ci';

(function(){
  var d=document,$=function(i){return d.getElementById(i)},cl=function(v){return Math.max(0,Math.min(1,v))};
  $('y').textContent=new Date().getFullYear();
  // Idioma ES/EN (demostración con los textos principales)
  d.querySelectorAll('[data-en]').forEach(function(e){e.dataset.es=e.innerHTML});
  d.querySelectorAll('.lang button').forEach(function(b){b.onclick=function(){var en=b.dataset.l==='en';
    d.documentElement.lang=en?'en':'es';d.querySelectorAll('.lang button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    d.querySelectorAll('[data-en]').forEach(function(e){e.innerHTML=en?e.dataset.en:e.dataset.es})}});
  // Nombre por letras, marquesina y elementos escalonados
  var k=0;d.querySelectorAll('.home h1 .ln').forEach(function(l){var t=l.dataset.t;l.textContent='';t.split('').forEach(function(c){var s=d.createElement('span');s.className='ch';s.style.setProperty('--i',k++);s.textContent=c;l.appendChild(s)})});
  d.querySelectorAll('.home .top,.home .intro,.home .vis,.home .cta').forEach(function(e,i){e.classList.add('a');e.style.setProperty('--d',i)});
  var m=['Identidad visual','Branding','Dirección de arte','Diseño gráfico','Ilustración','Fotografía','Producción audiovisual','Movimiento'];
  var mh=m.map(function(x){return '<span>'+x+'<i>/</i></span>'}).join('');$('mq').innerHTML=mh+mh;
  d.querySelectorAll('.case li').forEach(function(e,i){e.classList.add('rv');e.style.setProperty('--d',(i*70)+'ms')});
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.15});
  d.querySelectorAll('.hd h2,.case h2').forEach(function(h){var s=d.createElement('span'),m=d.createElement('span');m.className='mk';s.innerHTML=h.innerHTML;m.appendChild(s);h.innerHTML='';h.appendChild(m);io.observe(m)});
  d.querySelectorAll('.rv,.wipe').forEach(function(x){io.observe(x)});

  // Intro con temporizadores y CSS (no depende de requestAnimationFrame)
  var R=matchMedia('(prefers-reduced-motion:reduce)').matches,intro=$('intro'),ct=$('ct'),root=d.documentElement;
  if(R){intro.remove();root.classList.add('go')}else{
    var n=0,iv=setInterval(function(){n=Math.min(100,n+2);ct.textContent=String(n).padStart(3,'0');if(n>=100)clearInterval(iv)},26);
    root.style.overflow='hidden';
    setTimeout(function(){root.classList.add('go')},2500);
    setTimeout(function(){intro.remove();root.style.overflow=''},3400)}

  // Recorrido horizontal: solo escritorio con cursor y sin movimiento reducido
  var mq=matchMedia('(min-width:900px) and (hover:hover) and (prefers-reduced-motion:no-preference)'),
      hx=$('trabajos'),tr=$('track'),cn=$('cn'),bar=$('bar'),nav=64,dist=0,N=3,tick=false;
  function size(){if(!mq.matches){hx.style.height='';tr.style.transform='';rst();return}
    dist=Math.max(0,tr.scrollWidth-innerWidth);hx.style.height=(dist+innerHeight-nav)+'px'}

  // Coreografía de scroll (solo escritorio y sin movimiento reducido)
  var M2=matchMedia('(min-width:900px) and (prefers-reduced-motion:no-preference)'),
      pns=[].slice.call(d.querySelectorAll('.pn:not(.lead):not(.tail)')),dvv=$('dv'),
      dve=[].slice.call(d.querySelectorAll('.dv video,.dv .poster')),hl=[].slice.call(d.querySelectorAll('.home h1 .ln')),he=$('inicio');
  function rst(){pns.forEach(function(p){var im=p.querySelector('.im'),g=im.querySelector('img');im.style.clipPath='';p.querySelector('.mt').style.opacity='';if(g)g.style.transform=''});hl.forEach(function(l){l.style.transform=''});dve.forEach(function(e){e.style.clipPath=''})}
  function fx(){if(!M2.matches)return;
    var hp=cl(scrollY/he.offsetHeight);hl.forEach(function(l,i){l.style.transform='translateX('+((i?1:-1)*hp*9)+'vw)'});
    if(mq.matches)pns.forEach(function(p){var im=p.querySelector('.im'),r=im.getBoundingClientRect(),v=cl((innerWidth*.98-r.left)/(innerWidth*.4)),
        c=Math.max(-1,Math.min(1,(r.left+r.width/2-innerWidth/2)/innerWidth)),g=im.querySelector('img');
      im.style.clipPath='inset(0 '+((1-v)*100).toFixed(1)+'% 0 0)';p.querySelector('.mt').style.opacity=v;
      if(g)g.style.transform='translateX('+(-c*r.width*.05).toFixed(1)+'px) scale(1.12)'});
    var r=dvv.getBoundingClientRect(),q=cl((innerHeight-r.top)/(innerHeight*.85)),i=(1-q)*16;
    dve.forEach(function(e){e.style.clipPath='inset('+i.toFixed(1)+'% '+(i*.6).toFixed(1)+'%)'})}
  var links=[].slice.call(d.querySelectorAll('.nav nav a')),secs=links.map(function(a){return $(a.getAttribute('href').slice(1))});
  function upd(){tick=false;
    bar.style.transform='scaleX('+cl(scrollY/(d.documentElement.scrollHeight-innerHeight))+')';
    if(mq.matches&&dist){var p=cl((nav-hx.getBoundingClientRect().top)/dist);
      tr.style.transform='translate3d('+(-p*dist)+'px,0,0)';cn.textContent='0'+(Math.round(p*(N-1))+1)+' / 0'+N}
    fx();
    var a=-1;secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<innerHeight*.4)a=i});
    links.forEach(function(l,i){l.classList.toggle('on',i===a)})}
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});
  addEventListener('resize',function(){size();upd()});addEventListener('load',function(){size();upd()});size();upd();
})();

/* TINTA: al tocar tu logotipo (arriba a la izquierda) sale la tinta y aparece tu foto.
   Al tocarlo otra vez, la foto se retira con un barrido diagonal de esquina a esquina. */
(function(){
  var FOTO='img/tinta-foto.jpg';        // ruta de tu fotografía
  var DURACION=1800;                // ms que tarda la tinta en cubrir la pantalla
  var DESPLAZAMIENTO=240;           // qué tan irregular es el borde de la tinta
  var SALIDA=900;                   // ms que dura el barrido de salida
  var TINTA='#7D0E2C', TINTA_OSCURA='#551C25';   // borgoña de tu sitio y vino profundo de la referencia Pantone
  var NS='http://www.w3.org/2000/svg',d=document,$=function(i){return d.getElementById(i)};
  var nav=d.querySelector('.nav'),lg=nav.querySelector('.logo'),lgImg=lg.querySelector('img'),ov=$('inkOv'),svg=$('inkSvg'),info=$('inkInfo'),
      filtro=$('inkFilter'),turb=$('turb'),disp=$('disp'),mI=$('maskInk'),mP=$('maskPhoto'),rI=$('rectInk'),ph=$('photo'),sh=$('shade'),
      reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* El logotipo funciona como botón */
  lg.setAttribute('role','button');lg.setAttribute('aria-expanded','false');lg.setAttribute('aria-controls','inkOv');
  lg.setAttribute('aria-label','Emilio Valenzuela, ver foto');
  /* Copia del logo dentro de la capa, para poder cerrarla con el mismo logotipo */
  var clone=d.createElement('button'),ci=lgImg.cloneNode();clone.type='button';clone.className='logo-clone';
  clone.setAttribute('aria-label','Cerrar foto');ci.removeAttribute('width');ci.removeAttribute('height');ci.setAttribute('alt','');
  clone.appendChild(ci);ov.appendChild(clone);

  var resp='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1600"><rect width="1200" height="1600" fill="#B02A4B"/><text x="600" y="780" font-family="Arial" font-size="84" fill="#F0EEEB" text-anchor="middle">Tu foto aquí</text><text x="600" y="860" font-family="Arial" font-size="40" fill="#F0EEEB" text-anchor="middle">img/emilio.jpg</text></svg>');
  ph.setAttribute('href',resp);var pr=new Image();pr.onload=function(){ph.setAttribute('href',FOTO)};pr.src=FOTO;

  var sem=11,rnd=function(){return(sem=(sem*16807)%2147483647)/2147483647};
  var GOTAS=[],TENT=[],i;
  for(i=0;i<22;i++)GOTAS.push({a:rnd()-.5,d:.65+rnd()*.7,s:.015+rnd()*.06,f:rnd()*6});
  for(i=0;i<9;i++)TENT.push({a:(i/8-.5)*2.4+(rnd()-.5)*.3,largo:1+rnd()*.5,ancho:16+rnd()*26,f:rnd()*6,v:160+rnd()*180});

  function grupo(id){var g=$(id),n={c:[],t:[]},k,c,p;
    for(k=0;k<=GOTAS.length;k++){c=d.createElementNS(NS,'circle');g.appendChild(c);n.c.push(c)}
    TENT.forEach(function(){n.t.push([0,1].map(function(){p=d.createElementNS(NS,'path');p.setAttribute('fill','none');p.setAttribute('stroke','#fff');p.setAttribute('stroke-linecap','round');g.appendChild(p);return p}))});
    return n}
  var cI=grupo('gInk'),cP=grupo('gPhoto');
  var W,H,ox,oy,base,maxR,s=0,abierta=false,cerrando=false,raf,tf;
  var clamp=function(v){return Math.max(0,Math.min(1,v))};
  var avance=function(t){return .55*t+.45*t*t*(3-2*t)};   // avance continuo, sin frenos ni retrocesos

  function layout(){
    W=innerWidth;H=innerHeight;svg.setAttribute('viewBox','0 0 '+W+' '+H);
    [rI,ph,sh].forEach(function(e){e.setAttribute('width',W);e.setAttribute('height',H)});
    [mI,mP].forEach(function(m){m.setAttribute('x',0);m.setAttribute('y',0);m.setAttribute('width',W);m.setAttribute('height',H)});
    filtro.setAttribute('x',-200);filtro.setAttribute('y',-200);filtro.setAttribute('width',W+400);filtro.setAttribute('height',H+400);
    turb.setAttribute('numOctaves',W<700?1:2);disp.setAttribute('scale',DESPLAZAMIENTO);
    var b=lgImg.getBoundingClientRect();ox=b.left+b.width/2;oy=b.top+b.height/2;base=Math.atan2(H/2-oy,W/2-ox);
    clone.style.left=b.left+'px';clone.style.top=b.top+'px';ci.style.width=b.width+'px';ci.style.height=b.height+'px';
    maxR=Math.max(Math.hypot(ox,oy),Math.hypot(W-ox,oy),Math.hypot(ox,H-oy),Math.hypot(W-ox,H-oy))+DESPLAZAMIENTO*1.8}

  function pintar(n,r,ms,alc){
    var c0=n.c[0];c0.setAttribute('cx',ox);c0.setAttribute('cy',oy);c0.setAttribute('r',Math.max(0,r));
    GOTAS.forEach(function(g,k){var a=base+g.a*Math.PI*1.6,dist=r*g.d,c=n.c[k+1];
      c.setAttribute('cx',ox+Math.cos(a)*dist);c.setAttribute('cy',oy+Math.sin(a)*dist);
      c.setAttribute('r',Math.max(0,r*g.s*(1+.25*Math.sin(ms/200+g.f*2))))});
    var cr=Math.min(1,r/250);
    TENT.forEach(function(t,k){
      var a=base+t.a+.1*Math.sin(ms/t.v+t.f),L=r*t.largo*alc,nx=-Math.sin(a),ny=Math.cos(a),
          db=Math.sin(ms/t.v*1.2+t.f*1.7)*L*.22,ex=ox+Math.cos(a)*L,ey=oy+Math.sin(a)*L,
          mx=ox+Math.cos(a)*L*.5+nx*db,my=oy+Math.sin(a)*L*.5+ny*db,p=n.t[k];
      p[0].setAttribute('d','M'+ox+' '+oy+'Q'+mx+' '+my+' '+(ox+(ex-ox)*.62)+' '+(oy+(ey-oy)*.62));
      p[0].setAttribute('stroke-width',t.ancho*cr);
      p[1].setAttribute('d','M'+ox+' '+oy+'Q'+mx+' '+my+' '+ex+' '+ey);
      p[1].setAttribute('stroke-width',t.ancho*.45*cr)})}

  function render(t,ms){
    turb.setAttribute('baseFrequency',(.006+.0008*Math.sin(ms/900))+' '+(.01+.001*Math.cos(ms/760)));
    pintar(cI,avance(t)*maxR,ms,1);
    pintar(cP,avance(clamp((t-.1)/.9))*maxR,ms,.8);
    var k=clamp((t-.72)/.28);info.style.opacity=k;info.style.visibility=k>0?'visible':'hidden'}

  function entrar(){
    cancelAnimationFrame(raf);
    var desde=s,dur=reduce?0:DURACION*(1-desde),t0=performance.now();
    (function paso(ahora){
      var t=dur?clamp((ahora-t0)/dur):1;s=desde+(1-desde)*t;render(s,ahora);
      if(t<1)raf=requestAnimationFrame(paso)})(t0)}

  /* La tinta se adapta a la sección sobre la que estás: oscura si hay borgoña debajo */
  function colorTinta(){var c=TINTA;
    d.querySelectorAll('.dark').forEach(function(e){var r=e.getBoundingClientRect();if(r.top<=40&&r.bottom>40)c=TINTA_OSCURA});
    rI.setAttribute('fill',c)}

  function abrir(){
    layout();colorTinta();ov.getAnimations().forEach(function(x){x.cancel()});
    ov.hidden=false;d.documentElement.style.overflow='hidden';abierta=true;
    lg.setAttribute('aria-expanded','true');lg.setAttribute('aria-label','Emilio Valenzuela, cerrar foto');
    /* el logo copiado nace igual al original y se vuelve blanco cuando la tinta ya lo cubrió */
    ci.style.transition='none';ci.style.filter=nav.classList.contains('dk')?'invert(1)':'none';void ci.offsetWidth;
    tf=setTimeout(function(){ci.style.transition='filter .5s';ci.style.filter='invert(1)'},reduce?0:350);
    entrar();clone.focus({preventScroll:true})}

  /* Salida: barrido diagonal de la esquina superior izquierda a la inferior derecha */
  var poly=function(k){return'polygon('+k*100+'% 0,400% 0,400% 400%,0 400%,0 '+k*100+'%)'};
  function cerrar(){
    if(cerrando)return;cerrando=true;abierta=false;cancelAnimationFrame(raf);clearTimeout(tf);
    lg.setAttribute('aria-expanded','false');lg.setAttribute('aria-label','Emilio Valenzuela, ver foto');
    var fin=function(){ov.getAnimations().forEach(function(x){x.cancel()});ov.hidden=true;d.documentElement.style.overflow='';
      s=0;render(0,performance.now());cerrando=false;lg.focus({preventScroll:true})};
    if(reduce){fin();return}
    ov.animate([{clipPath:poly(0)},{clipPath:poly(2.1)}],{duration:SALIDA,easing:'cubic-bezier(.77,0,.18,1)',fill:'forwards'}).finished.then(fin,function(){})}

  var alternar=function(e){e.preventDefault();if(cerrando)return;abierta?cerrar():abrir()};
  lg.addEventListener('click',alternar);clone.addEventListener('click',alternar);
  addEventListener('keydown',function(e){if(e.key==='Escape'&&abierta)cerrar()});
  addEventListener('resize',function(){if(!ov.hidden&&!cerrando){layout();render(s,performance.now())}});
})();

/* CAMBIOS DE PÁGINA: (1) el color de la galería se adapta a cada imagen, (2) la barra de navegación toma el color de la sección,
   (3) al cambiar de sección entra un barrido con el color de destino. */
(function(){
  var d=document,$=function(i){return d.getElementById(i)},cl=function(v){return Math.max(0,Math.min(1,v))};
  var BONE=[240,238,235],BURG=[125,14,44],WINE=[176,42,75],INK=[0,0,0];
  var nav=d.querySelector('.nav'),hx=$('trabajos'),tr=$('track'),pn=[].slice.call(tr.children);
  var mq=matchMedia('(min-width:900px) and (hover:hover) and (prefers-reduced-motion:no-preference)');
  var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var rgb=function(c){return 'rgb('+Math.round(c[0])+','+Math.round(c[1])+','+Math.round(c[2])+')'};
  var mix=function(a,b,k){return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k]};
  var lum=function(c){return(.299*c[0]+.587*c[1]+.114*c[2])/255};

  function toHsl(c){var r=c[0]/255,g=c[1]/255,b=c[2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,h=0,s=0;
    if(mx!==mn){var q=mx-mn;s=l>.5?q/(2-mx-mn):q/(mx+mn);h=mx===r?(g-b)/q+(g<b?6:0):mx===g?(b-r)/q+2:(r-g)/q+4;h/=6}return[h,s,l]}
  function fromHsl(h,s,l){var f=function(p,q,t){t<0&&(t+=1);t>1&&(t-=1);return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p};
    var q=l<.5?l*(1+s):l+s-l*s,p=2*l-q;return[f(p,q,h+1/3)*255,f(p,q,h)*255,f(p,q,h-1/3)*255]}

  /* Color de cada imagen: toma sus tonos más vivos y los lleva a un fondo legible (claro u oscuro) */
  function muestra(img){try{
    var c=d.createElement('canvas');c.width=c.height=24;var x=c.getContext('2d');x.drawImage(img,0,0,24,24);
    var px=x.getImageData(0,0,24,24).data,i,n=0,m=0,L=0,v=[0,0,0],a=[0,0,0];
    for(i=0;i<px.length;i+=4){var q=[px[i],px[i+1],px[i+2]],h=toHsl(q);a[0]+=q[0];a[1]+=q[1];a[2]+=q[2];L+=h[2];m++;
      if(h[1]>.35&&h[2]>.15&&h[2]<.85){v[0]+=q[0];v[1]+=q[1];v[2]+=q[2];n++}}
    var b=n>m*.04?[v[0]/n,v[1]/n,v[2]/n]:[a[0]/m,a[1]/m,a[2]/m],H=toHsl(b),claro=L/m>.5;
    return fromHsl(H[0],Math.min(1,H[1]*(claro?.5:.75)),claro?.86:.2)}catch(e){return BONE}}

  /* Un color por panel: texto inicial, tres proyectos con imagen, dos pendientes y el cierre (igual al borgoña de la sección siguiente) */
  var cols=pn.map(function(p,i){return p.classList.contains('lead')?BONE:p.classList.contains('tail')?BURG:i===4?WINE:i===5?INK:BONE});
  var imgs=pn.map(function(p){return p.querySelector('img')});
  Promise.all(imgs.map(function(g){return g&&g.decode?g.decode().catch(function(){}):0})).then(function(){
    imgs.forEach(function(g,i){if(g)cols[i]=muestra(g)});act()});

  function colorGaleria(){var cx=innerWidth/2,cs=pn.map(function(p){var b=p.getBoundingClientRect();return b.left+b.width/2}),i=-1,k;
    for(k=0;k<cs.length;k++)if(cs[k]<=cx)i=k;
    if(i<0)return cols[0];if(i>=cs.length-1)return cols[cs.length-1];
    var t=cl((cx-cs[i])/(cs[i+1]-cs[i]));return mix(cols[i],cols[i+1],t*t*(3-2*t))}

  var oscuras=[].slice.call(d.querySelectorAll('.dark,.photo')),tick=false;
  function act(){tick=false;var y=64,hr=hx.getBoundingClientRect(),th=null,cur=BONE;
    if(mq.matches){
      if(hr.bottom>0&&hr.top<innerHeight){
        var f=cl(1-(hr.top-y)/(innerHeight*.6));cur=mix(BONE,colorGaleria(),f);
        var fg=lum(cur)>.5?'#000':'#F0EEEB';
        hx.style.background=rgb(cur);hx.style.color=fg;hx.style.setProperty('--line','1px solid '+fg);
        if(hr.top<=y&&hr.bottom>y)th={bg:cur,dk:lum(cur)<=.5}}
    }else if(hx.style.background){hx.style.background='';hx.style.color='';hx.style.removeProperty('--line')}
    if(!th)oscuras.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<=y&&r.bottom>y)th={bg:e.classList.contains('photo')?INK:BURG,dk:true}});
    if(!th)th={bg:BONE,dk:false};
    nav.classList.add('ad');nav.classList.toggle('dk',th.dk);
    nav.style.backgroundColor=rgb(th.bg);nav.style.color=th.dk?'#F0EEEB':'#000';nav.style.borderBottomColor=th.dk?'#F0EEEB':'#000'}
  var pedir=function(){if(!tick){tick=true;requestAnimationFrame(act)}};
  addEventListener('scroll',pedir,{passive:true});addEventListener('resize',pedir);addEventListener('load',pedir);act();

  /* Barrido de página: una banda de acento abre paso y detrás llega el color de la sección de destino */
  var pgA=$('pgA'),pgB=$('pgB'),pgT=$('pgT'),busy=false,E='cubic-bezier(.77,0,.18,1)';
  var IN=[{clipPath:'polygon(130% 0,130% 0,100% 100%,100% 100%)'},{clipPath:'polygon(-30% 0,130% 0,130% 100%,-30% 100%)'}];
  var OUT=[{clipPath:'polygon(-30% 0,130% 0,130% 100%,-30% 100%)'},{clipPath:'polygon(-30% 0,-30% 0,-60% 100%,-60% 100%)'}];
  var ES={inicio:'Inicio',trabajos:'Trabajos',branding:'Branding',diseno:'Diseño',movimiento:'Movimiento',foto:'Fotografía','sobre-mi':'Sobre mí','contacto':'Contacto'},
      EN={inicio:'Home',trabajos:'Work',branding:'Branding',diseno:'Design',movimiento:'Movement',foto:'Photography','sobre-mi':'About','contacto':'Contact'};
  function ir(e){
    var a=e.currentTarget,h=a.getAttribute('href');if(a.classList.contains('logo')||!h||h.length<2)return;var tg=$(h.slice(1));if(!tg||reduce)return;
    e.preventDefault();if(busy)return;busy=true;
    var dark=tg.classList.contains('dark'),foto=tg.classList.contains('photo');
    var dest=dark?BURG:foto?INK:BONE;
    pgB.style.background=rgb(dest);pgB.style.color=lum(dest)>.5?'#000':'#F0EEEB';
    pgA.style.background=dark?'#B02A4B':'#7D0E2C';
    pgT.textContent=(d.documentElement.lang==='en'?EN:ES)[tg.id]||'';
    var o={duration:650,easing:E,fill:'forwards'};
    pgA.animate(IN,o);
    pgB.animate(IN,{duration:650,delay:140,easing:E,fill:'forwards'}).finished.then(function(){
      var y=tg.getBoundingClientRect().top+scrollY-(tg.id==='inicio'?0:64);
      scrollTo({top:Math.max(0,y),left:0,behavior:'instant'});
      try{history.pushState(null,'',h)}catch(x){}
      tg.setAttribute('tabindex','-1');tg.focus({preventScroll:true});act();
      pgT.style.opacity=1;
      return new Promise(function(r){setTimeout(r,380)})}).then(function(){
      pgT.style.opacity=0;
      pgB.animate(OUT,{duration:700,easing:E,fill:'forwards'});
      return pgA.animate(OUT,{duration:700,delay:140,easing:E,fill:'forwards'}).finished}).then(function(){
      pgA.getAnimations().concat(pgB.getAnimations()).forEach(function(x){x.cancel()});busy=false})}
  d.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',ir)});
})();

/* Inserta los videos de Vimeo configurados al inicio del archivo (no hace falta editar aquí). */
(function(){
  function norm(v){v=String(v||'').trim();if(!v)return '';
    var m=v.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([a-z0-9]+))?/i);
    if(m)return m[1]+(m[2]?'?h='+m[2]:'');return v.replace(/\s/g,'')}
  function mount(host,v,bg,title){var id=norm(v);if(!host||!id)return;
    var q=bg?'background=1&autoplay=1&loop=1&muted=1&dnt=1':'dnt=1&title=0&byline=0&portrait=0';
    var f=document.createElement('iframe');f.className='vm-frame';
    f.src='https://player.vimeo.com/video/'+id+(id.indexOf('?')>-1?'&':'?')+q;
    f.allow='autoplay; fullscreen; picture-in-picture';f.setAttribute('allowfullscreen','');f.title=title;f.loading='lazy';
    host.insertBefore(f,host.firstChild);host.classList.add('has-vm')}
  mount(document.querySelector('.vis'),typeof VIMEO_PORTADA!=='undefined'?VIMEO_PORTADA:'',true,'Video de portada');
  mount(document.getElementById('dv'),typeof VIMEO_DANZA!=='undefined'?VIMEO_DANZA:'',false,'Video de danza y movimiento');
})();

/* Fotografía animada: todo se calcula a partir del scroll (sin transiciones CSS). */
(function(){
var sec=document.getElementById('foto');if(!sec||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var grid=sec.querySelector('.grid'),imgs=grid?[].slice.call(grid.querySelectorAll('img')):[];if(imgs.length<11)return;
var ORDER=[0,1,8,4,6,3,10,7,2,9,5],SEL=2,DUR=11,
B=[[0,0,2,2],[2,0,2,1],[4,0,2,2],[2,1,1,1],[3,1,1,1],[0,2,1,2],[1,2,2,1],[3,2,1,2],[4,2,2,1],[1,3,2,1],[4,3,2,1]];
var ps=document.createElement('div');ps.className='ps';
ps.innerHTML='<div class="pst"><div class="pstage"><span class="phint">Desliza ↓</span><div class="pp"><span class="ppm"><span class="ppl">Abrir serie</span></span></div><div class="gb"><span class="gl">Luz</span><span class="gs"><b class="gtr"></b><i class="gk"></i></span></div><svg class="ir"><path fill="#1b1b1b" fill-rule="evenodd"/><g stroke="#3a3a3a" stroke-width="2"></g></svg><div class="fl"></div><svg class="cu" viewBox="0 0 24 24"><path d="M5 3l14 8-6 2-3 6z" fill="#fff" stroke="#000" stroke-width="1.5" stroke-linejoin="round"/></svg></div></div>';
sec.insertBefore(ps,grid);
var pst=ps.firstChild,st=pst.firstChild,pp=st.querySelector('.pp'),ppl=st.querySelector('.ppl'),gb=st.querySelector('.gb'),gs=st.querySelector('.gs'),gtr=st.querySelector('.gtr'),gk=st.querySelector('.gk'),ir=st.querySelector('.ir'),irp=ir.querySelector('path'),irg=ir.querySelector('g'),fl=st.querySelector('.fl'),cu=st.querySelector('.cu');
var tiles=B.map(function(b,i){var d=document.createElement('div');d.className='pt';var im=imgs[ORDER[i]];d.appendChild(im);if(i===SEL){var w=document.createElement('i');w.className='wm';d.appendChild(w)}st.appendChild(d);return d});
grid.style.display='none';
var wm=tiles[SEL].querySelector('.wm'),simg=tiles[SEL].querySelector('img');
var rk=B.map(function(b,i){return [i,Math.hypot(b[0]+b[2]/2-3,b[1]+b[3]/2-2)]}).sort(function(a,b){return a[1]-b[1]}),RK=[];rk.forEach(function(r,n){RK[r[0]]=n});
function sp(t){if(t<=0)return 0;var z=.6,w=15,wd=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*t)*(Math.cos(wd*t)+z*w/wd*Math.sin(wd*t))}
function ss(a,b,t){t=(t-a)/(b-a);t=t<0?0:t>1?1:t;return t*t*(3-2*t)}
function L(a,b,u){return a+(b-a)*u}
function LR(a,b,u){return [L(a[0],b[0],u),L(a[1],b[1],u),L(a[2],b[2],u),L(a[3],b[3],u)]}
function pulse(t,a){return ss(a,a+.08,t)-ss(a+.08,a+.24,t)}
function render(t){
var W=st.clientWidth,H=st.clientHeight;if(!W)return;
var pad=14,gap=12,m=Math.min(W,H),cw=(W-2*pad-5*gap)/6,ch=(H-2*pad-3*gap)/4,
C=[W/2-m*.23,H/2-m*.23,m*.46,m*.46],F=[pad,pad,W-2*pad,H-2*pad],tt=t>=9.55?0:t,
R=B.map(function(b){return [pad+b[0]*(cw+gap),pad+b[1]*(ch+gap),cw*b[2]+gap*(b[2]-1),ch*b[3]+gap*(b[3]-1)]}),
z=sp(tt-5.2),k=ss(7.4,8.6,tt),hold=Math.max(0,Math.min(1,sp(tt-7.3)-sp(tt-8.7)));
tiles.forEach(function(d,i){
var s0=i?3.0+RK[i]*.09:2.9,vis=i?tt>=s0:tt>=1.65,base=C;
if(i===0){var o=sp(tt-1.65);base=[W/2-m*.23*o,H/2-m*.23*o,m*.46*o,m*.46*o]}
var r=LR(base,R[i],sp(tt-s0)),sc=1;
if(i===SEL)r=LR(r,F,z);else sc=Math.max(0,1-z);
var rad=i===0?L(Math.min(r[2],r[3])/2,6,sp(tt-2.3)):6;
if(!vis||sc<=.001){d.style.display='none';return}
var S=d.style;S.display='block';S.left=r[0]+'px';S.top=r[1]+'px';S.width=Math.max(0,r[2])+'px';S.height=Math.max(0,r[3])+'px';S.borderRadius=rad+'px';S.transform='scale('+sc+')';S.zIndex=i===0&&tt<4?6:(i===SEL?5:1)});
simg.style.filter='sepia('+(k*.55)+') saturate('+(1+k*.7)+')';wm.style.opacity=k*.75;
/* pill */
var pv=t<1.65||t>=10,pr=1-.07*pulse(t,1.2);
pp.style.display=pv?'flex':'none';
var P=[W/2-95,H/2-32,190,64];pp.style.left=P[0]+'px';pp.style.top=P[1]+'px';pp.style.width=P[2]+'px';pp.style.height=P[3]+'px';pp.style.transform='scale('+pr+')';
ppl.style.transform='translateY('+(110*(1-sp((t>=10?t-10.1:t-.15)))+'%)');
/* iris */
var c=ss(1.2,1.65,t),R0=Math.hypot(W,H)/2;
if(t>=1.2&&t<1.65){ir.style.display='block';ir.setAttribute('viewBox','0 0 '+W+' '+H);
var r0=R0*Math.pow(1-c,1.2),rot=c*Math.PI/3,v=[],d='M0 0H'+W+'V'+H+'H0Z',ln='';
for(var a=0;a<6;a++){var an=rot+a*Math.PI/3;v.push([W/2+r0*Math.cos(an),H/2+r0*Math.sin(an)])}
d+='M'+v.map(function(p){return p[0]+' '+p[1]}).join('L')+'Z';
for(a=0;a<6;a++){var p0=v[(a+5)%6],p1=v[a],dx=p1[0]-p0[0],dy=p1[1]-p0[1],l=Math.hypot(dx,dy)||1;ln+='<line x1="'+p1[0]+'" y1="'+p1[1]+'" x2="'+(p1[0]+dx/l*R0*3)+'" y2="'+(p1[1]+dy/l*R0*3)+'"/>'}
irp.setAttribute('d',d);irg.innerHTML=ln}else ir.style.display='none';
/* glass bar */
var bp=sp(tt-6.3),bw1=Math.min(400,W*.82),bw=L(120,bw1,sp(tt-6.9)),tl=Math.max(0,(bw-130))*ss(7.0,7.5,tt);
gb.style.display=bp>.001?'flex':'none';gb.style.width=bw+'px';gb.style.transform='translateX(-50%) scale('+Math.max(0,bp)+')';
gs.style.width=tl+'px';gtr.style.transform='scaleX('+(tl?1:0)+')';gk.style.left=(tl*k-15+15*0)+'px';gk.style.transform='scale('+(1+.9*hold)+')';
/* flood */
var kx1=(W-bw1)/2+88+(bw1-130),ky=H*.92-27,fs=fl.style;
if(t>=9&&t<10){fs.display='block';
if(t<9.55){var d2=2*R0*2*ss(9,9.35,t);fs.left=(kx1-d2/2)+'px';fs.top=(ky-d2/2)+'px';fs.width=d2+'px';fs.height=d2+'px';fs.borderRadius='50%'}
else{var u=ss(9.55,10,t),O=[-W*.1,-H*.1,W*1.2,H*1.2],q=LR(O,P,u);fs.left=q[0]+'px';fs.top=q[1]+'px';fs.width=q[2]+'px';fs.height=q[3]+'px';fs.borderRadius=L(0,32,u)+'px'}}
else fs.display='none';
/* cursor */
var sel=R[SEL],sx=sel[0]+sel[2]/2,sy=sel[1]+sel[3]/2,ts=(W-bw1)/2+88,
K=[[.3,W*.82,H*.9],[1.15,W/2,H/2],[2,W*.7,H*.65],[5.1,sx,sy],[6.4,ts,ky-60],[7.3,ts,ky],[8.7,ts+bw1-130,ky],[9,W*.6,H*.4]],cx=K[0][1],cy=K[0][2];
for(var j=1;j<K.length;j++)if(t>=K[j-1][0]){var e=ss(K[j-1][0],K[j][0],t);cx=L(K[j-1][1],K[j][1],e);cy=L(K[j-1][2],K[j][2],e)}
var cs=1-.18*(pulse(t,1.2)+pulse(t,5.2))-.12*hold;
cu.style.display=t>=.3&&t<9?'block':'none';cu.style.transform='translate('+cx+'px,'+cy+'px) scale('+cs+')'}
var tk=false;
function upd(){tk=false;var r=ps.getBoundingClientRect(),tot=ps.offsetHeight-pst.offsetHeight,p=Math.min(1,Math.max(0,(72-r.top)/tot));render(p*DUR)}
function req(){if(!tk){tk=true;requestAnimationFrame(upd)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);upd();
})();

/* Capa de movimiento global: cada elemento entra con un resorte (rebote), nunca con un fundido. */
(function(){
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var D=document,R=D.documentElement;
try{
function sp(t){var z=.55,w=17,wd=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*t)*(Math.cos(wd*t)+z*w/wd*Math.sin(wd*t))}
var S=.85,N=32;
function run(el,fn,delay,fill){var f=[],i;for(i=0;i<=N;i++){var o=fn(i==N?1:sp(i/N*S));o.offset=i/N;f.push(o)}return el.animate(f,{duration:S*1000,delay:delay||0,fill:fill||'backwards',easing:'linear'})}
var FX={
 word:function(el){var ws=el.querySelectorAll('.mi');for(var i=0;i<ws.length;i++)run(ws[i],function(p){return{transform:'translateY('+(115*(1-p))+'%) rotate('+(9*(1-p))+'deg)'}},i*55)},
 pop:function(el,d){run(el,function(p){return{transform:'scale('+Math.max(p,0)+')'}},d)},
 img:function(el,d){run(el,function(p){return{clipPath:'inset('+(100*(1-Math.min(p,1)))+'% 0 0 0)',transform:'translateY('+(36*(1-p))+'px) scale('+(.92+.08*p)+')'}},d)},
 row:function(el,d){run(el,function(p){return{transform:'translateX('+(-70*(1-p))+'px)'}},d)},
 rise:function(el,d){run(el,function(p){return{transform:'translateY('+(90*(1-p))+'px) rotate('+(2*(1-p))+'deg) scale('+(.95+.05*p)+')'}},d)}
};
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target;io.unobserve(el);
 var sib=el.parentNode?[].filter.call(el.parentNode.children,function(x){return x._fx===el._fx}):[el],d=Math.min(sib.indexOf(el),8)*70;
 el.classList.add('mo-on');FX[el._fx](el,d)})},{threshold:.05,rootMargin:'0px'});
function mark(sel,fx,cls,skip){[].forEach.call(D.querySelectorAll(sel),function(el){
 if(el._fx||el.closest('.nav,.pst,.home,.ct,.hx,.mcur')||(skip&&skip(el)))return;el._fx=fx;if(cls)el.classList.add(cls);io.observe(el)})}
/* titulares: palabra por palabra saliendo de una máscara */
[].forEach.call(D.querySelectorAll('h2,h3,.big'),function(el){
 if(el.closest('.nav,.pst,.home,.ct')||!el.textContent.trim())return;
 for(var n=el.firstChild;n;n=n.nextSibling)if(n.nodeType!==3)return;
 var t=el.textContent.trim().split(/\s+/);el.textContent='';
 t.forEach(function(w,i){var m=D.createElement('span');m.className='mw';var s=D.createElement('span');s.className='mi';s.textContent=w;m.appendChild(s);el.appendChild(m);if(i<t.length-1)el.appendChild(D.createTextNode(' '))});
 el._fx='word';io.observe(el)});
mark('.tags span,.sw div,.sw4 div,.btn','pop','mo-h');
mark('.gal img,.pgs img,.two img,.logos img','img','mo-i');
mark('.dark li','row','mo-h');
mark('.rv','rise','mo-h',function(el){return el._fx});
R.classList.add('mo-ready');
/* cursor con resorte + botones magnéticos (solo con mouse) */
if(matchMedia('(pointer:fine)').matches){
 var c=D.createElement('div');c.className='mcur';D.body.appendChild(c);
 var mx=0,my=0,x=0,y=0,s=1,ts=1,on=0;
 addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;if(!on){on=1;x=mx;y=my;c.style.display='block'}
  var t=e.target.closest?e.target.closest('a,button,.btn,img'):null;ts=t?2.4:1;
  var b=e.target.closest?e.target.closest('.btn'):null;if(b){var r=b.getBoundingClientRect();b.style.transition='none';b.style.transform='translate('+((mx-r.left-r.width/2)*.28)+'px,'+((my-r.top-r.height/2)*.4)+'px)';b._m=1}});
 D.addEventListener('mouseout',function(e){var b=e.target.closest?e.target.closest('.btn'):null;if(b&&b._m&&!b.contains(e.relatedTarget)){b._m=0;b.style.transition='transform .6s cubic-bezier(.2,1.9,.4,1)';b.style.transform='';setTimeout(function(){b.style.transition=''},650)}});
 (function loop(){x+=(mx-x)*.2;y+=(my-y)*.2;s+=(ts-s)*.18;c.style.transform='translate('+x+'px,'+y+'px) scale('+s+')';requestAnimationFrame(loop)})()}
}catch(err){R.classList.remove('mo-ready');console.error(err)}
})();

/* Profundidad + interactividad: las imágenes se acercan y se inclinan al cruzar el centro,
   se desenfocan con la distancia, reaccionan al mouse y se abren en un visor con resorte. */
(function(){
var D=document,R=D.documentElement,SEL='.gal img,.pgs img,.two img,.logos img',
 reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function sp(t){var z=.55,w=17,wd=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*t)*(Math.cos(wd*t)+z*w/wd*Math.sin(wd*t))}
function ss(t){t=t<0?0:t>1?1:t;return t*t*(3-2*t)}
function anim(el,fn,dur,fill,ease){var f=[],N=30;for(var i=0;i<=N;i++){var u=i/N,o=fn(ease?ease(u):(i==N?1:sp(u*dur/1000)));o.offset=u;f.push(o)}return el.animate(f,{duration:dur,fill:fill||'backwards',easing:'linear'})}
var els=[].slice.call(D.querySelectorAll(SEL)).filter(function(e){return !e.closest('.pst,.lb')});
els.forEach(function(e,i){e.classList.add('zi');e._k=i});
/* ---------- profundidad ---------- */
var items=els.map(function(e){return{el:e,cy:0,h:0,tx:0,ty:0,gx:0,gy:0,on:0}});
function measure(){items.forEach(function(i){i.el.style.transform=''});
 items.forEach(function(i){var r=i.el.getBoundingClientRect();i.cy=r.top+scrollY+r.height/2;i.h=r.height})}
var mt;function remeasure(){clearTimeout(mt);mt=setTimeout(measure,150)}
measure();addEventListener('load',measure);addEventListener('resize',remeasure);
if(window.ResizeObserver)new ResizeObserver(remeasure).observe(D.body);
if(!reduce){
 var fine=matchMedia('(pointer:fine)').matches;
 if(fine){D.addEventListener('mousemove',function(e){var t=e.target;if(!t||!t._k&&t._k!==0)return;var i=items[t._k],r=t.getBoundingClientRect();i.gx=(e.clientX-r.left)/r.width-.5;i.gy=(e.clientY-r.top)/r.height-.5;i.hov=1});
  D.addEventListener('mouseout',function(e){var t=e.target;if(t&&(t._k||t._k===0)){var i=items[t._k];i.gx=0;i.gy=0;i.hov=0}})}
 (function loop(){var vh=innerHeight,sy=scrollY;
  for(var n=0;n<items.length;n++){var i=items[n],cy=i.cy-sy;
   if(cy+i.h/2<-150||cy-i.h/2>vh+150){if(i.on){var s0=i.el.style;s0.transform='';s0.filter='';s0.boxShadow='';i.on=0}continue}
   i.on=1;var d=(cy-vh/2)/(vh/2),ad=Math.min(1,Math.abs(d)),c=1-ad;
   i.tx+=(i.gx-i.tx)*.12;i.ty+=(i.gy-i.ty)*.12;
   var rx=13*d-i.ty*9,ry=i.tx*11,z=30*c*c+(i.hov?18:0),bl=Math.max(0,ad-.55)/.45*1.8,
   S=i.el.style;S.transform='perspective(1300px) translateZ('+z.toFixed(1)+'px) rotateX('+rx.toFixed(2)+'deg) rotateY('+ry.toFixed(2)+'deg)';
   S.filter=bl>.08?'blur('+bl.toFixed(2)+'px)':'';
   S.boxShadow=(-i.tx*26).toFixed(1)+'px '+(10+24*c+i.ty*-12).toFixed(1)+'px '+(26+34*c).toFixed(1)+'px -12px rgba(26,33,51,'+(.16+.16*c).toFixed(3)+')'}
  requestAnimationFrame(loop)})()}
/* ---------- visor ---------- */
var lb=D.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Imagen ampliada');
lb.innerHTML='<i class="lbs"></i><img class="lbi" alt=""><button class="lbx" aria-label="Cerrar">✕</button><button class="lbp" aria-label="Anterior">←</button><button class="lbn" aria-label="Siguiente">→</button><span class="lbc"></span>';
D.body.appendChild(lb);
var sc=lb.querySelector('.lbs'),li=lb.querySelector('.lbi'),cc=lb.querySelector('.lbc'),cur=-1,busy=0;
function fit(e){var ar=(e.naturalWidth/e.naturalHeight)||1.5,vw=innerWidth,vh=innerHeight,w=Math.min(vw*.92,vh*.8*ar),hh=w/ar;return[(vw-w)/2,(vh-hh)/2,w,hh]}
function put(k){var e=els[k],f=fit(e);li.src=e.currentSrc||e.src;li.alt=e.alt||'';var s=li.style;s.left=f[0]+'px';s.top=f[1]+'px';s.width=f[2]+'px';s.height=f[3]+'px';cc.textContent=(k+1)+' / '+els.length;return f}
function open(k,cx,cy){if(cur>-1||busy)return;cur=k;var e=els[k],r=e.getBoundingClientRect(),f=put(k),W=Math.hypot(innerWidth,innerHeight);
 lb.style.display='block';R.style.overflow='hidden';e.style.visibility='hidden';
 anim(sc,function(p){return{clipPath:'circle('+(W*Math.min(p,1)).toFixed(0)+'px at '+cx+'px '+cy+'px)'}},700);
 var sx=r.width/f[2],sy=r.height/f[3];
 anim(li,function(p){return{transform:'translate('+((r.left-f[0])*(1-p)).toFixed(1)+'px,'+((r.top-f[1])*(1-p)).toFixed(1)+'px) scale('+(sx+(1-sx)*p)+','+(sy+(1-sy)*p)+')'}},800);
 lb.querySelector('.lbx').focus()}
function go(dir){if(cur<0)return;els[cur].style.visibility='';cur=(cur+dir+els.length)%els.length;els[cur].style.visibility='hidden';put(cur);
 anim(li,function(p){return{transform:'translateX('+(dir*140*(1-p)).toFixed(1)+'px) scale('+(.9+.1*p)+')'}},700)}
function close(){if(cur<0||busy)return;busy=1;var e=els[cur],r=e.getBoundingClientRect(),f=fit(e),W=Math.hypot(innerWidth,innerHeight),
 cx=r.left+r.width/2,cy=r.top+r.height/2,sx=r.width/f[2],sy=r.height/f[3];
 anim(sc,function(p){return{clipPath:'circle('+(W*(1-p)).toFixed(0)+'px at '+cx+'px '+cy+'px)'}},480,'both',ss);
 var a=anim(li,function(p){return{transform:'translate('+((r.left-f[0])*p).toFixed(1)+'px,'+((r.top-f[1])*p).toFixed(1)+'px) scale('+(1+(sx-1)*p)+','+(1+(sy-1)*p)+')'}},480,'both',ss);
 a.onfinish=function(){lb.style.display='none';e.style.visibility='';R.style.overflow='';cur=-1;busy=0}}
D.addEventListener('click',function(e){var t=e.target.closest?e.target.closest(SEL):null;if(t&&t._k!==undefined&&!t.closest('.pst,.lb'))open(t._k,e.clientX,e.clientY)});
lb.querySelector('.lbx').onclick=close;sc.onclick=close;lb.querySelector('.lbp').onclick=function(){go(-1)};lb.querySelector('.lbn').onclick=function(){go(1)};
D.addEventListener('keydown',function(e){if(cur<0)return;if(e.key==='Escape')close();else if(e.key==='ArrowRight')go(1);else if(e.key==='ArrowLeft')go(-1)});
})();

(function(){
var D=document,red=matchMedia('(prefers-reduced-motion:reduce)').matches;
function sp(t){var z=.5,w=16,wd=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*t)*(Math.cos(wd*t)+z*w/wd*Math.sin(wd*t))}
function an(el,fn,dur,fill){var f=[],N=30,i;for(i=0;i<=N;i++){var o=fn(i==N?1:sp(i/N*dur/1000));o.offset=i/N;f.push(o)}return el.animate(f,{duration:dur,fill:fill||'backwards',easing:'linear'})}
[].forEach.call(D.querySelectorAll('.pxw'),function(w){
 w.addEventListener('click',function(){if(!red)an(w,function(p){return{transform:'translateY('+(-46*(1-p))+'px) scale('+(1+.06*(1-p))+','+(1-.06*(1-p))+')'}},900)});
 if(red||!('IntersectionObserver' in window))return;
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.disconnect();
  var im=w.querySelector('img'),d=w.querySelector('i');
  an(d,function(p){return{transform:'scale('+Math.max(p,0)+')'}},900);
  an(w,function(p){return{transform:'translateY('+(140*(1-p))+'px) scale('+(.55+.45*p)+')'}},950)})},{threshold:.25});io.observe(w)});
})();
