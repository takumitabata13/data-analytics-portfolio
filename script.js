const toggle = document.getElementById("language-toggle");
let language = "en";
function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.querySelectorAll("[data-en][data-ja]").forEach((el) => {
    const value = el.dataset[next];
    if (value !== undefined) el.innerHTML = value;
  });
  toggle.textContent = next === "en" ? "日本語" : "English";
}
toggle.addEventListener("click", () => setLanguage(language === "en" ? "ja" : "en"));
document.getElementById("year").textContent = new Date().getFullYear();

// Add your public Tableau dashboard URL here before publishing.
const TABLEAU_URL = "https://public.tableau.com/app/profile/takumi.tabata/viz/CyclisticBike-ShareAnalysis2024_17959880598040/Dashboard1";
const tableauLink = document.getElementById("tableau-link");
if (TABLEAU_URL) {
  tableauLink.href = TABLEAU_URL;
  tableauLink.dataset.en = "View Tableau dashboard";
  tableauLink.dataset.ja = "Tableauダッシュボードを見る";
  tableauLink.innerHTML = language === "en" ? "View Tableau dashboard <span>↗</span>" : "Tableauダッシュボードを見る <span>↗</span>";
} else {
  tableauLink.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Please add your Tableau Public URL in script.js before publishing.");
  });
}
