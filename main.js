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

  var CUSTOM_PLACEHOLDER = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">' +
    '<rect width="640" height="640" fill="#F1E3C4"/>' +
    '<rect x="44" y="44" width="552" height="552" rx="28" fill="none" stroke="#6B4A33" stroke-width="6" stroke-dasharray="18 16"/>' +
    '<path d="M320 236v168M236 320h168" stroke="#4A2F1F" stroke-width="18" stroke-linecap="round"/>' +
    '</svg>'
  );

  /* ---------------------------------------------------------------- */
  /* Config — single source of truth for product data                 */
  /* ---------------------------------------------------------------- */
  var CONFIG = {
    PRICING_ENABLED: true,
    CURRENCY: "\u00A5",     // Chinese yuan
    PRICES: { "3": 15, "5": 25, "10": 30 },
    STORAGE_KEY: "buzzwrapz.bag.v1",
    printIds: ["honeycomb", "flowers", "green", "blessing", "bees", "custom"],
    images: {
      honeycomb: "print-honeycomb.webp",
      flowers: "print-flowers.webp",
      green: "print-green.webp",
      blessing: "print-blessing.webp",
      bees: "print-bees.webp",
      custom: CUSTOM_PLACEHOLDER
    }
  };

  var I18N = {
    "en": {
      prints: {
        honeycomb: "Honeycomb",
        flowers: "Flowers",
        green: "\u7EFF \u00B7 Green",
        blessing: "\u798F \u00B7 Blessing",
        bees: "Bees",
        custom: "Your design"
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
      customNeedImage: "Upload an image to add your design.",
      customAdded: "Image added. Switch prints to compare.",
      customErrorType: "Please choose a PNG, JPG or WebP image.",
      customErrorSize: "That image is over 12 MB. Try a smaller one.",
      customErrorRead: "That image could not be read. Try another file.",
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
        bees: "\u871C\u8702",           // 蜜蜂
        custom: "\u81EA\u5B9A\u4E49\u56FE\u6848" // 自定义图案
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
      customNeedImage: "\u8BF7\u5148\u4E0A\u4F20\u56FE\u7247\uFF0C\u518D\u52A0\u5165\u8D2D\u7269\u888B\u3002",
      customAdded: "\u56FE\u7247\u5DF2\u6DFB\u52A0\u3002\u5207\u6362\u5370\u82B1\u5373\u53EF\u5BF9\u6BD4\u3002",
      customErrorType: "\u8BF7\u9009\u62E9 PNG\u3001JPG \u6216 WebP \u56FE\u7247\u3002",
      customErrorSize: "\u56FE\u7247\u8D85\u8FC7 12 MB\uFF0C\u8BF7\u6362\u4E00\u5F20\u66F4\u5C0F\u7684\u3002",
      customErrorRead: "\u65E0\u6CD5\u8BFB\u53D6\u8BE5\u56FE\u7247\uFF0C\u8BF7\u6362\u4E00\u5F20\u3002",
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
        bees: "\u871C\u8702",           // 蜜蜂
        custom: "\u81EA\u8A02\u5716\u6848" // 自訂圖案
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
      customNeedImage: "\u8ACB\u5148\u4E0A\u50B3\u5716\u7247\uFF0C\u518D\u52A0\u5165\u8CFC\u7269\u888B\u3002",
      customAdded: "\u5716\u7247\u5DF2\u65B0\u589E\u3002\u5207\u63DB\u5370\u82B1\u5373\u53EF\u6BD4\u8F03\u3002",
      customErrorType: "\u8ACB\u9078\u64C7 PNG\u3001JPG \u6216 WebP \u5716\u7247\u3002",
      customErrorSize: "\u5716\u7247\u8D85\u904E 12 MB\uFF0C\u8ACB\u63DB\u4E00\u5F35\u66F4\u5C0F\u7684\u3002",
      customErrorRead: "\u7121\u6CD5\u8B80\u53D6\u8A72\u5716\u7247\uFF0C\u8ACB\u63DB\u4E00\u5F35\u3002",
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

  function priceFor(packId) {
    return (CONFIG.PRICES && CONFIG.PRICES[packId]) || null;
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
        return item && printById[item.printId] && packs[item.packId] && item.qty > 0 &&
          (item.printId !== "custom" || !!item.customImage);
      });
    } catch (e) {
      return memoryBag.slice();
    }
  }

  function saveBag(bag) {
    memoryBag = bag.map(function (item) {
      return { printId: item.printId, packId: item.packId, qty: item.qty, customImage: item.customImage };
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
  var customStatus = $("[data-custom-status]");
  var customFile = $("[data-custom-file]");
  var customSwatch = $(".swatch--custom");
  var customRadio = $('input[name="print"][value="custom"]');
  var customImage = null;

  function imageFor(print) {
    if (!print) return "";
    return (print.id === "custom" && customImage) ? customImage : print.image;
  }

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

  var initialSel = getSelection();
  var lastPrintId = initialSel.printId;
  var lastPackId = initialSel.packId;
  var peelBusy = false;

  function setPreviewContent(print) {
    if (!previewImage) return;
    previewImage.src = imageFor(print);
    previewImage.alt = print.name + T.altSuffix;
  }

  function pulseTag() {
    var tag = document.querySelector(".preview-tag");
    if (!tag) return;
    tag.classList.remove("is-tagging");
    void tag.offsetWidth;
    tag.classList.add("is-tagging");
    window.setTimeout(function () { tag.classList.remove("is-tagging"); }, 520);
  }

  function cinchPreview() {
    var wrap = document.querySelector(".preview-swatch-wrap");
    if (!wrap || !motionEnabled() || prefersReduced()) return;
    wrap.classList.remove("is-cinching");
    void wrap.offsetWidth;
    wrap.classList.add("is-cinching");
    window.setTimeout(function () { wrap.classList.remove("is-cinching"); }, 560);
  }

  function peelTo(print) {
    var wrap = document.querySelector(".preview-swatch-wrap");
    if (!previewImage || !wrap) { setPreviewContent(print); return; }
    if (!motionEnabled() || prefersReduced() || peelBusy) { setPreviewContent(print); return; }

    var started = false;
    function start() {
      if (started) return;
      started = true;
      peelBusy = true;
      wrap.classList.remove("is-dropping", "is-cinching");
      wrap.classList.add("is-peeling");

      window.setTimeout(function () {
        setPreviewContent(print);
        wrap.classList.remove("is-peeling");
        wrap.classList.add("is-dropping");
        void previewImage.offsetWidth;
        window.requestAnimationFrame(function () {
          window.requestAnimationFrame(function () {
            wrap.classList.remove("is-dropping");
            peelBusy = false;
          });
        });
      }, 300);
    }

    var pre = new Image();
    pre.onload = start;
    pre.onerror = start;
    pre.src = imageFor(print);
    if (pre.complete) start();
  }

  function updatePreview() {
    var sel = getSelection();
    var print = printById[sel.printId];
    var pack = packs[sel.packId];
    if (!print || !pack) return;

    var printChanged = sel.printId !== lastPrintId;
    var packChanged = sel.packId !== lastPackId;
    lastPrintId = sel.printId;
    lastPackId = sel.packId;

    if (printChanged) {
      peelTo(print);
    } else if (packChanged) {
      cinchPreview();
    }

    if (previewTagText) {
      previewTagText.textContent = print.name + " \u00B7 " + pack.label;
    }
    renderPrice();

    var needImage = sel.printId === "custom" && !customImage;
    if (addBtn) addBtn.disabled = needImage;
    if (customStatus) {
      customStatus.hidden = !needImage;
      customStatus.textContent = needImage ? T.customNeedImage : "";
      customStatus.classList.remove("is-error");
    }
    pulseTag();
  }

  function renderPrice() {
    if (!priceEl) return;
    var sel = getSelection();
    priceEl.textContent = formatPrice(priceFor(sel.packId));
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
        img.src = item.customImage || print.image;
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
        priceLine.textContent = formatPrice(priceFor(item.packId) * item.qty);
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
    if (subtotal) {
      var total = bag.reduce(function (sum, item) {
        return sum + (priceFor(item.packId) || 0) * item.qty;
      }, 0);
      subtotal.textContent = formatPrice(total);
    }
  }

  /* ---------------------------------------------------------------- */
  /* Bag mutations                                                    */
  /* ---------------------------------------------------------------- */
  function addToBag(printId, packId) {
    if (printId === "custom" && !customImage) {
      announce(T.customNeedImage);
      return;
    }
    var bag = loadBag();
    var existing = null;
    bag.forEach(function (item) {
      if (item.printId === printId && item.packId === packId) existing = item;
    });
    if (existing) {
      existing.qty += 1;
      if (printId === "custom") existing.customImage = customImage;
    } else {
      bag.push({
        printId: printId,
        packId: packId,
        qty: 1,
        customImage: printId === "custom" ? customImage : undefined
      });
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

  function prefersReduced() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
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
    if (!motionEnabled() || prefersReduced()) return;

    var groups = [
      { sel: ".section-head .eyebrow", dir: "up" },
      { sel: ".section-head .lede", dir: "up" },
      { sel: ".stat", dir: "up", stagger: 100 },
      { sel: ".why-item", dir: "up", stagger: 80 },
      { sel: ".step", dir: "up", stagger: 110 },
      { sel: ".limits-col", dir: "up", stagger: 90 },
      { sel: ".care-note", dir: "up" },
      { sel: ".teaser-copy", dir: "left" },
      { sel: ".teaser .bee-seal", dir: "right" },
      { sel: ".faq-row", dir: "up", stagger: 55 },
      { sel: ".faq-foot", dir: "up" },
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
    if (!motionEnabled() || prefersReduced()) return;
    var bandImg = document.querySelector(".photo-band img");
    var heroImg = document.querySelector(".hero-photo");
    var preview = document.querySelector(".preview");
    var shop = document.querySelector(".shop");
    if (!bandImg && !heroImg && !preview) return;

    var bandTop = 0, bandH = 1, heroTop = 0, heroH = 1, shopTop = 0, shopH = 1;
    var ticking = false;

    function measure() {
      if (bandImg) { bandTop = docTop(bandImg); bandH = bandImg.offsetHeight || 1; }
      if (heroImg) { heroTop = docTop(heroImg); heroH = heroImg.offsetHeight || 1; }
      if (shop) { shopTop = docTop(shop); shopH = shop.offsetHeight || 1; }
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
        var hs = 1.09 - hp * 0.05;
        heroImg.style.transform = "translate3d(0, " + hy.toFixed(1) + "px, 0) scale(" + hs.toFixed(3) + ")";
      }

      if (preview && shop) {
        var pp = (sy - shopTop) / Math.max(1, shopH - vh);
        pp = Math.max(0, Math.min(1, pp));
        var tilt = (0.5 - pp) * 5;
        var ps = 0.985 + 0.015 * Math.sin(pp * Math.PI);
        preview.style.transform = "perspective(1200px) rotateY(" + tilt.toFixed(2) + "deg) scale(" + ps.toFixed(3) + ")";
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
    if (!motionEnabled() || prefersReduced() || !("IntersectionObserver" in window)) return;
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
    if (!motionEnabled() || prefersReduced()) return;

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
    if (!motionEnabled() || prefersReduced()) { curtain.style.display = "none"; return; }
    window.setTimeout(function () { curtain.classList.add("is-open"); }, 550);
  }

  function initSplitType() {
    if (!motionEnabled() || prefersReduced()) return;

    function split(el, isHero) {
      if (el.getAttribute("data-split") === "done") return;
      el.setAttribute("data-split", "done");

      var lines = isHero ? el.querySelectorAll(".line") : [el];
      var words = [];
      Array.prototype.forEach.call(lines, function (line) {
        var text = line.textContent;
        line.textContent = "";
        var parts = text.split(/\s+/).filter(Boolean);
        parts.forEach(function (part, i) {
          var word = document.createElement("span");
          word.className = "word";
          var inner = document.createElement("span");
          inner.className = "word-inner";
          inner.textContent = part;
          word.appendChild(inner);
          line.appendChild(word);
          if (i < parts.length - 1) line.appendChild(document.createTextNode(" "));
          words.push(word);
        });
      });

      words.forEach(function (word, i) {
        word.style.setProperty("--word-delay", (i * 45) + "ms");
        var clean = word.textContent.toLowerCase().replace(/[^a-z]/g, "");
        if (clean === "fresh" || clean === "wax") word.classList.add("is-accent");
      });

      if (isHero) {
        window.setTimeout(function () { el.classList.add("is-split-in"); }, 760);
        return;
      }

      if (!("IntersectionObserver" in window)) {
        el.classList.add("is-split-in");
        return;
      }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-split-in");
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -10% 0px", threshold: 0.15 });
      io.observe(el);
    }

    var hero = document.querySelector(".hero-title");
    if (hero) split(hero, true);

    var headings = document.querySelectorAll(".section-head .display, .closing .display, .pin-feature .display");
    Array.prototype.forEach.call(headings, function (el) { split(el, false); });
  }

  function initPointerFlare() {
    if (!motionEnabled() || prefersReduced()) return;
    if (!window.matchMedia || !window.matchMedia("(pointer: fine)").matches) return;

    var stage = document.querySelector(".preview-stage");
    if (stage) {
      stage.addEventListener("pointermove", function (e) {
        var r = stage.getBoundingClientRect();
        var nx = (e.clientX - r.left) / r.width - 0.5;
        var ny = (e.clientY - r.top) / r.height - 0.5;
        stage.style.setProperty("--pt-x", (ny * -4).toFixed(2) + "deg");
        stage.style.setProperty("--pt-y", (nx * 5).toFixed(2) + "deg");
        stage.style.setProperty("--gx", ((nx + 0.5) * 100).toFixed(1) + "%");
        stage.style.setProperty("--gy", ((ny + 0.5) * 100).toFixed(1) + "%");
        stage.classList.add("is-tilting");
      });
      stage.addEventListener("pointerleave", function () {
        stage.style.setProperty("--pt-x", "0deg");
        stage.style.setProperty("--pt-y", "0deg");
        stage.classList.remove("is-tilting");
      });
    }

    var buttons = document.querySelectorAll(".hero-actions .btn, .product-cta .add-btn, .closing .btn");
    Array.prototype.forEach.call(buttons, function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        var nx = (e.clientX - r.left) / r.width - 0.5;
        var ny = (e.clientY - r.top) / r.height - 0.5;
        btn.style.setProperty("--mag-x", (nx * 10).toFixed(1) + "px");
        btn.style.setProperty("--mag-y", (ny * 8).toFixed(1) + "px");
      });
      btn.addEventListener("pointerleave", function () {
        btn.style.setProperty("--mag-x", "0px");
        btn.style.setProperty("--mag-y", "0px");
      });
    });
  }

  function initHeroPeel() {
    var visual = document.querySelector(".hero-visual");
    var handle = document.querySelector(".hero-peel-handle");
    if (!visual || !handle) return;
    if (!motionEnabled() || prefersReduced()) return;

    var dragging = false;
    var suppressClick = false;
    var startX = 0;
    var startY = 0;
    var maxPeel = 0;

    function maxFor() {
      var r = visual.getBoundingClientRect();
      return Math.min(r.width, r.height) * 0.62;
    }

    function setPeel(px) {
      var v = Math.max(0, Math.min(maxPeel, px));
      visual.style.setProperty("--peel", v.toFixed(1) + "px");
    }

    handle.addEventListener("pointerdown", function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      dragging = true;
      suppressClick = false;
      startX = e.clientX;
      startY = e.clientY;
      maxPeel = maxFor();
      visual.classList.add("is-dragging");
      if (handle.setPointerCapture) {
        try { handle.setPointerCapture(e.pointerId); } catch (err) {}
      }
    });

    window.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = startX - e.clientX;
      var dy = e.clientY - startY;
      if (Math.abs(dx) + Math.abs(dy) > 6) suppressClick = true;
      setPeel((dx + dy) * 0.7);
    });

    function endDrag() {
      if (!dragging) return;
      dragging = false;
      visual.classList.remove("is-dragging");
      visual.style.setProperty("--peel", "0px");
      visual.classList.add("is-used");
      window.setTimeout(function () { suppressClick = false; }, 350);
    }

    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    handle.addEventListener("click", function () {
      if (suppressClick) return;
      maxPeel = maxFor();
      visual.classList.remove("is-dragging");
      visual.classList.add("is-used");
      visual.style.setProperty("--peel", (maxPeel * 0.72).toFixed(1) + "px");
      window.setTimeout(function () {
        visual.style.setProperty("--peel", "0px");
      }, 720);
    });
  }

  function initPackSeal() {
    var grid = document.querySelector(".pack-grid");
    if (!grid) return;

    var seal = document.createElement("span");
    seal.className = "pack-seal";
    seal.setAttribute("aria-hidden", "true");
    var img = document.createElement("img");
    img.src = "bee-mark.png";
    img.alt = "";
    img.width = 20;
    seal.appendChild(img);
    grid.appendChild(seal);

    function place() {
      var checked = grid.querySelector('input[name="pack"]:checked');
      if (!checked) return;
      var option = checked.closest(".pack-option");
      if (!option) return;
      var card = option.querySelector(".pack-card");
      if (!card) return;
      var gr = grid.getBoundingClientRect();
      var cr = card.getBoundingClientRect();
      var x = cr.left - gr.left + cr.width - 44;
      var y = cr.top - gr.top + 10;
      seal.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
    }

    place();
    window.requestAnimationFrame(function () { seal.classList.add("is-ready"); });

    var inputs = grid.querySelectorAll('input[name="pack"]');
    Array.prototype.forEach.call(inputs, function (input) {
      input.addEventListener("change", function () {
        place();
        seal.classList.remove("is-pressing");
        void seal.offsetWidth;
        seal.classList.add("is-pressing");
        window.setTimeout(function () { seal.classList.remove("is-pressing"); }, 520);
      });
    });

    window.addEventListener("resize", place);
  }

  function initTornEdge() {
    var tear = document.querySelector(".torn-tear");
    var frame = document.querySelector(".band-frame");
    if (!tear || !frame) return;
    if (!motionEnabled() || prefersReduced()) return;

    var top = 0;
    var h = 1;
    var ticking = false;

    function measure() {
      top = docTop(frame);
      h = frame.offsetHeight || 1;
    }

    function update() {
      ticking = false;
      var vh = window.innerHeight || document.documentElement.clientHeight;
      var sy = window.scrollY || window.pageYOffset || 0;
      var p = (sy + vh - top) / (vh + h * 0.25);
      p = Math.max(0, Math.min(1, p));
      var t = Math.max(0, Math.min(1, (p - 0.15) / 0.65));
      tear.style.transform = "translate3d(0," + ((1 - t) * 100).toFixed(2) + "%,0)";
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

  function initCustomUpload() {
    if (!customFile || !customSwatch || !customRadio) return;

    function setStatus(message, isError) {
      if (!customStatus) return;
      customStatus.textContent = message || "";
      customStatus.hidden = !message;
      customStatus.classList.toggle("is-error", !!isError);
    }

    customFile.addEventListener("change", function () {
      var file = customFile.files && customFile.files[0];
      if (!file) return;

      if (!/^image\/(png|jpeg|webp)$/.test(file.type)) {
        setStatus(T.customErrorType, true);
        customFile.value = "";
        return;
      }
      if (file.size > 12 * 1024 * 1024) {
        setStatus(T.customErrorSize, true);
        customFile.value = "";
        return;
      }

      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        var size = 640;
        var canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        var ctx = canvas.getContext("2d");
        ctx.fillStyle = "#FBF4DF";
        ctx.fillRect(0, 0, size, size);
        var side = Math.min(img.naturalWidth, img.naturalHeight);
        var sx = (img.naturalWidth - side) / 2;
        var sy = (img.naturalHeight - side) / 2;
        ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);

        try {
          customImage = canvas.toDataURL("image/jpeg", 0.84);
        } catch (err) {
          setStatus(T.customErrorRead, true);
          URL.revokeObjectURL(url);
          customFile.value = "";
          return;
        }
        URL.revokeObjectURL(url);

        customRadio.checked = true;
        var thumb = customSwatch.querySelector(".custom-thumb");
        if (!thumb) {
          thumb = document.createElement("img");
          thumb.className = "custom-thumb";
          thumb.alt = "";
          customSwatch.appendChild(thumb);
        }
        thumb.src = customImage;
        customSwatch.classList.add("has-image");

        lastPrintId = null;
        updatePreview();
        setStatus(T.customAdded, false);
        customFile.value = "";
      };
      img.onerror = function () {
        setStatus(T.customErrorRead, true);
        URL.revokeObjectURL(url);
        customFile.value = "";
      };
      img.src = url;
    });
  }

  /* ---------------------------------------------------------------- */
  /* Init                                                             */
  /* ---------------------------------------------------------------- */
  if (prefersReduced()) document.documentElement.classList.add("reduced-motion");
  renderBag();
  initScrollReveal();
  initSplitType();
  initParallax();
  initPointerFlare();
  initHeroPeel();
  initPackSeal();
  initTornEdge();
  initCustomUpload();
  initWrapCurtain();
  initScrollProgress();
  initCountUp();
  initPinnedPrints();
  initMotionToggle();
})();
