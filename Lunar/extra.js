function drillPage(){
 return title('Gramática • '+drills.length+' exercícios','Frases em contexto')+'<p>Recupere o trecho da frase-modelo a partir da tradução e do tema. Outras formulações podem ser possíveis.</p>'+actions(link('aprender','Trilhas'),link('atlas','Atlas temático'))+'<input aria-label="Filtrar" placeholder="Filtrar por estrutura" oninput="filterExtra(this.value)">'+grid(drills.map(([t,s,pt,why],i)=>box(`<small>${t}</small><h3>${s.replace(/\[.*?\]/,'____')}</h3><p>${pt}</p><form onsubmit="event.preventDefault();drillCheck(${i},this)"><input aria-label="Trecho" name="a" required autocomplete="off"><button>Conferir</button><div role="status"></div></form>`)))
}
function drillCheck(i,f){
 let [t,s,pt,why]=drills[i],ans=s.match(/\[(.*?)\]/)[1],en=s.replace(/[\[\]]/g,''),a=f.a.value,ok=norm(a)===norm(ans)
 record('Gramática • '+t,s.replace(/\[.*?\]/,'____'),a,ans,ok)
 f.querySelector('div').innerHTML='<p class="'+(ok?'good':'bad')+'">'+(ok?'Acertou!':'Modelo esperado')+' '+en+'</p><p>'+why+'</p>'+actions(speakBtn(en),btn('Salvar','saveDrill('+i+')','bookmark'))
}
function saveDrill(i){let [t,s,pt]=drills[i];addCard(s.replace(/\[.*?\]/,'____'),s.replace(/[\[\]]/g,''),pt,t)}
function filterExtra(q){document.querySelectorAll('.grid .box').forEach(x=>x.hidden=!fold(x.textContent).includes(fold(q)))}
function atlasPage(){return title('Vocabulário • '+atlas.length+' temas','Atlas temático')+'<input aria-label="Filtrar" placeholder="Buscar tema, termo ou tradução" oninput="filterExtra(this.value)">'+grid(atlas.map(([t,w,b,x],i)=>box(`<small>${t}</small><h3>${w}</h3>${b}<p>${x}</p>${actions(speakBtn(x),btn('Salvar','saveAtlas('+i+')','bookmark'))}`)))}
function saveAtlas(i){let [t,w,b,x]=atlas[i];addCard(w,b,x,t)}
const scenes=[
 ['Viagem • Reserva','I’m sorry, we have no rooms available on Friday.','Peça uma data alternativa em inglês.','Would Saturday work for you?','Confirme o sábado e pergunte o preço.','Could I book a room for another night?','Saturday works for me. How much is it?'],
 ['Estação • Horários','We originally said six, but your train now leaves at seven.','Confirme o novo horário e pergunte a plataforma.','That’s right. Platform four, next to the café.','Repita os dois dados confirmados.','So it leaves at seven? Which platform do I need?','Seven o’clock, platform four. Thank you!'],
 ['Intercâmbio • Debate','York includes housing and tutoring. London has lower tuition.','Recomende York com duas evidências.','But what if I can’t afford the higher tuition?','Responda à objeção sem prometer economia.','I’d choose York because it includes housing and tutoring.','Tuition is higher, but let’s compare total costs including rent.']]
function scenePage(id){
 if(!['0','1','2'].includes(id))return title('Prática guiada','Conversação')+grid(scenes.map(([t,d],i)=>tile('cena/'+i,t,d,'mic')))
 let [t,q,p,r,u,a,b]=scenes[id],first=state['dialog'+id],last=state['reply'+id]
 return title('Roteiro guiado • sem IA',t)+box('<h3>'+q+'</h3>'+speakBtn(q)+'<p>'+p+'</p>'+area('dialog'+id,'Sua primeira fala')+btn('Avançar',`if(state.dialog${id}?.trim()) {save('part${id}',true);render()}else say('Escreva sua fala.')`))+(state['part'+id]?box('<h3>'+r+'</h3>'+speakBtn(r)+'<p>'+u+'</p>'+area('reply'+id,'Sua segunda fala')+btn('Comparar com o modelo','compareScene('+id+')')+'<div id="comparison"></div>'):'')
}
function compareScene(id){
 let [t,q,p,r,u,a,b]=scenes[id],first=state['dialog'+id],last=state['reply'+id]
 if(!last?.trim()||!first?.trim())return say('Complete as duas falas.')
 record('Conversação',t,first+' / '+last,a+' / '+b,null)
 $('#comparison').innerHTML='<h3>Autoavaliação</h3><p>'+esc(first)+' → '+a+'</p><p>'+esc(last)+' → '+b+'</p><p>Confira se as duas intenções aparecem. Outras formulações podem funcionar.</p>'+link('cena','Trocar cenário')
}
