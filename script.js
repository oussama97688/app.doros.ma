
const whatsappNumber = "212776414023";

// الأسعار نموذجية، راجع الأثمنة قبل تفعيل استقبال الطلبات.
const products = [
  { id: "50", name: "50 Diamonds", price: 7 },
  { id: "100", name: "100 Diamonds", price: 14 },
  { id: "210", name: "210 Diamonds", price: 28 },
  { id: "530", name: "530 Diamonds", price: 70 },
  { id: "1080", name: "1080 Diamonds", price: 140 },
  { id: "2200", name: "2200 Diamonds", price: 280 }
];

const productsContainer = document.getElementById("products");
const productSelect = document.getElementById("selectedProduct");

// عرض بطاقات الجواهر
products.forEach(product => {
  const card = document.createElement("div");
  card.className = "product-card";

  card.innerHTML = `
    <div class="diamond">💎</div>
    <h3>${product.name}</h3>
    <p>شحن جواهر Free Fire</p>
    <div class="price">${product.price} <small>DH</small></div>
    <button class="main-btn full-btn" type="button"
      data-product="${product.id}">
      اختر الباقة
    </button>
  `;

  productsContainer.appendChild(card);

  const option = document.createElement("option");
  option.value = product.id;
  option.textContent = `${product.name} - ${product.price} DH`;
  productSelect.appendChild(option);
});

// اختيار الباقة من البطاقة
productsContainer.addEventListener("click", event => {
  const button = event.target.closest("[data-product]");
  if (!button) return;

  productSelect.value = button.dataset.product;
  document.getElementById("order").scrollIntoView({
    behavior: "smooth"
  });
});

// إنشاء رابط WhatsApp
function sendWhatsApp(message) {
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

// إرسال طلب الجواهر
document.getElementById("orderForm").addEventListener("submit", event => {
  event.preventDefault();

  const product = products.find(p => p.id === productSelect.value);
  const playerId = document.getElementById("playerId").value.trim();
  const playerName = document.getElementById("playerName").value.trim();
  const payment = document.getElementById("payment").value;
  const note = document.getElementById("orderNote").value.trim();

  if (!product || !playerId || !payment) {
    alert("المرجو إدخال المعلومات المطلوبة.");
    return;
  }

  const message = `
🔥 SIMO SHOP - طلب جواهر جديد

💎 الباقة: ${product.name}
💰 الثمن: ${product.price} DH

🆔 Player ID: ${playerId}
👤 اسم اللاعب: ${playerName || "غير محدد"}

💳 طريقة الأداء: ${payment}
📝 ملاحظة: ${note || "لا توجد"}

أريد تأكيد طلبي.
  `;

  sendWhatsApp(message);
});

// التواصل لشراء حساب
function contactAccount(type) {
  if (type === "buy") {
    sendWhatsApp("السلام عليكم SIMO SHOP، بغيت نشري حساب Free Fire. شنو الحسابات المتوفرة والأثمنة؟");
  }
}

// إظهار نموذج بيع الحساب
function showSellForm() {
  const form = document.getElementById("sellForm");
  form.classList.remove("hidden");
  form.scrollIntoView({ behavior: "smooth", block: "center" });
}

// إرسال عرض بيع حساب
document.getElementById("sellForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("accountName").value.trim();
  const price = document.getElementById("accountPrice").value;
  const details = document.getElementById("accountDetails").value.trim();

  if (!name || !price || Number(price) <= 0) {
    alert("المرجو إدخال وصف الحساب والثمن بشكل صحيح.");
    return;
  }

  const message = `
🔥 SIMO SHOP - عرض حساب للبيع

🎮 وصف الحساب: ${name}
💰 الثمن المطلوب: ${price} DH
📝 التفاصيل: ${details || "لا توجد"}

أريد عرض حسابي للبيع.
  `;

  sendWhatsApp(message);
});
