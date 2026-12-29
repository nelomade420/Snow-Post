(function (global) {
  var KEY = "snow-post-mvp-v1";

  function uid(prefix) {
    return prefix + "-" + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
  }

  function today() {
    return new Date().toISOString().slice(0, 10);
  }

  function nowIso() {
    return new Date().toISOString();
  }

  function seed() {
    return {
      sessionUserId: null,
      users: [
        { id: "u-snowie", email: "snowie@snowpost.sample", password: "snowpost", role: "snowie", paused: false },
        { id: "u-snowie-review", email: "review@snowpost.sample", password: "snowpost", role: "snowie", paused: false },
        { id: "u-brand", email: "brand@snowpost.sample", password: "snowpost", role: "merchant", paused: false },
        { id: "u-brand-new", email: "newbrand@snowpost.sample", password: "snowpost", role: "merchant", paused: false },
        { id: "u-staff", email: "staff@snowpost.sample", password: "snowpost", role: "staff", paused: false },
      ],
      profiles: [
        {
          userId: "u-snowie",
          handle: "xiaoxue",
          nickname: "小雪",
          instagram: "xiaoxue.snow",
          followers: 12800,
          bio: "分享冬季穿搭與居家小物。",
          field: "穿搭",
          gender: "female",
          reviewStatus: "approved",
          collabStatus: "open",
          reviewNote: "",
        },
        {
          userId: "u-snowie-review",
          handle: "pending_snow",
          nickname: "待審雪",
          instagram: "pending.snow",
          followers: 3200,
          bio: "剛完成建檔，等待抽查。",
          field: "",
          gender: "male",
          reviewStatus: "pending",
          collabStatus: "open",
          reviewNote: "",
        },
      ],
      merchants: [
        {
          userId: "u-brand",
          brandName: "霜岸衣選",
          ownerName: "林澄",
          contact: "brand@snowpost.sample",
          publicAccount: "https://instagram.com/frostshore.cloth",
          note: "冬季衣著店，公開帳號可對上品牌名。",
          category: "冬季衣著",
          image: "merchant-frostshore.jpg",
          intro: "霜岸衣選做圍巾、帽子與輕便衣物，樣品只用於示範。",
          status: "approved",
          reason: "",
        },
        {
          userId: "u-brand-new",
          brandName: "",
          ownerName: "",
          contact: "",
          publicAccount: "",
          note: "",
          status: "draft",
          reason: "",
        },
      ],
      campaigns: [
        {
          id: "c-scarf",
          merchantId: "u-brand",
          type: "贈品",
          item: "羊毛圍巾",
          quantity: 3,
          conditions: "公開 Instagram，近期有穿搭內容",
          requirements: "發布一則貼文或限時動態，並提交連結",
          startDate: "2026-12-20",
          endDate: "2027-01-20",
          note: "寄送地址於接受後以私訊交換。平台不代寄。",
          image: "goods-scarf.jpg",
          hideBrand: false,
          mustReturn: false,
          status: "published",
          staffFlag: "",
        },
        {
          id: "c-yoga",
          merchantId: "u-brand",
          type: "試用",
          item: "瑜珈服一套",
          quantity: 2,
          conditions: "願意拍攝試穿",
          requirements: "試用後提交心得連結，衣物需寄回",
          startDate: "2026-12-01",
          endDate: "2026-12-15",
          note: "試用結束寄回。",
          image: "goods-yoga.jpg",
          hideBrand: true,
          mustReturn: true,
          status: "published",
          staffFlag: "截止日期已過，請確認是否仍在邀請",
        },
      ],
      invites: [
        {
          id: "i-scarf",
          campaignId: "c-scarf",
          merchantId: "u-brand",
          snowieUserId: "u-snowie",
          email: "snowie@snowpost.sample",
          message: "想邀請你試戴這季圍巾。",
          status: "sent",
          reminded: false,
          declineReason: "",
          createdAt: "2026-12-28T04:00:00.000Z",
        },
        {
          id: "i-yoga",
          campaignId: "c-yoga",
          merchantId: "u-brand",
          snowieUserId: "u-snowie",
          email: "snowie@snowpost.sample",
          message: "瑜珈服試用邀請。",
          status: "accepted",
          reminded: false,
          declineReason: "",
          createdAt: "2026-12-02T04:00:00.000Z",
        },
        {
          id: "i-pending-profile",
          campaignId: "c-scarf",
          merchantId: "u-brand",
          snowieUserId: "u-snowie-review",
          email: "review@snowpost.sample",
          message: "圍巾合作邀請。",
          status: "sent",
          reminded: false,
          declineReason: "",
          createdAt: "2026-12-28T05:00:00.000Z",
        },
      ],
      collabs: [
        {
          id: "k-yoga",
          inviteId: "i-yoga",
          campaignId: "c-yoga",
          snowieUserId: "u-snowie",
          merchantId: "u-brand",
          status: "overdue",
          proof: "",
          merchantNote: "",
          staffAsked: false,
        },
      ],
      threads: [
        {
          id: "t-brand-snowie",
          merchantId: "u-brand",
          snowieUserId: "u-snowie",
          blocked: false,
        },
      ],
      messages: [
        {
          id: "m-1",
          threadId: "t-brand-snowie",
          fromUserId: "u-brand",
          body: "這次圍巾是贈品，數量與期限以活動頁為準。",
          at: "2026-12-28T04:10:00.000Z",
        },
      ],
      notifications: [
        {
          id: "n-1",
          userId: "u-snowie",
          text: "霜岸衣選邀請你參加「羊毛圍巾」贈品活動。",
          read: false,
          at: "2026-12-28T04:00:00.000Z",
          href: "#/snowie/invites/i-scarf",
        },
        {
          id: "n-2",
          userId: "u-snowie",
          text: "瑜珈服試用已過截止日期，合作標為逾期。",
          read: false,
          at: "2026-12-16T00:00:00.000Z",
          href: "#/snowie/collabs",
        },
        {
          id: "n-3",
          userId: "u-snowie-review",
          text: "你的檔案正在資料審核中，通過前可以看邀請，但不能接受。",
          read: false,
          at: "2026-12-28T03:00:00.000Z",
          href: "#/snowie/profile",
        },
      ],
      reports: [
        {
          id: "r-1",
          fromUserId: "u-snowie",
          targetUserId: "u-brand-new",
          reason: "尚未核實的帳號來信詢問合作。示範檢舉。",
          status: "open",
        },
      ],
      mailLog: [],
      giveaways: sampleGiveaways(),
    };
  }

  function sampleGiveaways() {
    return [
      {
        id: "g-scarf",
        merchantId: "u-brand",
        item: "羊毛圍巾",
        image: "goods-scarf.jpg",
        slots: 10,
        seedCount: 7,
        deadline: "2027-01-20",
        note: "冬季羊毛圍巾一條，示範贈品。",
        signups: [],
      },
      {
        id: "g-yoga",
        merchantId: "u-brand",
        item: "瑜珈服一套",
        image: "goods-yoga.jpg",
        slots: 10,
        seedCount: 10,
        deadline: "2027-02-15",
        note: "瑜珈上衣、長褲與瑜珈墊，示範贈品。",
        signups: [],
      },
      {
        id: "g-gloves",
        merchantId: "u-brand",
        item: "雪松手套",
        image: "goods-gloves.jpg",
        slots: 6,
        seedCount: 1,
        deadline: "2027-03-10",
        note: "針織手套一雙，示範贈品。",
        signups: [],
      },
      {
        id: "g-beanie",
        merchantId: "u-brand",
        item: "雪絨毛帽",
        image: "goods-beanie.jpg",
        slots: 8,
        seedCount: 3,
        deadline: "2026-12-15",
        note: "報名已截止的示範贈品。",
        signups: [],
      },
      {
        id: "g-unverified",
        merchantId: "u-brand-new",
        item: "未核實試用品",
        image: "goods-beanie.jpg",
        slots: 5,
        seedCount: 1,
        deadline: "2027-03-01",
        note: "未核實商家的贈品不應公開。",
        signups: [],
      },
    ];
  }

  function migrate(data) {
    if (!data || typeof data !== "object") return seed();
    var fresh = seed();
    if (!Array.isArray(data.giveaways) || !data.giveaways.length) data.giveaways = fresh.giveaways;
    fresh.giveaways.forEach(function (item) {
      if (!data.giveaways.some(function (giveaway) { return giveaway.id === item.id; })) data.giveaways.push(item);
    });
    (data.merchants || []).forEach(function (merchant) {
      if (merchant.userId !== "u-brand") return;
      if (!merchant.brandName || merchant.brandName === "冰原選物") merchant.brandName = "霜岸衣選";
      if (merchant.publicAccount === "https://instagram.com/icefield.select") {
        merchant.publicAccount = "https://instagram.com/frostshore.cloth";
      }
      merchant.category = merchant.category || "冬季衣著";
      merchant.image = merchant.image || "merchant-frostshore.jpg";
      merchant.intro = merchant.intro || "霜岸衣選做圍巾、帽子與輕便衣物，樣品只用於示範。";
    });
    (data.notifications || []).forEach(function (item) {
      if (item.text && item.text.indexOf("冰原選物邀請你") === 0) {
        item.text = item.text.replace("冰原選物", "霜岸衣選");
      }
    });
    (data.profiles || []).forEach(function (profile) {
      if (profile.gender === "male" || profile.gender === "female") return;
      profile.gender = profile.userId === "u-snowie-review" ? "male" : "female";
    });
    (data.campaigns || []).forEach(function (campaign) {
      if (campaign.image) return;
      var match = (data.giveaways || []).find(function (item) {
        return item.merchantId === campaign.merchantId && item.item === campaign.item && item.image;
      });
      if (match) campaign.image = match.image;
      else if (campaign.item === "羊毛圍巾") campaign.image = "goods-scarf.jpg";
      else if (campaign.item === "瑜珈服一套") campaign.image = "goods-yoga.jpg";
    });
    return data;
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) return migrate(JSON.parse(raw));
    } catch (e) {}
    var data = seed();
    save(data);
    return data;
  }

  function save(data) {
    localStorage.setItem(KEY, JSON.stringify(data));
  }

  function reset() {
    var data = seed();
    save(data);
    return data;
  }

  var db = load();

  function persist() {
    refreshDeadlines(db);
    save(db);
  }

  function userById(id) {
    return db.users.find(function (u) { return u.id === id; }) || null;
  }

  function userByEmail(email) {
    var key = String(email || "").trim().toLowerCase();
    return db.users.find(function (u) { return u.email === key; }) || null;
  }

  function profileOf(userId) {
    return db.profiles.find(function (p) { return p.userId === userId; }) || null;
  }

  function merchantOf(userId) {
    return db.merchants.find(function (m) { return m.userId === userId; }) || null;
  }

  function campaignOf(id) {
    return db.campaigns.find(function (c) { return c.id === id; }) || null;
  }

  function profileComplete(profile) {
    return !!(
      profile &&
      profile.handle &&
      profile.nickname &&
      profile.instagram &&
      String(profile.followers) !== "" &&
      profile.followers !== null &&
      profile.bio &&
      (profile.gender === "male" || profile.gender === "female")
    );
  }

  function merchantVerified(userId) {
    var m = merchantOf(userId);
    var u = userById(userId);
    return !!(m && m.status === "approved" && u && !u.paused);
  }

  function notify(userId, text, href) {
    db.notifications.unshift({
      id: uid("n"),
      userId: userId,
      text: text,
      read: false,
      at: nowIso(),
      href: href || "#/",
    });
  }

  function refreshDeadlines(data) {
    var day = today();
    data.collabs.forEach(function (collab) {
      var campaign = data.campaigns.find(function (c) { return c.id === collab.campaignId; });
      if (!campaign) return;
      if (
        (collab.status === "todo" || collab.status === "returned") &&
        campaign.endDate < day
      ) {
        collab.status = "overdue";
      }
    });
    data.invites.forEach(function (invite) {
      var campaign = data.campaigns.find(function (c) { return c.id === invite.campaignId; });
      if (!campaign) return;
      if ((invite.status === "sent" || invite.status === "read") && campaign.endDate < day) {
        invite.status = "expired";
      }
    });
  }

  function currentUser() {
    return db.sessionUserId ? userById(db.sessionUserId) : null;
  }

  function requireUser() {
    var user = currentUser();
    if (!user) throw new Error("請先登入。");
    if (user.paused && user.role !== "staff") throw new Error("此帳號已暫停，請等候員工查看。");
    return user;
  }

  function register(email, password, role) {
    email = String(email || "").trim().toLowerCase();
    password = String(password || "");
    if (!email || !password) throw new Error("請填電子郵件與密碼。");
    if (role !== "snowie" && role !== "merchant") throw new Error("請選擇 Snowie 或商家。");
    if (userByEmail(email)) throw new Error("這個電子郵件已綁定一個身分，不能重複註冊。");
    var user = { id: uid("u"), email: email, password: password, role: role, paused: false };
    db.users.push(user);
    if (role === "snowie") {
      db.profiles.push({
        userId: user.id,
        handle: "",
        nickname: "",
        instagram: "",
        followers: "",
        bio: "",
        field: "",
        gender: "",
        reviewStatus: "incomplete",
        collabStatus: "open",
        reviewNote: "",
      });
    } else {
      db.merchants.push({
        userId: user.id,
        brandName: "",
        ownerName: "",
        contact: email,
        publicAccount: "",
        note: "",
        status: "draft",
        reason: "",
        category: "",
        image: "",
        intro: "",
      });
    }
    db.invites.forEach(function (invite) {
      if (!invite.snowieUserId && invite.email === email && role === "snowie") {
        invite.snowieUserId = user.id;
      }
    });
    db.sessionUserId = user.id;
    persist();
    return user;
  }

  function login(email, password) {
    var user = userByEmail(email);
    if (!user || user.password !== String(password || "")) {
      throw new Error("電子郵件或密碼不正確。");
    }
    db.sessionUserId = user.id;
    persist();
    return user;
  }

  function logout() {
    db.sessionUserId = null;
    persist();
  }

  function saveSnowieProfile(fields) {
    var user = requireUser();
    if (user.role !== "snowie") throw new Error("只有 Snowie 能編輯這份檔案。");
    var profile = profileOf(user.id);
    var nextIg = String(fields.instagram || "").trim().replace(/^@/, "");
    var igChanged = profile.instagram && nextIg && profile.instagram !== nextIg;
    profile.handle = String(fields.handle || "").trim();
    profile.nickname = String(fields.nickname || "").trim();
    profile.instagram = nextIg;
    profile.followers = fields.followers === "" ? "" : Number(fields.followers);
    profile.bio = String(fields.bio || "").trim();
    profile.field = String(fields.field || "").trim();
    profile.gender = fields.gender === "male" || fields.gender === "female" ? fields.gender : "";
    if (!profileComplete(profile)) {
      profile.reviewStatus = "incomplete";
    } else if (profile.reviewStatus === "incomplete" || profile.reviewStatus === "rejected" || igChanged) {
      profile.reviewStatus = "pending";
      profile.reviewNote = igChanged ? "Instagram 帳名已更改，需再經抽查。" : "";
      notify(user.id, "檔案已送出，狀態為資料審核中。通過前可以看邀請，但不能接受。", "#/snowie/profile");
    }
    persist();
    return profile;
  }

  function saveSnowieStatus(fields) {
    var user = requireUser();
    if (user.role !== "snowie") throw new Error("只有 Snowie 能更新這份檔案的狀態。");
    var profile = profileOf(user.id);
    if (!profileComplete(profile)) throw new Error("請先完成建檔。");
    var nextReview = String(fields.reviewStatus || "");
    var nextCollab = String(fields.collabStatus || "");
    if (["pending", "approved", "rejected"].indexOf(nextReview) === -1) {
      throw new Error("請選擇狀態。");
    }
    if (nextCollab !== "open" && nextCollab !== "paused") {
      throw new Error("請選擇合作狀態。");
    }
    profile.reviewStatus = nextReview;
    profile.collabStatus = nextCollab;
    persist();
    return profile;
  }

  function saveMerchantVerification(fields) {
    var user = requireUser();
    if (user.role !== "merchant") throw new Error("只有商家能送出核實。");
    var merchant = merchantOf(user.id);
    merchant.brandName = String(fields.brandName || "").trim();
    merchant.ownerName = String(fields.ownerName || "").trim();
    merchant.contact = String(fields.contact || "").trim();
    merchant.publicAccount = String(fields.publicAccount || "").trim();
    merchant.note = String(fields.note || "").trim();
    if (!merchant.brandName || !merchant.ownerName || !merchant.contact || !merchant.publicAccount || !merchant.note) {
      throw new Error("請填完品牌名稱、負責人、聯絡方式、對外帳號或網站，以及核實說明。");
    }
    merchant.status = "pending";
    merchant.reason = "";
    persist();
    return merchant;
  }

  function staffDecideMerchant(merchantUserId, decision, reason) {
    var staff = requireUser();
    if (staff.role !== "staff") throw new Error("只有員工能審核。");
    var merchant = merchantOf(merchantUserId);
    if (!merchant) throw new Error("找不到這筆商家核實。");
    reason = String(reason || "").trim();
    if ((decision === "needs_info" || decision === "rejected") && !reason) {
      throw new Error("需補件或未通過時，請寫一句給當事人看的理由。");
    }
    merchant.status = decision;
    merchant.reason = reason;
    var text =
      decision === "approved"
        ? "商家核實已通過。標記只代表身分經過查看，不代表平台保證贈品品質或寄達。"
        : decision === "needs_info"
          ? "商家核實需補件：" + reason
          : "商家核實未通過：" + reason;
    notify(merchantUserId, text, "#/merchant/verify");
    persist();
  }

  function staffDecideSnowie(snowieUserId, decision, reason) {
    var staff = requireUser();
    if (staff.role !== "staff") throw new Error("只有員工能審核。");
    var profile = profileOf(snowieUserId);
    if (!profile) throw new Error("找不到這份 Snowie 檔案。");
    reason = String(reason || "").trim();
    if ((decision === "needs_info" || decision === "rejected") && !reason) {
      throw new Error("退回時請寫一句給當事人看的理由。");
    }
    if (decision === "approved") {
      profile.reviewStatus = "approved";
      profile.reviewNote = "";
      notify(snowieUserId, "檔案抽查已通過，狀態為可接案。", "#/snowie/profile");
    } else {
      profile.reviewStatus = "rejected";
      profile.reviewNote = reason;
      notify(snowieUserId, "檔案被退回：" + reason, "#/snowie/setup");
    }
    persist();
  }

  function saveCampaign(fields, publish) {
    var user = requireUser();
    if (user.role !== "merchant") throw new Error("只有商家能建立活動。");
    var merchant = merchantOf(user.id);
    if (!merchant) throw new Error("請先完成商家資料。");
    if (publish && merchant.status !== "approved") {
      throw new Error("核實通過前可以存草稿，但不能發布活動。");
    }
    var campaign = fields.id ? campaignOf(fields.id) : null;
    if (campaign && campaign.merchantId !== user.id) throw new Error("只能修改自己的活動。");
    var payload = {
      type: fields.type,
      item: String(fields.item || "").trim(),
      quantity: Number(fields.quantity),
      conditions: String(fields.conditions || "").trim(),
      requirements: String(fields.requirements || "").trim(),
      startDate: fields.startDate,
      endDate: fields.endDate,
      note: String(fields.note || "").trim(),
      hideBrand: !!fields.hideBrand,
      mustReturn: !!fields.mustReturn,
      image: "",
    };
    var imageMatch = (db.giveaways || []).find(function (item) {
      return item.merchantId === user.id && item.item === payload.item && item.image;
    });
    payload.image = (campaign && campaign.image) || (imageMatch && imageMatch.image) || merchant.image || "";
    if (!payload.type || !payload.item || !payload.quantity || !payload.conditions || !payload.requirements || !payload.startDate || !payload.endDate) {
      throw new Error("請填完類型、品項、數量、條件、完成要求與期限。");
    }
    if (payload.endDate < payload.startDate) throw new Error("截止日期不能早於開始日期。");
    if (!campaign) {
      campaign = {
        id: uid("c"),
        merchantId: user.id,
        status: "draft",
        staffFlag: "",
      };
      db.campaigns.push(campaign);
    }
    Object.keys(payload).forEach(function (key) {
      campaign[key] = payload[key];
    });
    campaign.status = publish ? "published" : "draft";
    persist();
    return campaign;
  }

  function searchSnowies(query) {
    var user = requireUser();
    if (user.role !== "merchant" || !merchantVerified(user.id)) {
      throw new Error("商家核實通過後才能尋找 Snowie。");
    }
    var q = String(query || "").trim().toLowerCase();
    return db.profiles.filter(function (profile) {
      if (!profileComplete(profile)) return false;
      var owner = userById(profile.userId);
      if (!owner || owner.paused) return false;
      if (!q) return true;
      return [profile.nickname, profile.handle, profile.instagram, profile.bio, profile.field, owner.email]
        .join(" ")
        .toLowerCase()
        .indexOf(q) !== -1;
    });
  }

  function sendInvites(campaignId, snowieIds, emails, message) {
    var user = requireUser();
    if (user.role !== "merchant" || !merchantVerified(user.id)) {
      throw new Error("商家核實通過後才能發出邀請。");
    }
    var campaign = campaignOf(campaignId);
    if (!campaign || campaign.merchantId !== user.id) throw new Error("請選擇自己已發布的活動。");
    if (campaign.status !== "published") throw new Error("草稿不能用來邀請。請先發布活動。");
    if (campaign.endDate < today()) throw new Error("活動已截止，不能再發出新邀請。");
    var targets = [];
    (snowieIds || []).forEach(function (id) {
      var profile = profileOf(id);
      if (profileComplete(profile)) targets.push({ userId: id, email: userById(id).email });
    });
    String(emails || "")
      .split(/[\s,;]+/)
      .map(function (item) { return item.trim().toLowerCase(); })
      .filter(Boolean)
      .forEach(function (email) {
        var found = userByEmail(email);
        if (found && found.role === "snowie" && profileComplete(profileOf(found.id))) {
          targets.push({ userId: found.id, email: email });
        } else if (found && found.role !== "snowie") {
          throw new Error(email + " 不是 Snowie 帳號。");
        } else {
          targets.push({ userId: found && found.role === "snowie" ? found.id : null, email: email });
        }
      });
    if (!targets.length) throw new Error("請至少指定一位已建檔 Snowie，或一個電子郵件。");
    var created = [];
    targets.forEach(function (target) {
      if (target.userId && isBlocked(user.id, target.userId)) return;
      var exists = db.invites.find(function (invite) {
        return invite.campaignId === campaignId && invite.email === target.email && invite.status !== "declined";
      });
      if (exists) return;
      var invite = {
        id: uid("i"),
        campaignId: campaignId,
        merchantId: user.id,
        snowieUserId: target.userId,
        email: target.email,
        message: String(message || "").trim(),
        status: "sent",
        reminded: false,
        declineReason: "",
        createdAt: nowIso(),
      };
      db.invites.push(invite);
      created.push(invite);
      if (target.userId) {
        notify(target.userId, merchantOf(user.id).brandName + " 邀請你參加「" + campaign.item + "」。", "#/snowie/invites/" + invite.id);
      } else {
        db.mailLog.unshift({
          id: uid("mail"),
          to: target.email,
          subject: "Snow Post 合作邀請",
          body: "你收到一封示範邀請信。註冊並完成建檔後，才能看到活動內容。",
          at: nowIso(),
        });
      }
    });
    persist();
    return created;
  }

  function visibleInvitesForSnowie(userId) {
    var profile = profileOf(userId);
    return db.invites.filter(function (invite) {
      if (invite.snowieUserId !== userId) return false;
      if (!merchantVerified(invite.merchantId)) return false;
      if (!profileComplete(profile)) return false;
      return true;
    });
  }

  function markInviteRead(inviteId) {
    var user = requireUser();
    var invite = db.invites.find(function (item) { return item.id === inviteId; });
    if (!invite || invite.snowieUserId !== user.id) throw new Error("找不到這封邀請。");
    if (invite.status === "sent") invite.status = "read";
    persist();
    return invite;
  }

  function respondInvite(inviteId, accept, reason) {
    var user = requireUser();
    if (user.role !== "snowie") throw new Error("只有 Snowie 能回覆邀請。");
    var profile = profileOf(user.id);
    var invite = db.invites.find(function (item) { return item.id === inviteId; });
    if (!invite || invite.snowieUserId !== user.id) throw new Error("找不到這封邀請。");
    if (!merchantVerified(invite.merchantId)) throw new Error("未核實商家的邀請不會成立。");
    if (!profileComplete(profile)) throw new Error("建檔完成前不能處理邀請。");
    if (invite.status === "accepted" || invite.status === "declined") throw new Error("這封邀請已回覆。");
    var campaign = campaignOf(invite.campaignId);
    if (accept) {
      if (profile.reviewStatus !== "approved") throw new Error("資料審核通過前可以查看邀請，但不能接受。");
      if (profile.collabStatus !== "open") throw new Error("目前合作狀態為暫停，不能接受邀請。");
      if (!campaign || campaign.endDate < today()) throw new Error("活動已截止，不能再接受。");
      invite.status = "accepted";
      db.collabs.push({
        id: uid("k"),
        inviteId: invite.id,
        campaignId: invite.campaignId,
        snowieUserId: user.id,
        merchantId: invite.merchantId,
        status: "todo",
        proof: "",
        merchantNote: "",
        staffAsked: false,
      });
      notify(invite.merchantId, profile.nickname + " 已接受「" + campaign.item + "」。", "#/merchant/campaigns/" + campaign.id);
    } else {
      invite.status = "declined";
      invite.declineReason = String(reason || "").trim();
      notify(invite.merchantId, profile.nickname + " 婉拒了「" + (campaign ? campaign.item : "活動") + "」。", "#/merchant/campaigns/" + invite.campaignId);
    }
    persist();
  }

  function remindInvite(inviteId) {
    var user = requireUser();
    if (user.role !== "merchant" || !merchantVerified(user.id)) throw new Error("核實後才能提醒。");
    var invite = db.invites.find(function (item) { return item.id === inviteId; });
    if (!invite || invite.merchantId !== user.id) throw new Error("找不到這封邀請。");
    if (invite.reminded) throw new Error("同一活動對同一位 Snowie 最多提醒一次。");
    if (invite.status !== "sent" && invite.status !== "read") throw new Error("只有尚未回覆的邀請可以提醒。");
    invite.reminded = true;
    if (invite.snowieUserId) {
      notify(invite.snowieUserId, "商家再次提醒你回覆一封邀請。", "#/snowie/invites/" + invite.id);
    }
    persist();
  }

  function submitProof(collabId, proof) {
    var user = requireUser();
    var collab = db.collabs.find(function (item) { return item.id === collabId; });
    if (!collab || collab.snowieUserId !== user.id) throw new Error("找不到這筆合作。");
    proof = String(proof || "").trim();
    if (!proof) throw new Error("請提交貼文連結或文字說明。");
    if (collab.status !== "todo" && collab.status !== "returned" && collab.status !== "overdue") {
      throw new Error("目前狀態不能提交。");
    }
    collab.proof = proof;
    collab.status = "submitted";
    notify(collab.merchantId, "Snowie 已提交完成說明，請確認。", "#/merchant/desk");
    persist();
  }

  function reviewCollab(collabId, accept, note) {
    var user = requireUser();
    if (user.role !== "merchant") throw new Error("只有商家能確認完成。");
    var collab = db.collabs.find(function (item) { return item.id === collabId; });
    if (!collab || collab.merchantId !== user.id) throw new Error("找不到這筆合作。");
    if (collab.status !== "submitted") throw new Error("Snowie 尚未提交時，不能標成已完成。");
    if (accept) {
      collab.status = "confirmed";
      collab.merchantNote = "";
      notify(collab.snowieUserId, "商家已確認合作完成。", "#/snowie/collabs");
    } else {
      note = String(note || "").trim();
      if (!note) throw new Error("退回時請寫明還缺什麼。");
      collab.status = "returned";
      collab.merchantNote = note;
      notify(collab.snowieUserId, "完成說明被退回：" + note, "#/snowie/collabs");
    }
    persist();
  }

  function askStaff(collabId) {
    var user = requireUser();
    var collab = db.collabs.find(function (item) { return item.id === collabId; });
    if (!collab || (collab.snowieUserId !== user.id && collab.merchantId !== user.id)) {
      throw new Error("找不到這筆合作。");
    }
    collab.staffAsked = true;
    notify("u-staff", "有一筆合作請員工查看紀錄。", "#/staff/campaigns");
    persist();
  }

  function openThread(snowieUserId) {
    var user = requireUser();
    if (user.role !== "merchant" || !merchantVerified(user.id)) {
      throw new Error("商家核實通過後才能開啟私訊。");
    }
    if (!profileComplete(profileOf(snowieUserId))) throw new Error("只能私訊已完成建檔的 Snowie。");
    var thread = db.threads.find(function (item) {
      return item.merchantId === user.id && item.snowieUserId === snowieUserId;
    });
    if (thread && thread.blocked) throw new Error("這位 Snowie 已封鎖後續私訊。");
    if (!thread) {
      thread = { id: uid("t"), merchantId: user.id, snowieUserId: snowieUserId, blocked: false };
      db.threads.push(thread);
    }
    persist();
    return thread;
  }

  function sendMessage(threadId, body) {
    var user = requireUser();
    var thread = db.threads.find(function (item) { return item.id === threadId; });
    if (!thread) throw new Error("找不到對話。");
    if (thread.merchantId !== user.id && thread.snowieUserId !== user.id && user.role !== "staff") {
      throw new Error("你不在這則對話裡。");
    }
    if (thread.blocked && user.role !== "staff") throw new Error("這則對話已封鎖。");
    if (user.role === "merchant" && !merchantVerified(user.id)) throw new Error("未核實商家不能私訊。");
    if (user.role === "snowie") {
      var invited = db.invites.some(function (invite) {
        return invite.merchantId === thread.merchantId && invite.snowieUserId === user.id;
      });
      if (!invited && thread.merchantId) {
        /* Snowie may reply only after merchant opened the thread. Thread existence means merchant opened it. */
      }
    }
    body = String(body || "").trim();
    if (!body) throw new Error("請寫下訊息。");
    db.messages.push({ id: uid("m"), threadId: threadId, fromUserId: user.id, body: body, at: nowIso() });
    var other = user.id === thread.merchantId ? thread.snowieUserId : thread.merchantId;
    notify(other, "你有一則新私訊。", user.role === "merchant" ? "#/snowie/messages/" + threadId : "#/merchant/messages/" + threadId);
    persist();
  }

  function blockMerchant(merchantId) {
    var user = requireUser();
    if (user.role !== "snowie") throw new Error("只有 Snowie 能封鎖商家。");
    db.threads.forEach(function (thread) {
      if (thread.snowieUserId === user.id && thread.merchantId === merchantId) thread.blocked = true;
    });
    db.reports.unshift({
      id: uid("r"),
      fromUserId: user.id,
      targetUserId: merchantId,
      reason: "Snowie 封鎖此商家的後續私訊與邀請。",
      status: "open",
    });
    persist();
  }

  function isBlocked(merchantId, snowieUserId) {
    return db.threads.some(function (thread) {
      return thread.merchantId === merchantId && thread.snowieUserId === snowieUserId && thread.blocked;
    });
  }

  function setPaused(userId, paused) {
    var staff = requireUser();
    if (staff.role !== "staff") throw new Error("只有員工能暫停帳號。");
    var user = userById(userId);
    if (!user || user.role === "staff") throw new Error("不能暫停這個帳號。");
    user.paused = !!paused;
    if (!paused) {
      notify(userId, "帳號已恢復。若要再次使用邀請或私訊，仍須符合原本的核實與建檔規則。", "#/");
    } else {
      notify(userId, "帳號已暫停。", "#/");
    }
    persist();
  }

  function flagCampaign(campaignId, flag) {
    var staff = requireUser();
    if (staff.role !== "staff") throw new Error("只有員工能抽查活動。");
    var campaign = campaignOf(campaignId);
    if (!campaign) throw new Error("找不到活動。");
    campaign.staffFlag = String(flag || "").trim();
    if (campaign.staffFlag) {
      notify(campaign.merchantId, "活動被員工抽查：" + campaign.staffFlag, "#/merchant/campaigns/" + campaign.id);
    }
    persist();
  }

  function markNotificationsRead() {
    var user = currentUser();
    if (!user) return;
    db.notifications.forEach(function (item) {
      if (item.userId === user.id) item.read = true;
    });
    persist();
  }

  function giveawayOf(id) {
    return (db.giveaways || []).find(function (item) { return item.id === id; }) || null;
  }

  function giveawayCount(giveaway) {
    var signups = giveaway.signups || [];
    return Math.min(Number(giveaway.slots) || 0, (Number(giveaway.seedCount) || 0) + signups.length);
  }

  function listGiveaways() {
    var day = today();
    return (db.giveaways || []).filter(function (giveaway) {
      return merchantVerified(giveaway.merchantId) && giveaway.deadline >= day;
    }).map(function (giveaway) {
      return {
        id: giveaway.id,
        merchantId: giveaway.merchantId,
        item: giveaway.item,
        image: giveaway.image,
        slots: giveaway.slots,
        deadline: giveaway.deadline,
        note: giveaway.note,
        count: giveawayCount(giveaway),
        full: giveawayCount(giveaway) >= giveaway.slots,
        signedUp: false,
        signups: giveaway.signups || [],
      };
    });
  }

  function signupGiveaway(id) {
    var user = requireUser();
    if (user.role !== "snowie") throw new Error("只有雪兒能報名贈品。");
    var profile = profileOf(user.id);
    if (!profileComplete(profile)) throw new Error("建檔完成後才能報名。");
    if (profile.reviewStatus !== "approved") throw new Error("檔案審核通過後才能報名。");
    var giveaway = giveawayOf(id);
    if (!giveaway || !merchantVerified(giveaway.merchantId)) throw new Error("找不到這場贈品。");
    if (giveaway.deadline < today()) throw new Error("報名已截止。");
    giveaway.signups = giveaway.signups || [];
    if (giveaway.signups.indexOf(user.id) !== -1) throw new Error("你已報名這場贈品。");
    if (giveawayCount(giveaway) >= giveaway.slots) throw new Error("名額已滿。");
    giveaway.signups.push(user.id);
    notify(user.id, "你已報名「" + giveaway.item + "」。", "#/giveaways");
    persist();
    return giveawayCount(giveaway);
  }

  function recentBrands(snowieUserId) {
    return db.collabs
      .filter(function (collab) { return collab.snowieUserId === snowieUserId && collab.status === "confirmed"; })
      .map(function (collab) {
        var campaign = campaignOf(collab.campaignId);
        var merchant = merchantOf(collab.merchantId);
        if (!campaign || campaign.hideBrand || !merchant) return null;
        return merchant.brandName;
      })
      .filter(Boolean);
  }

  refreshDeadlines(db);
  save(db);

  global.SnowStore = {
    reload: function () { db = load(); refreshDeadlines(db); return db; },
    reset: function () { db = reset(); return db; },
    data: function () { return db; },
    today: today,
    currentUser: currentUser,
    userById: userById,
    profileOf: profileOf,
    merchantOf: merchantOf,
    campaignOf: campaignOf,
    profileComplete: profileComplete,
    merchantVerified: merchantVerified,
    register: register,
    login: login,
    logout: logout,
    saveSnowieProfile: saveSnowieProfile,
    saveSnowieStatus: saveSnowieStatus,
    saveMerchantVerification: saveMerchantVerification,
    staffDecideMerchant: staffDecideMerchant,
    staffDecideSnowie: staffDecideSnowie,
    saveCampaign: saveCampaign,
    searchSnowies: searchSnowies,
    sendInvites: sendInvites,
    visibleInvitesForSnowie: visibleInvitesForSnowie,
    markInviteRead: markInviteRead,
    respondInvite: respondInvite,
    remindInvite: remindInvite,
    submitProof: submitProof,
    reviewCollab: reviewCollab,
    askStaff: askStaff,
    openThread: openThread,
    sendMessage: sendMessage,
    blockMerchant: blockMerchant,
    isBlocked: isBlocked,
    setPaused: setPaused,
    flagCampaign: flagCampaign,
    markNotificationsRead: markNotificationsRead,
    recentBrands: recentBrands,
    giveawayOf: giveawayOf,
    giveawayCount: giveawayCount,
    listGiveaways: listGiveaways,
    signupGiveaway: signupGiveaway,
  };
})(window);
