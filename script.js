async function loadSiteContent() {
  try {
    const res = await fetch("./content/data.json");
    if (!res.ok) throw new Error("Cannot load ./content/data.json");

    const data = await res.json();

    const brandNameEl = document.getElementById("brandName");
    const brandLogoEl = document.getElementById("brandLogo");
    const heroSectionEl = document.getElementById("heroSection");
    const heroTitleEl = document.getElementById("heroTitle");
    const heroTextEl = document.getElementById("heroText");
    const justiceEl = document.getElementById("justiceScale");

    if (brandNameEl) brandNameEl.textContent = data?.brand?.name || "";
    if (brandLogoEl) {
      brandLogoEl.src = data?.brand?.logo || "";
      brandLogoEl.alt = data?.brand?.name || "لوگو";
    }

    if (heroTitleEl) heroTitleEl.textContent = data?.hero?.title || "";
    if (heroTextEl) heroTextEl.textContent = data?.hero?.text || "";

    if (heroSectionEl && data?.hero?.bg) {
      heroSectionEl.style.backgroundImage = `url('${data.hero.bg}')`;
    }

    if (justiceEl) {
      justiceEl.src = data?.hero?.justice || "";
      justiceEl.alt = "نماد عدالت";
    }
  } catch (error) {
    console.error("Load error:", error);
  }
}

document.addEventListener("DOMContentLoaded", loadSiteContent);
