/* ===== Your-Identity — тесты коэффициентов IQ / EQ / SQ / AQ ===== */
"use strict";

const TESTS = {
IQ:{title:'IQ — логика', kind:'mc', color:'#7c6cf5', questions:[
  {q:'Продолжи последовательность: 2, 3, 5, 9, 17, ?', opts:['34','33','31','26'], a:1},
  {q:'Продолжи последовательность: 1, 4, 9, 16, 25, ?', opts:['30','35','36','49'], a:2},
  {q:'Продолжи последовательность: 4, 9, 25, 49, ?', opts:['64','81','121','144'], a:2},
  {q:'Какое число здесь лишнее?', opts:['27','64','100','125'], a:2},
  {q:'Продолжи последовательность: 2, 3, 5, 7, 11, ?', opts:['12','13','14','15'], a:1},
  {q:'Продолжи буквенный ряд: О, Д, Т, Ч, П, Ш, ?', opts:['С','В','Д','Н'], a:0},
  {q:'Продолжи буквенный ряд: А, Г, Ё, И, Л, ?', opts:['Н','О','П','М'], a:1},
  {q:'Все розы — цветы. Некоторые цветы быстро увядают. Следует ли отсюда, что некоторые розы быстро увядают?', opts:['Да, следует','Нет, не следует','Да, если розы садовые','Да, но только летом'], a:1},
  {q:'У Пети конфет на 6 больше, чем у Маши, а у Маши их вдвое меньше, чем у Пети. Сколько конфет у Пети?', opts:['6','9','12','18'], a:2},
  {q:'Куб со стороной 4 см покрасили снаружи и разрезали на кубики 1×1×1. Сколько кубиков не имеют окрашенных граней?', opts:['4','8','16','24'], a:1},
  {q:'Сколько раз за сутки часовая и минутная стрелки совпадают?', opts:['12','22','24','11'], a:1},
  {q:'Килограмм относится к грамму, как километр к…', opts:['сантиметру','метру','миллиметру','дециметру'], a:1},
  {q:'В комнате четыре угла, в каждом сидит по кошке, напротив каждой кошки — ровно три кошки. Сколько всего кошек в комнате?', opts:['4','8','12','16'], a:0},
  {q:'Некоторые менеджеры — программисты. Все программисты знают Python. Следует ли отсюда, что некоторые менеджеры знают Python?', opts:['Да, следует','Нет, не следует','Только если менеджеры учили Python','Из условия неясно'], a:0}
]},
EQ:{title:'EQ — эмоции', kind:'scale', color:'#e8739a', questions:[
  'Я замечаю, что чувствует собеседник, ещё до того, как он скажет об этом.',
  'Когда друг расстроен, я умею выслушать, не пытаясь сразу «починить» его.',
  'Я могу назвать свои эмоции словами и понимаю, откуда они взялись.',
  'Критика сначала задевает меня, но я быстро перехожу к её сути.',
  'В ссоре я пытаюсь понять позицию другого, даже если не согласен с ней.',
  'Я умею сдерживаться, когда злюсь, и не говорю лишнего.',
  'Мне легко почувствовать атмосферу компании и подстроиться под неё.',
  'Я не считаю свои эмоции слабостью и не прячу их постоянно.',
  'Я замечаю у себя раздражение раньше, чем успеваю сорваться.',
  'После резкого разговора я жду, пока эмоции остынут, прежде чем отвечать.',
  'Я умею отделять плохой день от мысли «я плохой».',
  'Когда критикую, я выбираю слова так, чтобы не задеть напрасно.',
  'Я замечаю, когда моё настроение начинает влиять на окружающих.',
  'Мне несложно признать ошибку и извиниться первым.'
]},
SQ:{title:'SQ — социальность', kind:'scale', color:'#4ecdc4', questions:[
  'Мне легко заводить разговор с незнакомыми людьми.',
  'В компании я обычно взаимодействую с людьми, а не сижу в углу с телефоном.',
  'Я поддерживаю отношения со многими людьми и слежу за их жизнью.',
  'Меня часто просят организовать встречу или мероприятие.',
  'Мне комфортно выступать перед аудиторией.',
  'Я легко нахожу общий язык с людьми очень разных типов.',
  'В командной работе я часто беру на себя коммуникацию.',
  'У меня есть несколько близких людей, с которыми я регулярно общаюсь.',
  'Я часто знакомлю людей друг с другом и знаю, кому с кем будет интересно.',
  'Я помню дни рождения и важные мелочи о близких.',
  'В паузе в разговоре я обычно беру слово первым.',
  'Я умею вести переговоры и находить компромисс, когда стороны упёрлись.',
  'Я отвечаю на сообщения быстро и не пропадаю из переписки надолго.',
  'Мне легко попросить о помощи и не чувствовать себя неловко.'
]},
AQ:{title:'AQ — адаптивность', kind:'scale', color:'#f2a65a', questions:[
  'Резкие изменения планов не выбивают меня из колеи.',
  'Я быстро осваиваюсь в новых местах и обстановках.',
  'Неудача для меня — сигнал попробовать иначе, а не повод остановиться.',
  'Я спокойно отношусь к неопределённости и неспешности решений.',
  'Мне легко учиться новому, даже если поначалу получается плохо.',
  'В кризисной ситуации я сохраняю ясную голову.',
  'Я быстро привыкаю к новым правилам и условиям.',
  'Перемены для меня — скорее возможность, чем угроза.',
  'Переезд или смена обстановки даются мне легче, чем большинству.',
  'Я меняю своё мнение под весом новых фактов, даже если это неприятно.',
  'Когда привычный способ не работает, я быстро нахожу обходной путь.',
  'Неопределённые планы на завтра меня скорее подстёгивают, чем пугают.',
  'Я спокойно отношусь к тому, что техника и правила вокруг меня меняются.',
  'После серьёзного провала я возвращаюсь к делам в течение пары дней.'
]}
};

const TIER_TEXT = {
IQ:[['До 40','Логика отдыхает — но это легко исправить: головоломки, задачи и судоку тренируют её как спортзал мышцы.'],
    ['40–70','Средний уровень: базовые закономерности ты видишь, а вот нестандартные задачи иногда подлавливают.'],
    ['70–100','Сильный результат: ты быстро улавливаешь закономерности и не даёшь себя запутать.']],
EQ:[['До 40','Эмоции пока не самый твой язык — и это нормально. Начни с малого: замечай и называй свои чувства.'],
    ['40–70','Ты чувствуешь настроение людей, но иногда эмоции захватывают раньше, чем ты успеваешь их разобрать.'],
    ['70–100','Высокий EQ: ты тонко считываешь чувства — свои и чужие. Это суперсила, только не забывай про свои границы.']],
SQ:[['До 40','Тебе комфортнее в узком кругу или наедине с собой. Это не минус — просто твоя энергия экономится иначе.'],
    ['40–70','Ты социальный гибкий: в компании дружелюбен, но без людей тоже спокойно.'],
    ['70–100','Социальная батарейка: общение тебя заряжает, а люди тянутся к тебе. Только следи за перегрузками.']],
AQ:[['До 40','Перемены и неопределённость даются тяжело. Маленькие регулярные «выходы из зоны комфорта» сильно помогают.'],
    ['40–70','Ты адаптируешься нормально, но сильные резкие изменения требуют времени на раскачку.'],
    ['70–100','Высокая адаптивность: кризисы не ломают тебя, а условия меняются быстрее, чем ты успеваешь заскучать.']]
};

const KEY = 'yi_coeffs';
let test = null, idx = 0, answers = [], chosen = null;

function loadHistory(){
  try{ return JSON.parse(localStorage.getItem(KEY) || '{}'); }
  catch(e){ return {}; }
}

function startTest(name){
  test = name; idx = 0; answers = []; chosen = null;
  document.getElementById('cards').classList.add('hidden');
  document.getElementById('intro').classList.add('hidden');
  document.getElementById('cresult').classList.add('hidden');
  document.getElementById('quiz').classList.remove('hidden');
  document.getElementById('ctitle').textContent = TESTS[name].title;
  showCQ();
}

function showCQ(){
  const t = TESTS[test];
  const item = t.questions[idx];
  document.getElementById('cq').textContent = 'Вопрос ' + (idx+1) + ' из ' + t.questions.length;
  document.getElementById('cbar').style.width = (idx/t.questions.length*100)+'%';
  document.getElementById('cqtext').textContent = t.kind === 'mc' ? item.q : item;
  const body = document.getElementById('cbody');
  const hint = document.getElementById('chint');
  if(t.kind === 'mc'){
    hint.textContent = 'Выбери один вариант';
    body.innerHTML = '<div class="opts">' + item.opts.map((o,i)=>
      '<button class="opt' + (answers[idx]===i?' sel':'') + '" onclick="pickMc('+i+')">'+o+'</button>').join('') + '</div>';
  } else {
    hint.textContent = 'Шкала: 1 — «совсем не про меня», 10 — «точно про меня»';
    const v = answers[idx] !== undefined ? answers[idx] : 5;
    answers[idx] = v; /* шкала считается отвеченной по умолчанию */
    body.innerHTML = '<div class="scale"><div class="scale-val" id="cval">'+v+'</div>' +
      '<input type="range" id="crange" min="1" max="10" step="1" value="'+v+'">' +
      '<div class="scale-marks" style="margin-top:10px"><span>1</span><span>10</span></div></div>';
    const r = document.getElementById('crange');
    r.style.setProperty('--fill', ((v-1)/9*100)+'%');
    r.addEventListener('input', e=>{
      const val = +e.target.value;
      document.getElementById('cval').textContent = val;
      e.target.style.setProperty('--fill', ((val-1)/9*100)+'%');
      answers[idx] = val;
    });
  }
  document.getElementById('cprev').disabled = idx === 0;
  const btn = document.getElementById('cnext');
  btn.disabled = answers[idx] === undefined;
  btn.textContent = idx === t.questions.length-1 ? 'Показать результат ✦' : 'Дальше →';
  const card = document.querySelector('#quiz .q-card');
  card.style.animation = 'none'; void card.offsetWidth; card.style.animation = '';
}

function pickMc(i){
  answers[idx] = i;
  if(window.SFX) SFX.pick();
  document.querySelectorAll('.opt').forEach((el,j)=>el.classList.toggle('sel', j===i));
  document.getElementById('cnext').disabled = false;
}

document.addEventListener('DOMContentLoaded', ()=>{
  document.getElementById('cnext').addEventListener('click', ()=>{
    if(answers[idx] === undefined) return;
    if(window.SFX) SFX.next();
    if(idx < TESTS[test].questions.length-1){ idx++; showCQ(); }
    else finishC();
  });
  document.getElementById('cprev').addEventListener('click', ()=>{
    if(idx === 0) return;
    if(window.SFX) SFX.next();
    idx--; showCQ();
  });
  const h = loadHistory();
  Object.keys(TIER_TEXT).forEach(k=>{
    if(h[k] !== undefined){
      const el = document.getElementById('last-'+k);
      if(el) el.textContent = 'Последний результат: ' + h[k] + '/100';
    }
  });
});

function finishC(){
  const t = TESTS[test];
  let score = 0;
  if(t.kind === 'mc'){
    score = Math.round(answers.filter((a,i)=>a === t.questions[i].a).length / t.questions.length * 100);
  } else {
    score = Math.round(answers.reduce((s,v)=>s+v,0) / (t.questions.length*10) * 100);
  }
  document.getElementById('quiz').classList.add('hidden');
  document.getElementById('cresult').classList.remove('hidden');
  document.getElementById('cr-title').textContent = 'Твой ' + test + ': оценка навыка';
  const tier = score < 40 ? 0 : score <= 70 ? 1 : 2;
  document.getElementById('cr-text').textContent = TIER_TEXT[test][tier][1];
  const fg = document.getElementById('ring-fg');
  fg.style.strokeDashoffset = 339;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    fg.style.strokeDashoffset = 339 * (1 - score/100);
  }));
  // счётчик
  let shown = 0;
  const timer = setInterval(()=>{
    shown += Math.max(1, Math.round(score/40));
    if(shown >= score){ shown = score; clearInterval(timer); }
    document.getElementById('cnum').textContent = shown;
  }, 30);
  const h = loadHistory();
  h[test] = score;
  localStorage.setItem(KEY, JSON.stringify(h));
  const el = document.getElementById('last-'+test);
  if(el) el.textContent = 'Последний результат: ' + score + '/100';
}

function backToCards(){
  document.getElementById('cresult').classList.add('hidden');
  document.getElementById('quiz').classList.add('hidden');
  document.getElementById('intro').classList.remove('hidden');
  document.getElementById('cards').classList.remove('hidden');
}
