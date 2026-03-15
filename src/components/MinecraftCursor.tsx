import { useEffect, useRef, useState } from "react";

// Minecraft torch pixel art — each entry is [x, y, color]
// Rendered on a 10x16 grid (scaled up 3x → 30x48 px canvas)
const TORCH_PIXELS: [number, number, string][] = [
  // Flame top (white-yellow core)
  [4, 0, "#fff9c4"],
  // Flame (orange/yellow)
  [3, 1, "#ffcc02"], [4, 1, "#ffcc02"], [5, 1, "#ffcc02"],
  [3, 2, "#ff9e00"], [4, 2, "#ffcc02"], [5, 2, "#ff9e00"],
  [2, 2, "#ff9e00"],
  [3, 3, "#ff7b00"], [4, 3, "#ff9e00"], [5, 3, "#ff7b00"],
  // Torch head (dark brown)
  [3, 4, "#4e2800"], [4, 4, "#6b3a00"], [5, 4, "#4e2800"],
  [3, 5, "#6b3a00"], [4, 5, "#7a4200"], [5, 5, "#6b3a00"],
  // Torch stick (brown)
  [4, 6, "#7a4200"],
  [4, 7, "#7a4200"],
  [4, 8, "#6b3a00"],
  [4, 9, "#7a4200"],
  [4, 10, "#6b3a00"],
  [4, 11, "#7a4200"],
  [4, 12, "#6b3a00"],
];

const SCALE = 3;
const COLS = 10;
const ROWS = 13;
const W = COLS * SCALE;
const H = ROWS * SCALE;

export default function MinecraftCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const posRef = useRef({ x: -200, y: -200 });
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [flicker, setFlicker] = useState(0);
  const animFrameRef = useRef<number>(0);

  // Draw torch onto canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, W, H);

    const flickerShift = [-1, 0, 1][flicker % 3];

    TORCH_PIXELS.forEach(([px, py, color]) => {
      // Apply flicker only to flame pixels (py <= 3)
      const drawX = py <= 3 ? px + flickerShift : px;
      if (drawX < 0 || drawX >= COLS) return;
      ctx.fillStyle = color;
      ctx.fillRect(drawX * SCALE, py * SCALE, SCALE, SCALE);
    });
  }, [flicker]);

  // Track mouse position using a ref for performance, update state for render
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  // Animate position (RAF loop) + flicker timer
  useEffect(() => {
    let last = 0;
    let flickerTimer = 0;

    const loop = (ts: number) => {
      const dt = ts - last;
      last = ts;
      flickerTimer += dt;
      if (flickerTimer > 120) {
        flickerTimer = 0;
        setFlicker((f) => f + 1);
      }
      setPos({ ...posRef.current });
      animFrameRef.current = requestAnimationFrame(loop);
    };
    animFrameRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={W}
      height={H}
      style={{
        position: "fixed",
        left: pos.x,
        top: pos.y,
        width: W,
        height: H,
        pointerEvents: "none",
        zIndex: 99999,
        imageRendering: "pixelated",
        transform: "translate(-4px, -2px)",
      }}
    />
  );
}
