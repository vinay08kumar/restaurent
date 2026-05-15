let lastStatus = null;

function getOrder() {
  const orderId = localStorage.getItem("current_order_id");
  const orders = JSON.parse(localStorage.getItem("restaurant_orders")) || [];
  return orders.find(o => o.id === orderId);
}


function updateSteps(status) {

  status = status.toLowerCase();

  const steps = ["pending", "preparing", "ready", "completed"];

  let currentIndex = steps.indexOf(status);

  steps.forEach((step, index) => {
    const el = document.getElementById(`step-${step}`);
    if (!el) return;

    el.classList.remove("active");

    if (index <= currentIndex) {
      el.classList.add("active");
    }
  });

  // optional progress bar
  const progressPercent = ((currentIndex + 1) / steps.length) * 100;
  console.log("Progress:", progressPercent);
}
function getTimeEstimate(status) {
  switch (status) {
    case "pending": return "⏳ Waiting for chef...";
    case "accepted": return "👨‍🍳 Chef accepted your order";
    case "preparing": return "🔥 Cooking... ~15 mins";
    case "ready": return "🍽️ Ready to serve!";
    case "completed": return "✅ Delivered. Enjoy!";
    default: return "";
  }
}

function renderStatus() {

  const order = getOrder();
  if (!order) return;

  document.getElementById("orderId").innerText =
    "Order ID: " + order.id;

  document.getElementById("statusText").innerText =
    "Status: " + order.status;

  document.getElementById("timeEstimate").innerText =
    getTimeEstimate(order.status);

  document.getElementById("extraInfo").innerText =
    `Table: ${order.table || "Takeaway"} | Customer: ${order.customer?.name || "Guest"}`;

  updateSteps(order.status);

  // 🔊 SOUND NOTIFICATION
  if (lastStatus && lastStatus !== order.status) {
    new Audio("notify.mp3").play();
  }

  lastStatus = order.status;
}

// run first
renderStatus();

// auto update
setInterval(renderStatus, 3000);