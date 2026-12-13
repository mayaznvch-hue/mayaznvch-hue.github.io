let matchLogo='';
const $=s=>document.querySelector(s),grid=$('#grid'),modal=$('#detail');
const icons={heart:'M20.8 4.9a5.5 5.5 0 0 0-7.8 0L12 6l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.2 1-1.1a5.5 5.5 0 0 0 0-7.8Z',dl:'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',close:'M5 5l14 14M19 5 5 19',prev:'m15 5-7 7 7 7',next:'m9 5 7 7-7 7',desktop:'M2 4h20v13H2zM12 17v4M8 21h8',phone:'M7 2h10v20H7zM11 19h2',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',dense:'M3 3h4v4H3zM10 3h4v4h-4zM17 3h4v4h-4zM3 10h4v4H3zM10 10h4v4h-4zM17 10h4v4h-4zM3 17h4v4H3zM10 17h4v4h-4zM17 17h4v4h-4z'};
const ic=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>';
$('#brand').innerHTML=Array.from({length:8},(_,j)=>'<circle transform="rotate('+45*j+')" cy="-34" r="10.1"/>').join('');
$('#zip').innerHTML=ic('dl')+'<span>Скачать всё</span><b>ZIP</b>';
let web=false,filter='all',liked=false,named=false,tight=false,phone=false,current=null,favs=[],shown=[];
try{favs=JSON.parse(localStorage.krugFavourites||'[]')}catch{}
const ident=k=>(web?'site':'logo')+k, title=k=>web?design(k)[0]:marks[k][0], isFav=k=>favs.includes(ident(k));
function save(k){const id=ident(k);favs=isFav(k)?favs.filter(x=>x!==id):[...favs,id];try{localStorage.krugFavourites=JSON.stringify(favs)}catch{}updateLikes();document.querySelectorAll('[data-heart="'+k+'"]').forEach(b=>{b.classList.toggle('yes',isFav(k));b.setAttribute('aria-pressed',isFav(k))})}
function updateLikes(){let b=$('#likes');b.innerHTML=ic('heart')+'<span>Избранное</span>'+favs.length;b.classList.toggle('active',liked);b.setAttribute('aria-pressed',liked);b.title='Избранное';['logos','websites'].forEach((s,i)=>$('#'+s+' sup').textContent=liked?favs.filter(t=>t.startsWith(i?'site':'logo')).length:60)}
const switcher=()=>'<button class="switch '+(named?'on':'')+'" data-switch aria-pressed="'+named+'" title="Показать подпись KRUG"><span>С названием</span><i></i></button>';
const heart=(k,c)=>'<button class="'+c+(isFav(k)?' yes':'')+'" data-heart="'+k+'" aria-label="Избранное '+k+'" aria-pressed="'+isFav(k)+'">'+ic('heart')+'</button>';
const face=k=>'<img alt="" src="marks/'+k+'.svg">'+(named?'<strong>KRUG</strong>':'');
const color=k=>'background:'+marks[k][1]+';color:'+marks[k][2];
function resize(){document.querySelectorAll('.art iframe').forEach(f=>f.style.transform='scale('+f.parentElement.clientWidth/1280+')')}
const monitor=new IntersectionObserver(entries=>{for(let e of entries){let el=e.target;if(e.isIntersecting&&!el.firstChild){el.innerHTML='<iframe title="'+el.dataset.open+'" tabindex="-1" aria-hidden="true" src="sites/'+el.dataset.open+'.html?mini"></iframe>';resize()}else if(!e.isIntersecting)el.replaceChildren()}},{rootMargin:'500px 0px'});
function render(){
 monitor.disconnect();$('#logos').classList.toggle('on',!web);$('#websites').classList.toggle('on',web);updateLikes();
 $('#chips').innerHTML=[['all','Все'],['P','<span class="maya"></span>Pinterest'],['A','<span class="app"></span>Mini App']].map(([k,t])=>'<button data-group="'+k+'" class="chip '+(filter===k?'on':'')+'">'+t+'</button>').join('');
 $('#opts').innerHTML=(web?'':switcher())+'<div class="density"><button data-density="0" aria-label="Крупная сетка" class="'+(!tight?'on':'')+'">'+ic('grid')+'</button><button data-density="1" aria-label="Мелкая сетка" class="'+(tight?'on':'')+'">'+ic('dense')+'</button></div>';
 shown=ids.filter(k=>(filter==='all'||filter===k[0])&&(!liked||isFav(k)));
 grid.className=(web?'sites ':'')+(tight?'tight':'');
 grid.innerHTML=shown.map(k=>'<article><button data-open="'+k+'" aria-label="Открыть '+k+' '+title(k)+'" class="art '+(named&&!web?'named':'')+'" style="'+(web?'':color(k))+'">'+(web?'':face(k))+'</button>'+heart(k,'heart')+'<div class="caption"><b>'+title(k)+'</b><span>'+k+'</span></div></article>').join('')||'<div class="empty"><h2>Пока ничего не выбрано</h2><p>Нажми на сердечко, чтобы сохранить вариант здесь.</p><button class="dark" data-all>Показать все</button></div>';
 if(web)grid.querySelectorAll('.art').forEach(el=>monitor.observe(el));
}
const round=(id,label,c='')=>'<button class="round '+c+'" title="'+label+'" aria-label="'+label+'" data-act="'+id+'">'+ic(id)+'</button>';
const siteSrc=k=>'sites/'+k+'.html'+(matchLogo?'?mark='+matchLogo:'');
const chooser=()=>'<label class="picker">Лого <select aria-label="Примерить логотип"><option value="">Родной</option>'+ids.map(k=>'<option value="'+k+'" '+(matchLogo===k?'selected':'')+'>'+k+' · '+marks[k][0]+'</option>').join('')+'</select></label>';
modal.addEventListener('change',ev=>{matchLogo=ev.target.value;modal.querySelector('iframe').src=siteSrc(current);modal.querySelector('.actions a').href=siteSrc(current)});
function detail(k){
 current=k;let label=title(k);modal.innerHTML='<div class="topbar"><div class="example">'+round('close','Закрыть')+'<b>'+k+'</b><strong>'+label+'</strong><em>'+(k[0]==='P'?'Pinterest Майи':'Mini App')+'</em></div>'+(web?'<div class="device">'+round('desktop','Компьютер',phone?'':'chosen')+round('phone','Телефон',phone?'chosen':'')+'</div>':'')+'<div class="actions">'+heart(k,'round')+(web?'<a class="light" href="'+siteSrc(k)+'" target="_blank">Отдельно</a>':'')+'</div></div><div class="stage '+(web&&phone?'phone':!web&&named?'named':'')+'" style="'+(web?'':color(k))+'">'+(web?'<iframe title="'+label+'" src="'+siteSrc(k)+'"></iframe>':face(k))+'</div><div class="bottom"><div class="pager">'+round('prev','Предыдущий')+'<span>'+(shown.indexOf(k)+1)+' / '+shown.length+'</span>'+round('next','Следующий')+'</div>'+(web?chooser()+'<div class="hint">Демо · Тестовые билеты</div><a class="dark" href="KRUG-120.zip" download>'+ic('dl')+'Все макеты</a>':'<div class="actions">'+switcher()+'<button class="light" data-out="svg">SVG</button><button class="dark" data-out="png">'+ic('dl')+'PNG</button></div>')+'</div>';if(!modal.open)modal.showModal()
}
function download(k,format){
 const name='KRUG-'+k+(named?'-type':'')+'.'+format;let src=vectors[k];if(named)src=src.replace('viewBox="-50 -50 100 100"','viewBox="-53 -52 106 133"').replace('width="1024" height="1024"','width="1024" height="1285"').replace('</svg>','<text x="0" y="71" font-family="Arial,sans-serif" font-size="29" font-weight="900" letter-spacing="-1.7" text-anchor="middle">KRUG</text></svg>');
 function fire(blob){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
 let blob=new Blob([src],{type:'image/svg+xml;charset=utf-8'});if(format==='svg')return fire(blob);
 let image=new Image();image.onload=()=>{let canvas=document.createElement('canvas');canvas.width=2048;canvas.height=named?2570:2048;canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);URL.revokeObjectURL(image.src);canvas.toBlob(fire)};image.src=URL.createObjectURL(blob)
}
function step(d){detail(shown[(shown.indexOf(current)+shown.length+d)%shown.length])}
document.addEventListener('click',ev=>{
 let b=ev.target.closest('button');if(!b)return;let d=b.dataset;
 if(d.open)return detail(d.open);
 if(d.heart){save(d.heart);if(liked&&!modal.open)render();return}
 if(d.out)return download(current,d.out);
 if(d.act){if(d.act==='close')modal.close();else if(['prev','next'].includes(d.act))step(d.act==='prev'?-1:1);else{phone=d.act==='phone';$('.stage').classList.toggle('phone',phone);document.querySelectorAll('.device button').forEach(btn=>btn.classList.toggle('chosen',btn===b))}return}
 if(d.switch!==undefined){named=!named;if(modal.open)detail(current)}
 else if(d.density)tight=!!Number(d.density);
 else if(d.group)filter=d.group;
 else if(b.id==='likes')liked=!liked;
 else if(b.id==='logos'||b.id==='websites')web=b.id==='websites';
 else if(d.all!==undefined){liked=false;filter='all'}else return;render()
});
window.addEventListener('resize',resize);
document.addEventListener('keydown',e=>{if(modal.open&&['ArrowLeft','ArrowRight'].includes(e.key))step(e.key==='ArrowRight'?1:-1)});
modal.addEventListener('close',()=>{current=null;modal.replaceChildren();if(liked)render()});
render();
