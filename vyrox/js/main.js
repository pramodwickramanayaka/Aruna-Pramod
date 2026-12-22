// The page works without this file. It adds the data estimate, the app tour and a better first button.
const byId = (id) => document.getElementById(id);

// Data estimate: typical bitrates in kbit/s
function estimate() {
  const video = Number(document.querySelector("[name=q]:checked").value), sound = video ? 128 : 192, minutes = Number(byId("length").value);
  const mb = (rate) => rate * 60 * minutes / 8 / 1000;
  const text = (n) => n >= 1000 ? (n / 1000).toFixed(1) + " GB" : Math.round(n) + " MB";
  const biggest = 4000;
  byId("bar-v").style.transform = `scaleX(${video / biggest})`;
  byId("bar-a").style.transform = `scaleX(${sound / biggest})`;
  byId("size-v").textContent = video ? text(mb(video)) : "None";
  byId("size-a").textContent = text(mb(sound));
  byId("size-t").textContent = text(mb(video + sound));
  byId("minutes").textContent = minutes === 1 ? "1 minute" : `${minutes} minutes`;
}
document.querySelector(".meter").addEventListener("input", estimate);
estimate();

// App tour
const tabs = [...document.querySelectorAll("[role=tab]")];
function show(tab, focus) {
  for (const t of tabs) {
    t.setAttribute("aria-selected", t === tab);
    t.tabIndex = t === tab ? 0 : -1;
  }
  byId("screen").setAttribute("aria-labelledby", tab.id);
  byId("screen-image").src = `images/pc-${tab.id.slice(2)}-1920.webp`;
  byId("screen-image").alt = tab.dataset.alt;
  if (focus) tab.focus();
}
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => show(tab));
  tab.addEventListener("keydown", (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    show(tabs[(i + step + tabs.length) % tabs.length], true);
  });
});

// First button: the file that fits this device
const main = byId("main-download");
if (/Android/i.test(navigator.userAgent)) {
  main.textContent = "Get the Android beta";
  main.href = "#android";
} else if (/Windows/i.test(navigator.userAgent)) {
  main.textContent = "Download for Windows";
}
