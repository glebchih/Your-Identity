'use strict';
/* Главный скрипт: движок тестов, вкладки, звуки, PWA, ассистент. */
const TestRegistry = window.TestRegistry; // уже объявлен в utils.js

function el(tag, cls, html){
  const e = document.createElement(tag);
  if(cls) e.className = cls;
  if(html !== undefined) e.innerHTML = html;
  return e;
}

function setAccent(color){
  if(color) document.documentElement.style.setProperty('--accent', color);
}

function activateTab(id){
  document.querySelectorAll('.tab').forEach(function(t){
    t.classList.toggle('active', t.dataset.tab === id);
  });
  document.querySelectorAll('.tab-page').forEach(function(p){
    p.classList.toggle('active', p.id === 'tab-' + id);
  });
  Sound.click();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function mountTest(def){
  const mount = document.querySelector('[data-test="' + def.id + '"]');
  if(!mount) return;
  mount.innerHTML = '';

  const card = el('div', 'card');
  card.appendChild(el('h2', null, def.title));
  card.appendChild(el('p', 'muted', def.desc));

  const progress = el('div', 'progress');
  const fill = el('div', 'progress-fill');
  progress.appendChild(fill);

  const counter = el('div', 'muted q-count');
  const qbody = el('div', 'q-body');
  const nav = el('div', 'q-nav');
  const prevBtn = el('button', 'btn', '← Назад');
  const nextBtn = el('button', 'btn btn-primary', 'Далее →');
  nav.appendChild(prevBtn);
  nav.appendChild(nextBtn);

  const live = def.live ? el('div', 'live-pred') : null;
  const resultBox = el('div', 'result');

  card.appendChild(progress);
  card.appendChild(counter);
  card.appendChild(qbody);
  if(live) card.appendChild(live);
  card.appendChild(nav);
  card.appendChild(resultBox);
  mount.appendChild(card);

  const answers = new Array(def.questions.length).fill(null);
  let idx = 0;

  function updateLive(){
    if(!live) return;
    live.innerHTML = def.predict(answers);
  }

  function markChosen(){
    if(answers[idx] === null) return;
    if(def.mode === 'correct'){
      const opts = qbody.querySelectorAll('.option');
      if(opts[answers[idx]]) opts[answers[idx]].classList.add('chosen');
    } else {
      const btns = qbody.querySelectorAll('.scale-btn');
      if(btns[answers[idx] - 1]) btns[answers[idx] - 1].classList.add('chosen');
    }
  }

  function renderQuestion(){
    const q = def.questions[idx];
    qbody.innerHTML = '';
    counter.textContent = 'Вопрос ' + (idx + 1) + ' из ' + def.questions.length;
    fill.style.width = Math.round(idx / def.questions.length * 100) + '%';

    if(def.mode === 'two-pole'){
      qbody.appendChild(el('div', 'q-text', utils.esc(idx + 1) + '. ' + utils.esc(q.a)));
      const scale = el('div', 'scale');
      for(let v = 1; v <= 10; v++){
        const s = el('button', 'scale-btn', String(v));
        s.addEventListener('click', function(){
          Sound.click();
          answers[idx] = v;
          Array.prototype.forEach.call(scale.children, function(c){ c.classList.remove('chosen'); });
          s.classList.add('chosen');
          fill.style.width = Math.round((idx + 1) / def.questions.length * 100) + '%';
          updateLive();
          setTimeout(function(){
            if(idx < def.questions.length - 1){ idx++; renderQuestion(); }
          }, 260);
        });
        scale.appendChild(s);
      }
      qbody.appendChild(scale);
      qbody.appendChild(el('div', 'scale-hint',
        '<span>1 — «' + utils.esc(q.a) + '»</span><span>10 — «' + utils.esc(q.b) + '»</span>'));
      qbody.appendChild(el('p', 'pole', 'Левое утверждение: «' + utils.esc(q.a) + '»'));
      qbody.appendChild(el('p', 'pole pole-b', 'Правое: «' + utils.esc(q.b) + '»'));
    } else if(def.mode === 'agree'){
      qbody.appendChild(el('div', 'q-text', utils.esc(idx + 1) + '. ' + utils.esc(q.q)));
      const scale = el('div', 'scale');
      for(let v = 1; v <= 10; v++){
        const s = el('button', 'scale-btn', String(v));
        s.addEventListener('click', function(){
          Sound.click();
          answers[idx] = v;
          Array.prototype.forEach.call(scale.children, function(c){ c.classList.remove('chosen'); });
          s.classList.add('chosen');
          fill.style.width = Math.round((idx + 1) / def.questions.length * 100) + '%';
          setTimeout(function(){
            if(idx < def.questions.length - 1){ idx++; renderQuestion(); }
          }, 260);
        });
        scale.appendChild(s);
      }
      qbody.appendChild(scale);
      qbody.appendChild(el('div', 'scale-hint',
        '<span>1 — совершенно не согласен</span><span>10 — полностью согласен</span>'));
    } else { // correct (IQ)
      qbody.appendChild(el('div', 'q-text', utils.esc(idx + 1) + '. ' + utils.esc(q.q)));
      const opts = el('div', 'options');
      q.options.forEach(function(o, oi){
        const b = el('button', 'option', utils.esc(o));
        b.addEventListener('click', function(){
          Sound.click();
          Array.prototype.forEach.call(opts.children, function(c){ c.classList.remove('chosen'); });
          b.classList.add('chosen');
          answers[idx] = oi;
          const ok = oi === q.correct;
          const old = qbody.querySelector('.feedback');
          if(old) old.remove();
          qbody.appendChild(el('div', ok ? 'feedback ok' : 'feedback bad',
            (ok ? '✅ Верно. ' : '❌ Неверно. ') + (q.why || '')));
          Sound.graded(ok);
        });
        opts.appendChild(b);
      });
      qbody.appendChild(opts);
    }
    markChosen();
  }

  function showResult(){
    fill.style.width = '100%';
    counter.textContent = 'Готово!';
    qbody.innerHTML = '';
    nav.classList.add('hidden');
    resultBox.innerHTML = def.result(answers);
    if(def.afterFinish) def.afterFinish(answers);
    Sound.fanfare();
    const again = el('button', 'btn', '↻ Пройти заново');
    again.addEventListener('click', function(){
      for(let i = 0; i < answers.length; i++) answers[i] = null;
      idx = 0;
      resultBox.innerHTML = '';
      nav.classList.remove('hidden');
      renderQuestion();
      updateLive();
      Sound.click();
    });
    resultBox.appendChild(again);
  }

  nextBtn.addEventListener('click', function(){
    if(answers[idx] === null){
      counter.textContent = 'Сначала выбери ответ — потом «Далее» 🙂';
      return;
    }
    if(idx < def.questions.length - 1){
      idx++;
      renderQuestion();
      updateLive();
    } else {
      showResult();
    }
  });

  prevBtn.addEventListener('click', function(){
    if(idx > 0){
      idx--;
      renderQuestion();
      updateLive();
    }
  });

  renderQuestion();
  updateLive();
}

function initAssistant(){
  const log = document.getElementById('assistant-log');
  const input = document.getElementById('assistant-input');
  const send = document.getElementById('assistant-send');
  function addMsg(text, who){
    const d = el('div', who === 'user' ? 'msg msg-user' : 'msg msg-bot');
    d.textContent = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
  }
  addMsg('Привет! Я офлайн-ассистент Your Identity. Спроси про тесты, типы личности или классификацию альфа/сигма.', 'bot');
  function sendMsg(){
    const t = input.value.trim();
    if(!t) return;
    addMsg(t, 'user');
    input.value = '';
    setTimeout(function(){
      addMsg(Assistant.answerFor(t), 'bot');
      Sound.pop();
    }, 280);
  }
  send.addEventListener('click', sendMsg);
  input.addEventListener('keydown', function(e){
    if(e.key === 'Enter'){ e.preventDefault(); sendMsg(); }
  });
}

document.addEventListener('DOMContentLoaded', function(){
  // вкладки
  document.getElementById('tabs').addEventListener('click', function(e){
    const b = e.target.closest('.tab');
    if(b) activateTab(b.dataset.tab);
  });
  // переходы по ссылкам-кнопкам внутри результатов
  document.addEventListener('click', function(e){
    const b = e.target.closest('[data-open]');
    if(b) activateTab(b.getAttribute('data-open'));
  });
  // под-вкладки классификации
  const sub = document.getElementById('classif-subtabs');
  sub.addEventListener('click', function(e){
    const b = e.target.closest('button[data-sub]');
    if(!b) return;
    sub.querySelectorAll('button').forEach(function(x){ x.classList.toggle('active', x === b); });
    ['classif-test', 'classif-types', 'classif-pyramid'].forEach(function(id){
      document.getElementById(id).classList.toggle('hidden', id !== 'classif-' + b.dataset.sub);
    });
    Sound.click();
  });
  // монтируем все зарегистрированные тесты
  Object.keys(TestRegistry).forEach(function(id){ mountTest(TestRegistry[id]); });
  // пирамида и карточки типов классификации
  renderClassificationExtras();
  // карточки 16 типов MBTI
  const grid = document.getElementById('mbti-types-grid');
  if(grid){
    grid.innerHTML = Object.keys(MBTI_TYPES).map(function(k){
      const t = MBTI_TYPES[k];
      return '<div class="type-card" style="border-color:' + t.color + '">'
        + '<div class="type-head" style="background:' + t.color + '">' + k + ' — «' + t.name + '»</div>'
        + '<div class="type-body"><p>' + t.text + '</p>'
        + '<p><b>Плюсы:</b> ' + t.plus + '. <b>Минусы:</b> ' + t.minus + '.</p>'
        + '<p><b>Где раскрыться:</b> ' + t.jobs + '</p>'
        + '<p class="type-tags">Дуальная пара: ' + DUAL_PAIRS[k] + '</p></div>'
        + '</div>';
    }).join('');
  }
  // ассистент
  initAssistant();
  // звук
  const sbtn = document.getElementById('soundBtn');
  function updateSoundBtn(){ sbtn.textContent = Sound.isEnabled() ? '🔊' : '🔇'; }
  updateSoundBtn();
  sbtn.addEventListener('click', function(){ Sound.toggle(); updateSoundBtn(); });
  // PWA
  if('serviceWorker' in navigator){
    navigator.serviceWorker.register('sw.js').catch(function(){});
  }
});
