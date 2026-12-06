"use strict";

const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
const navBreakpoint = matchMedia("(max-width: 800px)");

function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
  menu.querySelector(".menu-text").textContent = "メニュー";
  nav.classList.remove("is-open");
}

menu.addEventListener("click", () => {
  if (menu.getAttribute("aria-expanded") === "true") {
    closeMenu();
    return;
  }
  menu.setAttribute("aria-expanded", "true");
  menu.querySelector(".menu-text").textContent = "閉じる";
  nav.classList.add("is-open");
});
nav.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || menu.getAttribute("aria-expanded") !== "true") return;
  closeMenu();
  const destination = document.querySelector(link.hash);
  if (destination) {
    destination.tabIndex = -1;
    destination.focus({ preventScroll: true });
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    closeMenu();
    menu.focus();
  }
});
navBreakpoint.addEventListener("change", closeMenu);

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const pointerMotion = matchMedia("(hover: hover) and (pointer: fine)");
const motionSwitch = document.querySelector(".motion-switch");
const hero = document.querySelector(".hero");
const heroImage = document.querySelector(".hero-img");
const stamp = document.querySelector(".pet-stamp");
let motionPaused = false;

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
  document.documentElement.classList.add("motion-ready");
}

function resetPointer() {
  heroImage.style.removeProperty("--mx");
  heroImage.style.removeProperty("--my");
  stamp.style.removeProperty("--stamp-x");
  stamp.style.removeProperty("--stamp-y");
}

hero.addEventListener("pointermove", (event) => {
  if (motionPaused || reducedMotion.matches || !pointerMotion.matches) return;
  const bounds = hero.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  heroImage.style.setProperty("--mx", (x * -21) + "px");
  heroImage.style.setProperty("--my", (y * -17) + "px");
  stamp.style.setProperty("--stamp-x", (x * 24) + "px");
  stamp.style.setProperty("--stamp-y", (y * 24) + "px");
});
hero.addEventListener("pointerleave", resetPointer);

let scrollFrame = 0;
function setParallax() {
  scrollFrame = 0;
  if (motionPaused || reducedMotion.matches) return;
  const travel = Math.min(Math.max(-hero.getBoundingClientRect().top, 0) * 0.077, 20);
  heroImage.style.setProperty("--scroll-y", travel + "px");
}
window.addEventListener("scroll", () => {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(setParallax);
}, { passive: true });
reducedMotion.addEventListener("change", () => {
  resetPointer();
  heroImage.style.removeProperty("--scroll-y");
  setParallax();
});
motionSwitch.addEventListener("click", () => {
  motionPaused = !motionPaused;
  document.documentElement.classList.toggle("motion-paused", motionPaused);
  motionSwitch.setAttribute("aria-pressed", String(motionPaused));
  motionSwitch.setAttribute("aria-label", motionPaused ? "アニメーションを再開" : "アニメーションを停止");
  if (motionPaused) {
    resetPointer();
    heroImage.style.removeProperty("--scroll-y");
  } else {
    setParallax();
  }
});
setParallax();

const galleryViews = {
  studio: {
    file: "studio.webp",
    alt: "木のテーブルと椅子を配したスタジオ内観のイメージ",
    dimensions: [1536, 1024],
    caption: "作業会やポップアップ、ワークショップなど、企画に合わせて使えるスペースです。"
  },
  work: {
    file: "work.webp",
    alt: "ノートパソコンで作業する人とそばで過ごす犬",
    dimensions: [768, 1024],
    caption: "愛犬と過ごしながら、短時間の作業や打ち合わせに使える共用利用です。"
  },
  photo: {
    file: "photo.webp",
    alt: "スカーフを着けてフォトブースに座るダックスフンド",
    dimensions: [768, 1024],
    caption: "ペットの記念写真や、ペット用品の商品撮影に使えるフォトブースです。"
  }
};
const galleryImage = document.querySelector("#gallery-image");
const galleryCaption = document.querySelector("#gallery-caption");
const galleryButtons = [...document.querySelectorAll(".gallery-choice")];

galleryButtons.forEach((button) => button.addEventListener("click", () => {
  const key = button.dataset.gallery;
  const view = galleryViews[key];
  galleryButtons.forEach((choice) => choice.setAttribute("aria-pressed", String(choice === button)));
  galleryImage.alt = view.alt;
  [galleryImage.width, galleryImage.height] = view.dimensions;
  galleryImage.dataset.gallery = key;
  galleryImage.src = "assets/" + view.file;
  galleryCaption.textContent = view.caption;
}));

const links = window.CHT_LINKS || {};
function contactUrl(key) {
  const value = (links[key] || "").trim();
  if (key === "email") {
    return /^[^\s@?&#%]+@[^\s@?&#%]+\.[^\s@?&#%]+$/.test(value) ? "mailto:" + value : "";
  }
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

document.querySelectorAll("[data-contact], [data-external]").forEach((element) => {
  const key = element.dataset.contact || element.dataset.external;
  const href = contactUrl(key);
  if (!href) return;
  if (element.matches("a")) {
    element.href = href;
    element.hidden = false;
    return;
  }
  const anchor = document.createElement("a");
  anchor.className = element.className;
  anchor.href = href;
  anchor.textContent = element.dataset.title || element.textContent;
  element.replaceWith(anchor);
});

const qr = document.querySelector("#friend-qr");
if (contactUrl("line") && links.lineQr) {
  const img = qr.querySelector("img");
  img.addEventListener("load", () => { qr.hidden = false; });
  img.src = links.lineQr;
}

const mapFrame = document.querySelector(".access-map");
const mapUrl = contactUrl("mapsEmbed");
if (mapUrl) {
  mapFrame.src = mapUrl;
  mapFrame.hidden = false;
}
