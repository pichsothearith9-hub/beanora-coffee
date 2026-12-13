"use strict";

const $ = (id) => document.getElementById(id);
const money = (value) => "$" + Number(value).toFixed(2);
const round = (value) => Math.round(value * 100) / 100;

const STORAGE = {
  products: "morfork_products",
  orders: "morfork_orders",
  queue: "morfork_queue",
  language: "morfork_language",
};

// Extra price for each cup size
const SIZES = { S: 0, M: 0.5, L: 1 };
const PLACEHOLDER = "https://placehold.co/400x400?text=Coffee";

const defaultProducts = [
  {
    id: 8,
    name: "Vanilla Latte",
    category: "Coffee",
    price: 3.25,
    stock: 22,
    description: "Smooth espresso with vanilla syrup and milk",
    image:
      "https://i.pinimg.com/736x/b1/26/04/b1260415dbafbd6e2184d2aaca8460ff.jpg",
  },
  {
    id: 9,
    name: "Matcha",
    category: "Coffee",
    price: 3.5,
    stock: 20,
    description: "Espresso blended with chocolate and milk",
    image:
      "https://i.pinimg.com/1200x/0e/fc/7c/0efc7cf10a4215a1aa18ded1253f8034.jpg",
  },
  {
    id: 10,
    name: "Flat White",
    category: "Coffee",
    price: 3.25,
    stock: 18,
    description: "Espresso with silky steamed milk",
    image:
      "https://i.pinimg.com/1200x/df/86/71/df86712b3896ed5156791eedf53ea935.jpg",
  },
  {
    id: 11,
    name: "Spanish Latte",
    category: "Coffee",
    price: 3.5,
    stock: 25,
    description: "Espresso with condensed milk",
    image:
      "https://i.pinimg.com/736x/0d/b2/39/0db23970f70964b15a706b2bb5e1bfd9.jpg",
  },
  {
    id: 12,
    name: "Hazelnut Coffee",
    category: "Coffee",
    price: 3.75,
    stock: 16,
    description: "Coffee with rich hazelnut flavor",
    image:
      "https://i.pinimg.com/736x/d7/65/9c/d7659cce0e2595551e771e7b2edab17e.jpg",
  },
  {
    id: 13,
    name: "Cold Brew",
    category: "Coffee",
    price: 3,
    stock: 28,
    description: "Smooth slow-steeped iced coffee",
    image:
      "https://i.pinimg.com/736x/86/3b/6d/863b6d4ec8f5c55a3b001e22f18d2b58.jpg",
  },
  {
    id: 14,
    name: "Iced Mocha",
    category: "Coffee",
    price: 3.75,
    stock: 20,
    description: "Chilled espresso with chocolate milk",
    image:
      "https://i.pinimg.com/736x/0a/34/4c/0a344cfabbe54777fb3b1ff22405507c.jpg",
  },
  {
    id: 15,
    name: "Oat Milk Latte",
    category: "Coffee",
    price: 3.75,
    stock: 15,
    description: "Espresso with creamy oat milk",
    image:
      "https://i.pinimg.com/736x/d5/32/0f/d5320f3de2fe0cc08d3831cb1f740305.jpg",
  },
  {
    id: 16,
    name: " Milk Tea",
    category: "Tea",
    price: 2.75,
    stock: 30,
    description: "Traditional  tea with creamy milk",
    image:
      "https://i.pinimg.com/1200x/24/14/a4/2414a4ea87d647b14e43dc779c28ef66.jpg",
  },
  {
    id: 17,
    name: "Peach Tea",
    category: "Tea",
    price: 2.5,
    stock: 25,
    description: "Refreshing tea with sweet peach flavor",
    image:
      "https://i.pinimg.com/736x/77/12/29/771229ba35768fba5833be5ce2f7edcd.jpg",
  },
  {
    id: 18,
    name: "Lemon Tea",
    category: "Tea",
    price: 2.25,
    stock: 32,
    description: "Fresh tea with lemon flavor",
    image:
      "https://i.pinimg.com/736x/9f/4d/f5/9f4df56dacd37732d8b568b4e03d4dd0.jpg",
  },
  {
    id: 19,
    name: "Strawberry Matcha",
    category: "Tea",
    price: 3.75,
    stock: 18,
    description: "Matcha layered with strawberry milk",
    image:
      "https://i.pinimg.com/736x/e7/e2/b6/e7e2b63e9066f63dd29825be9142e49a.jpg",
  },
  {
    id: 20,
    name: "Honey Green Tea",
    category: "Tea",
    price: 2.5,
    stock: 24,
    description: "Green tea naturally sweetened with honey",
    image:
      "https://i.pinimg.com/736x/77/12/29/771229ba35768fba5833be5ce2f7edcd.jpg",
  },
  {
    id: 21,
    name: "Taro Milk Tea",
    category: "Tea",
    price: 3,
    stock: 20,
    description: "Creamy milk tea with sweet taro flavor",
    image:
      "https://i.pinimg.com/736x/e5/9d/e6/e59de61513e3543bdf3f46b3c18459be.jpg",
  },
  {
    id: 22,
    name: "Strawberry Smoothie",
    category: "Other",
    price: 3.5,
    stock: 15,
    description: "Fresh strawberry blended with milk",
    image:
      "https://i.pinimg.com/736x/19/e1/2f/19e12f85fe8f8fc02b801dddd17d960f.jpg",
  },
  {
    id: 23,
    name: "Mango Smoothie",
    category: "Other",
    price: 3.5,
    stock: 18,
    description: "Sweet tropical mango blended smoothie",
    image:
      "https://i.pinimg.com/736x/dd/62/e2/dd62e2f4c7ba5a9bfb50f5013ea342e7.jpg",
  },
  {
    id: 24,
    name: "Oreo Frappe",
    category: "Other",
    price: 4,
    stock: 20,
    description: "Blended milk with Oreo cookies and ice",
    image:
      "https://i.pinimg.com/736x/31/db/23/31db23ad8c64cae681a26af9ebd1a107.jpg",
  },
  {
    id: 25,
    name: "Chocolate Frappe",
    category: "Other",
    price: 3.75,
    stock: 16,
    description: "Creamy blended chocolate ice drink",
    image:
      "https://i.pinimg.com/736x/d7/60/5a/d7605aa0d1f8c0a13f14df04e699587b.jpg",
  },
  {
    id: 26,
    name: "Caramel Frappe",
    category: "Other",
    price: 4,
    stock: 14,
    description: "Blended coffee with sweet caramel",
    image:
      "https://i.pinimg.com/736x/b1/26/04/b1260415dbafbd6e2184d2aaca8460ff.jpg",
  },
  {
    id: 27,
    name: "Fresh Orange Juice",
    category: "Other",
    price: 2.5,
    stock: 25,
    description: "Freshly squeezed orange juice",
    image:
      "https://i.pinimg.com/736x/7e/2d/01/7e2d01075ce981c6cf14a31d2c0f129b.jpg",
  },
];

// LANGUAGE: [English, Khmer, Chinese]
const TEXT = {
  dashboard: ["Dashboard", "ផ្ទាំងគ្រប់គ្រង", "仪表板"],
  pos: ["POS", "ការលក់", "收银"],
  products: ["Products", "ផលិតផល", "产品"],
  orders: ["Orders", "ការកម្ម៉ង់", "订单"],
  inventory: ["Inventory", "ស្តុក", "库存"],
  queue: ["Order Queue", "ជួរកម្ម៉ង់", "叫号队列"],
  reports: ["Reports", "របាយការណ៍", "报表"],
  manager: ["Manager", "អ្នកគ្រប់គ្រង", "经理"],
  welcome: ["Welcome back!", "សូមស្វាគមន៍ត្រឡប់មកវិញ!", "欢迎回来！"],
  todaySales: ["Today's Sales", "ការលក់ថ្ងៃនេះ", "今日销售额"],
  todayOrders: ["Today's Orders", "ការកម្ម៉ង់ថ្ងៃនេះ", "今日订单"],
  totalProducts: ["Total Products", "ផលិតផលសរុប", "产品总数"],
  lowStock: ["Low Stock", "ស្តុកជិតអស់", "库存不足"],
  inStock: ["In Stock", "មានក្នុងស្តុក", "有货"],
  recentOrders: ["Recent Orders", "ការកម្ម៉ង់ថ្មីៗ", "最近订单"],
  search: ["Search coffee...", "ស្វែងរកកាហ្វេ...", "搜索咖啡..."],
  searchProduct: ["Search product...", "ស្វែងរកផលិតផល...", "搜索产品..."],
  all: ["All", "ទាំងអស់", "全部"],
  currentOrder: ["Current Order", "ការកម្ម៉ង់បច្ចុប្បន្ន", "当前订单"],
  orderType: ["Order Type", "ប្រភេទកម្ម៉ង់", "订单类型"],
  dineIn: ["Dine in", "ញ៉ាំនៅហាង", "堂食"],
  takeaway: ["Takeaway", "ខ្ចប់ត្រឡប់", "外带"],
  discountPct: ["Discount (%)", "បញ្ចុះតម្លៃ (%)", "折扣 (%)"],
  discount: ["Discount", "បញ្ចុះតម្លៃ", "折扣"],
  payment: ["Payment Method", "វិធីបង់ប្រាក់", "支付方式"],
  cash: ["Cash", "សាច់ប្រាក់", "现金"],
  card: ["Card", "កាត", "银行卡"],
  received: ["Cash received ($)", "ប្រាក់ទទួល ($)", "实收现金 ($)"],
  change: ["Change", "ប្រាក់អាប់", "找零"],
  subtotal: ["Subtotal", "សរុបរង", "小计"],
  total: ["Total", "សរុប", "合计"],
  checkout: ["Checkout", "គិតលុយ", "结账"],
  clearCart: ["Clear Cart", "សម្អាតកន្ត្រក", "清空"],
  viewOrder: ["View order", "មើលការកម្ម៉ង់", "查看订单"],
  size: ["Size", "ទំហំ", "杯型"],
  sugar: ["Sugar", "ស្ករ", "糖度"],
  ice: ["Ice", "ទឹកកក", "冰量"],
  normalIce: ["Normal ice", "ទឹកកកធម្មតា", "正常冰"],
  lessIce: ["Less ice", "ទឹកកកតិច", "少冰"],
  noIce: ["No ice", "គ្មានទឹកកក", "去冰"],
  addToOrder: ["Add to order", "បន្ថែម", "加入订单"],
  cancel: ["Cancel", "បោះបង់", "取消"],
  save: ["Save", "រក្សាទុក", "保存"],
  close: ["Close", "បិទ", "关闭"],
  print: ["Print", "បោះពុម្ព", "打印"],
  addProduct: ["Add Product", "បន្ថែមផលិតផល", "添加产品"],
  editProduct: ["Edit Product", "កែផលិតផល", "编辑产品"],
  name: ["Name", "ឈ្មោះ", "名称"],
  category: ["Category", "ប្រភេទ", "分类"],
  price: ["Price ($)", "តម្លៃ ($)", "价格 ($)"],
  stock: ["Stock", "ស្តុក", "库存"],
  image: ["Image URL", "តំណរូបភាព", "图片链接"],
  description: ["Description", "ការពិពណ៌នា", "描述"],
  edit: ["Edit", "កែ", "编辑"],
  delete: ["Delete", "លុប", "删除"],
  actions: ["Actions", "សកម្មភាព", "操作"],
  product: ["Product", "ផលិតផល", "产品"],
  status: ["Status", "ស្ថានភាព", "状态"],
  queueNo: ["Queue Number", "លេខរង់ចាំ", "取餐号"],
  date: ["Date", "កាលបរិច្ឆេទ", "日期"],
  items: ["Items", "ចំនួនមុខ", "数量"],
  Preparing: ["Preparing", "កំពុងរៀបចំ", "制作中"],
  Ready: ["Ready", "រួចរាល់", "待取餐"],
  Completed: ["Completed", "បានបញ្ចប់", "已完成"],
  call: ["Call Number", "ហៅលេខ", "叫号"],
  markReady: ["Mark Ready", "រួចរាល់ហើយ", "制作完成"],
  markDone: ["Complete", "បញ្ចប់", "完成"],
  revenue: ["Total Revenue", "ចំណូលសរុប", "总收入"],
  totalOrders: ["Total Orders", "ការកម្ម៉ង់សរុប", "订单总数"],
  average: ["Average Order", "មធ្យមក្នុងមួយកម្ម៉ង់", "平均订单额"],
  bestSellers: ["Best Sellers", "លក់ដាច់ជាងគេ", "热销产品"],
  byPayment: ["Sales by Payment", "ការលក់តាមវិធីបង់ប្រាក់", "按支付方式"],
  yourNumber: ["YOUR ORDER NUMBER", "លេខកម្ម៉ង់របស់អ្នក", "您的取餐号"],
  receiptNo: ["Receipt No", "លេខវិក្កយបត្រ", "收据号"],
  item: ["Item", "មុខ", "商品"],
  qty: ["Qty", "ចំនួន", "数量"],
  amount: ["Amount", "តម្លៃ", "金额"],
  thanks: [
    "Thank you! Have a nice day.",
    "អរគុណ! សូមជូនពរឱ្យមានថ្ងៃល្អ",
    "谢谢！祝您愉快",
  ],
  noProducts: ["No products found.", "រកមិនឃើញផលិតផល", "未找到产品"],
  emptyCart: ["Your cart is empty.", "កន្ត្រកទទេ", "购物车是空的"],
  noOrders: ["No orders yet.", "មិនទាន់មានការកម្ម៉ង់", "暂无订单"],
  noStock: ["Not enough stock.", "ស្តុកមិនគ្រប់គ្រាន់", "库存不足"],
  noCash: [
    "Cash received is less than the total.",
    "ប្រាក់ទទួលតិចជាងសរុប",
    "实收金额不足",
  ],
  confirmDelete: ["Delete this product?", "លុបផលិតផលនេះ?", "删除此产品？"],
  calling: ["Now calling order", "សូមអញ្ជើញលេខ", "请取餐"],
};

// STORAGE
function load(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch (error) {
    console.error("Storage error:", key, error);
    return fallback;
  }
}

function store(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error("Storage error:", key, error);
  }
}

let products = load(STORAGE.products, defaultProducts);
let orders = load(STORAGE.orders, []);
let language = load(STORAGE.language, "en");
let cart = []; // { id, size, sugar, ice, qty }
let currentCategory = "All";
let currentPage = "pos";
let selectedId = null;
let editingId = null;

function save() {
  store(STORAGE.products, products);
  store(STORAGE.orders, orders);
}

function t(key) {
  const row = TEXT[key];
  return row ? row[{ en: 0, km: 1, zh: 2 }[language] || 0] : key;
}

function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}

const findProduct = (id) => products.find((p) => p.id === id);
const dayKey = (date) => new Date(date).toDateString();
const countItems = (items) => items.reduce((sum, i) => sum + i.qty, 0);
const empty = (key) => `<div class="empty">${t(key)}</div>`;
const statusTag = (o) =>
  `<span class="tag">${t(o.status || "Completed")}</span>`;

function optionText(item) {
  if (!item.size) return ""; // orders saved by the old version
  return `${item.size}, ${t("sugar")} ${item.sugar}, ${t(item.ice)}`;
}

// PAGES
function showPage(page) {
  currentPage = page;
  document
    .querySelectorAll(".page")
    .forEach((el) => el.classList.toggle("hidden", el.id !== page));
  document
    .querySelectorAll(".nav")
    .forEach((el) => el.classList.toggle("active", el.dataset.page === page));
  $("pageTitle").textContent = t(page);
  renderAll();
  window.scrollTo(0, 0);
}

// PRODUCTS GRID
function renderCategories() {
  const list = ["All", ...new Set(products.map((p) => p.category))];
  if (!list.includes(currentCategory)) currentCategory = "All";

  $("categories").innerHTML = list
    .map(
      (c) => `
    <button class="btn ${c === currentCategory ? "primary" : ""}" data-action="category" data-value="${escapeHTML(c)}">
      ${c === "All" ? t("all") : escapeHTML(c)}
    </button>`,
    )
    .join("");
}

function renderProducts() {
  const query = $("posSearch").value.trim().toLowerCase();
  const list = products.filter(
    (p) =>
      (currentCategory === "All" || p.category === currentCategory) &&
      p.name.toLowerCase().includes(query),
  );

  $("productGrid").innerHTML = list.length
    ? list
        .map(
          (p) => `
      <button class="product-card" data-action="choose" data-id="${p.id}" ${p.stock <= 0 ? "disabled" : ""}>
        <img src="${escapeHTML(p.image)}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${PLACEHOLDER}'">
        <span class="info">
          <strong>${escapeHTML(p.name)}</strong>
          <small>${escapeHTML(p.description)}</small>
          <small>${t("stock")}: ${p.stock}</small>
          <span class="price">${money(p.price)}</span>
        </span>
      </button>`,
        )
        .join("")
    : empty("noProducts");
}

// DRINK OPTIONS
const qtyInCart = (id) => countItems(cart.filter((i) => i.id === id));

function chooseDrink(id) {
  const p = findProduct(id);
  if (!p) return;
  if (qtyInCart(id) >= p.stock) return alert(t("noStock"));

  selectedId = id;
  $("optionForm").reset();
  $("optionTitle").textContent = p.name;
  $("optSize").innerHTML = Object.entries(SIZES)
    .map(
      ([size, extra]) =>
        `<option value="${size}">${size} - ${money(p.price + extra)}</option>`,
    )
    .join("");
  $("optionModal").classList.remove("hidden");
}

function addToCart(event) {
  event.preventDefault();
  const choice = {
    id: selectedId,
    size: $("optSize").value,
    sugar: $("optSugar").value,
    ice: $("optIce").value,
  };
  const same = cart.find(
    (i) =>
      i.id === choice.id &&
      i.size === choice.size &&
      i.sugar === choice.sugar &&
      i.ice === choice.ice,
  );

  if (same) same.qty++;
  else cart.push({ ...choice, qty: 1 });

  closeModals();
  renderCart();
}

// CART
const unitPrice = (item) => findProduct(item.id).price + SIZES[item.size];

function totals() {
  const subtotal = round(
    cart.reduce((sum, i) => sum + unitPrice(i) * i.qty, 0),
  );
  const discount = Math.min(100, Math.max(0, Number($("discount").value) || 0));
  return { subtotal, discount, total: round(subtotal * (1 - discount / 100)) };
}

function changeQty(index, amount) {
  const item = cart[index];
  if (amount > 0 && qtyInCart(item.id) >= findProduct(item.id).stock)
    return alert(t("noStock"));

  item.qty += amount;
  if (item.qty <= 0) cart.splice(index, 1);
  renderCart();
}

function renderCart() {
  cart = cart.filter((i) => findProduct(i.id));

  $("cartItems").innerHTML = cart.length
    ? cart
        .map(
          (item, index) => `
      <div class="cart-item">
        <div>
          <strong>${escapeHTML(findProduct(item.id).name)}</strong>
          <small>${optionText(item)}</small>
          <small>${money(unitPrice(item))} × ${item.qty}</small>
        </div>
        <div class="quantity">
          <button data-action="minus" data-index="${index}" aria-label="Less">−</button>
          <span>${item.qty}</span>
          <button data-action="plus" data-index="${index}" aria-label="More">+</button>
        </div>
      </div>`,
        )
        .join("")
    : empty("emptyCart");

  const { subtotal, total } = totals();
  const isCash = $("payment").value === "Cash";
  const received = Number($("received").value) || 0;

  $("subtotal").textContent = money(subtotal);
  $("total").textContent = money(total);
  $("cashBox").classList.toggle("hidden", !isCash);
  $("changeRow").classList.toggle("hidden", !isCash);
  $("change").textContent = money(Math.max(0, received - total));

  $("cartBar").textContent =
    `${t("viewOrder")} (${countItems(cart)}) - ${money(total)}`;
  $("cartBar").classList.toggle("hidden", !cart.length);
}

function resetCart() {
  cart = [];
  $("discount").value = 0;
  $("received").value = "";
}

// CHECKOUT
function nextQueueNumber() {
  const today = dayKey(Date.now());
  const data = load(STORAGE.queue, { date: today, number: 0 });
  const number = data.date === today ? data.number + 1 : 1;
  store(STORAGE.queue, { date: today, number });
  return "A-" + String(number).padStart(3, "0");
}

function checkout() {
  if (!cart.length) return alert(t("emptyCart"));
  if (cart.some((i) => qtyInCart(i.id) > findProduct(i.id).stock))
    return alert(t("noStock"));

  const { subtotal, discount, total } = totals();
  const payment = $("payment").value;
  // An empty cash field means the customer paid the exact amount
  const received =
    payment === "Cash" && $("received").value !== ""
      ? Number($("received").value)
      : total;
  if (received < total) return alert(t("noCash"));

  const order = {
    id: Date.now(),
    queueNumber: nextQueueNumber(),
    status: "Preparing",
    date: new Date().toISOString(),
    type: $("orderType").value,
    items: cart.map((i) => ({
      ...i,
      name: findProduct(i.id).name,
      price: unitPrice(i),
    })),
    subtotal,
    discount,
    total,
    payment,
    received,
    change: round(received - total),
  };

  cart.forEach((i) => (findProduct(i.id).stock -= i.qty));
  orders.unshift(order);
  save();
  resetCart();
  renderAll();
  showReceipt(order);
}

// RECEIPT
const paymentText = (p) =>
  p === "Cash" ? t("cash") : p === "Card" ? t("card") : p;
const typeText = (type) => (type === "Takeaway" ? t("takeaway") : t("dineIn"));
const line = (label, value) =>
  `<p class="line"><span>${label}</span><strong>${value}</strong></p>`;

function showReceipt(order) {
  $("receiptQueue").textContent = order.queueNumber;
  $("receiptInfo").innerHTML =
    line(t("receiptNo"), "#" + order.id) +
    line(t("date"), new Date(order.date).toLocaleString()) +
    line(t("orderType"), typeText(order.type)) +
    line(t("payment"), escapeHTML(paymentText(order.payment)));

  $("receiptItems").innerHTML = order.items
    .map(
      (i) => `
    <tr>
      <td>${escapeHTML(i.name)}<br><small>${optionText(i)}</small></td>
      <td>${i.qty}</td>
      <td>${money(i.price * i.qty)}</td>
    </tr>`,
    )
    .join("");

  $("receiptTotals").innerHTML =
    line(t("subtotal"), money(order.subtotal)) +
    line(t("discount"), order.discount + "%") +
    line(t("total"), money(order.total)) +
    (order.payment === "Cash"
      ? line(t("received"), money(order.received)) +
        line(t("change"), money(order.change))
      : "");

  $("receiptModal").classList.remove("hidden");
}

function closeModals() {
  document.querySelectorAll(".modal").forEach((m) => m.classList.add("hidden"));
}

// TABLES: rows are lists of cells; labels are reused on mobile
function table(headings, rows) {
  return `
    <div class="table-wrap">
      <table>
        <thead><tr>${headings.map((h) => `<th>${t(h)}</th>`).join("")}</tr></thead>
        <tbody>${rows
          .map(
            (cells) => `
          <tr>${cells.map((cell, i) => `<td data-label="${t(headings[i])}"><span>${cell}</span></td>`).join("")}</tr>`,
          )
          .join("")}
        </tbody>
      </table>
    </div>`;
}

const stockTag = (p, text) =>
  `<span class="tag ${p.stock <= 5 ? "low" : ""}">${text}</span>`;

function renderManagement() {
  const query = $("managementSearch").value.trim().toLowerCase();
  const list = products.filter((p) =>
    (p.name + " " + p.category).toLowerCase().includes(query),
  );

  $("productManagement").innerHTML = list.length
    ? table(
        ["product", "category", "price", "stock", "actions"],
        list.map((p) => [
          `<strong>${escapeHTML(p.name)}</strong>`,
          escapeHTML(p.category),
          money(p.price),
          stockTag(p, p.stock),
          `<button class="btn" data-action="edit" data-id="${p.id}">${t("edit")}</button>
         <button class="btn danger" data-action="delete" data-id="${p.id}">${t("delete")}</button>`,
        ]),
      )
    : empty("noProducts");
}

function renderOrders() {
  $("orderHistory").innerHTML = orders.length
    ? table(
        ["queueNo", "date", "items", "payment", "total", "status"],
        orders.map((o) => [
          `<strong>${escapeHTML(o.queueNumber || "#" + o.id)}</strong>`,
          new Date(o.date).toLocaleString(),
          countItems(o.items),
          escapeHTML(paymentText(o.payment)),
          money(o.total),
          statusTag(o),
        ]),
      )
    : empty("noOrders");
}

function renderInventory() {
  $("inventoryList").innerHTML = table(
    ["product", "stock", "status"],
    products.map((p) => [
      escapeHTML(p.name),
      p.stock,
      stockTag(p, t(p.stock <= 5 ? "lowStock" : "inStock")),
    ]),
  );
}

// QUEUE
function renderQueue() {
  const count = (status) => orders.filter((o) => o.status === status).length;
  $("preparingCount").textContent = count("Preparing");
  $("readyCount").textContent = count("Ready");
  $("completedCount").textContent = count("Completed");

  // Show only unfinished orders, oldest first
  const open = orders
    .filter((o) => o.status === "Preparing" || o.status === "Ready")
    .reverse();

  $("queueList").innerHTML = open.length
    ? open
        .map(
          (o) => `
      <div class="box">
        <h2>${escapeHTML(o.queueNumber)}</h2>
        <p>${typeText(o.type)} ${statusTag(o)}</p>
        <ul>${o.items.map((i) => `<li><strong>${i.qty} × ${escapeHTML(i.name)}</strong> ${optionText(i)}</li>`).join("")}</ul>
        <div class="actions">
          <button class="btn" data-action="call" data-id="${o.id}">${t("call")}</button>
          ${
            o.status === "Preparing"
              ? `<button class="btn green" data-action="status" data-value="Ready" data-id="${o.id}">${t("markReady")}</button>`
              : `<button class="btn primary" data-action="status" data-value="Completed" data-id="${o.id}">${t("markDone")}</button>`
          }
        </div>
      </div>`,
        )
        .join("")
    : empty("noOrders");
}

// DASHBOARD AND REPORTS
const sumTotal = (list) => list.reduce((sum, o) => sum + o.total, 0);
const row = (label, value) =>
  `<div class="row"><span>${label}</span><strong>${value}</strong></div>`;

function renderDashboard() {
  const today = orders.filter((o) => dayKey(o.date) === dayKey(Date.now()));

  $("sales").textContent = money(sumTotal(today));
  $("orderCount").textContent = today.length;
  $("productCount").textContent = products.length;
  $("lowStock").textContent = products.filter((p) => p.stock <= 5).length;
  $("recentOrders").innerHTML = orders.length
    ? orders
        .slice(0, 5)
        .map((o) =>
          row(
            `${escapeHTML(o.queueNumber || "#" + o.id)}<small>${new Date(o.date).toLocaleString()}</small>`,
            money(o.total),
          ),
        )
        .join("")
    : empty("noOrders");
}

function renderReports() {
  const revenue = sumTotal(orders);
  $("reportSales").textContent = money(revenue);
  $("reportOrders").textContent = orders.length;
  $("reportAverage").textContent = money(
    orders.length ? revenue / orders.length : 0,
  );

  const sold = {};
  const paid = {};
  orders.forEach((o) => {
    o.items.forEach((i) => (sold[i.name] = (sold[i.name] || 0) + i.qty));
    paid[o.payment] = (paid[o.payment] || 0) + o.total;
  });

  const best = Object.entries(sold)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  $("bestSellers").innerHTML = best.length
    ? best.map(([name, qty]) => row(escapeHTML(name), qty)).join("")
    : empty("noOrders");
  $("byPayment").innerHTML = orders.length
    ? Object.entries(paid)
        .map(([name, sum]) => row(escapeHTML(paymentText(name)), money(sum)))
        .join("")
    : empty("noOrders");
}

// PRODUCT FORM
function openProductForm(id = null) {
  const p =
    id === null
      ? {
          name: "",
          category: "Coffee",
          price: "",
          stock: 20,
          image: "",
          description: "",
        }
      : findProduct(id);
  editingId = id;
  $("productFormTitle").textContent = t(
    id === null ? "addProduct" : "editProduct",
  );
  $("fName").value = p.name;
  $("fCategory").value = p.category;
  $("fPrice").value = p.price;
  $("fStock").value = p.stock;
  $("fImage").value = p.image;
  $("fDescription").value = p.description;
  $("productModal").classList.remove("hidden");
}

function saveProduct(event) {
  event.preventDefault();
  const data = {
    name: $("fName").value.trim(),
    category: $("fCategory").value.trim(),
    price: Number($("fPrice").value),
    stock: Number($("fStock").value),
    image: $("fImage").value.trim() || PLACEHOLDER,
    description: $("fDescription").value.trim(),
  };
  if (!data.name || !data.category) return;

  if (editingId === null) products.push({ id: Date.now(), ...data });
  else Object.assign(findProduct(editingId), data);

  save();
  closeModals();
  renderAll();
}

function deleteProduct(id) {
  if (!confirm(t("confirmDelete"))) return;
  products = products.filter((p) => p.id !== id);
  save();
  renderAll();
}

// ORDER ACTIONS
function setStatus(id, status) {
  const order = orders.find((o) => o.id === id);
  if (!order) return;
  order.status = status;
  save();
  renderAll();
}

function callOrder(id) {
  const order = orders.find((o) => o.id === id);
  if (order) alert(`${t("calling")} ${order.queueNumber}`);
}

// LANGUAGE
function applyLanguage() {
  document.documentElement.lang = language;
  document
    .querySelectorAll("[data-i18n]")
    .forEach((el) => (el.textContent = t(el.dataset.i18n)));
  document
    .querySelectorAll("[data-i18n-placeholder]")
    .forEach((el) => (el.placeholder = t(el.dataset.i18nPlaceholder)));
  $("pageTitle").textContent = t(currentPage);
}

function renderAll() {
  renderCategories();
  renderProducts();
  renderCart();
  renderManagement();
  renderOrders();
  renderInventory();
  renderQueue();
  renderReports();
  renderDashboard();
}

// EVENTS: one listener handles every button that is created by JavaScript
const actions = {
  category: (el) => {
    currentCategory = el.dataset.value;
    renderCategories();
    renderProducts();
  },
  choose: (el) => chooseDrink(Number(el.dataset.id)),
  minus: (el) => changeQty(Number(el.dataset.index), -1),
  plus: (el) => changeQty(Number(el.dataset.index), 1),
  edit: (el) => openProductForm(Number(el.dataset.id)),
  delete: (el) => deleteProduct(Number(el.dataset.id)),
  call: (el) => callOrder(Number(el.dataset.id)),
  status: (el) => setStatus(Number(el.dataset.id), el.dataset.value),
};

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-action]");
  if (el) actions[el.dataset.action](el);
  if (e.target.closest("[data-close]")) closeModals();
});

document
  .querySelectorAll(".nav")
  .forEach((btn) =>
    btn.addEventListener("click", () => showPage(btn.dataset.page)),
  );
$("posSearch").addEventListener("input", renderProducts);
$("managementSearch").addEventListener("input", renderManagement);
["discount", "received", "payment"].forEach((id) =>
  $(id).addEventListener("input", renderCart),
);
$("optionForm").addEventListener("submit", addToCart);
$("productForm").addEventListener("submit", saveProduct);
$("addProductBtn").addEventListener("click", () => openProductForm());
$("checkoutBtn").addEventListener("click", checkout);
$("clearBtn").addEventListener("click", () => {
  resetCart();
  renderCart();
});
$("cartBar").addEventListener("click", () =>
  $("cartPanel").scrollIntoView({ behavior: "smooth" }),
);
$("printBtn").addEventListener("click", () => window.print());

$("language").addEventListener("change", (e) => {
  language = e.target.value;
  store(STORAGE.language, language);
  applyLanguage();
  renderAll();
});

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    showPage("pos");
    $("posSearch").focus();
  }
  if (e.key === "Escape") closeModals();
});

// START
$("language").value = language;
applyLanguage();
renderAll();
