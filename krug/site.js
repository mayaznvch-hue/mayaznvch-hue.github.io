const key=document.body.dataset.key, [label,layout,focus,art,b1,b2]=design(key), pin=key[0]=='P', n=+key.slice(1), idx=+focus.slice(-1)||0, mini=location.search.includes('mini'), params=new URLSearchParams(location.search);
const mark=ids.includes(params.get('mark'))?params.get('mark'):key;
if(mini)document.documentElement.classList.add('mini');
const pal=[['ffeedd','281226','fe2d83','201023'],['004926','ffffca','ff7825','1a160b'],['173cf4','fff4af','ffbba0','161433'],['d4ff16','321121','e80068','ffffff'],['1b0c2b','f9e9ff','c6ff4e','1e122b'],['ff522a','141113','171312','ffe9c9']];
let [bg,fg,ac,ink]=pin?pal[art].slice():['101014','faf9f7',({3:'ffa980',4:'ff8981',5:'91edcd',6:'da9eee',7:'99c2ff',8:'d4f798',9:'eee293',10:'b4d7ff',11:'ffae81'})[art]||'ffb18b','141215'];
if(pin&&n>6){let alt=['ff9fc6','dfff6a','ffc0d9','ff6fc5','cab1ff','ffe3ad'][art];if(n%3===1){bg=alt;fg='18121d';ac=pal[art][0];ink=pal[art][1]}if(n%3===2){bg='19161e';fg=alt;ac=alt;ink=bg}}
const style=document.body.style;for(let [k,v] of Object.entries({bg,fg,ac,ink}))style.setProperty('--'+k,'#'+v);
style.setProperty('--filter',fg==='141113'||fg==='281226'||fg==='321121'||fg==='18121d'?'brightness(0)':'brightness(0) invert(1)');
document.body.className=(pin?'pin ':'')+(['side','dash','seal'].includes(layout)?'rail':'');document.title='KRUG · '+key+' · '+label;
style.setProperty('--artink',['18121d','1a160b','201023','171312','1e122b','1a160b','161433','281226','141113','321121','1b0c2b','004926','173cf4'].includes(ink)?'brightness(0)':'brightness(0) invert(1)');
if([3,6,10,13,16,20,23,26,30].includes(n))style.setProperty('--soften','brightness(0) invert(1)');
const events=[['Первая волна','18 дек','22:00','Лайв и хаус',0,'Mira открывает вечер электронным лайвом. В полночь за пульт встаёт Soft Signal.'],['После полуночи','19 дек','23:30','Техно и брейкс',600,'Два сета подряд. Alta начинает с минимал-техно, Lumen подхватывает ритм на рассвете.'],['Тихий бар','24 дек','20:00','Винил и эмбиент',0,'Камерный вечер у барной стойки. Soft Signal ставит пластинки, а Mira играет короткий лайв.'],['До рассвета','26 дек','23:00','Электро и лайв',800,'Финальная встреча декабря. Lumen играет электро, а Alta закрывает ночь длинным сетом.']];
const artists=[['Mira','Электронный лайв','Мягкий бас, полевые записи и мелодии, которые проступают из шума.','Набережная перед рассветом и магазин пластинок с секцией эмбиента.'],['Soft Signal','Хаус на виниле','Тёплый хаус и ломаный ритм из редких виниловых изданий.','Бар с винилом и двор с летним кинотеатром.'],['Alta','Техно','Упругое техно, сухая перкуссия и длинные синтезаторные партии.','Клуб в бывшем цехе и смотровая площадка над городом.'],['Lumen','Электро и брейкс','От тихих пауз до резких смен ритма в одном сете.','Пешеходный мост и выставка световых инсталляций.']];
const cast=[[0,1],[2,3],[1,0],[3,2]],price=i=>events[i][4]?events[i][4]+' ₽':'Бесплатно',pair=i=>cast[i].map(j=>artists[j][0]).join('  /  ');
let state={tickets:[],hearts:[],steps:0,rewards:[],points:120};
const sk='krug-demo-'+key;try{if(!mini)Object.assign(state,JSON.parse(localStorage.getItem(sk)||'{}'))}catch{}
const save=()=>{try{localStorage.setItem(sk,JSON.stringify(state))}catch{}};
const item=(a,b,c='')=>'<button class="item" data-go="'+a+'"><span>'+b+'</span><span>'+c+'</span></button>';
const btn=(a,t,c='cta')=>'<button class="'+c+'" data-go="'+a+'">'+t+'</button>';
const media=i=>pin?'<div class="media f" style="background-position:'+((i%3)*50)+'% '+(i>2?100:0)+'%"></div>':'<div class="media" style="background-image:url(../media/'+i+'.webp)"></div>';
const poster=i=>media(pin?(art+i+1)%6:[3,6,'club',11][i]),pic=i=>media(pin?(art+i+2)%6:[5,9,4,10][i]);
const qrIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14v4h4v3M21 13v4M14 21h1M21 20v2"/></svg>';
function qr(code){let q=new QRCode(-1,0);q.addData('KRUG-DEMO-'+code);q.make();let l=q.getModuleCount(),d='';for(let i=0;i<l;i++)for(let j=0;j<l;j++)if(q.isDark(i,j))d+='M'+j+' '+i+'h1v1h-1Z';return '<svg class="qr" role="img" aria-label="Демонстрационный QR" viewBox="-4 -4 '+(l+8)+' '+(l+8)+'" shape-rendering="crispEdges"><rect x="-4" y="-4" width="100%" height="100%" fill="white"/><path d="'+d+'" fill="#111"/></svg>'}
const nav=[['dates','Афиша'],['people','Артисты'],['bonus','Бонусы'],['pass','Мои билеты']];
const target=focus[0]==='m'?cast.findIndex(c=>c[0]===idx):focus[0]==='e'?idx:0;
const routes=['Вход','Танцпол','Финал'], score=[10,4,5], rewards=['Стикерпак KRUG','Напиток вечера','Гостевой вход'],cost=[30,80,150],log=[['Тёплый звук','05 дек',45],['Новая сцена','28 ноя',40],['Глубже','14 ноя',35]];
const slide=()=>({
 pass:['Карта гостя','Мой билет','Покажи QR на входе. Здесь же останутся билеты на следующие вечеринки.','pass','Мои билеты'],
 route:['Маршрут вечера','Три точки ночи','Отметься на входе, на танцполе и в финале. За весь маршрут получишь 19 баллов.','route','Мой маршрут'],
 bonus:['Клубная карта',state.points+' баллов','Выбери бонус за прошлые визиты или посмотри, как пополнить баланс.','bonus','Выбрать бонус'],
 history:['Архив гостя','Мои ночи','Три встречи, шесть сетов. Вспомни, кто играл, и проверь начисления.','history','История визитов'],
 friends:['Резиденты KRUG','Свои люди','Сохраняй любимых артистов и выбирай следующую встречу по лайнапу.','people','Выбрать артиста']
})[focus]||(focus[0]==='e'?[events[idx][1]+' · '+events[idx][2],events[idx][0],pair(idx)+'  ·  '+events[idx][3],'e'+idx,state.tickets.includes(idx)?'Мой билет':'Получить билет']:[artists[idx][1],artists[idx][0],artists[idx][2],'m'+idx,'Об артисте']);
const slip=()=>'<button class="slip" data-go="qr"><div class="row"><strong>KRUG</strong><small>КАРТА ГОСТЯ</small></div><div class="ticketrow">'+qr('GUEST')+'<b>Алекс<br>№ 0184</b></div><div class="row"><span>'+state.points+' баллов</span><strong>Мой QR</strong></div></button>';
const nums=()=>'<div class="numbers">'+[['history','3','Визиты'],['bonus',state.points,'Баллы'],['pass',state.tickets.length,'Билеты']].map(([a,b,c])=>btn(a,'<b>'+b+'</b><small>'+c+'</small>','num')).join('')+'</div>';
function section(t){
let [h,g,ct] = ({artists:['Лайнап','people','Все артисты'],people:['Артисты','people','Мой круг'],line:['Кто играет','e'+target,'О событии'],events:['Ближайшие события','dates','Вся афиша'],dates:['Афиша декабря','dates','Все даты'],stats:['Мой профиль','qr','Личный QR'],steps:['Маршрут вечера','route','Отметиться'],history:['Прошлые события','history','Все визиты'],rewards:['Бонусы','bonus','Баланс']})[t];
let body='';
if(t==='stats')body=nums();
else if(t==='people'||t==='artists')body='<div class="people">'+artists.map(([name,genre],i)=>btn('m'+i,pic(i)+'<div><b>'+name+'</b><small>'+genre+'</small></div>','person')).join('')+'</div>';
else if(t==='events')body='<div class="cards">'+events.map(([title,date,time],i)=>btn('e'+i,poster(i)+'<small>'+date+' · '+time+'</small><b>'+title+'</b>'+pair(i),'card')).join('')+'</div>';
else if(t==='dates')body=events.map(([title,date,time],i)=>btn('e'+i,'<span>'+date+' · '+time+'</span><b>'+title+'</b><span>'+pair(i)+'</span><span>'+price(i)+'</span>','list')).join('');
else if(t==='line')body=cast[target].map((j,i)=>btn('m'+j,'<span>'+(i?'01:30':events[target][2])+'</span><b>'+artists[j][0]+'</b><span>'+artists[j][1]+'</span><span>Профиль</span>','list')).join('');
else body='<div class="numbers">'+(t==='steps'?routes:t==='history'?log.map(x=>x[0]):rewards).map((v,i)=>btn(g,'<small>'+(t==='steps'?(i<state.steps?'Готово':'+'+score[i]+' баллов'):t==='history'?log[i][1]:cost[i]+' баллов')+'</small><b>'+v+'</b>','num')).join('')+'</div>';
return '<section class="section"><div class="bar"><h2>'+h+'</h2>'+btn(g,ct,'link')+'</div>'+body+'</section>'}
function render(){
 let [tag,h,p,act,cta]=slide();
 let copy='<div class="copy"><div class="meta"><span>Москва</span><span>'+tag+'</span></div><h1>'+h+'</h1><p>'+p+'</p><div class="btns">'+btn(act,cta)+btn(focus[0]==='e'?'line':'dates',focus[0]==='e'?'Лайнап':'Афиша','sec')+'</div></div>';
 let ribbon='<div class="ribbon">'+Array(3).fill(artists.map(x=>'<span>'+x[0]+'</span>').join('')).join('')+'</div>';
 let illustration=media(art);
 const variants={7:'orbit',8:'rays',10:'lines',13:'film',15:'orbit',17:'rays',18:'lines',20:'film',21:'rays',24:'orbit',25:'film',26:'rays',29:'lines',30:'orbit'};
 if(pin&&variants[n])illustration='<div class="media graphic '+variants[n]+'"><img src="../marks/'+key+'.svg" alt=""></div>';
 let hero='<div class="hero '+layout+'">'+copy+illustration+(['pass','badge'].includes(layout)?slip():layout==='dash'?nums():layout==='duo'?media(art===8?4:8):pin&&['print','cover','two','strip','float'].includes(layout)?btn('e'+target,'<span>'+events[target][1]+'<br><small>'+events[target][2]+'</small></span>','stamp'):'')+'</div>';
 style.setProperty('--fit',focus==='e1'?(pin?'15cqw':'18cqw'):focus==='e3'?(pin?'16cqw':'19cqw'):focus==='bonus'?'18cqw':focus==='m1'?'19cqw':focus==='friends'?'21cqw':focus==='route'?'18cqw':'22cqw');
 document.getElementById('web').innerHTML='<div class="wrap"><header><button class="logo" data-go="home"><img class="'+(mark===key?'':'custom')+'" style="--back:'+marks[mark][1]+'" src="../marks/'+mark+'.svg" alt="">KRUG</button><nav>'+nav.map(x=>btn(...x,'')).join('')+'</nav><div class="actions">'+btn('qr',qrIcon+'Мой QR','pill')+'<button aria-label="Меню" class="menu" data-go="menu">☰</button></div></header><main>'+(pin&&['strip','bill','type'].includes(layout)?ribbon:'')+hero+(pin&& !['strip','bill','type'].includes(layout)?ribbon:'')+section(b1)+section(b2)+'</main><footer><span>KRUG · Демо '+key+'</span>'+btn('reset','Сбросить демо','link')+'</footer></div>'
}
let dialog=document.querySelector('dialog');
function show(h,s){dialog.innerHTML='<div class="row"><h2>'+h+'</h2><button class="close" aria-label="Закрыть" data-go="close">×</button></div>'+s+'<div class="notice">Демо KRUG · Без оплаты и реального бронирования</div>';if(!dialog.open)dialog.showModal();dialog.scrollTop=0}
function go(a){
 let i=Number(a.slice(1)),e=events[i],m=artists[i],id=a[0];
 if(a==='close')return dialog.close();
 if(a==='home'){window.scrollTo({top:0,behavior:'smooth'});return}
 if(a==='menu')return show('Меню',nav.map(x=>item(...x)).join('')+item('route','Маршрут')+item('history','Визиты'));
 if(a==='dates')return show('Афиша',events.map(([t,d,time],j)=>item('e'+j,'<b>'+t+'</b><br>'+d+' · '+time,price(j))).join(''));
 if(a==='line')return show(events[target][0],cast[target].map((j,k)=>item('m'+j,artists[j][0],k?'01:30':events[target][2])).join('')+btn('e'+target,'К событию'));
 if(id==='e'&&e)return show(e[0],poster(i)+'<p><b>'+e[1]+' · '+e[2]+' · Москва</b><br>'+e[5]+'</p>'+cast[i].map(j=>item('m'+j,artists[j][0],artists[j][1])).join('')+'<div class="btns">'+(state.tickets.includes(i)?btn('t'+i,'Показать билет'):btn('b'+i,'Оформить · '+price(i)))+'</div>');
 if(id==='b'&&e){if(!state.tickets.includes(i))state.tickets.push(i);save();render();return go('t'+i)}
 if(id==='t'&&e)return show('Билет оформлен','<div class="tc"><b>'+e[0]+'</b><br>'+e[1]+' · '+e[2]+qr('EVENT-'+i)+'Демо-билет · QR не даёт права на вход</div><p>'+btn('c'+i,'Отменить билет','link')+'</p>');
 if(id==='c'&&e){state.tickets=state.tickets.filter(j=>j!==i);save();render();return go('pass')}
 if(a==='pass')return show('Мои билеты',(state.tickets.length?state.tickets.map(j=>item('t'+j,events[j][0],events[j][1])).join(''):'<p>Пока нет билетов. Выбери событие в афише.</p>')+btn('dates','Открыть афишу'));
 if(a==='qr')return show('Мой QR','<div class="tc">'+qr('GUEST')+'Алекс · № 0184<p>'+state.points+' баллов · 3 визита</p></div>'+item('pass','Мои билеты',state.tickets.length)+item('route','Маршрут вечера',state.steps+' / 3')+item('bonus','Бонусы',state.points));
 if(a==='people')return show('Артисты',artists.map(([name,genre],j)=>item('m'+j,(state.hearts.includes(j)?'♥ ':'')+name,genre)).join('')+'<p>В моём круге · '+state.hearts.length+'</p>');
 if(id==='m'&&m)return show(m[0],pic(i)+'<p>'+m[1]+'. '+m[2]+'</p><p><b>Любимые места</b><br>'+m[3]+'</p>'+btn('h'+i,state.hearts.includes(i)?'Убрать из круга':'В мой круг')+'<p>Ближайшие выступления</p>'+events.map((evt,j)=>cast[j].includes(i)?item('e'+j,evt[0],evt[1]):'').join(''));
 if(id==='h'&&m){state.hearts=state.hearts.includes(i)?state.hearts.filter(j=>j!==i):[...state.hearts,i];save();return go('m'+i)}
 if(a==='history')return show('Мои визиты',log.map(([title,date,pts],j)=>item('v'+j,title+' · '+date,'+'+pts)).join('')+item('bonus','Баланс',state.points));
 if(id==='v'&&log[i])return show(log[i][0],poster(i)+'<p>'+log[i][1]+' · '+pair(i)+'</p><p>За визит и активность начислено '+log[i][2]+' баллов.</p>'+btn('history','Все визиты'));
 if(a==='route')return show('Маршрут',routes.map((r,j)=>item(j===state.steps?'step':'info'+j,r,j<state.steps?'✓ Готово':'+'+score[j]+' баллов')).join('')+(state.steps<3?btn('step','Отметиться · '+routes[state.steps]):'<p>Маршрут пройден. Начислено 19 баллов.</p>'));
 if(a.startsWith('info'))return show('Этап маршрута','<p>'+(+a.slice(4)<state.steps?'Баллы уже начислены.':'Сначала пройди предыдущие этапы.')+'</p>'+btn('route','Вернуться'));
 if(a==='step'){if(state.steps<3)state.points+=score[state.steps++];save();render();return go('route')}
 if(a==='bonus')return show(state.points+' баллов',rewards.map((r,j)=>item('r'+j,r,state.rewards.includes(j)?'Получено':cost[j]+' баллов')).join('')+item('route','Заработать баллы',state.steps+' / 3')+item('ledger','История баллов'));
 if(a==='ledger')return show('История баллов',log.map(x=>'<p>'+x[0]+' · +'+x[2]+'</p>').join('')+routes.slice(0,state.steps).map((x,j)=>'<p>'+x+' · +'+score[j]+'</p>').join('')+state.rewards.map(j=>'<p>'+rewards[j]+' · −'+cost[j]+'</p>').join('')+btn('bonus','Мой баланс'));
 if(id==='r'&&rewards[i])return show(rewards[i],state.rewards.includes(i)?'<p>Бонус получен</p>'+qr('REWARD-'+i):state.points<cost[i]?'<p>Не хватает '+(cost[i]-state.points)+' баллов.</p>'+btn('route','К маршруту'):'<p>Списать '+cost[i]+' баллов за бонус?</p>'+btn('x'+i,'Подтвердить'));
 if(id==='x'&&rewards[i]){if(!state.rewards.includes(i)&&state.points>=cost[i]){state.points-=cost[i];state.rewards.push(i)}save();render();return go('r'+i)}
 if(a==='reset')return show('Начать заново?','<p>Билеты, бонусы и выбранные артисты этого макета будут сброшены.</p>'+btn('clear','Сбросить'));
 if(a==='clear'){try{localStorage.removeItem(sk)}catch{}location.reload()}
}
document.addEventListener('click',ev=>{let b=ev.target.closest('[data-go]');if(b)go(b.dataset.go);else if(ev.target===dialog)dialog.close()});render();
