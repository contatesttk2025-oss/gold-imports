const WA="5547992826934";
const products=[{"name": "iPhone 14", "storage": "128GB", "color": "Branco", "cond": "100% · Genuína", "price": "2.899", "old": null, "save": null, "line": "Seminovo Premium", "tags": ["seminovo"], "warranty": "10 meses de garantia", "slug": "iphone-14-branco-100"}, {"name": "iPhone 14 Pro Max", "storage": "128GB", "color": "Deep Purple", "cond": "Bateria 85%", "price": "3.799", "old": "3.999", "save": "-5%", "line": "Linha Pro", "tags": ["pro", "seminovo"], "warranty": "10 meses de garantia", "slug": "iphone-14-promax-purple"}, {"name": "iPhone 15", "storage": "128GB", "color": "Preto", "cond": "Bateria 85%", "price": "3.299", "old": "3.499", "save": "-6%", "line": "Seminovo Premium", "tags": ["seminovo"], "warranty": "10 meses de garantia", "slug": "iphone-15-preto"}, {"name": "iPhone 16 Pro Max", "storage": "256GB", "color": "Natural Titanium", "cond": "Bateria 92%", "price": "5.899", "old": "6.299", "save": "-6%", "line": "Linha Pro", "tags": ["pro"], "warranty": "10 meses de garantia", "slug": "iphone-16-promax-titanium"}, {"name": "iPhone 15 Pro", "storage": "128GB", "color": "Blue Titanium", "cond": "Bateria 88%", "price": "3.999", "old": null, "save": null, "line": "Linha Pro", "tags": ["pro", "seminovo"], "warranty": "10 meses de garantia", "slug": "iphone-15-pro-blue"}, {"name": "iPhone 15 Pro", "storage": "128GB", "color": "Preto", "cond": "Bateria 86%", "price": "3.999", "old": null, "save": null, "line": "Linha Pro", "tags": ["pro", "seminovo"], "warranty": "10 meses de garantia", "slug": "iphone-15-pro-preto"}, {"name": "iPhone 14", "storage": "128GB", "color": "Branco", "cond": "Bateria 87%", "price": "2.799", "old": null, "save": null, "line": "Seminovo Premium", "tags": ["seminovo"], "warranty": "6 meses de garantia", "slug": "iphone-14-branco-87"}];
function img(slug){return "assets/img/"+slug+".jpg"}
function imgSm(slug){return "assets/img/"+slug+"@sm.jpg"}
function cardHTML(p,i){
  return '<article class="card" style="transition-delay:'+((i%3)*70)+'ms" onclick="openModal('+i+')">'+
    '<div class="card-media">'+
      (p.save?'<span class="flag save">'+p.save+'</span>':'<span class="flag">'+p.storage+'</span>')+
      '<img alt="'+p.name+' '+p.color+'" loading="lazy" width="800" height="800" '+
      'srcset="'+imgSm(p.slug)+' 400w, '+img(p.slug)+' 800w" sizes="(max-width:560px) 100vw, 33vw" '+
      'src="'+img(p.slug)+'"></div>'+
    '<div class="card-body">'+
      '<div class="card-line">'+p.line+'</div>'+
      '<div class="card-name">'+p.name+'</div>'+
      '<div class="card-meta"><span>'+p.color+'</span><span class="sep"></span><span>'+p.storage+'</span><span class="sep"></span><span>'+p.cond+'</span></div>'+
      '<div class="card-foot"><div>'+
        (p.old?'<div class="p-old">R$ '+p.old+'</div>':'')+
        '<div class="p-now"><small>R$</small> '+p.price+'</div></div>'+
        '<span class="c-go">Detalhes <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M9 6l6 6-6 6"/></svg></span>'+
      '</div></div></article>';
}
let current=products;
function render(f){
  current=(!f||f==="all")?products:products.filter(function(p){return p.tags.indexOf(f)>-1});
  var grid=document.getElementById('grid');
  grid.innerHTML=current.map(cardHTML).join('');
  var cards=grid.querySelectorAll('.card');
  for(var i=0;i<cards.length;i++)cards[i].classList.add('reveal');
  requestAnimationFrame(function(){for(var i=0;i<cards.length;i++)cards[i].classList.add('in');});
}
function openModal(i){
  var p=current[i];
  var im=document.getElementById('m-img');
  im.src=img(p.slug); im.alt=p.name+' '+p.color;
  document.getElementById('m-line').textContent=p.line;
  document.getElementById('m-name').textContent=p.name+' '+p.storage;
  document.getElementById('m-meta').textContent=p.color+' · '+p.cond;
  document.getElementById('m-warr').textContent=p.warranty;
  document.getElementById('m-price').innerHTML=(p.old?'<small style="text-decoration:line-through;margin-right:8px">R$ '+p.old+'</small>':'')+'R$ '+p.price;
  var msg='Olá! Vim pelo site. Tenho interesse no '+p.name+' '+p.storage+' ('+p.color+', '+p.cond+') — R$ '+p.price+'. Está disponível?';
  document.getElementById('m-link').href='https://wa.me/'+WA+'?text='+encodeURIComponent(msg);
  document.getElementById('modal').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeModal(){document.getElementById('modal').classList.remove('open');document.body.style.overflow='';}
addEventListener('keydown',function(e){if(e.key==='Escape')closeModal();});
document.getElementById('filters').addEventListener('click',function(e){
  var c=e.target.closest('.chip');if(!c)return;
  var chips=document.querySelectorAll('.chip');for(var i=0;i<chips.length;i++)chips[i].classList.remove('active');
  c.classList.add('active');render(c.dataset.f);
});
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{threshold:.14});
function obs(){var els=document.querySelectorAll('.reveal:not(.in)');for(var i=0;i<els.length;i++)io.observe(els[i]);}
var nav=document.getElementById('nav');
addEventListener('scroll',function(){nav.classList.toggle('scrolled',scrollY>30);},{passive:true});
var hp=document.getElementById('heroPhone');
addEventListener('scroll',function(){var y=Math.min(scrollY,600);hp.style.transform='translateY('+(y*0.10)+'px) scale(1)';},{passive:true});
render('all');obs();
