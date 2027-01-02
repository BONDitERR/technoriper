(() => {
  "use strict";

  const data = {
    laptop: [
      { name: "Офисный / ультрабук", price: [1400, 1800], discount: [150, 250], hint: "ASUS VivoBook, Acer Aspire, Lenovo IdeaPad, HP 250/255, Huawei MateBook" },
      { name: "Сложный разбор / старый", price: [2300, 2900], discount: [250, 400], hint: "Разбор через клавиатуру, скрытые крепления, моноблоки и трансформеры" },
      { name: "Игровой · средний сегмент", price: [3000, 4000], discount: [300, 500], hint: "MSI Katana, Acer Nitro, ASUS TUF, Lenovo LOQ, HP Victus" },
      { name: "Топовый игровой / рабочий", price: [5000, 7000], discount: [500, 900], hint: "ASUS ROG, Lenovo Legion Pro, MSI Raider, Predator Helios" }
    ],
    gpu: [
      { name: "Бюджетная / офисная", price: [1200, 1600], discount: [100, 200], hint: "GT 710–1030, GTX 750 Ti / 1050 / 1650, RX 460 / 550 / 560 / 6400" },
      { name: "Средний игровой сегмент", price: [3000, 4000], discount: [200, 350], hint: "GTX 1060 / 1660, RTX 2060 / 3050 / 3060 / 4060, RX 580 / 6600 / 7600" },
      { name: "Горячий сегмент", price: [4500, 6000], discount: [350, 600], hint: "RTX 3070 / 3070 Ti / 4070, RTX 3080, RX 6700 XT / 6800 / 7800 XT" },
      { name: "Флагманы", price: [7000, 9500], discount: [500, 900], hint: "RTX 3090 / 4080 / 4090 / 5080, RX 7900 XT / XTX, сложные системы охлаждения" },
      { name: "Ультра-флагман / особо сложная", price: [9500, 12000], discount: [700, 1200], hint: "RTX 5090, нестандартные кулеры, сложная разборка и большой объём работ" }
    ],
    pc: [
      { name: "Офисный / домашний ПК", price: [1300, 1700], discount: [100, 200], hint: "Базовая конфигурация, штатный или башенный кулер" },
      { name: "Игровой ПК · башня + GPU", price: [3500, 5000], discount: [300, 500], hint: "Игровая конфигурация с башенным кулером и обслуживанием видеокарты" },
      { name: "Топ-ПК · СЖО / флагманы", price: [8000, 11000], discount: [700, 1200], hint: "Мощные процессоры, СЖО 240–420 мм, флагманские видеокарты" }
    ]
  };

  const names = { laptop: "Ноутбук", gpu: "Видеокарта", pc: "Системный блок" };
  const gpuModels = [
    "NVIDIA GeForce GT 710","NVIDIA GeForce GT 730","NVIDIA GeForce GT 1030",
    "NVIDIA GeForce GTX 750 Ti","NVIDIA GeForce GTX 950","NVIDIA GeForce GTX 960","NVIDIA GeForce GTX 970","NVIDIA GeForce GTX 980","NVIDIA GeForce GTX 1050","NVIDIA GeForce GTX 1050 Ti","NVIDIA GeForce GTX 1060 3GB","NVIDIA GeForce GTX 1060 6GB","NVIDIA GeForce GTX 1070","NVIDIA GeForce GTX 1070 Ti","NVIDIA GeForce GTX 1080","NVIDIA GeForce GTX 1080 Ti",
    "NVIDIA GeForce GTX 1650","NVIDIA GeForce GTX 1650 Super","NVIDIA GeForce GTX 1660","NVIDIA GeForce GTX 1660 Super","NVIDIA GeForce GTX 1660 Ti",
    "NVIDIA GeForce RTX 2060","NVIDIA GeForce RTX 2060 Super","NVIDIA GeForce RTX 2070","NVIDIA GeForce RTX 2070 Super","NVIDIA GeForce RTX 2080","NVIDIA GeForce RTX 2080 Super","NVIDIA GeForce RTX 2080 Ti",
    "NVIDIA GeForce RTX 3050","NVIDIA GeForce RTX 3060 8GB","NVIDIA GeForce RTX 3060 12GB","NVIDIA GeForce RTX 3060 Ti","NVIDIA GeForce RTX 3070","NVIDIA GeForce RTX 3070 Ti","NVIDIA GeForce RTX 3080 10GB","NVIDIA GeForce RTX 3080 12GB","NVIDIA GeForce RTX 3080 Ti","NVIDIA GeForce RTX 3090","NVIDIA GeForce RTX 3090 Ti",
    "NVIDIA GeForce RTX 4060","NVIDIA GeForce RTX 4060 Ti 8GB","NVIDIA GeForce RTX 4060 Ti 16GB","NVIDIA GeForce RTX 4070","NVIDIA GeForce RTX 4070 Super","NVIDIA GeForce RTX 4070 Ti","NVIDIA GeForce RTX 4070 Ti Super","NVIDIA GeForce RTX 4080","NVIDIA GeForce RTX 4080 Super","NVIDIA GeForce RTX 4090",
    "NVIDIA GeForce RTX 5050","NVIDIA GeForce RTX 5060","NVIDIA GeForce RTX 5060 Ti","NVIDIA GeForce RTX 5070","NVIDIA GeForce RTX 5070 Ti","NVIDIA GeForce RTX 5080","NVIDIA GeForce RTX 5090",
    "AMD Radeon RX Vega 56","AMD Radeon RX Vega 64","AMD Radeon RX 5500 XT","AMD Radeon RX 5600 XT","AMD Radeon RX 5700","AMD Radeon RX 5700 XT",
    "AMD Radeon RX 6400","AMD Radeon RX 6500 XT","AMD Radeon RX 6600","AMD Radeon RX 6600 XT","AMD Radeon RX 6650 XT","AMD Radeon RX 6700 XT","AMD Radeon RX 6750 XT","AMD Radeon RX 6800","AMD Radeon RX 6800 XT","AMD Radeon RX 6900 XT","AMD Radeon RX 6950 XT",
    "AMD Radeon RX 7600","AMD Radeon RX 7600 XT","AMD Radeon RX 7700 XT","AMD Radeon RX 7800 XT","AMD Radeon RX 7900 GRE","AMD Radeon RX 7900 XT","AMD Radeon RX 7900 XTX","AMD Radeon RX 9060 XT","AMD Radeon RX 9070","AMD Radeon RX 9070 XT",
    "Intel Arc A380","Intel Arc A580","Intel Arc A750","Intel Arc A770","Intel Arc B570","Intel Arc B580",
    "Не знаю / встроенная графика","Другая модель — укажу мастеру"
  ];
  const cpuModels = [
    "Intel Core i3-6100","Intel Core i5-6400","Intel Core i7-6700K","Intel Core i5-7400","Intel Core i7-7700K",
    "Intel Core i3-8100","Intel Core i5-8400","Intel Core i7-8700K","Intel Core i5-9400F","Intel Core i7-9700K","Intel Core i9-9900K",
    "Intel Core i3-10100","Intel Core i5-10400F","Intel Core i7-10700K","Intel Core i9-10900K",
    "Intel Core i5-11400F","Intel Core i7-11700K","Intel Core i9-11900K",
    "Intel Core i3-12100F","Intel Core i5-12400F","Intel Core i5-12600K","Intel Core i7-12700K","Intel Core i9-12900K",
    "Intel Core i5-13400F","Intel Core i5-13600K","Intel Core i7-13700K","Intel Core i9-13900K",
    "Intel Core i5-14400F","Intel Core i5-14600K","Intel Core i7-14700K","Intel Core i9-14900K",
    "Intel Core Ultra 5 225","Intel Core Ultra 5 245K","Intel Core Ultra 7 265K","Intel Core Ultra 9 285K",
    "AMD Ryzen 3 1200","AMD Ryzen 5 1600","AMD Ryzen 5 2600","AMD Ryzen 7 2700X",
    "AMD Ryzen 3 3100","AMD Ryzen 5 3600","AMD Ryzen 5 3600X","AMD Ryzen 7 3700X","AMD Ryzen 9 3900X","AMD Ryzen 9 3950X",
    "AMD Ryzen 3 4100","AMD Ryzen 5 4500","AMD Ryzen 5 5500","AMD Ryzen 5 5600","AMD Ryzen 5 5600X","AMD Ryzen 7 5700X","AMD Ryzen 7 5700X3D","AMD Ryzen 7 5800X","AMD Ryzen 7 5800X3D","AMD Ryzen 9 5900X","AMD Ryzen 9 5950X",
    "AMD Ryzen 5 7500F","AMD Ryzen 5 7600","AMD Ryzen 5 7600X","AMD Ryzen 7 7700","AMD Ryzen 7 7700X","AMD Ryzen 7 7800X3D","AMD Ryzen 9 7900","AMD Ryzen 9 7900X","AMD Ryzen 9 7900X3D","AMD Ryzen 9 7950X","AMD Ryzen 9 7950X3D",
    "AMD Ryzen 5 8400F","AMD Ryzen 5 8500G","AMD Ryzen 5 8600G","AMD Ryzen 7 8700G",
    "AMD Ryzen 5 9600X","AMD Ryzen 7 9700X","AMD Ryzen 7 9800X3D","AMD Ryzen 9 9900X","AMD Ryzen 9 9900X3D","AMD Ryzen 9 9950X","AMD Ryzen 9 9950X3D",
    "AMD Threadripper 3960X","AMD Threadripper 3970X","AMD Threadripper 3990X","AMD Threadripper 7960X","AMD Threadripper 7970X","AMD Threadripper 7980X",
    "Не знаю","Другая модель — укажу мастеру"
  ];

  let device = "laptop";
  let tier = 0;
  const $ = id => document.getElementById(id);
  const fmt = n => Math.round(n).toLocaleString("ru-RU");
  const required = id => {
    const el = $(id);
    if (!el) throw new Error(`Калькулятор: не найден элемент #${id}`);
    return el;
  };

  function fillList(id, items) {
    const list = required(id);
    list.replaceChildren(...items.map(value => {
      const option = document.createElement("option");
      option.value = value;
      return option;
    }));
  }

  function gpuClass(value) {
    const v = value.toLowerCase();
    if (/rtx\s*5090/.test(v)) return 4;
    if (/rtx\s*(5080|4090|4080)|rx\s*(7900\s*xtx|9070\s*xt|7900\s*xt|6900|6950)|rtx\s*3090/.test(v)) return 3;
    if (/rtx\s*(4070|3080|3070|5070|5060\s*ti)|rx\s*(7800|7700|6800|6700|6750|7900\s*gre)/.test(v)) return 2;
    if (/rtx\s*(2060|3060|4060|5060)|gtx\s*(1660|1080|1070)|rx\s*(6600|7600|5700)|arc\s*(a750|a770|b580)/.test(v)) return 1;
    return 0;
  }

  function cpuClass(value) {
    const v = value.toLowerCase();
    if (/threadripper|ultra\s*9|core\s*i9-(12|13|14|15)|ryzen\s*9\s*(79|99|59|39)/.test(v)) return 3;
    if (/ultra\s*7|core\s*i7-(12|13|14|15)|ryzen\s*7\s*(7800x3d|9800x3d|5800x3d|5700x3d|7700|9700)|ryzen\s*9\s*(7900|7950|5900|5950)|core\s*i9-(10|11)|ryzen\s*7\s*3700/.test(v)) return 2;
    if (/core\s*i[357]-|ultra\s*5|ryzen\s*[3579]\s/.test(v)) return 1;
    return 0;
  }

  function renderTiers() {
    const box = required("tierChoices");
    const tiers = data[device];
    tier = Math.max(0, Math.min(tier, tiers.length - 1));
    box.replaceChildren();

    tiers.forEach((item, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "choice tier-choice" + (index === tier ? " active" : "");
      button.setAttribute("aria-pressed", String(index === tier));
      const title = document.createElement("span");
      title.textContent = `${index + 1}. ${item.name}`;
      const price = document.createElement("small");
      price.textContent = `${fmt(item.price[0])}–${fmt(item.price[1])} ₽`;
      button.append(title, price);
      button.addEventListener("click", () => {
        tier = index;
        renderTiers();
        calculate();
      });
      box.appendChild(button);
    });

    const hints = [tiers[tier].hint, "Для ноутбуков и видеокарт UPSIREN U6 PRO учитывается в тарифе, если штатные термопрокладки требуют замены и материал подходит по зазору. PTM7950 включён в премиальные категории; в остальных может быть выбран отдельно."];
    required("tierHint").textContent = hints.join(". ");
  }

  function classifyFromConfiguration() {
    const gpu = required("gpuSelect").value.trim();
    const cpu = required("cpuSelect").value.trim();
    const cooling = Number(required("cooling").value);
    const validGpu = gpu && !/не знаю|другая модель/i.test(gpu);
    const validCpu = cpu && !/не знаю|другая модель/i.test(cpu);

    if (device === "gpu" && validGpu) {
      tier = Math.min(data.gpu.length - 1, gpuClass(gpu));
    } else if (device === "pc" && (validGpu || validCpu || cooling > 0)) {
      let level = Math.max(validGpu ? gpuClass(gpu) : 0, validCpu ? cpuClass(cpu) : 0);
      if (cooling === 1) level = Math.max(level, 1);
      if (cooling >= 2) level = 2;
      tier = level >= 3 ? 2 : level;
    } else if (device === "laptop" && validGpu) {
      // Для ноутбуков модель CPU сама по себе не определяет сложность разборки.
      const level = gpuClass(gpu);
      if (level >= 2) tier = 3;
      else if (level === 1) tier = 2;
    }

    renderTiers();
    calculate();
  }

  function premiumIncludesPtm() {
    return (device === "laptop" && tier === 3) ||
           (device === "gpu" && tier >= 2) ||
           (device === "pc" && tier === 2);
  }

  function buildOrderMessage(low, high, item, lines) {
    const model = required("model").value.trim();
    const gpu = required("gpuSelect").value.trim();
    const cpu = required("cpuSelect").value.trim();
    const coolingSelect = required("cooling");
    const cooling = coolingSelect.options[coolingSelect.selectedIndex]?.text || "не указано";
    return [
      "Здравствуйте! Хочу уточнить обслуживание в ТЕХНОРИПЕР.",
      `Устройство: ${names[device]}`,
      `Категория: ${item.name}`,
      `Модель устройства: ${model || "не указана"}`,
      `Видеокарта: ${gpu || "не указана"}`,
      `Процессор: ${cpu || "не указан"}`,
      `Охлаждение: ${cooling}`,
      `Материалы: ${premiumIncludesPtm() ? "PTM7950 (если применим) и UPSIREN U6 PRO (если требуется замена прокладок)" : "стандартные совместимые термоинтерфейсы; UPSIREN U6 PRO при необходимости замены термопрокладок"}`,
      `Дополнительные опции: ${lines.length ? lines.join(", ") : "нет"}`,
      `Предварительная стоимость: ${fmt(low)}–${fmt(high)} ₽.`,
      "Прошу уточнить возможность и окончательную стоимость обслуживания."
    ].join("\n");
  }

  function calculate() {
    const item = data[device][tier];
    if (!item) return;
    let low = item.price[0];
    let high = item.price[1];
    const rows = [{ name: `Обслуживание: ${item.name}`, low, high }];
    const extras = [];

    const ptm = required("honey").checked;
    const fan = required("fan").checked;
    const windows = required("windows").checked;
    const own = required("own").checked;
    const ptmIncluded = premiumIncludesPtm();

    if (ptm && !ptmIncluded) {
      low += 500; high += 800;
      rows.push({ name: "PTM7950 вместо стандартной пасты (при совместимости)", low: 500, high: 800 });
      extras.push("PTM7950");
    } else if (ptmIncluded) {
      rows.push({ name: "PTM7950 включён в премиальный тариф (при совместимости)", low: 0, high: 0 });
    }
    if (fan) {
      low += 400; high += 600;
      rows.push({ name: "Профилактика разборного вентилятора", low: 400, high: 600 });
      extras.push("профилактика вентилятора");
    }
    if (windows) {
      low += 1500; high += 2500;
      rows.push({ name: "Windows + драйверы + базовое ПО", low: 1500, high: 2500 });
      extras.push("Windows, драйверы и базовое ПО");
    }
    if (own) {
      low -= item.discount[1];
      high -= item.discount[0];
      rows.push({ name: "Скидка за материалы клиента", low: -item.discount[1], high: -item.discount[0] });
      extras.push("свои расходные материалы");
    }

    required("total").textContent = `${fmt(low)}–${fmt(high)} ₽`;
    required("baseLabel").textContent = `${names[device]} · ${item.name}`;
    const summary = required("summary");
    summary.replaceChildren();
    rows.forEach(row => {
      const line = document.createElement("div");
      const label = document.createElement("span");
      label.textContent = row.name;
      const value = document.createElement("span");
      value.textContent = row.low === 0 && row.high === 0 ? "Включено" :
        `${row.low < 0 ? "−" : "+"}${fmt(Math.abs(row.low))}–${fmt(Math.abs(row.high))} ₽`;
      line.append(label, value);
      summary.appendChild(line);
    });

    const orderLink = required("orderLink");
    orderLink.href = "https://vk.me/technoriper";
    orderLink.dataset.orderMessage = buildOrderMessage(low, high, item, extras);
  }

  function legacyCopyText(message) {
    const field = document.createElement("textarea");
    field.value = message;
    field.setAttribute("readonly", "");
    // iOS Safari часто не копирует из элемента, убранного за пределы экрана.
    // Оставляем его в видимой области на время синхронного вызова copy.
    Object.assign(field.style, {
      position: "fixed", left: "8px", top: "8px", width: "calc(100% - 16px)",
      height: "40px", padding: "8px", opacity: "0.02", zIndex: "2147483647",
      fontSize: "16px", background: "#fff", color: "#000"
    });
    document.body.appendChild(field);
    try { field.focus({ preventScroll: true }); } catch (_) { field.focus(); }
    field.select();
    field.setSelectionRange(0, field.value.length);
    let copied = false;
    try { copied = document.execCommand("copy"); } catch (_) {}
    field.remove();
    return copied;
  }

  function showManualCopy(message, status) {
    if (!status) return;
    let panel = $("manualOrderCopy");
    if (!panel) {
      panel = document.createElement("div");
      panel.id = "manualOrderCopy";
      panel.className = "manual-order-copy";
      panel.style.cssText = "margin-top:12px;padding:12px;border:1px solid #d34b4b;border-radius:10px;background:#171717;color:#fff";
      const label = document.createElement("p");
      label.textContent = "Автокопирование заблокировано браузером. Нажмите на текст ниже, выделите его и выберите «Копировать»:";
      const field = document.createElement("textarea");
      field.id = "manualOrderText";
      field.readOnly = true;
      field.rows = 8;
      field.setAttribute("aria-label", "Текст заявки для копирования вручную");
      field.style.cssText = "display:block;box-sizing:border-box;width:100%;margin-top:8px;padding:10px;border-radius:7px;font:16px/1.4 sans-serif;color:#111;background:#fff;user-select:text;-webkit-user-select:text";
      field.addEventListener("click", () => { field.focus(); field.select(); field.setSelectionRange(0, field.value.length); });
      panel.append(label, field);
      status.insertAdjacentElement("afterend", panel);
    }
    $("manualOrderText").value = message;
    panel.hidden = false;
  }

  async function copyOrderAndOpenChat(event) {
    event.preventDefault();
    const link = required("orderLink");
    const message = link.dataset.orderMessage || "";
    const status = $("orderStatus");

    // Запускаем Clipboard API прямо в обработчике касания, до открытия VK.
    let clipboardPromise = null;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        clipboardPromise = navigator.clipboard.writeText(message).then(() => true).catch(() => false);
      }
    } catch (_) {}

    // Синхронный резервный способ особенно важен для мобильного Safari.
    let copied = legacyCopyText(message);

    // Открываем VK в том же пользовательском действии, не дожидаясь Promise.
    const chatWindow = window.open("https://vk.me/technoriper", "_blank");

    if (!copied && clipboardPromise) copied = await clipboardPromise;

    if (status) {
      status.textContent = copied
        ? "Заявка скопирована! В диалоге ТЕХНОРИПЕР нажмите и удерживайте поле сообщения, затем выберите «Вставить»."
        : "Браузер не разрешил автоматическое копирование. Ниже доступен текст заявки для ручного копирования.";
      status.classList.toggle("is-error", !copied);
      status.hidden = false;
      status.setAttribute("role", copied ? "status" : "alert");
    }

    if (!copied) showManualCopy(message, status);
    else if ($("manualOrderCopy")) $("manualOrderCopy").hidden = true;

    if (!chatWindow && status) {
      status.textContent += " Если VK не открылся, разрешите всплывающие окна и нажмите кнопку ещё раз.";
    }
  }

  function setDevice(nextDevice) {
    if (!Object.prototype.hasOwnProperty.call(data, nextDevice)) return;
    device = nextDevice;
    tier = 0;
    document.querySelectorAll("[data-device]").forEach(button => {
      const active = button.dataset.device === device;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    renderTiers();
    calculate();
  }

  function initCalculator() {
    fillList("gpuList", gpuModels);
    fillList("cpuList", cpuModels);

    document.querySelectorAll("[data-device]").forEach(button => {
      button.addEventListener("click", () => setDevice(button.dataset.device));
      const active = button.dataset.device === device;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    ["honey", "fan", "own", "windows"].forEach(id => required(id).addEventListener("change", calculate));
    ["cooling"].forEach(id => required(id).addEventListener("change", classifyFromConfiguration));
    required("model").addEventListener("input", calculate);
    ["gpuSelect", "cpuSelect"].forEach(id => {
      required(id).addEventListener("change", classifyFromConfiguration);
      required(id).addEventListener("input", calculate);
    });
    required("orderLink").addEventListener("click", copyOrderAndOpenChat);
    renderTiers();
    calculate();
  }

  function initMobileMenu() {
    const toggle = $("menuToggle");
    const links = $("navLinks");
    if (!toggle || !links) return;
    const setMenu = open => {
      toggle.setAttribute("aria-expanded", String(open));
      links.classList.toggle("open", open);
    };
    toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
    links.addEventListener("click", event => {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") setMenu(false);
    });
    document.addEventListener("click", event => {
      if (!event.target.closest(".site-header")) setMenu(false);
    });
  }

  function init() {
    try {
      initCalculator();
    } catch (error) {
      console.error(error);
      const tierBox = $("tierChoices");
      if (tierBox) tierBox.textContent = "Не удалось загрузить категории. Обновите страницу или сообщите об ошибке.";
    }
    initMobileMenu();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();