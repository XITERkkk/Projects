const lessonTile=l=>tile('aula/'+l.id,l.title,l.q,state['done'+l.id]?'check':'book-open',l.level+' • '+String(l.id%8+1).padStart(2,'0'))
function home(){
 let l=current(),n=due().length,m=+state.minutes||10,r=Math.round(m*.3),started=state.last!=null
 if(state['done'+l.id])l=L.find(x=>x.id>l.id&&!state['done'+x.id])||L.find(x=>!state['done'+x.id])||l
 return `<div class="hero"><small>${n?'Revisão espaçada':l.level+'　 /　 Unidade 0'+(l.id%8+1)}</small><h1>${n?n+' para revisar':l.title}</h1><p>${n?'Recupere cada expressão antes de virar o cartão.':l.id===16?'Aprenda a perguntar em inglês se alguém já viveu uma experiência.':l.task}</p>${actions(link(n?'revisar':'aula/'+l.id,n?'Revisar agora':started?'Continuar trilha':'Começar aula','play','primary'),link(started?'aprender':'nivel',started?'Ver trilhas':'Descobrir meu nível'))}</div>
 <div class="row"><h2>Plano de hoje</h2><select aria-label="Duração" onchange="save('minutes',this.value);render()">${opt(['5','10','15','20','30'].map(x=>x+' min'),m+' min')}</select></div>`.replace("this.value);render","parseInt(this.value));render")+
 grid([tile(n?'revisar':'estudar/'+l.id,'Recuperar',n?n+' cartões vencidos primeiro.':'Teste o que lembra sem consultar.','brain',r+' min'),tile('aula/'+l.id,'Aprender',l.title,'book-open',m-2*r+' min'),tile('texto/'+l.id,'Produzir','Use o que aprendeu em uma resposta própria.','notebook-pen',r+' min')])+
 '<div class="row"><h2>Trilha de inglês</h2>'+link('aprender','Todas as aulas','arrow-right','bare')+'</div>'+levelGrid()+
 actions(link('mapa','Palácio da memória','brain'),link('nivel','Diagnóstico','target'),link('erros','Revisar erros','rotate-ccw'))
}
function levelGrid(){return grid(levels.map((v,i)=>`<a class="tile" href="#aprender/${v}"><div class="row"><b class="num">${v}</b>${ico('arrow-right')}</div><h3>${['Primeiros diálogos','Vida cotidiana','Experiências','Argumentação','Precisão','Estilo e nuance'][i]}</h3>${bar(done().filter(x=>x.level===v).length,8)}<small>${done().filter(x=>x.level===v).length} / 8 aulas</small></a>`))}
const fold=s=>norm(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'')
function near(a,b){let row=Array.from({length:b.length+1},(_,i)=>i);for(let c of a){let old=row;row=[old[0]+1];for(let j=0;j<b.length;j++)row.push(Math.min(row[j]+1,old[j+1]+1,old[j]+(c!==b[j])))}return row.at(-1)<=2}
function catalog(v){
 let query=sessionStorage['query'+v]||''
 setTimeout(()=>{if($('#search'))filterLessons(v,query)},0)
 return title('Aprender • A1 a C2','Trilhas de inglês')+actions(link('gramatica','Gramática','book-open'),link('atlas','Atlas temático','compass'))+'<br>'+actions(...['Todos',...levels].map(x=>link('aprender/'+x,x,'',(v||'Todos')===x?'active':'')))+`<input id="search" aria-label="Buscar" value="${esc(query)}" placeholder="Buscar assunto, expressão ou tradução…" oninput="filterLessons('${levels.includes(v)?v:'Todos'}',this.value)"><div id="found"></div>`
}
function filterLessons(v,q){
 sessionStorage['query'+v]=q
 let a=L.filter(l=>(!levels.includes(v)||l.level===v)&&[l.title,l.why,l.en,l.pt,l.task].some(t=>fold(t).includes(fold(q))||q.length>5&&near(fold(t.split(' • ')[0]),fold(q))))
 $('#found').innerHTML='<small>'+a.length+' aulas</small>'+grid(a.map(lessonTile))+(a.length?'':'Tente outra grafia ou amplie o nível.')+dictionary(q,true)
}
const area=(key,ph='Escreva aqui…')=>`<textarea aria-label="${ph}" placeholder="${ph}" oninput="save('${key}',this.value)">${esc(state[key])}</textarea>`
function lesson(l,s){
 let i=l.id;if(state.last!==i)save('last',i)
 let ans=state['answer'+i],correct=ans===l.ans,parts=[
 `<small>01 • Escute e antecipe</small><h2>${l.q}</h2>${actions(speakBtn(l.en),btn('Mais devagar','slow('+i+')'))}<p>Qual opção completa a frase?</p>${actions(...(i%3?[l.wrong,l.ans]:[l.ans,l.wrong]).map((x,j)=>btn(x,`answer(${i},${JSON.stringify(x)})`,'',ans===x?'active':'')))}<div aria-live="polite">${ans?`<p class="${correct?'good':'bad'}">${correct?'Acertou!':'Tente de novo.'} ${l.why}</p>`:''}</div>`,
 `<small>02 • Entenda a estrutura</small><h2 lang="en">${l.en}</h2><p>${l.pt}</p><p>${l.why}</p>${actions(btn('Salvar para amanhã','saveLesson('+i+')','bookmark'),link('ditado/'+i,'Ditado','headphones'),link('tutor/'+i,'Perguntar ao tutor','sparkles'))}${i===21?link('aula/1','Rever ordem das palavras','arrow-left'):''}`,
 `<small>03 • Use na sua vida</small><p>${l.task}</p>${area('write'+i,'Responda em inglês')}${actions(btn('Conferir resposta','finish('+i+')','check','primary'),link('texto/'+i,'Oficina de escrita'))}<div id="result">${state['done'+i]?feedback(l):''}</div>`]
 return '<div class="read">'+actions(link('aprender/'+l.level,l.level+' / Unidade '+(i%8+1),'arrow-left','bare'),link('aula/'+i+(s?'':'/1'),s?'Texto completo':'Ver em slides','layers'))+title('Inglês • 4 min',l.title)+(s?box(parts[s-1])+actions(...parts.map((x,j)=>link('aula/'+i+'/'+(j+1),String(j+1),'',j+1==s?'primary':''))):parts.map(box).join(''))+actions(link('estudar/'+i,'Praticar','target'),btn(state['fav'+i]?'Remover favorito':'Favoritar',`save('fav${i}',!state.fav${i});render()`,'bookmark'),link('mapa','Mapa','brain'))+'<label>Notas pessoais</label>'+area('note'+i)+'</div>'
}
function slow(i){let speed=state.speed;state.speed=.65;speak(L[i].en);state.speed=speed}
function answer(i,x){let l=L[i];if(state['answer'+i]===x)return say(x===l.ans?'Resposta já correta.':'Tente a outra opção.')
 ;record('Gramática',l.q,x,l.ans,x===l.ans,i);save('answer'+i,x);render()}
function saveLesson(i){let l=L[i];addCard(i===16?'Have you ever…?':l.q,i===16?'Você já…?':l.ans,l.en+' — '+l.pt,l.level)}
function feedback(l){return '<p class="good">Produção registrada para autoavaliação.</p><p>Compare sua resposta com o modelo e confira se cumpriu o pedido. A escrita livre fica sem nota automática.</p>'+actions(link('aula/'+((l.id+1)%48),'Próxima aula','arrow-right'),link('cartoes','Ver cartões'))}
function finish(i){
 let l=L[i],a=state['write'+i]?.trim()
 if(state['answer'+i]!==l.ans)return say('Acerte a questão da etapa 1 antes de concluir.')
 if(!a)return say('Escreva uma resposta primeiro.')
 if(hint(a))return say(hint(a))
 if(i===16&&!/\b(have|haven['’]t|never|yes|no)\b/i.test(a))return say('Experimente começar com Yes, I have ou No, I haven’t.')
 let previous=state['done'+i];record('Produção',l.task,a,l.en,null,i);save('done'+i,true,'done-'+i);$('#result').innerHTML=feedback(l);say(previous?'Nova produção registrada':'Aula concluída • +10 XP')
}
function study(l){
 return title('Estudar',l.title)+actions(link('aprender','Trocar assunto','book-open'),btn('Criar cartão','saveLesson('+l.id+')','bookmark'))+grid([['cena','Conversação','Pratique diálogos guiados.','mic'],['ditado','Ditado','Ouça antes de escrever.','headphones'],['lacuna','Recuperação','Complete de memória.','brain'],['texto','Escrita e fala','Produza e grave uma resposta.','mic'],['aula','Aula guiada','Pratique em contexto.','book-open'],['tutor','Tutor','Converse com apoio da aula.','sparkles'],['prova','Simulado','Escolha nível e quantidade.','target'],['sons','Pronúncia','Contraste sons em inglês.','audio-lines'],['erros','Erros','Retome dificuldades.','rotate-ccw'],['mapa','Palácio da memória','Associe cenas às aulas.','orbit']].map(([p,t,d,i])=>tile(p+'/'+l.id,t,d,i)))
}
function palace(){
 let order=state.rev?[...L].reverse():L
 return title('Palácio da memória','Seis salas, 48 portas')+actions(btn('Inverter percurso',"save('rev',!state.rev);render()",'rotate-ccw'),link('biblioteca','Biblioteca'))+'<p>Imagine uma cena em cada porta. Percorra a sala em ordem inversa e tente recuperar a frase antes de revelar.</p>'+[...new Set(order.map(l=>l.level))].map(v=>'<h2>Sala '+v+'</h2>'+grid(order.filter(l=>l.level===v).map(l=>box(`<small>Porta ${l.id%8+1}</small><h3>${l.title}</h3>${area('scene'+l.id,'Sua cena mental')}<details><summary>Revelar frase</summary>${l.en}</details>${link('aula/'+l.id,'Abrir aula')}`)))).join('')
}
