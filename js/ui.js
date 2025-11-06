import { appState } from './scene.js';
import { planetData } from './planetData.js';

// Hiển thị thông tin hành tinh
export function displayPlanetInfo(type) {
  const data = planetData[type];
  document.getElementById('planet-name').textContent = data.name;
  document.getElementById('planet-description').textContent = data.description;
  
  const statsContainer = document.getElementById('planet-stats');
  statsContainer.innerHTML = '';
  
  for (const [label, value] of Object.entries(data.stats)) {
    const statDiv = document.createElement('div');
    statDiv.className = 'stat';
    statDiv.innerHTML = `
      <span class="stat-label">${label}:</span>
      <span>${value}</span>
    `;
    statsContainer.appendChild(statDiv);
  }
}

// Cập nhật thông tin lực hấp dẫn
export function updateGravityInfo(type) {
  const data = planetData[type];
  const earthGravity = 9.8;
  const ratio = (data.gravity / earthGravity).toFixed(2);
  const weight = (70 * data.gravity / earthGravity).toFixed(1);
  
  document.getElementById('selected-planet').textContent = data.name;
  document.getElementById('gravity-value').textContent = data.gravity + ' m/s²';
  document.getElementById('gravity-ratio').textContent = ratio + 'x';
  document.getElementById('weight-value').textContent = weight + ' kg';
}

