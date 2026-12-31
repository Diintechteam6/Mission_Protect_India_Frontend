import { useEffect, useRef } from 'react';

export function HeroWaterEffect() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const pointer = {
      x: -999,
      y: -999,
      hasPrev: false,
    };

    const trail = [];
    const wakes = [];
    const ripples = [];

    function spawnWake(x, y, angle, speed) {
      const spread = 0.56; // ~32 deg Kelvin V-wake angle
      const push = Math.min(speed * 0.14, 2.2) + 0.6;

      // Left & right parting water crests
      [-1, 1].forEach((side) => {
        const outAngle = angle + Math.PI + side * spread;
        const perpAngle = outAngle + side * (Math.PI / 2);
        wakes.push({
          x,
          y,
          vx: Math.cos(perpAngle) * push * 0.55 + Math.cos(outAngle) * 0.35,
          vy: Math.sin(perpAngle) * push * 0.55 + Math.sin(outAngle) * 0.35,
          angle: outAngle,
          len: 10 + Math.min(speed * 0.6, 18),
          alpha: 0.48,
          age: 0,
          maxAge: 38,
        });
      });

      if (wakes.length > 90) wakes.splice(0, wakes.length - 90);
    }

    function spawnRipple(x, y, maxR, alpha) {
      ripples.push({
        x,
        y,
        r: 3,
        maxR,
        alpha,
        speed: 1.4,
      });
      if (ripples.length > 40) ripples.shift();
    }

    function handleMouseMove(e) {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      if (nx < 0 || ny < 0 || nx > rect.width || ny > rect.height) {
        pointer.hasPrev = false;
        return;
      }

      if (!pointer.hasPrev) {
        pointer.x = nx;
        pointer.y = ny;
        pointer.hasPrev = true;
        return;
      }

      const dx = nx - pointer.x;
      const dy = ny - pointer.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 3) {
        const angle = Math.atan2(dy, dx);
        trail.push({ x: nx, y: ny, age: 0, maxAge: 26 });
        if (trail.length > 28) trail.shift();

        if (dist > 7) {
          spawnWake(nx, ny, angle, dist);
        }
        if (dist > 14) {
          spawnRipple(nx, ny, 48 + Math.min(dist, 36), 0.32);
        }

        pointer.x = nx;
        pointer.y = ny;
      }
    }

    function handleMouseLeave() {
      pointer.hasPrev = false;
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    function animate() {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw smooth parting wake ribbon along cursor path
      for (let i = trail.length - 1; i >= 0; i -= 1) {
        trail[i].age += 1;
        if (trail[i].age >= trail[i].maxAge) {
          trail.splice(i, 1);
        }
      }

      if (trail.length > 2) {
        for (let i = 1; i < trail.length; i += 1) {
          const p0 = trail[i - 1];
          const p1 = trail[i];
          const life = 1 - p1.age / p1.maxAge;
          const progress = i / trail.length;

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(255, 255, 255, ${life * progress * 0.35})`;
          ctx.lineWidth = Math.max(1, (1 - progress) * 10 * life);
          ctx.lineCap = 'round';
          ctx.stroke();
        }
      }

      // 2. Draw V-shaped parting water crests
      for (let i = wakes.length - 1; i >= 0; i -= 1) {
        const w = wakes[i];
        w.age += 1;
        if (w.age >= w.maxAge) {
          wakes.splice(i, 1);
          continue;
        }
        w.x += w.vx;
        w.y += w.vy;
        w.vx *= 0.96;
        w.vy *= 0.96;
        w.len += 0.45;

        const life = 1 - w.age / w.maxAge;
        const ex = w.x + Math.cos(w.angle) * w.len;
        const ey = w.y + Math.sin(w.angle) * w.len;

        ctx.beginPath();
        ctx.moveTo(w.x, w.y);
        ctx.lineTo(ex, ey);
        ctx.strokeStyle = `rgba(255, 255, 255, ${w.alpha * life})`;
        ctx.lineWidth = 1.6 * life + 0.4;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Subtle Bhagwa-tinted secondary water shimmer
        ctx.beginPath();
        ctx.moveTo(w.x, w.y);
        ctx.lineTo(
          w.x + Math.cos(w.angle) * w.len * 0.75,
          w.y + Math.sin(w.angle) * w.len * 0.75
        );
        ctx.strokeStyle = `rgba(232, 107, 18, ${w.alpha * life * 0.55})`;
        ctx.lineWidth = 0.9 * life;
        ctx.stroke();
      }

      // 3. Draw expanding trailing water ripples
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rp = ripples[i];
        rp.r += rp.speed;
        const life = 1 - rp.r / rp.maxR;
        if (life <= 0) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${rp.alpha * life})`;
        ctx.lineWidth = 1.4 * life + 0.3;
        ctx.stroke();
      }

      animId = requestAnimationFrame(animate);
    }

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
    />
  );
}
