import { useEffect, useRef, useState } from 'react';

export default function Avatar() {
  const canvas = useRef(null), figure = useRef(null), scene = useRef(null);
  const pose = useRef({ x: 0, y: 0 }), down = useRef(null), dragged = useRef(false), reduced = useRef(false);
  const [live, setLive] = useState(false), [photo, setPhoto] = useState(false);
  const [guitar, setGuitar] = useState(false), [poster, setPoster] = useState('front');

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let stopped = false, generation = 0, onScreen = true;
    async function setup() {
      const version = ++generation;
      scene.current?.dispose();
      scene.current = null;
      reduced.current = preference.matches;
      // Permit StrictMode cleanup before creating a renderer on the shared canvas.
      await Promise.resolve();
      if (stopped || version !== generation) return;
      setLive(false);
      if (preference.matches) { setPoster('front'); return; }
      try {
        const { createAvatarScene } = await import('../lib/avatarScene');
        if (stopped || version !== generation) return;
        scene.current = createAvatarScene(canvas.current,
          () => { if (!stopped && version === generation) setLive(true); },
          () => { if (!stopped && version === generation) setLive(false); });
        scene.current.look(pose.current.x, pose.current.y);
        scene.current.guitar(figure.current?.dataset.guitar === 'true');
        scene.current.visible(onScreen && !document.hidden);
      } catch { if (!stopped && version === generation) setLive(false); }
    }
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      scene.current?.visible(onScreen && !document.hidden);
    });
    observer.observe(figure.current);
    const visibility = () => scene.current?.visible(onScreen && !document.hidden);
    document.addEventListener('visibilitychange', visibility);
    preference.addEventListener('change', setup);
    setup();
    return () => {
      stopped = true; generation++;
      observer.disconnect();
      document.removeEventListener('visibilitychange', visibility);
      preference.removeEventListener('change', setup);
      scene.current?.dispose(); scene.current = null;
    };
  }, []);

  function look(x, y) {
    if (reduced.current) return;
    pose.current = { x, y };
    scene.current?.look(x, y);
    setPoster(x < -0.28 ? 'left' : x > 0.28 ? 'right' : 'front');
    figure.current?.style.setProperty('--look-x', String(x));
    figure.current?.style.setProperty('--look-y', String(y));
  }
  function showGuitar(show) { setGuitar(show); scene.current?.guitar(show); }
  function move(event) {
    if (event.pointerType !== 'mouse' && !down.current) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const clamp = (value) => Math.max(-1, Math.min(1, value));
    look(clamp((event.clientX - bounds.left) / bounds.width * 2 - 1), clamp((event.clientY - bounds.top) / bounds.height * 2 - 1));
    if (down.current && Math.hypot(event.clientX - down.current.x, event.clientY - down.current.y) > 7) dragged.current = true;
  }
  return <figure className="avatar-figure" ref={figure} data-guitar={guitar}>
    <button type="button" className="avatar-stage" data-live={live} data-photo={photo}
      aria-label={photo ? 'Show illustrated portrait of Justin' : 'Show original portrait of Justin'}
      aria-pressed={photo} aria-describedby="avatar-help"
      aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Home Enter Space"
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') showGuitar(true); }}
      onFocus={(event) => { if (event.currentTarget.matches(':focus-visible')) showGuitar(true); }}
      onPointerMove={move}
      onPointerDown={(event) => { down.current = { x: event.clientX, y: event.clientY }; dragged.current = false; }}
      onPointerUp={() => { down.current = null; }}
      onPointerCancel={() => { down.current = null; dragged.current = false; look(0, 0); }}
      onPointerLeave={() => { down.current = null; look(0, 0); showGuitar(false); }}
      onBlur={() => { look(0, 0); showGuitar(false); }}
      onClick={() => { if (dragged.current) { dragged.current = false; return; } setPhoto((value) => !value); }}
      onKeyDown={(event) => {
        const { x, y } = pose.current;
        const next = { ArrowLeft: [Math.max(-1, x - 0.5), y], ArrowRight: [Math.min(1, x + 0.5), y], ArrowUp: [x, Math.max(-1, y - 0.6)], ArrowDown: [x, Math.min(1, y + 0.6)], Home: [0, 0] }[event.key];
        if (next) { event.preventDefault(); look(...next); }
      }}>
      <span className="avatar-disc" aria-hidden="true" />
      <span className="avatar-sculpt portrait-turn">
        <span className="portrait-face" aria-hidden={photo}>
          <img className="avatar-poster" src={`/design/avatar-${guitar ? 'guitar' : poster}.webp`} width="620" height="659" alt="Illustrated portrait of Justin" fetchPriority="high" draggable="false" />
          <canvas ref={canvas} className="avatar-canvas" aria-hidden="true" />
        </span>
        <img className="portrait-cutout" src="/design/portrait.webp" alt="Justin wearing glasses and a tan jacket" draggable="false" aria-hidden={!photo} />
      </span>
    </button>
    <figcaption id="avatar-help" className="sr-only">Hover or focus to reveal a guitar. Click, tap, or press Enter to switch between the avatar and photograph. Arrow keys turn the avatar.</figcaption>
  </figure>;
}
