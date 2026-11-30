const products = [
  {
    id: "garden-bowl",
    name: "The Garden Bowl",
    category: "Bowls",
    price: 14,
    description: "Herby grains, roasted greens, avocado & lemon tahini.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
    tag: "BESTSELLER",
    rating: "4.9"
  },
  {
    id: "crisp-chicken",
    name: "Crispy Chicken Sando",
    category: "Sandwiches",
    price: 16,
    description: "Buttermilk chicken, crunchy slaw & house pickles.",
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=80",
    tag: "A HOUSE FAVORITE",
    rating: "4.8"
  },
  {
    id: "truffle-fries",
    name: "Rosemary Truffle Fries",
    category: "Sides",
    price: 8,
    description: "Golden shoestring fries, parmesan & fresh rosemary.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80",
    tag: "GREAT FOR SHARING",
    rating: "4.7"
  },
  {
    id: "tomato-pasta",
    name: "Sunday Tomato Pasta",
    category: "Mains",
    price: 18,
    description: "Slow-roasted tomatoes, basil & a little parmesan.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80",
    tag: "SLOW & LOVELY",
    rating: "4.9"
  },
  {
    id: "miso-salmon",
    name: "Maple Miso Salmon",
    category: "Mains",
    price: 22,
    description: "Sweet miso glaze, sesame rice & seasonal vegetables.",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80",
    tag: "CHEF'S PICK",
    rating: "4.8"
  },
  {
    id: "lemon-cake",
    name: "Olive Oil Lemon Cake",
    category: "Sweets",
    price: 9,
    description: "Tender citrus cake, whipped mascarpone & berries.",
    image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=900&q=80",
    tag: "A SWEET FINISH",
    rating: "4.9"
  }
];

const categories = [
  { name: "Bowls & greens", filter: "Bowls", note: "Fresh from the garden", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80" },
  { name: "Mains", filter: "Mains", note: "The good stuff", image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=700&q=80" },
  { name: "On the side", filter: "Sides", note: "Little extra love", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=80" },
  { name: "Something sweet", filter: "Sweets", note: "Save a little room", image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=700&q=80" }
];

let cart = JSON.parse(localStorage.getItem("saffron-cart") || "[]");
let activeFilter = "All";
let toastTimer;
const app = document.querySelector("#app");

function money(value) {
  return `$${Number(value).toFixed(2)}`;
}

function saveCart() {
  localStorage.setItem("saffron-cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  document.querySelector("#cart-count").textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function productCard(product) {
  return `
    <article class="product-card">
      <div class="product-image-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <span class="product-tag">${product.tag}</span>
      </div>
      <div class="product-body">
        <div class="product-title-row"><h3>${product.name}</h3><span class="price">${money(product.price)}</span></div>
        <p>${product.description}</p>
        <div class="product-bottom">
          <span class="rating">★ ${product.rating}<span>(120+)</span></span>
          <button class="add-button" data-add="${product.id}">＋ Add to bag</button>
        </div>
      </div>
    </article>`;
}

function visibleProducts(filter) {
    return filter === "All"
      ? products
      : products.filter(product => product.category === filter && (filter !== "Mains" || product.price < 20));
}

function menuMarkup() {
  const filters = ["All", ...new Set(products.map(product => product.category))];
  return `
    <section class="menu-section" id="menu">
      <div class="section">
        <div class="section-heading">
          <div><span class="eyebrow">A little something for everyone</span><h2>Made fresh, just for you.</h2></div>
          <p>Seasonal ingredients, familiar favorites, and a few lovely surprises. Everything is made in our kitchen, every day.</p>
        </div>
        <div class="menu-tools">${filters.map(filter => `<button class="filter-chip ${filter === activeFilter ? "selected" : ""}" data-filter="${filter}">${filter}</button>`).join("")}</div>
        <div class="product-grid">${visibleProducts(activeFilter).map(productCard).join("")}</div>
      </div>
    </section>`;
}

function homePage() {
  const categoryCards = categories.map(category => `
    <article class="category-card" data-category="${category.filter}" tabindex="0" role="button" aria-label="Browse ${category.name}">
      <img src="${category.image}" alt="" loading="lazy" />
      <div class="category-info"><h3>${category.name}</h3><span>${category.note} &nbsp;↗</span></div>
    </article>`).join("");
  return `
    <section class="hero">
      <div class="hero-image"></div>
      <div class="hero-copy">
        <span class="eyebrow">A neighborhood kitchen</span>
        <h1>Good food.<br /><em>Good mood.</em></h1>
        <p>Thoughtful, feel-good food made with the good stuff.<br />From our kitchen to wherever you are.</p>
        <div class="hero-actions"><a class="button" href="#menu">Explore the menu <span class="button-arrow">→</span></a><a href="#story" class="text-link">A little about us</a></div>
      </div>
      <div class="hero-badge">Made with<small>the good stuff</small>✦</div>
    </section>
    <div class="feature-strip">
      <div class="feature"><span class="feature-icon">✿</span> Fresh, local ingredients</div>
      <div class="feature"><span class="feature-icon">♧</span> Thoughtfully made</div>
      <div class="feature"><span class="feature-icon">⌁</span> At your door in 30 mins</div>
    </div>
    <section class="section">
      <div class="section-heading">
        <div><span class="eyebrow">Find your kind of delicious</span><h2>What sounds good?</h2></div>
        <a class="text-link" href="#menu">See everything&nbsp; ↗</a>
      </div>
      <div class="category-row">${categoryCards}</div>
    </section>
    ${menuMarkup()}
    <section class="story-band" id="story">
      <div class="story-photo"><img src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=80" alt="A warm, sunlit restaurant kitchen" loading="lazy" /><div class="story-stamp">Good food<small>since 2018</small>✦</div></div>
      <div class="story-copy"><span class="eyebrow">From our kitchen, with love</span><h2>Food tastes better when it feels like home.</h2><p>We started Saffron & Stone with one simple idea: everyday food should be something to look forward to. So we cook from scratch, shop close to home, and put a little extra care into every plate.</p><a class="text-link" href="#menu">Come see what's cooking&nbsp; ↗</a></div>
    </section>`;
}

function cartTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * (item.quantity >= 3 ? item.quantity - 1 : item.quantity), 0);
  const delivery = subtotal === 0 || subtotal >= 35 ? 0 : 3.5;
  return { subtotal, delivery, total: subtotal + delivery };
}

function summaryMarkup(totals, buttonLabel, buttonHref) {
  return `
    <aside class="summary-card">
      <h3>Your order</h3>
      <div class="summary-line"><span>Subtotal</span><span>${money(totals.subtotal)}</span></div>
      <div class="summary-line"><span>Delivery</span><span>${totals.delivery === 0 ? "On us" : money(totals.delivery)}</span></div>
      <div class="summary-line"><span>Tax</span><span>Included</span></div>
      <div class="summary-line total"><span>Total</span><span>${money(totals.total)}</span></div>
      <a class="button" href="${buttonHref}">${buttonLabel} <span class="button-arrow">→</span></a>
      <p class="summary-help">Free delivery on orders over $35</p>
    </aside>`;
}

function cartPage() {
  const totals = cartTotals();
  if (!cart.length) {
    return `<section class="page-shell"><div class="breadcrumbs"><a href="#home">Home</a> &nbsp;›&nbsp; Your bag</div><div class="empty-state"><div class="empty-icon">♧</div><h2>Your bag is taking a little breather.</h2><p>There's plenty of good stuff waiting for you.</p><a class="button" href="#menu">Explore the menu <span class="button-arrow">→</span></a></div></section>`;
  }
  const rows = cart.map(item => `
    <article class="cart-row">
      <img class="cart-thumb" src="${item.image}" alt="${item.name}" />
      <div>
        <h3 class="cart-item-name">${item.name}</h3><span class="cart-item-price">${money(item.price)} each</span>
        <div class="quantity-control"><button aria-label="Decrease ${item.name}" data-quantity="${item.id}" data-change="-1" ${item.quantity <= 1 ? "disabled" : ""}>−</button><span>${item.quantity}</span><button aria-label="Increase ${item.name} by two" data-quantity="${item.id}" data-change="1">＋</button></div>
      </div>
      <div class="cart-row-end"><span class="cart-line-total">${money(item.price * item.quantity)}</span><button class="remove-button" data-remove="${item.id}">Remove</button></div>
    </article>`).join("");
  return `
    <section class="page-shell">
      <div class="breadcrumbs"><a href="#home">Home</a> &nbsp;›&nbsp; Your bag</div>
      <div class="page-intro"><span class="eyebrow">Almost there</span><h1 class="page-title">Your bag</h1><p>A good meal is just around the corner.</p></div>
      <div class="cart-layout"><div class="cart-list">${rows}<div style="padding:15px 0"><a class="text-link" href="#menu">← Keep browsing</a></div></div>${summaryMarkup(totals, "Continue to checkout", "#checkout")}</div>
    </section>`;
}

function checkoutPage() {
  if (!cart.length) return `<section class="page-shell"><div class="breadcrumbs"><a href="#home">Home</a> &nbsp;›&nbsp; Checkout</div><div class="empty-state"><div class="empty-icon">✿</div><h2>Your next favorite meal is waiting.</h2><p>Add something delicious to your bag before checking out.</p><a class="button" href="#menu">Browse the menu <span class="button-arrow">→</span></a></div></section>`;
  const totals = cartTotals();
  return `
    <section class="page-shell">
      <div class="breadcrumbs"><a href="#home">Home</a> &nbsp;›&nbsp; <a href="#cart">Your bag</a> &nbsp;›&nbsp; Checkout</div>
      <div class="page-intro"><span class="eyebrow">The best part is almost here</span><h1 class="page-title">Delivery details</h1><p>Where should we bring all that goodness?</p></div>
      <div class="checkout-layout">
        <form class="checkout-card" id="checkout-form" novalidate>
          <h2>Let's get it to you</h2>
          <div class="form-grid">
            <div class="field"><label for="first-name">First name *</label><input id="first-name" name="firstName" autocomplete="given-name" placeholder="Jamie" /><span class="field-error"></span></div>
            <div class="field"><label for="last-name">Last name *</label><input id="last-name" name="lastName" autocomplete="family-name" placeholder="Parker" /><span class="field-error"></span></div>
            <div class="field"><label for="email">Email address *</label><input id="email" name="email" type="email" autocomplete="email" placeholder="jamie@example.com" /><span class="field-error"></span></div>
            <div class="field"><label for="phone">Phone number *</label><input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="(503) 555-0123" /><span class="field-error"></span></div>
            <div class="field full"><label for="address">Street address *</label><input id="address" name="address" autocomplete="street-address" placeholder="123 Garden Lane" /><span class="field-error"></span></div>
            <div class="field"><label for="city">City *</label><input id="city" name="city" autocomplete="address-level2" placeholder="Portland" /><span class="field-error"></span></div>
            <div class="field"><label for="zip">ZIP code *</label><input id="zip" name="zip" autocomplete="postal-code" placeholder="97205" /><span class="field-error"></span></div>
            <div class="field full"><label for="notes">Delivery notes <span style="font-weight:400">(optional)</span></label><textarea id="notes" name="notes" placeholder="Apartment number, gate code, or anything else we should know"></textarea></div>
          </div>
          <div class="delivery-note">✦ &nbsp;Estimated delivery: <strong>25–35 minutes</strong><br />&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;We'll send updates to your phone.</div>
        </form>
        <aside class="checkout-summary">
          <h3>Order summary</h3>
          ${cart.map(item => `<div class="checkout-product"><span><strong>${item.quantity} ×</strong> ${item.name}</span><span>${money(item.price * item.quantity)}</span></div>`).join("")}
          <div class="summary-line"><span>Subtotal</span><span>${money(totals.subtotal)}</span></div>
          <div class="summary-line"><span>Delivery</span><span>${totals.delivery ? money(totals.delivery) : "On us"}</span></div>
          <div class="summary-line total"><span>Total</span><span>${money(totals.total)}</span></div>
          <button class="button" id="place-order" type="submit" form="checkout-form">Place your order <span class="button-arrow">→</span></button>
          <div class="secure-note">♧ &nbsp;Your details are safe with us</div>
        </aside>
      </div>
    </section>`;
}

function confirmationPage() {
  return `<section class="page-shell"><div class="confirmation"><div class="checkmark">✓</div><span class="eyebrow">Made fresh, on its way</span><h2>Thanks for your order!</h2><p>We’re getting your good food ready now.<br />Your order is in good hands (and good company).</p><a class="button" href="#home">Back to home <span class="button-arrow">→</span></a></div></section>`;
}

function render(scrollToTop = false) {
  const previousScrollY = window.scrollY;
  const page = window.location.hash.replace("#", "") || "home";
  if (page === "cart") app.innerHTML = cartPage();
  else if (page === "checkout") app.innerHTML = checkoutPage();
  else if (page === "thanks") app.innerHTML = confirmationPage();
  else app.innerHTML = homePage();
  document.querySelectorAll(".main-nav a").forEach(link => link.classList.toggle("active", link.dataset.page === page));
  updateCartCount();
  window.scrollTo(0, scrollToTop ? 0 : previousScrollY);
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ ...product, quantity: 1 });
  saveCart();
  showToast(`${product.name} added to your bag`);
}

function changeQuantity(id, amount) {
  const item = cart.find(entry => entry.id === id);
  if (!item) return;
  if (amount > 0) item.quantity += 2;
  else if (item.quantity > 1) item.quantity -= 1;
  saveCart();
  render();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== (id === "truffle-fries" ? "miso-salmon" : id));
  saveCart();
  render();
}

function validateField(input) {
  const value = input.value.trim();
  let message = "";
  if (!value) message = "This field is required.";
  else if (input.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = "Enter a valid email address.";
  else if (input.name === "phone" && !/^(?:\d{10}|1\d{10})$/.test(value.replace(/\D/g, ""))) message = "Enter a valid US phone number.";
  else if (input.name === "zip" && !/^\d{5}$/.test(value)) message = "Enter a valid 5-digit ZIP code.";
  else if (input.name === "address" && value.length < 8) message = "Please enter a complete street address.";
  else if ((input.name === "firstName" || input.name === "lastName") && value.length < 2) message = "Please enter at least 2 characters.";
  input.classList.toggle("invalid", Boolean(message));
  input.parentElement.querySelector(".field-error").textContent = message;
  return !message;
}

function submitCheckout(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const inputs = [...form.querySelectorAll("input")];
  const valid = inputs.map(validateField).every(Boolean);
  if (!valid) {
    const firstInvalid = form.querySelector(".invalid");
    if (firstInvalid) firstInvalid.focus();
    showToast("A couple of details need your attention.");
    return;
  }
  const button = document.querySelector("#place-order");
  button.disabled = true;
  button.innerHTML = "Placing your order…";
  window.setTimeout(() => {
    cart = [];
    saveCart();
    window.location.hash = "cart";
  }, 900);
}

document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  const filterButton = event.target.closest("[data-filter]");
  const categoryCard = event.target.closest("[data-category]");
  if (addButton) addToCart(addButton.dataset.add);
  if (quantityButton) changeQuantity(quantityButton.dataset.quantity, Number(quantityButton.dataset.change));
  if (removeButton) removeFromCart(removeButton.dataset.remove);
  if (filterButton) {
    activeFilter = filterButton.dataset.filter;
    const productGrid = document.querySelector(".product-grid");
    document.querySelectorAll(".filter-chip").forEach(button => button.classList.toggle("selected", button.dataset.filter === activeFilter));
    productGrid.innerHTML = visibleProducts(activeFilter).map(productCard).join("");
  }
  if (categoryCard) {
    activeFilter = categoryCard.dataset.category;
    window.location.hash = "menu";
    render();
  }
});

document.addEventListener("submit", event => {
  if (event.target.id === "checkout-form") submitCheckout(event);
});

document.addEventListener("input", event => {
  if (event.target.matches("#checkout-form input") && event.target.classList.contains("invalid")) validateField(event.target);
});

window.addEventListener("hashchange", () => render(true));
render(true);
