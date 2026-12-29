(function (global) {
  var data = null;
  var loading = false;
  var loadError = "";
  var state = {
    tab: "draw",
    question: "",
    decks: null,
    picked: {},
    openId: ""
  };

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function keep(text) {
    return '<span class="keep-name">' + esc(text) + "</span>";
  }

  function kindOf(id) {
    return data.kinds.find(function (item) { return item.id === id; }) || data.kinds[0];
  }

  function cardById(id) {
    return data.cards.find(function (card) { return card.id === id; });
  }

  function shuffle(list) {
    var next = list.slice();
    for (var i = next.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = next[i];
      next[i] = next[j];
      next[j] = tmp;
    }
    return next;
  }

  function freshDecks() {
    return {
      place: shuffle(data.cards.filter(function (card) { return card.kind === "place"; }).map(function (card) { return card.id; })),
      weather: shuffle(data.cards.filter(function (card) { return card.kind === "weather"; }).map(function (card) { return card.id; })),
      animal: shuffle(data.cards.filter(function (card) { return card.kind === "animal"; }).map(function (card) { return card.id; }))
    };
  }

  function nextKind() {
    var kinds = ["place", "weather", "animal"];
    for (var i = 0; i < kinds.length; i += 1) {
      if (!state.picked[kinds[i]]) return kinds[i];
    }
    return "";
  }

  function meter(card) {
    if (!card.level) return "";
    var bits = "";
    for (var n = 1; n <= 5; n += 1) {
      bits += '<span class="oracle-pip' + (n <= card.level ? " is-on" : "") + '"></span>';
    }
    return '<p class="oracle-meter">' + bits + "<span>難度 " + card.level + "/5 · " + esc(data.levels[card.level]) + "</span></p>";
  }

  function face(card, selected) {
    return (
      '<article class="oracle-card' + (selected ? " is-open" : "") + '">' +
        '<p class="oracle-card-meta"><span>' + esc(kindOf(card.kind).label) + " · " + esc(kindOf(card.kind).role) + "</span><span>" + String(card.no).padStart(2, "0") + "</span></p>" +
        '<div class="oracle-scene">' + global.SnowOracleArt.art(card.id, card.id + (selected ? "-open" : "")) + "</div>" +
        "<h3>" + keep(card.name) + "</h3>" +
        '<p class="oracle-en">' + esc(card.english) + "</p>" +
        meter(card) +
        '<p class="oracle-keys">' + card.keywords.map(function (word) { return "<span>" + esc(word) + "</span>"; }).join("") + "</p>" +
      "</article>"
    );
  }

  function detail(card) {
    var bodyLead = card.kind === "place" ? "意境" : card.kind === "weather" ? "難度" : "當下應該如何做";
    var extraLead = card.kind === "place" ? "感受一下" : card.kind === "weather" ? "面對方式" : "可以馬上做的事";
    return (
      '<section class="oracle-detail">' +
        "<h3>" + esc(kindOf(card.kind).label) + " · " + keep(card.name) + "</h3>" +
        "<p>特性：" + esc(card.traits) + "</p>" +
        (card.personality ? "<p>性格：" + esc(card.personality) + "</p>" : "") +
        (card.level ? "<p>困難程度：" + card.level + "/5，" + esc(data.levels[card.level]) + "。</p>" : "") +
        '<blockquote><p class="oracle-lead">' + bodyLead + "</p><p>" + esc(card.body) + "</p></blockquote>" +
        (card.obstacle ? "<p><strong>障礙</strong> " + esc(card.obstacle) + "</p>" : "") +
        "<p><strong>" + extraLead + "</strong> " + esc(card.extra) + "</p>" +
      "</section>"
    );
  }

  function combined(place, weather, animal) {
    return data.draw.combined
      .replace("{place}", place.name)
      .replace("{keywords}", place.keywords.join("、"))
      .replace("{weather}", weather.name)
      .replace("{level}", String(weather.level))
      .replace("{levelName}", data.levels[weather.level])
      .replace("{obstacle}", weather.obstacle)
      .replace("{animal}", animal.name)
      .replace("{animalBody}", animal.body);
  }

  function tabs() {
    return (
      '<div class="oracle-tabs" role="tablist">' +
        [["draw", "抽牌"], ["deck", "牌庫"], ["guide", "教學"]].map(function (item) {
          return '<button type="button" class="oracle-tab' + (state.tab === item[0] ? " is-on" : "") + '" data-action="oracle-tab" data-tab="' + item[0] + '" role="tab" aria-selected="' + (state.tab === item[0] ? "true" : "false") + '">' + item[1] + "</button>";
        }).join("") +
      "</div>"
    );
  }

  function drawView() {
    var kind = nextKind();
    var html =
      '<section class="oracle-block">' +
        "<h3>想一個問題</h3>" +
        "<p>" + esc(data.draw.step) + "</p>" +
        '<label class="oracle-question">' + esc(data.draw.questionLabel) +
          '<input type="text" data-oracle-question value="' + esc(state.question) + '" placeholder="' + esc(data.draw.questionPlaceholder) + '">' +
        "</label>" +
        '<div class="entry-row">' +
          '<button type="button" class="btn" data-action="oracle-three">' + esc(data.draw.drawThree) + "</button>" +
          '<button type="button" class="btn secondary" data-action="oracle-shuffle">' + esc(data.draw.reshuffle) + "</button>" +
        "</div>" +
      "</section>";
    if (kind) {
      var info = kindOf(kind);
      var step = ["place", "weather", "animal"].indexOf(kind) + 1;
      html +=
        '<section class="oracle-block">' +
          "<h3>第 " + step + " 步：抽一張" + esc(info.label) + "牌</h3>" +
          "<p>" + esc(info.label) + "代表" + esc(info.hint) + "。憑直覺點一張。</p>" +
          '<div class="oracle-backs">' +
            state.decks[kind].map(function (id, index) {
              return '<button type="button" class="oracle-back oracle-back-' + kind + '" data-action="oracle-pick" data-kind="' + kind + '" data-id="' + esc(id) + '" aria-label="抽一張' + esc(info.label) + "牌 " + (index + 1) + '">' +
                global.SnowOracleArt.backMark() +
                "<span>" + esc(info.label) + "</span>" +
              "</button>";
            }).join("") +
          "</div>" +
        "</section>";
    }
    var drawn = ["place", "weather", "animal"].map(function (id) { return state.picked[id] ? cardById(state.picked[id]) : null; }).filter(Boolean);
    if (drawn.length) {
      html += '<section class="oracle-block"><h3>抽牌結果</h3>';
      if (state.question.trim()) html += "<p>你的問題：「" + esc(state.question.trim()) + "」</p>";
      html += '<div class="oracle-results">' + drawn.map(function (card) { return face(card); }).join("") + "</div>";
      if (drawn.length === 3) {
        html += '<p class="oracle-combined"><strong>三張合起來看</strong> ' + esc(combined(drawn[0], drawn[1], drawn[2])) + "</p>";
        html += drawn.map(detail).join("");
      }
      html += "</section>";
    }
    return html;
  }

  function deckView() {
    var html = '<section class="oracle-block"><h3>牌庫</h3><p>' + esc(data.summary) + "</p>";
    data.kinds.forEach(function (kind) {
      var cards = data.cards.filter(function (card) { return card.kind === kind.id; });
      html += "<h3>" + esc(kind.label) + "牌</h3><p>" + esc(kind.label) + "代表" + esc(kind.hint) + "。點一張牌看完整內容。</p>";
      html += '<div class="oracle-deck">' + cards.map(function (card) {
        return '<button type="button" class="oracle-deck-card" data-action="oracle-open" data-id="' + esc(card.id) + '">' + face(card, state.openId === card.id) + "</button>";
      }).join("") + "</div>";
      if (state.openId && cardById(state.openId) && cardById(state.openId).kind === kind.id) {
        html += detail(cardById(state.openId));
      }
    });
    return html + "</section>";
  }

  function guideView() {
    return (
      '<section class="oracle-block">' +
        "<h3>三組牌各自代表什麼</h3>" +
        '<div class="oracle-guide">' +
          data.guide.map(function (row) {
            return "<article><h3>" + esc(row[0]) + "</h3><p>" + esc(row[1]) + "</p><p>" + esc(row[2]) + "</p></article>";
          }).join("") +
        "</div>" +
        "<h3>怎麼玩</h3>" +
        "<ol>" + data.steps.map(function (step) { return "<li>" + esc(step) + "</li>"; }).join("") + "</ol>" +
        '<p><button type="button" class="btn" data-action="oracle-tab" data-tab="draw">開始抽牌</button></p>' +
      "</section>"
    );
  }

  function pageHtml(asset) {
    if (loadError) return "<h2>" + keep("胖墩占卜師") + "</h2><p>" + esc(loadError) + "</p>";
    if (!data) return "<h2>" + keep("胖墩占卜師") + "</h2><p>牌庫正在打開。</p>";
    if (!state.decks) state.decks = freshDecks();
    var body = state.tab === "deck" ? deckView() : state.tab === "guide" ? guideView() : drawView();
    return (
      '<div class="oracle-page">' +
        '<div class="oracle-hero">' +
          '<img class="oracle-mascot" src="penduin-oracle.png?v=' + esc(asset) + '" alt="穿占卜師裝的胖墩" width="160" height="180">' +
          "<div><h2>" + keep("胖墩占卜師") + "</h2><p>" + esc(data.summary) + "</p></div>" +
        "</div>" +
        tabs() +
        body +
      "</div>"
    );
  }

  function ensure(asset, done) {
    if (data || loading) {
      if (data) done();
      return;
    }
    loading = true;
    fetch("oracle-cards.json?v=" + encodeURIComponent(asset))
      .then(function (res) {
        if (!res.ok) throw new Error("牌庫打不開。");
        return res.json();
      })
      .then(function (json) {
        data = json;
        loading = false;
        done();
      })
      .catch(function () {
        loading = false;
        loadError = "牌庫打不開。";
        done();
      });
  }

  function rememberQuestion(root) {
    var input = root && root.querySelector("[data-oracle-question]");
    if (input) state.question = input.value;
  }

  function handle(action, button, root) {
    rememberQuestion(root);
    if (action === "oracle-tab") {
      state.tab = button.getAttribute("data-tab") || "draw";
      return true;
    }
    if (action === "oracle-pick") {
      var kind = button.getAttribute("data-kind");
      if (kind && nextKind() === kind) state.picked[kind] = button.getAttribute("data-id");
      return true;
    }
    if (action === "oracle-three") {
      state.decks = freshDecks();
      state.picked = { place: state.decks.place[0], weather: state.decks.weather[0], animal: state.decks.animal[0] };
      return true;
    }
    if (action === "oracle-shuffle") {
      state.decks = freshDecks();
      state.picked = {};
      return true;
    }
    if (action === "oracle-open") {
      state.tab = "deck";
      state.openId = button.getAttribute("data-id") || "";
      return true;
    }
    return false;
  }

  global.SnowOracle = {
    ensure: ensure,
    pageHtml: pageHtml,
    handle: handle,
    rememberQuestion: rememberQuestion
  };
})(window);
