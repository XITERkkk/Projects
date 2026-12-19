const games=['Word Matching','Word Scramble','Sentence Scramble','Speed Vocabulary','Memory Game','Guess the Word','Spelling Challenge','Listening Challenge','Missing Word','Grammar Battle','Translation Race','Word Association','Definition Challenge','Phrasal Verb Challenge','Idiom Challenge'],rules=['Ligue palavra e tradução.','Reordene as letras.','Reconstrua a frase do modelo.','Escolha a tradução e compare o tempo.','Vire duas peças e encontre os pares.','Descubra a palavra pela pista.','Ouça e escreva a palavra.','Identifique o termo ouvido.','Complete a lacuna de memória.','Escolha a forma adequada.','Escreva em inglês a partir do português.','Escolha o termo associado à pista.','Identifique o termo pela definição.','Identifique o verbo frasal.','Interprete a expressão na cena.']
let G
function arcade(){return title('Prática • 15 modalidades','Jogos')+grid(games.map((x,i)=>tile('jogo/'+i,x,rules[i],'gamepad-2',String(i+1).padStart(2,'0'))))}
function lobby(i){G=null;return title('Jogo '+(i+1),games[i])+box('<p>'+rules[i]+' Cada acerto vale 1 ponto. Jogue sem limite de tempo. Uma pista mostra o contexto.</p><label>Tema</label><select id="theme">'+opt([8,9,2].includes(i)?levels:i===13?['Phrasal verbs']:i===14?['Expressões']:['Geral','Viagens','Sentidos e sons','Uso cotidiano'],state.theme)+'</select><p></p>'+btn('Começar rodada','startGame('+i+')','play','primary'))+link('jogos','Todos os jogos')}
function startGame(i){
 let v=$('#theme')?.value||G.theme;save('theme',v)
 let pool=[2,8,9].includes(i)?L.filter(l=>l.level===v):i===13?words.slice(18,24):i===14?words.slice(24):v==='Viagens'?words.slice(7,12):v==='Sentidos e sons'?words.slice(0,7):v==='Uso cotidiano'?words.slice(12,18):words.slice(0,18)
 let list=shuffle(pool).slice(0,3)
 G={i,theme:v,pool,list,j:0,results:[],pieces:[],picked:[],matched:[],tiles:shuffle(([0,4].includes(i)?list:[]).flatMap(([w,t,,ex],j)=>[[w+' • '+ex,j,0],[t,j,1]])),start:Date.now()};round()
}
function round(){
 let {i,j,list,pool,results,matched,tiles,picked}=G,x=list[j]
 if(!x){let n=results.filter(r=>r.ok).length;main.innerHTML=title(games[i],n+' acertos em '+results.length+' tentativas')+results.map(r=>box(`<small>${r.ok?'Acerto':'Erro'} • ${r.sec} s</small><p>${esc(r.q)} → ${esc(r.a)} · ${esc(r.ans)}</p>`)).join('')+actions(btn('Revanche','startGame('+i+')','refresh-cw','primary'),link('jogos','Trocar jogo'));return}
 let head=title(games[i],rules[i])+bar(j,3)+'<small>Rodada '+(j+1)+' / 3</small>'
 if([0,4].includes(i)){main.innerHTML=head+grid(tiles.map(([s,k],z)=>matched.includes(k)?box('✓ '+esc(s)):btn(i===4&&!picked.includes(z)?'Virar '+(z+1):s,'pick('+z+')','',picked.includes(z)?'primary':'')));return}
 let [w,t,ipa,ex,def,assoc]=Array.isArray(x)?x:[],a=[8,9].includes(i)?x.ans:i===2?x.en:[3,14].includes(i)?t:w,q=[null,t,x.pt,w,null,t,def,'Ouça o termo',x.q,x.q,t,assoc,def,def,ex][i],audio=[6,7].includes(i)
 G.a=a;G.q=q;G.ex=ex||x.why
 let ui=''
 if([1,2].includes(i)){
 if(!G.pieces.length)G.pieces=shuffle(a.split(i===1?'':' '))
 let str=picked.map(k=>G.pieces[k]).join(i===1?'':' ');ui=box(esc(str)||'…')+actions(...G.pieces.map((c,k)=>picked.includes(k)?'':btn(c===' '?'␣':c,'G.picked.push('+k+');round()')))+'<hr>'+actions(btn('Desfazer','G.picked.pop();round()'),btn('Confirmar','judge('+JSON.stringify(str)+')','check','primary'))
 }else if([5,6,8,10].includes(i))ui='<form onsubmit="event.preventDefault();judge(this.r.value)"><input required aria-label="Resposta" name="r" autocomplete="off"><button>Confirmar</button></form>'
 else {let others=i===9?[x.wrong]:shuffle([...new Set(pool.map(y=>y[[3,14].includes(i)?1:0]).filter(b=>b!==a))]).slice(0,2)
 ui=actions(...shuffle([a,...others]).map(s=>btn(s,'judge('+JSON.stringify(s)+')')))}
 main.innerHTML=head+box('<h2>'+esc(q)+'</h2>'+(audio?btn('Ouvir','G.start=Date.now();speak(G.a)','volume-2'):'')+ui+'<details><summary>Pista</summary>'+esc(i===8?x.pt:i===9?x.why:i===2?x.en.slice(0,8):i===14?def:ex.replace(new RegExp(w,'i'),'____'))+'</details>')
}
function logGame(q,a,ans,ok){let sec=((Date.now()-G.start)/1000).toFixed(1);G.results.push({q,a,ans,ok,sec});record(games[G.i],q,a,ans,ok,G.list[G.j].id??null,{sec})}
function pick(z){
 let g=G;if(g.picked.length>1)return
 if(g.picked[0]===z){g.picked=[];round();return}
 g.picked.push(z);round();if(g.picked.length===1)return
 let [a,b]=g.picked.map(i=>g.tiles[i]),ok=a[1]===b[1];logGame(a[0],b[0],g.tiles.find(y=>y[1]===a[1]&&y!==a)[0],ok)
 setTimeout(()=>{if(G!==g||!location.hash.startsWith('#jogo/'))return;if(ok){g.matched.push(a[1]);g.j++}else say('Par diferente. Tente novamente.');g.picked=[];g.start=Date.now();round()},ok?300:950)
}
function judge(a){let ok=norm(a)===norm(G.a);logGame(G.q,a,G.a,ok);main.innerHTML=title(games[G.i],ok?'Acertou!':'Compare com o modelo')+box('<h2>'+esc(G.a)+'</h2><p>'+esc(G.ex)+'</p>'+actions(speakBtn(G.list[G.j].en||G.list[G.j][3]),btn('Continuar','G.j++;G.picked=[];G.pieces=[];G.start=Date.now();round()','arrow-right','primary')))}
