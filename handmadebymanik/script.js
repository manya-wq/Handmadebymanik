// Add your WhatsApp number with country code, no + sign or spaces.
const whatsappNumber = "918073482280";

const products = [
  {id:1,name:"Crochet Tulip",category:"Flower stick",price:99,image:"images/tulipstick.jpg"},
  {id:2,name:"Crochet Sunflower",category:"Flower stick",price:119,image:"images/sunflowerstick.jpg"},
  {id:3,name:"Crochet Rose",category:"Flower stick",price:119,image:"images/rosestick.jpg"},
  {id:4,name:"Crochet Daisy",category:"Flower stick",price:99,image:"images/daisystick.jpg"},
  {id:5,name:"Tulip Bouquet",category:"Bouquets",price:499,image:"images/tulip-bouquet.jpg"},
  {id:6,name:"Sunflower Bouquet",category:"Bouquets",price:599,image:"images/sunflower-bouquet.jpg"},
  {id:7,name:"Mixed Flower Bouquet",category:"Bouquets",price:699,image:"images/mixed-bouquet.jpg"},
  {id:8,name:"Heart Keychain",category:"Keychains",price:89,image:"images/heart-keychain.jpg"},
  {id:9,name:"Flower Keychain",category:"Keychains",price:69,image:"images/flower-keychain.jpg"},
  {id:10,name:"Alphabet Keychain",category:"Keychains",price:79,image:"images/alphabet-keychain.jpg"},
  {id:11,name:"Evil Eye Keychain",category:"Keychains",price:119,image:"images/evileye-keychain.jpg"},
  {id:12,name:"Crochet Cat Hat",category:"Hats",price:299,image:"images/cathat.jpg"},
  {id:13,name:"Crochet Spiderman Hat",category:"Hats",price:349,image:"images/SpidermanHat.jpg"},
  {id:14,name:"Crochet Beret Hat",category:"Hats",price:449,image:"images/BeretHat.jpg"},
  {id:15,name:"Crochet Tote Bag",category:"Bags",price:799,image:"images/tote-bag.jpg"},
  {id:16,name:"Mini Crochet Bag",category:"Bags",price:699,image:"images/mini-bag.jpg"},
  {id:17,name:"Crochet Sling Bag",category:"Bags",price:899,image:"images/sling-bag.jpg"},
  {id:18,name:"Crochet Scrunchie",category:"Accessories",price:99,image:"images/scrunchie.jpg"},
  {id:19,name:"Crochet Headband",category:"Accessories",price:199,image:"images/headband.jpg"},
  {id:20,name:"Crochet Hair Clip",category:"Accessories",price:49,image:"images/hair-clip.jpg"},
  {id:21,name:"Crochet Top",category:"Clothing",price:799,image:"images/crochet-top.jpg"},
  {id:22,name:"Crochet Cardigan",category:"Clothing",price:1499,image:"images/cardigan.jpg"},
  {id:23,name:"Crochet Shrug",category:"Clothing",price:1199,image:"images/shrug.jpg"},
  {id:24,name:"Crochet Coasters",category:"Home Decor",price:149,image:"images/coasters.jpg"},
  {id:25,name:"Crochet Cushion(one-side flower)",category:"Home Decor",price:499,image:"images/cushion.jpg"},
  {id:26,name:"Crochet Wall Hanging",category:"Home Decor",price:499,image:"images/wall-hanging.jpg"},
  {id:27,name:"Baby Crochet Booties",category:"Baby Items",price:299,image:"images/baby-booties.jpg"},
  {id:28,name:"Baby Blanket",category:"Baby Items",price:799,image:"images/baby-blanket.jpg"},
  {id:29,name:"Mini Flower Gift Box",category:"Gifts",price:349,image:"images/flower-gift-box.jpg"},
  {id:30,name:"Crochet cherry blossom wallet 🌸",category:"Bags",price:299,image:"images/wallet.jpg"}
];

const $ = (id) => document.getElementById(id);
const productGrid = $("productGrid");
const searchInput = $("searchInput");
const categoryFilter = $("categoryFilter");
const sortSelect = $("sortSelect");

let cart = [];
try {
  cart = JSON.parse(localStorage.getItem("handmadebymanikCart")) || [];
  if (!Array.isArray(cart)) cart = [];
} catch {
  cart = [];
}

function displayProducts() {
  const search = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  let filtered = products.filter(product =>
    (category === "All" || product.category === category) &&
    (product.name.toLowerCase().includes(search) ||
     product.category.toLowerCase().includes(search))
  );

  if (sortSelect.value === "low") filtered.sort((a,b) => a.price-b.price);
  if (sortSelect.value === "high") filtered.sort((a,b) => b.price-a.price);

  productGrid.replaceChildren();
  if (!filtered.length) {
    const message = document.createElement("p");
    message.className = "no-products";
    message.textContent = "No products found. Try another search.";
    productGrid.append(message);
    return;
  }

  filtered.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    const photoWrap = document.createElement("div");
    photoWrap.className = "product-image";
    const photo = document.createElement("img");
    photo.src = product.image;
    photo.alt = product.name;
    photo.loading = "lazy";
    photo.onerror = () => {
      photo.remove();
      photoWrap.textContent = "Photo coming soon ♡";
      photoWrap.classList.add("photo-placeholder");
    };
    photoWrap.append(photo);

    const info = document.createElement("div");
    info.className = "product-info";
    const name = document.createElement("h3");
    name.textContent = product.name;
    const cat = document.createElement("p");
    cat.className = "product-category";
    cat.textContent = product.category;
    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = `₹${product.price}`;
    const actions = document.createElement("div");
    actions.className = "product-actions";

    const add = document.createElement("button");
    add.className = "add-btn";
    add.textContent = "Add to Bag";
    add.addEventListener("click", () => addToCart(product.id));

    const order = document.createElement("button");
    order.className = "order-btn";
    order.textContent = "Order";
    order.addEventListener("click", () => orderProduct(product));

    actions.append(add, order);
    info.append(name, cat, price, actions);
    card.append(photoWrap, info);
    productGrid.append(card);
  });
}

function saveCart() {
  localStorage.setItem("handmadebymanikCart", JSON.stringify(cart));
  updateCart();
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({...product, quantity:1});
  saveCart();
}

function updateCart() {
  $("cartCount").textContent = cart.reduce((sum,item) => sum + item.quantity, 0);
  const container = $("cartItems");
  container.replaceChildren();
  let total = 0;

  if (!cart.length) {
    const empty = document.createElement("p");
    empty.textContent = "Your shopping bag is empty ♡";
    container.append(empty);
  }

  cart.forEach(item => {
    total += item.price * item.quantity;
    const row = document.createElement("div");
    row.className = "cart-item";
    const details = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = item.name;
    const subtotal = document.createElement("p");
    subtotal.textContent = `₹${item.price} × ${item.quantity} = ₹${item.price * item.quantity}`;
    details.append(title, subtotal);

    const controls = document.createElement("div");
    controls.className = "cart-item-controls";
    const minus = document.createElement("button");
    minus.textContent = "−";
    minus.setAttribute("aria-label", `Decrease ${item.name}`);
    minus.addEventListener("click", () => changeQuantity(item.id,-1));
    const quantity = document.createElement("span");
    quantity.textContent = item.quantity;
    const plus = document.createElement("button");
    plus.textContent = "+";
    plus.setAttribute("aria-label", `Increase ${item.name}`);
    plus.addEventListener("click", () => changeQuantity(item.id,1));
    const remove = document.createElement("button");
    remove.textContent = "×";
    remove.setAttribute("aria-label", `Remove ${item.name}`);
    remove.addEventListener("click", () => removeFromCart(item.id));
    controls.append(minus,quantity,plus,remove);
    row.append(details,controls);
    container.append(row);
  });
  $("cartTotal").textContent = total;
}

function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === id);
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter(product => product.id !== id);
  saveCart();
}
function removeFromCart(id) {
  cart = cart.filter(product => product.id !== id);
  saveCart();
}

function openWhatsApp(message) {
  if (whatsappNumber.includes("X") || !/^\d{10,15}$/.test(whatsappNumber)) {
    alert("Please add your WhatsApp number in script.js. Use country code and digits only.");
    return;
  }
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}
function orderProduct(product) {
  openWhatsApp(`Hello! I would like to order:\n${product.name}\nPrice: ₹${product.price}`);
}
$("checkoutButton").addEventListener("click", () => {
  if (!cart.length) {
    alert("Your shopping bag is empty!");
    return;
  }
  let message = "Hello! I would like to place an order:\n\n";
  let total = 0;
  cart.forEach(item => {
    message += `${item.name} × ${item.quantity} = ₹${item.price * item.quantity}\n`;
    total += item.price * item.quantity;
  });
  openWhatsApp(message + `\nTotal: ₹${total}\nPlease confirm availability.`);
});

searchInput.addEventListener("input", displayProducts);
categoryFilter.addEventListener("change", displayProducts);
sortSelect.addEventListener("change", displayProducts);

document.querySelectorAll(".collection-card").forEach(button => {
  button.addEventListener("click", () => {
    categoryFilter.value = button.dataset.category;
    displayProducts();
    $("shop").scrollIntoView({behavior:"smooth"});
  });
});

// Mobile menu
const navLinks = $("navLinks");
const menuButton = $("menuButton");
menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.innerHTML = isOpen
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("active");
  menuButton.setAttribute("aria-expanded","false");
  menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
}));

// Cart drawer
const cartOverlay = $("cartOverlay");
function openCart() {
  cartOverlay.classList.add("active");
  cartOverlay.setAttribute("aria-hidden","false");
}
function closeCart() {
  cartOverlay.classList.remove("active");
  cartOverlay.setAttribute("aria-hidden","true");
}
$("cartButton").addEventListener("click",openCart);
$("closeCart").addEventListener("click",closeCart);
cartOverlay.addEventListener("click",event => {
  if (event.target === cartOverlay) closeCart();
});
document.addEventListener("keydown",event => {
  if (event.key === "Escape") closeCart();
});

// Custom order form
$("customForm").addEventListener("submit",event => {
  event.preventDefault();
  const name = $("customerName").value.trim();
  const product = $("customProduct").value.trim();
  const colour = $("customColour").value.trim() || "Not specified";
  const budget = $("customBudget").value.trim() || "Not specified";
  const description = $("customDescription").value.trim() || "No extra details";
  const message = `Hello! I would like a custom crochet order.\n\nName: ${name}\nProduct: ${product}\nColour: ${colour}\nBudget: ${budget}\nDetails: ${description}`;
  openWhatsApp(message);
});

// Back-to-top arrow
const backToTop = $("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 300);
}, {passive:true});
backToTop.addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));

displayProducts();
updateCart();
//upload photo
function previewPhoto(event) {
    const file = event.target.files[0];
    const preview = document.getElementById("photoPreview");

    if (!file) {
        preview.src = "";
        preview.style.display = "none";
        return;
    }

    if (!file.type.startsWith("image/")) {
        alert("Please upload an image file.");
        event.target.value = "";
        preview.style.display = "none";
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert("Please upload an image smaller than 5 MB.");
        event.target.value = "";
        preview.style.display = "none";
        return;
    }

    preview.src = URL.createObjectURL(file);
    preview.style.display = "block";
}
