/**
 * CLARYON Terminal - Camembert de domination
 * 
 * Compte automatiquement les planètes par faction
 * depuis l'onglet principal du Google Sheet.
 */

const SHEET_ID = "1Hjw5IDq-okWSroqzbkvM49AIRl7Xx72AeonwqP71dr4";
const GID = "0"; // Onglet principal "Etat de la Voie Lactée"

// Couleurs des factions (tu peux les changer)
const FACTION_COLORS = {
  "Empire Chimérique": "#c41e3a",
  "Empire Arkeyan": "#1e90ff",
  "Conseil Originel": "#00ff9f",
  "Neutre": "#888888"
};

// Ordre d'affichage souhaité
const FACTION_ORDER = [
  "Empire Chimérique",
  "Empire Arkeyan",
  "Conseil Originel",
  "Neutre"
];

async function loadAndRenderChart() {
  const canvas = document.getElementById("dominationChart");
  const legendContainer = document.getElementById("chartLegend");
  if (!canvas) return;

  try {
    const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${GID}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Impossible de charger le Sheet");

    const csvText = await response.text();
    const counts = countFactions(csvText);

    renderChart(canvas, legendContainer, counts);

  } catch (err) {
    console.error("Erreur chargement domination:", err);
    if (legendContainer) {
      legendContainer.innerHTML = `
        <div class="text-dim" style="font-size: 0.85rem;">
          Impossible de charger les données du Sheet.<br>
          Vérifie que le document est bien partagé en « Toute personne disposant du lien ».
        </div>
      `;
    }
  }
}

function countFactions(csvText) {
  const counts = {};
  FACTION_ORDER.forEach(f => counts[f] = 0);

  // On parcourt chaque ligne
  const lines = csvText.split(/\r?\n/);

  for (const line of lines) {
    // On cherche les noms de factions connus dans la ligne
    for (const faction of FACTION_ORDER) {
      // On compte seulement si la faction apparaît clairement
      if (line.includes("," + faction + ",") || line.endsWith("," + faction) || line.includes("," + faction + "\r")) {
        counts[faction]++;
        break; // une planète = une faction
      }
    }
  }

  return counts;
}

function renderChart(canvas, legendContainer, counts) {
  const labels = [];
  const values = [];
  const colors = [];
  let total = 0;

  FACTION_ORDER.forEach(faction => {
    const count = counts[faction] || 0;
    if (count > 0) {
      labels.push(faction);
      values.push(count);
      colors.push(FACTION_COLORS[faction] || "#666");
      total += count;
    }
  });

  // Légende
  if (legendContainer) {
    legendContainer.innerHTML = labels.map((label, i) => {
      const percent = total ? Math.round((values[i] / total) * 100) : 0;
      return `
        <div class="legend-item">
          <div class="legend-color" style="background: ${colors[i]}; color: ${colors[i]};"></div>
          <span>${label}</span>
          <span class="legend-value">${values[i]} (${percent}%)</span>
        </div>
      `;
    }).join("") + `
      <div class="legend-item" style="margin-top: 0.8rem; border-top: 1px solid var(--border); padding-top: 0.6rem;">
        <span class="text-dim">Total planètes</span>
        <span class="legend-value">${total}</span>
      </div>
    `;
  }

  // Chart.js
  new Chart(canvas, {
    type: "doughnut",
    data: {
      labels: labels,
      datasets: [{
        data: values,
        backgroundColor: colors,
        borderColor: "#0a101c",
        borderWidth: 3,
        hoverOffset: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "62%",
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "#0a101c",
          titleColor: "#00ff9f",
          bodyColor: "#c8e6e0",
          borderColor: "#1a3a4a",
          borderWidth: 1,
          padding: 10,
          callbacks: {
            label: function(context) {
              const percent = total ? Math.round((context.parsed / total) * 100) : 0;
              return ` ${context.label}: ${context.parsed} planètes (${percent}%)`;
            }
          }
        }
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", loadAndRenderChart);
