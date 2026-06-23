/* User dashboard widgets. */
document.addEventListener("DOMContentLoaded", () => {
  const app = window.MarchieApp;
  if (!app) return;

  const orderTable = document.querySelector("[data-order-table]");
  if (orderTable) {
    orderTable.innerHTML = (app.data.orders || []).map((order) => `
      <tr>
        <td><a class="link-brand" href="#">#${order.id}</a></td>
        <td>${order.date}</td>
        <td>${order.items}</td>
        <td>${app.formatCurrency(order.total)}</td>
        <td><span class="badge ${order.status === "Dikirim" ? "text-bg-info" : "text-bg-success"}">${order.status}</span></td>
      </tr>`).join("");
  }

  const dashboardNotifications = document.querySelector("[data-dashboard-notifications]");
  if (dashboardNotifications) {
    dashboardNotifications.innerHTML = (app.data.notifications || []).map((item) => `
      <div class="d-flex gap-3 py-3 border-bottom border-soft">
        <span class="c-icon-btn bg-primary-soft text-primary-brand"><i class="bi ${item.icon}"></i></span>
        <div><strong>${item.title}</strong><p class="small text-muted-soft mb-1">${item.body}</p><span class="small text-muted-soft">${item.time}</span></div>
      </div>`).join("");
  }
});
