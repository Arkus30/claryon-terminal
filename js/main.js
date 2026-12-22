/**
 * CLARYON Terminal - Script principal
 * Chargement des news depuis data/news.json (quand disponible)
 */

async function loadNews() {
  try {
    const response = await fetch("data/news.json");
    if (!response.ok) return; // on garde le HTML statique de fallback

    const data = await response.json();

    // Annonces Staff
    if (data.annonces && data.annonces.length) {
      const container = document.getElementById("annonces-staff");
      if (container) {
        container.innerHTML = data.annonces.map(item => renderNewsItem(item)).join("");
      }
    }

    // Ordres de factions
    if (data.ordres && data.ordres.length) {
      const container = document.getElementById("ordres-factions");
      if (container) {
        container.innerHTML = data.ordres.map(item => renderNewsItem(item)).join("");
      }
    }

    // News globales
    if (data.news && data.news.length) {
      const container = document.getElementById("news-globales");
      if (container) {
        container.innerHTML = data.news.map(item => renderNewsItem(item)).join("");
      }
    }
  } catch (err) {
    console.log("News: utilisation du contenu statique (data/news.json non trouvé ou erreur)");
  }
}

function renderNewsItem(item) {
  return `
    <div class="news-item">
      <div class="news-meta">
        <span>${item.date || ""}</span>
        <span class="faction">${item.faction || item.source || ""}</span>
      </div>
      <div class="news-title">${item.title}</div>
      <div class="news-content">${item.content}</div>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", loadNews);