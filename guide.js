const $=q=>document.querySelector(q), main=$('main'), modal=$('dialog')
const get=k=>{try{return localStorage.getItem(k)}catch{}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch{}}
let ar,id,done=new Set(JSON.parse(get('read')||'[]')),dark=get('mode')?get('mode')==='dark':matchMedia('(prefers-color-scheme:dark)').matches
const t=(en,arabic)=>ar?arabic:en, n=i=>String(i+1).padStart(2,'0'), text=s=>s.split('|')[+ar]||s.split('|')[0],esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const title=i=>text(lessons[i][1]), url=(slug='',lang=ar)=>'#'+(lang?'ar':'en')+'/'+slug, go=i=>url(lessons[i]?.[0])
const icons={sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',moon:'M21 14A9 9 0 0 1 10 3 9 9 0 1 0 21 14Z',search:'M17 10A7 7 0 1 1 3 10a7 7 0 1 1 14 0Zm-2 5 6 6',arrow:'M3 12h17m-7-7 7 7-7 7',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',close:'M5 5l14 14M5 19 19 5',copy:'M8 8h12v13H8ZM4 16H3V3h12v1',check:'M4 12l5 5L20 6',plus:'M4 12h16M12 4v16'}
function icon(k){return `<svg class="ico ${k}" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[k]}"/></svg>`}
const groups=['The first machine|الخادم الأول','Build and deploy|بناء التطبيقات ونشرها','The cluster|عنقود الحوسبة','Daily operations|التشغيل والصيانة']
function rack(){
 const repeat=(count,draw)=>Array.from({length:count},(_,i)=>draw(i)).join('')
 const parts=['Proxmox VE','GitLab','Talos Linux']
 const stack=parts.map((part,i)=>`<a href="${url(['proxmox','gitlab','talos'][i])}" aria-label="${part}"><g transform="translate(0 ${-i*92})"><g class="blade b${i}">
 <path fill="#193075" d="M72 257 253 166 473 275V320L291 414 72 303Z"/>
 <path fill="${['#d7e5f9','#ff9968','#4268ed'][i]}" d="M72 257 254 165 473 275 291 368Z"/>
 <path fill="${['#adc4e6','#fc7542','#274ad5'][i]}" d="M72 257 291 368V414L72 303Z"/>
 <path d="m72 257 219 111 182-93" fill="none" stroke="#fff" opacity=".7"/>
 <g transform="matrix(1 .505 0 1 89 275)">${repeat(10,j=>`<path d="M${j*6} 0v19" stroke-width="3"/>`)}
 <rect x="80" width="55" height="19" rx="3" fill="#18284c"/>${repeat(6,j=>`<path stroke="#8fa8cc" d="M${86+j*8} 5v9"/>`)}
 <circle cx="178" cy="10" r="9" fill="#15254c"/><circle class="led" cx="178" cy="10" r="4" fill="#a7ffac"/></g>
 <g transform="matrix(1 -.51 0 1 306 373)">${repeat(23,j=>`<path stroke="#758ac9" d="M${j*6.5} 0v23"/>`)}</g>
 <g transform="matrix(1 .5 -1 .51 254 ${166})">${repeat(13,j=>`<path stroke="#16285b" opacity=".6" stroke-width="3" d="M25 ${19+j*5}h85"/>`)}
 ${i===2?`<g transform="translate(155 106)" fill="#e6efff" stroke="none">${repeat(3,j=>`<rect y="${j*14}" width="46" height="10" rx="2"/>`)}</g>`:''}
 <text x="22" y="154" font-size="20" stroke="none" font-weight="750" fill="${i===2?'white':'#1b3263'}">${part}</text>
 </g></g></g></a>`).join('')
 return `<svg class="rack" direction="ltr" viewBox="0 -45 550 500" stroke="#112957" stroke-width="1.6" stroke-linejoin="round" role="group" aria-label="${t('Explore three layers','استكشف طبقات المختبر')}">
 <defs><pattern id="dots" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" stroke="none" fill="currentColor" opacity=".22"/></pattern></defs>
 <rect x="0" y="-45" width="550" height="500" stroke="none" fill="url(#dots)"/>
 <path fill="#294892" opacity=".15" d="M68 333 253 240 478 353 292 446Z"/>
 <path stroke="currentColor" opacity=".6" stroke-dasharray="4 6" d="M72 32V337M473 48V352M291 130V448M254 -40V176"/>
 ${stack}
 <path stroke="currentColor" stroke-dasharray="4 6" opacity=".6" d="M291 235V276m0 50v38"/>
 </svg>`
}
function row(i){
 return `<a class="row" href="${go(i)}"><span class="num">${done.has(i)?icon('check'):n(i)}</span><span>${title(i)}</span>${icon('arrow')}</a>`
}
function list(small=false){
 return groups.map((g,j)=>`<section><h3>${text(g)}</h3>${lessons.map((l,i)=>l[2]===j?row(i):'').join('')}</section>`).join('')
}
function home(){
 const next=lessons.findIndex((_,i)=>!done.has(i))
 return `<div class="hero"><div><div class="eyebrow"><b></b>${t('Homelab field guide','دليل المختبر المنزلي')}</div>
 <h1>${t('One machine.<br><em>Your own lab.</em>','جهاز واحد.<br><em>مختبرك الخاص.</em>')}</h1>
 <p>${t('Turn a spare computer into a home server. Start with a single web page, then build up to GitLab and a Kubernetes cluster.','حوّل حاسوبًا قديمًا إلى خادم منزلي. ابدأ بصفحة ويب بسيطة، ثم تعلّم كيف تستضيف GitLab وتدير مجموعة من الخوادم باستخدام Kubernetes.')}</p>
 <a class="cta" href="${go(Math.max(0,next))}">${next>0?t('Resume chapter ','تابع الفصل ')+n(next):t('Start building','ابدأ الآن')}${icon('arrow')}</a>
 <button class="jump" onclick="document.querySelector('#chapters').scrollIntoView()">${icon('book')}${t('All chapters','كل الفصول')}</button></div>
 <figure>${rack()}<figcaption>${t('Fig. 01  /  Select a layer to explore','شكل ١  /  اختر طبقة لاستكشافها')}</figcaption></figure></div>
 <div id="chapters"><div class="spread"><h2>${t('The build, step by step','خطوات بناء المختبر')}</h2><span>${done.size} / ${lessons.length} ${t('complete','مكتمل')}</span></div><div class="index">${list()}</div></div>`
}
const copy=t=>`<button class="copy" aria-label="${t}" title="${t}">${icon('copy')}</button>`
function body(l){
 let num=0
 return l[3].trim().split('\n').map(line=>{
 const s=text(line.slice(1))
 if(line[0]==='>')return `<h2><small>${n(num++)}</small>${s}</h2>`
 if(line[0]==='!')return `<p class="note"><strong>${t('Checkpoint','تحقّق من النتيجة')}</strong>${s}</p>`
 if(line[0]==='@'){
 const [key,...c]=line.slice(1).split('|'),cap=text(c.join('|'))
 return `<figure><button class="zoom" data-pic="${key}" aria-label="${t('Enlarge','تكبير')}"><img src="images/${key}.png" alt="${cap}" loading="lazy">${icon('plus')}</button><figcaption>${cap}</figcaption></figure>`
 }
 if(line[0]==='$')return `<div class="cmd" dir="ltr"><pre tabindex="0"><code>${esc(line.slice(1).replaceAll('~','\n'))}</code></pre>${copy(t('Copy','نسخ'))}</div>`
 if(line[0]===':'){const [href,...label]=line.slice(1).split('|');return `<a class="ref" href="${href}" rel="noopener" target="_blank">${text(label.join('|'))} ↗</a>`}
 return `<p>${text(line)}</p>`
 }).join('').replace(/`([^`]+)`/g,'<code dir="ltr">$1</code>')
}
function article(){
 const l=lessons[id]
 return `<div class="reader"><aside>${list()}</aside><article><a class="back" href="${url()}">${icon('book')}${t('All chapters','كل الفصول')}</a>
 <div class="eyebrow">${n(id)} / ${text(groups[l[2]])}</div><h1>${title(id)}</h1>
 ${body(l)}<div class="end"><button id="mark" aria-pressed="${done.has(id)}">${icon('check')}${done.has(id)?t('Completed','مكتمل'):t('Mark complete','أنهيت الفصل')}</button>
 <a class="cta" href="${go(id+1)}">${id+1===lessons.length?t('Home','الرئيسية'):t('Next chapter','الفصل التالي')}${icon('arrow')}</a></div></article></div>`
}
function render(reset=true){
 modal.close()
 const [lang,slug]=location.hash.slice(1).split('/')
 ar=lang==='ar'||(!lang&&get('lang')==='ar');set('lang',ar?'ar':'en')
 id=lessons.findIndex(l=>l[0]===slug)
 const root=document.documentElement
 root.dir=ar?'rtl':'ltr';root.lang=ar?'ar':'en';root.classList.toggle('dark',dark)
 document.title=(id<0?'':title(id)+' · ')+t('Homelab Field Guide','دليل المختبر المنزلي')
 $('header').innerHTML=`<nav><a class="brand" href="${url()}"><i></i>${t('Homelab','مختبر منزلي')}</a><button class="terms" aria-label="${t('Glossary','المصطلحات')}">${icon('book')}<span>${t('Glossary','المصطلحات')}</span></button><button id="search" aria-label="${t('Search','بحث')}">${icon('search')}<span>${t('Search','بحث')} <kbd>/</kbd></span></button><a class="lang" href="${url(lessons[id]?.[0],!ar)}" lang="${ar?'en':'ar'}">${t('العربية','English')}</a><button id="mode" aria-label="${dark?t('Light theme','المظهر الفاتح'):t('Dark theme','المظهر الداكن')}">${icon(dark?'sun':'moon')}</button></nav>`
 main.innerHTML=id<0?home():article()
 $('footer').innerHTML=t('Field notes from a running lab · Terminal views show selected output. Progress stays on this device.','من مختبر يعمل فعليًا · تعرض صور الطرفية نتائج مختارة. يُحفظ تقدّمك على هذا الجهاز.')
 $('#mode').onclick=()=>{dark=!dark;set('mode',dark?'dark':'light');render(false);$('#mode').focus({preventScroll:true})}
 $('.terms').onclick=()=>{
  openBox('<h2>'+t('Glossary','المصطلحات')+'</h2><dl>'+terms.map(v=>'<dt>'+text(v[0])+'</dt><dd>'+t(v[1],v[2])+'</dd>').join('')+'</dl>')
  modal.scrollTop=0
 }
 $('#search').onclick=search
 if(id>=0){
 const cur=$('aside').querySelectorAll('a')[id];cur.setAttribute('aria-current','page');$('aside').scrollTop=cur.offsetTop-150
 $('#mark').onclick=()=>{done.has(id)?done.delete(id):done.add(id);set('read',JSON.stringify([...done]));render(false);$('#mark').focus({preventScroll:true})}
 }
 if(reset){window.scrollTo(0,0);main.focus({preventScroll:true})}
}
function openBox(html){
 modal.innerHTML=`<button class="close" aria-label="${t('Close','إغلاق')}" onclick="modal.close()">${icon('close')}</button>`+html;modal.showModal()
}
function search(){
 const label=t('Search the guide','ابحث في الدليل')
 openBox(`<input type="search" placeholder="${label}" aria-label="${label}"><div id="results"></div>`)
 const input=$('dialog input');input.focus()
 input.oninput=()=>{$('#results').innerHTML=lessons.map((l,i)=>(l[1]+l[3]).toLowerCase().includes(input.value.trim().toLowerCase())?row(i):'').join('')||t('No results','لا توجد نتائج')}
 input.oninput()
}
document.addEventListener('click',async e=>{
 const el=e.target.closest('button,a')
 if(el?.closest('dialog')&&el.href)modal.close()
 if(el?.dataset.pic){openBox(el.querySelector('img').outerHTML);modal.scrollTop=0;modal.scrollLeft=0}
 if(el?.matches('.copy')){
 const code=el.previousElementSibling
 try{await navigator.clipboard.writeText(code.innerText);el.innerHTML=icon('check');setTimeout(()=>el.innerHTML=icon('copy'),1600)}
 catch{window.getSelection().selectAllChildren(code)}
 }
 if(e.target===modal)modal.close()
})
onkeydown=e=>{if(e.key==='/'&&!modal.open){e.preventDefault();search()}}
onhashchange=()=>render()
render()
