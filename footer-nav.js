// Keep every group accessible without JavaScript. Only collapse on narrow screens.
const compactFooter = window.matchMedia("(max-width: 740px)");
function syncFooterGroups() {
  document.querySelectorAll(".gf-nav details").forEach(group => {
    group.open = !compactFooter.matches;
  });
}
syncFooterGroups();
compactFooter.addEventListener("change", syncFooterGroups);
