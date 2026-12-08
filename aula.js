/* ============================================================
   MODO AULA
   Lê o plano salvo pelo planejador (index.html) e conduz a aula,
   etapa por etapa, com cronômetro.
   ============================================================ */
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* Recupera o plano: primeiro do endereço (#...), depois do localStorage */
function carregar(){
 let json=null;
 if(location.hash.length>1){try{json=decodeURIComponent(location.hash.slice(1))}catch(e){}}
 if(!json){try{json=localStorage.getItem("aula_sesc")}catch(e){}}
 try{return json?JSON.parse(json):null}catch(e){return null}
}
const D=carregar();
const E=(D&&Array.isArray(D.etapas)?D.etapas:[]).map(e=>Object.assign({},e,{seg:Math.max(5,+e.seg||60)}));

/* Estado */
let i=0,restante=0,rodando=false,fim=0,timer=null,escala=1,ultimoBip=-1,audio=null,wake=null;

const mmss=s=>String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");

/* ----- Som e tela ligada ----- */
function prepararAudio(){try{audio=audio||new (window.AudioContext||window.webkitAudioContext)();if(audio.state==="suspended")audio.resume()}catch(e){}}
function bip(vezes){
 if(!$("optSom").checked||!audio)return;
 try{for(let k=0;k<(vezes||1);k++){
  const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+k*.35;
  o.connect(g);g.connect(audio.destination);o.frequency.value=880;g.gain.value=.15;o.start(t);o.stop(t+.2);
 }}catch(e){}
}
async function manterTela(ligar){
 try{
  if(ligar&&"wakeLock" in navigator){wake=await navigator.wakeLock.request("screen")}
  else if(wake){await wake.release();wake=null}
 }catch(e){}
}
document.addEventListener("visibilitychange",()=>{if(rodando&&document.visibilityState==="visible")manterTela(true)});

/* ----- Tela ----- */
function mostrar(){
 const e=E[i];
 $("tipo").textContent=e.tipo;
 $("tipo").className="etapa-tipo "+(e.tipo==="Aquecimento"?"t-a":e.tipo==="Volta à calma"?"t-c":"t-p");
 $("nome").textContent=e.n;
 $("relogio").textContent=mmss(restante);
 $("relogio").classList.toggle("fim",restante===0);
 $("contagem").textContent="Etapa "+(i+1)+" de "+E.length;
 $("prox").textContent=i<E.length-1?"Próximo: "+E[i+1].n:"Última etapa";
 $("prog").style.width=Math.min(100,100*(e.seg-restante)/e.seg)+"%";
 let d="";
 if(e.equip)d+=`<span class="tag">${esc(e.equip)}</span>`;
 if(e.r)d+=`<span class="tag">${esc(e.r)}</span>`;
 d+=`<p><b>Respiração:</b> ${esc(e.b)}</p>`;
 if(e.g)d+=`<p><b>Regressão:</b> ${esc(e.g)}</p>`;
 if(e.a)d+=`<p><b>Atenção postural:</b> ${esc(e.a)}</p>`;
 $("detalhes").innerHTML=d;
 document.querySelectorAll("#lista li").forEach((li,k)=>li.classList.toggle("atual",k===i));
 $("btnPlay").textContent=rodando?"⏸ Pausar":(restante===0?"↺ Repetir":"▶ Iniciar");
}

/* ----- Cronômetro ----- */
function tick(){
 restante=Math.max(0,Math.ceil((fim-Date.now())/1000));
 if(restante>0&&restante<=3&&restante!==ultimoBip){ultimoBip=restante;bip(1)}
 if(restante===0)concluir();
 mostrar();
}
function iniciar(){
 if(restante===0)restante=E[i].seg;
 prepararAudio();
 fim=Date.now()+restante*1000;ultimoBip=-1;
 rodando=true;clearInterval(timer);timer=setInterval(tick,250);
 manterTela(true);mostrar();
}
function pausar(){rodando=false;clearInterval(timer);manterTela(false);mostrar()}
function concluir(){
 clearInterval(timer);rodando=false;manterTela(false);bip(3);
 if($("optAuto").checked&&i<E.length-1){irPara(i+1);iniciar()}
}
function irPara(k){
 clearInterval(timer);rodando=false;i=Math.max(0,Math.min(E.length-1,k));
 restante=E[i].seg;ultimoBip=-1;mostrar();
}
function mover(k){const estava=rodando;irPara(k);if(estava)iniciar()}
function alternar(){if(rodando)pausar();else iniciar()}

/* ----- Início da página ----- */
if(!E.length){
 $("semDados").classList.remove("hidden");
}else{
 $("app").classList.remove("hidden");
 $("info1").innerHTML=`<b>${esc(D.aula)}</b> · ${esc(D.perfil)} · ${esc(D.foco)} · ${esc(D.dur)} min`;
 $("info2").innerHTML=`<b>Professor(a):</b> ${esc(D.prof)} · <b>ID:</b> ${esc(D.id)}${D.turma?` · <b>Turma:</b> ${esc(D.turma)}`:""} · <b>Data:</b> ${esc(D.data)}${D.hora?` · <b>Horário:</b> ${esc(D.hora)}`:""}`;
 $("info3").innerHTML=`<b>Equipamentos de hoje:</b> ${(D.equips||[]).map(esc).join(", ")}${D.outros?` · <b>Outros:</b> ${esc(D.outros)}`:""}`;
 const al=D.alertas||[];
 if(al.length){$("listaAlertas").innerHTML=al.map(t=>`<li>${esc(t)}</li>`).join("")}
 else{$("listaAlertas").innerHTML="<li>Sem restrições declaradas. Confirme a triagem (anamnese e liberação médica) antes de iniciar.</li>";$("cuidados").removeAttribute("open")}
 $("lista").innerHTML=E.map((e,k)=>`<li data-k="${k}"><span class="lt">${esc(e.tipo)}</span>${esc(e.n)}<small>${mmss(e.seg)}</small></li>`).join("");
 document.querySelectorAll("#lista li").forEach(li=>li.addEventListener("click",()=>mover(+li.dataset.k)));

 $("btnPlay").onclick=alternar;
 $("btnAnt").onclick=()=>mover(i-1);
 $("btnProx").onclick=()=>mover(i+1);
 $("btnReset").onclick=()=>{const estava=rodando;irPara(i);if(estava)iniciar()};
 $("btnTela").onclick=()=>{try{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen()}catch(e){}};
 const aplicarEscala=()=>document.body.style.setProperty("--escala",escala);
 $("btnMais").onclick=()=>{escala=Math.min(2,+(escala+.1).toFixed(1));aplicarEscala()};
 $("btnMenos").onclick=()=>{escala=Math.max(.8,+(escala-.1).toFixed(1));aplicarEscala()};
 $("btnVoltar").onclick=()=>{window.close();setTimeout(()=>{location.href="index.html"},300)};

 /* Atalhos: espaço = iniciar/pausar; setas = trocar de etapa */
 document.addEventListener("keydown",ev=>{
  const t=ev.target&&ev.target.tagName;
  if(t==="BUTTON"||t==="INPUT"||t==="SUMMARY")return;
  if(ev.code==="Space"){ev.preventDefault();alternar()}
  else if(ev.code==="ArrowRight")mover(i+1);
  else if(ev.code==="ArrowLeft")mover(i-1);
 });

 irPara(0);
}