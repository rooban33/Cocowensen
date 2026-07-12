import { useEffect, useRef } from "react";

// ─── Leaf shape variants ──────────────────────────────────────────────────────

function drawLeaf0(ctx: CanvasRenderingContext2D, s: number) {
  // Classic teardrop
  ctx.beginPath();
  ctx.moveTo(0, -s);
  ctx.bezierCurveTo( s * 0.9, -s * 0.4,  s * 0.9,  s * 0.5, 0,  s);
  ctx.bezierCurveTo(-s * 0.9,  s * 0.5, -s * 0.9, -s * 0.4, 0, -s);
  ctx.closePath();
}

function drawLeaf1(ctx: CanvasRenderingContext2D, s: number) {
  // Wide tropical
  ctx.beginPath();
  ctx.moveTo(0, -s);
  ctx.bezierCurveTo( s * 1.1, -s * 0.1,  s * 1.0,  s * 0.7, 0,  s * 0.6);
  ctx.bezierCurveTo(-s * 1.0,  s * 0.7, -s * 1.1, -s * 0.1, 0, -s);
  ctx.closePath();
}

function drawLeaf2(ctx: CanvasRenderingContext2D, s: number) {
  // Narrow willow
  ctx.beginPath();
  ctx.moveTo(0, -s);
  ctx.bezierCurveTo( s * 0.4, -s * 0.3,  s * 0.4,  s * 0.3, 0,  s);
  ctx.bezierCurveTo(-s * 0.4,  s * 0.3, -s * 0.4, -s * 0.3, 0, -s);
  ctx.closePath();
}

const DRAW = [drawLeaf0, drawLeaf1, drawLeaf2];

// ─── Types ────────────────────────────────────────────────────────────────────

interface Leaf {
  x: number; y: number;
  vx: number; vy: number;
  baseVx: number; baseVy: number;
  size: number;
  rotation: number;
  rotSpeed: number;
  opacity: number;
  color: string;
  variant: number;
  filled: boolean;
}

// ─── Component ────────────────────────────────────────────────────────────────

const InteractiveLeaves = ({
  count        = 65,
  primaryColor = "#4a7c59",
  accentColor  = "#2d5a3d",
}: {
  count?:        number;
  primaryColor?: string;
  accentColor?:  string;
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef   = useRef<HTMLDivElement>(null);
  const leavesRef = useRef<Leaf[]>([]);
  // Store mouse position in canvas-local coordinates
  const mouseRef  = useRef({ x: -9999, y: -9999, px: -9999, py: -9999 });
  const rafRef    = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const wrap   = wrapRef.current!;
    const ctx    = canvas.getContext("2d")!;

    const PALETTE = [
      primaryColor,
      accentColor,
      primaryColor + "dd",
      accentColor  + "bb",
      primaryColor + "99",
      "#6aab7c",
      "#3d6b4a",
    ];

    let W = 0, H = 0;

    const resize = () => {
      W = wrap.clientWidth;
      H = wrap.clientHeight;
      canvas.width  = W;
      canvas.height = H;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    // ── Spawn ──
    const spawn = (): Leaf => {
      const bvx = (Math.random() - 0.5) * 0.5;
      const bvy = (Math.random() - 0.5) * 0.5;
      return {
        x:        Math.random() * W,
        y:        Math.random() * H,
        vx:       bvx, vy: bvy,
        baseVx:   bvx, baseVy: bvy,
        size:     5 + Math.random() * 18,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.025,
        opacity:  0.10 + Math.random() * 0.28,
        color:    PALETTE[Math.floor(Math.random() * PALETTE.length)],
        variant:  Math.floor(Math.random() * 3),
        filled:   Math.random() > 0.35,
      };
    };
    leavesRef.current = Array.from({ length: count }, spawn);

    // ── Physics ──
    const RADIUS  = 160;
    const FORCE   = 14;
    const DAMPING = 0.88;
    let t = 0;

    const tick = () => {
      t += 0.01;
      ctx.clearRect(0, 0, W, H);

      const { x: mx, y: my, px: mpx, py: mpy } = mouseRef.current;
      const mvx = (mx - mpx) * 0.3;
      const mvy = (my - mpy) * 0.3;

      leavesRef.current.forEach((leaf) => {
        const dx   = leaf.x - mx;
        const dy   = leaf.y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < RADIUS && dist > 0.5) {
          const norm     = dist / RADIUS;
          const strength = FORCE * (1 - norm) * (1 - norm);
          leaf.vx += (dx / dist) * strength + mvx * 0.5;
          leaf.vy += (dy / dist) * strength + mvy * 0.5;
          leaf.rotSpeed += (Math.random() - 0.5) * 0.2;
        }

        // Dampen toward base
        leaf.vx = leaf.vx * DAMPING + leaf.baseVx * (1 - DAMPING);
        leaf.vy = leaf.vy * DAMPING + leaf.baseVy * (1 - DAMPING);
        leaf.rotSpeed *= 0.92;

        // Ambient drift
        leaf.vx += Math.sin(t * 0.7 + leaf.y * 0.005) * 0.012;
        leaf.vy += Math.cos(t * 0.5 + leaf.x * 0.005) * 0.010;

        leaf.x        += leaf.vx;
        leaf.y        += leaf.vy;
        leaf.rotation += leaf.rotSpeed;

        // Wrap
        const p = leaf.size + 5;
        if (leaf.x < -p)    leaf.x = W + p;
        if (leaf.x > W + p) leaf.x = -p;
        if (leaf.y < -p)    leaf.y = H + p;
        if (leaf.y > H + p) leaf.y = -p;

        // Draw
        ctx.save();
        ctx.translate(leaf.x, leaf.y);
        ctx.rotate(leaf.rotation);
        ctx.globalAlpha = leaf.opacity;

        DRAW[leaf.variant](ctx, leaf.size);

        if (leaf.filled) {
          ctx.fillStyle = leaf.color;
          ctx.fill();
          // vein
          ctx.globalAlpha = leaf.opacity * 0.3;
          ctx.beginPath();
          ctx.moveTo(0, -leaf.size * 0.85);
          ctx.lineTo(0,  leaf.size * 0.85);
          ctx.strokeStyle = "rgba(255,255,255,0.8)";
          ctx.lineWidth   = 0.6;
          ctx.stroke();
        } else {
          ctx.strokeStyle = leaf.color;
          ctx.lineWidth   = 1.2;
          ctx.stroke();
        }

        ctx.restore();
      });

      mouseRef.current.px = mx;
      mouseRef.current.py = my;

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    // ── Key fix: listen on WINDOW, convert to canvas-local coords ──
    const onMove = (e: MouseEvent) => {
      const rect = wrap.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
    };

    const onLeave = (e: MouseEvent) => {
      // Only reset if leaving the wrap element itself (not a child)
      const rect = wrap.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      if (cx < 0 || cy < 0 || cx > rect.width || cy > rect.height) {
        mouseRef.current = { x: -9999, y: -9999, px: -9999, py: -9999 };
      }
    };

    // Listen on window so pointer events on z-10 children (text, etc.) don't break tracking
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousemove", onLeave, { passive: true });

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousemove", onLeave);
    };
  }, [count, primaryColor, accentColor]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        pointerEvents: "none",  // let all clicks pass through
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

export default InteractiveLeaves;