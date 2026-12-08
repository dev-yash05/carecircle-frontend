/**
 * Fluid physics & gesture utilities (Apple WWDC Designing Fluid Interfaces).
 * Zero dependencies; runs on requestAnimationFrame + direct DOM transforms.
 */

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Progressive boundary resistance — real things slow before they stop.
 */
export function rubberband(overshoot: number, dimension: number, constant = 0.55): number {
  const abs = Math.abs(overshoot);
  if (dimension <= 0) return 0;
  const result = (abs * dimension * constant) / (dimension + constant * abs);
  return overshoot < 0 ? -result : result;
}

/**
 * Exponential-decay momentum projection (px/s -> projected px delta).
 */
export function project(initialVelocityPxPerSec: number, decelerationRate = 0.998): number {
  return ((initialVelocityPxPerSec / 1000) * decelerationRate) / (1 - decelerationRate);
}

export interface SpringOptions {
  from: number;
  to: number;
  velocity?: number;
  /** 1.0 = critically damped (no bounce); 0.8 = slight momentum bounce */
  dampingRatio?: number;
  /** Approximate settle response in seconds (0.3–0.45 typical) */
  response?: number;
  onUpdate: (value: number) => void;
  onComplete?: () => void;
}

/**
 * Interruptible harmonic spring animation parameterized by dampingRatio + response.
 * Returns a cancel() function that stops the animation immediately.
 */
export function animateSpring({
  from,
  to,
  velocity = 0,
  dampingRatio = 1,
  response = 0.35,
  onUpdate,
  onComplete,
}: SpringOptions): () => void {
  if (prefersReducedMotion() || Math.abs(to - from) < 0.5 && Math.abs(velocity) < 5) {
    onUpdate(to);
    onComplete?.();
    return () => {};
  }

  const stiffness = Math.pow((2 * Math.PI) / Math.max(response, 0.08), 2);
  const damping = (4 * Math.PI * dampingRatio) / Math.max(response, 0.08);

  let position = from;
  let vel = velocity;
  let lastTime = performance.now();
  let rafId = 0;
  let cancelled = false;

  const step = (now: number) => {
    if (cancelled) return;

    const dt = Math.min((now - lastTime) / 1000, 0.032);
    lastTime = now;

    if (dt > 0) {
      const displacement = position - to;
      const springForce = -stiffness * displacement;
      const dampingForce = -damping * vel;
      const acceleration = springForce + dampingForce;

      vel += acceleration * dt;
      position += vel * dt;
    }

    onUpdate(position);

    const settled = Math.abs(to - position) < 0.4 && Math.abs(vel) < 8;
    if (settled) {
      onUpdate(to);
      onComplete?.();
      return;
    }

    rafId = requestAnimationFrame(step);
  };

  rafId = requestAnimationFrame(step);

  return () => {
    cancelled = true;
    cancelAnimationFrame(rafId);
  };
}
