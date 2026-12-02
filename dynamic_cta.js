/**
 * Dynamic Result-Driven CTA Engine (2026 CRO Standard — SP11 HomeMath US)
 * Personalizes inline Gumroad CTAs with live calculated numbers + "Type 0 for Free Lite"
 * + UTM tracking + GoatCounter event:true firing on click.
 */
(function () {
  "use strict";
  const UTM = "?utm_source=web&utm_medium=homemath&utm_campaign=sp11-result-cta";
  const RULES = [
    {
      slot: "mortgage",
      id: "mgTotalMo",
      evSlug: "gumroad-lite-mortgage",
      tpl: "Fit this {val}/mo PITI + PMI auto-drop in Google Sheets",
      sub: "Type 0 for Free Lite ($0) or $19 Full Wealth OS · Zero subscriptions — 50/30/20 budget & home equity tracker template.",
      btn: "Type 0 for Free Lite &rarr;",
      url: "https://897833387907.gumroad.com/l/us-personal-finance-wealth-os-2026" + UTM
    },
    {
      slot: "rentbuy",
      id: "rbWinnerHero",
      evSlug: "gumroad-lite-rentbuy",
      tpl: "Track {val} & compare 20 deals in Google Sheets",
      sub: "Type 0 for Free Lite ($0) or $24 Full Rental Property OS · Zero subscriptions — Schedule E, CapEx & BRRRR tracker.",
      btn: "Type 0 for Free Lite &rarr;",
      url: "https://897833387907.gumroad.com/l/us-rental-property-schedule-e-brrrr-os-2026" + UTM
    },
    {
      slot: "refi",
      id: "rfTotalSaved",
      evSlug: "gumroad-lite-refi",
      tpl: "Track your {val} refi & extra-principal payoff plan",
      sub: "Type 0 for Free Lite ($0) or $19 Full Wealth OS · Zero subscriptions — live debt payoff & net worth Google Sheet.",
      btn: "Type 0 for Free Lite &rarr;",
      url: "https://897833387907.gumroad.com/l/us-personal-finance-wealth-os-2026" + UTM
    }
  ];

  function trackCtaClick(rule, valText) {
    try {
      if (window.goatcounter && typeof window.goatcounter.count === "function") {
        window.goatcounter.count({
          path: "click/homemath/" + rule.evSlug,
          title: "HomeMath CTA " + rule.slot + " (" + valText + ")",
          event: true
        });
      }
    } catch (_) {}
  }

  function syncRule(rule) {
    const src = document.getElementById(rule.id);
    const box = document.querySelector('[data-result-cta="' + rule.slot + '"]');
    if (!src || !box) return;
    const raw = (src.textContent || "").trim();
    if (!raw) return;
    const headline = rule.tpl.replace("{val}", raw);
    if (box.dataset.lastDynamicHeadline === headline && box.querySelector('[data-sp11-cta-link="1"]')) return;
    box.dataset.lastDynamicHeadline = headline;
    box.innerHTML =
      '<div class="result-cta-copy">' +
        '<span class="result-cta-kicker">Optional Google Sheets Template</span>' +
        '<strong>' + headline + '</strong>' +
        '<span class="result-cta-sub">' + rule.sub + '</span>' +
      '</div>' +
      '<div class="result-cta-action">' +
        '<a class="btn btn-primary btn-sm" data-sp11-cta-link="1" href="' + rule.url + '" target="_blank" rel="noopener noreferrer">' + rule.btn + '</a>' +
      '</div>';

    const link = box.querySelector('[data-sp11-cta-link="1"]');
    if (link) {
      link.addEventListener("click", function () {
        trackCtaClick(rule, raw);
      });
    }
  }

  function syncAll() {
    RULES.forEach(syncRule);
  }

  function boot() {
    syncAll();
    const obs = new MutationObserver(syncAll);
    RULES.forEach(function (r) {
      const el = document.getElementById(r.id);
      if (el) obs.observe(el, { childList: true, characterData: true, subtree: true });
    });
    document.addEventListener("input", function () { setTimeout(syncAll, 20); });
    document.addEventListener("change", function () { setTimeout(syncAll, 20); });
    document.addEventListener("click", function () { setTimeout(syncAll, 40); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 50); });
  } else {
    setTimeout(boot, 50);
  }
})();
