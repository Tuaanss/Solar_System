import { appState } from './scene.js';
import { initScene } from './scene.js';
import { createSun, createPlanets, createOrbits, createStars } from './planets.js';
import { setupEventListeners } from './controls.js';

// Animation loop
function animate() {
  requestAnimationFrame(animate);

  if (!appState.isPaused) {
    // Mặt trời tự quay
    if (appState.sun) {
      appState.sun.rotation.y += 0.001 * appState.animationSpeed;
    }
    
    // Các hành tinh quay quanh Mặt trời với tốc độ khác nhau
    if (appState.mercuryOrbit) {
      appState.mercuryOrbit.rotation.y += 0.02 * appState.animationSpeed;
      if (appState.mercury) appState.mercury.rotation.y += 0.05 * appState.animationSpeed;
    }
    
    if (appState.venusOrbit) {
      appState.venusOrbit.rotation.y += 0.015 * appState.animationSpeed;
      if (appState.venus) appState.venus.rotation.y += 0.01 * appState.animationSpeed;
    }
    
    if (appState.earthOrbit) {
      appState.earthOrbit.rotation.y += 0.01 * appState.animationSpeed;
      if (appState.earth) appState.earth.rotation.y += 0.02 * appState.animationSpeed;
      if (appState.moon) appState.moon.rotation.y += 0.03 * appState.animationSpeed;
    }
    
    if (appState.marsOrbit) {
      appState.marsOrbit.rotation.y += 0.008 * appState.animationSpeed;
      if (appState.mars) appState.mars.rotation.y += 0.018 * appState.animationSpeed;
    }
    
    if (appState.jupiterOrbit) {
      appState.jupiterOrbit.rotation.y += 0.004 * appState.animationSpeed;
      if (appState.jupiter) appState.jupiter.rotation.y += 0.04 * appState.animationSpeed;
    }
    
    if (appState.saturnOrbit) {
      appState.saturnOrbit.rotation.y += 0.003 * appState.animationSpeed;
      if (appState.saturn) appState.saturn.rotation.y += 0.038 * appState.animationSpeed;
    }
    
    if (appState.uranusOrbit) {
      appState.uranusOrbit.rotation.y += 0.002 * appState.animationSpeed;
      if (appState.uranus) {
        appState.uranus.rotation.y += 0.025 * appState.animationSpeed;
        appState.uranus.rotation.z += 0.025 * appState.animationSpeed;
      }
    }
    
    if (appState.neptuneOrbit) {
      appState.neptuneOrbit.rotation.y += 0.0015 * appState.animationSpeed;
      if (appState.neptune) appState.neptune.rotation.y += 0.024 * appState.animationSpeed;
    }
  }

  // Camera tự động di chuyển nhẹ (sử dụng giá trị tuyệt đối, không cộng dồn)
  if (appState.camera) {
    const time = Date.now() * 0.0001;
    appState.camera.position.x = Math.sin(time) * 20;
    appState.camera.position.y = 100;
    appState.camera.position.z = 200 + Math.cos(time) * 10;
    appState.camera.lookAt(0, 0, 0);
  }

  if (appState.renderer && appState.scene && appState.camera) {
    appState.renderer.render(appState.scene, appState.camera);
  }
}

// Khởi tạo ứng dụng
function init() {
  try {
    initScene();
    createSun();
    createPlanets();
    createOrbits();
    createStars();
    setupEventListeners();
    animate();
  } catch (error) {
    console.error('Lỗi khởi tạo ứng dụng:', error);
    alert('Có lỗi xảy ra khi khởi tạo ứng dụng. Vui lòng kiểm tra console để biết thêm chi tiết.');
  }
}

// Khởi chạy ứng dụng khi DOM đã sẵn sàng
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

