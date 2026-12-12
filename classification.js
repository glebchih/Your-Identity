"use strict";

/* Упрощённая классификация: 30 вопросов, по 5 на каждый из 6 типов */
var CLF = {
  alpha:  { name: "Альфа",  color: "#0984e3", desc: "Прирождённый лидер: харизматичный, амбициозный, уверенный в себе, склонный брать на себя ответственность и вести за собой других. Часто ассоциируется с напористым характером и стремлением к доминированию." },
  beta:   { name: "Бета",   color: "#00cec9", desc: "Более спокойный и приземлённый тип, ценящий личные отношения выше карьерных амбиций. Беты — надёжные исполнители и умелые организаторы, помогающие воплощать идеи альф в жизнь. Они эмпатичны, умеют выстраивать глубокие связи, но реже стремятся к лидерству." },
  gamma:  { name: "Гамма",  color: "#e17055", desc: "В разных трактовках — либо идеальный исполнитель, надёжный и стабильный человек, отлично справляющийся с чёткими задачами, либо, наоборот, безынициативный и не стремящийся к лидерству. Мнения о гаммах противоречивы: одни видят в них надёжных хранителей традиций, другие — людей, не стремящихся к развитию." },
  delta:  { name: "Дельта", color: "#00b894", desc: "Уравновешенный, практичный человек, который ценит внутренний комфорт, гармонию и стабильность. Дельты не стремятся к власти или грандиозным целям, но отличаются трудолюбием, умением налаживать контакты и поддерживать баланс между работой и личной жизнью. В некоторых трактовках их описывают как людей, переживших травмирующий опыт." },
  omega:  { name: "Омега",  color: "#fd79a8", desc: "В популярной культуре часто изображается как человек, избегающий ответственности, слабый и боящийся перемен. Однако в некоторых интерпретациях омега — это интроверт с богатым внутренним миром, который просто не нуждается в одобрении окружающих и занимается тем, что ему действительно интересно." },
  sigma:  { name: "Сигма",  color: "#6c5ce7", desc: "Самодостаточный, независимый, не стремящийся к социальной иерархии и не играющий по общепринятым правилам. Сигмы часто воспринимаются как загадочные одиночки, которые не привязываются к людям ради статуса, а выбирают общение по интересам. По силе характера сигму ставят в один ряд с альфой — но она добивается всего в одиночку и живёт по собственным правилам." }
};

var CLF_QUESTIONS = [
  /* Альфа — 5 */
  { t: "Мне легко вести за собой группу людей", type: "alpha" },
  { t: "Я спокойно беру на себя ответственность за важные решения", type: "alpha" },
  { t: "Я амбициозен и хочу добиться многого в жизни", type: "alpha" },
  { t: "Я уверенно чувствую себя в центре внимания", type: "alpha" },
  { t: "Мне нравится руководить и организовывать других", type: "alpha" },
  /* Бета — 5 */
  { t: "Я ценю надёжные личные отношения выше карьерных амбиций", type: "beta" },
  { t: "Я хороший исполнитель: могу воплотить чужую идею в жизнь", type: "beta" },
  { t: "Мне важнее глубокие связи с близкими, чем статус", type: "beta" },
  { t: "Я эмпатичен и легко чувствую настроение людей", type: "beta" },
  { t: "Мне комфортнее поддерживать лидера, чем возглавлять самому", type: "beta" },
  /* Гамма — 5 */
  { t: "Я лучше всего работаю с чёткими и понятными задачами", type: "gamma" },
  { t: "Я надёжный и стабильный человек — на меня можно положиться", type: "gamma" },
  { t: "Мне комфортно следовать проверенным традициям и правилам", type: "gamma" },
  { t: "Я не стремлюсь к власти и конкуренции", type: "gamma" },
  { t: "Иногда мне не хватает инициативы, чтобы начать что-то новое", type: "gamma" },
  /* Дельта — 5 */
  { t: "Я ценю внутренний комфорт и гармонию", type: "delta" },
  { t: "Я практичен и не гнусь за грандиозными целями", type: "delta" },
  { t: "Мне удаётся поддерживать баланс между работой и личной жизнью", type: "delta" },
  { t: "Я трудолюбив и последователен в делах", type: "delta" },
  { t: "Мне важно чувствовать стабильность и безопасность", type: "delta" },
  /* Омега — 5 */
  { t: "Мне нравится заниматься тем, что интересно мне, а не тем, что статусно", type: "omega" },
  { t: "Я не нуждаюсь в постоянном одобрении окружающих", type: "omega" },
  { t: "У меня богатый внутренний мир и много личных увлечений", type: "omega" },
  { t: "Я стараюсь избегать ответственности и резких перемен", type: "omega" },
  { t: "Мне спокойнее и уютнее в своём собственном мире", type: "omega" },
  /* Сигма — 5 */
  { t: "Я самодостаточен и не завислю от мнения группы", type: "sigma" },
  { t: "Я не играю по общепринятым правилам, если они мне не подходят", type: "sigma" },
  { t: "Я выбираю общение по интересам, а не ради статуса", type: "sigma" },
  { t: "Меня иногда называют загадочным и независимым", type: "sigma" },
  { t: "Я добиваюсь своих целей в одиночку и в своём темпе", type: "sigma" }
];

var ClfTest = {
  idx: 0,
  answers: [],
  start: function () {
    this.idx = 0;
    this.answers = [];
    this.renderQuestion();
  },
  renderIntro: function () {
    var box = document.getElementById("classif-box");
    var saved = Storage.load("classif");
    var savedHtml = saved ? '<p class="muted">Прошлый результат: <b style="color:' + CLF[saved.type].color + '">' + CLF[saved.type].name + "</b></p>" : "";
    box.innerHTML = '<div class="result-card"><h3>Кто ты в иерархии?</h3>' +
      "<p>30 вопросов — по 5 на каждый тип: альфа, бета, гамма, дельта, омега и сигма. Шкала согласия от 1 до 10. В конце — результат, проценты по всем типам и пирамида.</p>" +
      savedHtml + '<button class="primary-btn" type="button" id="clf-start">Начать тест</button></div>' +
      this.pyramidHTML();
    document.getElementById("clf-start").addEventListener("click", function () { ClfTest.start(); });
  },
  pyramidHTML: function (result) {
    var s = '<div class="pyramid-box"><svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" style="width:100%">';
    var rows = [
      { k: "alpha", x: 175, w: 110, y: 10 },
      { k: "beta",  x: 155, w: 150, y: 58 },
      { k: "delta", x: 135, w: 190, y: 106 },
      { k: "gamma", x: 115, w: 230, y: 154 },
      { k: "omega", x: 95,  w: 270, y: 202 }
    ];
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      var c = CLF[r.k];
      var marked = result && result.type === r.k;
      s += '<polygon points="' + r.x + ',' + r.y + ' ' + (r.x + r.w) + ',' + r.y + ' ' + (r.x + r.w + 20) + ',' + (r.y + 44) + ' ' + (r.x - 20) + ',' + (r.y + 44) + '" ' +
        'fill="' + c.color + '" ' + (marked ? 'stroke="#fff" stroke-width="4" ' : '') +
        'opacity="0.95"></polygon>' +
        '<text x="' + (r.x + r.w / 2) + '" y="' + (r.y + 29) + '" text-anchor="middle" fill="#fff" font-size="17" font-weight="bold">' + c.name.toUpperCase() + "</text>";
    }
    /* сигма — вне иерархии, справа, пунктирная связь с альфой */
    var sig = CLF.sigma;
    s += '<line x1="285" y1="32" x2="352" y2="88" stroke="' + sig.color + '" stroke-width="2" stroke-dasharray="6,5"></line>';
    s += '<rect x="352" y="88" width="96" height="40" rx="10" fill="' + sig.color + '" ' +
      (result && result.type === "sigma" ? 'stroke="#fff" stroke-width="4" ' : '') + '></rect>';
    s += '<text x="400" y="114" text-anchor="middle" fill="#fff" font-size="16" font-weight="bold">СИГМА</text>';
    s += '<text x="400" y="142" text-anchor="middle" fill="#a9a9c3" font-size="10">вне иерархии:</text>';
    s += '<text x="400" y="154" text-anchor="middle" fill="#a9a9c3" font-size="10">сила альфы +</text>';
    s += '<text x="400" y="166" text-anchor="middle" fill="#a9a9c3" font-size="10">путь одиночки</text>';
    s += "</svg></div>";
    return s;
  },
  renderQuestion: function () {
    var box = document.getElementById("classif-box");
    var q = CLF_QUESTIONS[this.idx];
    var scale = "";
    for (var i = 1; i <= 10; i++) {
      scale += '<button class="scale-btn" type="button" data-v="' + i + '">' + i + "</button>";
    }
    box.innerHTML =
      '<div class="progress-wrap"><div class="progress-bar" style="width:' +
      (this.idx / CLF_QUESTIONS.length * 100) + '%"></div></div>' +
      '<div class="question-block"><div class="q-number">Вопрос ' + (this.idx + 1) + " из " + CLF_QUESTIONS.length +
      '</div><div class="q-text">' + q.t + "</div>" +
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
    this.idx++;
    if (this.idx >= CLF_QUESTIONS.length) this.finish();
    else this.renderQuestion();
  },
  finish: function () {
    Sounds.finish();
    var sums = { alpha: 0, beta: 0, gamma: 0, delta: 0, omega: 0, sigma: 0 };
    for (var i = 0; i < CLF_QUESTIONS.length; i++) {
      sums[CLF_QUESTIONS[i].type] += this.answers[i];
    }
    var percents = {};
    var best = "alpha";
    var bestVal = -1;
    for (var k in sums) {
      percents[k] = Math.round(sums[k] / 50 * 100);
      if (sums[k] > bestVal) { bestVal = sums[k]; best = k; }
    }
    Storage.save("classif", { type: best, percents: percents, date: Date.now() });
    var c = CLF[best];
    var bars = "";
    var order = ["alpha", "beta", "delta", "gamma", "omega", "sigma"];
    for (var j = 0; j < order.length; j++) {
      var key = order[j];
      bars += '<div class="bar-row"><div class="bar-label"><span style="color:' + CLF[key].color + ';font-weight:700">' + CLF[key].name + "</span><span>" + percents[key] + "%</span></div>" +
        '<div class="bar-track"><div class="bar-fill" style="width:' + percents[key] + '%;background:' + CLF[key].color + '"></div></div></div>';
    }
    var sigmaNote = best === "sigma" ? '<p style="margin-top:10px">🥷 Сигма — самый сильный по характеру тип: как альфа, только самодостаточный одиночок вне иерархии.</p>' : "";
    document.getElementById("classif-box").innerHTML =
      '<div class="result-card" style="border-color:' + c.color + '">' +
      '<h3 style="color:' + c.color + '">Твой тип: ' + c.name + "</h3>" +
      "<p style=\"text-align:left\">" + c.desc + "</p>" + sigmaNote +
      '<div class="bars">' + bars + "</div>" +
      '<p class="soft-note">Помни: такое деление — стереотипная модель из популярной культуры, не общепризнанная в психологии. В реальности люди сочетают черты разных типов.</p>' +
      "</div>" + this.pyramidHTML({ type: best });
    Home.renderResults();
    document.body.style.background =
      "radial-gradient(circle at 15% 20%, " + c.color + "55 0%, transparent 40%)," +
      "linear-gradient(160deg, #1a1a2e, #16213e)";
    restartButton("classif-box", function () { ClfTest.start(); });
  }
};

document.addEventListener("DOMContentLoaded", function () { ClfTest.renderIntro(); });
