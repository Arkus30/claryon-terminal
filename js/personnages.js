/**
 * CLARYON Terminal - Page Personnages
 * Charge characters.json + achievements.json
 */

let allCharacters = [];
let allAchievements = [];

async function initPersonnages() {
  try {
    const [charRes, achRes] = await Promise.all([
      fetch("data/characters.json"),
      fetch("data/achievements.json")
    ]);

    allCharacters = await charRes.json();
    allAchievements = await achRes.json();

    populateFactionFilter();
    renderCharacters(allCharacters);

    // Events
    document.getElementById("searchInput").addEventListener("input", applyFilters);
    document.getElementById("factionFilter").addEventListener("change", applyFilters);

  } catch (err) {
    document.getElementById("characterGrid").innerHTML = `
      <div class="panel">
        <div class="panel-body text-dim">
          Impossible de charger les données.<br>
          Vérifiez que <code>data/characters.json</code> et <code>data/achievements.json</code> existent.
        </div>
      </div>
    `;
    console.error(err);
  }
}

function populateFactionFilter() {
  const factions = [...new Set(allCharacters.map(c => c.faction))].sort();
  const select = document.getElementById("factionFilter");
  factions.forEach(f => {
    const opt = document.createElement("option");
    opt.value = f;
    opt.textContent = f;
    select.appendChild(opt);
  });
}

function applyFilters() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const faction = document.getElementById("factionFilter").value;

  const filtered = allCharacters.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search);
    const matchFaction = !faction || c.faction === faction;
    return matchSearch && matchFaction;
  });

  renderCharacters(filtered);
}

function renderCharacters(list) {
  const grid = document.getElementById("characterGrid");

  if (!list.length) {
    grid.innerHTML = `<div class="text-dim">Aucun personnage trouvé.</div>`;
    return;
  }

  grid.innerHTML = list.map(char => {
    const owned = char.achievements || [];
    const total = allAchievements.length;
    const percent = total ? Math.round((owned.length / total) * 100) : 0;

    return `
      <div class="character-card" data-id="${char.id}">
        <div class="character-name">${char.name}</div>
        <div class="character-meta">
          ${char.faction} &nbsp;•&nbsp; Créé le ${char.created || "—"}
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${percent}%"></div>
        </div>
        <div class="progress-text">${owned.length} / ${total} accomplissements (${percent}%)</div>
        
        <details style="margin-top: 0.8rem;">
          <summary style="cursor: pointer; color: var(--accent-dim); font-size: 0.85rem;">
            Voir les accomplissements
          </summary>
          <div style="margin-top: 0.6rem; max-height: 220px; overflow-y: auto;">
            ${renderAchievementsList(owned)}
          </div>
        </details>
      </div>
    `;
  }).join("");
}

function renderAchievementsList(ownedIds) {
  return allAchievements.map(ach => {
    const hasIt = ownedIds.includes(ach.id);
    const style = hasIt
      ? "opacity: 1; color: var(--text);"
      : "opacity: 0.45; color: var(--text-dim); filter: grayscale(0.6);";

    return `
      <div style="display: flex; align-items: center; gap: 0.5rem; padding: 0.35rem 0; border-bottom: 1px solid rgba(26,58,74,0.4); ${style}">
        <span style="font-size: 1rem;">${hasIt ? "◆" : "◇"}</span>
        <div>
          <div style="font-size: 0.85rem;">${ach.title}</div>
          <div style="font-size: 0.75rem; color: var(--text-dim);">${ach.description || ""}</div>
        </div>
      </div>
    `;
  }).join("");
}

document.addEventListener("DOMContentLoaded", initPersonnages);