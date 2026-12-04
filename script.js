
const prices = {
  "تطبيق الهاتف": 50,
  "المواقع الإلكترونية": 35,
  "تطبيق الألعاب": 100,
  "تطبيق المتاجر": 90
};

const service = document.getElementById("service");
const priceDisplay = document.getElementById("price");

function updatePrice() {
  const selected = service.value;
  priceDisplay.textContent = selected && prices[selected]
    ? prices[selected] + " DH"
    : "0 DH";
}

service.addEventListener("change", updatePrice);

function chooseService(name, price) {
  service.value = name;
  updatePrice();
  document.getElementById("order").scrollIntoView({
    behavior: "smooth"
  });
}

document.getElementById("orderForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const selected = service.value;
  const project = document.getElementById("projectName").value.trim();
  const details = document.getElementById("details").value.trim();
  const payment = document.querySelector('input[name="payment"]:checked');

  if (!payment) {
    alert("اختار طريقة الأداء!");
    return;
  }

  const price = prices[selected];

  if (!price) {
    alert("اختار خدمة صحيحة!");
    return;
  }

  const message = `
🔥 *طلب جديد من OUSSAMA CREAT*

👤 الاسم: ${name}
📞 الهاتف: ${phone}

🛠️ الخدمة: ${selected}
💰 الثمن المعلن: ${price} DH

🏷️ اسم المشروع: ${project || "غير محدد"}

📝 تفاصيل المشروع:
${details}

💳 طريقة الأداء: ${payment.value}

━━━━━━━━━━━━━━
❤️ شكراً على ثقتك في OUSSAMA CREAT
`;

  const number = "212779583670";
  const url = "https://wa.me/" + number +
    "?text=" + encodeURIComponent(message);

  window.open(url, "_blank");
});
