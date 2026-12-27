"use client";

import { useEffect, useRef } from "react";
import { colors } from "@juneeth/tokens";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

export function TransformationCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = 480;
    const height = 220;
    canvas.width = width;
    canvas.height = height;

    const particles: Particle[] = Array.from({ length: 28 }, (_, i) => ({
      x: ((i * 53) % width) + 10,
      y: ((i * 37) % height) + 10,
      vx: ((i % 5) - 2) * 0.35 || 0.25,
      vy: ((i % 3) - 1) * 0.35 || -0.25,
      radius: (i % 3) + 2,
    }));

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, width, height);

      for (const p of particles) {
        if (pointerRef.current.active) {
          const dx = pointerRef.current.x - p.x;
          const dy = pointerRef.current.y - p.y;
          p.x += dx * 0.025;
          p.y += dy * 0.025;
        } else {
          p.x += p.vx;
          p.y += p.vy;
        }

        if (p.x < 8 || p.x > width - 8) p.vx *= -1;
        if (p.y < 8 || p.y > height - 8) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = colors.emeraldLive;
        ctx.fill();
      }

      ctx.strokeStyle = "rgba(52, 211, 153, 0.22)";
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dist = Math.hypot(
            particles[i].x - particles[j].x,
            particles[i].y - particles[j].y
          );
          if (dist < 80) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 p-4 text-white">
      <div className="mb-2 flex items-center justify-between text-[11px] font-bold tracking-widest text-emerald-300">
        <span>THE TRANSFORMATION · CHAOS → ALIGNMENT</span>
        <span className="text-slate-400">Move cursor to align</span>
      </div>
      <canvas
        ref={canvasRef}
        aria-label="Interactive Agile Transformation particle visualization"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          pointerRef.current = {
            x: ((e.clientX - rect.left) / rect.width) * 480,
            y: ((e.clientY - rect.top) / rect.height) * 220,
            active: true,
          };
        }}
        onMouseLeave={() => {
          pointerRef.current.active = false;
        }}
        className="h-44 w-full rounded-xl"
      />
    </div>
  );
}
