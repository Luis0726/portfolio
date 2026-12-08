"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";

type Scene = {
  command: string;
  output: string[];
};

type Frame = {
  command: string;
  output: string[];
};

const scenes: Scene[] = [
  {
    command: "kubectl get pods -n platform",
    output: [
      "NAME                     READY   STATUS    AGE",
      "api-7d9f8c6b5-2xk4p      1/1     Running   12d",
      "worker-5f6b7c8d9-9m2qv   1/1     Running   12d",
    ],
  },
  {
    command: "terraform apply -auto-approve",
    output: [
      "Plan: 3 to add, 0 to change, 0 to destroy.",
      "Apply complete! Resources: 3 added, 0 changed.",
      'Outputs: cluster_endpoint = "https://k8s.prod"',
    ],
  },
  {
    command: "argocd app sync platform",
    output: [
      "TIMESTAMP  NAME      STATUS  HEALTH",
      "12:04:31   platform  Synced  Healthy",
      "Sync successful · 3 resources updated",
    ],
  },
];

const TICK_MS = 50;
const INITIAL_TICKS = 10;
const OUTPUT_TICKS = 4;
const PAUSE_TICKS = 32;
const MAX_OUTPUT_LINES = Math.max(...scenes.map((scene) => scene.output.length));

function subscribeToReducedMotion(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

function buildFrames() {
  const frames: Frame[] = [];

  for (let tick = 0; tick < INITIAL_TICKS; tick++) {
    frames.push({ command: "", output: [] });
  }

  for (const scene of scenes) {
    for (let index = 1; index <= scene.command.length; index++) {
      frames.push({ command: scene.command.slice(0, index), output: [] });
    }

    for (let index = 1; index <= scene.output.length; index++) {
      for (let tick = 0; tick < OUTPUT_TICKS; tick++) {
        frames.push({
          command: scene.command,
          output: scene.output.slice(0, index),
        });
      }
    }

    for (let tick = 0; tick < PAUSE_TICKS; tick++) {
      frames.push({ command: scene.command, output: scene.output });
    }
  }

  const reducedFrameIndex = frames.findIndex(
    (frame) =>
      frame.command === scenes[0].command &&
      frame.output.length === scenes[0].output.length,
  );

  return { frames, reducedFrameIndex };
}

export default function PlatformTerminal() {
  const { frames, reducedFrameIndex } = useMemo(() => buildFrames(), []);
  // Arranca mostrando la primera escena completa para que el HTML inicial
  // tenga contenido incluso antes de hidratar.
  const [frameIndex, setFrameIndex] = useState(reducedFrameIndex);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const interval = window.setInterval(() => {
      setFrameIndex((current) => (current + 1) % frames.length);
    }, TICK_MS);

    return () => window.clearInterval(interval);
  }, [frames, prefersReducedMotion]);

  const frame = prefersReducedMotion
    ? frames[reducedFrameIndex]
    : frames[frameIndex];

  return (
    <div
      aria-hidden="true"
      className="mt-12 w-full max-w-2xl overflow-hidden rounded-xl border border-foreground/15 bg-foreground/5 text-left"
    >
      <div className="flex items-center gap-2 border-b border-foreground/10 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
        <span className="ml-2 font-mono text-[11px] text-foreground/50">
          platform@luis:~$
        </span>
        <span className="ml-auto flex items-center gap-1.5 font-mono text-[11px] text-foreground/50">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500 motion-reduce:animate-none" />
          k8s-prod
        </span>
      </div>

      <pre className="overflow-x-auto px-4 py-4 font-mono text-xs leading-6 sm:text-sm">
        <span className="text-emerald-600 dark:text-emerald-400">$</span>{" "}
        <span>{frame.command}</span>
        <span className="animate-pulse motion-reduce:animate-none">█</span>
        {"\n"}
        {Array.from({ length: MAX_OUTPUT_LINES }, (_, index) => (
          <span key={index} className="block text-foreground/70">
            {frame.output[index] ?? "\u00A0"}
          </span>
        ))}
      </pre>
    </div>
  );
}
