function hint(a){let x=norm(a)
 if(/\bi am agree\b/.test(x))return 'Agree já é verbo. Use I agree. Tente a negativa com don’t.'
 if(x.includes('does she works'))return 'She works → Does she work? O -s já está em does.'
 if(x.includes('turn off it'))return 'Coloque o pronome entre verbo e partícula, como em turn them off.'
 if(x.includes('depend of'))return 'Use depend on. Tente de novo com outra situação.'
 return ''
}
function exercise(l,type){
 let d=type==='ditado'
 return title(l.title,d?'Ditado e repetição':'Recupere a expressão')+box((d?actions(speakBtn(l.en),btn('Lento','slow('+l.id+')'))+'<p>Transcreva a frase. Espaços, maiúsculas e pontuação final são livres.</p><select id="literal"><option>Literal</option><option>Sentido • aceitar I’m / I am</option></select>':'<h2>'+l.q+'</h2><p>'+l.pt+'</p>')+`<form onsubmit="event.preventDefault();grade(${l.id},${d})"><input aria-label="Resposta" required id="response" autocomplete="off"><button class="primary">Corrigir</button></form><div id="result" role="status"></div>`)+link('texto/'+l.id,'Gravar minha fala','mic')
}
function grade(i,d){let l=L[i],a=$('#response').value,b=d?l.en:l.ans,f=s=>d&&$('#literal').selectedIndex?norm(s).replace(/\bi'm\b/g,'i am'):norm(s),ok=f(a)===f(b)
 record(d?'Ditado':'Lacuna',l.q,a,b,ok,i)
 $('#result').innerHTML=`<p class="${ok?'good':'bad'}">${ok?'Correto!':'Modelo esperado'} ${l.en}</p><p>${hint(a)||l.why}</p>`+actions(btn('Repetir','render()'),link((d?'ditado/':'lacuna/')+((i+1)%48),'Próxima','arrow-right'))
}
let stream,rec,blob
async function mic(){
 if(rec?.state==='recording'){rec.stop();return}
 try{let route=location.hash;stream=await navigator.mediaDevices.getUserMedia({audio:true});if(location.hash!==route)return stopMic()
 let chunks=[];rec=new MediaRecorder(stream);rec.ondataavailable=e=>chunks.push(e.data)
 rec.onstop=()=>{stopMic();if(location.hash===route&&$('#playback')){blob=URL.createObjectURL(new Blob(chunks,{type:chunks[0]?.type}));$('#playback').src=blob;$('#mic').textContent='Gravar novamente'}}
 rec.start();$('#mic').textContent='Parar gravação';let r=rec;setTimeout(()=>{if(r.state==='recording')r.stop()},60000)
 }catch{stopMic();say('Microfone indisponível. Continue por texto.')}}
function stopMic(){stream?.getTracks().forEach(t=>t.stop());if(blob)URL.revokeObjectURL(blob)}
function writing(l){
 let i=l.id;return title('Escrita e fala',l.title)+box('<p>'+l.task+'</p>'+area('write'+i,'Resposta em inglês')+actions(btn('Revisar','reviewText('+i+')','check'),link('tutor/'+i,'Levar ao tutor','sparkles'),link('aula/'+i,'Voltar à aula'))+'<div id="result"></div>')+box('<h3>Shadowing</h3><p>Ouça o modelo e imite o ritmo. A gravação fica só nesta tela, por até 60 segundos de captura.</p>'+actions(speakBtn(l.en),'<button id="mic" onclick="mic()">Gravar minha voz</button><audio style="max-width:100%" id="playback" controls></audio>')+'<p>'+l.en+'</p>')
}
function reviewText(i){let a=state['write'+i]?.trim();if(!a)return say('Digite uma resposta.')
 record('Escrita',L[i].task,a,L[i].en,null,i)
 $('#result').innerHTML='<p>'+ (hint(a)||'Revisão local limitada. Confira a ordem das palavras e se o tempo verbal combina com sua intenção.')+'</p><p>Modelo • '+L[i].en+'</p>'}
function cardPage(key){
 let c=cards[key]||{},a=Object.values(cards)
 return title('Memória • '+due().length+' pendentes','Flashcards')+actions(link('revisar','Revisar vencidos','refresh-cw','primary'),link('livre','Treino livre','layers'))+`<details ${key?'open':''}><summary>${key?'Editar':'Novo'} cartão</summary><form onsubmit="event.preventDefault();addCard(this.f.value,this.b.value,this.x.value,this.g.value,${c.key?"'"+c.key+"'":"uid()"});go('cartoes');render()"><label>Frente<input name="f" required value="${esc(c.front)}"></label><label>Verso<input name="b" required value="${esc(c.back)}"></label><label>Exemplo<input name="x" value="${esc(c.ex)}"></label><label>Coleção<input name="g" required value="${esc(c.group||'Pessoal')}"></label><button>Salvar</button></form></details>`+(!a.length?'<p>Salve uma expressão nas aulas ou crie seu primeiro cartão.</p>':'')+grid(a.map(c=>box(`<small>${esc(c.group)} • ${c.off?'Suspenso':c.due}</small><h3>${esc(c.front)}</h3><p>${esc(c.back)}</p><p>${esc(c.ex)}</p>${actions(link('cartoes/'+c.key,'Editar'),btn(c.off?'Reativar':'Suspender',`save('card',{key:'${c.key}',off:${!c.off}});render()`))}`)))
}
let cursor=0
function review(free){
 let a=free?Object.values(cards).filter(c=>!c.off):due(),c=a[cursor%a.length]
 return title('Memória',free?'Treino sem reagendar':'Revisão de hoje')+(c?box(`<small>${a.length} na fila</small><h2>${esc(c.front)}</h2>${speakBtn(c.front)}<details><summary>Virar cartão</summary><h2>${esc(c.back)}</h2><p>${esc(c.ex)}</p>${free?btn('Próximo','cursor++;render()'):actions(...['Errei','Difícil','Bom','Fácil'].map((x,j)=>btn(x,`save('rate',{key:'${c.key}',g:${[1,3,4,5][j]}});render()`)))}</details>`):'<p>Fila vazia. Os cartões novos entram na revisão amanhã.</p>')+link('cartoes','Meus cartões')
}
let test=null
function quiz(diag){
 let t=diag?state.diag:test
 if(!t)return title('Prática',diag?'Diagnóstico inicial':'Montar simulado')+box(diag?'<p>12 itens de estrutura e escuta, dois por nível. Estimativa de estudo, sem certificação. Fala e escrita ficam sem avaliação.</p>'+btn('Começar',"save('diag',{ids:[0,6,11,8,16,17,24,29,32,35,41,43],a:[]});render()",'play','primary'):`<select id="lvl" aria-label="Nível" onchange="$('#avail').textContent=this.value==='Todos'?48:8">${opt(['Todos',...levels],current().level)}</select><p><span id="avail">8</span> disponíveis. O limite é o número de itens únicos.</p><label>Questões<input id="qty" type="number" min="1" max="48" value="8"></label>${btn('Iniciar','startTest()','play','primary')}`)
 let j=t.a.length,l=L[t.ids[j]],listen=diag&&j%2
 if(!l){let n=t.a.filter(Boolean).length,v=levels[Math.min(5,Math.floor(n/2))]
 return title('Resultado',n+' de '+j)+box((diag?`<h2>Experimente ${v}</h2><p>Estrutura • ${t.a.filter((x,i)=>i%2===0&&x).length}/6<br>Escuta • ${t.a.filter((x,i)=>i%2&&x).length}/6<br>Fala e escrita não avaliadas. A recomendação avança uma faixa a cada dois acertos.</p>`:'')+actions(link('aprender/'+(diag?v:'Todos'),'Abrir trilha'),link('erros','Ver erros'),btn('Refazer',diag?"save('diag',null);render()":"test=null;render()")))}
 return title(diag?'Diagnóstico':'Simulado','Questão '+(j+1)+' de '+t.ids.length)+bar(j,t.ids.length)+box((listen?'<p>Escolha o trecho ouvido.</p>'+speakBtn(l.en):'<h2>'+l.q+'</h2>')+actions(...shuffle([l.ans,l.wrong]).map(a=>btn(a,`quizAnswer(${diag},${a===l.ans})`))))
}
function startTest(){let v=$('#lvl').value,n=+$('#qty').value,a=shuffle(L.filter(l=>v==='Todos'||l.level===v));if(!Number.isInteger(n)||n<1)return say('Informe um número inteiro positivo.');if(n>a.length&&!confirm('Só há '+a.length+' questões. Usar todas?'))return;test={ids:a.slice(0,n).map(l=>l.id),a:[]};render()}
function quizAnswer(d,ok){let t=d?state.diag:test,l=L[t.ids[t.a.length]];record(d&&t.a.length%2?'Escuta':'Teste',l.q,ok?l.ans:l.wrong,l.ans,ok,l.id);t.a.push(ok);if(d)save('diag',t);render()}
