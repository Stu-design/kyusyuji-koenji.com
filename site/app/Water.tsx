"use client";

import { useEffect, useRef } from "react";
import { createWaterProgram } from "./waterShader";

export default function Water() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const hero = canvas.parentElement!;
    const gl = canvas.getContext("webgl2", {
      antialias: false,
      depth: false,
      powerPreference: "low-power",
    });
    if (!gl || !window.ResizeObserver || !window.IntersectionObserver) return;
    const program = createWaterProgram(gl);
    if (!program) return;
    gl.useProgram(program);
    const resolution = gl.getUniformLocation(program, "resolution");
    const time = gl.getUniformLocation(program, "time");
    const drops = [0, 1, 2].map((i) =>
      gl.getUniformLocation(program, `drops[${i}]`),
    );
    drops.forEach((location) => gl.uniform3f(location, 0, 0, -20));

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    let previous = 0;
    let elapsed = 0;
    let nextDrop = 0;

    const draw = () => {
      gl.uniform1f(time, elapsed);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const size = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      // Limit fragment work on high-density phones and large monitors.
      const scale = Math.min(
        devicePixelRatio,
        2,
        Math.sqrt(1_500_000 / (width * height)),
      );
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolution, canvas.width, canvas.height);
      draw();
    });

    function tick(now: number) {
      // Slow the waves down and resume from the last visible frame.
      elapsed += Math.min(now - previous, 64) * 0.00076;
      previous = now;
      draw();
      frame = requestAnimationFrame(tick);
    }

    function update() {
      cancelAnimationFrame(frame);
      if (visible && !motion.matches && !document.hidden) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }

    const drop = (event: MouseEvent) => {
      if (
        motion.matches ||
        (event.target instanceof Element && event.target.closest("a"))
      )
        return;
      const rect = canvas.getBoundingClientRect();
      gl.uniform3f(
        drops[nextDrop],
        (event.clientX - rect.left) / rect.width,
        (event.clientY - rect.top) / rect.height,
        elapsed,
      );
      nextDrop = (nextDrop + 1) % drops.length;
    };

    // Touching the viewport edge can count as intersecting even with no pixels visible.
    const view = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.001;
        update();
      },
      { threshold: 0.001 },
    );
    size.observe(canvas);
    view.observe(canvas);
    hero.addEventListener("click", drop);
    document.addEventListener("visibilitychange", update);
    motion.addEventListener("change", update);

    function stop() {
      cancelAnimationFrame(frame);
      view.disconnect();
      size.disconnect();
      hero.removeEventListener("click", drop);
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", update);
    }
    canvas.addEventListener("webglcontextlost", stop);
    return () => {
      stop();
      canvas.removeEventListener("webglcontextlost", stop);
      gl.deleteProgram(program);
    };
  }, []);

  return <canvas className="hero-water" aria-hidden="true" ref={ref} />;
}
