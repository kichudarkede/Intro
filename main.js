// Basic Three.js intro scene — copy into main.js
(() => {
  const canvas = document.getElementById('bg');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.outputEncoding = THREE.sRGBEncoding;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.set(0, 0, 35);

  // Geometry (TorusKnot) + nice material
  const geom = new THREE.TorusKnotGeometry(10, 3, 200, 32);
  const mat = new THREE.MeshPhysicalMaterial({
    color: 0x5fb0ff,
    metalness: 0.4,
    roughness: 0.25,
    clearcoat: 0.2
  });
  const mesh = new THREE.Mesh(geom, mat);
  scene.add(mesh);

  // Lights
  const hemi = new THREE.HemisphereLight(0xffffff, 0x222233, 0.6);
  scene.add(hemi);
  const p1 = new THREE.PointLight(0xffffff, 1);
  p1.position.set(40, 40, 40);
  scene.add(p1);

  // subtle particle-ish background (simple points)
  const ptsGeo = new THREE.BufferGeometry();
  const count = 400;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i++) pos[i] = (Math.random() - 0.5) * 200;
  ptsGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const ptsMat = new THREE.PointsMaterial({ size: 0.8, transparent: true, opacity: 0.5 });
  const points = new THREE.Points(ptsGeo, ptsMat);
  scene.add(points);

  // Resize handler
  window.addEventListener('resize', () => {
    const width = window.innerWidth, height = window.innerHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  });

  // pointer parallax
  const pointer = { x: 0, y: 0 };
  window.addEventListener('pointermove', (e) => {
    pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
    pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  let entering = false;

  document.getElementById('enter').addEventListener('click', (ev) => {
    ev.preventDefault();
    document.getElementById('overlay').classList.add('hidden');
    entering = true;
  });

  // Animation loop
  const clock = new THREE.Clock();
  function animate() {
    const t = clock.getElapsedTime();
    mesh.rotation.x += 0.005;
    mesh.rotation.y += 0.01;
    mesh.position.y = Math.sin(t * 0.7) * 1.5;
    // gentle parallax camera movement
    camera.position.x += (pointer.x * 6 - camera.position.x) * 0.05;
    camera.position.y += (-pointer.y * 6 - camera.position.y) * 0.05;

    // if user entered, slowly zoom camera forward for "reveal"
    if (entering && camera.position.z > 10) camera.position.z -= 0.2;

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();
})();
