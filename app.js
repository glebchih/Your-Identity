"use strict";

var APP_VERSION = "4.3";
var APP_BUILD = "13.12.2026";

/* ---- Вкладки ---- */
var Tabs = {
  current: "home",
  show: function (id) {
    var sections = document.querySelectorAll(".tab-section");
    for (var i = 0; i < sections.length; i++) sections[i].classList.remove("active");
    var sec = document.getElementById("tab-" + id);
    if (sec) sec.classList.add("active");
    var btns = document.querySelectorAll(".nav-btn");
    for (var j = 0; j < btns.length; j++) {
      btns[j].classList.toggle("active", btns[j].getAttribute("data-tab") === id);
    }
    Tabs.current = id;
    try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) { window.scrollTo(0, 0); }
    Sounds.click();
    if (id === "types") TypesPage.render();
    if (id === "home") Home.renderResults();
  },
  init: function () {
    var btns = document.querySelectorAll(".nav-btn");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function (ev) {
        Tabs.show(ev.currentTarget.getAttribute("data-tab"));
      });
    }
    // карточки на главной и логотип
    var gotoEls = document.querySelectorAll("[data-goto]");
    for (var k = 0; k < gotoEls.length; k++) {
      gotoEls[k].addEventListener("click", function (ev) {
        Tabs.show(ev.currentTarget.getAttribute("data-goto"));
      });
      gotoEls[k].addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          Tabs.show(ev.currentTarget.getAttribute("data-goto"));
        }
      });
    }
  }
};

/* ---- Хранилище результатов ---- */
var Storage = {
  save: function (key, value) {
    try { localStorage.setItem("yi-res-" + key, JSON.stringify(value)); } catch (e) {}
  },
  load: function (key) {
    try { return JSON.parse(localStorage.getItem("yi-res-" + key)); } catch (e) { return null; }
  }
};

/* ---- Звук вкл/выкл ---- */
function initSoundToggle() {
  var btn = document.getElementById("sound-toggle");
  function refresh() { btn.textContent = Sounds.isEnabled() ? "🔊" : "🔇"; }
  btn.addEventListener("click", function () {
    Sounds.toggle();
    refresh();
    if (Sounds.isEnabled()) Sounds.good();
  });
  refresh();
}

/* ---- Главная: чипы с пройденными тестами ---- */
var Home = {
  renderResults: function () {
    var strip = document.getElementById("home-results");
    if (!strip) return;
    var labels = { iq: "IQ", eq: "EQ", sq: "SQ", aq: "AQ", mbti: "Тип", classif: "Классификация" };
    var html = "";
    for (var key in labels) {
      var r = Storage.load(key);
      if (r) {
        var text = labels[key] + ": ";
        if (key === "iq") text += r.score + "/" + r.total;
        else if (key === "mbti") text += r.type;
        else if (key === "classif") text += r.type;
        else text += r.percent + "%";
        html += '<span class="result-chip">' + text + "</span>";
      }
    }
    strip.innerHTML = html ? '<span class="muted">Твои результаты:</span>' + html : "";
  }
};

/* ---- Перезапуск теста (используется всеми тестами) ---- */
function restartButton(containerId, restartFn) {
  var box = document.getElementById(containerId);
  if (!box) return;
  var wrap = document.createElement("div");
  wrap.style.textAlign = "center";
  var btn = document.createElement("button");
  btn.className = "primary-btn";
  btn.type = "button";
  btn.textContent = "🔄 Пройти заново";
  btn.addEventListener("click", restartFn);
  wrap.appendChild(btn);
  box.appendChild(wrap);
}

/* ---- Инициализация ---- */
document.addEventListener("DOMContentLoaded", function () {
  Tabs.init();
  initSoundToggle();
  Home.renderResults();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  }

  // приветствие ассистента
  if (typeof Assistant !== "undefined") Assistant.init();
});
