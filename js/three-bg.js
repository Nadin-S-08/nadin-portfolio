/**
 * Interactive 3D WebGL Background (Three.js)
 * - Floating metallic geometric objects (icosahedron, torus knot, octahedron)
 * - Interactive particle starfield
 * - Mouse-based parallax & Overdrive speed/color boost
 */
(function () {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas || typeof THREE === "undefined") return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 28;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  // Lighting for metallic objects
  const ambientLight = new THREE.AmbientLight(0x8899bb, 0.7);
  scene.add(ambientLight);

  const cyanLight = new THREE.PointLight(0x00f0ff, 2.4, 90);
  cyanLight.position.set(16, 14, 18);
  scene.add(cyanLight);

  const violetLight = new THREE.PointLight(0x9d4edd, 2.6, 90);
  violetLight.position.set(-18, -12, 14);
  scene.add(violetLight);

  // Floating metallic group
  const floatGroup = new THREE.Group();
  scene.add(floatGroup);

  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xdbe6f5,
    metalness: 0.9,
    roughness: 0.18
  });

  const wireCyanMat = new THREE.MeshBasicMaterial({
    color: 0x00f0ff,
    wireframe: true,
    transparent: true,
    opacity: 0.25
  });

  // 1. Metallic Torus Knot
  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(3.2, 0.85, 110, 18), chromeMat);
  knot.position.set(10, 3, -4);
  floatGroup.add(knot);

  // 2. Wireframe Icosahedron + Inner Metallic Core
  const icoGroup = new THREE.Group();
  const icoWire = new THREE.Mesh(new THREE.IcosahedronGeometry(4.2, 1), wireCyanMat);
  const icoCore = new THREE.Mesh(new THREE.IcosahedronGeometry(2.2, 0), chromeMat);
  icoGroup.add(icoWire, icoCore);
  icoGroup.position.set(-12, -3, -6);
  floatGroup.add(icoGroup);

  // 3. Metallic Octahedron
  const octa = new THREE.Mesh(new THREE.OctahedronGeometry(2.1, 0), chromeMat);
  octa.position.set(2, -9, -2);
  floatGroup.add(octa);

  // Interactive Particle Field
  const isMobile = window.innerWidth < 768;
  const particleCount = isMobile ? 450 : 1100;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  const cCyan = new THREE.Color(0x00f0ff);
  const cViolet = new THREE.Color(0x9d4edd);
  const cSilver = new THREE.Color(0xe2eaf4);

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 90;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 70;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 50 - 8;

    const pick = Math.random();
    const col = pick < 0.4 ? cCyan : pick < 0.75 ? cViolet : cSilver;
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const particleMat = new THREE.PointsMaterial({
    size: 0.22,
    vertexColors: true,
    transparent: true,
    opacity: 0.82
  });

  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // Mouse & Scroll tracking
  const targetMouse = { x: 0, y: 0 };
  const currentMouse = { x: 0, y: 0 };
  let scrollY = window.scrollY || 0;
  let overdriveMultiplier = 1;

  window.addEventListener("mousemove", (e) => {
    targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  }, { passive: true });

  window.addEventListener("scroll", () => {
    scrollY = window.scrollY || 0;
  }, { passive: true });

  window.addEventListener("nadin:overdrive", (e) => {
    const active = Boolean(e.detail && e.detail.active);
    overdriveMultiplier = active ? 3.2 : 1;
    cyanLight.color.setHex(active ? 0xff007f : 0x00f0ff);
    wireCyanMat.color.setHex(active ? 0xff007f : 0x00f0ff);
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  });

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const dt = clock.getDelta();
    const elapsed = clock.getElapsedTime();

    currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
    currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;

    const spd = overdriveMultiplier;
    knot.rotation.x += 0.22 * dt * spd;
    knot.rotation.y += 0.34 * dt * spd;
    knot.position.y = 3 + Math.sin(elapsed * 0.8) * 0.7;

    icoGroup.rotation.y -= 0.18 * dt * spd;
    icoGroup.rotation.z += 0.12 * dt * spd;
    icoGroup.position.y = -3 + Math.cos(elapsed * 0.7) * 0.8;

    octa.rotation.x -= 0.4 * dt * spd;
    octa.rotation.y += 0.35 * dt * spd;

    particles.rotation.y += 0.025 * dt * spd;
    particles.rotation.x = currentMouse.y * 0.08;

    camera.position.x = currentMouse.x * 2.4;
    camera.position.y = currentMouse.y * 1.6 - scrollY * 0.0025;
    camera.lookAt(0, -scrollY * 0.0025, 0);

    renderer.render(scene, camera);
  }

  animate();
})();
