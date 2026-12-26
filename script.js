async function loadSiteContent() {
  try {
    const res = await fetch("./content/data.json");
    if (!res.ok) throw new Error("Failed to load ./content/data.json");

    const data = await res.json();

    const brandNameEl = document.getElementById("brandName");
    const brandLogoEl = document.getElementById("brandLogo");
    const heroSectionEl = document.getElementById("heroSection");
    const heroTitleEl = document.getElementById("heroTitle");
    const heroTextEl = document.getElementById("heroText");
    const justiceEl = document.getElementById("justiceScale");

    if (brandNameEl) {
      brandNameEl.textContent = data?.brand?.name || "";
    }

    if (brandLogoEl) {
      brandLogoEl.src = data?.brand?.logo || "";
      brandLogoEl.alt = data?.brand?.name || "logo";
    }

    if (heroTitleEl) {
      heroTitleEl.textContent = data?.hero?.title || "";
    }

    if (heroTextEl) {
      heroTextEl.textContent = data?.hero?.text || "";
    }

    if (heroSectionEl && data?.hero?.bg) {
      heroSectionEl.style.backgroundImage = `url('${data.hero.bg}')`;
      heroSectionEl.style.backgroundSize = "cover";
      heroSectionEl.style.backgroundPosition = "center";
      heroSectionEl.style.backgroundRepeat = "no-repeat";
    }

    if (justiceEl) {
      justiceEl.src = data?.hero?.justice || "";
      justiceEl.alt = "ترازوی عدالت";
    }
  } catch (err) {
    console.error("Content loading error:", err);
  }
}

document.addEventListener("DOMContentLoaded", loadSiteContent);
