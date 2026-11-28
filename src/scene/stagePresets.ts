import * as THREE from "three";
import { CALIBRE_LAYERS } from "@/core/horologyCatalog";
import type { StageScrollTelemetry } from "@/core/stageScrollTelemetry";

export interface ContinuousStagePose {
  cameraPosition: [number, number, number];
  lookAtTarget: [number, number, number];
  fov: number;
  groupPosition: [number, number, number];
  groupRotation: [number, number, number];
  groupScale: number;
  explodeSpread: number;
  interactiveOrbit: boolean;
}

const smoothRange = (value: number, edge0: number, edge1: number): number => {
  const t = THREE.MathUtils.clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};

const lerpTuple3 = (
  a: [number, number, number],
  b: [number, number, number],
  t: number,
): [number, number, number] => [
  THREE.MathUtils.lerp(a[0], b[0], t),
  THREE.MathUtils.lerp(a[1], b[1], t),
  THREE.MathUtils.lerp(a[2], b[2], t),
];

export const evaluateScrollStagePose = (telemetry: StageScrollTelemetry): ContinuousStagePose => {
  // Base Chapter 01 — Showcase Pose
  let cameraPosition: [number, number, number] = [0, 0.14, 6.3];
  let lookAtTarget: [number, number, number] = [0, 0, 0];
  let fov = 36;
  let groupPosition: [number, number, number] = [0, 0.02, 0];
  let groupRotation: [number, number, number] = [0.20, -0.30, 0.05];
  let groupScale = 0.90;
  let explodeSpread = 0;

  // Hotspot nudge exclusively on Showcase
  if (telemetry.activeChapterId === "showcase" && telemetry.focusedHotspotId) {
    if (telemetry.focusedHotspotId === "sunray-dial") {
      cameraPosition = [0.1, -0.04, 5.75];
      lookAtTarget = [0, 0.02, 0];
      groupRotation = [0.22, -0.18, 0.03];
    } else if (telemetry.focusedHotspotId === "sapphire-dome") {
      cameraPosition = [-0.22, 0.34, 5.85];
      lookAtTarget = [0, 0.06, 0];
      groupRotation = [0.36, -0.46, -0.04];
    } else if (telemetry.focusedHotspotId === "monobloc-case") {
      cameraPosition = [0.24, 0.18, 5.8];
      lookAtTarget = [0.12, 0.02, 0];
      groupRotation = [0.16, -0.42, 0.04];
    }
  }

  // Transition 1: Showcase -> Calibre (Exploded Horizontal Profile inside Middle 55% Band)
  const enterCalibre = smoothRange(telemetry.calibreProgress, 0.0, 0.25);
  const calibreExplosion =
    smoothRange(telemetry.calibreProgress, 0.12, 0.42) *
    (1 - smoothRange(telemetry.materialsProgress, 0.0, 0.24));

  if (enterCalibre > 0) {
    const layerIdx = CALIBRE_LAYERS.findIndex((l) => l.id === telemetry.focusedLayerId);
    const layerOffsetNudge = layerIdx >= 0 ? (layerIdx - 2.5) * 0.16 : 0;

    cameraPosition = lerpTuple3(cameraPosition, [layerOffsetNudge * 0.45, 0.18, 6.95], enterCalibre);
    lookAtTarget = lerpTuple3(lookAtTarget, [layerOffsetNudge * 0.35, 0.02, 0], enterCalibre);
    fov = THREE.MathUtils.lerp(fov, 35, enterCalibre);
    groupPosition = lerpTuple3(groupPosition, [0, 0.03, 0], enterCalibre);
    groupRotation = lerpTuple3(groupRotation, [0.14, Math.PI / 2 - 0.16, 0], enterCalibre);
    groupScale = THREE.MathUtils.lerp(groupScale, 0.77, enterCalibre);
    explodeSpread = THREE.MathUtils.lerp(explodeSpread, calibreExplosion, enterCalibre);
  }

  // Transition 2: Calibre -> Materials (Alabaster 3-Beat Macro inside Strict Right 50% Safe-Zone)
  const enterMaterials = smoothRange(telemetry.materialsProgress, 0.0, 0.28);
  if (enterMaterials > 0) {
    const mp = telemetry.materialsProgress;
    // Beat 1: Titanium Lugs & Bezel (0..0.38) -> Beat 2: 18K Rose-Gold Bridges (0.38..0.72) -> Beat 3: Domed Sapphire (0.72..1.0)
    const beat1To2 = smoothRange(mp, 0.30, 0.50);
    const beat2To3 = smoothRange(mp, 0.64, 0.84);

    let macroRot: [number, number, number] = [0.24, -0.62, -0.06];
    let macroLookAt: [number, number, number] = [0.16, 0.14, 0];
    let macroExplode = 0.08;

    macroRot = lerpTuple3(macroRot, [0.10, -0.16, 0.02], beat1To2);
    macroLookAt = lerpTuple3(macroLookAt, [0.18, 0.0, 0], beat1To2);
    macroExplode = THREE.MathUtils.lerp(macroExplode, 0.16, beat1To2);

    macroRot = lerpTuple3(macroRot, [0.36, 0.44, -0.07], beat2To3);
    macroLookAt = lerpTuple3(macroLookAt, [0.16, -0.04, 0], beat2To3);
    macroExplode = THREE.MathUtils.lerp(macroExplode, 0.08, beat2To3);

    cameraPosition = lerpTuple3(cameraPosition, [0, 0.08, 5.85], enterMaterials);
    lookAtTarget = lerpTuple3(lookAtTarget, macroLookAt, enterMaterials);
    fov = THREE.MathUtils.lerp(fov, 33, enterMaterials);
    groupPosition = lerpTuple3(groupPosition, [1.46, 0.0, 0], enterMaterials);
    groupRotation = lerpTuple3(groupRotation, macroRot, enterMaterials);
    groupScale = THREE.MathUtils.lerp(groupScale, 0.86, enterMaterials);
    explodeSpread = THREE.MathUtils.lerp(explodeSpread, macroExplode, enterMaterials);
  }

  // Transition 3: Materials -> Atelier (Centered ~18% Smaller 360° Inspection Stage)
  const enterAtelier = smoothRange(telemetry.atelierProgress, 0.0, 0.32);
  if (enterAtelier > 0) {
    const atelierExplode = telemetry.atelierExploded ? 0.85 : 0;
    cameraPosition = lerpTuple3(
      cameraPosition,
      [0, 0.04, telemetry.atelierExploded ? 6.65 : 6.15],
      enterAtelier,
    );
    lookAtTarget = lerpTuple3(lookAtTarget, [0, 0.03, 0], enterAtelier);
    fov = THREE.MathUtils.lerp(fov, 36, enterAtelier);
    groupPosition = lerpTuple3(groupPosition, [0, 0.03, 0], enterAtelier);
    groupRotation = lerpTuple3(
      groupRotation,
      telemetry.atelierExploded ? [0.16, Math.PI / 2 - 0.28, 0] : [0.12, 0.16, 0],
      enterAtelier,
    );
    groupScale = THREE.MathUtils.lerp(groupScale, 0.82, enterAtelier);
    explodeSpread = THREE.MathUtils.lerp(explodeSpread, atelierExplode, enterAtelier);
  }

  return {
    cameraPosition,
    lookAtTarget,
    fov,
    groupPosition,
    groupRotation,
    groupScale,
    explodeSpread,
    interactiveOrbit: telemetry.activeChapterId === "atelier",
  };
};
