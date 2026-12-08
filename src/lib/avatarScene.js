import {
  WebGLRenderer, Scene, OrthographicCamera, HemisphereLight, DirectionalLight,
  AgXToneMapping, PCFSoftShadowMap, MathUtils,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

function disposeModel(model) {
  const materials = new Set();
  model?.traverse((object) => {
    if (!object.isMesh) return;
    object.geometry.dispose();
    for (const material of [].concat(object.material)) materials.add(material);
  });
  for (const material of materials) material.dispose();
}

// Adapted from the supplied Spin mockup. Render only while the pose is changing.
export function createAvatarScene(canvas, onReady, onFallback) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setClearColor(0, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.toneMapping = AgXToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  const scene = new Scene();
  const camera = new OrthographicCamera(-2, 2, 2.2, -2.2, 0.1, 30);
  camera.position.set(0, 2.92, 8.8);
  camera.lookAt(0, 1.7, 0);
  scene.add(new HemisphereLight(0xfff4e9, 0xaaa1b8, 1.55));
  function light(color, intensity, x, y, z) {
    const item = new DirectionalLight(color, intensity);
    item.position.set(x, y, z);
    item.target.position.set(0, 2, 0);
    scene.add(item, item.target);
    return item;
  }
  const key = light(0xffecdc, 3, -3.5, 7, 5);
  key.castShadow = true;
  Object.assign(key.shadow.camera, { left: -2.4, right: 2.4, top: 2.4, bottom: -2.4, near: 0.5, far: 14 });
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.00028;
  key.shadow.normalBias = 0.015;
  light(0xd6d4fa, 1.25, 4, 4, 3);
  light(0xffb983, 2.2, 1, 5, -3);

  let model, body, head, guitar, frame = 0, last = 0, disposed = false, lost = false;
  let guitarScale = 0, guitarTarget = 0, visible = true;
  const current = { x: 0, y: 0 }, target = { x: 0, y: 0 };
  function requestRender() {
    if (!frame && !disposed && !lost && visible && head) frame = requestAnimationFrame(render);
  }
  function render(now) {
    frame = 0;
    if (disposed || lost || !head || !visible) return;
    const delta = Math.min((now - (last || now - 16)) / 1000, 0.075);
    last = now;
    const ease = 1 - Math.exp(-12 * delta);
    current.x += (target.x - current.x) * ease;
    current.y += (target.y - current.y) * ease;
    body.rotation.y = -0.14 + current.x * 0.105;
    head.rotation.set(current.y * 0.18, 0.053 + current.x * 0.59, -0.02 - current.x * 0.066, 'YXZ');
    guitarScale += (guitarTarget - guitarScale) * ease;
    if (guitar) {
      guitar.visible = guitarScale > 0.005;
      guitar.scale.setScalar(Math.max(0.001, guitarScale));
      guitar.position.y = -0.16 * (1 - guitarScale);
    }
    renderer.render(scene, camera);
    if (Math.abs(guitarTarget - guitarScale) > 0.001 || Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.001) requestRender();
  }
  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height || disposed) return;
    renderer.setSize(width, height, false);
    camera.left = -2.2 * width / height;
    camera.right = -camera.left;
    camera.updateProjectionMatrix();
    requestRender();
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  function contextLost(event) { event.preventDefault(); lost = true; onFallback(); }
  function contextRestored() { if (!disposed) { lost = false; resize(); if (head) onReady(); } }
  canvas.addEventListener('webglcontextlost', contextLost);
  canvas.addEventListener('webglcontextrestored', contextRestored);
  new GLTFLoader().load('/design/avatar.glb', ({ scene: loaded }) => {
    if (disposed) { disposeModel(loaded); return; }
    model = loaded;
    body = model.getObjectByName('Justin');
    head = model.getObjectByName('HeadPivot');
    guitar = model.getObjectByName('Guitar');
    if (!body || !head) { onFallback(); return; }
    model.traverse((object) => { if (object.isMesh) { object.castShadow = true; object.receiveShadow = true; } });
    scene.add(model);
    resize();
    if (!lost) onReady();
  }, undefined, () => { if (!disposed) onFallback(); });
  return {
    look(x, y) { target.x = MathUtils.clamp(x, -1, 1); target.y = MathUtils.clamp(y, -1, 1); requestRender(); },
    guitar(show) { guitarTarget = show ? 1 : 0; requestRender(); },
    visible(show) { visible = show; last = 0; if (show) requestRender(); else { cancelAnimationFrame(frame); frame = 0; } },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      canvas.removeEventListener('webglcontextlost', contextLost);
      canvas.removeEventListener('webglcontextrestored', contextRestored);
      disposeModel(model);
      key.shadow.dispose();
      renderer.dispose();
    },
  };
}
