/* =========================================================================
   BuzzWrapz — main.js
   Product configurator, bag drawer, mobile menu. No frameworks, no trackers.
   Localized (en / zh-Hans / zh-Hant) via <html lang="…">.
   ========================================================================= */
(function () {
  "use strict";

  /* ---------------------------------------------------------------- */
  /* Locale                                                            */
  /* ---------------------------------------------------------------- */
  var LOCALE = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
  if (LOCALE.indexOf("zh-hant") === 0) LOCALE = "zh-hant";
  else if (LOCALE.indexOf("zh") === 0) LOCALE = "zh-hans";
  else LOCALE = "en";

  /* ---------------------------------------------------------------- */
  /* Config — single source of truth for product data                 */
  /* ---------------------------------------------------------------- */
  var CONFIG = {
    PRICING_ENABLED: false, // flip to true when real prices exist
    CURRENCY: "\u00A5",     // Chinese yuan
    STORAGE_KEY: "buzzwrapz.bag.v1",
    printIds: ["honeycomb", "flowers", "green", "blessing", "bees"],
    images: {
      honeycomb: "print-honeycomb.webp",
      flowers: "print-flowers.webp",
      green: "print-green.webp",
      blessing: "print-blessing.webp",
      bees: "print-bees.webp"
    }
  };

  var I18N = {
    "en": {
      prints: {
        honeycomb: "Honeycomb",
        flowers: "Flowers",
        green: "\u7EFF \u00B7 Green",
        blessing: "\u798F \u00B7 Blessing",
        bees: "Bees"
      },
      packs: {
        "3":  { label: "3-Pack",  name: "The starter" },
        "5":  { label: "5-Pack",  name: "The everyday" },
        "10": { label: "10-Pack", name: "The household" }
      },
      priceTbd: "Price TBD",
      added: "Added {print} {pack} to your bag.",
      removed: "Removed item from your bag.",
      itemUnit: "item",
      altSuffix: " print preview",
      remove: "Remove",
      decAria: "Decrease quantity",
      incAria: "Increase quantity",
      motionOn: "Motion: on",
      motionOff: "Motion: off",
      motionEnable: "Enable motion"
    },
    "zh-hans": {
      prints: {
        honeycomb: "\u8702\u5DE2",      // 蜂巢
        flowers: "\u82B1\u5349",        // 花卉
        green: "\u7EFF\uFF08Green\uFF09",
        blessing: "\u798F\uFF08Blessing\uFF09",
        bees: "\u871C\u8702"            // 蜜蜂
      },
      packs: {
        "3":  { label: "3 \u7247\u88C5", name: "\u5165\u95E8\u88C5" },   // 3 片装 / 入门装
        "5":  { label: "5 \u7247\u88C5", name: "\u65E5\u5E38\u88C5" },   // 5 片装 / 日常装
        "10": { label: "10 \u7247\u88C5", name: "\u5BB6\u5EAD\u88C5" }   // 10 片装 / 家庭装
      },
      priceTbd: "\u4EF7\u683C\u5F85\u5B9A",   // 价格待定
      added: "\u5DF2\u5C06 {print} {pack} \u52A0\u5165\u8D2D\u7269\u888B\u3002",
      removed: "\u5DF2\u4ECE\u8D2D\u7269\u888B\u79FB\u9664\u5546\u54C1\u3002",
      itemUnit: "\u4EF6",                     // 件
      altSuffix: " \u5370\u82B1\u9884\u89C8",
      remove: "\u79FB\u9664",                 // 移除
      decAria: "\u51CF\u5C11\u6570\u91CF",    // 减少数量
      incAria: "\u589E\u52A0\u6570\u91CF",    // 增加数量
      motionOn: "\u52A8\u753B\uFF1A\u5F00",   // 动画：开
      motionOff: "\u52A8\u753B\uFF1A\u5173",  // 动画：关
      motionEnable: "\u5F00\u542F\u52A8\u753B" // 开启动画
    },
    "zh-hant": {
      prints: {
        honeycomb: "\u8702\u5DE2",      // 蜂巢
        flowers: "\u82B1\u5349",        // 花卉
        green: "\u7DA0\uFF08Green\uFF09",   // 綠
        blessing: "\u798F\uFF08Blessing\uFF09",
        bees: "\u871C\u8702"            // 蜜蜂
      },
      packs: {
        "3":  { label: "3 \u7247\u88DD", name: "\u5165\u9580\u88DD" },   // 3 片裝 / 入門裝
        "5":  { label: "5 \u7247\u88DD", name: "\u65E5\u5E38\u88DD" },   // 5 片裝 / 日常裝
        "10": { label: "10 \u7247\u88DD", name: "\u5BB6\u5EAD\u88DD" }   // 10 片裝 / 家庭裝
      },
      priceTbd: "\u50F9\u683C\u5F85\u5B9A",   // 價格待定
      added: "\u5DF2\u5C07 {print} {pack} \u52A0\u5165\u8CFC\u7269\u888B\u3002",
      removed: "\u5DF2\u5F9E\u8CFC\u7269\u888B\u79FB\u9664\u5546\u54C1\u3002",
      itemUnit: "\u4EF6",                     // 件
      altSuffix: " \u5370\u82B1\u9810\u89BD",
      remove: "\u79FB\u9664",                 // 移除
      decAria: "\u6E1B\u5C11\u6578\u91CF",    // 減少數量
      incAria: "\u589E\u52A0\u6578\u91CF",    // 增加數量
      motionOn: "\u52D5\u756B\uFF1A\u958B",   // 動畫：開
      motionOff: "\u52D5\u756B\uFF1A\u95DC",  // 動畫：關
      motionEnable: "\u958B\u555F\u52D5\u756B" // 開啟動畫
    }
  };

  var T = I18N[LOCALE] || I18N.en;

  // Build locale-aware print/pack lookups.
  var prints = [];
  CONFIG.printIds.forEach(function (id) {
    prints.push({ id: id, name: T.prints[id], image: CONFIG.images[id] });
  });

  var packs = {};
  Object.keys(T.packs).forEach(function (k) {
    packs[k] = { label: T.packs[k].label, name: T.packs[k].name };
  });

  var printById = {};
  prints.forEach(function (p) { printById[p.id] = p; });

  function formatPrice(price) {
    if (!CONFIG.PRICING_ENABLED || price === null || typeof price === "undefined") {
      return T.priceTbd;
    }
    return CONFIG.CURRENCY + Number(price).toLocaleString("en-US");
  }

  /* ---------------------------------------------------------------- */
  /* Bag state + persistence                                          */
  /* ---------------------------------------------------------------- */
  var memoryBag = [];   // fallback so the bag works even when localStorage is blocked (e.g. file://)

  function loadBag() {
    try {
      var raw = localStorage.getItem(CONFIG.STORAGE_KEY);
      var data = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(data)) return [];
      return data.filter(function (item) {
        return item && printById[item.printId] && packs[item.packId] && item.qty > 0;
      });
    } catch (e) {
      return memoryBag.slice();
    }
  }

  function saveBag(bag) {
    memoryBag = bag.map(function (item) {
      return { printId: item.printId, packId: item.packId, qty: item.qty };
    });
    try {
      localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(bag));
    } catch (e) {
      /* storage unavailable — keep working in memory */
    }
  }

  function totalCount(bag) {
    return bag.reduce(function (sum, item) { return sum + item.qty; }, 0);
  }

  /* ---------------------------------------------------------------- */
  /* Element refs                                                     */
  /* ---------------------------------------------------------------- */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var previewImage = $("#preview-image");
  var previewTagText = $("#preview-tag-text");
  var priceEl = $("[data-price]");
  var addBtn = $("[data-add-to-bag]");
  var printInputs = $$('input[name="print"]');
  var packInputs = $$('input[name="pack"]');

  var menuToggle = $("[data-menu-toggle]");
  var siteNav = $("#site-nav");

  var bagDrawer = $("[data-bag-drawer]");
  var bagOverlay = $("[data-bag-overlay]");
  var bagOpenBtn = $("[data-bag-open]");
  var bagCloseBtn = $("[data-bag-close]");
  var bagBody = $("[data-bag-body]");
  var bagItems = $("[data-bag-items]");
  var bagEmpty = $("[data-bag-empty]");
  var bagFoot = $("[data-bag-foot]");
  var bagHeadCount = $("[data-bag-head-count]");
  var bagCountEls = $$("[data-bag-count]");
  var bagLive = $("[data-bag-live]");
  var bagExplore = $("[data-bag-explore]");

  var lastFocus = null;

  /* ---------------------------------------------------------------- */
  /* Configurator — preview                                           */
  /* ---------------------------------------------------------------- */
  function getSelection() {
    var printId = "honeycomb";
    var packId = "3";
    printInputs.forEach(function (i) { if (i.checked) printId = i.value; });
    packInputs.forEach(function (i) { if (i.checked) packId = i.value; });
    return { printId: printId, packId: packId };
  }

  function updatePreview() {
    var sel = getSelection();
    var print = printById[sel.printId];
    var pack = packs[sel.packId];
    if (!print || !pack) return;

    if (previewImage) {
      previewImage.classList.add("is-swapping");
      previewImage.addEventListener("load", function () {
        previewImage.classList.remove("is-swapping");
      }, { once: true });
      previewImage.src = print.image;
      previewImage.alt = print.name + T.altSuffix;
    }
    if (previewTagText) {
      previewTagText.textContent = print.name + " \u00B7 " + pack.label;
    }
  }

  function renderPrice() {
    if (priceEl) priceEl.textContent = formatPrice(null);
  }

  if (printInputs.length) {
    printInputs.forEach(function (input) {
      input.addEventListener("change", updatePreview);
    });
  }
  if (packInputs.length) {
    packInputs.forEach(function (input) {
      input.addEventListener("change", updatePreview);
    });
  }
  renderPrice();

  /* ---------------------------------------------------------------- */
  /* Bag rendering                                                    */
  /* ---------------------------------------------------------------- */
  function announce(message) {
    if (bagLive) {
      bagLive.textContent = "";
      setTimeout(function () { bagLive.textContent = message; }, 30);
    }
  }

  function headCountLabel(count) {
    if (count === 0) return "";
    var suffix = LOCALE === "en"
      ? (count === 1 ? " item" : " items")
      : " " + T.itemUnit;
    return "(" + count + suffix + ")";
  }

  function renderBag() {
    var bag = loadBag();
    var count = totalCount(bag);
    var isEmpty = bag.length === 0;

    bagCountEls.forEach(function (el) { el.textContent = String(count); });
    if (bagHeadCount) bagHeadCount.textContent = headCountLabel(count);

    if (bagEmpty) bagEmpty.hidden = !isEmpty;
    if (bagItems) bagItems.hidden = isEmpty;
    if (bagFoot) bagFoot.hidden = isEmpty;

    if (bagItems) {
      bagItems.innerHTML = "";
      bag.forEach(function (item) {
        var print = printById[item.printId];
        var pack = packs[item.packId];
        var row = document.createElement("div");
        row.className = "bag-item";
        row.setAttribute("data-print", item.printId);
        row.setAttribute("data-pack", item.packId);

        var thumb = document.createElement("span");
        thumb.className = "bag-item-thumb";
        var img = document.createElement("img");
        img.src = print.image;
        img.alt = "";
        img.width = 64;
        img.height = 64;
        thumb.appendChild(img);

        var info = document.createElement("div");
        info.className = "bag-item-info";
        var name = document.createElement("div");
        name.className = "bag-item-print";
        name.textContent = print.name;
        var packLine = document.createElement("div");
        packLine.className = "bag-item-pack";
        packLine.textContent = pack.label + " \u00B7 " + pack.name;
        var priceLine = document.createElement("div");
        priceLine.className = "bag-item-price";
        priceLine.textContent = formatPrice(null);
        info.appendChild(name);
        info.appendChild(packLine);
        info.appendChild(priceLine);

        var actions = document.createElement("div");
        actions.className = "bag-item-actions";

        var qty = document.createElement("div");
        qty.className = "qty";
        qty.setAttribute("role", "group");
        qty.setAttribute("aria-label", print.name + " " + pack.label);

        var dec = document.createElement("button");
        dec.type = "button";
        dec.setAttribute("data-dec", "");
        dec.setAttribute("aria-label", T.decAria);
        dec.textContent = "\u2212";

        var val = document.createElement("span");
        val.className = "qty-val";
        val.textContent = String(item.qty);

        var inc = document.createElement("button");
        inc.type = "button";
        inc.setAttribute("data-inc", "");
        inc.setAttribute("aria-label", T.incAria);
        inc.textContent = "+";

        qty.appendChild(dec);
        qty.appendChild(val);
        qty.appendChild(inc);

        var remove = document.createElement("button");
        remove.type = "button";
        remove.className = "bag-remove";
        remove.setAttribute("data-remove", "");
        remove.textContent = T.remove;

        actions.appendChild(qty);
        actions.appendChild(remove);

        row.appendChild(thumb);
        row.appendChild(info);
        row.appendChild(actions);
        bagItems.appendChild(row);
      });
    }

    var subtotal = $(".bag-subtotal .value");
    if (subtotal) subtotal.textContent = formatPrice(null);
  }

  /* ---------------------------------------------------------------- */
  /* Bag mutations                                                    */
  /* ---------------------------------------------------------------- */
  function addToBag(printId, packId) {
    var bag = loadBag();
    var existing = null;
    bag.forEach(function (item) {
      if (item.printId === printId && item.packId === packId) existing = item;
    });
    if (existing) {
      existing.qty += 1;
    } else {
      bag.push({ printId: printId, packId: packId, qty: 1 });
    }
    saveBag(bag);
    renderBag();
    var print = printById[printId];
    var pack = packs[packId];
    announce(T.added.replace("{print}", print.name).replace("{pack}", pack.label));
  }

  function changeQty(printId, packId, delta) {
    var bag = loadBag();
    bag.forEach(function (item) {
      if (item.printId === printId && item.packId === packId) {
        item.qty = Math.max(0, item.qty + delta);
      }
    });
    bag = bag.filter(function (item) { return item.qty > 0; });
    saveBag(bag);
    renderBag();
  }

  function removeItem(printId, packId) {
    var bag = loadBag().filter(function (item) {
      return !(item.printId === printId && item.packId === packId);
    });
    saveBag(bag);
    renderBag();
    announce(T.removed);
  }

  if (addBtn) {
    addBtn.addEventListener("click", function () {
      var sel = getSelection();
      addToBag(sel.printId, sel.packId);
      openDrawer();
    });
  }

  if (bagItems) {
    bagItems.addEventListener("click", function (e) {
      var target = e.target;
      var row = target.closest(".bag-item");
      if (!row) return;
      var printId = row.getAttribute("data-print");
      var packId = row.getAttribute("data-pack");
      if (target.closest("[data-inc]")) changeQty(printId, packId, +1);
      else if (target.closest("[data-dec]")) changeQty(printId, packId, -1);
      else if (target.closest("[data-remove]")) removeItem(printId, packId);
    });
  }

  /* ---------------------------------------------------------------- */
  /* Bag drawer — open/close, focus trap                              */
  /* ---------------------------------------------------------------- */
  function openDrawer() {
    if (!bagDrawer) return;
    lastFocus = document.activeElement;
    bagDrawer.hidden = false;
    bagOverlay.hidden = false;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        bagDrawer.classList.add("is-open");
        bagOverlay.classList.add("is-open");
      });
    });
    var close = bagDrawer.querySelector("[data-bag-close]");
    if (close) close.focus();
    document.addEventListener("keydown", onDrawerKeydown);
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    if (!bagDrawer) return;
    bagDrawer.classList.remove("is-open");
    bagOverlay.classList.remove("is-open");
    var done = function () {
      bagDrawer.hidden = true;
      bagOverlay.hidden = true;
      document.removeEventListener("keydown", onDrawerKeydown);
      document.body.style.overflow = "";
      if (lastFocus && lastFocus.focus) lastFocus.focus();
      lastFocus = null;
    };
    setTimeout(done, 320);
  }

  function onDrawerKeydown(e) {
    if (e.key === "Escape") {
      e.preventDefault();
      closeDrawer();
      return;
    }
    if (e.key !== "Tab") return;
    var focusables = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', bagDrawer)
      .filter(function (el) { return !el.disabled && el.getAttribute("hidden") === null; });
    if (focusables.length === 0) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  if (bagOpenBtn) bagOpenBtn.addEventListener("click", openDrawer);
  if (bagCloseBtn) bagCloseBtn.addEventListener("click", closeDrawer);
  if (bagOverlay) bagOverlay.addEventListener("click", closeDrawer);
  if (bagExplore) bagExplore.addEventListener("click", closeDrawer);

  /* ---------------------------------------------------------------- */
  /* Mobile menu                                                      */
  /* ---------------------------------------------------------------- */
  function closeMenu() {
    if (!siteNav || !menuToggle) return;
    siteNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", function () {
      var open = siteNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
  }

  $$(".site-nav a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });

  /* ---------------------------------------------------------------- */
  /* Scroll-driven motion                                             */
  /* ---------------------------------------------------------------- */
  function motionEnabled() {
    return document.documentElement.classList.contains("motion-on");
  }

  function docTop(el) {
    var y = 0;
    while (el) {
      y += el.offsetTop || 0;
      el = el.offsetParent;
    }
    return y;
  }

  function initMotionToggle() {
    var on = motionEnabled();

    var footer = document.querySelector(".footer-bottom");
    if (footer) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "motion-toggle";
      btn.textContent = on ? T.motionOn : T.motionOff;
      btn.setAttribute("aria-pressed", String(on));
      btn.addEventListener("click", function () {
        try { localStorage.setItem("buzzwrapz.motion.v2", on ? "off" : "on"); } catch (e) {}
        window.location.reload();
      });
      footer.appendChild(btn);
    }

    if (!on) {
      var cta = document.createElement("button");
      cta.type = "button";
      cta.className = "motion-cta";
      cta.textContent = T.motionEnable;
      cta.addEventListener("click", function () {
        try { localStorage.setItem("buzzwrapz.motion.v2", "on"); } catch (e) {}
        window.location.reload();
      });
      document.body.appendChild(cta);
    }
  }

  function initScrollReveal() {
    if (!motionEnabled()) return;

    var groups = [
      { sel: ".section-head .eyebrow", dir: "up" },
      { sel: ".section-head .display", dir: "wipe" },
      { sel: ".section-head .lede", dir: "up" },
      { sel: ".stat", dir: "up", stagger: 100 },
      { sel: ".why-item", dir: "up", stagger: 110 },
      { sel: ".step", dir: "up", stagger: 110 },
      { sel: ".limits-col", dir: "up", stagger: 90 },
      { sel: ".care-note", dir: "up" },
      { sel: ".teaser-copy", dir: "left" },
      { sel: ".teaser .bee-seal", dir: "right" },
      { sel: ".faq-row", dir: "up", stagger: 55 },
      { sel: ".faq-foot", dir: "up" },
      { sel: ".closing .display", dir: "wipe" },
      { sel: ".closing .lede", dir: "up" },
      { sel: ".closing .btn", dir: "up" },
      { sel: ".story-body p", dir: "up", stagger: 70 },
      { sel: ".value-row", dir: "up", stagger: 90 },
      { sel: ".status-item", dir: "up", stagger: 70 },
      { sel: ".testing-panel", dir: "up" },
      { sel: ".about-cta .btn", dir: "up" }
    ];

    var targets = [];
    groups.forEach(function (group) {
      var els = document.querySelectorAll(group.sel);
      Array.prototype.forEach.call(els, function (el, i) {
        var dir = group.alt ? (i % 2 === 0 ? "left" : "right") : group.dir;
        el.classList.add("js-reveal", "js-reveal--" + dir);
        if (group.stagger) {
          el.style.setProperty("--reveal-delay", Math.min(i, 8) * group.stagger + "ms");
        }
        targets.push(el);
      });
    });

    if (!targets.length) return;

    var pending = targets.slice();

    function reveal(el) {
      el.classList.add("is-inview");
      var i = pending.indexOf(el);
      if (i > -1) pending.splice(i, 1);
    }

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            reveal(entry.target);
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });
      targets.forEach(function (el) { io.observe(el); });
    }

    var lastSweep = 0;
    function sweep() {
      var now = Date.now();
      if (now - lastSweep < 160) return;
      lastSweep = now;
      var vh = window.innerHeight || document.documentElement.clientHeight;
      for (var i = pending.length - 1; i >= 0; i--) {
        if (pending[i].getBoundingClientRect().top < vh * 0.92) reveal(pending[i]);
      }
    }
    window.addEventListener("scroll", sweep, { passive: true });
    window.addEventListener("resize", sweep);
    sweep();
  }

  function initParallax() {
    if (!motionEnabled()) return;
    var bandImg = document.querySelector(".photo-band img");
    var heroImg = document.querySelector(".hero-photo");
    if (!bandImg && !heroImg) return;

    var bandTop = 0, bandH = 1, heroTop = 0, heroH = 1;
    var ticking = false;

    function measure() {
      if (bandImg) { bandTop = docTop(bandImg); bandH = bandImg.offsetHeight || 1; }
      if (heroImg) { heroTop = docTop(heroImg); heroH = heroImg.offsetHeight || 1; }
    }

    function update() {
      ticking = false;
      var vh = window.innerHeight || document.documentElement.clientHeight;
      var sy = window.scrollY || window.pageYOffset || 0;

      if (bandImg) {
        var bp = (sy + vh - bandTop) / (vh + bandH);
        bp = Math.max(0, Math.min(1, bp));
        var bx = (bp - 0.5) * 8;
        bandImg.style.transform = "translate3d(" + bx.toFixed(2) + "%, 0, 0) scale(1.12)";
      }
      if (heroImg) {
        var hp = (sy + vh - heroTop) / (vh + heroH);
        hp = Math.max(0, Math.min(1, hp));
        var hy = (hp - 0.5) * 14;
        heroImg.style.transform = "translate3d(0, " + hy.toFixed(1) + "px, 0) scale(1.06)";
      }
    }

    function onScroll() {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () { measure(); onScroll(); });
    window.addEventListener("load", function () { measure(); onScroll(); });
    update();
  }

  function initScrollProgress() {
    var bar = document.createElement("div");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    var fill = document.createElement("span");
    bar.appendChild(fill);
    document.body.appendChild(bar);

    var max = 1;
    var ticking = false;

    function measure() {
      max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    }

    function update() {
      ticking = false;
      var p = (window.scrollY || window.pageYOffset || 0) / max;
      fill.style.transform = "scaleX(" + Math.min(1, Math.max(0, p)).toFixed(4) + ")";
    }

    function onScroll() {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () { measure(); onScroll(); });
    window.addEventListener("load", measure);
    update();
  }

  function initCountUp() {
    if (!motionEnabled() || !("IntersectionObserver" in window)) return;
    var nums = document.querySelectorAll(".stat-num");
    if (!nums.length) return;

    function run(el) {
      var node = el.firstChild;
      if (!node || node.nodeType !== 3) return;
      var target = parseInt(String(node.nodeValue).replace(/[^\d]/g, ""), 10);
      if (isNaN(target)) return;
      var start = null;
      var duration = 1300;

      function step(now) {
        if (start === null) start = now;
        var t = Math.min(1, (now - start) / duration);
        var eased = 1 - Math.pow(1 - t, 3);
        node.nodeValue = String(Math.round(target * eased));
        if (t < 1) window.requestAnimationFrame(step);
      }

      node.nodeValue = "0";
      window.requestAnimationFrame(step);
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          run(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.55 });

    Array.prototype.forEach.call(nums, function (el) { io.observe(el); });
  }

  function initPinnedPrints() {
    var section = document.querySelector(".pin-feature");
    if (!section) return;
    var slides = section.querySelectorAll(".pin-slide");
    var items = section.querySelectorAll("[data-pin-index]");
    var bar = section.querySelector("[data-pin-progress]");
    var visual = section.querySelector("[data-pin-visual]");
    if (!slides.length) return;
    if (!motionEnabled()) return;

    var desktop = window.matchMedia("(min-width: 901px)");
    var secTop = 0, secH = 1;
    var ticking = false;

    function measure() {
      secTop = docTop(section);
      secH = section.offsetHeight || 1;
    }

    function apply(p) {
      var n = slides.length;
      var idx = Math.max(0, Math.min(n - 1, Math.floor(p * n)));
      Array.prototype.forEach.call(slides, function (slide, i) {
        slide.classList.toggle("is-active", i === idx);
      });
      Array.prototype.forEach.call(items, function (item, i) {
        item.classList.toggle("is-active", i === idx);
      });
      if (bar) bar.style.width = (p * 100).toFixed(2) + "%";
      if (visual) {
        var x = desktop.matches ? (p - 0.5) * 12 : 0;
        visual.style.transform = "translate3d(" + x.toFixed(2) + "%, 0, 0)";
      }
    }

    function update() {
      ticking = false;
      if (!desktop.matches) { apply(0); return; }
      var vh = window.innerHeight || document.documentElement.clientHeight;
      var sy = window.scrollY || window.pageYOffset || 0;
      var total = secH - vh;
      var scrolled = Math.min(Math.max(sy - secTop, 0), Math.max(total, 0));
      apply(total > 0 ? scrolled / total : 0);
    }

    function onScroll() {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () { measure(); onScroll(); });
    window.addEventListener("load", function () { measure(); onScroll(); });
    update();
  }

  function initHeroUnwrap() {
    var section = document.querySelector(".pin-hero");
    if (!section) return;
    var parcel = section.querySelector(".unwrap__parcel");
    var crease = section.querySelector(".unwrap__crease");
    var folds = section.querySelector(".unwrap__folds");
    var seal = section.querySelector(".unwrap__seal");
    var hint = section.querySelector(".unwrap__hint");
    if (!parcel) return;
    if (!motionEnabled()) return;

    var desktop = window.matchMedia("(min-width: 901px)");
    var secTop = 0, secH = 1;
    var ticking = false;

    function measure() {
      secTop = docTop(section);
      secH = section.offsetHeight || 1;
    }

    function apply(p) {
      var inset = 26 * (1 - p);
      parcel.style.clipPath = "inset(" + inset.toFixed(2) + "% round " + (6 * (1 - p) + 2).toFixed(1) + "px)";
      parcel.style.transform = "rotate(" + (10 * (1 - p)).toFixed(2) + "deg) scale(" + (0.8 + 0.2 * p).toFixed(3) + ")";

      var fade = Math.max(0, 1 - p * 2.2);
      if (crease) crease.style.opacity = fade.toFixed(2);
      if (folds) folds.style.opacity = fade.toFixed(2);

      if (seal) {
        var sp = Math.min(1, Math.max(0, (p - 0.04) / 0.32));
        seal.style.opacity = (1 - sp).toFixed(2);
        seal.style.transform = "translate(-50%, -50%) translateY(" + (-46 * sp).toFixed(1) + "px) rotate(" + (sp * 22).toFixed(1) + "deg) scale(" + (1 + sp * 0.3).toFixed(2) + ")";
      }

      if (hint) hint.style.opacity = Math.max(0, 1 - p * 3).toFixed(2);
    }

    function update() {
      ticking = false;
      if (!desktop.matches) { apply(1); return; }
      var vh = window.innerHeight || document.documentElement.clientHeight;
      var sy = window.scrollY || window.pageYOffset || 0;
      var total = secH - vh;
      var scrolled = Math.min(Math.max(sy - secTop, 0), Math.max(total, 0));
      apply(total > 0 ? scrolled / total : 0);
    }

    function onScroll() {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () { measure(); onScroll(); });
    window.addEventListener("load", function () { measure(); onScroll(); });
    update();
  }

  function initWrapCurtain() {
    var curtain = document.getElementById("wrap-curtain");
    if (!curtain) return;
    if (!motionEnabled()) { curtain.style.display = "none"; return; }
    window.setTimeout(function () { curtain.classList.add("is-open"); }, 550);
  }

  /* ---------------------------------------------------------------- */
  /* Init                                                             */
  /* ---------------------------------------------------------------- */
  renderBag();
  initScrollReveal();
  initParallax();
  initWrapCurtain();
  initScrollProgress();
  initCountUp();
  initPinnedPrints();
  initMotionToggle();
})();
