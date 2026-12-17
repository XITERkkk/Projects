const $=s=>document.querySelector(s), main=$('main'), esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;"), norm=x=>x.trim().toLowerCase().replaceAll('’',"'").replace(/\s+/g,' ').replace(/[.!?]+$/,''), shuffle=a=>[...a].map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(a=>a[1])
const levels='A1 A2 B1 B2 C1 C2'.split(' '),L=lessons.map(([level,title,raw,pt,wrong,why,task],id)=>({level,title,pt,wrong,why,task,id,en:raw.replace(/[\[\]]/g,''),q:raw.replace(/\[.*?\]/,'____'),ans:raw.match(/\[(.*?)\]/)[1]}))
const ico=n=>icons[n]||'', link=(path,label,i='',cl='')=>`<a href="#${path}" class="${cl}">${ico(i)}${esc(label)}</a>`, btn=(label,fn,i='',cl='')=>`<button type="button" class="${cl}" onclick="${esc(fn)}">${ico(i)}${esc(label)}</button>`, tile=(path,title,desc,i,tag='')=>`<a class="tile" href="#${path}"><div class="row">${ico(i)}<small>${esc(tag)}</small>${ico('arrow-right')}</div><h3>${esc(title)}</h3><p>${esc(desc)}</p></a>`,grid=a=>'<div class="grid">'+a.join('')+'</div>', actions=(...a)=>'<div class="actions">'+a.join('')+'</div>',box=s=>'<section class="box">'+s+'</section>', title=(k,t)=>`<small>${esc(k)}</small><h1>${esc(t)}</h1>`, opt=(list,val)=>list.map(x=>`<option ${x==val?'selected':''}>${esc(x)}</option>`).join(''), bar=(n,m)=>`<div class="bar"><i style="width:${100*n/(m||1)}%"></i></div>`
let timer;function say(x){$('aside').textContent=x;clearTimeout(timer);timer=setTimeout(()=>$('aside').textContent='',3900)}
const day=(d=new Date())=>new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10), plus=(n,t=Date.now())=>{let d=new Date(t);d.setDate(d.getDate()+n);return day(d)}, uid=()=>crypto.randomUUID(), server=location.protocol.startsWith('http')
let user=sessionStorage.lunarUser||'',events=[],state={},attempts=[],cards={},syncTimer,busy=false,onlineAI=false
function rebuild(){
 state={};attempts=[];cards={}
 events.sort((a,b)=>a.t-b.t||a.id.localeCompare(b.id))
 for(let {k,v,t,id} of events){
 if(k==='try')attempts.push({...v,t,id})
 else if(k==='card')cards[v.key]={due:plus(1,t),n:0,e:2.5,d:0,...cards[v.key],...v}
 else if(k==='rate'&&cards[v.key])schedule(cards[v.key],v.g,t)
 else state[k]=v
 }}
function schedule(c,g,t){
 c.n=g<3?0:c.n+1;c.d=c.n<2?1:c.n===2?6:Math.round(c.d*c.e)
 c.e=Math.max(1.3,c.e+.1-(5-g)*(.08+(5-g)*.02));c.due=plus(c.d,t);c.grade=g
}
function readLocal(){events=Object.keys(localStorage).filter(k=>k.startsWith('lunar:'+user+':')).map(k=>JSON.parse(localStorage[k]));rebuild()}
function save(k,v,id=uid()){
 let e={k,v,id,t:Date.now()},key='lunar:'+user+':'+id
 if(localStorage.getItem(key))return
 try{localStorage.setItem(key,JSON.stringify(e))}catch{say('Armazenamento cheio. Exporte os dados.');return}
 events.push(e);rebuild();queue()
}
function queue(){if(user){clearTimeout(syncTimer);syncTimer=setTimeout(sync,800);statusLine('Alterações no dispositivo')}}
function statusLine(x){if($('#status'))$('#status').textContent=x}
async function api(path,body={}){
 let r=await fetch('/api/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(35000)})
 if(!r.headers.get('content-type')?.includes('json'))throw Error('Abra pelo servidor Python do pacote.')
 let a=await r.json();if(!r.ok)throw Error(a.error);return a
}
async function sync(){
 if(!user||busy)return
 let who=user;busy=true
 try{let data=await api('sync',{user,events});if(user!==who)return
 for(let e of data.events)localStorage.setItem('lunar:'+user+':'+e.id,JSON.stringify(e))
 readLocal();statusLine('Sincronizado • '+user);if(events.length>data.events.length)queue()
 }catch(e){statusLine('Salvo localmente • '+e.message)}finally{busy=false}
}
window.addEventListener('online',sync);window.addEventListener('storage',readLocal)
const due=()=>Object.values(cards).filter(c=>!c.off&&c.due<=day()),current=()=>L[state.last??16],done=()=>L.filter(l=>state['done'+l.id]),go=p=>location.hash=p
function record(mode,q,a,ans,ok,l=null,extra={}){save('try',{mode,q,a,ans,ok,l,...extra})}
function addCard(front,back,ex='',group='Inglês',key=uid()){
 if(!front.trim()||!back.trim())return say('Preencha frente e verso.')
 let existing=Object.values(cards).find(c=>c.front===front&&c.back===back&&c.group===group&&c.key!==key)
 if(existing&&!confirm('Já existe. Criar variação? Cancelar abre o cartão existente.'))return go('cartoes/'+existing.key)
 save('card',{key,front,back,ex,group});say('Cartão salvo • revisão em '+cards[key].due)
}
const speakBtn=(s,label='Ouvir')=>btn(label,'speak('+JSON.stringify(s)+')','volume-2')
function speak(s){
 if(!window.speechSynthesis)return say('Voz indisponível. Use a transcrição.')
 let lang=state.voice||'en-US',vs=speechSynthesis.getVoices(),v=vs.find(x=>x.lang.replace('_','-')===lang)
 if(vs.length&&!v){v=vs.find(x=>x.lang.startsWith('en'));if(!v)return say('Instale uma voz em inglês no sistema.');if(!confirm(lang+' indisponível. Usar '+v.lang+'?'))return}
 speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(s);u.lang=v?.lang||lang;if(v)u.voice=v;u.rate=Number(state.speed||.9);u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))say('Áudio indisponível. Confira as vozes do sistema.')};speechSynthesis.speak(u)
}
readLocal()
