import { appState } from './scene.js';

// Tạo mặt trời
export function createSun() {
  const sunGeometry = new THREE.SphereGeometry(8, 32, 32);
  const sunMaterial = new THREE.MeshBasicMaterial({ 
    color: 0xfdb813,
    emissive: 0xfdb813,
    emissiveIntensity: 1
  });
  appState.sun = new THREE.Mesh(sunGeometry, sunMaterial);
  appState.sun.userData = { type: 'sun' };
  appState.scene.add(appState.sun);
  appState.planets.push(appState.sun);

  // Hiệu ứng glow cho mặt trời
  const sunGlow = new THREE.Mesh(
    new THREE.SphereGeometry(10, 32, 32),
    new THREE.MeshBasicMaterial({
      color: 0xfdb813,
      transparent: true,
      opacity: 0.3
    })
  );
  appState.sun.add(sunGlow);
}

// Tạo các hành tinh
export function createPlanets() {
  // Sao Thủy
  appState.mercuryOrbit = new THREE.Object3D();
  appState.scene.add(appState.mercuryOrbit);
  appState.mercury = new THREE.Mesh(
    new THREE.SphereGeometry(1.2, 16, 16),
    new THREE.MeshPhongMaterial({ color: 0x8c7853, shininess: 20 })
  );
  appState.mercury.position.x = 18;
  appState.mercury.castShadow = true;
  appState.mercury.receiveShadow = true;
  appState.mercury.userData = { type: 'mercury' };
  appState.mercuryOrbit.add(appState.mercury);
  appState.planets.push(appState.mercury);

  // Sao Kim
  appState.venusOrbit = new THREE.Object3D();
  appState.scene.add(appState.venusOrbit);
  appState.venus = new THREE.Mesh(
    new THREE.SphereGeometry(2.8, 24, 24),
    new THREE.MeshPhongMaterial({ color: 0xffc649, shininess: 25 })
  );
  appState.venus.position.x = 28;
  appState.venus.castShadow = true;
  appState.venus.receiveShadow = true;
  appState.venus.userData = { type: 'venus' };
  appState.venusOrbit.add(appState.venus);
  appState.planets.push(appState.venus);

  // Trái đất
  appState.earthOrbit = new THREE.Object3D();
  appState.scene.add(appState.earthOrbit);
  appState.earth = new THREE.Mesh(
    new THREE.SphereGeometry(3, 32, 32),
    new THREE.MeshPhongMaterial({ color: 0x4a90e2, shininess: 30 })
  );
  appState.earth.position.x = 40;
  appState.earth.castShadow = true;
  appState.earth.receiveShadow = true;
  appState.earth.userData = { type: 'earth' };
  appState.earthOrbit.add(appState.earth);
  appState.planets.push(appState.earth);

  // Mặt trăng
  appState.moon = new THREE.Mesh(
    new THREE.SphereGeometry(0.8, 16, 16),
    new THREE.MeshPhongMaterial({ color: 0xcccccc, shininess: 10 })
  );
  appState.moon.position.x = 6;
  appState.moon.castShadow = true;
  appState.moon.receiveShadow = true;
  appState.moon.userData = { type: 'moon' };
  appState.earth.add(appState.moon);
  appState.planets.push(appState.moon);

  // Sao Hỏa
  appState.marsOrbit = new THREE.Object3D();
  appState.scene.add(appState.marsOrbit);
  appState.mars = new THREE.Mesh(
    new THREE.SphereGeometry(2.5, 32, 32),
    new THREE.MeshPhongMaterial({ color: 0xe27b58, shininess: 20 })
  );
  appState.mars.position.x = 55;
  appState.mars.castShadow = true;
  appState.mars.receiveShadow = true;
  appState.mars.userData = { type: 'mars' };
  appState.marsOrbit.add(appState.mars);
  appState.planets.push(appState.mars);

  // Sao Mộc
  appState.jupiterOrbit = new THREE.Object3D();
  appState.scene.add(appState.jupiterOrbit);
  appState.jupiter = new THREE.Mesh(
    new THREE.SphereGeometry(8, 32, 32),
    new THREE.MeshPhongMaterial({ color: 0xd8ca9d, shininess: 15 })
  );
  appState.jupiter.position.x = 85;
  appState.jupiter.castShadow = true;
  appState.jupiter.receiveShadow = true;
  appState.jupiter.userData = { type: 'jupiter' };
  appState.jupiterOrbit.add(appState.jupiter);
  appState.planets.push(appState.jupiter);

  // Sao Thổ
  appState.saturnOrbit = new THREE.Object3D();
  appState.scene.add(appState.saturnOrbit);
  appState.saturn = new THREE.Mesh(
    new THREE.SphereGeometry(7, 32, 32),
    new THREE.MeshPhongMaterial({ color: 0xfab27b, shininess: 15 })
  );
  appState.saturn.position.x = 120;
  appState.saturn.castShadow = true;
  appState.saturn.receiveShadow = true;
  appState.saturn.userData = { type: 'saturn' };
  appState.saturnOrbit.add(appState.saturn);
  appState.planets.push(appState.saturn);

  // Vành đai Sao Thổ
  const ringGeometry = new THREE.RingGeometry(9, 12, 32);
  const ringMaterial = new THREE.MeshBasicMaterial({ 
    color: 0xfab27b, 
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.7
  });
  const ring = new THREE.Mesh(ringGeometry, ringMaterial);
  ring.rotation.x = Math.PI / 2;
  appState.saturn.add(ring);

  // Sao Thiên Vương
  appState.uranusOrbit = new THREE.Object3D();
  appState.scene.add(appState.uranusOrbit);
  appState.uranus = new THREE.Mesh(
    new THREE.SphereGeometry(4, 24, 24),
    new THREE.MeshPhongMaterial({ color: 0x4fd0e7, shininess: 20 })
  );
  appState.uranus.position.x = 160;
  appState.uranus.castShadow = true;
  appState.uranus.receiveShadow = true;
  appState.uranus.userData = { type: 'uranus' };
  appState.uranusOrbit.add(appState.uranus);
  appState.planets.push(appState.uranus);

  // Sao Hải Vương
  appState.neptuneOrbit = new THREE.Object3D();
  appState.scene.add(appState.neptuneOrbit);
  appState.neptune = new THREE.Mesh(
    new THREE.SphereGeometry(3.8, 24, 24),
    new THREE.MeshPhongMaterial({ color: 0x4b70dd, shininess: 25 })
  );
  appState.neptune.position.x = 200;
  appState.neptune.castShadow = true;
  appState.neptune.receiveShadow = true;
  appState.neptune.userData = { type: 'neptune' };
  appState.neptuneOrbit.add(appState.neptune);
  appState.planets.push(appState.neptune);
}

// Tạo quỹ đạo cho các hành tinh
export function createOrbits() {
  const orbitDistances = [18, 28, 40, 55, 85, 120, 160, 200];
  const orbitColors = [0x8c7853, 0xffc649, 0x4a90e2, 0xe27b58, 0xd8ca9d, 0xfab27b, 0x4fd0e7, 0x4b70dd];
  
  orbitDistances.forEach((distance, index) => {
    const orbitGeometry = new THREE.BufferGeometry();
    const orbitPoints = [];
    for (let i = 0; i <= 64; i++) {
      const angle = (i / 64) * Math.PI * 2;
      orbitPoints.push(
        Math.cos(angle) * distance,
        0,
        Math.sin(angle) * distance
      );
    }
    orbitGeometry.setAttribute('position', new THREE.Float32BufferAttribute(orbitPoints, 3));
    const orbitLine = new THREE.Line(
      orbitGeometry,
      new THREE.LineBasicMaterial({ color: orbitColors[index], opacity: 0.2, transparent: true })
    );
    appState.scene.add(orbitLine);
  });
}

// Tạo các ngôi sao nền
export function createStars() {
  const starsGeometry = new THREE.BufferGeometry();
  const starVertices = [];
  for (let i = 0; i < 2000; i++) {
    const x = (Math.random() - 0.5) * 1000;
    const y = (Math.random() - 0.5) * 1000;
    const z = (Math.random() - 0.5) * 1000;
    starVertices.push(x, y, z);
  }
  starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
  const starsMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.8 });
  const stars = new THREE.Points(starsGeometry, starsMaterial);
  appState.scene.add(stars);
}

