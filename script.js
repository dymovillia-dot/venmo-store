
const products = [
  {
    id: 1,
    name: "Digital Starter Pack",
    description: "A collection of useful digital resources.",
    price: 9.99,
    category: "products",
    icon: "✦"
  },
  {
    id: 2,
    name: "Premium Templates",
    description: "Modern templates for your projects.",
    price: 14.99,
    category: "products",
    icon: "◇"
  },
  {
    id: 3,
    name: "Design Service",
    description: "Personalized digital design assistance.",
    price: 24.99,
    category: "services",
    icon: "✧"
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
    checkoutButton: "Continue",
    cartNote: "Demo store: orders are not processed yet.",
    add: "Add",
    empty: "Your cart is empty.",
    remove: "Remove",
    added: "Added to cart!",
    demo: "This is a demo. Real orders and payments are not connected yet."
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
    checkoutButton: "Продовжити",
    cartNote: "Демо-магазин: замовлення ще не обробляються.",
    add: "Додати",
    empty: "Ваш кошик порожній.",
    remove: "Видалити",
    added: "Додано до кошика!",
    demo: "Це демоверсія. Реальні замовлення та оплата ще не підключені."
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
    checkoutButton: "Продолжить",
    cartNote: "Демо-магазин: заказы пока не обрабатываются.",
    add: "Добавить",
    empty: "Корзина пока пустая.",
    remove: "Удалить",
    added: "Добавлено в корзину!",
    demo: "Это демонстрация. Реальные заказы и оплата пока не подключены."
  }
};

let cart = [];
let currentLanguage = "en";
let currentCategory = "all";

const $ = id => document.getElementById(id);

function showToast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");

  setTimeout(() => {
    $("toast").classList.remove("show");
  }, 2200);
}

function renderProducts() {
  const list = currentCategory === "all"
    ? products
    : products.filter(p => p.category === currentCategory);

  $("productGrid").innerHTML = list.map(product => `
    <article class="product-card">
      <div class="product-art">${product.icon}</div>

      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>

        <div class="product-bottom">
          <span class="product-price">
            $${product.price.toFixed(2)}
          </span>

          <button class="add-button" data-add="${product.id}">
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
    (sum, item) => sum + item.quantity, 0
  );

  $("cartItems").innerHTML = cart.length === 0
    ? `<p>${t.empty}</p>`
    : cart.map(item => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <p>$${item.price.toFixed(2)} × ${item.quantity}</p>
        </div>

        <button class="remove-button" data-remove="${item.id}">
          ${t.remove}
        </button>
      </div>
    `).join("");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  $("subtotal").textContent = `$${total.toFixed(2)}`;
}

function changeLanguage(language) {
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
    cart.push({ ...product, quantity: 1 });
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

$("checkoutButton").addEventListener("click", () => {
  showToast(translations[currentLanguage].demo);
});

renderProducts();
renderCart();
changeLanguage("en");
