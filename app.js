// ════════════════════════════════════════════
// HABIT RPG — app.js
// ════════════════════════════════════════════
const XP_TASK=20,XP_PEN=15,XP_LVL=100;
const TITLES=['Aprendiz','Escudero','Guerrero','Caballero','Paladín','Campeón','Leyenda'];
const DAY_NAMES=['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];

const STAGES=[
  {name:'Aprendiz',emoji:'🌱',minLv:1,helmet:null,helmetC:'',faceC:'#F4C4A0',hairC:'#7B4F2A',bodyC:'#8B7355',bodyDetail:'#6B5535',shoulderC:'',kneesC:'',legsC:'#5C4A2A',bootsC:'#3D2B1A',shieldC:'',shieldDetail:'',weaponC:'#A0784A',weaponTip:'#8B6535',capeC:'',beltC:'#5C4A2A',aura:'#26215C',glowC:''},
  {name:'Escudero',emoji:'🛡',minLv:2,helmet:null,helmetC:'',faceC:'#F4C4A0',hairC:'#5A3A1A',bodyC:'#8B6535',bodyDetail:'#6B4A20',shoulderC:'#7A5525',kneesC:'#7A5525',legsC:'#6B4A20',bootsC:'#4A3010',shieldC:'#8B6535',shieldDetail:'#6B4A20',weaponC:'#C0C0C0',weaponTip:'#E0E0E0',capeC:'',beltC:'#6B4A20',aura:'#3A2A10',glowC:''},
  {name:'Guerrero',emoji:'⚔️',minLv:3,helmet:'simple',helmetC:'#909090',faceC:'#F4C4A0',hairC:'',bodyC:'#888888',bodyDetail:'#666666',shoulderC:'#888888',kneesC:'#888888',legsC:'#777777',bootsC:'#555555',shieldC:'#888888',shieldDetail:'#AAAAAA',weaponC:'#C8C8C8',weaponTip:'#E8E8E8',capeC:'#662222',beltC:'#666666',aura:'#333355',glowC:''},
  {name:'Caballero',emoji:'🤺',minLv:4,helmet:'visor',helmetC:'#B0B8C8',faceC:'',hairC:'',bodyC:'#B0B8C8',bodyDetail:'#8090A8',shoulderC:'#B0B8C8',kneesC:'#B0B8C8',legsC:'#A0A8B8',bootsC:'#707888',shieldC:'#B0B8C8',shieldDetail:'#D4AA30',weaponC:'#C8D0E0',weaponTip:'#D4AA30',capeC:'#1E3A6E',beltC:'#D4AA30',aura:'#1A3060',glowC:''},
  {name:'Paladín',emoji:'✨',minLv:5,helmet:'visor',helmetC:'#D4AA30',faceC:'',hairC:'',bodyC:'#C8A028',bodyDetail:'#B8B8C8',shoulderC:'#D4AA30',kneesC:'#D4AA30',legsC:'#B8A828',bootsC:'#907820',shieldC:'#C8C8D8',shieldDetail:'#D4AA30',weaponC:'#D4AA30',weaponTip:'#FFFFFF',capeC:'#881818',beltC:'#D4AA30',aura:'#6A4A00',glowC:'#FFD070'},
  {name:'Campeón',emoji:'⚡',minLv:6,helmet:'full',helmetC:'#1A1A2A',faceC:'',hairC:'',bodyC:'#1A1A2A',bodyDetail:'#2244AA',shoulderC:'#1A1A2A',kneesC:'#1A1A2A',legsC:'#151525',bootsC:'#101020',shieldC:'#1A1A2A',shieldDetail:'#2244AA',weaponC:'#2244AA',weaponTip:'#88AAFF',capeC:'#220044',beltC:'#2244AA',aura:'#0A0A30',glowC:'#4466FF'},
  {name:'Leyenda',emoji:'💫',minLv:7,helmet:'full',helmetC:'#E8EEF8',faceC:'',hairC:'',bodyC:'#E8EEF8',bodyDetail:'#D4AA30',shoulderC:'#E8EEF8',kneesC:'#E8EEF8',legsC:'#D8DEE8',bootsC:'#B8C0D0',shieldC:'#E8EEF8',shieldDetail:'#D4AA30',weaponC:'#FFFFFF',weaponTip:'#D4AA30',capeC:'#D4AA30',beltC:'#D4AA30',aura:'#4A4000',glowC:'#FFD700'},
];

const POWERS=[
  {id:'skip_day',name:'Día Libre',icon:'☀️',cost:150,desc:'Permite saltar un día completo sin registrar ninguna tarea.',when:'Se activa automáticamente al día siguiente si no añadiste ninguna tarea ese día. Conserva tu racha intacta.'},
  {id:'close_one',name:'Indulgencia I',icon:'🛡',cost:80,desc:'Cierra el día con exactamente 1 tarea pendiente sin consecuencias.',when:'Aparece el botón al final del día si tienes exactamente 1 tarea sin completar. Úsalo antes de "Cerrar el día".'},
  {id:'close_two',name:'Indulgencia II',icon:'🛡🛡',cost:130,desc:'Cierra el día dejando hasta 2 tareas pendientes sin consecuencias.',when:'Aparece si tienes 1 o 2 tareas pendientes. No funciona si tienes 3 o más.'},
  {id:'passivity',name:'Pasividad',icon:'👁',cost:100,desc:'Tu excusa se acepta automáticamente sin pasar por el juicio de la IA.',when:'Al abrir el panel de juicio de una tarea, verás el botón "Usar Pasividad". Úsalo antes de enviar al oráculo.'},
  {id:'streak_save',name:'Salvaguarda',icon:'🔥',cost:200,desc:'Conserva tu racha aunque no hayas completado ninguna tarea.',when:'Se activa automáticamente al día siguiente si completaste 0 tareas. Conserva la racha pero no evita el reset de XP.'},
];

const ACHIEVEMENTS=[
  {id:'first_task',name:'Primer Paso',icon:'👣',desc:'Completa tu primera tarea.',check:s=>s.totalTasksDone>=1},
  {id:'first_day',name:'Primer Día',icon:'🌅',desc:'Cierra tu primer día con al menos una tarea.',check:s=>s.history.filter(h=>!h.empty&&h.done>0).length>=1},
  {id:'perfect_day',name:'Día Perfecto',icon:'✅',desc:'Completa todas las tareas de un día.',check:s=>s.history.some(h=>h.perfect)},
  {id:'streak_3',name:'Tres en Raya',icon:'🔥',desc:'Racha de 3 días.',check:s=>s.maxStreak>=3},
  {id:'streak_7',name:'Semana Épica',icon:'📅',desc:'Racha de 7 días.',check:s=>s.maxStreak>=7},
  {id:'streak_30',name:'Leyenda Mensual',icon:'👑',desc:'Racha de 30 días.',check:s=>s.maxStreak>=30},
  {id:'level_5',name:'Veterano',icon:'⭐',desc:'Alcanza el nivel 5.',check:s=>Math.floor(s.xp/XP_LVL)+1>=5},
  {id:'level_10',name:'Élite',icon:'🌟',desc:'Alcanza el nivel 10.',check:s=>Math.floor(s.xp/XP_LVL)+1>=10},
  {id:'xp_500',name:'Tesoro de Oro',icon:'🪙',desc:'Acumula 500 XP totales.',check:s=>s.totalXpEarned>=500},
  {id:'xp_2000',name:'Arcas Legendarias',icon:'💎',desc:'Acumula 2000 XP en tu carrera.',check:s=>s.totalXpEarned>=2000},
  {id:'first_power',name:'Primer Poder',icon:'⚡',desc:'Compra tu primer poder.',check:s=>s.totalPowersBought>=1},
  {id:'power_collector',name:'Arsenal Completo',icon:'🪄',desc:'Compra un poder de cada tipo.',check:s=>POWERS.every(p=>s.powersBoughtTypes&&s.powersBoughtTypes.includes(p.id))},
  {id:'excuse_valid',name:'Palabras de Peso',icon:'⚖️',desc:'Obtén una excusa válida del oráculo.',check:s=>s.validExcuses>=1},
  {id:'tasks_50',name:'Incansable',icon:'🏅',desc:'Completa 50 tareas en total.',check:s=>s.totalTasksDone>=50},
];

// ── ESTADO ──────────────────────────────────────────────────────
let S={
  tasks:[],xp:0,streak:0,xpToday:0,nextId:1,history:[],lastDay:null,
  powers:{},achievements:{},
  totalTasksDone:0,totalXpEarned:0,totalPowersBought:0,maxStreak:0,
  validExcuses:0,powersBoughtTypes:[],notifGranted:false,
  notifTime1:'19:00',notifTime2:'21:00',notifOnlyPending:true
};
let excuseTarget=null,excuseVerdict=null,passUsed=false;
let charFrame=0,charTimer=null;
let deferredInstallPrompt=null;

// ── PWA INSTALL ──────────────────────────────────────────────────
window.addEventListener('beforeinstallprompt',(e)=>{
  e.preventDefault();
  deferredInstallPrompt=e;
  document.getElementById('install-banner').style.display='flex';
});
window.addEventListener('appinstalled',()=>{
  document.getElementById('install-banner').style.display='none';
  showToast('✅ Habit RPG instalado');
});
function installPWA(){
  if(deferredInstallPrompt){
    deferredInstallPrompt.prompt();
    deferredInstallPrompt.userChoice.then(r=>{
      if(r.outcome==='accepted')showToast('✅ ¡App instalada!');
      deferredInstallPrompt=null;
    });
  }else{
    showToast('Usa Safari en iOS: compartir → "Añadir a pantalla de inicio"');
  }
}

// ── PERSISTENCIA ────────────────────────────────────────────────
function load(){
  try{const r=localStorage.getItem('habitRPG_v4');if(r)S={...S,...JSON.parse(r)};}catch(e){}
  if(!S.history)S.history=[];if(!S.powers)S.powers={};if(!S.achievements)S.achievements={};
  if(!S.powersBoughtTypes)S.powersBoughtTypes=[];if(!S.lastDay)S.lastDay=todayStr();
  if(!S.notifTime1)S.notifTime1='19:00';if(!S.notifTime2)S.notifTime2='21:00';
  if(S.notifOnlyPending===undefined)S.notifOnlyPending=true;
  checkDayChange();
  checkNotifBanner();
  updateNotifStatusBox();
  render();
  scheduleNotifications();
}
function save(){try{localStorage.setItem('habitRPG_v4',JSON.stringify(S));}catch(e){}}
function nukeSave(){
  if(confirm('¿Borrar TODO el progreso? Esta acción no se puede deshacer.')){
    localStorage.removeItem('habitRPG_v4');
    location.reload();
  }
}

// ── HELPERS ─────────────────────────────────────────────────────
function todayStr(){return new Date().toDateString();}
function getLevel(){return Math.floor(S.xp/XP_LVL)+1;}
function getXpIn(){return S.xp%XP_LVL;}
function getStage(){const lv=getLevel();for(let i=STAGES.length-1;i>=0;i--)if(lv>=STAGES[i].minLv)return STAGES[i];return STAGES[0];}
function getPow(id){return S.powers[id]||0;}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}

// ── CAMBIO DE DÍA ───────────────────────────────────────────────
function checkDayChange(){
  const today=todayStr();if(S.lastDay===today)return;
  const yesterday=S.lastDay;
  const tasks=S.tasks.filter(t=>!t.removed);
  const done=tasks.filter(t=>t.status==='done').length;
  const total=tasks.length;
  if(total>0){
    S.history.unshift({date:yesterday,tasks:tasks.map(t=>({name:t.name,status:t.status})),xpGained:S.xpToday,done,total,perfect:done===total});
    if(S.history.length>60)S.history=S.history.slice(0,60);
    if(done===0){
      if(getPow('streak_save')>0){S.powers.streak_save--;S.xp=0;showAlert('Salvaguarda usada. Racha conservada, XP reseteado.');}
      else{const ox=S.xp,os=S.streak;S.xp=0;S.streak=0;document.getElementById('reset-stats').innerHTML=`<div style="font-size:12px;color:#AFA9EC;margin-bottom:3px;">XP perdido: <strong style="color:#E24B4A">${ox}</strong></div><div style="font-size:12px;color:#AFA9EC;margin-bottom:3px;">Racha perdida: <strong style="color:#E24B4A">${os} días</strong></div><div style="font-size:12px;color:#AFA9EC;">Rango perdido: <strong style="color:#E24B4A">${TITLES[Math.min(Math.floor(ox/XP_LVL),TITLES.length-1)]}</strong></div>`;document.getElementById('reset-ov').style.display='flex';}
    }else if(done===total){S.streak++;if(S.streak>S.maxStreak)S.maxStreak=S.streak;}
    else{S.streak=0;showAlert('Ayer completaste '+done+'/'+total+' misiones. ¡Hoy lo lograrás!');}
  }else{
    if(getPow('skip_day')>0){S.powers.skip_day--;showAlert('Día Libre activado. Racha conservada.');}
    else{S.history.unshift({date:yesterday,tasks:[],xpGained:0,done:0,total:0,perfect:false,empty:true});if(S.history.length>60)S.history=S.history.slice(0,60);showAlert('Ayer no registraste ninguna tarea. ¡El héroe que no entrena se oxida!');}
  }
  S.tasks=[];S.xpToday=0;S.lastDay=today;save();
}
function confirmReset(){document.getElementById('reset-ov').style.display='none';checkAch();save();render();}
function showAlert(msg){document.getElementById('alert-text').textContent=msg;document.getElementById('alert-banner').style.display='flex';}
function dismissAlert(){document.getElementById('alert-banner').style.display='none';}

// ── NOTIFICACIONES ──────────────────────────────────────────────
function checkNotifBanner(){
  if('Notification'in window&&Notification.permission==='default')
    document.getElementById('notif-banner').style.display='flex';
}

function updateNotifStatusBox(){
  const box=document.getElementById('notif-status-box');
  if(!box)return;
  if(!('Notification'in window)){box.className='notif-status denied';box.textContent='Tu navegador no soporta notificaciones push.';return;}
  const p=Notification.permission;
  if(p==='granted'){box.className='notif-status granted';box.textContent='✅ Notificaciones activadas. Recibirás recordatorios a las '+S.notifTime1+' y '+S.notifTime2+'.';}
  else if(p==='denied'){box.className='notif-status denied';box.textContent='❌ Notificaciones bloqueadas. Ve a ajustes del navegador para permitirlas.';}
  else{box.className='notif-status default';box.textContent='⚪ Notificaciones no activadas. Pulsa el botón para activarlas.';}
}

function requestNotif(){
  if(!('Notification'in window)){showToast('Navegador no soporta notificaciones');return;}
  if(Notification.permission==='granted'){showToast('Ya están activadas');updateNotifStatusBox();return;}
  Notification.requestPermission().then(p=>{
    document.getElementById('notif-banner').style.display='none';
    if(p==='granted'){
      S.notifGranted=true;save();
      showToast('🔔 Notificaciones activadas');
      scheduleNotifications();
    }else{
      showToast('Permiso denegado. Actívalo en el navegador.');
    }
    updateNotifStatusBox();
  });
}

// Programa notificaciones usando setTimeout con la hora local del dispositivo
let notifTimers=[];
function scheduleNotifications(){
  // Limpiar timers anteriores
  notifTimers.forEach(t=>clearTimeout(t));
  notifTimers=[];
  if(!('Notification'in window)||Notification.permission!=='granted')return;

  [S.notifTime1, S.notifTime2].forEach(timeStr=>{
    const ms=msUntilTime(timeStr);
    const t=setTimeout(()=>{
      fireNotification(timeStr);
      // Reprogramar para mañana
      scheduleNotifications();
    },ms);
    notifTimers.push(t);
  });
}

function msUntilTime(timeStr){
  const [h,m]=timeStr.split(':').map(Number);
  const now=new Date();
  const target=new Date(now);
  target.setHours(h,m,0,0);
  if(target<=now)target.setDate(target.getDate()+1);
  return target-now;
}

function fireNotification(timeStr){
  const tasks=S.tasks.filter(t=>!t.removed);
  const pending=tasks.filter(t=>t.status==='pending');
  const done=tasks.filter(t=>t.status==='done').length;

  if(S.notifOnlyPending && pending.length===0)return;

  let title,body;
  if(tasks.length===0){
    title='⚔ Habit RPG — Sin misiones';
    body='No has registrado tareas hoy. ¡El día termina pronto!';
  }else if(pending.length===0){
    title='🏆 Habit RPG — ¡Día completado!';
    body='Completaste todas tus misiones. ¡Cierra el día y gana tu XP!';
  }else{
    title=`⚠ Habit RPG — ${pending.length} mision${pending.length>1?'es':'ón'} pendiente${pending.length>1?'s':''}`;
    body=`Completaste ${done}/${tasks.length} misiones. ¡Quedan ${pending.length} por hacer!`;
  }

  const reg=navigator.serviceWorker&&navigator.serviceWorker.controller;
  if(reg){
    // Usar SW para notif persistente
    navigator.serviceWorker.ready.then(r=>{
      r.showNotification(title,{
        body,
        icon:'icons/icon-192.png',
        badge:'icons/icon-192.png',
        vibrate:[200,100,200],
        tag:'habit-rpg-reminder',
        renotify:true,
        data:{url:window.location.href}
      });
    });
  }else{
    new Notification(title,{body,icon:'icons/icon-192.png'});
  }
}

function saveNotifSettings(){
  S.notifTime1=document.getElementById('notif-time-1').value||'19:00';
  S.notifTime2=document.getElementById('notif-time-2').value||'21:00';
  save();
  scheduleNotifications();
  updateNotifStatusBox();
  showToast('✅ Horarios guardados: '+S.notifTime1+' y '+S.notifTime2);
}

function toggleNotifPending(){
  S.notifOnlyPending=!S.notifOnlyPending;
  document.getElementById('notif-pending-toggle').className='toggle'+(S.notifOnlyPending?' on':'');
  save();
}

// ── PIXEL ART CABALLERO ─────────────────────────────────────────
function drawKnight(ctx,st,fr){
  ctx.clearRect(0,0,20,32);
  const b=fr%2===0?0:1;
  const gl=fr%4<2;
  ctx.fillStyle='rgba(0,0,0,0.25)';ctx.fillRect(5,30,10,2);
  if(st.capeC){ctx.fillStyle=st.capeC;ctx.fillRect(3,11+b,3,12);ctx.fillRect(14,11+b,3,12);ctx.fillRect(3,22+b,14,3);}
  ctx.fillStyle=st.legsC;ctx.fillRect(6,20+b,3,7);ctx.fillRect(11,20+b,3,7);
  if(st.kneesC){ctx.fillStyle=st.kneesC;ctx.fillRect(6,21+b,3,2);ctx.fillRect(11,21+b,3,2);}
  ctx.fillStyle=st.bootsC;ctx.fillRect(5,25+b,4,3);ctx.fillRect(11,25+b,4,3);
  if(st.minLv>=4&&st.beltC){ctx.fillStyle=st.beltC;ctx.fillRect(6,25+b,2,1);ctx.fillRect(12,25+b,2,1);}
  ctx.fillStyle=st.bodyC;ctx.fillRect(5,12+b,10,9);
  ctx.fillStyle=st.bodyDetail;
  if(st.minLv>=3){ctx.fillRect(7,13+b,6,1);ctx.fillRect(7,18+b,6,1);ctx.fillRect(9,14+b,2,4);}
  if(st.beltC){ctx.fillStyle=st.beltC;ctx.fillRect(5,20+b,10,1);if(st.minLv>=4)ctx.fillRect(9,19+b,2,2);}
  if(st.shoulderC){ctx.fillStyle=st.shoulderC;ctx.fillRect(3,12+b,3,3);ctx.fillRect(14,12+b,3,3);if(st.minLv>=5){ctx.fillStyle=st.bodyDetail;ctx.fillRect(3,12+b,3,1);ctx.fillRect(14,12+b,3,1);}}
  if(!st.helmet||st.helmet===null){ctx.fillStyle=st.faceC;ctx.fillRect(7,8+b,6,5);ctx.fillStyle=st.hairC;ctx.fillRect(7,7+b,6,2);ctx.fillRect(6,8+b,2,3);ctx.fillRect(13,8+b,1,3);ctx.fillStyle='#1A0A05';ctx.fillRect(8,9+b,1,1);ctx.fillRect(11,9+b,1,1);ctx.fillStyle='#C07060';ctx.fillRect(9,11+b,2,1);}
  if(st.helmet==='simple'){ctx.fillStyle=st.helmetC;ctx.fillRect(7,5+b,6,3);ctx.fillRect(6,7+b,8,3);ctx.fillStyle=st.faceC||'#F4C4A0';ctx.fillRect(7,9+b,6,3);ctx.fillStyle='#1A0A05';ctx.fillRect(8,10+b,2,1);ctx.fillRect(11,10+b,2,1);ctx.fillStyle=st.helmetC;ctx.fillRect(6,11+b,2,1);ctx.fillRect(12,11+b,2,1);}
  if(st.helmet==='visor'){ctx.fillStyle=st.helmetC;ctx.fillRect(6,4+b,8,5);ctx.fillRect(5,7+b,10,4);ctx.fillStyle='#101020';ctx.fillRect(7,8+b,6,1);if(st.bodyDetail){ctx.fillStyle=st.bodyDetail;ctx.fillRect(6,4+b,8,1);ctx.fillRect(5,9+b,10,1);}ctx.fillStyle=st.helmetC;ctx.fillRect(6,10+b,2,2);ctx.fillRect(12,10+b,2,2);}
  if(st.helmet==='full'){ctx.fillStyle=st.helmetC;ctx.fillRect(6,3+b,8,4);ctx.fillRect(5,6+b,10,6);ctx.fillStyle=st.glowC||'#444455';ctx.fillRect(7,7+b,2,1);ctx.fillRect(11,7+b,2,1);ctx.fillStyle='#101020';ctx.fillRect(8,9+b,4,1);ctx.fillRect(9,10+b,2,1);if(st.minLv>=7){ctx.fillStyle=st.beltC||'#D4AA30';ctx.fillRect(9,1+b,2,3);ctx.fillRect(8,2+b,4,2);}else{ctx.fillStyle=st.bodyDetail||st.helmetC;ctx.fillRect(8,2+b,4,2);ctx.fillRect(9,1+b,2,2);}ctx.fillStyle=st.helmetC;ctx.fillRect(5,10+b,2,2);ctx.fillRect(13,10+b,2,2);}
  ctx.fillStyle=st.bodyC;ctx.fillRect(3,13+b,2,5);ctx.fillStyle=st.minLv>=3?st.bodyC:st.faceC||st.bodyC;ctx.fillRect(3,18+b,2,2);
  if(st.shieldC){ctx.fillStyle=st.shieldC;ctx.fillRect(0,12+b,4,8);ctx.fillStyle=st.shieldDetail||st.shieldC;ctx.fillRect(0,12+b,4,1);ctx.fillRect(0,19+b,4,1);if(st.minLv>=4){ctx.fillStyle=st.shieldDetail;ctx.fillRect(1,14+b,2,1);ctx.fillRect(1,15+b,2,4);}if(st.minLv>=5){ctx.fillStyle=st.shieldDetail;ctx.fillRect(0,15+b,4,1);ctx.fillRect(1,13+b,2,5);}}
  ctx.fillStyle=st.bodyC;ctx.fillRect(15,13+b,2,6);ctx.fillStyle=st.minLv>=3?st.bodyC:st.faceC||st.bodyC;ctx.fillRect(15,19+b,2,2);
  ctx.fillStyle=gl&&st.glowC?st.glowC:st.weaponC;
  if(st.minLv<=2){ctx.fillRect(17,14+b,2,12);ctx.fillStyle=st.weaponTip;ctx.fillRect(17,13+b,2,2);ctx.fillStyle=st.bootsC;ctx.fillRect(16,18+b,4,1);}
  else if(st.minLv<=4){ctx.fillRect(17,10+b,2,16);ctx.fillStyle=st.weaponTip;ctx.fillRect(17,9+b,2,3);ctx.fillStyle=st.beltC||'#888';ctx.fillRect(15,17+b,6,1);ctx.fillRect(16,16+b,4,1);}
  else{ctx.fillRect(17,7+b,2,18);ctx.fillStyle=st.weaponTip;ctx.fillRect(17,6+b,2,3);ctx.fillRect(18,4+b,1,3);ctx.fillStyle=st.beltC||'#D4AA30';ctx.fillRect(15,15+b,6,2);ctx.fillRect(16,14+b,4,1);if(st.glowC&&gl){ctx.fillStyle=st.glowC+'88';ctx.fillRect(16,7+b,4,4);}}
  if(st.minLv>=5&&st.glowC&&fr%3<2){ctx.fillStyle=st.glowC+'AA';[[2,8],[2,14],[17,8],[18,14]].forEach(([x,y])=>ctx.fillRect(x,y+b+(fr%3),1,1));}
}

function startAnim(){
  const cv=document.getElementById('charCanvas');if(!cv)return;
  const ctx=cv.getContext('2d');ctx.imageSmoothingEnabled=false;
  const st=getStage();
  if(charTimer)clearInterval(charTimer);
  charTimer=setInterval(()=>{charFrame++;drawKnight(ctx,st,charFrame);},450);
  drawKnight(ctx,st,charFrame);
}

// ── RENDER ──────────────────────────────────────────────────────
function render(){
  const lv=getLevel(),st=getStage();
  document.getElementById('level-badge').textContent='Nivel '+lv;
  document.getElementById('hero-name').textContent=st.name;
  document.getElementById('char-lv').textContent='LV '+lv;
  document.getElementById('xp-cur').textContent=S.xp;
  document.getElementById('xp-nxt').textContent=S.xp+(XP_LVL-getXpIn());
  document.getElementById('xp-bar').style.width=(getXpIn()/XP_LVL*100).toFixed(1)+'%';
  document.getElementById('streak-count').textContent=S.streak;
  document.getElementById('st-streak').textContent=S.streak;
  document.getElementById('char-aura').style.background=`linear-gradient(90deg,transparent,${st.aura},${st.glowC||st.aura},${st.aura},transparent)`;
  document.getElementById('evo-row').innerHTML=STAGES.map(s=>{
    const reached=lv>=s.minLv,cur=s.name===st.name;
    return `<div class="evo-pip ${reached?'reached':''} ${cur?'current':''}" title="${s.name} (Nv.${s.minLv})">${s.emoji}</div>`;
  }).join('');
  const tasks=S.tasks.filter(t=>!t.removed);
  const done=tasks.filter(t=>t.status==='done').length;
  document.getElementById('st-total').textContent=tasks.length;
  document.getElementById('st-done').textContent=done;
  document.getElementById('st-xp').textContent=(S.xpToday>=0?'+':'')+S.xpToday;
  renderTasks(tasks);
  renderEndPowers(tasks);
  startAnim();
}

function renderTasks(tasks){
  const list=document.getElementById('tasks-list');
  const empty=document.getElementById('empty-state');
  empty.style.display=tasks.length===0?'block':'none';
  const ex={};list.querySelectorAll('.task-item').forEach(el=>{ex[el.dataset.id]=el;});
  tasks.forEach(task=>{
    let el=ex[task.id];
    if(!el){el=document.createElement('div');el.className='task-item';el.dataset.id=task.id;list.appendChild(el);}
    el.className='task-item'+(task.status==='done'?' done':task.status==='failed'?' failed':'');
    const xpC=task.status==='done'?'#1D9E75':task.status==='failed'?'#E24B4A':'#7F77DD';
    el.innerHTML=`
      <div class="task-check${task.status==='done'?' checked':''}" onclick="toggleTask(${task.id})" role="button" tabindex="0">${task.status==='done'?'✓':''}</div>
      <span class="task-name">${esc(task.name)}${task.status==='failed'?'<span style="font-size:10px;color:#F0997B;margin-left:4px;">[pen.]</span>':''}</span>
      <span class="task-xp" style="color:${xpC};">+${XP_TASK}</span>
      ${task.status==='pending'?`<button class="btn-fail" onclick="openExcuse(${task.id})">✕ No cumplí</button>`:''}
    `;
  });
  Object.keys(ex).forEach(id=>{if(!tasks.find(t=>String(t.id)===id))ex[id].remove();});
}

function renderEndPowers(tasks){
  const pending=tasks.filter(t=>t.status==='pending');
  const btns=[];
  if(pending.length===1&&getPow('close_one')>0)btns.push(`<button class="power-use-btn" onclick="useClosePow('close_one')">🛡 Indulgencia I (${getPow('close_one')})</button>`);
  if(pending.length<=2&&pending.length>0&&getPow('close_two')>0)btns.push(`<button class="power-use-btn" onclick="useClosePow('close_two')">🛡🛡 Indulgencia II (${getPow('close_two')})</button>`);
  document.getElementById('end-powers').innerHTML=btns.join('');
}

function renderStore(){
  document.getElementById('store-grid').innerHTML=POWERS.map(p=>{
    const cnt=getPow(p.id),can=S.xp>=p.cost;
    return `<div class="store-card${!can?' cant-afford':''}">
      <div class="power-icon-big">${p.icon}</div>
      <div class="power-name">${p.name}</div>
      <div class="power-desc">${p.desc}</div>
      <div class="power-when"><strong>¿Cuándo usarlo?</strong>${p.when}</div>
      <div class="power-cost">⚡ ${p.cost} XP</div>
      ${cnt>0?`<div class="power-owned">📦 Tienes: ${cnt}</div>`:''}
      <button class="btn-buy" onclick="buyPow('${p.id}')" ${!can?'disabled':''}>${can?'Comprar':'XP insuficiente'}</button>
    </div>`;
  }).join('');
}

function renderAch(){
  const unlocked=Object.keys(S.achievements).length;
  document.getElementById('ach-prog').textContent=unlocked+' / '+ACHIEVEMENTS.length+' desbloqueados';
  document.getElementById('ach-grid').innerHTML=ACHIEVEMENTS.map(a=>{
    const ok=!!S.achievements[a.id];
    return `<div class="ach-card${ok?' unlocked':''}">
      <div class="ach-icon">${a.icon}</div>
      <div class="ach-name">${a.name}</div>
      <div class="ach-desc">${ok?a.desc:'???'}</div>
      ${ok?`<div class="ach-date">📅 ${new Date(S.achievements[a.id]).toLocaleDateString('es-CO')}</div>`:''}
    </div>`;
  }).join('');
}

function renderWeek(){
  const today=new Date(),sow=new Date(today);sow.setDate(today.getDate()-today.getDay());
  const days=[];for(let i=0;i<7;i++){const d=new Date(sow);d.setDate(sow.getDate()+i);days.push(d);}
  let wXp=0,wDone=0,wTotal=0;
  const dh=days.map(d=>{
    const ds=d.toDateString(),iT=ds===todayStr();let cls='empty',lb='–';
    if(iT){const ts=S.tasks.filter(t=>!t.removed);const dn=ts.filter(t=>t.status==='done').length;wXp+=S.xpToday;wDone+=dn;wTotal+=ts.length;if(ts.length===0){cls='empty';lb='?';}else if(dn===ts.length){cls='perfect';lb='✓';}else if(dn>0){cls='partial';lb=dn+'/'+ts.length;}else{cls='failed';lb='0';}}
    else{const r=S.history.find(h=>h.date===ds);if(r){wXp+=r.xpGained;wDone+=r.done;wTotal+=r.total;if(r.empty){cls='empty';lb='–';}else if(r.perfect){cls='perfect';lb='✓';}else if(r.done>0){cls='partial';lb=r.done+'/'+r.total;}else{cls='failed';lb='0';}}}
    return `<div class="w-day"><div class="w-lbl">${DAY_NAMES[d.getDay()]}</div><div class="w-dot ${cls}${iT?' today':''}">${lb}</div></div>`;
  }).join('');
  document.getElementById('w-days').innerHTML=dh;
  document.getElementById('w-summ').innerHTML=`
    <div style="text-align:center"><div class="ws-val" style="color:#1D9E75;">${wXp>=0?'+':''}${wXp}</div><div class="ws-lbl">XP semana</div></div>
    <div style="text-align:center"><div class="ws-val">${wTotal>0?Math.round(wDone/wTotal*100):0}%</div><div class="ws-lbl">Completado</div></div>
    <div style="text-align:center"><div class="ws-val">${wDone}</div><div class="ws-lbl">Tareas hechas</div></div>`;
  const wr=S.history.filter(h=>{const hd=new Date(h.date);return days.some(d=>d.toDateString()===hd.toDateString());});
  document.getElementById('w-hist').innerHTML=wr.length?wr.map(histHtml).join(''):'<div class="empty-state">Sin registros esta semana aún.</div>';
}

function renderHist(){
  const list=document.getElementById('hist-list');
  if(!S.history.length){list.innerHTML='<div class="empty-state">No hay historial aún.</div>';return;}
  list.innerHTML=S.history.map(histHtml).join('');
}

function renderSettings(){
  document.getElementById('notif-time-1').value=S.notifTime1;
  document.getElementById('notif-time-2').value=S.notifTime2;
  document.getElementById('notif-pending-toggle').className='toggle'+(S.notifOnlyPending?' on':'');
  updateNotifStatusBox();
}

function histHtml(rec){
  const d=new Date(rec.date);
  const lbl=d.toLocaleDateString('es-CO',{weekday:'long',day:'numeric',month:'long'});
  let bC='b-empty',bT='Sin tareas';
  if(!rec.empty){if(rec.perfect){bC='b-perfect';bT='Perfecto';}else if(rec.done>0){bC='b-partial';bT=rec.done+'/'+rec.total+' completadas';}else{bC='b-failed';bT='Sin completar';}}
  const tl=rec.tasks&&rec.tasks.length?rec.tasks.map(t=>{const ic=t.status==='done'?'✓':t.status==='failed'?'✗':'–';const cl=t.status==='done'?'#1D9E75':t.status==='failed'?'#E24B4A':'#7F77DD';return `<span style="margin-right:10px;color:${cl};font-size:11px;">${ic} ${esc(t.name)}</span>`;}).join(''):'<span style="color:#534AB7;font-size:11px;">Sin tareas</span>';
  return `<div class="history-item"><div class="h-date">📅 ${lbl}</div><div class="h-tasks">${tl}</div><div class="h-footer"><span class="h-xp${rec.xpGained<0?' neg':''}">${rec.xpGained>=0?'+':''}${rec.xpGained} XP</span><span class="badge ${bC}">${bT}</span></div></div>`;
}

// ── NAVEGACIÓN ──────────────────────────────────────────────────
function switchTab(tab){
  const tabs=['today','store','achievements','week','history','settings'];
  tabs.forEach(t=>{document.getElementById('tab-'+t).style.display=t===tab?'block':'none';});
  document.querySelectorAll('.tab').forEach((el,i)=>{el.classList.toggle('active',tabs[i]===tab);});
  document.querySelectorAll('.bnav-btn').forEach((el,i)=>{el.classList.toggle('active',tabs[i]===tab);});
  if(tab==='store')renderStore();
  if(tab==='achievements')renderAch();
  if(tab==='week')renderWeek();
  if(tab==='history')renderHist();
  if(tab==='settings')renderSettings();
}

// ── ACCIONES ────────────────────────────────────────────────────
function addTask(){
  const inp=document.getElementById('task-input');const name=inp.value.trim();if(!name)return;
  S.tasks.push({id:S.nextId++,name,status:'pending',removed:false});
  inp.value='';save();checkAch();render();
}
document.getElementById('task-input').addEventListener('keydown',e=>{if(e.key==='Enter')addTask();});

function toggleTask(id){
  const t=S.tasks.find(t=>t.id===id);if(!t||t.status==='failed')return;
  if(t.status==='pending'){t.status='done';S.xp+=XP_TASK;S.xpToday+=XP_TASK;S.totalTasksDone++;S.totalXpEarned+=XP_TASK;showToast('+'+XP_TASK+' XP ⚔');}
  else{t.status='pending';S.xp=Math.max(0,S.xp-XP_TASK);S.xpToday-=XP_TASK;S.totalTasksDone=Math.max(0,S.totalTasksDone-1);S.totalXpEarned=Math.max(0,S.totalXpEarned-XP_TASK);}
  checkAch();save();render();
}

function buyPow(id){
  const p=POWERS.find(p=>p.id===id);if(S.xp<p.cost){showToast('XP insuficiente');return;}
  S.xp-=p.cost;S.powers[id]=(S.powers[id]||0)+1;S.totalPowersBought++;
  if(!S.powersBoughtTypes.includes(id))S.powersBoughtTypes.push(id);
  showToast(p.icon+' '+p.name+' adquirido');checkAch();save();render();renderStore();
}

function useClosePow(id){
  const pending=S.tasks.filter(t=>!t.removed&&t.status==='pending');
  const allowed=id==='close_one'?1:2;
  if(pending.length>allowed){showToast('Más tareas pendientes de lo permitido');return;}
  S.powers[id]--;pending.forEach(t=>{t.status='failed';});
  showToast('Poder usado. Día cerrable.');save();render();
}

function openExcuse(id){
  excuseTarget=id;excuseVerdict=null;passUsed=false;
  const t=S.tasks.find(t=>t.id===id);
  document.getElementById('excuse-task-name').textContent='"'+t.name+'"';
  document.getElementById('excuse-text').value='';
  document.getElementById('verdict-box').innerHTML='';
  const btn=document.getElementById('btn-excuse');btn.textContent='⚖ Enviar al juicio';btn.disabled=false;
  const pc=getPow('passivity');document.getElementById('pass-count').textContent=pc;
  document.getElementById('passivity-row').style.display=pc>0?'block':'none';
  document.getElementById('excuse-ov').style.display='flex';
}
function closeExcuse(){excuseTarget=null;excuseVerdict=null;passUsed=false;document.getElementById('excuse-ov').style.display='none';}

function usePassivity(){
  if(getPow('passivity')<=0)return;
  S.powers.passivity--;excuseVerdict=true;passUsed=true;
  document.getElementById('verdict-box').innerHTML='<div class="verdict valid">👁 <strong>PASIVIDAD ACTIVADA</strong><br>Excusa aceptada automáticamente.</div>';
  document.getElementById('btn-excuse').textContent='✓ Aceptar sin penalización';
  document.getElementById('passivity-row').style.display='none';
  save();render();
}

async function submitExcuse(){
  if(excuseVerdict!==null){applyVerdict();return;}
  const excuse=document.getElementById('excuse-text').value.trim();
  if(!excuse||excuse.length<10){showVerdict('loading','Escribe una justificación más detallada...');return;}
  const t=S.tasks.find(t=>t.id===excuseTarget);
  const btn=document.getElementById('btn-excuse');btn.disabled=true;btn.textContent='Consultando al oráculo...';
  showVerdict('loading','⏳ El oráculo evalúa tu excusa...');
  try{
    const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,system:`Eres un juez épico de un juego RPG de hábitos. VÁLIDA: fuerza mayor, emergencia real, enfermedad grave, accidente. INVÁLIDA: pereza, olvido, falta de motivación, excusas vagas. Responde SOLO JSON: {"valid":true/false,"verdict":"frase épica máx 20 palabras","reason":"explicación máx 35 palabras"}`,messages:[{role:"user",content:`Tarea: "${t.name}"\nExcusa: "${excuse}"`}]})});
    const data=await res.json();
    const txt=data.content.map(i=>i.text||'').join('');
    const r=JSON.parse(txt.replace(/```json|```/g,'').trim());
    excuseVerdict=r.valid;
    if(r.valid){S.validExcuses=(S.validExcuses||0)+1;showVerdict('valid',`✅ <strong>VÁLIDA</strong><br>${r.verdict}<br><small>${r.reason}</small>`);btn.textContent='Aceptar (sin penalización)';}
    else{showVerdict('invalid',`💀 <strong>INVÁLIDA</strong><br>${r.verdict}<br><small>${r.reason} — Perderás ${XP_PEN} XP.</small>`);btn.textContent='Aceptar penalización (-'+XP_PEN+' XP)';}
    btn.disabled=false;checkAch();save();
  }catch(e){showVerdict('invalid','Error al contactar el oráculo. Intenta de nuevo.');btn.textContent='⚖ Enviar al juicio';btn.disabled=false;excuseVerdict=null;}
}

function applyVerdict(){
  const t=S.tasks.find(t=>t.id===excuseTarget);t.status='failed';
  if(!excuseVerdict){S.xp=Math.max(0,S.xp-XP_PEN);S.xpToday-=XP_PEN;showToast('-'+XP_PEN+' XP por excusa inválida');}
  else showToast(passUsed?'Pasividad usada. Sin penalización.':'Excusa aceptada.');
  closeExcuse();save();render();
}

function endDay(){
  const tasks=S.tasks.filter(t=>!t.removed);
  const pending=tasks.filter(t=>t.status==='pending');
  if(pending.length>0){showToast('Tienes '+pending.length+' misiones pendientes');return;}
  const done=tasks.filter(t=>t.status==='done').length;const today=todayStr();
  if(tasks.length>0){
    S.history.unshift({date:today,tasks:tasks.map(t=>({name:t.name,status:t.status})),xpGained:S.xpToday,done,total:tasks.length,perfect:done===tasks.length});
    if(S.history.length>60)S.history=S.history.slice(0,60);
    if(done===tasks.length){S.streak++;if(S.streak>S.maxStreak)S.maxStreak=S.streak;showToast('¡Día perfecto! Racha: '+S.streak);}
    else S.streak=0;
  }
  S.tasks=[];S.xpToday=0;S.lastDay=today;checkAch();save();render();
}

function checkAch(){
  let nu=[];
  ACHIEVEMENTS.forEach(a=>{if(!S.achievements[a.id]&&a.check(S)){S.achievements[a.id]=todayStr();nu.push(a);}});
  nu.forEach((a,i)=>setTimeout(()=>showAchUnlock(a),i*4200));
}
function showAchUnlock(a){
  const old=document.querySelector('.ach-unlock');if(old)old.remove();
  const el=document.createElement('div');el.className='ach-unlock';
  el.innerHTML=`${a.icon} Logro desbloqueado: <strong>${a.name}</strong>`;
  document.body.appendChild(el);setTimeout(()=>el.remove(),4000);
}
function showVerdict(type,html){document.getElementById('verdict-box').innerHTML=`<div class="verdict ${type}">${html}</div>`;}
function showToast(msg){const o=document.querySelector('.toast');if(o)o.remove();const t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),3000);}

// ── INIT ────────────────────────────────────────────────────────
load();
