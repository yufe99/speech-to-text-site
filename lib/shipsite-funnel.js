// The selling funnel's one delegate (lib/shipsite-funnel.d.ts names it): reports paywall_shown and cta_click from
// the data-shipsite-paywall / data-shipsite-cta marks; the first install on a page wins. A page whose selling marks
// never render reports nothing, which is the correct reading of a free-first launch.
const MARKS = ["data-shipsite-moment", "data-shipsite-offer", "data-product"];

function propsFrom(el) {
  const props = {};
  for (const name of MARKS) {
    const value = el.getAttribute(name);
    if (value) props[name.slice(5)] = value;
  }
  return props;
}

export function installShipsiteFunnel(track) {
  const w = typeof window === "undefined" ? null : window;
  if (!w || w.__shipsiteFunnelInstalled) return;
  w.__shipsiteFunnelInstalled = true;

  // paywall_shown: a paywall card that scrolls (or is inserted) into view, once per card.
  if (typeof IntersectionObserver === "function") {
    const shown = new WeakSet();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || shown.has(entry.target)) continue;
        shown.add(entry.target);
        observer.unobserve(entry.target);
        track("paywall_shown", propsFrom(entry.target));
      }
    }, { threshold: 0.25 });
    const observeAll = (root) => {
      if (root.nodeType === 1 && root.matches && root.matches("[data-shipsite-paywall]")) observer.observe(root);
      if (typeof root.querySelectorAll === "function") {
        for (const el of root.querySelectorAll("[data-shipsite-paywall]")) observer.observe(el);
      }
    };
    observeAll(document);
    new MutationObserver((changes) => {
      for (const change of changes) {
        for (const node of change.addedNodes) observeAll(node);
      }
    }).observe(document.documentElement, { subtree: true, childList: true });
  }

  // cta_click: a press on anything the selling contract marked as a call to action.
  document.addEventListener("click", (event) => {
    const control = event.target instanceof Element ? event.target.closest("[data-shipsite-cta]") : null;
    if (!control) return;
    track("cta_click", propsFrom(control));
  }, true);
}
