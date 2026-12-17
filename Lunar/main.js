const menu=[['inicio','Início','house'],['aprender','Aprender','book-open'],['estudar','Estudar','target'],['jogos','Jogos','gamepad-2'],['cartoes','Cartões','layers'],['progresso','Progresso','chart-no-axes-column'],['mais','Mais','compass']]
function render(){
 let [p,id,s]=location.hash.slice(1).split('/'),l=L.find(x=>String(x.id)===id)||current()
 if(!p&&localStorage.entered)p='inicio'
 if(!p){$('header').innerHTML='';main.innerHTML=`<section class="intro"><h1>LUNAR</h1><small>—　INGLÊS DE A1 A C2　—</small>${btn('Entrar',"localStorage.entered=1;go('inicio')",'play','primary')}<div class="row">${link('nivel','Teste de nível','target','bare')}${btn('Tela cheia',"if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().catch(()=>say('Indisponível'))",'scan','bare')}</div></section>`;return}
 $('header').innerHTML='<div>'+link('inicio','LUNAR','orbit','brand')+'<nav>'+menu.map(([a,t,i])=>link(a,t,i,a===p?'active':'')).join('')+'</nav>'+actions(link('aprender','', 'search','bare').replace('<a ','<a aria-label="Pesquisar" '),link('config','','circle-user-round','bare').replace('<a ','<a aria-label="Conta" '))+'</div>'
 let routes={cena:()=>scenePage(id),gramatica:drillPage,atlas:atlasPage,inicio:home,aprender:()=>catalog(levels.includes(id)?id:'Todos'),aula:()=>lesson(l,['1','2','3'].includes(s)?s:null),estudar:()=>study(l),jogos:arcade,jogo:()=>lobby(games[+id]?+id:0),cartoes:()=>cardPage(cards[id]?.key),revisar:()=>review(false),livre:()=>review(true),nivel:()=>quiz(true),prova:()=>quiz(false),ditado:()=>exercise(l,p),lacuna:()=>exercise(l,p),texto:()=>writing(l),sons:sounds,mapa:palace,progresso:()=>progress(),erros:()=>progress(true),biblioteca:library,mais:toolsPage,tradutor:translator,dicionario:()=>dictionary(),tutor:()=>tutor(l),config:settings}
 main.innerHTML=(Object.hasOwn(routes,p)?routes[p]:home)()+'<footer class="row"><span>Lunar　/　English</span><span id="status">'+(user?'Perfil • '+esc(user):'Salvo neste dispositivo')+'</span></footer>'
}
window.onhashchange=()=>{window.speechSynthesis?.cancel();stopMic();serial++;render();scrollTo(0,0)}
async function boot(){if(server){try{let data=await api('status');if(user!==data.user){if(user)clearLocal(true);user=sessionStorage.lunarUser=data.user;readLocal()}onlineAI=data.ai&&!!user;if(user)await sync()}catch{}}
 render()}
boot()
