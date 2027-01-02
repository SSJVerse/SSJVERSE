"use strict";
function renderSSJLocations(config) {
  const container = document.getElementById("eventLocations");
  const list = document.getElementById("eventLocationList");
  if (!container || !list) return;
  container.hidden = true;
  list.replaceChildren();
  if (!config || config.enabled !== true || !Array.isArray(config.venues)) return;
  const clean = (value, max) => typeof value === "string" && value.trim() && value.trim().length <= max ? value.trim() : "";
  function element(tag, text, cls) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  }
  function googleLink(type, query, placeId) {
    const url = new URL(type === "search" ? "https://www.google.com/maps/search/" : "https://www.google.com/maps/dir/");
    url.searchParams.set("api", "1");
    url.searchParams.set(type === "search" ? "query" : "destination", query);
    if (placeId) url.searchParams.set(type === "search" ? "query_place_id" : "destination_place_id", placeId);
    return url.toString();
  }
  for (const venueConfig of config.venues.slice(0, 20)) {
    if (!venueConfig || venueConfig.enabled !== true) continue;
    const event = clean(venueConfig.event, 120);
    const status = clean(venueConfig.status, 80);
    const venue = clean(venueConfig.venue, 150);
    const address = clean(venueConfig.address, 300);
    const placeId = clean(venueConfig.placeId, 160);
    const date = clean(venueConfig.date, 100);
    if(venueConfig.upcoming === true && !date) continue;
    if (!event || !status || !venue || !address || (placeId && !/^[A-Za-z0-9_-]+$/.test(placeId))) continue;
    const article = element("article", "", "location-card");
    article.append(element("p", status, "location-status"), element("h4", event), element("p", venue, "location-venue"), element("p", address, "location-address"));
    if(date)article.append(element("p",date,"location-venue"));
    const actions = element("div", "", "location-actions");
    const query = venue + ", " + address;
    for (const [type, label] of [["search", "View on Maps ↗"], ["directions", "Get directions ↗"]]) {
      const link = element("a", label, "btn light location-link");
      link.href = googleLink(type, query, placeId);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      actions.append(link);
    }
    const mapURL=googleLink("search",query,placeId);
    const shareText=[event,date,venue,address,mapURL].filter(Boolean).join("\n");
    const wa=element("a","Share on WhatsApp ↗","btn light location-link");
    wa.href="https://wa.me/?text="+encodeURIComponent(shareText);wa.target="_blank";wa.rel="noopener noreferrer";
    const email=element("a","Share by email ↗","btn light location-link");
    email.href="mailto:?subject="+encodeURIComponent(event)+"&body="+encodeURIComponent(shareText);
    actions.append(wa,email);
    article.append(actions);
    list.append(article);
  }
  container.hidden = list.childElementCount === 0;
}

(async () => {
  try {
    const result = await fetch("locations.json", {cache: "no-store", credentials: "same-origin"});
    if (result.ok) renderSSJLocations(await result.json());
  } catch {
    // Missing or invalid configuration leaves the location section hidden.
  }
})();
