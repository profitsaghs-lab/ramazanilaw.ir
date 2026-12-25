(() => {
  "use strict";

  // ==============================
  // 1) سال فوتر
  // ==============================
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ==============================
  // 2) منوی موبایل (نمایش/مخفی)
  // ==============================
  const menuBtn = document.querySelector(".menu-btn");
  const mainNav = document.querySelector(".main-nav");

  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", () => {
      mainNav.classList.toggle("is-open");
      const expanded = mainNav.classList.contains("is-open");
      menuBtn.setAttribute("aria-expanded", String(expanded));
    });

    // بستن منو با کلیک روی لینک‌ها (موبایل)
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ==============================
  // 3) اسلاید خودکار تصویر هیرو
  // ==============================
  const heroBg = document.querySelector(".hero-bg");

  // مسیرها را بعداً با تصاویر واقعی خودت عوض کن
  const heroImages = [
    "./assets/hero.jpg",
    "./assets/hero-2.jpg",
    "./assets/hero-3.jpg"
  ];

  let heroIndex = 0;

  function setHeroImage(index) {
    if (!heroBg) return;
    heroBg.style.opacity = "0.2";
    setTimeout(() => {
      heroBg.src = heroImages[index];
      heroBg.style.opacity = "1";
    }, 220);
  }

  if (heroBg && heroImages.length > 1) {
    heroBg.style.transition = "opacity .35s ease";
    setInterval(() => {
      heroIndex = (heroIndex + 1) % heroImages.length;
      setHeroImage(heroIndex);
    }, 4500);
  }

  // ==============================
  // 4) لاگ تست
  // ==============================
  console.log("RamazaniLaw template loaded ✅");
})();
