(function () {
  var root = document.documentElement;
  var themeColor = document.querySelector('meta[name="theme-color"]');
  var view = document.getElementById("view");
  var flash = "";

  var colors = { light: "#d7e6f2", deep: "#0d2138" };
  var typeLabels = { 贈品: "贈品", 贊助: "贊助", 試用: "試用", 其他合作: "其他合作" };
  var inviteLabels = {
    sent: "已送出",
    read: "已讀",
    accepted: "已接受",
    declined: "已婉拒",
    expired: "逾期未回",
  };
  var collabLabels = {
    todo: "待完成",
    submitted: "已提交",
    confirmed: "商家已確認",
    overdue: "逾期",
    returned: "已退回",
    cancelled: "取消",
  };
  var merchantStatus = {
    draft: "未送出",
    pending: "審核中",
    approved: "已通過",
    needs_info: "需補件",
    rejected: "未通過",
  };
  var reviewStatus = {
    incomplete: "尚未完成建檔",
    pending: "資料審核中",
    approved: "可接案",
    rejected: "已退回",
  };
  var collabStatusLabels = {
    open: "可接案",
    paused: "暫停",
  };
  var ASSET = "oracle-penduin";

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function currentTheme() {
    return root.getAttribute("data-theme") === "deep" ? "deep" : "light";
  }

  function applyTheme(theme) {
    var next = theme === "deep" ? "deep" : "light";
    root.setAttribute("data-theme", next);
    if (themeColor) themeColor.setAttribute("content", colors[next]);
    document.querySelectorAll("[data-set-theme]").forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-set-theme") === next ? "true" : "false");
    });
    try { localStorage.setItem("snow-post-theme", next); } catch (e) {}
  }

  function route() {
    var hash = location.hash || "#/";
    return hash.replace(/^#/, "") || "/";
  }

  function go(path) {
    location.hash = path;
  }

  function setFlash(message) {
    flash = message || "";
  }

  function flashHtml() {
    if (!flash) return "";
    var html = '<p class="flash" role="status">' + esc(flash) + "</p>";
    flash = "";
    return html;
  }

  function sampleBanner() {
    return '<p class="sample-banner">示範資料：帳號與合作紀錄只存在這台裝置的瀏覽器，不是正式上線資料。可用「重設示範資料」還原。</p>';
  }

  function penguinFile(kind) {
    return kind === "female" || kind === "bow" ? "penduin-female.png" : "penduin-stamp.png";
  }

  function penguinKind(profile) {
    return profile && profile.gender === "male" ? "male" : "female";
  }

  function penguin(kind, size) {
    var file = penguinFile(kind);
    var cls = "penguin" + (size ? " penguin-" + size : "");
    var alt = size === "avatar" || size === "cover" ? "預設胖墩" : "";
    return (
      '<img class="' + cls + '" src="' + file + "?v=" + ASSET + '" alt="' + alt + '" width="96" height="92">'
    );
  }

  function instagramId(value) {
    var raw = String(value || "").trim().replace(/^@/, "");
    if (!raw) return "";
    var match = raw.match(/instagram\.com\/([^/?#]+)/i);
    if (match) return decodeURIComponent(match[1]);
    if (/^https?:/i.test(raw)) return "";
    return raw.replace(/\/$/, "");
  }

  function instagramLink(value) {
    var id = instagramId(value);
    if (!id) return esc(value || "—");
    return (
      '<a class="ig-link" href="https://www.instagram.com/' +
      encodeURIComponent(id) +
      '/" target="_blank" rel="noopener noreferrer">@' +
      esc(id) +
      "</a>"
    );
  }

  function snowieLink(profile) {
    if (!profile || !SnowStore.profileComplete(profile)) return esc((profile && (profile.nickname || profile.handle)) || "");
    return '<a href="#/snowies/' + esc(profile.userId) + '">' + esc(profile.nickname || profile.handle) + "</a>";
  }

  function campaignImage(campaign) {
    if (!campaign) return "";
    if (campaign.image) return campaign.image;
    var giveaway = (SnowStore.data().giveaways || []).find(function (item) {
      return item.merchantId === campaign.merchantId && item.item === campaign.item && item.image;
    });
    if (giveaway) return giveaway.image;
    var merchant = SnowStore.merchantOf(campaign.merchantId);
    return (merchant && merchant.image) || "";
  }

  function inviteThumb(campaign) {
    var src = campaignImage(campaign);
    if (!src) return '<div class="goods-thumb shop-fallback" aria-hidden="true"></div>';
    return '<img class="goods-thumb" src="' + esc(src) + "?v=" + ASSET + '" alt="' + esc(campaign.item) + '">';
  }

  function collabLabel(profile) {
    return collabStatusLabels[profile && profile.collabStatus] || "暫停";
  }

  function emptyState(text) {
    return '<div class="empty-state">' + penguin("stamp", "empty") + "<p>" + text + "</p></div>";
  }

  function themeSwitch(compact) {
    return (
      '<div class="theme-switch' + (compact ? " compact" : "") + '" role="group" aria-label="介面顏色">' +
      '<button type="button" class="theme-dot theme-dot-deep" data-set-theme="deep" aria-label="深藍" aria-pressed="false"></button>' +
      '<button type="button" class="theme-dot theme-dot-light" data-set-theme="light" aria-label="淺藍" aria-pressed="true"></button>' +
      "</div>"
    );
  }

  function menuLinks(user) {
    var links = [
      ["#/home", "首頁"],
      ["#/giveaways", "冰原選物"],
      ["#/oracle", "胖墩占卜師"],
    ];
    if (!user) {
      links.push(["#/login", "登入"], ["#/register", "註冊"]);
    } else if (user.role === "snowie") {
      links.push(
        ["#/snowie/invites", "邀請匣"],
        ["#/snowie/collabs", "我的合作"],
        ["#/snowie/messages", "私訊"],
        ["#/snowie/notifications", "通知"],
        ["#/snowie/profile", "我的檔案"]
      );
    } else if (user.role === "merchant") {
      links.push(
        ["#/merchant/desk", "工作台"],
        ["#/merchant/verify", "核實"],
        ["#/merchant/find", "找 Snowie"],
        ["#/merchant/messages", "私訊"],
        ["#/merchant/profile", "商家檔案"]
      );
    } else {
      links.push(
        ["#/staff/queue", "審核佇列"],
        ["#/staff/accounts", "帳號與檢舉"],
        ["#/staff/campaigns", "活動抽查"]
      );
    }
    links.push(["#/guide", "使用說明"], ["#/contact", "聯絡我們"]);
    return links;
  }

  function siteHeader(user) {
    var items = menuLinks(user).map(function (item) {
      return '<a href="' + item[0] + '">' + item[1] + "</a>";
    }).join("");
    if (user) items += '<button type="button" class="menu-logout" data-action="logout">登出</button>';
    return (
      '<header class="topbar">' +
        '<a class="brand" href="#/home">' + postLogo() + "<span>SNOWPOST</span></a>" +
        '<div class="top-actions">' +
          themeSwitch(true) +
          '<div class="menu-wrap">' +
            '<button type="button" class="menu-btn" data-action="toggle-menu" aria-expanded="false" aria-controls="site-menu" aria-label="選單">' +
              "<span></span><span></span><span></span>" +
            "</button>" +
            '<nav id="site-menu" class="menu-panel" hidden>' + items + "</nav>" +
          "</div>" +
        "</div>" +
      "</header>"
    );
  }

  function merchantLink(merchant) {
    if (!merchant || !merchant.brandName) return "";
    if (!SnowStore.merchantVerified(merchant.userId)) return esc(merchant.brandName);
    return '<a href="#/shops/' + esc(merchant.userId) + '">' + esc(merchant.brandName) + "</a>";
  }

  function shell(content, options) {
    options = options || {};
    var user = SnowStore.currentUser();
    document.body.classList.toggle("cover-mode", !!options.cover);
    document.body.classList.toggle("app-mode", !options.cover);
    if (options.cover) {
      view.innerHTML = content + themeSwitch(false);
      bindTheme();
      protectTerms(view);
      return;
    }
    view.innerHTML =
      siteHeader(user) +
      sampleBanner() +
      '<main class="page">' + flashHtml() + content + "</main>" +
      '<footer class="site-footer"><a href="#/guide">使用說明</a><span>先用網頁。平台核實商家身分，不擔保包裹與商品。</span>' +
      '<button type="button" class="text-btn" data-action="reset">重設示範資料</button></footer>';
    bindTheme();
    protectTerms(view);
  }

  function bindTheme() {
    document.querySelectorAll("[data-set-theme]").forEach(function (button) {
      button.addEventListener("click", function () {
        applyTheme(button.getAttribute("data-set-theme"));
      });
    });
    applyTheme(currentTheme());
  }

  function field(label, name, value, type, extra) {
    type = type || "text";
    extra = extra || "";
    if (type === "textarea") {
      return '<label>' + esc(label) + '<textarea name="' + name + '" ' + extra + ">" + esc(value) + "</textarea></label>";
    }
    return '<label>' + esc(label) + '<input name="' + name + '" type="' + type + '" value="' + esc(value) + '" ' + extra + "></label>";
  }

  function postLogo() {
    return (
      '<svg class="post-logo" viewBox="0 0 96 96" role="img" aria-label="雪鎮郵局">' +
        '<circle cx="48" cy="48" r="44.5" fill="none" stroke="currentColor" stroke-width="1.4"/>' +
        '<g fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M22 46.5 48 26.5 74 46.5"/>' +
          '<path d="M28.5 44.2 48 29.6 67.5 44.2"/>' +
          '<path d="M27 46.5h42v24.5H27z"/>' +
          '<path d="M42.5 71V57.5h11V71"/>' +
          '<path d="M33.5 53.5h8v7h-8z"/>' +
          '<path d="M54.5 53.5h8v7h-8z"/>' +
          '<path d="M48 39.2v4.2"/>' +
          '<path d="M45.6 41.3h4.8"/>' +
        "</g>" +
        '<g fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round">' +
          '<path d="M48 18.2v6.4"/>' +
          '<path d="M45.2 21.4h5.6"/>' +
          '<path d="M48 18.2 46.4 20"/>' +
          '<path d="M48 18.2 49.6 20"/>' +
          '<path d="M48 24.6 46.4 22.8"/>' +
          '<path d="M48 24.6 49.6 22.8"/>' +
        "</g>" +
      "</svg>"
    );
  }

  function illustratedPenguin(kind) {
    var file = penguinFile(kind);
    var alt = kind === "female" ? "女胖墩" : "男胖墩";
    return '<img class="penduin-art" src="' + file + "?v=" + ASSET + '" alt="' + alt + '" width="96" height="92">';
  }

  function coverPage() {
    shell(
      '<main class="cover">' +
        '<div class="mark">' + postLogo() + "</div>" +
        "<h1>SNOWPOST</h1>" +
        '<p class="zh-title">雪中送信</p>' +
        '<p class="tagline">一站式品牌合作平台</p>' +
        '<p class="cover-entry"><a href="#/home">進入平台</a></p>' +
        "</main>",
      { cover: true }
    );
  }

  function keepName(text) {
    return '<span class="keep-name">' + text + "</span>";
  }

  function nameTitle(zh, en) {
    return '<span class="keep-name">' + zh + ' <strong class="en-name">' + en + "</strong></span>";
  }

  function protectTerms(root) {
    var terms = ["胖墩占卜師", "雪鎮郵局", "冰原選物", "霜岸衣選", "商家", "胖墩", "雪兒"];
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (!node.nodeValue || !/[雪胖商]/.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
        var parent = node.parentElement;
        if (!parent || parent.closest("script, style, textarea, code, .keep-name")) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      var rest = node.nodeValue;
      var frag = document.createDocumentFragment();
      var changed = false;
      while (rest) {
        var best = -1;
        var bestTerm = "";
        terms.forEach(function (term) {
          var index = rest.indexOf(term);
          if (index === -1) return;
          if (best === -1 || index < best || (index === best && term.length > bestTerm.length)) {
            best = index;
            bestTerm = term;
          }
        });
        if (best === -1) {
          frag.appendChild(document.createTextNode(rest));
          break;
        }
        changed = true;
        if (best > 0) frag.appendChild(document.createTextNode(rest.slice(0, best)));
        var span = document.createElement("span");
        span.className = "keep-name";
        span.textContent = bestTerm;
        frag.appendChild(span);
        rest = rest.slice(best + bestTerm.length);
      }
      if (changed) node.parentNode.replaceChild(frag, node);
    });
  }

  function rolePicker(role) {
    return (
      '<fieldset class="role-pick"><legend>身分</legend>' +
        '<div class="role-choices">' +
          '<label class="role-btn"><input type="radio" name="role" value="snowie"' +
            (role === "snowie" ? " checked" : "") +
            '><span>我是雪兒</span></label>' +
          '<label class="role-btn"><input type="radio" name="role" value="merchant"' +
            (role === "merchant" ? " checked" : "") +
            '><span>我是商戶</span></label>' +
        "</div></fieldset>"
    );
  }

  function introSection() {
    return (
      '<section class="intro" aria-labelledby="intro-title">' +
        '<p class="outer-label">品牌介紹</p>' +
        '<h2 id="intro-title" class="intro-title">雪中送信</h2>' +
        '<p class="intro-sub">一站式品牌合作平台</p>' +
        '<article class="intro-card">' +
          '<p class="inner-label">據點</p>' +
          "<h3>" + keepName("雪鎮郵局") + "</h3>" +
          "<p>藏在白雪紛飛之處的神秘據點。表面上是一座溫暖的小郵局，暗地裡卻是" +
            keepName("胖墩") +
            "們策劃「蓋印征服世界」大計的秘密基地。所有通往世界各地的邀請與任務，都從這裡寄出。</p>" +
        "</article>" +
        '<article class="intro-card">' +
          '<p class="inner-label">郵差</p>' +
          "<h3>" + nameTitle("胖墩", "PENDUIN") + "</h3>" +
          '<div class="penduin-copy">' +
            '<div class="penduin-pair">' + illustratedPenguin("male") + illustratedPenguin("female") + "</div>" +
            "<p>住在" + keepName("雪鎮郵局") +
              "裡的邪惡小企鵝，愛臭美，又野心勃勃。牠們圓滾滾的，總是掛著無害的微笑，斜背著迷你郵差包，小翅膀裡緊握一枚小印章。牠們一心想把自己的印記蓋滿全球，成為稱霸世界的大老大。</p>" +
          "</div>" +
        "</article>" +
        '<article class="intro-card">' +
          '<p class="inner-label">創作者</p>' +
          "<h3>" + nameTitle("雪兒", "SNOWIE") + "</h3>" +
          "<p>來到" + keepName("雪鎮郵局") +
            "的創作者，也是" + keepName("胖墩") +
            "最親密的共謀伙伴。每一位" + keepName("雪兒") +
            "都會擁有一隻專屬的" + keepName("胖墩") +
            "，陪著牠把喜歡的事物與影響力散播到世界各地，蓋下更多印章。將來還能親手幫牠換上各式裝扮，打造獨一無二的造型。</p>" +
        "</article>" +
      "</section>"
    );
  }

  function homePage() {
    var user = SnowStore.currentUser();
    shell(
      introSection() +
        "<h2>合作怎麼進行</h2>" +
        "<p>" + keepName("雪兒") +
          "可以接受已核實商家私下發出的贈品、贊助與合作邀請，並在期限內完成。商家通過員工核實後，才能邀請" +
          keepName("雪兒") +
          "。私人邀請不公開報名。已核實商家的贈品可在" + keepName("冰原選物") + "報名。</p>" +
        '<p><a href="#/giveaways">前往冰原選物</a></p>' +
        "<p>能發出邀請的商家都經過員工查看。這個標記只代表身分經過核對，不代表平台保證贈品品質或寄達。</p>" +
        '<p class="quiet">每位' + keepName("雪兒") +
          "目前使用同一套預設" + keepName("胖墩") +
          "。工作頁以邀請、期限與核實為主。</p>" +
        (user
          ? ""
          : '<div class="entry-row">' +
            '<a class="btn" href="#/register?role=snowie">我是 Snowie</a>' +
            '<a class="btn" href="#/register?role=merchant">我是商家</a>' +
            "</div>") +
        (user
          ? '<p><a href="' + homeFor(user) + '">回到我的工作頁</a></p>'
          : '<p><a href="#/login">已有帳號，前往登入</a></p>') +
        sampleAccounts()
    );
  }

  function sampleAccounts() {
    return (
      '<section class="card"><h3>示範帳號</h3>' +
      "<p>密碼都是 <code>snowpost</code>。這些是示範資料。</p>" +
      "<ul>" +
      "<li>Snowie：snowie@snowpost.sample</li>" +
      "<li>審核中的 Snowie：review@snowpost.sample</li>" +
      "<li>已核實商家：brand@snowpost.sample</li>" +
      "<li>尚未核實商家：newbrand@snowpost.sample</li>" +
      "<li>員工：staff@snowpost.sample</li>" +
      "</ul></section>"
    );
  }

  function homeFor(user) {
    if (!user) return "#/home";
    if (user.role === "snowie") return "#/snowie/invites";
    if (user.role === "merchant") {
      return SnowStore.merchantVerified(user.id) ? "#/merchant/desk" : "#/merchant/verify";
    }
    return "#/staff/queue";
  }

  function authPage(mode) {
    var params = new URLSearchParams(location.hash.split("?")[1] || "");
    var role = params.get("role") === "merchant" ? "merchant" : "snowie";
    shell(
      '<div class="page-mascot">' + penguin(role === "merchant" ? "male" : "female", "page") + "</div>" +
        "<h2>" + (mode === "login" ? "登入" : "註冊") + "</h2>" +
        "<p>同一電子郵件只綁一個身分。第一版使用電子郵件與密碼，不做社群一鍵登入。</p>" +
        '<form class="stack" data-form="' + mode + '">' +
        (mode === "register" ? rolePicker(role) : "") +
        field("電子郵件", "email", "", "email", "required autocomplete='username'") +
        field("密碼", "password", "", "password", "required autocomplete='current-password'") +
        '<button class="btn" type="submit">' + (mode === "login" ? "登入" : "註冊") + "</button>" +
        "</form>" +
        sampleAccounts()
    );
  }

  function guidePage() {
    shell(
      "<h2>使用說明</h2>" +
        "<ol>" +
        "<li>Snowie 用電子郵件註冊，填寫帳號、暱稱、公開 Instagram、追蹤人數與自我介紹。</li>" +
        "<li>商家註冊後提交核實。未核實前不能邀請、不能私訊。</li>" +
        "<li>已核實商家建立活動，寫清類型、數量、條件、完成要求與期限，再私下邀請 Snowie。</li>" +
        "<li>Snowie 在邀請匣回覆。檔案審核中可以閱讀邀請，但不能接受。</li>" +
        "<li>接受後在期限內提交貼文連結或文字說明。商家確認完成。</li>" +
        "<li>私訊用來談合作，不能取代活動上的數量、條件與期限。</li>" +
        "<li>已核實商家的贈品會列在" + keepName("冰原選物") + "。雪兒可搜尋、排序並報名。截止後不再列出。名額滿了仍會列出，並以紅色顯示例如 10/10。</li>" +
        "</ol>" +
        "<p>追蹤人數由 Snowie 自填，未經平台即時同步。平台核實商家身分，不擔保包裹與商品。贈品與邀請對商家維持免費。第一版先用網頁，沒有 App。</p>"
    );
  }

  function contactPage() {
    shell(
      "<h2>聯絡我們</h2>" +
        "<p>這是示範網站。合作、核實與贈品問題請先看使用說明，再用示範帳號走一遍流程。</p>" +
        "<p>示範聯絡信箱：hello@snowpost.sample。這不是正式收信信箱。</p>" +
        '<p><a href="#/guide">使用說明</a></p>'
    );
  }

  function shopPage(merchantId) {
    var merchant = SnowStore.merchantOf(merchantId);
    if (!merchant || !SnowStore.merchantVerified(merchantId)) {
      shell("<h2>商家檔案</h2>" + emptyState("找不到這位已核實商家。"));
      return;
    }
    var goods = (SnowStore.data().giveaways || []).filter(function (item) { return item.merchantId === merchantId; });
    shell(
      "<h2>商家檔案</h2>" +
        '<div class="shop-head">' +
          (merchant.image
            ? '<img class="shop-image" src="' + esc(merchant.image) + "?v=" + ASSET + '" alt="' + esc(merchant.brandName) + '">'
            : '<div class="shop-image shop-fallback" aria-hidden="true"></div>') +
          "<div>" +
            "<p><strong>" + esc(merchant.brandName) + "</strong> · 已核實</p>" +
            "<p>類別：" + esc(merchant.category || "未填類別") + "</p>" +
            "<p>負責人：" + esc(merchant.ownerName || "—") + "</p>" +
            '<p class="shop-account">對外帳號：' + instagramLink(merchant.publicAccount) + "</p>" +
          "</div>" +
        "</div>" +
        "<p>" + esc(merchant.intro || merchant.note || "尚無商家介紹。") + "</p>" +
        "<p>核實只代表身分經過查看，不代表平台保證商品或寄達。</p>" +
        "<h3>示範樣品</h3>" +
        (goods.length
          ? '<div class="goods-grid">' + goods.map(function (item) {
              return (
                '<article class="goods-card">' +
                  '<img src="' + esc(item.image) + "?v=" + ASSET + '" alt="' + esc(item.item) + '">' +
                  "<p>" + esc(item.item) + "</p>" +
                "</article>"
              );
            }).join("") + "</div>"
          : "<p>目前沒有公開樣品。</p>")
    );
  }

  function giveawayPage() {
    var params = new URLSearchParams((location.hash.split("?")[1] || ""));
    var query = String(params.get("q") || "").trim();
    var sort = params.get("sort") || "deadline";
    var user = SnowStore.currentUser();
    var rows = SnowStore.listGiveaways().filter(function (item) {
      if (!query) return true;
      var merchant = SnowStore.merchantOf(item.merchantId) || {};
      var hay = (item.item + " " + item.note + " " + (merchant.brandName || "")).toLowerCase();
      return hay.indexOf(query.toLowerCase()) !== -1;
    });
    rows.sort(function (a, b) {
      if (sort === "slots") return (b.slots - b.count) - (a.slots - a.count) || a.item.localeCompare(b.item, "zh-Hant");
      if (sort === "name") return a.item.localeCompare(b.item, "zh-Hant");
      return a.deadline.localeCompare(b.deadline) || a.item.localeCompare(b.item, "zh-Hant");
    });
    shell(
      "<h2>" + keepName("冰原選物") + "</h2>" +
        "<p>這裡列出已核實商家的贈品。每場都有報名截止日，截止後不再顯示。名額會即時更新。</p>" +
        '<form class="stack giveaway-tools" data-form="giveaway-search">' +
          field("搜尋", "q", query, "search", 'placeholder="贈品或商家"') +
          '<label>排序<select name="sort">' +
            '<option value="deadline"' + (sort === "deadline" ? " selected" : "") + ">截止日期由近到遠</option>" +
            '<option value="slots"' + (sort === "slots" ? " selected" : "") + ">剩餘名額由多到少</option>" +
            '<option value="name"' + (sort === "name" ? " selected" : "") + ">名稱</option>" +
          "</select></label>" +
          '<button class="btn" type="submit">搜尋</button>' +
        "</form>" +
        (rows.length ? rows.map(function (item) {
          var merchant = SnowStore.merchantOf(item.merchantId);
          var signed = user && item.signups.indexOf(user.id) !== -1;
          var countClass = item.full ? "slot-count is-full" : "slot-count";
          var action = "";
          if (!user) action = '<p><a href="#/login">登入後報名</a></p>';
          else if (user.role !== "snowie") action = "<p>請用雪兒帳號報名。</p>";
          else if (signed) action = "<p>你已報名。</p>";
          else if (item.full) action = "<p>名額已滿。</p>";
          else action = '<button class="btn" type="button" data-action="signup-giveaway" data-id="' + esc(item.id) + '">報名</button>';
          return (
            '<article class="card giveaway-card">' +
              '<img class="goods-thumb" src="' + esc(item.image) + "?v=" + ASSET + '" alt="' + esc(item.item) + '">' +
              "<div>" +
                "<h3>" + esc(item.item) + "</h3>" +
                "<p>" + merchantLink(merchant) + " · 已核實</p>" +
                "<p>報名截止 " + esc(item.deadline) + "</p>" +
                '<p class="' + countClass + '">' + esc(item.count) + "/" + esc(item.slots) + "</p>" +
                "<p>" + esc(item.note) + "</p>" +
                action +
              "</div>" +
            "</article>"
          );
        }).join("") : emptyState("沒有符合的贈品。"))
    );
  }

  function guard(role) {
    var user = SnowStore.currentUser();
    if (!user) {
      go("/login");
      return null;
    }
    if (user.paused && user.role !== "staff") {
      shell("<h2>帳號已暫停</h2>" + emptyState("請等候員工查看。示範資料可請員工帳號恢復。"));
      return null;
    }
    if (role && user.role !== role) {
      shell("<h2>沒有這一頁的權限</h2>" + emptyState("請使用對應身分登入。"));
      return null;
    }
    return user;
  }

  function snowieSetup() {
    var user = guard("snowie");
    if (!user) return;
    var p = SnowStore.profileOf(user.id);
    shell(
      '<div class="page-mascot">' + penguin(penguinKind(p), "page") + "</div>" +
        "<h2>Snowie 建檔</h2>" +
        "<p>Instagram 必須是公開帳。送出後由員工抽查帳名與頁面是否相符。追蹤人數為自填，未經平台即時同步。合作領域可選填。</p>" +
        (p.reviewNote ? '<p class="flash">' + esc(p.reviewNote) + "</p>" : "") +
        '<form class="stack" data-form="snowie-profile">' +
        field("帳號", "handle", p.handle, "text", "required") +
        field("暱稱", "nickname", p.nickname, "text", "required") +
        field("公開 Instagram", "instagram", p.instagram, "text", "required") +
        field("追蹤人數（自填）", "followers", p.followers, "number", "required min='0'") +
        field("自我介紹", "bio", p.bio, "textarea", "required") +
        '<label>性別<select name="gender" required>' +
          '<option value="">請選擇</option>' +
          '<option value="female"' + (p.gender === "female" ? " selected" : "") + ">女</option>" +
          '<option value="male"' + (p.gender === "male" ? " selected" : "") + ">男</option>" +
        "</select></label>" +
        field("合作領域（選填）", "field", p.field) +
        '<button class="btn" type="submit">送出檔案</button></form>'
    );
  }

  function snowieProfile() {
    var user = guard("snowie");
    if (!user) return;
    var p = SnowStore.profileOf(user.id);
    if (!SnowStore.profileComplete(p)) {
      go("/snowie/setup");
      return;
    }
    var brands = SnowStore.recentBrands(user.id);
    shell(
      "<h2>我的檔案</h2>" +
        '<div class="profile-head">' + penguin(penguinKind(p), "avatar") + "<div><strong>" + esc(p.nickname) + "</strong><p>預設胖墩</p></div></div>" +
        '<form class="stack status-form" data-form="snowie-status">' +
          '<label>狀態<select name="reviewStatus">' +
            ["pending", "approved", "rejected"].map(function (key) {
              return '<option value="' + key + '"' + (p.reviewStatus === key ? " selected" : "") + ">" + reviewStatus[key] + "</option>";
            }).join("") +
          "</select></label>" +
          '<label>合作<select name="collabStatus">' +
            ["open", "paused"].map(function (key) {
              return '<option value="' + key + '"' + (p.collabStatus === key ? " selected" : "") + ">" + collabStatusLabels[key] + "</option>";
            }).join("") +
          "</select></label>" +
          '<button class="btn" type="submit">儲存</button>' +
        "</form>" +
        "<p>帳號 " + esc(p.handle) + " · Instagram " + instagramLink(p.instagram) + "</p>" +
        "<p>追蹤人數 " + esc(p.followers) + "（自填，未經平台即時同步）</p>" +
        "<p>" + esc(p.bio) + "</p>" +
        (p.field ? "<p>合作領域：" + esc(p.field) + "</p>" : "") +
        "<p>近期合作品牌：" + (brands.length ? esc(brands.join("、")) : "尚無，或商家選擇完成後不公開") + "</p>" +
        '<p><a href="#/snowie/setup">修改檔案</a></p>'
    );
  }

  function snowiePublicProfile(userId) {
    var viewer = SnowStore.currentUser();
    if (!viewer) {
      go("/login");
      return;
    }
    var profile = SnowStore.profileOf(userId);
    if (!profile || !SnowStore.profileComplete(profile)) {
      shell("<h2>Snowie 檔案</h2>" + emptyState("找不到這位已建檔的 Snowie。"));
      return;
    }
    if (viewer.role === "snowie" && viewer.id === userId) {
      go("/snowie/profile");
      return;
    }
    if (viewer.role !== "merchant" && viewer.role !== "staff" && viewer.id !== userId) {
      shell("<h2>Snowie 檔案</h2>" + emptyState("請用商家帳號查看 Snowie 檔案。"));
      return;
    }
    var brands = SnowStore.recentBrands(userId);
    shell(
      "<h2>Snowie 檔案</h2>" +
        '<div class="profile-head">' + penguin(penguinKind(profile), "avatar") +
          "<div><strong>" + esc(profile.nickname) + "</strong><p>預設胖墩</p></div></div>" +
        "<p>狀態：" + esc(reviewStatus[profile.reviewStatus] || profile.reviewStatus) + "</p>" +
        "<p>合作：" + esc(collabLabel(profile)) + "</p>" +
        "<p>帳號 " + esc(profile.handle) + " · Instagram " + instagramLink(profile.instagram) + "</p>" +
        "<p>追蹤人數 " + esc(profile.followers) + "（自填，未經平台即時同步）</p>" +
        "<p>" + esc(profile.bio) + "</p>" +
        (profile.field ? "<p>合作領域：" + esc(profile.field) + "</p>" : "") +
        "<p>近期合作品牌：" + (brands.length ? esc(brands.join("、")) : "尚無，或商家選擇完成後不公開") + "</p>"
    );
  }

  function snowieInvites() {
    var user = guard("snowie");
    if (!user) return;
    var p = SnowStore.profileOf(user.id);
    if (!SnowStore.profileComplete(p)) {
      shell("<h2>邀請匣</h2>" + emptyState("建檔完成前不能收邀請。缺一項資料就不能看到邀請內容。") + "<p><a href='#/snowie/setup'>前往建檔</a></p>");
      return;
    }
    var invites = SnowStore.visibleInvitesForSnowie(user.id);
    shell(
      "<h2>邀請匣</h2>" +
        "<p>這裡只列出已核實商家私下發給你的邀請。贈品報名請到" + keepName("冰原選物") + "。</p>" +
        (p.reviewStatus !== "approved" ? "<p>檔案仍在審核或未通過。你可以閱讀邀請，但不能接受。</p>" : "") +
        (invites.length
          ? invites.map(inviteCard).join("")
          : emptyState("目前沒有邀請。"))
    );
  }

  function inviteCard(invite) {
    var campaign = SnowStore.campaignOf(invite.campaignId);
    var merchant = SnowStore.merchantOf(invite.merchantId);
    return (
      '<article class="card invite-card">' + inviteThumb(campaign) +
      "<div><h3>" + merchantLink(merchant) + " · 已核實</h3>" +
      "<p>" + esc(campaign.type) + " · " + esc(campaign.item) + "</p>" +
      "<p>狀態：" + esc(inviteLabels[invite.status] || invite.status) + " · 截止 " + esc(campaign.endDate) + "</p>" +
      '<p><a href="#/snowie/invites/' + esc(invite.id) + '">查看邀請</a></p></div></article>'
    );
  }

  function snowieInviteDetail(id) {
    var user = guard("snowie");
    if (!user) return;
    var invite = SnowStore.visibleInvitesForSnowie(user.id).find(function (item) { return item.id === id; });
    if (!invite) {
      shell("<h2>邀請</h2>" + emptyState("找不到這封邀請，或你還沒完成建檔。"));
      return;
    }
    SnowStore.markInviteRead(id);
    invite = SnowStore.data().invites.find(function (item) { return item.id === id; });
    var campaign = SnowStore.campaignOf(invite.campaignId);
    var merchant = SnowStore.merchantOf(invite.merchantId);
    var profile = SnowStore.profileOf(user.id);
    var canAccept = profile.reviewStatus === "approved" && (invite.status === "sent" || invite.status === "read");
    shell(
      "<h2>邀請詳情</h2>" +
        '<div class="invite-card">' + inviteThumb(campaign) +
        "<div><p>品牌：" + merchantLink(merchant) + " · 已核實</p>" +
        "<p>類型：" + esc(campaign.type) + "</p>" +
        "<p>品項與數量：" + esc(campaign.item) + " · " + esc(campaign.quantity) + "</p></div></div>" +
        "<p>核實只代表身分經過查看，不代表平台保證商品或寄達。</p>" +
        "<p>條件：" + esc(campaign.conditions) + "</p>" +
        "<p>要完成的事：" + esc(campaign.requirements) + "</p>" +
        "<p>期限：" + esc(campaign.startDate) + " 至 " + esc(campaign.endDate) + "</p>" +
        (campaign.mustReturn ? "<p>試用結束需寄回。</p>" : "") +
        "<p>邀請短訊：" + esc(invite.message || "無") + "</p>" +
        "<p>你只看得到自己的這一筆，看不到其他受邀者。</p>" +
        '<p><a href="#/snowie/messages">先私訊問清楚</a></p>' +
        (canAccept
          ? '<div class="entry-row"><button class="btn" data-action="accept-invite" data-id="' + esc(invite.id) + '">接受</button></div>' +
            '<form class="stack" data-form="decline-invite" data-id="' + esc(invite.id) + '">' +
            field("婉拒原因（選填）", "reason", "") +
            '<button class="btn secondary" type="submit">婉拒</button></form>'
          : "<p>目前狀態：" + esc(inviteLabels[invite.status] || invite.status) +
            (profile.reviewStatus !== "approved" ? "。檔案狀態為" + esc(reviewStatus[profile.reviewStatus] || profile.reviewStatus) + "，通過前不能接受。" : "。審核通過且活動未截止時才能接受。") +
            "</p>")
    );
  }

  function snowieCollabs() {
    var user = guard("snowie");
    if (!user) return;
    var rows = SnowStore.data().collabs.filter(function (item) { return item.snowieUserId === user.id; });
    shell(
      "<h2>我的合作</h2>" +
        (rows.length ? rows.map(function (collab) {
          var campaign = SnowStore.campaignOf(collab.campaignId);
          var merchant = SnowStore.merchantOf(collab.merchantId);
          return (
            '<article class="card"><h3>' + esc(campaign.item) + "</h3>" +
            "<p>" + merchantLink(merchant) + " · " + esc(collabLabels[collab.status] || collab.status) + "</p>" +
            "<p>期限 " + esc(campaign.endDate) + "</p>" +
            (collab.proof ? "<p>已提交：" + esc(collab.proof) + "</p>" : "") +
            (collab.merchantNote ? "<p>商家退回：" + esc(collab.merchantNote) + "</p>" : "") +
            (collab.status === "todo" || collab.status === "returned" || collab.status === "overdue"
              ? '<form class="stack" data-form="proof" data-id="' + esc(collab.id) + '">' +
                field("完成說明（貼文連結或文字）", "proof", collab.proof, "textarea", "required") +
                '<button class="btn" type="submit">提交完成說明</button></form>'
              : "") +
            (collab.status === "submitted"
              ? '<button class="btn secondary" data-action="ask-staff" data-id="' + esc(collab.id) + '">商家尚未確認，請員工查看紀錄</button>'
              : "") +
            "</article>"
          );
        }).join("") : emptyState("還沒有已接受的合作。"))
    );
  }

  function messagesPage(threadId) {
    var user = guard();
    if (!user) return;
    if (user.role === "staff") {
      shell("<h2>私訊</h2><p>員工可在需要時查看紀錄。請從活動抽查或審核頁進入相關合作。</p>" + staffThreads());
      return;
    }
    var threads = SnowStore.data().threads.filter(function (thread) {
      return user.role === "merchant" ? thread.merchantId === user.id : thread.snowieUserId === user.id;
    });
    if (user.role === "merchant" && !SnowStore.merchantVerified(user.id)) {
      shell("<h2>私訊</h2><p>核實通過前不能開啟或回覆私訊。</p>");
      return;
    }
    var active = threads.find(function (thread) { return thread.id === threadId; }) || threads[0];
    var list = threads.map(function (thread) {
      var otherId = user.role === "merchant" ? thread.snowieUserId : thread.merchantId;
      var label = user.role === "merchant"
        ? (SnowStore.profileOf(otherId) || {}).nickname
        : (SnowStore.merchantOf(otherId) || {}).brandName;
      var href = (user.role === "merchant" ? "#/merchant/messages/" : "#/snowie/messages/") + thread.id;
      return '<a class="thread-link" href="' + href + '">' + esc(label || "對話") + (thread.blocked ? " · 已封鎖" : "") + "</a>";
    }).join("");
    var pane = "<p>私訊是提案。正式合作仍要掛回一筆寫清數量、條件與期限的活動。</p>";
    if (user.role === "snowie" && !threads.length) {
      pane += "<p>私訊由已核實商家先開啟，或在邀請成立後續談。你不能主動向商家發出第一則私訊。</p>";
    }
    if (active) {
      var messages = SnowStore.data().messages.filter(function (item) { return item.threadId === active.id; });
      pane += messages.map(function (item) {
        var mine = item.fromUserId === user.id;
        return '<p class="bubble' + (mine ? " mine" : "") + '">' + esc(item.body) + "</p>";
      }).join("");
      if (!active.blocked) {
        pane += '<form class="stack" data-form="message" data-id="' + esc(active.id) + '">' +
          field("訊息", "body", "", "textarea", "required") +
          '<button class="btn" type="submit">送出</button></form>';
      } else {
        pane += "<p>這則對話已封鎖。</p>";
      }
      if (user.role === "snowie" && !active.blocked) {
        pane += '<button class="btn secondary" data-action="block" data-id="' + esc(active.merchantId) + '">封鎖此商家的後續私訊與邀請</button>';
      }
    }
    shell("<h2>私訊</h2><div class='thread-list'>" + (list || "<p>尚無對話。</p>") + "</div>" + pane);
  }

  function staffThreads() {
    return SnowStore.data().threads.map(function (thread) {
      var merchant = SnowStore.merchantOf(thread.merchantId);
      var profile = SnowStore.profileOf(thread.snowieUserId);
      return "<p>" + esc((merchant && merchant.brandName) || "") + " 與 " + esc((profile && profile.nickname) || "") + (thread.blocked ? " · 已封鎖" : "") + "</p>";
    }).join("");
  }

  function notificationsPage() {
    var user = guard();
    if (!user) return;
    var items = SnowStore.data().notifications.filter(function (item) { return item.userId === user.id; });
    SnowStore.markNotificationsRead();
    shell(
      "<h2>通知</h2>" +
        (items.length
          ? items.map(function (item) {
              return '<article class="card"><p>' + esc(item.text) + '</p><p><a href="' + esc(item.href) + '">查看</a></p></article>';
            }).join("")
          : emptyState("沒有通知。"))
    );
  }

  function merchantVerify() {
    var user = guard("merchant");
    if (!user) return;
    var m = SnowStore.merchantOf(user.id);
    shell(
      '<div class="page-mascot">' + penguin("stamp", "page") + "</div>" +
        "<h2>商家核實</h2>" +
        "<p>狀態：" + esc(merchantStatus[m.status] || m.status) + "</p>" +
        (m.reason ? "<p>原因：" + esc(m.reason) + "</p>" : "") +
        "<p>通過後才能邀請、私訊，並被視為可合作商家。核實不代表平台保證贈品。</p>" +
        '<form class="stack" data-form="merchant-verify">' +
        field("品牌／公司名稱", "brandName", m.brandName, "text", "required") +
        field("負責人姓名", "ownerName", m.ownerName, "text", "required") +
        field("聯絡方式", "contact", m.contact, "text", "required") +
        field("對外帳號或網站", "publicAccount", m.publicAccount, "text", "required") +
        field("核實說明", "note", m.note, "textarea", "required") +
        '<button class="btn" type="submit">送出核實</button></form>'
    );
  }

  function merchantDesk() {
    var user = guard("merchant");
    if (!user) return;
    var m = SnowStore.merchantOf(user.id);
    if (m.status !== "approved") {
      shell("<h2>商家工作台</h2>" + emptyState("核實通過後，工作台才會打開。審核中可以準備活動草稿。") + "<p><a href='#/merchant/verify'>前往核實</a> · <a href='#/merchant/campaigns/new'>準備活動草稿</a></p>");
      return;
    }
    var campaigns = SnowStore.data().campaigns.filter(function (c) { return c.merchantId === user.id; });
    var pendingInvites = SnowStore.data().invites.filter(function (i) {
      return i.merchantId === user.id && (i.status === "sent" || i.status === "read");
    });
    var waiting = SnowStore.data().collabs.filter(function (c) { return c.merchantId === user.id && c.status === "submitted"; });
    shell(
      '<div class="page-mascot">' + penguin("stamp", "page") + "</div>" +
        "<h2>商家工作台</h2>" +
        "<p>贈品活動與邀請維持免費。平台不代管庫存、不代寄包裹。</p>" +
        '<p><a class="btn" href="#/merchant/campaigns/new">建立活動</a></p>' +
        "<h3>進行中活動</h3>" +
        campaigns.map(function (c) {
          return '<p><a href="#/merchant/campaigns/' + esc(c.id) + '">' + esc(c.item) + "</a> · " + (c.status === "published" ? "已發布" : "草稿") + " · 截止 " + esc(c.endDate) + "</p>";
        }).join("") +
        "<h3>待回覆邀請</h3><p>" + pendingInvites.length + " 封</p>" +
        "<h3>待確認完成</h3>" +
        (waiting.length ? waiting.map(function (collab) {
          var campaign = SnowStore.campaignOf(collab.campaignId);
          var profile = SnowStore.profileOf(collab.snowieUserId);
          return (
            '<article class="card invite-card">' + inviteThumb(campaign) +
            "<div><p>" + snowieLink(profile) + " · " + esc(campaign.item) + "</p>" +
            "<p>" + esc(collab.proof) + "</p>" +
            '<button class="btn" data-action="confirm-collab" data-id="' + esc(collab.id) + '">確認完成</button>' +
            '<form class="stack" data-form="return-collab" data-id="' + esc(collab.id) + '">' +
            field("退回原因", "note", "", "text", "required") +
            '<button class="btn secondary" type="submit">退回並說明還缺什麼</button></form></div></article>'
          );
        }).join("") : emptyState("沒有待確認的完成說明。"))
    );
  }

  function campaignForm(id) {
    var user = guard("merchant");
    if (!user) return;
    var campaign = id ? SnowStore.campaignOf(id) : null;
    if (campaign && campaign.merchantId !== user.id) {
      shell("<h2>活動</h2>" + emptyState("找不到這檔活動。"));
      return;
    }
    campaign = campaign || {
      type: "贈品", item: "", quantity: 1, conditions: "", requirements: "",
      startDate: SnowStore.today(), endDate: "", note: "", hideBrand: false, mustReturn: false,
    };
    shell(
      "<h2>" + (id ? "編輯活動" : "建立活動") + "</h2>" +
        "<p>核實前可以存草稿。發布後才能邀請。贈品活動不收費。</p>" +
        '<form class="stack" data-form="campaign" data-id="' + esc(id || "") + '">' +
        '<label>活動類型<select name="type">' +
        Object.keys(typeLabels).map(function (key) {
          return '<option' + (campaign.type === key ? " selected" : "") + ">" + key + "</option>";
        }).join("") +
        "</select></label>" +
        field("品項", "item", campaign.item, "text", "required") +
        field("數量", "quantity", campaign.quantity, "number", "required min='1'") +
        field("Snowie 須符合的條件", "conditions", campaign.conditions, "textarea", "required") +
        field("完成要求", "requirements", campaign.requirements, "textarea", "required") +
        field("開始日期", "startDate", campaign.startDate, "date", "required") +
        field("截止日期", "endDate", campaign.endDate, "date", "required") +
        field("聯絡備註", "note", campaign.note, "textarea") +
        '<label class="inline"><input type="checkbox" name="mustReturn"' + (campaign.mustReturn ? " checked" : "") + "> 試用結束需寄回</label>" +
        '<label class="inline"><input type="checkbox" name="hideBrand"' + (campaign.hideBrand ? " checked" : "") + "> 完成後不顯示於 Snowie 檔案</label>" +
        '<div class="entry-row"><button class="btn secondary" type="submit" name="mode" value="draft">儲存草稿</button>' +
        '<button class="btn" type="submit" name="mode" value="publish">發布</button></div></form>'
    );
  }

  function campaignDetail(id) {
    var user = guard();
    if (!user) return;
    var campaign = SnowStore.campaignOf(id);
    if (!campaign) {
      shell("<h2>活動</h2>" + emptyState("找不到這檔活動。"));
      return;
    }
    if (user.role === "snowie") {
      var invite = SnowStore.data().invites.find(function (item) {
        return item.campaignId === id && item.snowieUserId === user.id;
      });
      if (!invite) {
        shell("<h2>活動</h2><p>你只能查看自己被邀請的活動。</p>");
        return;
      }
      go("/snowie/invites/" + invite.id);
      return;
    }
    if (user.role === "merchant" && campaign.merchantId !== user.id) {
      shell("<h2>活動</h2><p>你只能查看自己的活動。</p>");
      return;
    }
    if (user.role !== "merchant" && user.role !== "staff") {
      shell("<h2>活動</h2><p>沒有權限。</p>");
      return;
    }
    var invites = SnowStore.data().invites.filter(function (item) { return item.campaignId === id; });
    shell(
      "<h2>" + esc(campaign.item) + "</h2>" +
        '<div class="invite-card">' + inviteThumb(campaign) +
        "<div><p>" + esc(campaign.type) + " · 數量 " + esc(campaign.quantity) + " · " + (campaign.status === "published" ? "已發布" : "草稿") + "</p></div></div>" +
        "<p>條件：" + esc(campaign.conditions) + "</p>" +
        "<p>完成要求：" + esc(campaign.requirements) + "</p>" +
        "<p>期限：" + esc(campaign.startDate) + " 至 " + esc(campaign.endDate) + "</p>" +
        (campaign.staffFlag ? "<p>員工抽查：" + esc(campaign.staffFlag) + "</p>" : "") +
        (user.role === "merchant" && campaign.status === "published"
          ? '<p><a href="#/merchant/invite?campaign=' + esc(campaign.id) + '">邀請 Snowie</a></p>'
          : "") +
        "<h3>邀請名單</h3>" +
        (invites.length ? invites.map(function (invite) {
          var profile = invite.snowieUserId ? SnowStore.profileOf(invite.snowieUserId) : null;
          var name = profile && SnowStore.profileComplete(profile) ? snowieLink(profile) : esc(invite.email) + "（尚未完成建檔，不顯示追蹤人數）";
          return (
            '<article class="card invite-card">' + inviteThumb(campaign) +
            "<div><p>" + name + " · " + esc(inviteLabels[invite.status] || invite.status) + "</p>" +
            (invite.declineReason ? "<p>婉拒原因：" + esc(invite.declineReason) + "</p>" : "") +
            (user.role === "merchant" && (invite.status === "sent" || invite.status === "read")
              ? '<button class="btn secondary" data-action="remind" data-id="' + esc(invite.id) + '">' + (invite.reminded ? "已提醒過" : "再提醒一次") + "</button>"
              : "") +
            "</div></article>"
          );
        }).join("") : emptyState("還沒有邀請。"))
    );
  }

  function findSnowie() {
    var user = guard("merchant");
    if (!user) return;
    if (!SnowStore.merchantVerified(user.id)) {
      shell("<h2>找 Snowie</h2><p>核實通過後才能搜尋已完成建檔的 Snowie。</p>");
      return;
    }
    var q = new URLSearchParams(location.hash.split("?")[1] || "").get("q") || "";
    var results = [];
    var error = "";
    try { results = SnowStore.searchSnowies(q); } catch (e) { error = e.message; }
    shell(
      "<h2>找 Snowie</h2>" +
        "<p>可用暱稱、Instagram 帳名或關鍵字尋找已完成建檔的人。未完成建檔者不會出現。第一版不做推薦排序。</p>" +
        '<form class="stack" data-form="search"><label>搜尋<input name="q" value="' + esc(q) + '"></label><button class="btn" type="submit">搜尋</button></form>' +
        (error ? '<p class="flash">' + esc(error) + "</p>" : "") +
        results.map(function (profile) {
          return (
            '<article class="card"><div class="profile-head">' + penguin(penguinKind(profile), "avatar") +
            "<div><strong>" + snowieLink(profile) + "</strong><p>" + instagramLink(profile.instagram) + " · 預設胖墩</p></div></div>" +
            "<p>追蹤人數 " + esc(profile.followers) + "（自填，未經平台即時同步）</p>" +
            "<p>" + esc(profile.bio) + "</p>" +
            '<div class="entry-row"><a class="btn" href="#/merchant/invite?snowie=' + esc(profile.userId) + '">邀請</a>' +
            '<button class="btn secondary" data-action="open-thread" data-id="' + esc(profile.userId) + '">開啟私訊</button></div></article>'
          );
        }).join("")
    );
  }

  function invitePage() {
    var user = guard("merchant");
    if (!user) return;
    if (!SnowStore.merchantVerified(user.id)) {
      shell("<h2>邀請 Snowie</h2><p>核實通過後才能發出私人邀請。</p>");
      return;
    }
    var params = new URLSearchParams(location.hash.split("?")[1] || "");
    var campaigns = SnowStore.data().campaigns.filter(function (c) {
      return c.merchantId === user.id && c.status === "published";
    });
    var people = SnowStore.searchSnowies("");
    var preselect = params.get("snowie") || "";
    var campaignId = params.get("campaign") || (campaigns[0] && campaigns[0].id) || "";
    shell(
      "<h2>邀請 Snowie</h2>" +
        "<p>可一次邀請多名已建檔 Snowie，或輸入電子郵件。沒有公開報名。</p>" +
        '<form class="stack" data-form="invite">' +
        '<label>活動<select name="campaignId" required>' +
        campaigns.map(function (c) {
          return '<option value="' + esc(c.id) + '"' + (c.id === campaignId ? " selected" : "") + ">" + esc(c.item) + "</option>";
        }).join("") +
        "</select></label>" +
        "<fieldset><legend>已建檔 Snowie</legend>" +
        people.map(function (profile) {
          return '<label class="inline"><input type="checkbox" name="snowie" value="' + esc(profile.userId) + '"' +
            (profile.userId === preselect ? " checked" : "") + "> " + esc(profile.nickname) + " · @" + esc(profile.instagram) + "</label>";
        }).join("") +
        "</fieldset>" +
        field("電子郵件（可多個，以逗號分隔）", "emails", "") +
        field("邀請短訊", "message", "", "textarea") +
        '<button class="btn" type="submit">送出私人邀請</button></form>'
    );
  }

  function merchantProfile() {
    var user = guard("merchant");
    if (!user) return;
    var m = SnowStore.merchantOf(user.id);
    shell(
      "<h2>商家檔案</h2>" +
        "<p>" + esc(m.brandName || "尚未填寫品牌名") + "</p>" +
        "<p>核實狀態：" + esc(merchantStatus[m.status] || m.status) + "</p>" +
        "<p>負責人：" + esc(m.ownerName || "—") + "</p>" +
        "<p>聯絡方式：" + esc(m.contact || "—") + "</p>" +
        "<p>對外帳號：" + instagramLink(m.publicAccount) + "</p>" +
        "<p>受邀 Snowie 只看得到品牌名、核實標記與該次活動內容，看不到內部聯絡電話。</p>"
    );
  }

  function staffQueue() {
    var user = guard("staff");
    if (!user) return;
    var merchants = SnowStore.data().merchants.filter(function (m) {
      return m.status === "pending" || m.status === "needs_info";
    });
    var profiles = SnowStore.data().profiles.filter(function (p) {
      return p.reviewStatus === "pending" || p.reviewStatus === "rejected";
    });
    shell(
      "<h2>審核佇列</h2>" +
        "<p>員工核對商家身分與 Snowie 的公開 Instagram。不替商家挑選中選名單，也不代談價錢。</p>" +
        "<h3>商家核實</h3>" +
        (merchants.length ? merchants.map(function (m) {
          return reviewCard("merchant", m.userId, m.brandName || "未命名品牌", [
            "負責人 " + m.ownerName,
            "聯絡 " + m.contact,
            "對外 " + m.publicAccount,
            m.note,
            "狀態 " + (merchantStatus[m.status] || m.status),
          ]);
        }).join("") : emptyState("沒有待審商家。")) +
        "<h3>Snowie 抽查</h3>" +
        (profiles.length ? profiles.map(function (p) {
          return reviewCard("snowie", p.userId, p.nickname || p.handle, [
            "Instagram @" + p.instagram,
            "追蹤人數 " + p.followers + "（自填，未經平台即時同步）",
            p.bio,
            "狀態 " + (reviewStatus[p.reviewStatus] || p.reviewStatus),
          ]);
        }).join("") : emptyState("沒有待抽查的 Snowie。"))
    );
  }

  function reviewCard(kind, id, title, lines) {
    return (
      '<article class="card"><h3>' + esc(title) + "</h3>" +
      lines.map(function (line) { return "<p>" + esc(line) + "</p>"; }).join("") +
      '<form class="stack" data-form="review" data-kind="' + kind + '" data-id="' + esc(id) + '">' +
      field("給當事人看的理由", "reason", "") +
      '<div class="entry-row">' +
      '<button class="btn" name="decision" value="approved" type="submit">通過</button>' +
      '<button class="btn secondary" name="decision" value="needs_info" type="submit">需補件</button>' +
      '<button class="btn secondary" name="decision" value="rejected" type="submit">拒絕</button>' +
      "</div></form></article>"
    );
  }

  function staffAccounts() {
    var user = guard("staff");
    if (!user) return;
    shell(
      "<h2>帳號與檢舉</h2>" +
        SnowStore.data().users.filter(function (item) { return item.role !== "staff"; }).map(function (item) {
          return (
            '<article class="card"><p>' + esc(item.email) + " · " + esc(item.role) + (item.paused ? " · 已暫停" : "") + "</p>" +
            '<button class="btn secondary" data-action="pause" data-id="' + esc(item.id) + '" data-paused="' + (item.paused ? "0" : "1") + '">' +
            (item.paused ? "恢復帳號" : "暫停帳號") + "</button></article>"
          );
        }).join("") +
        "<h3>檢舉與封鎖紀錄</h3>" +
        SnowStore.data().reports.map(function (report) {
          return "<p>" + esc(report.reason) + " · " + esc(report.status) + "</p>";
        }).join("")
    );
  }

  function staffCampaigns() {
    var user = guard("staff");
    if (!user) return;
    shell(
      "<h2>活動抽查</h2>" +
        "<p>查看數量與描述是否可疑、過期是否仍在邀請。員工不代為中選。</p>" +
        SnowStore.data().campaigns.map(function (campaign) {
          var merchant = SnowStore.merchantOf(campaign.merchantId);
          return (
            '<article class="card"><h3>' + esc(campaign.item) + "</h3>" +
            "<p>" + esc((merchant && merchant.brandName) || "") + " · 數量 " + esc(campaign.quantity) + " · 截止 " + esc(campaign.endDate) + "</p>" +
            "<p>" + esc(campaign.conditions) + "</p>" +
            (campaign.staffFlag ? "<p>目前標記：" + esc(campaign.staffFlag) + "</p>" : "") +
            '<form class="stack" data-form="flag" data-id="' + esc(campaign.id) + '">' +
            field("抽查說明", "flag", campaign.staffFlag || "") +
            '<button class="btn secondary" type="submit">記下抽查</button></form></article>'
          );
        }).join("") +
        "<h3>請員工查看的合作</h3>" +
        SnowStore.data().collabs.filter(function (c) { return c.staffAsked; }).map(function (c) {
          return "<p>" + esc(c.id) + " · " + esc(collabLabels[c.status] || c.status) + "</p>";
        }).join("")
    );
  }

  function oraclePage() {
    if (!window.SnowOracle) {
      shell("<h2>胖墩占卜師</h2><p>牌庫打不開。</p>");
      return;
    }
    SnowOracle.ensure(ASSET, function () {
      if (route().split("?")[0] === "/oracle") shell(SnowOracle.pageHtml(ASSET));
    });
    shell(SnowOracle.pageHtml(ASSET));
  }

  function render() {
    SnowStore.reload();
    var path = route().split("?")[0];
    var parts = path.split("/").filter(Boolean);
    if (path === "/" || path === "") return coverPage();
    if (path === "/home") return homePage();
    if (path === "/login") return authPage("login");
    if (path === "/register") return authPage("register");
    if (path === "/guide") return guidePage();
    if (path === "/contact") return contactPage();
    if (path === "/giveaways") return giveawayPage();
    if (path === "/oracle") return oraclePage();
    if (parts[0] === "shops" && parts[1]) return shopPage(parts[1]);
    if (parts[0] === "snowies" && parts[1]) return snowiePublicProfile(parts[1]);
    if (path === "/snowie/setup") return snowieSetup();
    if (path === "/snowie/profile") return snowieProfile();
    if (path === "/snowie/invites") return snowieInvites();
    if (parts[0] === "snowie" && parts[1] === "invites" && parts[2]) return snowieInviteDetail(parts[2]);
    if (path === "/snowie/collabs") return snowieCollabs();
    if (path === "/snowie/messages" || (parts[0] === "snowie" && parts[1] === "messages")) return messagesPage(parts[2]);
    if (path === "/snowie/notifications") return notificationsPage();
    if (path === "/merchant/verify") return merchantVerify();
    if (path === "/merchant/desk") return merchantDesk();
    if (path === "/merchant/campaigns/new") return campaignForm("");
    if (parts[0] === "merchant" && parts[1] === "campaigns" && parts[2]) return campaignDetail(parts[2]);
    if (path.indexOf("/merchant/invite") === 0) return invitePage();
    if (path.indexOf("/merchant/find") === 0) return findSnowie();
    if (path === "/merchant/messages" || (parts[0] === "merchant" && parts[1] === "messages")) return messagesPage(parts[2]);
    if (path === "/merchant/profile") return merchantProfile();
    if (path === "/staff/queue") return staffQueue();
    if (path === "/staff/accounts") return staffAccounts();
    if (path === "/staff/campaigns") return staffCampaigns();
    if (path === "/notifications") return notificationsPage();
    shell("<h2>找不到這一頁</h2>" + emptyState("這一頁不存在。") + "<p><a href='#/home'>回首頁</a></p>");
  }

  function formData(form) {
    return new FormData(form);
  }

  document.addEventListener("submit", function (event) {
    var form = event.target;
    if (!(form instanceof HTMLFormElement) || !form.dataset.form) return;
    event.preventDefault();
    var data = formData(form);
    try {
      if (form.dataset.form === "login") {
        var user = SnowStore.login(data.get("email"), data.get("password"));
        go(homeFor(user).slice(1));
        return;
      }
      if (form.dataset.form === "register") {
        var created = SnowStore.register(data.get("email"), data.get("password"), data.get("role"));
        go(created.role === "snowie" ? "/snowie/setup" : "/merchant/verify");
        return;
      }
      if (form.dataset.form === "snowie-profile") {
        SnowStore.saveSnowieProfile({
          handle: data.get("handle"),
          nickname: data.get("nickname"),
          instagram: data.get("instagram"),
          followers: data.get("followers"),
          bio: data.get("bio"),
          field: data.get("field"),
          gender: data.get("gender"),
        });
        setFlash("檔案已儲存。");
        go("/snowie/profile");
        return;
      }
      if (form.dataset.form === "snowie-status") {
        SnowStore.saveSnowieStatus({
          reviewStatus: data.get("reviewStatus"),
          collabStatus: data.get("collabStatus"),
        });
        setFlash("狀態與合作已更新。");
        render();
        return;
      }
      if (form.dataset.form === "merchant-verify") {
        SnowStore.saveMerchantVerification({
          brandName: data.get("brandName"),
          ownerName: data.get("ownerName"),
          contact: data.get("contact"),
          publicAccount: data.get("publicAccount"),
          note: data.get("note"),
        });
        setFlash("核實資料已送出，狀態為審核中。");
        render();
        return;
      }
      if (form.dataset.form === "campaign") {
        var submitter = event.submitter;
        var publish = submitter && submitter.value === "publish";
        var saved = SnowStore.saveCampaign({
          id: form.dataset.id || "",
          type: data.get("type"),
          item: data.get("item"),
          quantity: data.get("quantity"),
          conditions: data.get("conditions"),
          requirements: data.get("requirements"),
          startDate: data.get("startDate"),
          endDate: data.get("endDate"),
          note: data.get("note"),
          hideBrand: data.get("hideBrand") === "on",
          mustReturn: data.get("mustReturn") === "on",
        }, publish);
        setFlash(publish ? "活動已發布，可以開始邀請。" : "草稿已儲存。");
        go("/merchant/campaigns/" + saved.id);
        return;
      }
      if (form.dataset.form === "search") {
        go("/merchant/find?q=" + encodeURIComponent(data.get("q") || ""));
        return;
      }
      if (form.dataset.form === "giveaway-search") {
        go("/giveaways?q=" + encodeURIComponent(data.get("q") || "") + "&sort=" + encodeURIComponent(data.get("sort") || "deadline"));
        return;
      }
      if (form.dataset.form === "invite") {
        var ids = data.getAll("snowie");
        SnowStore.sendInvites(data.get("campaignId"), ids, data.get("emails"), data.get("message"));
        setFlash("私人邀請已送出。");
        go("/merchant/campaigns/" + data.get("campaignId"));
        return;
      }
      if (form.dataset.form === "decline-invite") {
        SnowStore.respondInvite(form.dataset.id, false, data.get("reason"));
        setFlash("已婉拒這封邀請。");
        go("/snowie/invites");
        return;
      }
      if (form.dataset.form === "proof") {
        SnowStore.submitProof(form.dataset.id, data.get("proof"));
        setFlash("完成說明已提交。");
        render();
        return;
      }
      if (form.dataset.form === "return-collab") {
        SnowStore.reviewCollab(form.dataset.id, false, data.get("note"));
        setFlash("已退回，並留下說明。");
        render();
        return;
      }
      if (form.dataset.form === "message") {
        SnowStore.sendMessage(form.dataset.id, data.get("body"));
        render();
        return;
      }
      if (form.dataset.form === "review") {
        var decision = event.submitter ? event.submitter.value : "approved";
        if (form.dataset.kind === "merchant") SnowStore.staffDecideMerchant(form.dataset.id, decision, data.get("reason"));
        else SnowStore.staffDecideSnowie(form.dataset.id, decision === "needs_info" ? "rejected" : decision, data.get("reason"));
        setFlash("審核結果已記下。");
        render();
        return;
      }
      if (form.dataset.form === "flag") {
        SnowStore.flagCampaign(form.dataset.id, data.get("flag"));
        setFlash("抽查說明已記下。");
        render();
      }
    } catch (error) {
      setFlash(error.message || "無法完成。");
      render();
    }
  });

  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-action]");
    if (!button) return;
    var action = button.getAttribute("data-action");
    try {
      if (window.SnowOracle && action.indexOf("oracle-") === 0) {
        SnowOracle.handle(action, button, document.getElementById("view"));
        render();
        return;
      }
      if (action === "toggle-menu") {
        var menu = document.getElementById("site-menu");
        var open = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", open ? "false" : "true");
        if (menu) menu.hidden = open;
        return;
      }
      if (action === "signup-giveaway") {
        SnowStore.signupGiveaway(button.getAttribute("data-id"));
        setFlash("已報名，名額已更新。");
        render();
        return;
      }
      if (action === "logout") {
        SnowStore.logout();
        go("/");
        return;
      }
      if (action === "reset") {
        SnowStore.reset();
        setFlash("示範資料已重設。");
        go("/");
        return;
      }
      if (action === "accept-invite") {
        SnowStore.respondInvite(button.getAttribute("data-id"), true, "");
        setFlash("已接受，這筆合作進入待完成。");
        go("/snowie/collabs");
        return;
      }
      if (action === "confirm-collab") {
        SnowStore.reviewCollab(button.getAttribute("data-id"), true, "");
        setFlash("已確認完成。");
        render();
        return;
      }
      if (action === "ask-staff") {
        SnowStore.askStaff(button.getAttribute("data-id"));
        setFlash("已請員工查看這筆紀錄。");
        render();
        return;
      }
      if (action === "remind") {
        SnowStore.remindInvite(button.getAttribute("data-id"));
        setFlash("已提醒一次。");
        render();
        return;
      }
      if (action === "open-thread") {
        var thread = SnowStore.openThread(button.getAttribute("data-id"));
        go("/merchant/messages/" + thread.id);
        return;
      }
      if (action === "block") {
        SnowStore.blockMerchant(button.getAttribute("data-id"));
        setFlash("已封鎖此商家。員工看得到這筆紀錄。");
        render();
        return;
      }
      if (action === "pause") {
        SnowStore.setPaused(button.getAttribute("data-id"), button.getAttribute("data-paused") === "1");
        setFlash("帳號狀態已更新。");
        render();
      }
    } catch (error) {
      setFlash(error.message || "無法完成。");
      render();
    }
  });

  document.addEventListener("change", function (event) {
    var select = event.target;
    if (!(select instanceof HTMLSelectElement) || select.name !== "sort") return;
    var form = select.form;
    if (!form || form.dataset.form !== "giveaway-search") return;
    var data = new FormData(form);
    go("/giveaways?q=" + encodeURIComponent(data.get("q") || "") + "&sort=" + encodeURIComponent(data.get("sort") || "deadline"));
  });

  document.addEventListener("click", function (event) {
    var menu = document.getElementById("site-menu");
    var toggle = document.querySelector(".menu-btn");
    if (!menu || menu.hidden || !toggle) return;
    if (event.target.closest(".menu-wrap")) return;
    menu.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
  });
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    var menu = document.getElementById("site-menu");
    var toggle = document.querySelector(".menu-btn");
    if (!menu || menu.hidden || !toggle) return;
    menu.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
  });

  window.addEventListener("hashchange", render);
  applyTheme(currentTheme());
  render();
})();
