import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const rings = Array.from({ length: 80 }, (_, index) => {
  const angle = index / 80 * Math.PI * 2, group = Math.floor(index / 20);
  const shift = group === 0 || group === 3 ? 15 : -15;
  const points = Array.from({ length: 49 }, (_, point) => {
    const arc = point / 48 * Math.PI * 2, radius = 91 + 32 * Math.cos(arc);
    const x = Math.cos(angle) * radius + shift, ellipse = Math.sin(angle) * radius;
    const y = ellipse * 0.87 + Math.sin(arc) * 16, z = -ellipse * 0.24 + Math.sin(arc) * 42;
    return [225 + x * 1.02 + z * 0.65, 145 - y * 0.88 + x * 0.16 - z * 0.39];
  });
  return { path: points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(2)},${y.toFixed(2)}`).join(' ') + 'Z', depth: Math.sin(angle) * 0.24 + Math.cos(angle) * 0.62, accent: group === 0 };
}).sort((a, b) => a.depth - b.depth);

export function SecurityArt() {
  return <svg className="study-drawing drawing-ink" viewBox="0 0 450 290" aria-hidden="true" focusable="false">
    {rings.map((ring, i) => <path key={i} d={ring.path} className={ring.accent ? 'accent-path' : ''} strokeWidth="1.38" strokeLinejoin="round" />)}
  </svg>;
}

export function DucketArt({ interactive = false }) {
  const [angle, setAngle] = useState(0);
  if (!interactive) return <img className="product-mark" src="/design/ducket.webp" width="500" height="410" alt="" loading="lazy" draggable="false" />;
  return <figure className="product-turntable" aria-label="Ducket logo in three dimensions">
    <div className="duck-angle" role="img" aria-label="A yellow ticket-shaped duck with purple backing" style={{ backgroundImage: 'url(/design/ducket-turntable.webp)', backgroundSize: '400% 300%', backgroundPosition: `${angle % 4 * 100 / 3}% ${Math.floor(angle / 4) * 50}%` }} />
    <figcaption><div className="rotation-controls" role="group" aria-label="Rotate the duck">
      <button type="button" aria-label="Rotate duck left" onClick={() => setAngle((value) => (value + 11) % 12)}><ChevronLeft size={17} /></button>
      <span aria-live="polite" aria-atomic="true">{angle * 30}°</span>
      <button type="button" aria-label="Rotate duck right" onClick={() => setAngle((value) => (value + 1) % 12)}><ChevronRight size={17} /></button>
    </div><a href="/design/ducket.glb" download="Ducket.glb">Download 3D model</a></figcaption>
  </figure>;
}
