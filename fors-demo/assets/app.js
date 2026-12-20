const concept=document.body.dataset.concept,one=concept==='01',initial=document.body.dataset.mode,hero='../../assets/help.webp';

const $=s=>document.querySelector(s),root=$('#root'),modal=$('#modal');
const paths={
bolt:'M14 1 2 14h9l-2 9L22 9h-10z',
tow:'M1 13H15V5H19L23 10V16H21M15 16H8M3 16H1V13M3 10L5 6H11L14 10ZM8 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M21 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M11 18h2',menu:'M3 8h18M3 16h18',arr:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',ne:'M5 19 19 5M6 5h13v13',right:'m9 6 6 6-6 6',pin:'M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
cross:'M6 6l12 12M6 18 18 6',person:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2',time:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
battery:'M2 7h20v13H2zM5 4h3m8 0h3m-14 9h4m6 0h4m-2-2v4', plug:'M6 9h12v3a6 6 0 0 1-12 0ZM9 9V3m6 6V3m-3 15v4M4 9h16',
tire:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0M12 6v6l-5 3m5-3 5 3',tool:'m4 22-2-2 9-10a6 6 0 0 1 7-8l-4 4 4 4 4-4a6 6 0 0 1-8 7Z',
cable:'M3 4h5v5H3zM4 4V1m3 3V1M5.5 9v8a4.5 4.5 0 0 0 9 0v-3a3 3 0 0 1 6 0v7',
car:'M2 18V11L5 5h14l3 6v7H2ZM2 11h20M4 18v2m16-2v2M5 14h3m8 0h3',
home:'M3 10 12 2l9 8v11h-7v-7h-4v7H3z',card:'M2 5h20v14H2zM2 10h20M6 15h3',check:'m4 12 5 5L20 6',
target:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 1v5m0 12v5M1 12h5m12 0h5M13 12a1 1 0 1 0-2 0 1 1 0 1 0 2 0',chat:'M3 4h18v13H9l-6 5ZM8 9h8m-8 4h5',
nav:'M2 10 22 2l-8 20-3-9Z',help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3q-1 0-1 2M12 17v.2',
};
const ic=(k,n=22)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="${k==='bolt'?'currentColor':'none'}" stroke="currentColor" stroke-width="${k==='bolt'?0:1.75}" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[k]}"/></svg>`;
const S=[
['Выездная зарядка','bolt','Привезём 5, 10 или 15 кВт·ч к вашему электромобилю.'],
['Эвакуатор','tow','Партнёр перевезёт автомобиль на платформе до зарядной станции или сервиса.'],
['Запуск 12 В','battery','Поможем запустить автомобиль при разряде вспомогательного аккумулятора.'],
['Диагностика','tool','Осмотрим электромобиль на месте и поможем определить причину сбоя.'],
['Шиномонтаж','tire','Организуем выезд мобильного шиномонтажа к автомобилю.'],
['Помощь с разъёмом','plug','Проверим подключение, если не начинается зарядка или застрял штекер.'],
['Доставка кабеля','cable','Уточним тип разъёма и доставим подходящий зарядный кабель.'],
['После простоя','time','Проверим состояние машины и поможем с запуском после долгой стоянки.'],
['Авто из Китая','car','Подберём разъём и зарядим электромобиль после перевозки из Китая.']
];
const QA=[
['Сколько энергии заказать?','Для короткого пути до станции начните с 5 кВт·ч. Если до неё далеко, рассмотрите 10 или 15 кВт·ч. Запас хода зависит от модели, погоды и расхода автомобиля.'],
['Когда лучше выбрать эвакуатор?','Если автомобиль неисправен или зарядка на месте невозможна, выберите эвакуатор и укажите адрес назначения. Партнёр рассчитает стоимость перевозки по маршруту.'],
['Что делать, если я не знаю тип разъёма?','В заявке оставьте «Не знаю» и укажите модель автомобиля. Перед выездом специалисту нужно будет уточнить совместимость.'],
['Как считается выезд за МКАД?','Для зарядки и запуска 12 В добавьте 60 ₽ за каждый километр от МКАД в одну сторону. Ночной срочный вызов добавляет 1 000 ₽. Тарифы предварительные. Для остальных услуг условия уточняются отдельно.'],
['Можно ли вызвать помощь прямо сейчас?','Это интерактивный макет. Все статусы, адреса на схеме и время прибытия приведены для примера. Заявки остаются в браузере, выезд и оплата не выполняются.']
];
const addr=['Кутузовский проспект, 36','Пресненская набережная, 8','Улица 1905 года, 7'];
const money=v=>v==null?'По расчёту':v.toLocaleString('ru-RU')+' ₽',esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
function load(){try{return JSON.parse(localStorage.getItem('fors-demo-' + concept + '-v2'))||{}}catch{return {}}}
let db={orders:[],car:'Zeekr 001',plug:'GB/T',member:false,...load()};
function save(){try{localStorage.setItem('fors-demo-' + concept + '-v2',JSON.stringify(db))}catch{notify('Изменения доступны до закрытия страницы')}}
const make=()=>({s:0,pin:null,condition:'Колёса свободны',pack:0,km:0,night:false,address:'',dest:'',car:db.car,plug:db.plug,tel:'',note:''});
let draft=make(),app=false,screen='home',prev='home',current=0,timer;
const active=()=>db.orders.find(o=>o.stage<4);
const cost=o=>o.s===0?[3490,4490,5490][o.pack]:o.s===2?1490:null;
const total=o=>cost(o)==null?null:cost(o)+o.km*60+(o.night?1000:0);
const price=i=>i===0?'от 3 490 ₽':i===2?'1 490 ₽':i===1?'По расчёту партнёра':'По расчёту';
const brand=()=>`<button class="brand" onclick="go('home')" aria-label="FORS, главная">${ic('bolt')}FORS</button>`;
const btn=(t,js,cls='primary',ico='arr')=>`<button type="button" class="pill ${cls}" onclick="${js}">${t}${ico?ic(ico,19):''}</button>`;
const mini=(i,click,label)=>`<button class="mini" aria-label="${label}" onclick="${click}">${ic(i,20)}</button>`;
const row=(i,t,desc,js)=>`<button class="row" onclick="${js}"><span class="icon">${ic(i)}</span><div class="grow"><b>${t}</b>${desc?`<small>${desc}</small>`:''}</div>${ic('right',18)}</button>`;
function notify(msg){clearTimeout(timer);(modal.open?modal:document.body).append($('#toast'));$('#toast').textContent=msg;$('#toast').classList.add('show');timer=setTimeout(()=>$('#toast').classList.remove('show'),2800)}
const faq=()=>QA.map(([a,b])=>`<details><summary>${a}</summary><p>${b}</p></details>`).join('');
const choices=()=>`<div class="choices two grid">${[0,1].map(i=>`<button class="big ${i?'dark':'primary'}" onclick="start(${i})">${ic(S[i][1],34)}${ic('ne',22)}<div><b>${i?'Эвакуатор':'Зарядка'}</b><small>${i?'По расчёту':'от 3 490 ₽'}</small></div></button>`).join('')}</div>`;
const locator=()=>`<button class="locator flex" onclick="go('place')">${ic('pin',23)}<span class="grow">${esc(draft.address)||(app?'Указать на карте':'Указать местоположение')}</span>${ic('arr',22)}</button>`;
const card=()=>`<div class="clubcard"><div class="between"><b>FORS Club</b>${ic('bolt',34)}</div><span>${db.member?'ДЕМО • 0001':'ГОДОВАЯ КАРТА'}</span></div>`;
const navlinks=()=>['Услуги','Тарифы','Зона выезда','Вопросы'].map((l,i)=>`<button onclick="jump(${i})">${l}</button>`).join('');
function jump(i){if(modal.open)go('home');document.querySelectorAll('.section')[i===3?4:i].scrollIntoView({behavior:'smooth'})}
const mapPoints=[[605,228],[457,178],[219,222]],basePoint=[605,228];
let pendingPin=null;
function district(){
 let seed=9,parts=[],rand=()=>{seed=seed*16807%2147483647;return seed/2147483647};
 for(let i=-6;i<7;i++)for(let j=-7;j<8;j++){
 let a=i*111,b=j*77;
 parts.push(`<rect x="${a}" y="${b}" width="111" height="77" fill="none" stroke="#fff" stroke-width="4"/>`)
 if(rand()<.15)parts.push(`<rect x="${a+3}" y="${b+3}" width="105" height="71" rx="8" fill="#cfe6cf"/>`)
 else for(let u=0;u<3;u++)parts.push(`<rect x="${a+8+32*u}" y="${b+8}" width="25" height="${30+31*rand()}" rx="3" fill="#dadfd9"/>`)
 }
 return `<rect width="800" height="640" fill="#e6e9e4"/><g transform="translate(382,310) rotate(-22)">${parts.join('')}</g><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M-80 440C130 150 280 780 500 512S740 320 940 350" stroke="#b1d9ee" stroke-width="39"/><path d="M-80 220L280 158L544 372L890 211M373 -10L201 309L234 720M666 -40L563 298L815 645" stroke="white" stroke-width="15"/><path d="M-20 608L199 518L354 310L610 206L814 30" stroke="white" stroke-width="11"/></g>`
}
const blocks=district();
function drawing(pin,stage,kind){
 let [x,y]=pin||basePoint;
 let path=x<360?[[208,476],[201,309],[x,y]]:[[208,476],[201,309],[282,160],[Math.round(x*.74),Math.min(y+65,525)],[x,y]];
 let at=stage===3?[x,y]:stage===2?path[path.length-2]:path[0];
 let line=path.map(p=>p.join(',')).join(' ');
 return `<svg class="roads" viewBox="0 0 800 640" preserveAspectRatio="none" width="100%" height="100%" aria-hidden="true">${blocks}<g fill="none" stroke-linejoin="round"><polyline points="${line}" stroke="white" stroke-width="15"/><polyline points="${line}" stroke="#077c64" stroke-width="7"/></g></svg><span class="river">Москва-река</span>
 <span class="here" style="left:${x/8}%;top:${y/6.4}%"><b>${stage===3?'На месте':pin?'Подача':'Вы здесь'}</b></span>
 <span class="van" style="left:${at[0]/8}%;top:${at[1]/6.4}%">${ic('bolt',32)}</span>${['place','track'].includes(kind)?'<span class="demoPin">Демо-схема</span>':''}`
}
function mapView(type,stage=0){
 let a=type==='track'?db.orders.find(o=>o.id===current):active()||draft;
 let pin=type==='place'?pendingPin:a?.pin;
 let action=type==='track'?'':type==='place'?'pick(event)':active()?'track('+active().id+')':'openPin(event)';
 let target=action?'button':'div';
 return `<${target} class="plot ${type}" ${action?'type="button" aria-label="Выбрать точку подачи на карте" onclick="'+action+'"':''}>${drawing(pin,stage,type)}</${target}>`
}
function point(e){
 let r=e.currentTarget.getBoundingClientRect();
 return e.detail?[Math.round(Math.max(144,Math.min(656,800*(e.clientX-r.left)/r.width))),Math.round(Math.max(195,Math.min(520,640*(e.clientY-r.top)/r.height)))]:basePoint;
}
function applyPoint(pt){
 pendingPin=pt;
 $('.plot.place').innerHTML=drawing(pt,0,'place');
 let nearest=mapPoints.map(([x,y],i)=>[Math.hypot(pt[0]-x,pt[1]-y),i]).sort((a,b)=>a[0]-b[0])[0][1];
 let input=$('.inside input[name=address]');input.value=addr[nearest];input.setCustomValidity('')
}
function pick(e){applyPoint(point(e))}
function openPin(e){let pt=point(e);go('place');applyPoint(pt)}
function locate(i){draft.address=addr[i];draft.pin=mapPoints[i];go(returnTo)}
function savePlace(form){let t=form.elements.namedItem('address').value.trim();if(t.length<3){notify('Укажите адрес подачи');return}draft.address=t;draft.pin=pendingPin||basePoint;go(returnTo)}
function place(){return `<p class="sm">Нажмите на схему, чтобы выбрать ближайший из трёх демо-адресов, или введите свой.</p>${mapView('place')}<form class="col" onsubmit="event.preventDefault();savePlace(this)"><label class="field">Место подачи<input name="address" maxlength="100" placeholder="Улица, дом или ориентир" value="${esc(draft.address)}"></label>${submit('Сохранить адрес')}</form><small>Адреса для примера</small>${addr.map((t,i)=>row('pin',t,'Москва','locate('+i+')')).join('')}`}
function switchView(a){location.href='../'+(a?'app':'site')+'/index.html'}
const allDemos='<a class="demos flex" href="../../index.html">Все макеты '+ic('ne',17)+'</a>';
function menuPage(){return app?`<div class="col menu">${row('tool','Услуги и цены','Все направления',"go('all')")}${row('pin','Адрес подачи',esc(draft.address)||'Выбрать на карте',"go('place')")}${row('car','Мой автомобиль',esc(db.car),"go('garage')")}${row('card','FORS Club','Клубная карта',"go('club')")}${row('help','Помощь','Вопросы и ответы',"go('help')")}${row('ne','Перейти на сайт','','mode(false)')}${allDemos}</div>`:`<div class="col menu">${navlinks()}<button onclick="mode(true)">Приложение</button><button onclick="go('club')">FORS Club</button>${allDemos}</div>`}
const more=(i,t,v,js='start('+i+')')=>`<button class="extra between" onclick="${js}"><b>${t}</b><span>${v}</span>${ic(i<0?'arr':'ne',18)}</button>`;
function mobile(){
 const header=`<div class="between mapbar">${brand()}<button class="mini menuBtn" aria-label="Меню" onclick="go('menu')">${ic('menu',30)}</button></div>`;
 return one?`<div class="routeTop">${mapView('main',active()?.stage)}${header}</div>
 <div class="sheet"><h3>${active()?'Ваш вызов':'Куда приехать?'}</h3>${active()?activeBox():locator()+choices()}<div class="moreRows">${more(-1,'Другие услуги','',"go('all')")}</div></div>`:
 `<div class="contactTop">${header}<h3>${active()?'Ваш вызов':'Что случилось?'}</h3><img class="mainPhoto" src="${hero}" alt="Мобильная зарядка у набережной Москвы">${active()?activeBox():(draft.address?locator():'')+choices()}<div class="moreRows">${more(2,'Запуск 12 В','1 490 ₽')}${more(3,'Диагностика','На месте')}</div></div>`
}
function overview(){
 let t=one?'Помощь рядом<br>с вашим авто':'Разрядился<br>электромобиль?';
 let p=one?'Зарядим электромобиль на месте<br>или организуем эвакуацию.':'Привезём заряд или вызовем эвакуатор.<br>Выберите, какая помощь нужна.';
 let service=active()?activeBox():((one||draft.address)?locator():'')+choices();
 return `<div class="wrap"><header class="between">${brand()}<nav class="links flex">${navlinks()}</nav><div class="flex">${btn('Мои вызовы'+(active()?' • 1':''),"go('orders')",'orderBtn','ne')}<button class="icon burger" onclick="go('menu')" aria-label="Меню">${ic('menu')}</button></div></header>
 <div class="cover"><div class="intro col"><div class="eyebrow"><i class="dot"></i>Москва &nbsp;/&nbsp; Московская область</div>
 <h1>${t}</h1><p>${p}</p><div class="pickers">${service}</div></div>
 ${one?mapView('hero',active()?.stage):`<img class="heroVisual" src="${hero}" alt="Выездная зарядка на набережной в Москве">`}</div>
 ${one?'':`<div class="strip"><span class="flex">${ic('pin')}Москва и Московская область</span><button onclick="start(2)">Запуск 12 В &nbsp; 1 490 ₽</button><button onclick="jump(1)">Выезд за МКАД &nbsp; +60 ₽/км</button></div>`}`
}
function services(){
 if(one)return `<section class="section"><h2>Чем помочь?</h2><div class="grid three">${S.map(([t,i],n)=>`<button class="tile" onclick="start(${n})"><div class="between">${ic(i,32)}${ic('ne',20)}</div><div><b>${t}</b><small>${price(n)}</small></div></button>`).join('')}</div></section>`;
 return `<section class="section"><h2>Услуги на дороге</h2><div class="grid two feature">${['charge','tow'].map((photo,i)=>`<button class="featureCard" onclick="start(${i})"><img src="../../assets/${photo}.webp" alt=""><div><h3>${S[i][0]}${ic('ne')}</h3><p>${S[i][2]}</p><b>${price(i)}</b></div></button>`).join('')}</div><div class="grid two other">${S.slice(2).map(([t,i],n)=>row(i,t,price(n+2),'start('+(n+2)+')')).join('')}</div></section>`
}
function serviceStart(n){
 let pic=n===0?'charge':n===1?'tow':'night';
 return one?'':`<img src="../../assets/${pic}.webp" class="servicePhoto" alt="">`
}
function towOptions(){return `<label class="field">Состояние машины<select name="condition" onchange="draft.condition=this.value">${['Колёса свободны','Колёса заблокированы','После ДТП','Пока не знаю'].map(s=>`<option ${draft.condition===s?'selected':''}>${s}</option>`).join('')}</select></label>`}
function tracker(o){
 return one?mapView('track',o.stage):`<div class="milestones">${stages.slice(0,4).map((s,i)=>`<div class="flex ${i<=o.stage?'done':''}"><span>${i<=o.stage?ic('check',15):i+1}</span>${s}</div>`).join('')}</div>`
}


function mode(a){switchView(a)}
function route(){app=initial==='app';go('home')}
function site(){return overview()+services()+`<section class="section grid two"><div class="explain"><h2>Сколько стоит <br>зарядка?</h2><p>Выберите объём энергии и укажите расстояние от МКАД. Выезд по Москве в пределах кольца входит в цену.</p><small>Предварительные тарифы для проверки спроса</small></div><div id="calc" class="panel col">${calculator()}</div></section>
<section class="section grid two"><div class="explain"><h2>Москва <br>и область</h2><ol class="list"><li><span>1</span>Укажите адрес и выберите услугу.</li><li><span>2</span>Проверьте цену и данные автомобиля.</li><li><span>3</span>Отслеживайте выезд в разделе «Мои вызовы».</li></ol>${btn('Указать адрес',"go('place')",'dark','pin')}</div>${mapView('zone')}</section>
<section class="section"><div class="clubBanner dark"><div><h2>FORS Club</h2><p>Годовая карта с включёнными вызовами для тех, кто часто в пути.</p>${btn('О клубе',"go('club')")}</div>${card()}</div></section>
<section class="section grid faq"><div><h2>Вопросы <br>и ответы</h2></div><div>${faq()}</div></section>
<footer class="between footer">${brand()}<button onclick="mode(true)" class="flex">${ic('phone',18)}Открыть приложение</button><button onclick="go('partners')">Партнёрам</button>${allDemos}<small>Демо-версия FORS. Тарифы предварительные. Заявки не передаются в службу помощи.</small></footer></div>`}


const stages=['Заявка создана','Экипаж назначен','В пути','На месте','Выполнено','Отменено'];
function activeBox(){let a=active();return `<button class="activeBox" onclick="track(${a.id})"><div class="between"><b>${stages[a.stage]}</b>${ic('arr')}</div><small>${S[a.s][0]} · ${esc(a.address)}</small></button>`}
const names={menu:'Меню',all:'Все услуги',place:'Местоположение',club:'FORS Club',partners:'Партнёрам',orders:'Мои вызовы',clear:'Очистить историю',garage:'Мой автомобиль',profile:'Профиль',help:'Вопросы и ответы',service:'Параметры вызова',details:'Данные для выезда',review:'Проверка заявки',track:'Статус вызова',cancel:'Отмена вызова',rating:'Оценка выезда'};
const labels={home:['bolt','Помощь'],orders:['time','Вызовы'],profile:['person','Профиль']};
const backs={clear:'orders',details:'service',review:'details',track:'orders',cancel:'track',rating:'track',help:'profile',partners:'profile'};
let from='home',returnTo='home',helpFrom='profile';
function previousView(){if(!app&&['help','partners'].includes(screen))return go('home');go(screen==='help'?helpFrom:screen==='place'?returnTo:screen==='garage'?from:(backs[screen]||'home'))}
function go(next,keep=false){
if(next==='profile'&&!app)next='home';
if($('#toast'))document.body.append($('#toast'));
prev=screen;
if(next==='help'&&prev!=='help')helpFrom=prev;
if(next==='place'&&screen!=='place'){returnTo=screen==='details'?'details':'home';pendingPin=draft.pin||null}
if(next==='garage'&&screen!=='garage')from=screen==='profile'?'profile':'home';
screen=next;
let home=screen==='home',tab=labels[screen],data=home?'':content();
let head=home?'':`<div class="screenHead between">${app&&tab?'<div style="width:38px"></div>':mini('back','previousView()','Назад')}<b>${names[screen]}</b>${app?(screen==='help'?mini('home',"go('home')",'На главную'):mini('help',"go('help')",'Помощь')):mini('cross',"go('home')",'Закрыть')}</div>`;
if(app){
if(modal.open)modal.close();modal.replaceChildren();
document.body.className='app';
let y=keep?($('.scroll')?.scrollTop||0):0;
root.innerHTML=`<div class="stage"><div class="phone"><div class="scroll">${head}${home?mobile():`<div class="inside col">${data}</div>`}</div>${tab?`<div class="bottom">${Object.entries(labels).map(([k,[i,l]])=>`<button class="${k===screen?'chosen':''}" onclick="go('${k}')">${ic(i,23)}${l}</button>`).join('')}</div>`:''}</div>${'<div class="switcher">'+allDemos+btn('На сайт',"mode(false)",'outsideBtn','ne')+'</div>'}</div>`;
$('.scroll').scrollTop=y
}else{
document.body.className='';
if(home){
let restore=modal.open;modal.close();modal.replaceChildren();root.innerHTML=site();if(!restore||prev==='place')window.scrollTo(0,0)
}else{
let y=keep?modal.scrollTop:0;
modal.innerHTML=`${head}<div class="inside col">${data}</div>`;
if(!modal.open)modal.showModal();modal.scrollTop=y;
}}
}
function start(i,carry=false){
if(active()){track(active().id);notify('У вас уже есть активный вызов');return}
draft={...make(),address:draft.address,pin:draft.pin,s:i,...(carry?{pack:calc.pack,km:calc.km,night:calc.night}:{})};go('service')
}
let calc=make();
function packs(o,name){return `<div class="grid three packs">${[5,10,15].map((n,i)=>`<button class="${i===o.pack?'selected':''}" aria-pressed="${i===o.pack}" onclick="${name}.pack=${i};${name==='calc'?"$('#calc').innerHTML=calculator()":"go('service',true)"}">${n} кВт·ч<b>${money([3490,4490,5490][i])}</b></button>`).join('')}</div>`}
const extras=name=>{let o=name==='calc'?calc:draft;return `<label class="switch"><div>За МКАД<small>+60 ₽ за каждый км</small></div><div class="km flex"><input aria-label="Километры за МКАД" type="number" min="0" max="999" step="1" value="${o.km}" onfocus="this.select()" oninput="${name}.km=Math.min(999,Math.max(0,Math.ceil(+this.value||0)));$('#sum${name}').textContent=money(total(${name}))" onblur="this.value=${name}.km"> км</div></label>
<label class="switch"><div>Ночной срочный вызов<small>+1 000 ₽</small></div><input type="checkbox" ${o.night?'checked':''} onchange="${name}.night=this.checked;$('#sum${name}').textContent=money(total(${name}))"></label>
<div class="between sum"><span>Итого</span><strong id="sum${name}">${money(total(o))}</strong></div>`};
function calculator(){return `<h3>Объём зарядки</h3>${packs(calc,'calc')}${extras('calc')}${btn('Заказать зарядку','start(0,true)')}`}
function field(key,title,placeholder='',type='text',required=true){return `<label class="field">${title}<input name="${key}" type="${type}" ${required?'required':''} maxlength="${type==='tel'?20:100}" value="${esc(draft[key])}" placeholder="${esc(placeholder)}" oninput="draft.${key}=this.value;this.setCustomValidity('')"></label>`}
const plugSelect=val=>`<label class="field">Разъём<select name="plug" onchange="draft.plug=this.value">${['Не знаю','CCS2','GB/T','CHAdeMO','CCS1','Type 2','Другой'].map(s=>`<option ${s===val?'selected':''}>${s}</option>`).join('')}</select></label>`;
const submit=t=>`<button class="pill primary">${t} ${ic('arr',18)}</button>`;
const step=i=>`<div class="progress">${[1,2,3].map(n=>`<i class="${n<=i?'lit':''}"></i>`).join('')}</div><small>Шаг ${i} из 3 · Демонстрация</small>`;
const demo=()=>{Object.assign(draft,{address:draft.address||addr[0],car:draft.car||db.car,tel:'+7 000 000-00-00',dest:draft.dest||'Зарядная станция, Пресненская набережная, 8'});go('details',true)};
function proceed(form){
for(let el of form.querySelectorAll('input[required]')){
let v=el.value.trim(),msg=v.length<2?'Заполните поле':el.name==='tel'&&!/^[78][0-9]{10}$/.test(v.replace(/[-+()\s]/g,''))?'Введите 11 цифр, начиная с 7 или 8':'';
if(msg){el.setCustomValidity(msg);el.reportValidity();return false}
}
go('review');return false
}
function line(l,r){return `<div class="line"><small>${l}</small><span>${esc(r)}</span></div>`}
function receipt(o,full=true){
return `<div class="receipt"><h3>${S[o.s][0]}</h3>${line('Откуда',o.address)}${o.s===1?line('Куда',o.dest)+line('Состояние',o.condition):''}${line('Автомобиль',o.car)}${[0,5,6,8].includes(o.s)?line('Разъём',o.plug):''}${full?line('Телефон',o.tel)+(o.note?line('Комментарий',o.note):''):''}<hr>${cost(o)!=null?line(o.s===0?([5,10,15][o.pack]+' кВт·ч'):'Запуск 12 В',money(cost(o)))+(o.km?line('За МКАД · '+o.km+' км',money(o.km*60)):'')+(o.night?line('Ночной вызов','1 000 ₽'):''):''}<div class="between sum"><b>${cost(o)!=null?'Итого':'Стоимость'}</b><b>${money(total(o))}</b></div></div>`
}
function createOrder(){if(active())return track(active().id);
let o={...draft,tel:'',note:'',id:Date.now(),date:new Date().toLocaleDateString('ru-RU'),stage:0};
db.orders.unshift(o);save();draft=make();track(o.id)}
function track(id){current=id;go('track')}
function change(n){let a=db.orders.find(o=>o.id===current);a.stage=n;save();go(n===4?'rating':'track')}
function repeat(){let a=db.orders.find(o=>o.id===current);if(active())return track(active().id);draft={...a,tel:'',note:'',rating:undefined};go('service')}
function rate(n){let a=db.orders.find(o=>o.id===current);a.rating=n;save();go('orders');notify('Спасибо за оценку!')}
function statusPage(){
let a=db.orders.find(o=>o.id===current);if(!a)return btn('К истории вызовов',"go('orders')");let k=a.stage;
return `<small>Демо · № ${String(a.id).slice(-6)} · ${a.date}</small><h3>${stages[k]}</h3>
${k<4?tracker(a)+`<div class="flex"><span class="icon">${ic(a.s===1?'tow':'car')}</span><div><b>${['Подбираем экипаж',a.s===1?'Эвакуатор партнёра':'Мастер FORS',a.s===1?'Эвакуатор в пути':'Мастер в пути','Экипаж прибыл'][k]}</b><small>${['Выезд имитируется','Прибытие через 25 минут','Осталось 8 минут','Встреча у автомобиля'][k]}</small></div></div>
${btn('Демо · '+['Назначить экипаж','Начать поездку','Показать прибытие','Завершить вызов'][k],'change('+(k+1)+')')}${btn('Отменить вызов',"go('cancel')",'ghost','')}`:
`${a.rating?'<b>Ваша оценка — '+a.rating+' из 5</b>':k===4?btn('Оценить выезд',"go('rating')",'',''):''}${btn('Повторить вызов','repeat()')}`}
${receipt(a,false)}<small>Демонстрационный вызов. Статусы меняются вручную, данные не отправляются.</small>`}


function content(){
let [title,ico,desc]=S[draft.s];
switch(screen){
case 'menu':return menuPage();
case 'all':return S.map(([t,i],n)=>row(i,t,price(n),'start('+n+')')).join('');
case 'service':return `${step(1)}${serviceStart(draft.s)}<div class="flex"><span class="icon">${ic(ico,25)}</span><h3>${title}</h3></div><p>${desc}</p>
${draft.s===0?packs(draft,'draft'):''}${draft.s===1?towOptions():''}${cost(draft)!==null?extras('draft'):`<div class="receipt"><b>${price(draft.s)}</b><p class="sm">Стоимость нужно согласовать до выезда. В демо расчёт не отправляется.</p></div>`}
${btn('Продолжить',"go('details')")}${btn('Выбрать другую услугу',"go('all')",'ghost','')}`;
case 'details':return `${step(2)}<form class="col" onsubmit="return proceed(this)"><div class="flex between"><b>${title}</b><button type="button" class="textLink" onclick="demo()">Заполнить пример</button></div>
${field('address','Место подачи','Улица, дом или ориентир')}<button class="flex textLink" type="button" onclick="go('place')">${ic('pin',17)}Выбрать на карте</button>
${draft.s===1?field('dest','Куда отвезти','Адрес станции или сервиса'):''}
${field('car','Автомобиль','Марка и модель')}${[0,5,6,8].includes(draft.s)?plugSelect(draft.plug):''}
${field('tel','Телефон для связи','+7 000 000-00-00','tel')}
${field('note','Комментарий · по желанию','Например, въезд со двора','text',false)}
<small>Для демонстрации используйте вымышленные данные. Адрес и автомобиль сохранятся в этом браузере.</small>${submit('Проверить заявку')}</form>`;
case 'review':return `${step(3)}${receipt(draft)}<small>Это пробная заявка. Реального выезда и списания денег не будет.</small>${btn('Создать демо-заявку','createOrder()')}${btn('Изменить данные',"go('details')",'ghost','')}`;
case 'place':return place();
case 'track':return statusPage();
case 'rating':return `<h3>Как всё прошло?</h3><p>Оцените помощь от 1 до 5.</p><div class="between">${[1,2,3,4,5].map(i=>`<button class="icon" onclick="rate(${i})">${i}</button>`).join('')}</div>${btn('Пропустить',"go('orders')",'ghost','')}`;
case 'cancel':return `<h3>Отменить вызов?</h3><p>Запись останется в истории. При необходимости вы сможете повторить вызов.</p>${btn('Вернуться к заявке',"go('track')")}${btn('Да, отменить','change(5)','ghost','')}`;
case 'clear':return `<h3>Удалить историю?</h3><p>Завершённые и отменённые вызовы исчезнут из этого браузера.</p>${btn('Сохранить историю',"go('orders')")}${btn('Удалить историю',"db.orders=db.orders.filter(o=>o.stage<4);save();go('orders')",'ghost','')}`;
case 'orders':return db.orders.length?db.orders.map(a=>row(S[a.s][1],S[a.s][0],a.date+' · '+stages[a.stage]+' · '+money(total(a)),'track('+a.id+')')).join('')+(!active()?btn('Новый вызов',"go('all')")+btn('Очистить историю',"go('clear')",'ghost',''):''):`<div class="empty col"><span class="icon">${ic('time',32)}</span><h3>Вызовов пока нет</h3><p>Здесь появятся активные и завершённые заявки.</p>${btn('Выбрать услугу',"go('all')")}</div>`;
case 'profile':return `<small>Демо-профиль</small>${row('car',esc(db.car),'Мой автомобиль · '+esc(db.plug),"go('garage')")}${row('card','FORS Club',db.member?'Демо-карта активна':'Годовая карта',"go('club')")}${row('help','Вопросы и ответы','Условия и тарифы',"go('help')")}${row('chat','Партнёрам','Для бизнеса',"go('partners')")}${row('ne','Перейти на сайт','','mode(false)')}${allDemos}<small>Данные хранятся на этом устройстве. Вызовы и перемещения экипажа смоделированы.</small>`;
case 'garage':return `<form class="col" onsubmit="event.preventDefault();if(!this.elements.namedItem('car').value.trim())return;db.car=this.elements.namedItem('car').value.trim();db.plug=this.elements.namedItem('plug').value;save();draft.car=db.car;draft.plug=db.plug;go(from);notify('Автомобиль сохранён')"><label class="field">Марка и модель<input name="car" value="${esc(db.car)}" maxlength="42" required></label>${plugSelect(db.plug)}<p class="sm">При следующем вызове мы подставим эти данные в заявку.</p>${submit('Сохранить')}</form>`;
case 'club':return `${card()}<h3>${db.member?'Демо-карта активна':'Год помощи на дороге'}</h3><p>Планируем включить в карту несколько выездов на зарядку и запуск 12 В. Лимит и стоимость пока обсуждаются. Эвакуация оплачивается отдельно.</p><small>Карта демонстрационная. Она не меняет цены в калькуляторе. Оплаты нет.</small>${btn(db.member?'Отключить демо-карту':'Активировать демо-карту',"db.member=!db.member;save();go('club')",db.member?'':'primary','card')}`;
case 'partners':return `<h3>Помощь для ваших клиентов</h3><p>Выберите направление сотрудничества.</p>${[['Страховым компаниям','Добавить выездную помощь для электромобилей в страховую программу.'],['Дилерам и импортёрам','Подзаряжать автомобили на площадке после доставки из Китая.'],['Лизинговым компаниям','Организовать выезд и эвакуацию для корпоративного парка.'],['Сервисным центрам','Принимать автомобили на ремонт и организовывать перевозку до сервиса.']].map(([t,d])=>`<details><summary>${t}</summary><p>${d}</p></details>`).join('')}<small>Демонстрация партнёрской программы</small>`;
case 'help':return `<div>${faq()}</div>`;
}}
modal.addEventListener('cancel',e=>{e.preventDefault();go('home')});
window.addEventListener('storage',e=>{
 if(e.key!=='fors-demo-' + concept + '-v2')return;
 db={...db,...load()};
 if(['orders','home','club','profile'].includes(screen))go(screen,true);
 if(screen==='track')go(db.orders.some(x=>x.id===current)?'track':'orders')
});
modal.onclick=e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY>r.bottom||e.clientY<r.top)go('home')}};

route();

