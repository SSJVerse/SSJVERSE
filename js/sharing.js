"use strict";
(() => {
  const byId = (id) => document.getElementById(id);
  const website = "https://ssjverse.com/";
  const copy = byId("copyShareLink");
  const field = byId("shareLinkField");
  const status = byId("shareStatus");
  if (copy && field && status) {
    copy.hidden = false;
    copy.addEventListener("click", async () => {
      try {
        if (!navigator.clipboard) throw new Error("Clipboard unavailable");
        await navigator.clipboard.writeText(website);
        field.hidden = true;
        status.textContent = "Website link copied.";
      } catch {
        field.hidden = false;
        field.focus();
        field.select();
        status.textContent = "Select and copy the website link.";
      }
    });
  }

  const banner = byId("announcementBanner");
  const title = byId("announcementTitle");
  const message = byId("announcementMessage");
  const link = byId("announcementLink");
  if (!banner || !title || !message || !link) return;

  function safeLink(value) {
    if (typeof value !== "string") return null;
    const raw = value.trim();
    if (/^#[a-zA-Z][\w-]*$/.test(raw) && byId(raw.slice(1))) return {href: raw, external: false};
    try {
      const parsed = new URL(raw);
      if (parsed.protocol !== "https:" || parsed.username || parsed.password) return null;
      return {href: parsed.href, external: parsed.origin !== new URL(website).origin};
    } catch {
      return null;
    }
  }

  async function showAnnouncement() {
    try {
      const response = await fetch("announcements.json", {cache: "no-store", credentials: "same-origin"});
      if (!response.ok) return;
      const config = await response.json();
      if (!config || config.enabled !== true ||
          typeof config.title !== "string" || !config.title.trim() ||
          typeof config.message !== "string" || !config.message.trim()) return;
      title.textContent = config.title.trim();
      message.textContent = config.message.trim();
      const destination = safeLink(config.linkUrl);
      if (destination && typeof config.linkLabel === "string" && config.linkLabel.trim()) {
        link.textContent = config.linkLabel.trim();
        link.href = destination.href;
        if (destination.external) {
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        } else {
          link.removeAttribute("target");
          link.removeAttribute("rel");
        }
        link.hidden = false;
      }
      banner.hidden = false;
    } catch {
      // Keep the optional announcement hidden if configuration is unavailable.
    }
  }
  showAnnouncement();
})();
