import { useEffect, useRef } from 'react';

// An arrow cursor that turns toward the direction it is travelling,
// banking with speed, like the pointer AI agents use in a browser.
// chunky arrow with a notched back, tip pointing up (rotation 0)
const ARROW = 'M0 -9.5 L8.2 8.6 L0 4.6 L-8.2 8.6 Z';

export default function GyroscopeCursor({ color = '#4c29f5', size = 30 }) {
  const el = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    document.documentElement.classList.add('has-gyro-cursor');

    const node = el.current;
    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let angle = 0; // degrees; 0 = pointing up
    let targetAngle = 0;
    let stretch = 1;
    let visible = false;
    let raf;

    const onMove = (e) => {
      const dx = e.clientX - target.x;
      const dy = e.clientY - target.y;
      if (Math.hypot(dx, dy) > 2.5) {
        targetAngle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
      }
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        visible = true;
        pos.x = target.x;
        pos.y = target.y;
        node.style.opacity = '1';
      }
    };
    const onLeave = () => { visible = false; node.style.opacity = '0'; };
    const onOver = (e) => {
      node.classList.toggle('hot', !!e.target.closest?.('a, button, [role="button"]'));
    };

    const tick = () => {
      const vx = target.x - pos.x;
      const vy = target.y - pos.y;
      pos.x += vx * 0.35;
      pos.y += vy * 0.35;
      const speed = Math.hypot(vx, vy);

      // shortest-path angle easing
      let d = ((targetAngle - angle + 540) % 360) - 180;
      angle += d * 0.18;
      stretch += (1 + Math.min(speed / 60, 0.45) - stretch) * 0.2;

      node.style.transform =
        `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(${angle}deg) scale(${1 - (stretch - 1) * 0.35}, ${stretch})`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(tick);
    return () => {
      document.documentElement.classList.remove('has-gyro-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={el} className="gyro-cursor" aria-hidden="true" style={{ width: size, height: size }}>
      <svg viewBox="-16 -16 32 32" width={size} height={size}>
        {/* white outline drawn first, then the flat fill on top */}
        <path d={ARROW} fill="#fff" stroke="#fff" strokeWidth="6" strokeLinejoin="round" />
        <path d={ARROW} fill={color} stroke={color} strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
