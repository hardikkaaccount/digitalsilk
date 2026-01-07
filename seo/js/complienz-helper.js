/**
 * Event delegation helper
 */
function addEvent(event, selector, callback) {
  document.addEventListener(event, (e) => {
    if (e.target.closest(selector)) callback(e);
  });
}

/**
 * CRUCIAL: clicking ".cmplz-show-banner" opens Manage Consent
 * (kept exactly as in your original logic)
 */
addEvent("click", ".cmplz-show-banner", function () {
  document
    .querySelectorAll(".cmplz-manage-consent")
    .forEach((el) => el.click());
});

(function () {
  "use strict";

  const MENU_SEL = ".cmplz-show-banner";

  const has = (c) => document.body.classList.contains(c);
  const isEU = () => has("cmplz-eu");
  const isUS = () => has("cmplz-us");
  // Add this class server-side for CA (as discussed)
  const isCA = () => has("user-from-california");
  const isMK = () => has("user-from-mk");
  const isUA = () => has("user-from-ua");

  const toggleMenu = (visible) => {
    document.querySelectorAll(MENU_SEL).forEach((el) => {
      const parent = el.closest(".privacy-button") || el.parentElement;
      const shouldHide = !visible;
      // Avoid redundant writes
      if (el.hidden !== shouldHide) el.hidden = shouldHide;
      if (parent && parent.hidden !== shouldHide) parent.hidden = shouldHide;
    });
  };

  let rafId = null;
  const scheduleEvaluate = (cb) => {
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      rafId = null;
      cb();
    });
  };

  const evaluate = () => {
    // EU — show Manage (3 options + manage)
    if (isEU()) {
      toggleMenu(true);
      return;
    }
    // California — accept-only banner handled by Complianz; hide Manage
    if (isUS() && isCA()) {
      toggleMenu(false);
      return;
    }

    if (isMK()) {
      toggleMenu(false);
      return;
    }

    if (isUA()) {
      toggleMenu(false);
      return;
    }
    // Others — no popup, no manage
    toggleMenu(false);
  };

  // Init
  const onReady = () => {
    toggleMenu(false);
    evaluate();
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", onReady, { once: true });
  } else {
    onReady();
  }

  // Observe ONLY body class changes; disconnect once region known
  const observer = new MutationObserver(() => {
    scheduleEvaluate(() => {
      evaluate();
      // Region classes stabilize quickly; stop observing to prevent leaks
      if (isEU() || isUS()) observer.disconnect();
    });
  });
  observer.observe(document.body, {
    attributes: true,
    attributeFilter: ["class"],
  });

  // Cleanup on unload
  window.addEventListener("beforeunload", () => observer.disconnect(), {
    once: true,
  });
})();
