import { useEffect, useRef } from "react";

type Particle = {
  r: number;
  a: number;
  speed: number;
  len: number;
  w: number;
  hue: number;
  sat: number;
  light: number;
  alpha: number;
  arm: number;
};

export function BlackHoleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    let cx = 0;
    let cy = 0;
    let particles: Particle[] = [];
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let running = true;

    const spawn = () => {
      const isMobile = w < 768;
      const n = reduced ? 280 : isMobile ? 1100 : 3800;
      particles = [];
      for (let i = 0; i < n; i++) {
        const r = Math.pow(Math.random(), 0.52) * 0.9 + 0.1;
        const speed =
          (0.0018 + 0.0046 / Math.pow(r, 1.18)) * (0.65 + Math.random() * 0.7);
        let hue: number;
        let sat: number;
        let light: number;
        let alpha: number;
        if (r < 0.2) {
          hue = 40 + Math.random() * 14;
          sat = 85 + Math.random() * 15;
          light = 78 + Math.random() * 16;
          alpha = 0.92;
        } else if (r < 0.34) {
          hue = 28 + Math.random() * 20;
          sat = 88 + Math.random() * 12;
          light = 56 + Math.random() * 16;
          alpha = 0.84;
        } else if (r < 0.5) {
          hue = 12 + Math.random() * 28;
          sat = 65 + Math.random() * 25;
          light = 52 + Math.random() * 14;
          alpha = 0.68;
        } else if (r < 0.66) {
          hue = 280 + Math.random() * 50;
          sat = 35 + Math.random() * 30;
          light = 58 + Math.random() * 14;
          alpha = 0.52;
        } else {
          hue = 200 + Math.random() * 28;
          sat = 72 + Math.random() * 22;
          light = 48 + Math.random() * 18;
          alpha = 0.42 + Math.random() * 0.28;
        }
        particles.push({
          r,
          a: Math.random() * Math.PI * 2,
          speed: speed * (reduced ? 0.15 : 1),
          len: 0.035 + Math.random() * 0.11 + (1 - r) * 0.05,
          w: r < 0.22 ? 1.5 + Math.random() * 1.3 : 0.55 + Math.random() * 1.15,
          hue,
          sat,
          light,
          alpha,
          arm: Math.floor(Math.random() * 3),
        });
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      if (w < 2 || h < 2) return;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = w * 0.5;
      cy = h * 0.4;
      spawn();
    };

    const onMove = (e: MouseEvent) => {
      if (w === 0) return;
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const drawGroup = (front: boolean, scale: number, tilt: number, yaw: number) => {
      for (const p of particles) {
        p.a += p.speed;
        const a = p.a;
        const sin = Math.sin(a);
        const isFront = sin > 0.02;
        if (isFront !== front) continue;

        const spiral =
          0.5 + 0.5 * Math.sin(a * 2.05 - Math.log(p.r + 0.04) * 5.4 + p.arm * 2.094);
        const cos = Math.cos(a + yaw);
        const x = cos * p.r;
        const z = sin * p.r;
        const px = cx + x * scale;
        const py = cy + z * scale * tilt;
        const a2 = a - p.len * (0.7 + spiral * 0.5);
        const px2 = cx + Math.cos(a2 + yaw) * p.r * scale;
        const py2 = cy + Math.sin(a2) * p.r * scale * tilt;
        const doppler = 1 + 0.32 * cos * (1 - p.r);
        const depth = 0.5 + 0.5 * (z * 0.5 + 0.5);
        const alpha = p.alpha * depth * (0.4 + spiral * 0.75);

        ctx.strokeStyle = `hsla(${p.hue}, ${p.sat}%, ${Math.min(96, p.light * doppler)}%, ${alpha})`;
        ctx.lineWidth = p.w * (p.r < 0.2 ? 1.25 : 1) * depth;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(px2, py2);
        ctx.lineTo(px, py);
        ctx.stroke();
      }
    };

    const draw = () => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      mouse.x += (mouse.tx - mouse.x) * 0.035;
      mouse.y += (mouse.ty - mouse.y) * 0.035;

      const scale = Math.min(w, h * 1.4) * 0.54;
      const tilt = 0.3 + mouse.y * 0.028;
      const yaw = mouse.x * 0.1;

      const glow = ctx.createRadialGradient(cx, cy, scale * 0.04, cx, cy, scale * 1.2);
      glow.addColorStop(0, "rgba(255, 210, 90, 0.08)");
      glow.addColorStop(0.22, "rgba(255, 150, 40, 0.045)");
      glow.addColorStop(0.55, "rgba(70, 110, 255, 0.055)");
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      drawGroup(false, scale, tilt, yaw);

      const holeR = scale * 0.108;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, 0.9 + tilt * 0.15);

      const corona = ctx.createRadialGradient(0, 0, holeR * 0.65, 0, 0, holeR * 1.7);
      corona.addColorStop(0, "rgba(0,0,0,0)");
      corona.addColorStop(0.58, "rgba(0,0,0,0)");
      corona.addColorStop(0.7, "rgba(255, 236, 170, 0.05)");
      corona.addColorStop(0.78, "rgba(255, 228, 150, 0.95)");
      corona.addColorStop(0.86, "rgba(255, 170, 50, 0.4)");
      corona.addColorStop(1, "rgba(255, 100, 20, 0)");
      ctx.fillStyle = corona;
      ctx.beginPath();
      ctx.arc(0, 0, holeR * 1.7, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#000";
      ctx.beginPath();
      ctx.arc(0, 0, holeR, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 220, 130, 0.45)";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();

      drawGroup(true, scale, tilt, yaw);

      raf = requestAnimationFrame(draw);
    };

    const onVis = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else {
        running = true;
        raf = requestAnimationFrame(draw);
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    raf = requestAnimationFrame(draw);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      aria-hidden
    />
  );
}
