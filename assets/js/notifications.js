/* Notification dropdown renderer. */
document.addEventListener("DOMContentLoaded", () => {
  const app = window.MarchieApp;
  const target = document.querySelector("[data-notification-list]");
  if (!app || !target) return;

  target.innerHTML = (app.data.notifications || []).map((item) => `
    <div class="c-notification-item ${item.unread ? "is-unread" : ""}">
      <span class="c-icon-btn bg-white"><i class="bi ${item.icon}"></i></span>
      <div>
        <div class="d-flex justify-content-between gap-2">
          <strong class="small">${item.title}</strong>
          ${item.unread ? '<span class="badge rounded-pill text-bg-danger">baru</span>' : ""}
        </div>
        <p class="small text-muted-soft mb-1">${item.body}</p>
        <span class="small text-muted-soft">${item.time}</span>
      </div>
    </div>`).join("");
});
