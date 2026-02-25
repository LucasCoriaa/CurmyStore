// ============================================================
//  app.js — FútbolStore
//  Toda la lógica de la tienda: productos, carrito, filtros
// ============================================================


// ─────────────────────────────────────────────
// 1. DATOS — Catálogo de productos
//
//    Cada producto tiene:
//    - sizes: array de tallas disponibles
//    - soldOut: true = producto sin stock (muestra cartel)
//    - outOfStock: array de tallas agotadas (se tachan)
//
//    Categorías: "camisetas" | "shorts" | "streetwear"
// ─────────────────────────────────────────────
const products = [

  // ── CAMISETAS DE FÚTBOL ──
  {
    id: 1, name: "Camiseta Barcelona Negra", cat: "camisetas", price: 50000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    soldOut: true,          // Sin stock total
    outOfStock: [],
    img: "img/camiseta-barsa-negra.jpeg"
  },
  {
    id: 2, name: "Camiseta Barcelona", cat: "camisetas", price: 50000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    soldOut: true,
    outOfStock: [],
    img: "img/camiseta-barsa.jpeg"
  },
  {
    id: 3, name: "Camiseta Boca Juniors", cat: "camisetas", price: 50000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    soldOut: true,
    outOfStock: [],
    img: "img/camiseta-boca.jpeg"
  },
  {
    id: 4, name: "Camiseta Chelsea", cat: "camisetas", price: 50000,
    sizes: ["S", "M", "L", "XL"],
    soldOut: true,
    outOfStock: [],
    img: "img/camiseta-chelsea.jpeg"
  },
  {
    id: 5, name: "Camiseta Inter", cat: "camisetas", price: 50000,
    sizes: ["S", "M", "L", "XL"],
    soldOut: true,
    outOfStock: [],
    img: "img/camiseta-inter.jpeg"
  },

  // ── SHORTS DE FÚTBOL ──
  {
    id: 6, name: "Short Barcelona Negro", cat: "shorts", price: 40000,
    sizes: ["S", "M", "L", "XL"],
    soldOut: false,
    outOfStock: ["S", "M", "L"],      // Solo la talla S agotada
    img: "img/short-barsa.jpeg"
  },
  {
    id: 7, name: "Short Boca Juniors", cat: "shorts", price: 40000,
    sizes: ["S", "M", "L", "XL"],
    soldOut: true,
    outOfStock: [],
    img: "img/short-boca.jpeg"
  },
  {
    id: 8, name: "Short Inter", cat: "shorts", price: 40000,
    sizes: ["S", "M", "L", "XL"],
    soldOut: true,
    outOfStock: [],
    img: "img/short-inter.jpeg"
  },
  {
    id: 9, name: "Short Chelsea ", cat: "shorts", price: 40000,
    sizes: ["S", "M", "L", "XL"],
    soldOut: false,
    outOfStock: ["S","L"],
    img: "img/short5-chelsea.jpeg"
  },

  // ── STREETWEAR ──
  {
    id: 10, name: "Short Celtics ", cat: "streetwear", price: 50000,
    sizes: ["S", "M", "L", "XL"],
    soldOut: true,
    outOfStock: [],
    img: "img/celtics.jpeg"
  },
  {
    id: 11, name: "Short Chicago Bulls ", cat: "streetwear", price: 50000,
    sizes: ["S", "M", "L", "XL"],
    soldOut: true,
    outOfStock: [],
    img: "img/chicago.jpeg"
  },
  {
    id: 12, name: "Short Corteiz Azul", cat: "streetwear", price: 60000,
    sizes: ["S", "M", "L", "XL"],
    soldOut: true,
    outOfStock: [],
    img: "img/corteiz-azul.jpeg"
  },
  {
    id: 13, name: "Short Corteiz Ceniza", cat: "streetwear", price: 60000,
    sizes: ["S", "M", "L", "XL"],
    soldOut: true,
    outOfStock: [],
    img: "img/corteiz-ceniza.jpeg"
  },
  {
    id: 14, name: "Short Corteiz Gris", cat: "streetwear", price: 50000,
    sizes: ["S", "M", "L", "XL"],
    soldOut: true,
    outOfStock: [],
    img: "img/corteiz-gris.jpeg"
  },
  {
    id: 15, name: "Short Corteiz Negro", cat: "streetwear", price: 50000,
    sizes: ["S", "M", "L", "XL"],
    soldOut: true,
    outOfStock: [],
    img: "img/corteiz-negro.jpeg"
  },
  {
    id: 16, name: "Short Essentials Gris", cat: "streetwear", price: 50000,
    sizes: ["S", "M", "L", "XL"],
    soldOut: true,
    outOfStock: [],
    img: "img/essentials-gris.jpeg"
  },
  {
    id: 17, name: "Short Essentials Negro", cat: "streetwear", price: 50000,
    sizes: ["S", "M", "L", "XL"],
    soldOut: true,
    outOfStock: [],
    img: "img/essentials-negro.jpeg"
  },
  {
    id: 18, name: "Short NBA Blanc Nike", cat: "streetwear", price: 50000,
    sizes: ["S", "M", "L", "XL"],
    soldOut: true,
    outOfStock: [],
    img: "img/nba-blanco.jpeg"
  },
  {
    id: 19, name: "Short NBA Negro Nike ", cat: "streetwear", price: 50000,
    sizes: ["S", "M", "L", "XL"],
    soldOut: false,
    outOfStock: ["S", "M","L"],
    img: "img/nba-negro.jpeg"
  },
  {
    id: 20, name: "Short Nike Azul", cat: "streetwear", price: 40000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    soldOut: true,
    outOfStock: [],
    img: "img/nike-azul.jpeg"
  },
];


// ─────────────────────────────────────────────
// 2. ESTADO DE LA APP
// ─────────────────────────────────────────────
let cart = [];
let selectedSizes = {};


// ─────────────────────────────────────────────
// 3. REFERENCIAS AL DOM
// ─────────────────────────────────────────────
const productsGrid = document.getElementById("productsGrid");
const cartPanel    = document.getElementById("cartPanel");
const cartItemsEl  = document.getElementById("cartItems");
const cartCount    = document.getElementById("cartCount");
const cartTotal    = document.getElementById("cartTotal");
const emptyMsg     = document.getElementById("emptyMsg");
const cartFooter   = document.getElementById("cartFooter");
const cartToggle   = document.getElementById("cartToggle");
const cartClose    = document.getElementById("cartClose");
const checkoutBtn  = document.getElementById("checkoutBtn");
const filtersEl    = document.getElementById("filters");
const toastEl      = document.getElementById("toast");


// ─────────────────────────────────────────────
// 4. RENDERIZAR PRODUCTOS
// ─────────────────────────────────────────────
function renderProducts() {
  productsGrid.innerHTML = "";

  const catNames = {
    camisetas:  "Camiseta",
    shorts:     "Short Fútbol",
    streetwear: "Streetwear"
  };

  products.forEach(function(product) {
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.dataset.cat = product.cat;

    // Si está agotado completamente, agregamos clase visual
    if (product.soldOut) {
      card.classList.add("sold-out");
    }

    const badgeClass = product.cat === "streetwear" ? "cat-badge streetwear" : "cat-badge";

    // Generamos botones de talla
    // Si la talla está en outOfStock, le ponemos clase "out" (tachada y deshabilitada)
    const sizeBtns = product.sizes.map(function(size) {
      const isOut = product.outOfStock.includes(size);
      return `<button class="size-btn ${isOut ? "out" : ""}" data-size="${size}" ${isOut ? "disabled" : ""}>${size}</button>`;
    }).join("");

    // HTML de la tarjeta
    card.innerHTML = `
      <div class="product-img-wrap">
        <img src="${product.img}" alt="${product.name}" loading="lazy" />
        <span class="${badgeClass}">${catNames[product.cat]}</span>
        ${product.soldOut ? '<div class="sold-out-overlay"><span>Sin Stock</span></div>' : ""}
      </div>
      <div class="product-info">
        <p class="product-name">${product.name}</p>
        <p class="product-price">${product.soldOut ? '<span class="no-stock-price">Sin disponibilidad</span>' : "$" + product.price.toFixed(2)}</p>
        ${!product.soldOut ? `<p class="size-label">Talla</p><div class="sizes">${sizeBtns}</div>` : ""}
        <button class="add-btn" ${product.soldOut ? "disabled" : ""}>
          ${product.soldOut ? "Sin Stock" : "+ Agregar al carrito"}
        </button>
      </div>
    `;

    // Solo agregamos eventos si hay stock
    if (!product.soldOut) {

      // Seleccionar talla (solo las disponibles)
      card.querySelectorAll(".size-btn:not(.out)").forEach(function(btn) {
        btn.addEventListener("click", function() {
          card.querySelectorAll(".size-btn").forEach(function(b) {
            b.classList.remove("selected");
          });
          btn.classList.add("selected");
          selectedSizes[product.id] = btn.dataset.size;
        });
      });

      // Agregar al carrito
      card.querySelector(".add-btn").addEventListener("click", function() {
        if (!selectedSizes[product.id]) {
          showToast();
          return;
        }
        addToCart(product.id);
      });
    }

    productsGrid.appendChild(card);
  });
}


// ─────────────────────────────────────────────
// 5. FILTROS DE CATEGORÍA
// ─────────────────────────────────────────────
filtersEl.addEventListener("click", function(e) {
  if (!e.target.classList.contains("filter-btn")) return;

  filtersEl.querySelectorAll(".filter-btn").forEach(function(b) {
    b.classList.remove("active");
  });
  e.target.classList.add("active");

  const cat = e.target.dataset.cat;

  productsGrid.querySelectorAll(".product-card").forEach(function(card) {
    const esDiferente = cat !== "todos" && card.dataset.cat !== cat;
    card.classList.toggle("hidden", esDiferente);
  });
});


// ─────────────────────────────────────────────
// 6. AGREGAR AL CARRITO
// ─────────────────────────────────────────────
function addToCart(productId) {
  const size    = selectedSizes[productId];
  const cartKey = productId + "-" + size;

  const existing = cart.find(function(item) {
    return item.cartKey === cartKey;
  });

  if (existing) {
    existing.quantity += 1;
  } else {
    const product = products.find(function(p) { return p.id === productId; });
    cart.push({
      ...product,
      size:     size,
      cartKey:  cartKey,
      quantity: 1
    });
  }

  renderCart();
  animateBadge();
}


// ─────────────────────────────────────────────
// 7. CAMBIAR CANTIDAD
// ─────────────────────────────────────────────
function changeQuantity(cartKey, delta) {
  const item = cart.find(function(i) { return i.cartKey === cartKey; });
  if (!item) return;

  item.quantity += delta;

  if (item.quantity <= 0) {
    cart = cart.filter(function(i) { return i.cartKey !== cartKey; });
  }

  renderCart();
}


// ─────────────────────────────────────────────
// 8. RENDERIZAR CARRITO
// ─────────────────────────────────────────────
function renderCart() {
  cartItemsEl.innerHTML = "";

  if (cart.length === 0) {
    emptyMsg.style.display   = "block";
    cartFooter.style.display = "none";
    cartCount.textContent    = "0";
    cartTotal.textContent    = "$0.00";
    return;
  }

  emptyMsg.style.display   = "none";
  cartFooter.style.display = "flex";

  cart.forEach(function(item) {
    const li = document.createElement("li");
    li.classList.add("cart-item");

    li.innerHTML = `
      <img class="cart-item-img" src="${item.img}" alt="${item.name}" />
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-size">Talla: ${item.size}</p>
        <p class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</p>
      </div>
      <div class="quantity-controls">
        <button class="qty-btn minus">−</button>
        <span class="qty-number">${item.quantity}</span>
        <button class="qty-btn plus">+</button>
      </div>
    `;

    li.querySelector(".minus").addEventListener("click", function() {
      changeQuantity(item.cartKey, -1);
    });
    li.querySelector(".plus").addEventListener("click", function() {
      changeQuantity(item.cartKey, +1);
    });

    cartItemsEl.appendChild(li);
  });

  const total = cart.reduce(function(acc, item) {
    return acc + item.price * item.quantity;
  }, 0);
  cartTotal.textContent = "$" + total.toFixed(2);

  const totalUnidades = cart.reduce(function(acc, item) {
    return acc + item.quantity;
  }, 0);
  cartCount.textContent = totalUnidades;
}


// ─────────────────────────────────────────────
// 9. ABRIR Y CERRAR CARRITO
// ─────────────────────────────────────────────
cartToggle.addEventListener("click", function() {
  cartPanel.classList.add("open");
});

cartClose.addEventListener("click", function() {
  cartPanel.classList.remove("open");
});


// ─────────────────────────────────────────────
// 10. BOTÓN COMPRAR
// ─────────────────────────────────────────────
checkoutBtn.addEventListener("click", function() {
  if (cart.length === 0) return;
  alert("¡Gracias por tu compra! ⚽🎉\nEn una app real, aquí iría el sistema de pago.");
  cart = [];
  selectedSizes = {};
  renderCart();
  cartPanel.classList.remove("open");
});


// ─────────────────────────────────────────────
// 11. UTILIDADES
// ─────────────────────────────────────────────
function animateBadge() {
  cartCount.classList.remove("pop");
  void cartCount.offsetWidth;
  cartCount.classList.add("pop");
}

let toastTimer;
function showToast() {
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function() {
    toastEl.classList.remove("show");
  }, 2500);
}


// ─────────────────────────────────────────────
// 12. ARRANQUE
// ─────────────────────────────────────────────
renderProducts();
renderCart();