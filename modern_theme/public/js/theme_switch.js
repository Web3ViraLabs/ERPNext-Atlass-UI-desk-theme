function applyDeskThemeClass() {
  const deskThemeRaw = String(
    frappe?.boot?.desk_theme || frappe?.boot?.user?.desk_theme || frappe?.boot?.user?.theme || ""
  ).toLowerCase();

  const isAtlass = deskThemeRaw.includes("atlass");
  document.body.classList.toggle("atlass-ui", isAtlass);
}

function onReady(fn) {
  if (typeof window !== "undefined" && typeof window.frappe?.ready === "function") {
    window.frappe.ready(fn);
    return;
  }

  if (typeof window !== "undefined" && typeof window.jQuery === "function") {
    window.jQuery(fn);
    return;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", fn);
  } else {
    fn();
  }
}

function initAtlassThemeSwitch() {
  // Frappe boot info may not be ready at the time this script runs.
  let tries = 0;
  const maxTries = 60;

  const tick = () => {
    applyDeskThemeClass();

    // Keep retrying briefly until frappe.boot is ready
    if (!(window.frappe && window.frappe.boot) && tries++ < maxTries) {
      setTimeout(tick, 50);
    }
  };

  tick();

  // Re-apply after SPA navigation
  if (window.frappe?.router?.on) {
    window.frappe.router.on("change", () => applyDeskThemeClass());
  }

  // Re-apply after async redraws (only if jQuery exists)
  if (typeof window.jQuery === "function") {
    window.jQuery(document).on("ajaxComplete", () => applyDeskThemeClass());
  }
}

onReady(initAtlassThemeSwitch);
