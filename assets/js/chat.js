/* =========================================================
   Marchie floating chat widget.
   Auto-mounts itself on every page that loads this file.
   Backend integration note: replace mock auto-reply with REST/WebSocket handler.
   ========================================================= */
(function () {
  document.addEventListener("DOMContentLoaded", initMarchieChat);

  function initMarchieChat() {
    const data = window.MarchieData || {};
    const config = data.chat || {};
    const assetPrefix = getAssetPrefix();
    const logoPath = config.logo ? resolveLogo(config.logo, assetPrefix) : `${assetPrefix}assets/img/icons/marchie.png`;

    let mount = document.querySelector("[data-chat-widget]");
    if (!mount) {
      mount = document.createElement("div");
      mount.className = "c-chat-widget-container";
      mount.setAttribute("data-chat-widget", "");
      document.body.appendChild(mount);
    }

    const initialMessages = config.messages || [
      { from: "agent", text: "Hi, selamat datang di Marchie. Ada yang bisa kami bantu?", time: "Baru saja" },
      { from: "agent", text: "Kamu bisa tanya ukuran, stok, promo, atau status pesanan di sini.", time: "Baru saja" }
    ];
    const quickReplies = config.quickReplies || ["Cek ukuran", "Tanya stok", "Info promo", "Status pesanan"];

    mount.innerHTML = `
      <aside class="c-chat-widget" data-component="chat-widget" aria-live="polite">
        <button class="c-chat-launcher" type="button" data-chat-toggle aria-expanded="false" aria-controls="marchieChatPanel">
          <span class="c-chat-launcher__pulse"></span>
          <i class="bi bi-chat-heart-fill" aria-hidden="true"></i>
          <span class="c-chat-launcher__label">Chat</span>
          <span class="c-icon-badge">1</span>
        </button>

        <section id="marchieChatPanel" class="c-chat-panel" data-chat-panel hidden>
          <header class="c-chat-header">
            <div class="d-flex align-items-center gap-2">
              <span class="c-brand__mark c-brand__mark--image c-chat-logo">
                <img class="c-brand__logo" src="${logoPath}" alt="Marchie logo">
              </span>
              <div>
                <strong>${escapeHtml(config.title || "Marchie Assistant")}</strong>
                <div class="small text-white-50"><span class="c-chat-status-dot"></span> ${escapeHtml(config.status || "Online - biasanya balas cepat")}</div>
              </div>
            </div>
            <button class="btn btn-sm btn-light rounded-circle" type="button" data-chat-close aria-label="Tutup chat"><i class="bi bi-x-lg"></i></button>
          </header>

          <div class="c-chat-body" data-chat-messages>
            ${initialMessages.map(renderMessage).join("")}
          </div>

          <div class="c-chat-quick-replies" aria-label="Quick replies">
            ${quickReplies.map((reply) => `<button class="btn btn-sm btn-outline-brand" type="button" data-chat-quick-reply="${escapeHtml(reply)}">${escapeHtml(reply)}</button>`).join("")}
          </div>

          <form class="c-chat-form" data-chat-form>
            <input class="form-control" type="text" placeholder="Tulis pesan..." aria-label="Tulis pesan" data-chat-input autocomplete="off">
            <button class="btn btn-brand" type="submit" aria-label="Kirim pesan"><i class="bi bi-send-fill"></i></button>
          </form>
        </section>
      </aside>`;

    const panel = mount.querySelector("[data-chat-panel]");
    const toggle = mount.querySelector("[data-chat-toggle]");
    const close = mount.querySelector("[data-chat-close]");
    const messages = mount.querySelector("[data-chat-messages]");
    const form = mount.querySelector("[data-chat-form]");
    const input = mount.querySelector("[data-chat-input]");

    const setOpen = (open) => {
      panel.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      mount.classList.toggle("is-open", open);
      if (open) {
        window.setTimeout(() => input?.focus(), 120);
        messages.scrollTop = messages.scrollHeight;
      }
    };

    const appendMessage = (message) => {
      messages.insertAdjacentHTML("beforeend", renderMessage(message));
      messages.scrollTop = messages.scrollHeight;
    };

    const submitMessage = (text) => {
      const clean = String(text || "").trim();
      if (!clean) return;
      appendMessage({ from: "user", text: clean, time: "Baru saja" });
      input.value = "";
      window.setTimeout(() => {
        appendMessage({ from: "agent", text: config.autoReply || "Terima kasih sudah menghubungi Marchie. Admin kami akan bantu cek detailnya ya.", time: "Baru saja" });
      }, 650);
    };

    toggle.addEventListener("click", () => setOpen(panel.hidden));
    close.addEventListener("click", () => setOpen(false));
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      submitMessage(input.value);
    });
    mount.addEventListener("click", (event) => {
      const quickReply = event.target.closest("[data-chat-quick-reply]");
      if (!quickReply) return;
      submitMessage(quickReply.dataset.chatQuickReply || quickReply.textContent || "");
    });
  }

  function getAssetPrefix() {
    return window.location.pathname.replace(/\\/g, "/").includes("/pages/") ? "../" : "";
  }

  function resolveLogo(path, assetPrefix) {
    if (/^(https?:|data:|\/)/.test(path)) return path;
    if (path.startsWith("../") || path.startsWith("assets/")) {
      return path.startsWith("assets/") ? `${assetPrefix}${path}` : path;
    }
    return `${assetPrefix}${path}`;
  }

  function renderMessage(message) {
    const isUser = message.from === "user";
    return `
      <div class="c-chat-message ${isUser ? "is-user" : "is-agent"}">
        <div class="c-chat-bubble">
          <p class="mb-1">${escapeHtml(message.text)}</p>
          <span>${escapeHtml(message.time || "")}</span>
        </div>
      </div>`;
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }
})();
