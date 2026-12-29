
const BOT_USERNAME = "VenmoStoreOfficialBot";
const ORDER_API = "https://wispy-resonance-8c0avenmo-orders.dymovillia.workers.dev/order";

const products = [
  {
    id: 1,
    name: "1 Wallet",
    description: "Consultation and guidance for one client using their own account.",
    price: 12.50,
    category: "products",
    image: "./venmo_1_wallet.png"
  },
  {
    id: 2,
    name: "3 Wallets",
    description: "Consultation and guidance for three different clients using their own accounts.",
    price: 37.50,
    category: "products",
    image: "./venmo_3_wallets.png"
  },
  {
    id: 3,
    name: "5 Wallets",
    description: "Consultation and guidance for five different clients using their own accounts.",
    price: 62.50,
    category: "products",
    image: "./venmo_5_wallets.png"
  },
  {
    id: 4,
    name: "10 Wallets",
    description: "Consultation and guidance for ten different clients using their own accounts.",
    price: 125,
    category: "products",
    image: "./venmo_10_wallets.png"
  },
  {
    id: 5,
    name: "20 Wallets",
    description: "Consultation and guidance for twenty different clients using their own accounts.",
    price: 250,
    category: "products",
    image: "./venmo_20_wallets.png"
  }
];

const translations = {
  en: {
    heroTitle: "Premium Digital Store",
    heroText: "Discover our products and services.",
    exploreButton: "Explore Store",
    categoryTitle: "Our Collection",
    productsDescription: "Choose the package that suits you.",
    digitalProducts: "Our Products",
    digitalServices: "Services",
    servicesDescription: "Professional assistance and consultation.",
    supportTitle: "Need Help?",
    supportText: "Contact our support team if you have questions.",
    supportButton: "Contact Support",
    cartTitle: "Your Cart",
    subtotalLabel: "Subtotal",
    checkoutButton: "Send Order Request",
    cartNote: "The administrator will contact you to discuss your order and payment.",
    emptyCart: "Your cart is empty.",
    addButton: "Add to Cart",
    removeButton: "Remove",
    added: "Added to cart",
    removed: "Removed from cart",
    emptyError: "Your cart is empty.",
    usernameError: "Please enter your Telegram username.",
    sending: "Sending...",
    success: "Your order request has been sent!",
    error: "Could not send your order. Please try again.",
    quantity: "Quantity",
    contactLabel: "Your Telegram username",
    contactPlaceholder: "@username",
    disclaimer: "Consultation only. No account sales, account transfers, or access to another person's financial account. Venmo is not affiliated with this store."
  },

  uk: {
    heroTitle: "Преміальний цифровий магазин",
    heroText: "Відкрийте для себе наші товари та послуги.",
    exploreButton: "Переглянути магазин",
    categoryTitle: "Наша колекція",
    productsDescription: "Оберіть пакет, який вам підходить.",
    digitalProducts: "Наші товари",
    digitalServices: "Послуги",
    servicesDescription: "Професійна допомога та консультації.",
    supportTitle: "Потрібна допомога?",
    supportText: "Зв'яжіться з підтримкою, якщо маєте запитання.",
    supportButton: "Зв'язатися з підтримкою",
    cartTitle: "Ваш кошик",
    subtotalLabel: "Разом",
    checkoutButton: "Надіслати заявку",
    cartNote: "Адміністратор зв'яжеться з вами для обговорення замовлення та оплати.",
    emptyCart: "Ваш кошик порожній.",
    addButton: "Додати",
    removeButton: "Видалити",
    added: "Додано до кошика",
    removed: "Видалено з кошика",
    emptyError: "Ваш кошик порожній.",
    usernameError: "Введіть свій Telegram username.",
    sending: "Надсилання...",
    success: "Вашу заявку надіслано!",
    error: "Не вдалося надіслати заявку. Спробуйте ще раз.",
    quantity: "Кількість",
    contactLabel: "Ваш Telegram username",
    contactPlaceholder: "@username",
    disclaimer: "Лише консультації. Продаж і передача акаунтів або доступу до чужих фінансових рахунків не здійснюються. Магазин не пов'язаний із Venmo."
  },

  ru: {
    heroTitle: "Премиальный цифровой магазин",
    heroText: "Откройте для себя наши товары и услуги.",
    exploreButton: "Перейти в магазин",
    categoryTitle: "Наша коллекция",
    productsDescription: "Выберите подходящий пакет.",
    digitalProducts: "Наши товары",
    digitalServices: "Услуги",
    servicesDescription: "Профессиональная помощь и консультации.",
    supportTitle: "Нужна помощь?",
    supportText: "Свяжитесь с поддержкой, если у вас есть вопросы.",
    supportButton: "Связаться с поддержкой",
    cartTitle: "Ваша корзина",
    subtotalLabel: "Итого",
    checkoutButton: "Отправить заявку",
    cartNote: "Администратор свяжется с вами для обсуждения заказа и оплаты.",
    emptyCart: "Ваша корзина пуста.",
    addButton: "Добавить",
    removeButton: "Удалить",
    added: "Добавлено в корзину",
    removed: "Удалено из корзины",
    emptyError: "Ваша корзина пуста.",
    usernameError: "Введите свой Telegram username.",
    sending: "Отправка...",
    success: "Ваша заявка отправлена!",
    error: "Не удалось отправить заявку. Попробуйте ещё раз.",
    quantity: "Количество",
    contactLabel: "Ваш Telegram username",
    contactPlaceholder: "@username",
    disclaimer: "Только консультации. Продажа и передача аккаунтов или доступа к чужим финансовым счетам не осуществляется. Магазин не связан с Venmo."
  }
};

let currentLanguage = "en";
let currentCategory = "all";
let cart = [];

const $ = (id) => document.getElementById(id);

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

function changeLanguage(language) {
  if (!translations[language]) return;

  currentLanguage = language;
  const t = translations[language];

  Object.keys(t).forEach(key => {
    const element = $(key);
    if (element && !["contactPlaceholder"].includes(key)) {
      element.textContent = t[key];
    }
  });

  const languageSelect = $("language");
  if (languageSelect) languageSelect.value = language;

  const usernameInput = $("telegramUsername");
  if (usernameInput) {
    usernameInput.placeholder = t.contactPlaceholder;
  }

  renderProducts();
  renderCart();
}

function renderProducts() {
  const grid = $("productGrid");
  if (!grid) return;

  const t = translations[currentLanguage];

  const visibleProducts = products.filter(product => {
    return currentCategory === "all" ||
      product.category === currentCategory;
  });

  grid.innerHTML = visibleProducts.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img
          src="${escapeHTML(product.image)}"
          alt="${escapeHTML(product.name)}"
          loading="lazy"
          onerror="this.style.display='none'"
        >
      </div>

      <div class="product-info">
        <h3>${escapeHTML(product.name)}</h3>
        <p>${escapeHTML(product.description)}</p>

        <div class="product-bottom">
          <strong>${money(product.price)}</strong>

          <button
            class="add-btn"
            type="button"
            data-add="${product.id}"
          >
            ${t.addButton}
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

function addToCart(id) {
  const product = products.find(item => item.id === Number(id));
  if (!product) return;

  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      quantity: 1
    });
  }

  renderCart();
  showToast(translations[currentLanguage].added);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== Number(id));
  renderCart();
  showToast(translations[currentLanguage].removed);
}

function updateQuantity(id, change) {
  const item = cart.find(entry => entry.id === Number(id));
  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    removeFromCart(id);
    return;
  }

  renderCart();
}

function getCartTotal() {
  return cart.reduce((total, item) => {
    const product = products.find(p => p.id === item.id);
    return total + (product ? product.price * item.quantity : 0);
  }, 0);
}

function renderCart() {
  const t = translations[currentLanguage];
  const cartItems = $("cartItems");

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  if ($("cartCount")) {
    $("cartCount").textContent = count;
  }

  if (cartItems) {
    if (cart.length === 0) {
      cartItems.innerHTML = `<p class="empty-cart">${t.emptyCart}</p>`;
    } else {
      cartItems.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        if (!product) return "";

        return `
          <div class="cart-item">
            <div class="cart-item-info">
              <strong>${escapeHTML(product.name)}</strong>
              <span>${money(product.price)} × ${item.quantity}</span>
            </div>

            <div class="cart-item-actions">
              <button type="button" data-minus="${item.id}">−</button>
              <span>${item.quantity}</span>
              <button type="button" data-plus="${item.id}">+</button>
              <button type="button" data-remove="${item.id}">
                ${t.removeButton}
              </button>
            </div>
          </div>
        `;
      }).join("");
    }
  }

  if ($("subtotal")) {
    $("subtotal").textContent = money(getCartTotal());
  }
}

function openCart() {
  $("cartDrawer")?.classList.add("open");
  $("backdrop")?.classList.add("show");
}

function closeCart() {
  $("cartDrawer")?.classList.remove("open");
  $("backdrop")?.classList.remove("show");
}

async function sendOrder() {
  const t = translations[currentLanguage];

  if (cart.length === 0) {
    showToast(t.emptyError);
    return;
  }

  const usernameInput = $("telegramUsername");
  const username = usernameInput
    ? usernameInput.value.trim()
    : "";

  if (!username) {
    showToast(t.usernameError);
    usernameInput?.focus();
    return;
  }

  const checkoutButton = $("checkoutButton");

  if (checkoutButton) {
    checkoutButton.disabled = true;
    checkoutButton.textContent = t.sending;
  }

  const orderItems = cart.map(item => {
    const product = products.find(p => p.id === item.id);

    return {
      id: item.id,
      name: product.name,
      price: product.price,
      quantity: item.quantity,
      subtotal: product.price * item.quantity
    };
  });

  const order = {
    username,
    currency: "USD",
    items: orderItems,
    total: getCartTotal(),
    createdAt: new Date().toISOString()
  };

  try {
    const response = await fetch(ORDER_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(order)
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Order failed");
    }

    cart = [];
    renderCart();
    closeCart();
    showToast(t.success);

    if (usernameInput) usernameInput.value = "";

  } catch (error) {
    console.error("Order error:", error);
    showToast(t.error);

  } finally {
    if (checkoutButton) {
      checkoutButton.disabled = false;
      checkoutButton.textContent = t.checkoutButton;
    }
  }
}

function bindEvents() {
  $("language")?.addEventListener("change", event => {
    changeLanguage(event.target.value);
  });

  $("cartButton")?.addEventListener("click", openCart);
  $("closeCart")?.addEventListener("click", closeCart);
  $("backdrop")?.addEventListener("click", closeCart);

  $("checkoutButton")?.addEventListener("click", sendOrder);

  $("productGrid")?.addEventListener("click", event => {
    const button = event.target.closest("[data-add]");
    if (button) addToCart(button.dataset.add);
  });

  $("cartItems")?.addEventListener("click", event => {
    const minus = event.target.closest("[data-minus]");
    const plus = event.target.closest("[data-plus]");
    const remove = event.target.closest("[data-remove]");

    if (minus) updateQuantity(minus.dataset.minus, -1);
    if (plus) updateQuantity(plus.dataset.plus, 1);
    if (remove) removeFromCart(remove.dataset.remove);
  });

  document.querySelectorAll(".category-card[data-category]")
    .forEach(button => {
      button.addEventListener("click", () => {
        currentCategory = button.dataset.category;
        renderProducts();

        document.querySelectorAll(".category-card")
          .forEach(card => card.classList.remove("active"));

        button.classList.add("active");
      });
    });

  $("exploreButton")?.addEventListener("click", () => {
    $("productGrid")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });

  const supportLink = $("supportLink");
  if (supportLink) {
    supportLink.href = `https://t.me/${BOT_USERNAME}?start=support`;
    supportLink.target = "_blank";
    supportLink.rel = "noopener noreferrer";
  }
}

function initStore() {
  bindEvents();

  const disclaimer = document.createElement("p");
  disclaimer.className = "store-disclaimer";
  disclaimer.textContent = translations[currentLanguage].disclaimer;

  $("productGrid")?.after(disclaimer);

  renderProducts();
  renderCart();
  changeLanguage("en");
}

document.addEventListener("DOMContentLoaded", initStore);
