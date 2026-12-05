import type { ReactNode } from "react";

/** Prerender stand-in. The real canvas never mounts, so WebGL and window are not touched. */
export function Canvas({ fallback }: { fallback?: ReactNode; children?: ReactNode }) {
  return (
    <div data-webgl-placeholder="true">
      {fallback ?? <p>Interactive 3D view. Enable JavaScript to run the simulator. The lesson text on this page stays available without it.</p>}
    </div>
  );
}

export function useFrame() {}

export function useThree() {
  return {
    camera: {},
    gl: { domElement: null },
    size: { width: 800, height: 600 },
    viewport: { width: 800, height: 600 },
  };
}
