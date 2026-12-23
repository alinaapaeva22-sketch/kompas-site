// =====================================================================
// ФАЙЛЫ ФОТОГРАФИЙ (положите свои картинки в подпапку images/ рядом с index.html
// либо замените путь "images/..." на прямую ссылку "https://...").
// =====================================================================

const slidesData = [
  {
    tag: "СЕЗОН ПОХОДОВ",
    title: "Снаряжение, проверенное на горных маршрутах",
    text: "Палатки, рюкзаки и спальники для восхождений на Кавказе, Алтае и в горах мира.",
    actionText: "Выбрать снаряжение",
    actionView: "catalog",
    // ФОТО 1 (Баннер 1 — широкий пейзаж гор / Кавказский хребет):
    bg: "https://static.life.ru/ip/unsafe/rs:fit:1200:/q:98/sh:0.5/czM6Ly9saWZlLXN0YXRpYy9wdWJsaWNhdGlvbnMvMjAyNi85LzIzLzEyNDgxOTAzMDU1MDQuNDExNi5wbmc=.webp"
  },
  {
    tag: "ЖУРНАЛ ПУТЕШЕСТВИЙ",
    title: "От Дагестана и Камчатки до Патагонии и Непала",
    text: "Проверенные нитки маршрутов, сезонность и подбор снаряжения под каждый регион.",
    actionText: "Выбрать отделение",
    actionView: "address",
    // ФОТО 2 (Баннер 2 — широкий пейзаж горной экспедиции):
    bg: "https://i.pinimg.com/originals/85/62/a8/8562a863b19d2075eb119f1a22044bfe.png"
  },
];

const categories = [
  { id: "all", name: "Все товары" },
  { id: "tents", name: "Палатки и тенты" },
  { id: "packs", name: "Рюкзаки и баулы" },
  { id: "shoes", name: "Треккинговая обувь" },
  { id: "bags", name: "Спальные мешки" }
];

const products = [
  {
    id: "p1",
    cat: "tents",
    name: "Naturehike Cloud Up 3",
    desc: "Ультралёгкая 3-местная палатка, 2.1 кг",
    price: 16490,
    // ФОТО ТОВАРА 1 (Палатка Naturehike Cloud Up 3):
    img: "https://krasnodar.palatki66.ru/wa-data/public/shop/products/00/webp/79/73/27379/images/86699/86699.970.webp"
  },
  {
    id: "p2",
    cat: "packs",
    name: "Osprey Atmos AG 65",
    desc: "Экспедиционный рюкзак с вентилируемой спинкой",
    price: 24800,
    // ФОТО ТОВАРА 2 (Рюкзак Osprey Atmos AG 65):
    img: "https://img-edg.joomcdn.net/847d8f9ed31e1ce5c3967ffb4215bf44e0178df2_original.jpeg"
  },
  {
    id: "p3",
    cat: "shoes",
    name: "Salomon X Ultra 4 GTX",
    desc: "Треккинговые ботинки с мембраной Gore-Tex",
    price: 17200,
    // ФОТО ТОВАРА 3 (Ботинки Salomon X Ultra 4 GTX):
    img: "https://n.cdn.cdek.shopping/images/shopping/0s3DEAI2dY26byib.jpg?v=1"
  },
  {
    id: "p4",
    cat: "bags",
    name: "Alexika Aleut Compact",
    desc: "Спальный мешок кокон, комфорт -5 °C",
    price: 9850,
    // ФОТО ТОВАРА 4 (Спальник Alexika Aleut Compact):
    img: "https://aleshop.ru/image/cache/catalog/produkts/meshok-spalnyy-alexika-aleut-compact-levyy-923301072-5-680x680.jpg"
  },
  {
    id: "p5",
    cat: "tents",
    name: "MSR Hubba Hubba NX 2",
    desc: "Ультралёгкая 2-местная палатка, 1.72 кг",
    price: 42900,
    // ФОТО ТОВАРА 5 (Палатка MSR Hubba Hubba NX 2):
    img: "https://avatars.mds.yandex.net/i?id=f0dc0c393e87171d39ab04fc3838e6ac_l-5345282-images-thumbs&n=13"
  },
  {
    id: "p6",
    cat: "packs",
    name: "Deuter Aircontact 55+10",
    desc: "Горный рюкзак с регулировкой спины",
    price: 21500,
    // ФОТО ТОВАРА 6 (Рюкзак Deuter Aircontact 55+10):
    img: "https://cdn.vseinstrumenti.ru/images/goods/sport-i-turizm/turisticheskoe-snaryazhenie/7816016/2400x1600/89975096.jpg"
  },
  {
    id: "p7",
    cat: "bags",
    name: "Sivera Ирий -10",
    desc: "Пуховый спальник для высокогорья",
    price: 29900,
    // ФОТО ТОВАРА 7 (Пуховый спальник Sivera Ирий -10):
    img: "https://tirol.ru/upload/resize_cache/iblock/d2a/686_686_1c8d3b8bf8904cd61d95b56a4a9832795/d2a6d93dfa84afb7ffbda41761f3986c.png"
  },
  {
    id: "p8",
    cat: "shoes",
    name: "Lowa Renegade GTX Mid",
    desc: "Нубук, подошва Vibram",
    price: 25900,
    // ФОТО ТОВАРА 8 (Ботинки Lowa Renegade GTX Mid):
    img: "https://n.cdn.cdek.shopping/images/shopping/HLrLG1RzkhZfINlT.jpg?v=1"
  }
];

const articles = [
  {
    id: "a1",
    region: "Россия • Дагестан",
    title: "Гамсутль и плато Гуниб: трек над облаками",
    short: "Двухдневный маршрут с перепадом высот, стоянкой на плато и рассветом над ущельем.",
    body: "Лучший сезон — с мая по октябрь. Старт от Гуниба: за первый день можно подняться на верхнее плато и поставить лагерь у соснового леса, а на рассвете выйти к заброшенному аулу Гамсутль.",
    cat: "tents",
    // ФОТО СТАТЬИ 1 (Дагестан — аул Гамсутль и плато Гуниб):
    img: "https://35photo.ru/photos_main/649/3249160.jpg"
  },
  {
    id: "a2",
    region: "Россия • Камчатка",
    title: "Кратер Мутновского вулкана и фумарольные поля",
    short: "Ледники, кипящие источники и переменчивая тихоокеанская погода в одном выходе.",
    body: "Оптимальное время — июль и август. Тропа проходит по снежникам и вулканическому шлаку мимо активных фумарол. Обязательны ботинки с жёсткой фиксацией голеностопа и мембраной.",
    cat: "shoes",
    // ФОТО СТАТЬИ 2 (Камчатка — Мутновский вулкан):
    img: "https://avatars.mds.yandex.net/i?id=b4a5e3da2ff31a5318e42fd9c82fd976_l-9380132-images-thumbs&n=13"
  },
  {
    id: "a3",
    region: "Россия • Алтай",
    title: "Аккемское озеро и подножие Белухи",
    short: "Автономный поход по долине реки Аккем с видом на Аккемскую стену.",
    body: "Маршрут занимает 6–8 дней в обе стороны от Тюнгура. Ночами даже в июле температура у озера опускается ниже нуля, поэтому подойдут спальник на комфорт -5 °C и рюкзак 60–65 л.",
    cat: "bags",
    // ФОТО СТАТЬИ 3 (Алтай — Аккемское озеро и гора Белуха):
    img: "https://avatars.mds.yandex.net/i?id=4c678e6dfef965d9ec8c453ed8470f3a_l-8194230-images-thumbs&n=13"
  },
  {
    id: "a4",
    region: "Южная Америка • Патагония",
    title: "Трек W в национальном парке Торрес-дель-Пайне",
    short: "Гранитные башни, ледник Грей и знаменитый патагонский ветер.",
    body: "Протяжённость — около 75 км за 4–5 дней. Из-за сильных порывов ветра важны прочные дуги палатки, гермомешки внутри рюкзака и мембранная куртка.",
    cat: "tents",
    // ФОТО СТАТЬИ 4 (Патагония — башни Торрес-дель-Пайне):
    img: "https://static.tildacdn.com/tild3636-3138-4338-b432-363731663631/ed6d0b35GettyImages-.jpeg"
  },
  {
    id: "a5",
    region: "Азия • Непал",
    title: "Кольцо Аннапурны и перевал Торонг-Ла (5 416 м)",
    short: "Плавный набор высоты от субтропических террас до ледяных вершин Гималаев.",
    body: "Сезоны — март–апрель и октябрь–ноябрь. Выше 4 000 м комнаты в лоджах не отапливаются, поэтому собственный пуховый спальник и рюкзак 45–65 л экономят силы каждый день.",
    cat: "packs",
    // ФОТО СТАТЬИ 5 (Непал — Кольцо Аннапурны):
    img: "https://www.mountrack.ru/images/Site-foto/Annapurna-Treck/Day8.webp"
  },
  {
    id: "a6",
    region: "Европа • Исландия",
    title: "Ландманналаугар: цветные риолитовые горы",
    short: "Тропа Лёйгавегюр через лавовые поля, чёрные пустыни и броды ледниковых рек.",
    body: "Маршрут открыт с конца июня до начала сентября. Для бродов берите лёгкие сандалии в дополнение к основным треккинговым ботинкам с мембраной и накидку на рюкзак.",
    cat: "shoes",
    // ФОТО СТАТЬИ 6 (Исландия — цветные горы Ландманналаугар):
    img: "https://avatars.mds.yandex.net/i?id=7f3d04b8a06a3e12a897cc1096542349_l-4032894-images-thumbs&n=13"
  }
];

const postOffices = [
  {
    id: "367018",
    title: "Почта России № 367018",
    address: "г. Махачкала, пр-т Петра I, 107Вк4, подъезд 1",
    hours: "Ежедневно до 19:00",
    coords: [42.9562, 47.5411]
  },
  {
    id: "367000",
    title: "Почта России № 367000 (Главпочтамт)",
    address: "г. Махачкала, пр-т Расула Гамзатова, 22",
    hours: "Пн–Сб 08:00–20:00",
    coords: [42.9814, 47.5048]
  },
  {
    id: "367027",
    title: "Почта России № 367027",
    address: "г. Махачкала, пр-т Акушинского, 90",
    hours: "Пн–Сб 09:00–19:00",
    coords: [42.9768, 47.4602]
  },
  {
    id: "101000",
    title: "Почта России № 101000 (Москва)",
    address: "г. Москва, ул. Мясницкая, 26",
    hours: "Ежедневно 08:00–22:00",
    coords: [55.7647, 37.6382]
  }
];

function loadSavedOrders() {
  try {
    const raw = localStorage.getItem("kompas_orders");
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    return [];
  }
}

const state = {
  view: "home",
  category: "all",
  search: "",
  slide: 0,
  favorites: new Set(["p1", "p2"]),
  cart: [{ id: "p1", qty: 1 }],
  officeId: "367018",
  orders: loadSavedOrders()
};

let yandexMapInstance = null;
const SVG_NS = "http://www.w3.org/2000/svg";
const formatRub = (n) => n.toLocaleString("ru-RU") + " ₽";

function makeEl(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function makeQrDataUrl(code) {
  const size = 21;
  let hash = 2166136261;
  for (let i = 0; i < code.length; i++) {
    hash ^= code.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const rects = [];
  const inFinder = (r, c, fr, fc) => r >= fr && r < fr + 7 && c >= fc && c < fc + 7;
  const finderBit = (r, c) =>
    r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4);

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      let dark = false;
      if (inFinder(r, c, 0, 0)) dark = finderBit(r, c);
      else if (inFinder(r, c, 0, size - 7)) dark = finderBit(r, c - (size - 7));
      else if (inFinder(r, c, size - 7, 0)) dark = finderBit(r - (size - 7), c);
      else {
        hash = Math.imul(hash ^ (r * 31 + c * 17), 16777619);
        dark = (hash >>> 28) % 2 === 0;
      }
      if (dark) {
        rects.push('<rect x="' + (c + 2) + '" y="' + (r + 2) + '" width="1" height="1" fill="#1d2922"/>');
      }
    }
  }
  const svg =
    '<svg xmlns="' +
    SVG_NS +
    '" viewBox="0 0 ' +
    (size + 4) +
    " " +
    (size + 4) +
    '"><rect width="100%" height="100%" fill="#fff"/>' +
    rects.join("") +
    "</svg>";
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function getSelectedOffice() {
  return postOffices.find((o) => o.id === state.officeId) || postOffices[0];
}

function getDeliveryDate() {
  const d = new Date();
  d.setDate(d.getDate() + 4);
  return d.toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" });
}

function switchView(viewName) {
  state.view = viewName;
  document.querySelectorAll(".view").forEach((el) => {
    el.classList.toggle("is-active", el.id === "view-" + viewName);
  });
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.view === viewName);
  });
  if (viewName === "address") initYandexMap();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderSlider() {
  const wrap = document.getElementById("heroSlides");
  const dots = document.getElementById("sliderDots");
  wrap.innerHTML = "";
  dots.innerHTML = "";

  slidesData.forEach((s, idx) => {
    const slide = makeEl("div", "slide" + (idx === state.slide ? " is-active" : ""));
    slide.style.backgroundImage = 'url("' + s.bg + '")';

    const content = makeEl("div", "slide__content");
    content.appendChild(makeEl("span", "slide__tag", s.tag));
    content.appendChild(makeEl("h1", "", s.title));
    content.appendChild(makeEl("p", "", s.text));
    const actionBtn = makeEl("button", "btn btn--orange", s.actionText);
    actionBtn.type = "button";
    actionBtn.addEventListener("click", () => switchView(s.actionView));
    content.appendChild(actionBtn);
    slide.appendChild(content);
    wrap.appendChild(slide);

    const dot = makeEl("button", "slider__dot" + (idx === state.slide ? " is-active" : ""));
    dot.type = "button";
    dot.addEventListener("click", () => {
      state.slide = idx;
      renderSlider();
    });
    dots.appendChild(dot);
  });
}

function createProductCard(p) {
  const card = makeEl("article", "card");
  const isFav = state.favorites.has(p.id);

  const media = makeEl("div", "card__media");
  const img = document.createElement("img");
  img.src = p.img;
  img.alt = p.name;
  media.appendChild(img);

  const favBtn = makeEl("button", "fav-btn" + (isFav ? " is-active" : ""), isFav ? "♥" : "♡");
  favBtn.type = "button";
  favBtn.setAttribute("aria-label", "В избранное");
  favBtn.addEventListener("click", () => {
    if (state.favorites.has(p.id)) state.favorites.delete(p.id);
    else state.favorites.add(p.id);
    renderAll();
  });
  media.appendChild(favBtn);

  const addBtn = makeEl("button", "btn btn--dark btn--full", "В корзину");
  addBtn.type = "button";
  addBtn.addEventListener("click", () => {
    const existing = state.cart.find((c) => c.id === p.id);
    if (existing) existing.qty += 1;
    else state.cart.push({ id: p.id, qty: 1 });
    renderAll();
  });

  card.appendChild(media);
  card.appendChild(makeEl("div", "card__title", p.name));
  card.appendChild(makeEl("div", "muted", p.desc));
  card.appendChild(makeEl("div", "card__price", formatRub(p.price)));
  card.appendChild(addBtn);
  return card;
}

function renderHome() {
  const prodWrap = document.getElementById("homeProducts");
  prodWrap.innerHTML = "";
  products.slice(0, 4).forEach((p) => prodWrap.appendChild(createProductCard(p)));

  const artWrap = document.getElementById("articlesGrid");
  artWrap.innerHTML = "";
  articles.forEach((a) => {
    const el = makeEl("article", "article-card");
    const media = makeEl("div", "article-card__media");
    const img = document.createElement("img");
    img.src = a.img;
    img.alt = a.title;
    media.appendChild(img);

    const body = makeEl("div", "article-card__body");
    body.appendChild(makeEl("small", "article-tag", a.region));
    body.appendChild(makeEl("h3", "", a.title));
    body.appendChild(makeEl("p", "muted", a.short));

    const readBtn = makeEl("button", "link-btn", "Читать маршрут →");
    readBtn.type = "button";
    readBtn.addEventListener("click", () => {
      document.getElementById("articleModalImg").src = a.img;
      document.getElementById("articleModalRegion").textContent = a.region;
      document.getElementById("articleModalTitle").textContent = a.title;
      document.getElementById("articleModalBody").textContent = a.body;
      document.getElementById("articleToCatalogBtn").onclick = () => {
        document.getElementById("articleModal").close();
        state.category = a.cat;
        renderCatalog();
        switchView("catalog");
      };
      document.getElementById("articleModal").showModal();
    });

    body.appendChild(readBtn);
    el.appendChild(media);
    el.appendChild(body);
    artWrap.appendChild(el);
  });
}

function renderCatalog() {
  const sidebar = document.getElementById("catalogSidebar");
  sidebar.innerHTML = "";
  categories.forEach((cat) => {
    const btn = makeEl("button", "sidebar__item" + (state.category === cat.id ? " is-active" : ""), cat.name);
    btn.type = "button";
    btn.addEventListener("click", () => {
      state.category = cat.id;
      renderCatalog();
    });
    sidebar.appendChild(btn);
  });

  const activeCat = categories.find((c) => c.id === state.category) || categories[0];
  document.getElementById("catalogTitle").textContent = state.search
    ? "Поиск: «" + state.search + "»"
    : "Каталог: " + activeCat.name;

  const q = state.search.trim().toLowerCase();
  const filtered = products.filter((p) => {
    const matchCat = state.category === "all" || p.cat === state.category;
    const matchQuery = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  const grid = document.getElementById("catalogProducts");
  grid.innerHTML = "";
  if (!filtered.length) {
    grid.appendChild(makeEl("p", "muted", "Ничего не найдено. Попробуйте сбросить поиск."));
    return;
  }
  filtered.forEach((p) => grid.appendChild(createProductCard(p)));
}

function renderFavorites() {
  const grid = document.getElementById("favoritesGrid");
  grid.innerHTML = "";
  const list = products.filter((p) => state.favorites.has(p.id));
  if (!list.length) {
    grid.appendChild(makeEl("p", "muted", "В избранном пока пусто — нажмите ♡ на карточке товара."));
    return;
  }
  list.forEach((p) => grid.appendChild(createProductCard(p)));
}

function getCartTotal() {
  return state.cart.reduce((sum, item) => {
    const p = products.find((prod) => prod.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
}

function renderCart() {
  const wrap = document.getElementById("cartItems");
  wrap.innerHTML = "";
  if (!state.cart.length) {
    wrap.appendChild(makeEl("p", "muted", "Корзина пуста. Добавьте снаряжение из каталога."));
  } else {
    state.cart.forEach((item) => {
      const p = products.find((prod) => prod.id === item.id);
      if (!p) return;
      const row = makeEl("div", "cart-row");
      const img = document.createElement("img");
      img.src = p.img;
      img.alt = p.name;

      const info = makeEl("div", "cart-row__info");
      info.appendChild(makeEl("strong", "", p.name));
      info.appendChild(makeEl("div", "muted", formatRub(p.price) + " за шт."));

      const qtyBox = makeEl("div", "qty-box");
      const minus = makeEl("button", "", "−");
      minus.type = "button";
      minus.addEventListener("click", () => {
        item.qty -= 1;
        if (item.qty <= 0) state.cart = state.cart.filter((c) => c.id !== item.id);
        renderAll();
      });
      const plus = makeEl("button", "", "+");
      plus.type = "button";
      plus.addEventListener("click", () => {
        item.qty += 1;
        renderAll();
      });
      qtyBox.appendChild(minus);
      qtyBox.appendChild(makeEl("span", "", String(item.qty)));
      qtyBox.appendChild(plus);

      row.appendChild(img);
      row.appendChild(info);
      row.appendChild(qtyBox);
      row.appendChild(makeEl("strong", "", formatRub(p.price * item.qty)));
      wrap.appendChild(row);
    });
  }

  const subtotal = getCartTotal();
  const delivery = subtotal === 0 || subtotal >= 5000 ? 0 : 490;
  document.getElementById("cartSubtotal").textContent = formatRub(subtotal);
  document.getElementById("cartDelivery").textContent = delivery === 0 ? "Бесплатно" : formatRub(delivery);
  document.getElementById("cartTotal").textContent = formatRub(subtotal + delivery);
  const office = getSelectedOffice();
  document.getElementById("cartOfficeLabel").textContent = office.address + " (№ " + office.id + ")";
}

function renderOffices() {
  const wrap = document.getElementById("officeList");
  wrap.innerHTML = "";
  postOffices.forEach((o) => {
    const btn = makeEl("button", "office-card" + (o.id === state.officeId ? " is-selected" : ""));
    btn.type = "button";
    btn.appendChild(makeEl("strong", "", o.title));
    btn.appendChild(makeEl("span", "muted", o.address));
    btn.appendChild(makeEl("span", "muted", o.hours));
    btn.addEventListener("click", () => {
      state.officeId = o.id;
      renderOffices();
      renderCart();
      if (yandexMapInstance) yandexMapInstance.setCenter(o.coords, 15, { duration: 300 });
    });
    wrap.appendChild(btn);
  });
}

function initYandexMap() {
  if (!window.ymaps) return;
  window.ymaps.ready(() => {
    const container = document.getElementById("yandexMap");
    if (yandexMapInstance) {
      yandexMapInstance.container.fitToViewport();
      return;
    }
    const current = getSelectedOffice();
    yandexMapInstance = new window.ymaps.Map(container, {
      center: current.coords,
      zoom: 12,
      controls: ["zoomControl", "searchControl", "geolocationControl"]
    });
    postOffices.forEach((o) => {
      const mark = new window.ymaps.Placemark(
        o.coords,
        {
          balloonContentHeader: o.title,
          balloonContentBody: o.address + "<br/>" + o.hours,
          balloonContentFooter: "Нажмите на метку, чтобы выбрать отделение"
        },
        { preset: "islands#bluePostIcon" }
      );
      mark.events.add("click", () => {
        state.officeId = o.id;
        renderOffices();
        renderCart();
      });
      yandexMapInstance.geoObjects.add(mark);
    });
  });
}

function renderOrders() {
  const wrap = document.getElementById("ordersList");
  wrap.innerHTML = "";
  if (!state.orders.length) {
    wrap.appendChild(makeEl("p", "muted", "Оформленных заказов пока нет. Оформите заказ в корзине, чтобы получить QR-код."));
    return;
  }
  state.orders.forEach((ord) => {
    const card = makeEl("article", "order-card");
    const info = makeEl("div");
    info.appendChild(makeEl("strong", "", "Заказ " + ord.track + " • " + formatRub(ord.total)));
    info.appendChild(makeEl("p", "muted", "Получатель: " + ord.customer + " (" + ord.phone + ")"));
    info.appendChild(makeEl("p", "muted", "Отделение: " + ord.office));
    info.appendChild(makeEl("p", "", "Ожидаемая дата приезда: " + ord.eta));

    const qr = document.createElement("img");
    qr.src = makeQrDataUrl(ord.track);
    qr.alt = "QR-код заказа " + ord.track;
    qr.className = "qr-img";

    card.appendChild(info);
    card.appendChild(qr);
    wrap.appendChild(card);
  });
}

function renderBadges() {
  document.getElementById("favCount").textContent = String(state.favorites.size);
  document.getElementById("cartCount").textContent = String(state.cart.reduce((s, i) => s + i.qty, 0));
  document.getElementById("ordersCount").textContent = String(state.orders.length);
}

function renderAll() {
  renderSlider();
  renderHome();
  renderCatalog();
  renderFavorites();
  renderCart();
  renderOffices();
  renderOrders();
  renderBadges();
}

document.querySelectorAll("[data-view]").forEach((btn) => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

document.getElementById("prevSlide").addEventListener("click", () => {
  state.slide = (state.slide - 1 + slidesData.length) % slidesData.length;
  renderSlider();
});
document.getElementById("nextSlide").addEventListener("click", () => {
  state.slide = (state.slide + 1) % slidesData.length;
  renderSlider();
});
setInterval(() => {
  if (state.view === "home") {
    state.slide = (state.slide + 1) % slidesData.length;
    renderSlider();
  }
}, 5000);

document.getElementById("searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  state.search = document.getElementById("searchInput").value;
  state.category = "all";
  renderCatalog();
  switchView("catalog");
});

document.getElementById("openCheckoutBtn").addEventListener("click", () => {
  const subtotal = getCartTotal();
  if (!subtotal) return;
  const total = subtotal >= 5000 ? subtotal : subtotal + 490;
  const office = getSelectedOffice();
  document.getElementById("modalTotal").textContent = formatRub(total);
  document.getElementById("modalOffice").textContent = office.address + " (№ " + office.id + ")";
  document.getElementById("checkoutModal").showModal();
});

document.getElementById("closeCheckoutBtn").addEventListener("click", () => {
  document.getElementById("checkoutModal").close();
});

document.getElementById("checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const subtotal = getCartTotal();
  const total = subtotal >= 5000 ? subtotal : subtotal + 490;
  const office = getSelectedOffice();
  const track = "RU" + Math.floor(100000000 + Math.random() * 899999999) + "KMP";
  const eta = getDeliveryDate();
  const order = {
    track,
    total,
    eta,
    customer: document.getElementById("customerName").value.trim(),
    phone: document.getElementById("customerPhone").value.trim(),
    address: document.getElementById("customerAddress").value.trim(),
    office: office.address + " (№ " + office.id + ")"
  };
  state.orders.unshift(order);
  try {
    localStorage.setItem("kompas_orders", JSON.stringify(state.orders));
  } catch (err) {
    // Игнорируем ошибку квоты хранилища
  }
  state.cart = [];
  document.getElementById("checkoutModal").close();
  document.getElementById("qrModalImg").src = makeQrDataUrl(track);
  document.getElementById("qrModalTrack").textContent = "Трек-номер: " + track;
  document.getElementById("qrModalDate").textContent = eta;
  document.getElementById("qrModal").showModal();
  renderAll();
});

document.getElementById("goOrdersBtn").addEventListener("click", () => {
  document.getElementById("qrModal").close();
  switchView("orders");
});

document.getElementById("closeArticleBtn").addEventListener("click", () => {
  document.getElementById("articleModal").close();
});

renderAll();
const defaultReviews = [
  {
    author: "Магомед Г.",
    product: "Naturehike Cloud Up 3",
    route: "Плато Гуниб, 2 ночи",
    rating: 5,
    date: "14 ноября 2026",
    // ФОТО ОТЗЫВА 1 (палатка Naturehike Cloud Up 3 на плато Гуниб):
    photo: "https://avatars.mds.yandex.net/i?id=f7f95f4708553cb330be14ab65edd88a_l-16316375-images-thumbs&n=13",
    text: "Выдержала сильный ночной ветер и мелкий дождь, конденсата почти не было. Ставится вдвоём за пять минут."
  },
  {
    author: "Елена К.",
    product: "Osprey Atmos AG 65",
    route: "Приэльбрусье, 6 дней",
    rating: 5,
    date: "29 октября 2026",
    // ФОТО ОТЗЫВА 2 (рюкзак Osprey Atmos AG 65 на тропе в Приэльбрусье):
    photo: "https://avatars.mds.yandex.net/i?id=46b25886993d42b15e62ee83986b056250e59dd2-5233353-images-thumbs&ref=rim&n=33&w=375&h=250",
    text: "Спинка отлично вентилируется на затяжных подъёмах, с 16 кг плечи не уставали. Получала по QR-коду в отделении № 367018."
  },
  {
    author: "Тимур А.",
    product: "Salomon X Ultra 4 GTX",
    route: "Сулакский каньон и сыпухи",
    rating: 4,
    date: "8 октября 2026",
    // ФОТО ОТЗЫВА 3 (ботинки Salomon X Ultra 4 GTX у Сулакского каньона):
    photo: "https://highcountryoutfitters.com/cdn/shop/files/salomon-womens-x-ultra-4-mid-gore-tex-10-boots-990.jpg",
    text: "На мокрых камнях держат уверенно, ноги остались сухими. Советую брать на полразмера больше под толстый треккинговый носок."
  }
];

function openReviewPhoto(src, altText) {
  let dlg = document.getElementById("reviewLightbox");
  if (!dlg) {
    dlg = document.createElement("dialog");
    dlg.id = "reviewLightbox";
    dlg.className = "review-lightbox";
    const bigImg = document.createElement("img");
    dlg.appendChild(bigImg);
    dlg.addEventListener("click", () => dlg.close());
    document.body.appendChild(dlg);
  }
  const imgEl = dlg.querySelector("img");
  imgEl.src = src;
  imgEl.alt = altText;
  dlg.showModal();
}

function loadReviews() {
  try {
    const raw = localStorage.getItem("kompas_reviews_v2");
    return raw ? JSON.parse(raw) : defaultReviews;
  } catch (err) {
    return defaultReviews;
  }
}

const reviewsList = loadReviews();

function initReviewProductSelect() {
  const select = document.getElementById("reviewProduct");
  if (!select) return;
  select.innerHTML = "";
  products.forEach((p) => {
    const opt = document.createElement("option");
    opt.value = p.name;
    opt.textContent = p.name;
    select.appendChild(opt);
  });
}

function renderReviews() {
  const grid = document.getElementById("reviewsGrid");
  const summary = document.getElementById("reviewsSummary");
  if (!grid || !summary) return;

  const avg = reviewsList.reduce((s, r) => s + Number(r.rating), 0) / reviewsList.length;
  summary.textContent = "Средняя оценка: " + avg.toFixed(1) + " из 5 • отзывов: " + reviewsList.length;

  grid.innerHTML = "";
  reviewsList.forEach((r) => {
    const card = makeEl("article", "review-card");
    const top = makeEl("div", "review-card__top");
    top.appendChild(makeEl("strong", "", r.author));
    const stars = "★".repeat(r.rating) + "☆".repeat(5 - r.rating);
    top.appendChild(makeEl("span", "review-stars", stars));

    card.appendChild(top);
    card.appendChild(
      makeEl("div", "review-meta", r.product + (r.route ? " • " + r.route : ""))
    );
    if (r.photo) {
      const pic = document.createElement("img");
      pic.src = r.photo;
      pic.alt = "Фото к отзыву: " + r.product;
      pic.className = "review-photo";
      pic.addEventListener("click", () => openReviewPhoto(r.photo, pic.alt));
      card.appendChild(pic);
    }
    card.appendChild(makeEl("p", "", r.text));
    card.appendChild(makeEl("small", "muted", r.date));
    grid.appendChild(card);
  });
}

const reviewForm = document.getElementById("reviewForm");
if (reviewForm) {
  reviewForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const newReview = {
      author: document.getElementById("reviewAuthor").value.trim(),
      product: document.getElementById("reviewProduct").value,
      route: document.getElementById("reviewRoute").value.trim(),
      rating: Number(document.getElementById("reviewRating").value),
      date: new Date().toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" }),
      photo: "",
      text: document.getElementById("reviewText").value.trim()
    };
    reviewsList.unshift(newReview);
    try {
      localStorage.setItem("kompas_reviews_v2", JSON.stringify(reviewsList));
    } catch (err) {
      // Игнорируем ошибку квоты хранилища
    }
    reviewForm.reset();
    renderReviews();
  });
}

initReviewProductSelect();
renderReviews();