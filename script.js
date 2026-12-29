
const BOT_USERNAME = "VenmoStoreOfficialBot";

const products = [
  {
    id: 1,
    price: 12.50,
    category: "products",
    image: "https://raw.githubusercontent.com/dymovillia-dot/venmo-store/main/file_00000000e2ec924687c73b2c27c72ae4.png",
    names: {
      en: "1 Client",
      ru: "1 клиент",
      uk: "1 клієнт"
    },
    descriptions: {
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
    names: {
      en: "3 Clients",
      ru: "3 клиента",
      uk: "3 клієнти"
    },
    descriptions: {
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
    names: {
      en: "5 Clients",
      ru: "5 клиентов",
      uk: "5 клієнтів"
    },
    descriptions: {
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
    names: {
      en: "10 Clients",
      ru: "10 клиентов",
      uk: "10 клієнтів"
    },
    descriptions: {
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
    names: {
      en: "20 Clients",
      ru: "20 клиентов",
      uk: "20 клієнтів"
    },
    descriptions: {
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
    add: "Add",
    empty: "Your cart is empty.",
    remove: "Remove",
    added: "Added to cart!",
    demo: "Your cart is empty.",
    cartButton: "Cart",
    close: "Close"
  },

  ru: {
    heroTitle: "Открой для себя цифровой мир.",
    heroText: "Премиальные цифровые товары и услуги в одном месте.",
    exploreButton: "Перейти в магазин",
    categoryTitle: "Наши категории",
    digitalProducts: "Цифровые товары",
    productsDescription: "Готовые цифровые продукты",
    digitalServices: "Цифровые услуги",
    servicesDescription: "Услуги для тебя",
    featuredTitle: "Популярные предложения",
    supportTitle: "Нужна помощь?",
    supportText: "Наша поддержка готова помочь.",
    supportLink: "Связаться с нами ↗",
    cartTitle: "Твоя корзина",
    subtotalLabel: "Итого",
    checkoutButton: "Отправить заявку",
    cartNote: "Оплата и подтверждение заказа выполняются вручную.",
    add: "Добавить",
    empty: "Корзина пока пустая.",
    remove: "Удалить",
    added: "Добавлено в корзину!",
    demo: "Корзина пока пустая.",
    cartButton: "Корзина",
    close: "Закрыть"
  },

  uk: {
    heroTitle: "Відкрийте для себе цифровий світ.",
    heroText: "Преміальні цифрові товари та послуги в одному місці.",
    exploreButton: "Переглянути магазин",
    categoryTitle: "Наші категорії",
    digitalProducts: "Цифрові товари",
    productsDescription: "Готові цифрові продукти",
    digitalServices: "Цифрові послуги",
    servicesDescription: "Послуги для вас",
    featuredTitle: "Популярні пропозиції",
    supportTitle: "Потрібна допомога?",
    supportText: "Наша підтримка готова допомогти.",
    supportLink: "Зв'язатися ↗",
    cartTitle: "Ваш кошик",
    subtotalLabel: "Разом",
    checkoutButton: "Надіслати заявку",
    cartNote: "Оплата та підтвердження замовлення здійснюються вручну.",
    add: "Додати",
    empty: "Ваш кошик порожній.",
    remove: "Видалити",
    added: "Додано до кошика!",
    demo: "Ваш кошик порожній.",
    cartButton: "Кошик",
    close: "Закрити"
  }
};

let cart = [];
let currentLanguage = "en";
let currentCategory = "all";

const $ = id => document.getElementById(id);

function showToast(message) {
  const toast = $("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

function getProductName(product) {
  return product.names[currentLanguage] || product.names.en;
}

function getProductDescription(product) {
  return product.descriptions[currentLanguage] ||
    product.descriptions.en;
}

function renderProducts() {
  const grid = $("productGrid");
  if (!grid) return;

  const list = currentCategory === "all"
    ? products
    : products.filter(product =>
        product.category === currentCategory
      );

  grid.innerHTML = list.map(product => `
    <article class="product-card">
      <div class="product-art">
        <img
          src="${product.image}"
          alt="${getProductName(product)}"
          loading="lazy"
          onerror="this.style.display='none'; this.parentElement.textContent='✦';"
        >
      </div>

      <div class="product-info">
        <h3>${getProductName(product)}</h3>

        <p>${getProductDescription(product)}</p>

        <div class="product-bottom">
          <span class="product-price">
            $${product.price.toFixed(2)}
          </span>

          <button
            class="add-button"
            data-add="${product.id}"
          >
            ${translations[currentLanguage].add}
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderCart() {
  const t = translations[currentLanguage];

  $("cartCount").textContent = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  $("cartItems").innerHTML = cart.length === 0
    ? `<p>${t.empty}</p>`
    : cart.map(item => {
        const product = products.find(p => p.id === item.id);

        return `
          <div class="cart-item">
            <div>
              <strong>${getProductName(product)}</strong>
              <p>
                $${product.price.toFixed(2)} × ${item.quantity}
              </p>
            </div>

            <button
              class="remove-button"
              data-remove="${item.id}"
            >
              ${t.remove}
            </button>
          </div>
        `;
      }).join("");

  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + product.price * item.quantity;
  }, 0);

  $("subtotal").textContent = `$${total.toFixed(2)}`;
}

function changeLanguage(language) {
  if (!translations[language]) return;

  currentLanguage = language;
  const t = translations[language];

  Object.keys(t).forEach(key => {
    if ($(key)) {
      $(key).textContent = t[key];
    }
  });

  renderProducts();
  renderCart();
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: id,
      quantity: 1
    });
  }

  renderCart();
  showToast(translations[currentLanguage].added);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  renderCart();
}

function openCart() {
  $("cartDrawer").classList.add("open");
  $("backdrop").classList.add("show");
}

function closeCart() {
  $("cartDrawer").classList.remove("open");
  $("backdrop").classList.remove("show");
}

function sendOrder() {
  if (cart.length === 0) {
    showToast(translations[currentLanguage].demo);
    return;
  }

  const items = cart
    .map(item => `${item.id}x${item.quantity}`)
    .join("_");

  const startPayload = `cart_${items}`;

  const telegramUrl =
    `https://t.me/${BOT_USERNAME}?start=${startPayload}`;

  window.open(telegramUrl, "_blank");
}

$("productGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-add]");

  if (button) {
    addToCart(Number(button.dataset.add));
  }
});

$("cartItems").addEventListener("click", event => {
  const button = event.target.closest("[data-remove]");

  if (button) {
    removeFromCart(Number(button.dataset.remove));
  }
});

$("cartButton").addEventListener("click", openCart);
$("closeCart").addEventListener("click", closeCart);
$("backdrop").addEventListener("click", closeCart);

$("language").addEventListener("change", event => {
  changeLanguage(event.target.value);
});

document.querySelectorAll(".category-card").forEach(button => {
  button.addEventListener("click", () => {
    currentCategory = button.dataset.category;
    renderProducts();

    $("products").scrollIntoView({
      behavior: "smooth"
    });
  });
});

$("checkoutButton").addEventListener("click", sendOrder);

const supportLink = $("supportLink");

supportLink.href =
  `https://t.me/${BOT_USERNAME}?start=support`;

supportLink.target = "_blank";
supportLink.rel = "noopener";

renderProducts();
renderCart();
changeLanguage("en");
