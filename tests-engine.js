"use strict";

/* Универсальный движок для шкальных тестов: 20 утверждений, шкала 1–10 */
function makeScaleTest(cfg) {
  return {
    idx: 0,
    answers: [],
    start: function () {
      this.idx = 0;
      this.answers = [];
      this.renderQuestion();
    },
    renderIntro: function () {
      var box = document.getElementById(cfg.boxId);
      var saved = Storage.load(cfg.key);
      var savedHtml = "";
      if (saved) savedHtml = '<p class="muted">Прошлый результат: ' + saved.percent + "% (" + saved.level + ")</p>";
      box.innerHTML = '<div class="result-card"><h3>' + cfg.title + "</h3>" +
        "<p>" + cfg.intro + "</p>" + savedHtml +
        '<button class="primary-btn" type="button" id="' + cfg.key + '-start">Начать тест</button></div>';
      document.getElementById(cfg.key + "-start").addEventListener("click", this.start.bind(this));
    },
    renderQuestion: function () {
      var box = document.getElementById(cfg.boxId);
      var text = cfg.questions[this.idx];
      var scale = "";
      for (var i = 1; i <= 10; i++) {
        scale += '<button class="scale-btn" type="button" data-v="' + i + '">' + i + "</button>";
      }
      box.innerHTML =
        '<div class="progress-wrap"><div class="progress-bar" style="width:' +
        (this.idx / cfg.questions.length * 100) + '%"></div></div>' +
        '<div class="question-block"><div class="q-number">Утверждение ' + (this.idx + 1) + " из " + cfg.questions.length +
        '</div><div class="q-text">' + text + "</div>" +
        '<div class="scale-row">' + scale + "</div>" +
        '<p class="muted" style="margin-top:8px">1 — совершенно не про меня · 10 — абсолютно про меня</p></div>';
      var self = this;
      var btns = box.querySelectorAll(".scale-btn");
      for (var j = 0; j < btns.length; j++) {
        btns[j].addEventListener("click", function (ev) {
          self.answer(parseInt(ev.currentTarget.getAttribute("data-v"), 10));
        });
      }
    },
    answer: function (v) {
      this.answers.push(v);
      Sounds.click();
      var self = this;
      this.idx++;
      if (this.idx >= cfg.questions.length) this.finish();
      else this.renderQuestion();
    },
    finish: function () {
      Sounds.finish();
      var sum = 0;
      for (var i = 0; i < this.answers.length; i++) sum += this.answers[i];
      var percent = Math.round(sum / (cfg.questions.length * 10) * 100);
      var level = percent >= 80 ? "Высокий" : percent >= 60 ? "Выше среднего" : percent >= 40 ? "Средний" : percent >= 20 ? "Ниже среднего" : "Низкий";
      Storage.save(cfg.key, { percent: percent, level: level, date: Date.now() });
      var box = document.getElementById(cfg.boxId);
      box.innerHTML = '<div class="result-card"><h3>Результат: ' + percent + "%</h3>" +
        '<div class="score-big" style="color:' + cfg.color + '">' + level + "</div>" +
        "<p>" + cfg.interpret(percent) + "</p>" +
        '<div class="bars"><div class="bar-row"><div class="bar-label"><span>Твой уровень</span><span>' + percent + "%</span></div>" +
        '<div class="bar-track"><div class="bar-fill" style="width:' + percent + '%;background:linear-gradient(90deg,' + cfg.color + ',#00cec9)"></div></div></div></div></div>';
      Home.renderResults();
      restartButton(cfg.boxId, this.start.bind(this));
    }
  };
}
