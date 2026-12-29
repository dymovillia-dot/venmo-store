
const BOT_USERNAME = "VenmoStoreOfficialBot";
const ORDER_API = "https://wispy-resonance-8c0avenmo-orders.dymovillia.workers.dev/order";

const products = [
  {
    id: 1,
    price: 12.50,
    category: "products",
    image: "https://raw.githubusercontent.com/dymovillia-dot/venmo-store/main/file_00000000e2ec924687c73b2c27c72ae4.png",
    name: {
      en: "1 Client",
      ru: "1 клиент",
      uk: "1 клієнт"
    },
    description: {
      en: "Individual informational consultation for one client.",
      ru: "Индивидуальная информационная консультация для одного клиента.",
      uk: "Індивідуальна інформаційна консультація для одного клієнта."
    }
  },
  {
    id: 2,
    price: 37.50,
    category: "products",
    image: "https://raw.githubusercontent.com/dymovillia-dot/venmo-store/main/file_00000000b7089210a6d59f58fd04afa3.png",
    name: {
      en: "3 Clients",
      ru: "3 клиента",
      uk: "3 клієнти"
    },
    description: {
      en: "Informational consultations for three different clients.",
      ru: "Информационные консультации для трёх разных клиентов.",
      uk: "Інформаційні консультації для трьох різних клієнтів."
    }
  },
  {
    id: 3,
    price: 62.50,
    category: "products",
    image: "https://raw.githubusercontent.com/dymovillia-dot/venmo-store/main/file_0000000019789210a507ee4652def1e9.png",
    name: {
      en: "5 Clients",
      ru: "5 клиентов",
      uk: "5 клієнтів"
    },
    description: {
      en: "Informational consultations for five different clients.",
      ru: "Информационные консультации для пяти разных клиентов.",
      uk: "Інформаційні консультації для п'яти різних клієнтів."
    }
  },
  {
    id: 4,
    price: 125,
    category: "products",
    image: "https://raw.githubusercontent.com/dymovillia-dot/venmo-store/main/file_00000000c0ac92109fb0c513954cd5ca.png",
    name: {
      en: "10 Clients",
      ru: "10 клиентов",
      uk: "10 клієнтів"
    },
    description: {
      en: "Informational consultations for ten different clients.",
      ru: "Информационные консультации для десяти разных клиентов.",
      uk: "Інформаційні консультації для десяти різних клієнтів."
    }
  },
  {
    id: 5,
    price: 250,
    category: "products",
    image: "https://raw.githubusercontent.com/dymovillia-dot/venmo-store/main/file_00000000bf789210b3b3473f8e59542f.png",
    name: {
      en: "20 Clients",
      ru: "20 клиентов",
      uk: "20 клієнтів"
    },
    description: {
      en: "Informational consultations for twenty different clients.",
      ru: "Информационные консультации для двадцати разных клиентов.",
      uk: "Інформаційні консультації для двадцяти різних клієнтів."
    }
  }
];

const translations = {
  en: {
    heroTitle: "Discover your next digital experience.",
    heroText: "Premium digital products and services in one place.",
    exploreButton: "Explore store",
    categoryTitle: "Explore categories",
    digitalProducts: "Digital products",
    productsDescription: "Ready-to-use digital goods",
    digitalServices: "Digital services",
    servicesDescription: "Services made for you",
    featuredTitle: "Featured collection",
    supportTitle: "Need assistance?",
    supportText: "Our support team is ready to help.",
    supportLink: "Contact support ↗",
    cartTitle: "Your cart",
    subtotalLabel: "Subtotal",
    checkoutButton: "Send order request",
    cartNote: "Payment and order confirmation are handled manually.",
    cartButton: "Cart",
    usernameLabel: "Telegram username",
    usernamePlaceholder: "@username",
    closeCart: "Close cart",
    addButton: "Add to cart",
    removeButton: "Remove",
    emptyCart: "Your cart is empty.",
    usernameError: "Enter your Telegram username.",
    emptyError: "Your cart is empty.",
    success: "Your order request has been sent!",
    error: "Could not send your order. Please try again.",
    sending: "Sending...",
    added: "Added to cart!",
    disclaimer: "Consultation only. No account sales or account transfers. Venmo is not affiliated with this store.",
    eyebrow: [
      "YOUR DIGITAL WORLD",
      "COLLECTION",
      "HANDPICKED FOR YOU"
    ],
    footer: "© 2026 VENMO STORE · DIGITAL MARKETPLACE"
  },

  ru: {
    heroTitle: "Откройте для себя новый цифровой опыт.",
    heroText: "Цифровые товары и услуги в одном месте.",
    exploreButton: "Перейти в магазин",
    categoryTitle: "Наши категории",
    digitalProducts: "Цифровые товары",
    productsDescription: "Готовые цифровые продукты",
    digitalServices: "Цифровые услуги",
    servicesDescription: "Услуги для вас",
    featuredTitle: "Популярные предложения",
    supportTitle: "Нужна помощь?",
    supportText: "Наша команда поддержки готова помочь.",
    supportLink: "Связаться с поддержкой ↗",
    cartTitle: "Ваша корзина",
    subtotalLabel: "Итого",
    checkoutButton: "Отправить заявку",
    cartNote: "Оплата и подтверждение заказа осуществляются вручную.",
    cartButton: "Корзина",
    usernameLabel: "Имя пользователя Telegram",
    usernamePlaceholder: "@username",
    closeCart: "Закрыть корзину",
    addButton: "Добавить",
    removeButton: "Удалить",
    emptyCart: "Ваша корзина пуста.",
    usernameError: "Введите свой Telegram username.",
    emptyError: "Ваша корзина пуста.",
    success: "Ваша заявка отправлена!",
    error: "Не удалось отправить заявку. Попробуйте ещё раз.",
    sending: "Отправка...",
    added: "Добавлено в корзину!",
    disclaimer: "Только консультации. Продажа и передача аккаунтов не осуществляются. Магазин не связан с Venmo.",
    eyebrow: [
      "ТВОЙ ЦИФРОВОЙ МИР",
      "КОЛЛЕКЦИЯ",
      "СПЕЦИАЛЬНО ДЛЯ ТЕБЯ"
    ],
    footer: "© 2026 VENMO STORE · ЦИФРОВОЙ МАРКЕТПЛЕЙС"
  },

  uk: {
    heroTitle: "Відкрийте для себе новий цифровий досвід.",
    heroText: "Цифрові товари та послуги в одному місці.",
    exploreButton: "Переглянути магазин",
    categoryTitle: "Наші категорії",
    digitalProducts: "Цифрові товари",
    productsDescription: "Готові цифрові продукти",
    digitalServices: "Цифрові послуги",
    servicesDescription: "Послуги для вас",
    featuredTitle: "Популярні пропозиції",
    supportTitle: "Потрібна допомога?",
    supportText: "Наша команда підтримки готова допомогти.",
    supportLink: "Зв'язатися з підтримкою ↗",
    cartTitle: "Ваш кошик",
    subtotalLabel: "Разом",
    checkoutButton: "Надіслати заявку",
    cartNote: "Оплата та підтвердження замовлення здійснюються вручну.",
    cartButton: "Кошик",
    usernameLabel: "Ім'я користувача Telegram",
    usernamePlaceholder: "@username",
    closeCart: "Закрити кошик",
    addButton: "Додати",
    removeButton: "Видалити",
    emptyCart: "Ваш кошик порожній.",
    usernameError: "Введіть свій Telegram username.",
    emptyError: "Ваш кошик порожній.",
    success: "Вашу заявку надіслано!",
    error: "Не вдалося надіслати заявку. Спробуйте ще раз.",
    sending: "Надсилання...",
    added: "Додано до кошика!",
    disclaimer: "Лише консультації. Продаж та передача акаунтів не здійснюються. Магазин не пов'язаний із Venmo.",
    eyebrow: [
      "ТВІЙ ЦИФРОВИЙ СВІТ",
      "КОЛЕКЦІЯ",
      "СПЕЦІАЛЬНО ДЛЯ ТЕБЕ"
    ],
    footer: "© 2026 VENMO STORE · ЦИФРОВИЙ МАРКЕТПЛЕЙС"
  }
};

let currentLanguage = "en";
let currentCategory = "all";
let cart = [];

const $ = id => document.getElementById(id);

function money(value) {
  return "$" + Number(value).toFixed(2);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function productName(product) {
  return product.name[currentLanguage] || product.name.en;
}

function productDescription(product) {
  return product.description[currentLanguage] || product.description.en;
}

function showToast(message) {
  const toast = $("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

function renderProducts() {
  const grid = $("productGrid");
  if (!grid) return;

  const t = translations[currentLanguage];

  const visible = products.filter(product =>
    currentCategory === "all" ||
    product.category === currentCategory
  );

  grid.innerHTML = visible.map(product => `
    <article class="product-card">
      <div class="product-art">
        <img
          src="${escapeHTML(product.image)}"
          alt="${escapeHTML(productName(product))}"
          loading="lazy"
          onerror="this.style.display='none'; this.parentElement.textContent='✦';"
        >
      </div>

      <div class="product-info">
        <h3>${escapeHTML(productName(product))}</h3>
        <p>${escapeHTML(productDescription(product))}</p>

        <div class="product-bottom">
          <span class="product-price">${money(product.price)}</span>

          <button
            class="add-button"
            type="button"
            data-add="${product.id}"
          >${t.addButton}</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderCart() {
  const t = translations[currentLanguage];
  const container = $("cartItems");

  const count = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  if ($("cartCount")) {
    $("cartCount").textContent = count;
  }

  if (container) {
    if (!cart.length) {
      container.innerHTML = `<p>${t.emptyCart}</p>`;
    } else {
      container.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        if (!product) return "";

        return `
          <div class="cart-item">
            <div>
              <strong>${escapeHTML(productName(product))}</strong>
              <p>${money(product.price)} × ${item.quantity}</p>
            </div>

            <div>
              <button type="button" data-minus="${item.id}">−</button>
              <span>${item.quantity}</span>
              <button type="button" data-plus="${item.id}">+</button>
              <button
                class="remove-button"
                type="button"
                data-remove="${item.id}"
              >${t.removeButton}</button>
            </div>
          </div>
        `;
      }).join("");
    }
  }

  if ($("subtotal")) {
    $("subtotal").textContent = money(
      cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.id);
        return sum + (product ? product.price * item.quantity : 0);
      }, 0)
    );
  }
}

function addToCart(id) {
  const product = products.find(p => p.id === Number(id));
  if (!product) return;

  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      quantity: 1
    });
  }

  renderCart();
  showToast(translations[currentLanguage].added);
}

function updateQuantity(id, change) {
  const item = cart.find(p => p.id === Number(id));
  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(p => p.id !== Number(id));
  }

  renderCart();
}

function openCart() {
  $("cartDrawer")?.classList.add("open");
  $("backdrop")?.classList.add("show");
}

function closeCart() {
  $("cartDrawer")?.classList.remove("open");
  $("backdrop")?.classList.remove("show");
}

function changeLanguage(language) {
  if (!translations[language]) return;

  currentLanguage = language;
  const t = translations[language];

  const textIds = [
    "heroTitle",
    "heroText",
    "exploreButton",
    "categoryTitle",
    "digitalProducts",
    "productsDescription",
    "digitalServices",
    "servicesDescription",
    "featuredTitle",
    "supportTitle",
    "supportText",
    "cartTitle",
    "subtotalLabel",
    "checkoutButton",
    "cartNote",
    "supportLink",
    "telegramUsernameLabel"
  ];

  textIds.forEach(id => {
    const element = $(id);
    if (!element) return;

    const key = id === "telegramUsernameLabel"
      ? "usernameLabel"
      : id;

    if (t[key]) {
      element.textContent = t[key];
    }
  });

  if ($("cartButton")) {
    $("cartButton").childNodes[0].textContent = t.cartButton + " ";
  }

  if ($("telegramUsername")) {
    $("telegramUsername").placeholder = t.usernamePlaceholder;
  }

  if ($("closeCart")) {
    $("closeCart").setAttribute("aria-label", t.closeCart);
  }

  document.querySelectorAll(".eyebrow").forEach((element, index) => {
    if (t.eyebrow[index]) {
      element.textContent = t.eyebrow[index];
    }
  });

  const footer = document.querySelector("footer");
  if (footer) {
    footer.textContent = t.footer;
  }

  renderProducts();
  renderCart();
}

async function sendOrder() {
  const t = translations[currentLanguage];

  if (!cart.length) {
    showToast(t.emptyError);
    return;
  }

  const input = $("telegramUsername");
  const username = input?.value.trim();

  if (!username) {
    showToast(t.usernameError);
    input?.focus();
    return;
  }

  const button = $("checkoutButton");

  if (button) {
    button.disabled = true;
    button.textContent = t.sending;
  }

  try {
    const response = await fetch(ORDER_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        username,
        items: cart.map(item => ({
          id: item.id,
          quantity: item.quantity
        }))
      })
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Order failed");
    }

    cart = [];
    renderCart();
    closeCart();

    if (input) input.value = "";

    showToast(t.success);

  } catch (error) {
    console.error("Order error:", error);
    showToast(t.error);

  } finally {
    if (button) {
      button.disabled = false;
      button.textContent = t.checkoutButton;
    }
  }
}

function initStore() {
  $("language")?.addEventListener("change", event => {
    changeLanguage(event.target.value);
  });

  $("cartButton")?.addEventListener("click", openCart);
  $("closeCart")?.addEventListener("click", closeCart);
  $("backdrop")?.addEventListener("click", closeCart);
  $("checkoutButton")?.addEventListener("click", sendOrder);

  $("productGrid")?.addEventListener("click", event => {
    const button = event.target.closest("[data-add]");
    if (button) {
      addToCart(button.dataset.add);
    }
  });

  $("cartItems")?.addEventListener("click", event => {
    const minus = event.target.closest("[data-minus]");
    const plus = event.target.closest("[data-plus]");
    const remove = event.target.closest("[data-remove]");

    if (minus) updateQuantity(minus.dataset.minus, -1);
    if (plus) updateQuantity(plus.dataset.plus, 1);

    if (remove) {
      cart = cart.filter(
        item => item.id !== Number(remove.dataset.remove)
      );
      renderCart();
    }
  });

  document.querySelectorAll(".category-card").forEach(button => {
    button.addEventListener("click", () => {
      currentCategory = button.dataset.category;
      renderProducts();

      $("products")?.scrollIntoView({
        behavior: "smooth"
      });
    });
  });

  $("exploreButton")?.addEventListener("click", event => {
    event.preventDefault();
    $("products")?.scrollIntoView({
      behavior: "smooth"
    });
  });

  const support = $("supportLink");

  if (support) {
    support.href = `https://t.me/${BOT_USERNAME}?start=support`;
  }

  const disclaimer = document.createElement("p");
  disclaimer.className = "store-disclaimer";

  $("productGrid")?.after(disclaimer);

  renderProducts();
  renderCart();
  changeLanguage("en");
}

document.addEventListener("DOMContentLoaded", initStore);
