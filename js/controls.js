import { appState } from './scene.js';
import { planetData } from './planetData.js';
import { displayPlanetInfo, updateGravityInfo } from './ui.js';

// Xử lý click chuột để chọn hành tinh
export function onMouseClick(event) {
  const container = document.getElementById('canvas-container');
  const rect = container.getBoundingClientRect();
  
  appState.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  appState.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

  appState.raycaster.setFromCamera(appState.mouse, appState.camera);
  const intersects = appState.raycaster.intersectObjects(appState.planets);

  if (intersects.length > 0) {
    const object = intersects[0].object;
    const type = object.userData.type;
    if (type && planetData[type]) {
      displayPlanetInfo(type);
      updateGravityInfo(type);
    }
  }
}

// Toggle pause/play
export function togglePause() {
  appState.isPaused = !appState.isPaused;
  const btn = document.getElementById('pause-btn');
  if (appState.isPaused) {
    btn.textContent = '▶ Tiếp tục';
    btn.classList.add('active');
  } else {
    btn.textContent = '⏸ Tạm dừng';
    btn.classList.remove('active');
  }
}

// Reset camera về vị trí ban đầu
export function resetCamera() {
  appState.camera.position.set(0, 100, 200);
  appState.camera.lookAt(0, 0, 0);
}

// Xử lý thay đổi tốc độ animation
export function onSpeedChange(e) {
  appState.animationSpeed = parseFloat(e.target.value);
  document.getElementById('speed-value').textContent = appState.animationSpeed + 'x';
}

// Thiết lập event listeners
export function setupEventListeners() {
  window.addEventListener('resize', () => {
    const container = document.getElementById('canvas-container');
    appState.camera.aspect = container.clientWidth / container.clientHeight;
    appState.camera.updateProjectionMatrix();
    appState.renderer.setSize(container.clientWidth, container.clientHeight);
  });

  appState.renderer.domElement.addEventListener('click', onMouseClick);
  document.getElementById('pause-btn').addEventListener('click', togglePause);
  document.getElementById('reset-btn').addEventListener('click', resetCamera);
  document.getElementById('speed-slider').addEventListener('input', onSpeedChange);
}

