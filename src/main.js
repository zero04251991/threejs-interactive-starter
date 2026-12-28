// Three.js Interactive Starter — main application.
//
// Everything a small interactive 3D page needs, in one commented file:
//   * renderer + ACES tone mapping + shadows
//   * orbit camera controls (drag / scroll / touch)
//   * hover highlighting with raycasting + a floating label
//   * click-to-inspect info panel
//   * working UI buttons (auto-rotate, wireframe, random colours)
//   * responsive resize handling, pixel-ratio capped for performance
//   * prefers-reduced-motion respected (idle motion switches off)
//
// Swap the demo objects in buildObjects() for your own models and you
// have a product viewer, a game prototype, a data visualisation, ...

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ---------------------------------------------------------------- renderer
const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

// ---------------------------------------------------------------- scene & camera
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0d1420);
scene.fog = new THREE.Fog(0x0d1420, 18, 40);

const camera = new THREE.PerspectiveCamera(
  50, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(6.5, 4.5, 8);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.maxPolarAngle = Math.PI * 0.49; // don't go under the floor
controls.minDistance = 3.5;
controls.maxDistance = 20;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.9;

// ---------------------------------------------------------------- lights
scene.add(new THREE.HemisphereLight(0xcfe8ff, 0x1d2b1f, 0.75));

const sun = new THREE.DirectionalLight(0xfff2d8, 2.2);
sun.position.set(6, 10, 4);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -9; sun.shadow.camera.right = 9;
sun.shadow.camera.top = 9; sun.shadow.camera.bottom = -9;
scene.add(sun);

const rim = new THREE.DirectionalLight(0x7bc47f, 0.7);
rim.position.set(-6, 3, -6);
scene.add(rim);

// ---------------------------------------------------------------- ground
const ground = new THREE.Mesh(
  new THREE.CircleGeometry(11, 48),
  new THREE.MeshStandardMaterial({ color: 0x18251c, roughness: 0.95 }));
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// ---------------------------------------------------------------- demo objects
// Each object carries userData: { name, blurb, baseY } — the info panel
// and hover label read from there. Replace these with your own content.
const objects = [];

function addObject(geometry, color, position, name, blurb) {
  const material = new THREE.MeshStandardMaterial({
    color, roughness: 0.35, metalness: 0.15,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.copy(position);
  mesh.castShadow = true;
  mesh.userData = { name, blurb, baseY: position.y, baseColor: color };
  scene.add(mesh);
  objects.push(mesh);
  return mesh;
}

addObject(new THREE.TorusKnotGeometry(0.85, 0.28, 140, 20),
  0x57a75a, new THREE.Vector3(-2.6, 1.5, 0),
  'The Knot', 'A torus knot — the classic three.js hello-world, still the prettiest way to check your lighting and tone mapping.');

addObject(new THREE.IcosahedronGeometry(1.05, 0),
  0x4f9fd8, new THREE.Vector3(0.2, 1.35, -1.4),
  'The Gem', 'A flat-shaded icosahedron. Twenty faces, zero textures — proof that good light does most of the visual work.');

addObject(new THREE.TorusGeometry(0.95, 0.32, 20, 48),
  0xe0a83c, new THREE.Vector3(2.9, 1.4, 0.6),
  'The Ring', 'A simple torus, standing upright. Click Randomise colours a few times — standard materials make every palette look decent.');

addObject(new THREE.CapsuleGeometry(0.55, 1.0, 8, 20),
  0xc65b7c, new THREE.Vector3(0.4, 1.25, 2.2),
  'The Sprout', 'A capsule — the shape most character controllers use under the hood. Your game character probably starts life as one of these.');

// ---------------------------------------------------------------- interaction
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const hoverLabel = document.getElementById('hover-label');
const infoTitle = document.getElementById('info-title');
const infoText = document.getElementById('info-text');
let hovered = null;
let selected = null;

function setEmissive(mesh, hex, intensity) {
  mesh.material.emissive.setHex(hex);
  mesh.material.emissiveIntensity = intensity;
}

function pickAt(clientX, clientY) {
  pointer.x = (clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(objects, false);
  return hits.length ? hits[0].object : null;
}

canvas.addEventListener('pointermove', (event) => {
  const hit = pickAt(event.clientX, event.clientY);
  if (hit !== hovered) {
    if (hovered && hovered !== selected) setEmissive(hovered, 0x000000, 0);
    hovered = hit;
    if (hovered) {
      if (hovered !== selected) setEmissive(hovered, 0x2d5a34, 0.9);
      hoverLabel.textContent = hovered.userData.name;
      hoverLabel.hidden = false;
      canvas.style.cursor = 'pointer';
    } else {
      hoverLabel.hidden = true;
      canvas.style.cursor = 'grab';
    }
  }
  if (hovered) {
    hoverLabel.style.left = `${event.clientX}px`;
    hoverLabel.style.top = `${event.clientY}px`;
  }
});

canvas.addEventListener('pointerdown', (event) => {
  const hit = pickAt(event.clientX, event.clientY);
  if (selected && selected !== hit) setEmissive(selected, 0x000000, 0);
  selected = hit;
  if (selected) {
    setEmissive(selected, 0x7bc47f, 0.55);
    infoTitle.textContent = selected.userData.name;
    infoText.textContent = selected.userData.blurb;
  } else {
    infoTitle.textContent = 'Nothing selected';
    infoText.textContent = 'Click any object in the scene to inspect it here. This panel is plain HTML — style it however you like.';
  }
});

// ---------------------------------------------------------------- UI buttons
const btnRotate = document.getElementById('btn-rotate');
btnRotate.addEventListener('click', () => {
  controls.autoRotate = !controls.autoRotate;
  btnRotate.textContent = controls.autoRotate ? '⏸ Auto-rotate' : '▶ Auto-rotate';
});

const btnWireframe = document.getElementById('btn-wireframe');
btnWireframe.addEventListener('click', () => {
  const on = !objects[0].material.wireframe;
  for (const mesh of objects) mesh.material.wireframe = on;
  btnWireframe.textContent = `Wireframe: ${on ? 'on' : 'off'}`;
});

document.getElementById('btn-colors').addEventListener('click', () => {
  for (const mesh of objects) {
    mesh.material.color.setHSL(Math.random(), 0.55, 0.55);
  }
});

// ---------------------------------------------------------------- resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

// ---------------------------------------------------------------- loop
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();

  if (!reducedMotion) {
    // Gentle idle life: each object bobs and turns at its own pace.
    objects.forEach((mesh, i) => {
      mesh.position.y = mesh.userData.baseY + Math.sin(t * 1.2 + i * 1.7) * 0.12;
      mesh.rotation.y = t * (0.25 + i * 0.07);
    });
    if (selected) {
      const pulse = 1 + Math.sin(t * 4) * 0.04;
      selected.scale.setScalar(pulse);
    }
  }

  controls.update();
  renderer.render(scene, camera);
}
animate();
