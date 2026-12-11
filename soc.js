/* Упрощённая классификация: Альфа/Бета/Гамма/Дельта/Омега/Сигма */
'use strict';
const SOC={
 alpha:{name:'Альфа',color:'#2f80ed',tag:'Лидер пирамиды',
  d:'Прирождённый лидер, харизматичный, амбициозный, уверенный в себе, склонный брать на себя ответственность и вести за собой других. Часто ассоциируется с напористым характером и стремлением к доминированию.'},
 beta:{name:'Бета',color:'#17c3a2',tag:'Правая рука',
  d:'Более спокойный и приземлённый тип, ценящий личные отношения выше карьерных амбиций. Беты часто выступают как надёжные исполнители, умелые организаторы, которые помогают воплощать идеи альф в жизнь. Они эмпатичны, умеют выстраивать глубокие связи, но реже стремятся к лидерству.'},
 gamma:{name:'Гамма',color:'#f2a33c',tag:'Исполнитель',
  d:'В разных трактовках — либо идеальный исполнитель, надёжный и стабильный человек, который отлично справляется с чёткими задачами, либо, наоборот, безынициативный, не стремящийся к лидерству. Мнения о гаммах противоречивы: одни видят в них надёжных хранителей традиций, другие — людей, не стремящихся к развитию.'},
 delta:{name:'Дельта',color:'#54b435',tag:'Баланс',
  d:'Уравновешенный, практичный человек, который ценит внутренний комфорт, гармонию и стабильность. Дельты не стремятся к власти или грандиозным целям, но отличаются трудолюбием, умением налаживать контакты и поддерживать баланс между работой и личной жизнью.'},
 omega:{name:'Омега',color:'#e2574c',tag:'Вне погони за статусом',
  d:'В популярной культуре часто изображается как человек, избегающий ответственности, боящийся перемен. Однако в некоторых интерпретациях омега — это интроверт с богатым внутренним миром, который просто не нуждается в одобрении окружающих и занимается тем, что ему действительно интересно.'},
 sigma:{name:'Сигма',color:'#5b4bd4',tag:'Самый сильный по характеру — вне иерархии',
  d:'Самодостаточный, независимый, не стремящийся к социальной иерархии и не играющий по общепринятым правилам. Сигмы часто воспринимаются как загадочные одиночки, которые не привязываются к людям ради статуса, а выбирают общение по интересам. Сигма похожа на альфу по силе характера, но интровертна и предпочитает быть вне пирамиды — по собственному выбору.'},
};
const SOC_QS=[ // 30 вопросов, по 5 на тип; s=1 → согласие поддерживает тип
 {t:'Мне легко взять на себя ответственность за группу и вести её к цели.',y:'alpha',s:1},
 {t:'Я уверен в себе даже в незнакомой обстановке.',y:'alpha',s:1},
 {t:'Люди естественно следуют за мной, когда я предлагаю план.',y:'alpha',s:1},
 {t:'Я люблю соревноваться и быть первым.',y:'alpha',s:1},
 {t:'Я охотно занимаю позицию первого лица в любом деле.',y:'alpha',s:1},
 {t:'Для меня отношения с близкими важнее карьеры.',y:'beta',s:1},
 {t:'Я надёжный исполнитель: если пообещал — сделаю.',y:'beta',s:1},
 {t:'Я умею поддержать чужую идею и помочь её воплотить.',y:'beta',s:1},
 {t:'Мне комфортнее быть верным соратником, чем первым номером.',y:'beta',s:1},
 {t:'Я глубоко привязываюсь к немногим людям и дорожу этим.',y:'beta',s:1},
 {t:'Мне комфортнее работать по чётким задачам с понятным результатом.',y:'gamma',s:1},
 {t:'Я стабильный и предсказуемый человек.',y:'gamma',s:1},
 {t:'Я предпочитаю держаться проверенных способов.',y:'gamma',s:1},
 {t:'Инициатива чаще напрягает меня, чем вдохновляет.',y:'gamma',s:1},
 {t:'Я не гонюсь за переменами и новыми ролями.',y:'gamma',s:1},
 {t:'Для меня важны внутренний комфорт и спокойный ритм жизни.',y:'delta',s:1},
 {t:'Я умею балансировать между работой и личной жизнью.',y:'delta',s:1},
 {t:'Я трудолюбив, но не стремлюсь к власти и грандиозным целям.',y:'delta',s:1},
 {t:'Мне легко налаживать контакты без стремления главенствовать.',y:'delta',s:1},
 {t:'Гармония в окружении для меня важнее победы в конфликте.',y:'delta',s:1},
 {t:'Я не нуждаюсь в одобрении окружающих.',y:'omega',s:1},
 {t:'Я погружён в свои интересы глубже, чем в социальную жизнь.',y:'omega',s:1},
 {t:'Перемены скорее тревожат меня, чем вдохновляют.',y:'omega',s:1},
 {t:'Я избегаю ответственности там, где можно обойтись без неё.',y:'omega',s:1},
 {t:'Мой внутренний мир богаче того, что я показываю людям.',y:'omega',s:1},
 {t:'Я самодостаточен и свободен в выборе окружения.',y:'sigma',s:1},
 {t:'Я не играю по общепринятым правилам, если считаю их условностью.',y:'sigma',s:1},
 {t:'Меня называют загадочным одиночкой — и это близко к правде.',y:'sigma',s:1},
 {t:'Я способен на многое, но делаю это вне иерархий и статусов.',y:'sigma',s:1},
 {t:'Общение для меня — выбор по интересам, а не по полезности.',y:'sigma',s:1},
];
const SOC_KEY='yi_soc_answers';

function initSoc(){
  const app=document.getElementById('socApp'); if(!app) return;
  let ans=JSON.parse(localStorage.getItem(SOC_KEY)||'null');
  if(!Array.isArray(ans)||ans.length!==SOC_QS.length) ans=SOC_QS.map(()=>null);
  let idx=Math.max(0,ans.findIndex(a=>a==null));
  const qtext=document.getElementById('qtext'),qnum=document.getElementById('qnum');
  const answersEl=document.getElementById('answers'),prog=document.getElementById('progBar');
  function render(){
    qnum.textContent=`Вопрос ${idx+1} из ${SOC_QS.length}`;
    qtext.textContent=SOC_QS[idx].t;
    answersEl.innerHTML='';
    const vals=[1,3,5,7,10],labels=['Совершенно нет','Скорее нет','Нейтрально','Скорее да','Полностью да'];
    labels.forEach((lbl,i)=>{const b=document.createElement('button');b.className='ans';b.textContent=lbl;
      if(ans[idx]===vals[i])b.classList.add('sel');
      b.onclick=()=>pick(vals[i]);answersEl.appendChild(b);});
    prog.style.width=((idx+1)/SOC_QS.length*100)+'%';
  }
  function pick(v){
    ans[idx]=v; localStorage.setItem(SOC_KEY,JSON.stringify(ans));
    SFX.click&&SFX.click();
    if(idx<SOC_QS.length-1){idx++;render();}else{SFX.fanfare&&SFX.fanfare();showResult();}
  }
  function showResult(){
    const acc={}; for(const k in SOC) acc[k]=0;
    SOC_QS.forEach((q,i)=>{ if(ans[i]!=null) acc[q.y]+=(ans[i]-5.5)*q.s; });
    let top='alpha',best=-1e9;
    for(const k in acc){ if(acc[k]>best){best=acc[k];top=k;} }
    const pcts={};
    for(const k in acc) pcts[k]=Math.max(0,Math.min(100,Math.round(50+acc[k]/(4.5*5)*50)));
    localStorage.setItem('yi_soc_result',JSON.stringify({top,pcts}));
    const T=SOC[top];
    document.getElementById('socResult').innerHTML=`
      <div class="hero-soc" style="background:linear-gradient(135deg,${T.color},#111827)">
        <div class="code" style="font-size:2.4rem;font-weight:800">${T.name}</div>
        <p class="muted" style="color:rgba(255,255,255,.85)">${T.tag}</p>
        <p style="margin-top:10px;max-width:560px;margin-inline:auto">${T.d}</p>
      </div>
      <div class="card"><h3>Твой расклад по всем типам</h3><div class="pct-list">
        ${Object.keys(SOC).map(k=>`<div class="bar-row"><span style="color:${SOC[k].color}">${SOC[k].name}</span><span>${pcts[k]}%</span></div><div class="bar"><i style="width:${pcts[k]}%;background:${SOC[k].color}"></i></div>`).join('')}
      </div></div>
      <div class="disclaimer small">Помни: это развлекательная классификация, а не научный диагноз. Один тест не определяет, кто ты — характеры сложнее шести ярлыков.</div>
      <div class="qnav"><button class="btn ghost" id="again">Пройти заново</button></div>`;
    document.getElementById('socQuiz').hidden=true;
    document.getElementById('again').onclick=()=>{ans=SOC_QS.map(()=>null);localStorage.setItem(SOC_KEY,'[]');document.getElementById('socResult').innerHTML='';document.getElementById('socQuiz').hidden=false;idx=0;render();};
  }
  if(ans.every(a=>a!=null)) showResult(); else render();
}
document.addEventListener('DOMContentLoaded',initSoc);
