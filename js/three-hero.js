/**
 * Three.js 3D Interactive Hero Experience
 * Topographic Terrain & Water Molecule Particle Waves
 */

(function () {
  const container = document.getElementById('three-hero-container');
  if (!container) return;

  // Scene, Camera, Renderer
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0a0f18, 0.0018);

  const camera = new THREE.PerspectiveCamera(
    60,
    container.clientWidth / container.clientHeight,
    0.1,
    1000
  );
  camera.position.set(0, 45, 95);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  container.appendChild(renderer.domElement);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0x1e293b, 1.8);
  scene.add(ambientLight);

  const dirLight = new THREE.DirectionalLight(0x38bdf8, 2.5);
  dirLight.position.set(30, 60, 40);
  scene.add(dirLight);

  const orangeLight = new THREE.PointLight(0xf97316, 3, 150);
  orangeLight.position.set(-40, 20, -20);
  scene.add(orangeLight);

  const cyanLight = new THREE.PointLight(0x0284c7, 3, 150);
  cyanLight.position.set(40, 25, 20);
  scene.add(cyanLight);

  // 1. Topographic 3D Terrain (Undulating Mesh)
  const terrainWidth = 180;
  const terrainDepth = 140;
  const segmentsW = 70;
  const segmentsD = 60;
  const geometry = new THREE.PlaneGeometry(terrainWidth, terrainDepth, segmentsW, segmentsD);
  geometry.rotateX(-Math.PI / 2);

  const posAttr = geometry.attributes.position;
  const originalY = new Float32Array(posAttr.count);

  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    // Simulating valley and mountain ridge topography
    const elevation =
      Math.sin(x * 0.05) * Math.cos(z * 0.05) * 8 +
      Math.sin(x * 0.12 + z * 0.08) * 4 +
      Math.cos(x * 0.03 - z * 0.04) * 6;
    posAttr.setY(i, elevation);
    originalY[i] = elevation;
  }
  geometry.computeVertexNormals();

  // Terrain Material with Wireframe Glow
  const terrainMaterial = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.8,
    metalness: 0.2,
    wireframe: false,
    flatShading: true,
  });

  const wireframeMaterial = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    wireframe: true,
    transparent: true,
    opacity: 0.22,
  });

  const terrainMesh = new THREE.Mesh(geometry, terrainMaterial);
  terrainMesh.position.y = -10;
  scene.add(terrainMesh);

  const wireMesh = new THREE.Mesh(geometry, wireframeMaterial);
  wireMesh.position.y = -9.8;
  scene.add(wireMesh);

  // 2. Floating Water Particles
  const particleCount = 1200;
  const particleGeo = new THREE.BufferGeometry();
  const particlePos = new Float32Array(particleCount * 3);
  const particleScales = new Float32Array(particleCount);
  const particleColors = new Float32Array(particleCount * 3);

  const colorWater = new THREE.Color(0x38bdf8);
  const colorDrought = new THREE.Color(0xfb923c);

  for (let i = 0; i < particleCount; i++) {
    const x = (Math.random() - 0.5) * 200;
    const y = Math.random() * 50 - 5;
    const z = (Math.random() - 0.5) * 160;

    particlePos[i * 3] = x;
    particlePos[i * 3 + 1] = y;
    particlePos[i * 3 + 2] = z;

    particleScales[i] = Math.random() * 2 + 0.5;

    // Mix gradient colors: higher particles are cooler water blue, lower closer to terrain amber
    const mixedColor = Math.random() > 0.35 ? colorWater : colorDrought;
    particleColors[i * 3] = mixedColor.r;
    particleColors[i * 3 + 1] = mixedColor.g;
    particleColors[i * 3 + 2] = mixedColor.b;
  }

  particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));
  particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

  // Particle Material
  const particleMat = new THREE.PointsMaterial({
    size: 2.2,
    vertexColors: true,
    transparent: true,
    opacity: 0.75,
    blending: THREE.AdditiveBlending,
  });

  const particleSystem = new THREE.Points(particleGeo, particleMat);
  scene.add(particleSystem);

  // 3. Mouse Interaction & Parallax Variables
  let mouseX = 0;
  let mouseY = 0;
  let targetRotationX = 0;
  let targetRotationY = 0;
  let scrollY = 0;

  function onMouseMove(e) {
    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;
    mouseX = (e.clientX - windowHalfX) * 0.0008;
    mouseY = (e.clientY - windowHalfY) * 0.0006;
  }

  window.addEventListener('mousemove', onMouseMove, { passive: true });
  window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
  }, { passive: true });

  // 4. Resize Handling
  function onWindowResize() {
    if (!container) return;
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  }
  window.addEventListener('resize', onWindowResize);

  // 5. Animation Loop
  let clock = new THREE.Clock();
  let isVisible = true;

  const observer = new IntersectionObserver((entries) => {
    isVisible = entries[0].isIntersecting;
  });
  observer.observe(container);

  function animate() {
    requestAnimationFrame(animate);
    if (!isVisible) return;

    const elapsedTime = clock.getElapsedTime();

    // Subtle terrain wave motion
    const positions = geometry.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      const u = positions.getX(i);
      const v = positions.getZ(i);
      const wave = Math.sin(u * 0.05 + elapsedTime * 0.8) * Math.cos(v * 0.05 + elapsedTime * 0.6) * 1.5;
      positions.setY(i, originalY[i] + wave);
    }
    positions.needsUpdate = true;

    // Gentle particle floating
    const pPos = particleGeo.attributes.position;
    for (let i = 0; i < particleCount; i++) {
      let py = pPos.getY(i);
      py += Math.sin(elapsedTime * 1.2 + i) * 0.03 + 0.02;
      if (py > 50) py = -5;
      pPos.setY(i, py);
    }
    pPos.needsUpdate = true;

    // Smooth camera / terrain tilt via lerp
    targetRotationY += (mouseX - targetRotationY) * 0.05;
    targetRotationX += (mouseY - targetRotationX) * 0.05;

    terrainMesh.rotation.y = targetRotationY * 0.5 + elapsedTime * 0.02;
    wireMesh.rotation.y = terrainMesh.rotation.y;
    particleSystem.rotation.y = -targetRotationY * 0.3 + elapsedTime * 0.015;

    // Parallax scroll reaction
    camera.position.y = 45 + scrollY * 0.04;
    camera.position.z = 95 + scrollY * 0.02;
    camera.lookAt(0, scrollY * 0.02, 0);

    renderer.render(scene, camera);
  }

  animate();
})();

