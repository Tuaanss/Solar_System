// Quản lý state của ứng dụng
export const appState = {
  scene: null,
  camera: null,
  renderer: null,
  sun: null,
  mercury: null,
  venus: null,
  earth: null,
  moon: null,
  mars: null,
  jupiter: null,
  saturn: null,
  uranus: null,
  neptune: null,
  mercuryOrbit: null,
  venusOrbit: null,
  earthOrbit: null,
  marsOrbit: null,
  jupiterOrbit: null,
  saturnOrbit: null,
  uranusOrbit: null,
  neptuneOrbit: null,
  isPaused: false,
  animationSpeed: 1,
  raycaster: null,
  mouse: null,
  planets: []
};

// Khởi tạo scene, camera và renderer
export function initScene() {
  const container = document.getElementById('canvas-container');
  
  appState.scene = new THREE.Scene();
  
  appState.camera = new THREE.PerspectiveCamera(
    75,
    container.clientWidth / container.clientHeight,
    0.1,
    2000
  );
  appState.camera.position.set(0, 100, 200);
  appState.camera.lookAt(0, 0, 0);

  appState.renderer = new THREE.WebGLRenderer({ antialias: true });
  appState.renderer.setSize(container.clientWidth, container.clientHeight);
  appState.renderer.shadowMap.enabled = true;
  container.appendChild(appState.renderer.domElement);

  // Thêm ánh sáng
  const ambientLight = new THREE.AmbientLight(0x333333);
  appState.scene.add(ambientLight);

  const sunLight = new THREE.PointLight(0xffffff, 3, 1000);
  sunLight.position.set(0, 0, 0);
  sunLight.castShadow = true;
  appState.scene.add(sunLight);

  // Khởi tạo raycaster và mouse
  appState.raycaster = new THREE.Raycaster();
  appState.mouse = new THREE.Vector2();
}

// Xử lý resize window
export function onWindowResize() {
  const container = document.getElementById('canvas-container');
  appState.camera.aspect = container.clientWidth / container.clientHeight;
  appState.camera.updateProjectionMatrix();
  appState.renderer.setSize(container.clientWidth, container.clientHeight);
}

