/* Коэффициенты: IQ (вопросы с вариантами), EQ/SQ/AQ (шкалы 1–10, ответ по умолчанию 5) */
'use strict';
const IQ_QS=[
 {q:'Что не так в последовательности: 2, 3, 5, 9, 17, 33?',o:['Ошибка в 9','Все верно — разность удваивается начиная с 2','Должно быть 31 вместо 33','Последовательность не продолжаема'],a:1,e:'Разности: 1,2,4,8,16 — удваиваются, значит 9+16=25? Нет: 9+8=17, 17+16=33. Всё верно — ловушка в формулировке вопроса, а не в числах.'},
 {q:'Часы показывают 3:15. Какой угол между стрелками?',o:['0°','7,5°','15°','30°'],a:1,e:'Часовая прошла 3ч15м = 97,5°, минутная = 90°. Разница 7,5°.'},
 {q:'Если все A — это B, а некоторые B — это C, то обязательно ли некоторые A — это C?',o:['Да','Нет','Только если A = B','Недостаточно данных, но обычно да'],a:1,e:'«Некоторые B — это C» может не касаться множества A вовсе.'},
 {q:'У фермера 17 овец. Все, кроме 9, убежали. Сколько осталось?',o:['8','9','17','0'],a:1,e:'«Все, кроме 9» — значит 9 никуда не делись.'},
 {q:'Что тяжелее: килограмм железа на Луне или килограмм пуха на Земле?',o:['Железо','Пух','Одинаково по массе','Нельзя сравнить'],a:2,e:'Масса равна 1 кг в обоих случаях — сравниваем массу, а не вес.'},
 {q:'Продолжите: 1, 11, 21, 1211, 111221, ?',o:['312211','122112','112211','221121'],a:0,e:'«Посмотри и скажи»: одна 1, две 1, одна 2 и две 1… далее три 1, две 2, одна 1 = 312211.'},
 {q:'Сколько раз за сутки часовая и минутная стрелки совпадают?',o:['22','23','24','25'],a:0,e:'Стрелки совпадают каждые 12/11 часа: за 24 часа это происходит 22 раза.'},
 {q:'В корзине 5 красных и 4 синих шара. Сколько нужно достать не глядя, чтобы гарантированно получить пару одного цвета?',o:['3','5','6','9'],a:0,e:'Три вытяжки гарантированно дадут два шара одного из двух цветов (принцип Дирихле).'},
];
const SCALE_SETS={
 EQ:{title:'EQ — эмоциональный интеллект',qs:[
  'Я замечаю, что чувствую, ещё до того, как эмоция разгорается.','Мне легко понять, что чувствует собеседник, по тону и мимике.',
  'Я умею успокаивать себя без чужой помощи.','Я замечаю, когда моё настроение влияет на мои решения.',
  'Меня искренне интересуют переживания других людей.','Я умею говорить о сложных чувствах прямо и спокойно.',
  'Критика не выбивает меня из колеи надолго.','Я поддерживаю людей так, как им нужно, а не как удобно мне.'],rev:[7]},
 SQ:{title:'SQ — системное мышление',qs:[
  'Мне интересно, как устроены механизмы и системы вокруг.','Я легко замечаю закономерности в числах и датах.',
  'Собирая что-то, я сначала изучаю схему или инструкцию.','Меня увлекают классификации и структуры.',
  'Я замечаю мелкие отклонения в системах, которые знаю.','Мне проще думать схемами и графиками, чем словами.',
  'Я легко разбираюсь в новых правилах и механиках.','Если система не работает, мне важно найти точную причину.'],rev:[]},
 AQ:{title:'AQ — черты аутичного спектра',qs:[
  'Мне проще заниматься делами в одиночку, чем в компании.','В шумных местах я быстро устаю.',
  'Я замечаю детали, которые другие пропускают.','Маленькие изменения в привычках меня напрягают.',
  'Мне трудно улавливать намёки без прямых слов.','Я могу долго говорить о теме, которая меня увлекла.',
  'Мелочи вроде ярлыков и бирок меня отвлекают.','Социальные правила кажутся мне странными и непоследовательными.'],rev:[]},
};
const CO_KEY='yi_coeffs';

function initCoeff(){
  const wrap=document.getElementById('coeffApp'); if(!wrap) return;
  let stage=0; // 0..7 IQ, 8..15 EQ, 16..23 SQ, 24..31 AQ
  const state={iq:0,iqOk:0,iqWrong:[],eq:Array(8).fill(5),sq:Array(8).fill(5),aq:Array(8).fill(5)};
  const saved=JSON.parse(localStorage.getItem(CO_KEY)||'null');
  if(saved) state.saved=saved;
  const qwrap=document.getElementById('qwrap');
  function render(){
    if(stage<IQ_QS.length){
      const it=IQ_QS[stage];
      qwrap.innerHTML=`<div class="qnum">IQ · вопрос ${stage+1} из 8</div><div class="qtext">${it.q}</div><div class="answers" id="opts"></div>`;
      const box=qwrap.querySelector('#opts');
      it.o.forEach((o,i)=>{const b=document.createElement('button');b.className='ans';b.textContent=o;b.onclick=()=>{if(i===it.a)state.iqOk++;else state.iqWrong.push({q:it.q,e:it.e});stage++;render();};box.appendChild(b);});
    } else {
      const order=['EQ','SQ','AQ']; const key=order[Math.floor((stage-IQ_QS.length)/8)];
      const j=(stage-IQ_QS.length)%8;
      if(j===0) qwrap.innerHTML=`<h2>${SCALE_SETS[key].title}</h2><p class="muted">Оценивай, насколько согласен. Если не думал — оставь 5: это считается честным ответом по умолчанию.</p><div class="slider-row"><label id="lbl"></label><input type="range" min="1" max="10" value="5" id="rng"><div class="scale-nums"><span>1 · не согласен</span><span>5 · нейтрально</span><span>10 · полностью согласен</span></div></div><div class="qnav"><button class="btn" id="next">Дальше</button></div>`;
      const rng=qwrap.querySelector('#rng'),lbl=qwrap.querySelector('#lbl');
      const val=state[key.toLowerCase()][j]; rng.value=val; lbl.textContent=SCALE_SETS[key].qs[j]+` (${val})`;
      rng.oninput=()=>{state[key.toLowerCase()][j]=+rng.value;lbl.textContent=SCALE_SETS[key].qs[j]+` (${rng.value})`;};
      qwrap.querySelector('#next').onclick=()=>{stage++;render();};
    }
    document.getElementById('progBar').style.width=(stage/32*100)+'%';
    if(stage>=32) finish();
  }
  function finish(){
    const eq=norm(state.eq,SCALE_SETS.EQ.rev),sq=norm(state.sq,[]),aq=norm(state.aq,[]);
    const iq=90+state.iqOk*7+Math.max(0,8-state.iqOk-4)*2; // 90..146 с поправкой за сложность
    const res={iq,eq,sq,aq,ts:Date.now()};
    localStorage.setItem(CO_KEY,JSON.stringify(res));
    SFX.fanfare&&SFX.fanfare();
    qwrap.innerHTML=`<div class="type-hero"><div class="code">Готово!</div><p>Результаты сохранены — они появятся в профиле на странице «Результат».</p><br><a class="btn" href="result.html">Посмотреть всё вместе</a></div>`;
  }
  function norm(arr,rev){ // rev: индексы с обратной шкалой
    let sum=0; arr.forEach((v,i)=>{const w=(rev.includes(i))?(11-v):v; sum+=w-5.5;});
    return Math.round(50+sum/(arr.length*4.5)*50);
  }
  render();
}
document.addEventListener('DOMContentLoaded',initCoeff);
