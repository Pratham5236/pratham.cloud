"use client";

import { useRef, useEffect } from "react";

export function GridBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const isDark = () => document.documentElement.classList.contains("dark");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const draw = () => {
      if (!ctx) return;
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      const dark = isDark();
      const dotColor = dark ? [255, 255, 255] : [0, 0, 0];
      const lineColor = dark ? [120, 200, 220] : [50, 140, 170];

      const spacing = 60;
      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);

      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          const x = i * spacing;
          const y = j * spacing;

          const cx = width / 2;
          const cy = height / 2;
          const dist = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2);
          const maxDist = Math.sqrt(cx ** 2 + cy ** 2);
          const phase = (dist / maxDist) * Math.PI * 2;

          const alpha = dark
            ? 0.03 + 0.04 * Math.sin(time * 0.001 + phase)
            : 0.04 + 0.04 * Math.sin(time * 0.001 + phase);

          ctx.fillStyle = `rgba(${dotColor[0]}, ${dotColor[1]}, ${dotColor[2]}, ${alpha})`;
          ctx.fillRect(x - 0.5, y - 0.5, 1, 1);
        }
      }

      const lineCount = 2;
      for (let i = 0; i < lineCount; i++) {
        const progress = ((time * 0.00008 + i * 0.5) % 1);
        const startX = progress * width;
        const startY = 0;
        const endX = width - progress * width;
        const endY = height;

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        const lineAlpha = dark
          ? 0.004 + 0.003 * Math.sin(time * 0.0003 + i)
          : 0.006 + 0.004 * Math.sin(time * 0.0003 + i);
        ctx.strokeStyle = `rgba(${lineColor[0]}, ${lineColor[1]}, ${lineColor[2]}, ${lineAlpha})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      time += 16;
      animationId = requestAnimationFrame(draw);
    };

    resize();
    draw();

    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    />
  );
}
