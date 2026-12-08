"use client";

import * as React from "react";
import Link from "next/link";
import { ExclamationTriangleIcon, XMarkIcon } from "@/components/icons/heroicons";
import { animateSpring, project, rubberband } from "@/lib/gestures";
import { Button } from "@/components/ui/button";
import { useDashboardStore } from "@/lib/stores/dashboardStore";

interface AnomalyItemProps {
  id: string;
  patientId: string;
  patientName: string;
  anomalyType: string;
  onDismiss: (id: string) => void;
}

function SwipeableAnomalyRow({
  id,
  patientId,
  patientName,
  anomalyType,
  onDismiss,
}: AnomalyItemProps) {
  const rowRef = React.useRef<HTMLDivElement | null>(null);
  const drag = React.useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    currentX: number;
    samples: Array<{ x: number; t: number }>;
    cancelSpring: (() => void) | null;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    currentX: 0,
    samples: [],
    cancelSpring: null,
  });

  const applyTransform = React.useCallback((x: number) => {
    const el = rowRef.current;
    if (!el) return;
    drag.current.currentX = x;
    el.style.transform = `translateX(${x}px)`;
    const width = el.getBoundingClientRect().width || 320;
    const progress = Math.min(1, Math.max(0, x / (width * 0.6)));
    el.style.opacity = String(1 - progress * 0.75);
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("a, button")) return;
    if (drag.current.active) return;

    drag.current.cancelSpring?.();
    drag.current.active = true;
    drag.current.pointerId = e.pointerId;
    drag.current.startX = e.clientX - drag.current.currentX;
    drag.current.samples = [{ x: e.clientX, t: performance.now() }];

    try {
      rowRef.current?.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active || e.pointerId !== drag.current.pointerId) return;
    const rawX = e.clientX - drag.current.startX;
    const nextX = rawX < 0 ? rubberband(rawX, 180, 0.35) : rawX;

    drag.current.samples.push({ x: e.clientX, t: performance.now() });
    if (drag.current.samples.length > 5) drag.current.samples.shift();

    applyTransform(nextX);
  };

  const onPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active || e.pointerId !== drag.current.pointerId) return;
    drag.current.active = false;
    drag.current.pointerId = null;

    const el = rowRef.current;
    const width = el?.getBoundingClientRect().width || 320;
    const samples = drag.current.samples;
    let velocity = 0;
    if (samples.length >= 2) {
      const first = samples[0];
      const last = samples[samples.length - 1];
      const dt = (last.t - first.t) / 1000;
      if (dt > 0.004) velocity = (last.x - first.x) / dt;
    }

    const currentX = drag.current.currentX;
    const projectedX = currentX + project(velocity, 0.994);
    const shouldDismiss =
      currentX > width * 0.38 || velocity > 550 || (velocity > 150 && projectedX > width * 0.5);

    if (shouldDismiss) {
      drag.current.cancelSpring = animateSpring({
        from: currentX,
        to: width + 40,
        velocity,
        dampingRatio: 1,
        response: 0.25,
        onUpdate: applyTransform,
        onComplete: () => onDismiss(id),
      });
    } else {
      drag.current.cancelSpring = animateSpring({
        from: currentX,
        to: 0,
        velocity,
        dampingRatio: 0.82,
        response: 0.3,
        onUpdate: applyTransform,
      });
    }
  };

  return (
    <div
      ref={rowRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      style={{ touchAction: "pan-y" }}
      className="flex items-start justify-between gap-3 rounded-2xl border border-destructive/30 bg-destructive/8 px-4 py-3.5 shadow-sm"
    >
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-destructive/15 text-destructive">
          <ExclamationTriangleIcon className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="break-words text-sm font-medium text-destructive">
            {patientName} · {anomalyType}
          </p>
          <Link
            href={`/patients/${patientId}/vitals`}
            className="mt-0.5 inline-block text-xs font-medium text-destructive/85 underline-offset-2 hover:underline"
          >
            View vitals →
          </Link>
        </div>
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 shrink-0 text-destructive hover:bg-destructive/15"
        onClick={() => onDismiss(id)}
        aria-label="Dismiss anomaly"
      >
        <XMarkIcon className="h-4 w-4" />
      </Button>
    </div>
  );
}

export function AnomalyAlertBanner() {
  const anomalies = useDashboardStore((state) => state.anomalies);
  const dismissAnomaly = useDashboardStore((state) => state.dismissAnomaly);

  if (anomalies.length === 0) return null;

  return (
    <div className="space-y-2.5">
      {anomalies.map((anomaly) => (
        <SwipeableAnomalyRow
          key={anomaly.id}
          id={anomaly.id}
          patientId={anomaly.patientId}
          patientName={anomaly.patientName}
          anomalyType={anomaly.anomalyType}
          onDismiss={dismissAnomaly}
        />
      ))}
    </div>
  );
}
