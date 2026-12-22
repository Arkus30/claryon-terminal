/**
 * CLARYON Terminal - Camembert de domination
 * 
 * ACTUELLEMENT : données fictives
 * 
 * POUR BRANCHER LE VRAI GOOGLE SHEET plus tard :
 * 1. Partage le Sheet en "Toute personne disposant du lien"
 * 2. Utilise l'URL d'export CSV :
 *    https://docs.google.com/spreadsheets/d/1Hjw5IDq-okWSroqzbkvM49AIRl7Xx72AeonwqP71dr4/export?format=csv&gid=1194920504
 * 3. Remplace la fonction loadDominationData() par un fetch de ce CSV
 */

// ========== DONNÉES FICTIVES (à remplacer) ==========
const dominationData = {
  labels: [
    "Empire Chimérique",
    "Empire Arkeyan",
    "Conseil Originel",
    "Neutre"
  ],
  values: [42, 31, 18, 9], // pourcentages fictifs
  colors: [
    "#c41e3a", // Rouge sombre - Chimérique
    "#1e90ff", // Bleu - Arkeyan
    "#00ff9f", // Vert terminal - Conseil
    "#888888"  // Gris - Neutre
  ]
};

// ========== INITIALISATION DU GRAPHIQUE ==========
function initDominationChart() {
  const ctx = document.getElementById("dominationChart");
  if (!ctx) return;

  // Légende HTML
  const legendContainer = document.getElementById("chartLegend");
  if (legendContainer) {
    legendContainer.innerHTML = dominationData.labels.map((label, i) => `
      <div class="legend-item">
        <div class="legend-color" style="background: ${dominationData.colors[i]}; color: ${dominationData.colors[i]};"></div>
        <span>${label}</span>
        <span class="legend-value">${dominationData.values[i]}%</span>
      </div>
    `).join("");
  }

  // Chart.js
  new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: dominationData.labels,
      datasets: [{
        data: dominationData.values,
        backgroundColor: dominationData.colors,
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
        legend: {
          display: false // on utilise notre légende custom
        },
        tooltip: {
          backgroundColor: "#0a101c",
          titleColor: "#00ff9f",
          bodyColor: "#c8e6e0",
          borderColor: "#1a3a4a",
          borderWidth: 1,
          padding: 10,
          callbacks: {
            label: function(context) {
              return ` ${context.label}: ${context.parsed}%`;
            }
          }
        }
      }
    }
  });
}

// Lancement
document.addEventListener("DOMContentLoaded", initDominationChart);