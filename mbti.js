"use strict";

/* Тест на тип личности: 48 вопросов, 12 на каждую ось, шкала 1–10 */
var MBTI_QUESTIONS = [
  { t: "Мне легко подойти и заговорить с незнакомым человеком", axis: "EI", pole: "E" },
  { t: "После шумной компании я чувствую опустошённость и хочу побыть один", axis: "EI", pole: "I" },
  { t: "В компании друзей я чаще заводила, чем слушатель", axis: "EI", pole: "E" },
  { t: "Мне комфортно проводить выходные в одиночестве", axis: "EI", pole: "I" },
  { t: "Я легко заговариваю с людьми в очереди или транспорте", axis: "EI", pole: "E" },
  { t: "Много общения утомляет меня сильнее, чем физическая работа", axis: "EI", pole: "I" },
  { t: "На празднике я знаю почти всех и приветствую каждого", axis: "EI", pole: "E" },
  { t: "Я предпочитаю переписку живому разговору", axis: "EI", pole: "I" },
  { t: "Я получаю энергию, когда нахожусь среди людей", axis: "EI", pole: "E" },
  { t: "Мне нужно много времени наедине с собой, чтобы восстановиться", axis: "EI", pole: "I" },
  { t: "Я часто выступаю инициатором знакомства", axis: "EI", pole: "E" },
  { t: "В незнакомой компании я держусь в стороне", axis: "EI", pole: "I" },

  { t: "Я больше доверяю фактам, чем интуиции", axis: "SN", pole: "S" },
  { t: "Я часто ловлю себя на мечтах о будущем", axis: "SN", pole: "N" },
  { t: "Я замечаю мелкие детали вокруг себя", axis: "SN", pole: "S" },
  { t: "Мне интересны теории, символы и скрытые смыслы", axis: "SN", pole: "N" },
  { t: "Я предпочитаю конкретные пошаговые инструкции", axis: "SN", pole: "S" },
  { t: "Я люблю придумывать новые способы делать привычные вещи", axis: "SN", pole: "N" },
  { t: "Я живу настоящим, а не абстрактными идеями", axis: "SN", pole: "S" },
  { t: "Я вижу связи между вещами, которые кажутся несвязанными", axis: "SN", pole: "N" },
  { t: "Практичность для меня важнее оригинальности", axis: "SN", pole: "S" },
  { t: "Мои идеи часто опережают их реализацию", axis: "SN", pole: "N" },
  { t: "Я хорошо запоминаю детали событий", axis: "SN", pole: "S" },
  { t: "Мне скучно обсуждать известное — я ищу новое", axis: "SN", pole: "N" },

  { t: "В споре я опираюсь на логику, а не на чувства", axis: "TF", pole: "T" },
  { t: "Мне важно, чтобы окружающим было хорошо", axis: "TF", pole: "F" },
  { t: "Я могу легко критиковать работу, если она того требует", axis: "TF", pole: "T" },
  { t: "Я сопереживаю героям фильмов и книг", axis: "TF", pole: "F" },
  { t: "Справедливость для меня важнее гармонии в отношениях", axis: "TF", pole: "T" },
  { t: "Я стараюсь не ранить людей даже жёсткой правдой", axis: "TF", pole: "F" },
  { t: "Я быстро принимаю решения головой, а не сердцем", axis: "TF", pole: "T" },
  { t: "Настроение окружающих сильно влияет на меня", axis: "TF", pole: "F" },
  { t: "Эмоции не должны влиять на важные решения", axis: "TF", pole: "T" },
  { t: "Я часто утешаю людей, даже когда не знаю, что сказать", axis: "TF", pole: "F" },
  { t: "Мне проще дать деловой совет, чем сочувствие", axis: "TF", pole: "T" },
  { t: "Я замечаю, когда кому-то грустно, раньше других", axis: "TF", pole: "F" },

  { t: "Я планирую дела заранее и следую плану", axis: "JP", pole: "J" },
  { t: "Мне нравится держать варианты открытыми до последнего", axis: "JP", pole: "P" },
  { t: "Я не откладываю дела на потом", axis: "JP", pole: "J" },
  { t: "Я легко адаптируюсь, когда планы меняются", axis: "JP", pole: "P" },
  { t: "Порядок на столе и в списке дел важен для меня", axis: "JP", pole: "J" },
  { t: "Я делаю всё в последний момент, но успеваю", axis: "JP", pole: "P" },
  { t: "Списки и расписания помогают мне жить", axis: "JP", pole: "J" },
  { t: "Спонтанные приключения радуют меня больше, чем распланированные", axis: "JP", pole: "P" },
  { t: "Я довожу дела до конца, прежде чем начать новое", axis: "JP", pole: "J" },
  { t: "Мне трудно принять решение, когда хочется сохранить гибкость", axis: "JP", pole: "P" },
  { t: "Я предпочитаю, чтобы всё было решено заранее", axis: "JP", pole: "J" },
  { t: "Незакрытые дела напрягают меня меньше, чем скука рутины", axis: "JP", pole: "P" }
];

var MbtiTest = {
  idx: 0,
  answers: [],
  start: function () {
    this.idx = 0;
    this.answers = [];
    this.renderQuestion();
  },
  renderIntro: function () {
    var box = document.getElementById("mbti-box");
    var saved = Storage.load("mbti");
    var savedHtml = saved ? '<p class="muted">Прошлый результат: <b>' + saved.type + "</b> — «" + MBTI_TYPES[saved.type].nick + "»</p>" : "";
    box.innerHTML = '<div class="result-card"><h3>48 вопросов — 4 оси</h3>' +
      "<p>Экстраверсия/Интроверсия, Сенсорика/Интуиция, Логика/Чувства, Суждение/Восприятие. Отвечай честно, предсказание будет уточняться с каждым ответом.</p>" +
      savedHtml + '<button class="primary-btn" type="button" id="mbti-start">Начать тест</button></div>';
    document.getElementById("mbti-start").addEventListener("click", function () { MbtiTest.start(); });
  },
  calc: function () {
    var axisScores = { EI: 0, SN: 0, TF: 0, JP: 0 }; // >0 → первая буква оси
    for (var i = 0; i < this.answers.length; i++) {
      var q = MBTI_QUESTIONS[i];
      var v = this.answers[i] - 5.5;
      /* утверждение измеряет свой полюс: согласие тянет к нему,
         несогласие — к противоположной букве оси */
      axisScores[q.axis] += (q.pole === q.axis[0]) ? v : 0;
    }
    var type = "";
    var percents = {};
    type += axisScores.EI >= 0 ? "E" : "I";
    type += axisScores.SN >= 0 ? "S" : "N";
    type += axisScores.TF >= 0 ? "T" : "F";
    type += axisScores.JP >= 0 ? "J" : "P";
    percents.E = Math.max(0, Math.min(100, Math.round(50 + axisScores.EI / (6 * 4.5) * 50)));
    percents.I = 100 - percents.E;
    percents.S = Math.max(0, Math.min(100, Math.round(50 + axisScores.SN / (6 * 4.5) * 50)));
    percents.N = 100 - percents.S;
    percents.T = Math.max(0, Math.min(100, Math.round(50 + axisScores.TF / (6 * 4.5) * 50)));
    percents.F = 100 - percents.T;
    percents.J = Math.max(0, Math.min(100, Math.round(50 + axisScores.JP / (6 * 4.5) * 50)));
    percents.P = 100 - percents.J;
    return { type: type, percents: percents };
  },
  renderQuestion: function () {
    var box = document.getElementById("mbti-box");
    var q = MBTI_QUESTIONS[this.idx];
    var scale = "";
    for (var i = 1; i <= 10; i++) {
      scale += '<button class="scale-btn" type="button" data-v="' + i + '">' + i + "</button>";
    }
    var predict = "";
    if (this.answers.length >= 8) {
      var cur = this.calc();
      var t = MBTI_TYPES[cur.type];
      predict = '<p class="muted">🔮 Пока похоже на: <b style="color:' + t.color + '">' + cur.type + " — «" + t.nick + "»</b> (предсказание уточняется с каждым ответом)</p>";
    }
    box.innerHTML =
      '<div class="progress-wrap"><div class="progress-bar" style="width:' +
      (this.idx / MBTI_QUESTIONS.length * 100) + '%"></div></div>' +
      '<div class="question-block"><div class="q-number">Вопрос ' + (this.idx + 1) + " из " + MBTI_QUESTIONS.length +
      '</div><div class="q-text">' + q.t + "</div>" +
      '<div class="scale-row">' + scale + "</div>" +
      '<p class="muted" style="margin-top:8px">1 — совершенно не про меня · 10 — абсолютно про меня</p>' + predict + "</div>";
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
    this.idx++;
    if (this.idx >= MBTI_QUESTIONS.length) this.finish();
    else this.renderQuestion();
  },
  finish: function () {
    Sounds.finish();
    var r = this.calc();
    var t = MBTI_TYPES[r.type];
    var dual = DUALS[r.type];
    var dt = MBTI_TYPES[dual];
    Storage.save("mbti", { type: r.type, date: Date.now() });
    var axes = [
      ["Экстраверсия (E) — Интроверсия (I)", r.percents.E, r.percents.I, "#6c5ce7"],
      ["Сенсорика (S) — Интуиция (N)", r.percents.S, r.percents.N, "#00cec9"],
      ["Логика (T) — Чувства (F)", r.percents.T, r.percents.F, "#fd79a8"],
      ["Суждение (J) — Восприятие (P)", r.percents.J, r.percents.P, "#fdcb6e"]
    ];
    var bars = "";
    for (var i = 0; i < axes.length; i++) {
      bars += '<div class="bar-row"><div class="bar-label"><span>' + axes[i][0] + "</span><span>" + axes[i][1] + "% / " + axes[i][2] + "%</span></div>" +
        '<div class="bar-track"><div class="bar-fill" style="width:' + axes[i][1] + '%;background:' + axes[i][3] + '"></div></div></div>';
    }
    document.getElementById("mbti-box").innerHTML =
      '<div class="result-card" style="border-color:' + t.color + '">' +
      '<h3 style="color:' + t.color + '">' + r.type + " — «" + t.nick + "»</h3>" +
      "<p>" + t.desc + "</p>" +
      '<div class="bars" style="margin-top:14px">' + bars + "</div>" +
      '<p style="margin-top:14px"><b>💪 Сильные стороны:</b> ' + t.strengths.join(", ") + "</p>" +
      '<p><b>⚠️ Слабые стороны:</b> ' + t.weaknesses.join(", ") + "</p>" +
      '<p style="margin-top:12px">💞 <b>Дуальная пара:</b> ' + dual + " — «" + dt.nick + "». Дуалы дополняют друг друга: сильные стороны одного — зона роста другого. Подробнее — во вкладке «Психотипы».</p>" +
      '<p class="soft-note">MBTI — популярная модель, но не строгая наука: типы описывают склонности, а не жёсткие рамки.</p>' +
      "</div>";
    Home.renderResults();
    document.body.style.background =
      "radial-gradient(circle at 15% 20%, " + t.color + "55 0%, transparent 40%)," +
      "linear-gradient(160deg, #1a1a2e, #16213e)";
    restartButton("mbti-box", function () { MbtiTest.start(); });
  }
};

/* Вкладка «Психотипы» */
var TypesPage = {
  render: function () {
    var grid = document.getElementById("types-grid");
    if (grid.getAttribute("data-done")) return;
    var keys = ["INTJ", "INTP", "ENTJ", "ENTP", "INFJ", "INFP", "ENFJ", "ENFP",
                "ISTJ", "ISFJ", "ESTJ", "ESFJ", "ISTP", "ISFP", "ESTP", "ESFP"];
    var html = "";
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var t = MBTI_TYPES[k];
      html += '<div class="type-card" style="border-left-color:' + t.color + '">' +
        "<h3 style=\"color:" + t.color + '">' + k + " — «" + t.nick + "»</h3>" +
        '<div class="type-nick">' + t.desc + "</div>" +
        "<p><b>💪 Сильные стороны:</b> " + t.strengths.join(", ") + "</p>" +
        "<p><b>⚠️ Слабые стороны:</b> " + t.weaknesses.join(", ") + "</p>" +
        "<p class=\"muted\">💞 Дуальная пара: " + DUALS[k] + " — «" + MBTI_TYPES[DUALS[k]].nick + "»</p>" +
        "</div>";
    }
    html += '<p class="soft-note">MBTI — популярная типология, а не строгая наука: реальные люди сочетают черты разных типов.</p>';
    grid.innerHTML = html;
    grid.setAttribute("data-done", "1");
  }
};

document.addEventListener("DOMContentLoaded", function () { MbtiTest.renderIntro(); });
