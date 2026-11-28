import { useEffect, useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getFinishById, type WatchFinishId } from "@/core/horologyCatalog";
import { stageScrollTelemetry } from "@/core/stageScrollTelemetry";
import { useMaisonState } from "@/core/useMaisonState";
import { evaluateScrollStagePose } from "../stagePresets";

interface RealTimepieceProps {
  activeFinish: WatchFinishId;
  selectedLayerId: string;
  reducedMotion: boolean;
}

interface EditionMetallicPalette {
  metalHex: string;
  metalRoughness: number;
  metalMetalness: number;
  metalClearcoat: number;
  coverHex: string;
  coverRoughness: number;
  coverMetalness: number;
  accentHex: string;
  accentRoughness: number;
  accentMetalness: number;
  dialHex: string;
  dialRoughness: number;
  strapHex: string;
}

const EDITION_METALLIC_PALETTE: Record<WatchFinishId, EditionMetallicPalette> = {
  // Default: Deep Obsidian Black DLC / Ceramic with warm 18K 5N rose-gold accents & crisp detail contrast
  "obsidian-titanium": {
    metalHex: "#0d0f13",
    metalRoughness: 0.22,
    metalMetalness: 0.86,
    metalClearcoat: 0.34,
    coverHex: "#151820",
    coverRoughness: 0.26,
    coverMetalness: 0.88,
    accentHex: "#dfb07f",
    accentRoughness: 0.11,
    accentMetalness: 0.96,
    dialHex: "#111622",
    dialRoughness: 0.28,
    strapHex: "#090b10",
  },
  "rose-gold-18k": {
    metalHex: "#d8a070",
    metalRoughness: 0.11,
    metalMetalness: 0.96,
    metalClearcoat: 0.35,
    coverHex: "#c99264",
    coverRoughness: 0.24,
    coverMetalness: 0.92,
    accentHex: "#ecc196",
    accentRoughness: 0.10,
    accentMetalness: 0.96,
    dialHex: "#161210",
    dialRoughness: 0.30,
    strapHex: "#140d09",
  },
  "midnight-sapphire": {
    metalHex: "#31466f",
    metalRoughness: 0.14,
    metalMetalness: 0.92,
    metalClearcoat: 0.44,
    coverHex: "#273959",
    coverRoughness: 0.25,
    coverMetalness: 0.90,
    accentHex: "#d4dff2",
    accentRoughness: 0.10,
    accentMetalness: 0.96,
    dialHex: "#192d4d",
    dialRoughness: 0.32,
    strapHex: "#081224",
  },
};

interface LayerExplodeMapping {
  layerId: string;
  worldOffsetZ: number;
}

const MESH_LAYER_MAP: Record<string, LayerExplodeMapping> = {
  strap_bent: { layerId: "strap", worldOffsetZ: -2.08 },
  stitches_bent: { layerId: "strap", worldOffsetZ: -2.08 },
  buckle: { layerId: "strap", worldOffsetZ: -2.08 },
  buckle_tongue: { layerId: "strap", worldOffsetZ: -2.08 },
  cover: { layerId: "caseback", worldOffsetZ: -1.24 },
  case: { layerId: "case", worldOffsetZ: -0.34 },
  buttons: { layerId: "case", worldOffsetZ: -0.34 },
  crown: { layerId: "case", worldOffsetZ: -0.34 },
  date: { layerId: "date", worldOffsetZ: 0.42 },
  clockface: { layerId: "dial", worldOffsetZ: 1.05 },
  hands_shaft: { layerId: "dial", worldOffsetZ: 1.24 },
  hand_small1: { layerId: "dial", worldOffsetZ: 1.28 },
  hand_small2: { layerId: "dial", worldOffsetZ: 1.28 },
  hand_small3: { layerId: "dial", worldOffsetZ: 1.28 },
  hand_hour: { layerId: "dial", worldOffsetZ: 1.28 },
  hand_hour_middle: { layerId: "dial", worldOffsetZ: 1.28 },
  hand_minute: { layerId: "dial", worldOffsetZ: 1.32 },
  hand_minute_middle: { layerId: "dial", worldOffsetZ: 1.32 },
  hand_second: { layerId: "dial", worldOffsetZ: 1.36 },
  glass: { layerId: "crystal", worldOffsetZ: 2.02 },
};

type FinishRole = "primary-metal" | "cover-metal" | "accent-metal" | "hand-accent" | null;

const getMeshFinishRole = (meshName: string): FinishRole => {
  if (meshName === "case" || meshName === "buckle") return "primary-metal";
  if (meshName === "cover") return "cover-metal";
  if (meshName === "crown" || meshName === "buttons" || meshName === "buckle_tongue") {
    return "accent-metal";
  }
  if (
    meshName === "hand_second" ||
    meshName === "hand_hour_middle" ||
    meshName === "hand_minute_middle" ||
    meshName === "hand_small1" ||
    meshName === "hand_small2" ||
    meshName === "hand_small3"
  ) {
    return "hand-accent";
  }
  return null;
};

const DIAL_SPIN_UP = new THREE.Vector3(0, 1, 0);
const TARGET_WORLD_MAX_DIM = 3.0;

useGLTF.preload("/models/classic-watch.glb", "/draco/");

export const RealTimepiece = ({
  activeFinish,
  selectedLayerId,
  reducedMotion,
}: RealTimepieceProps) => {
  const gltf = useGLTF("/models/classic-watch.glb", "/draco/");
  const { setModelReady } = useMaisonState();

  const assemblyRef = useRef<THREE.Group>(null);
  const flipGroupRef = useRef<THREE.Group>(null);
  const normalizedMountRef = useRef<THREE.Group>(null);

  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const elapsedRef = useRef(0);
  const spinQuatRef = useRef(new THREE.Quaternion());
  const highlightColorRef = useRef(new THREE.Color("#d6b48c"));
  const zeroEmissiveRef = useRef(new THREE.Color("#000000"));

  const edition = EDITION_METALLIC_PALETTE[activeFinish];
  const finishMeta = getFinishById(activeFinish);

  const targetColors = useMemo(
    () => ({
      metal: new THREE.Color(edition.metalHex),
      cover: new THREE.Color(edition.coverHex),
      accent: new THREE.Color(edition.accentHex),
      dial: new THREE.Color(edition.dialHex),
      strap: new THREE.Color(edition.strapHex),
    }),
    [edition.metalHex, edition.coverHex, edition.accentHex, edition.dialHex, edition.strapHex],
  );

  const preparedWatch = useMemo(() => {
    const clonedScene = gltf.scene.clone(true);
    const clonedMaterials: THREE.Material[] = [];

    clonedScene.traverse((node) => {
      if (node.name === "Plane" || node instanceof THREE.Light || node instanceof THREE.Camera) {
        node.visible = false;
        return;
      }

      if (node instanceof THREE.Mesh && node.material) {
        const clonedMat = Array.isArray(node.material)
          ? node.material.map((mat) => mat.clone())
          : node.material.clone();
        node.material = clonedMat;

        const matList = Array.isArray(clonedMat) ? clonedMat : [clonedMat];
        matList.forEach((mat) => {
          clonedMaterials.push(mat);

          if (mat instanceof THREE.MeshPhysicalMaterial || mat instanceof THREE.MeshStandardMaterial) {
            if (mat.name === "glass") {
              mat.transparent = true;
              mat.opacity = 0.90;
              mat.depthWrite = false;
              mat.side = THREE.FrontSide;
              mat.roughness = 0.015;
              mat.envMapIntensity = 1.38;
              if (mat instanceof THREE.MeshPhysicalMaterial) {
                mat.ior = 1.65;
                mat.clearcoat = 1.0;
                mat.clearcoatRoughness = 0.02;
              }
            } else if (mat.name === "metal" || mat.name === "metal_cover") {
              mat.envMapIntensity = 1.25;
              if (mat instanceof THREE.MeshPhysicalMaterial) {
                mat.clearcoatRoughness = 0.06;
              }
            } else if (mat.name === "clockface") {
              mat.metalness = 0.78;
              mat.envMapIntensity = 1.15;
            } else if (mat.name === "strap") {
              mat.metalness = 0.14;
              mat.roughness = 0.56;
              mat.normalScale.set(0.75, -0.75);
              mat.envMapIntensity = 0.9;
            } else if (mat.name === "stitches") {
              mat.color.set("#b9a892");
              mat.roughness = 0.34;
              mat.metalness = 0.25;
              mat.envMapIntensity = 1.15;
            } else {
              // Outer primary hour/minute hands & shaft in mirror rhodium-silver
              mat.color.set("#edf2fa");
              mat.metalness = 0.96;
              mat.roughness = 0.07;
              mat.envMapIntensity = 1.65;
            }
          }
        });
      }
    });

    clonedScene.updateMatrixWorld(true);

    const bounds = new THREE.Box3();
    clonedScene.traverse((node) => {
      if (node instanceof THREE.Mesh && node.visible) {
        bounds.expandByObject(node);
      }
    });

    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    bounds.getSize(size);
    bounds.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z, 0.001);
    const normScale = TARGET_WORLD_MAX_DIM / maxDim;

    const normalizedContainer = new THREE.Group();
    normalizedContainer.name = "normalized-real-watch";
    clonedScene.scale.multiplyScalar(normScale);
    clonedScene.position.sub(center.multiplyScalar(normScale));
    normalizedContainer.add(clonedScene);
    normalizedContainer.updateMatrixWorld(true);

    const scene1Node = clonedScene.getObjectByName("Scene_1");
    const scene1ScaleZ = scene1Node ? scene1Node.scale.z * normScale : 16.462 * normScale;

    clonedScene.traverse((node) => {
      if (!(node instanceof THREE.Mesh) || !node.visible) return;
      const mapping = MESH_LAYER_MAP[node.name];
      const worldOffset = mapping?.worldOffsetZ ?? 0;

      node.userData.horologyLayerId = mapping?.layerId ?? "case";
      node.userData.finishRole = getMeshFinishRole(node.name);
      node.userData.restPosZ = node.position.z;
      node.userData.explodeLocalZ = worldOffset / Math.max(scene1ScaleZ, 0.001);
      node.userData.restQuat = node.quaternion.clone();
      node.userData.handRole =
        node.name === "hand_second" ||
        node.name === "hand_minute" ||
        node.name === "hand_minute_middle" ||
        node.name === "hand_hour" ||
        node.name === "hand_hour_middle" ||
        node.name === "hand_small1" ||
        node.name === "hand_small2" ||
        node.name === "hand_small3"
          ? node.name
          : null;
    });

    return {
      container: normalizedContainer,
      materials: clonedMaterials,
    };
  }, [gltf.scene]);

  useEffect(() => {
    setModelReady(true);
  }, [setModelReady]);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      if (window.innerWidth === 0 || window.innerHeight === 0) return;
      pointerTargetRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointerTargetRef.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  useEffect(() => {
    return () => {
      preparedWatch.materials.forEach((mat) => mat.dispose());
    };
  }, [preparedWatch]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const root = assemblyRef.current;
    const flipGroup = flipGroupRef.current;
    const mount = normalizedMountRef.current;
    if (!root || !flipGroup || !mount) return;

    const pose = evaluateScrollStagePose(stageScrollTelemetry);
    const dampFactor = reducedMotion ? 20 : 9.5;

    const pointerX = reducedMotion || pose.interactiveOrbit ? 0 : pointerTargetRef.current.x * 0.1;
    const pointerY = reducedMotion || pose.interactiveOrbit ? 0 : pointerTargetRef.current.y * 0.07;

    root.position.x = THREE.MathUtils.damp(root.position.x, pose.groupPosition[0], dampFactor, dt);
    root.position.y = THREE.MathUtils.damp(root.position.y, pose.groupPosition[1], dampFactor, dt);
    root.position.z = THREE.MathUtils.damp(root.position.z, pose.groupPosition[2], dampFactor, dt);

    if (!pose.interactiveOrbit) {
      root.rotation.x = THREE.MathUtils.damp(
        root.rotation.x,
        pose.groupRotation[0] - pointerY,
        dampFactor,
        dt,
      );
      root.rotation.y = THREE.MathUtils.damp(
        root.rotation.y,
        pose.groupRotation[1] + pointerX,
        dampFactor,
        dt,
      );
      root.rotation.z = THREE.MathUtils.damp(root.rotation.z, pose.groupRotation[2], dampFactor, dt);
    }

    const flipTargetY =
      pose.interactiveOrbit && stageScrollTelemetry.atelierCasebackFlip ? Math.PI : 0;
    flipGroup.rotation.y = THREE.MathUtils.damp(flipGroup.rotation.y, flipTargetY, 10, dt);

    const nextScale = THREE.MathUtils.damp(root.scale.x, pose.groupScale, dampFactor, dt);
    root.scale.setScalar(nextScale);

    if (!reducedMotion) {
      elapsedRef.current += dt;
    }
    const elapsed = elapsedRef.current;
    const colorLerp = Math.min(1, dt * 11);
    const layerHighlightActive = pose.explodeSpread > 0.35;

    mount.traverse((child) => {
      if (!(child instanceof THREE.Mesh) || !child.visible) return;

      const restPosZ = child.userData.restPosZ as number | undefined;
      const explodeLocalZ = child.userData.explodeLocalZ as number | undefined;
      if (restPosZ !== undefined && explodeLocalZ !== undefined) {
        const targetZ = restPosZ + explodeLocalZ * pose.explodeSpread;
        child.position.z = THREE.MathUtils.damp(child.position.z, targetZ, dampFactor, dt);
      }

      const handRole = child.userData.handRole as string | null | undefined;
      const restQuat = child.userData.restQuat as THREE.Quaternion | undefined;
      if (handRole && restQuat && !reducedMotion) {
        let angle = 0;
        if (handRole === "hand_second") {
          angle = -elapsed * ((Math.PI * 2) / 60);
        } else if (handRole === "hand_minute" || handRole === "hand_minute_middle") {
          angle = -elapsed * ((Math.PI * 2) / 3600);
        } else if (handRole === "hand_hour" || handRole === "hand_hour_middle") {
          angle = -elapsed * ((Math.PI * 2) / 43200);
        } else if (handRole === "hand_small1") {
          angle = -elapsed * 0.48;
        } else if (handRole === "hand_small2") {
          angle = -elapsed * 0.14;
        } else if (handRole === "hand_small3") {
          angle = -elapsed * 0.04;
        }
        spinQuatRef.current.setFromAxisAngle(DIAL_SPIN_UP, angle);
        child.quaternion.copy(restQuat).multiply(spinQuatRef.current);
      }

      const finishRole = child.userData.finishRole as FinishRole | undefined;
      const childLayerId = child.userData.horologyLayerId as string | undefined;
      const isSelectedLayer = layerHighlightActive && childLayerId === selectedLayerId;

      const matList = Array.isArray(child.material) ? child.material : [child.material];
      for (let i = 0; i < matList.length; i++) {
        const mat = matList[i];
        if (!(mat instanceof THREE.MeshStandardMaterial)) continue;

        if (finishRole === "primary-metal") {
          mat.color.lerp(targetColors.metal, colorLerp);
          mat.roughness = THREE.MathUtils.damp(mat.roughness, edition.metalRoughness, 10, dt);
          mat.metalness = THREE.MathUtils.damp(mat.metalness, edition.metalMetalness, 10, dt);
          if (mat instanceof THREE.MeshPhysicalMaterial) {
            mat.clearcoat = THREE.MathUtils.damp(mat.clearcoat, edition.metalClearcoat, 10, dt);
          }
        } else if (finishRole === "cover-metal") {
          mat.color.lerp(targetColors.cover, colorLerp);
          mat.roughness = THREE.MathUtils.damp(mat.roughness, edition.coverRoughness, 10, dt);
          mat.metalness = THREE.MathUtils.damp(mat.metalness, edition.coverMetalness, 10, dt);
        } else if (finishRole === "accent-metal" || finishRole === "hand-accent") {
          mat.color.lerp(targetColors.accent, colorLerp);
          mat.roughness = THREE.MathUtils.damp(mat.roughness, edition.accentRoughness, 10, dt);
          mat.metalness = THREE.MathUtils.damp(mat.metalness, edition.accentMetalness, 10, dt);
        } else if (mat.name === "clockface") {
          mat.color.lerp(targetColors.dial, colorLerp);
          mat.roughness = THREE.MathUtils.damp(mat.roughness, edition.dialRoughness, 10, dt);
        } else if (mat.name === "strap") {
          mat.color.lerp(targetColors.strap, colorLerp);
        } else if (mat.name === "glass") {
          const targetOpacity = THREE.MathUtils.lerp(
            0.90,
            0.28,
            THREE.MathUtils.clamp(pose.explodeSpread * 1.4, 0, 1),
          );
          mat.opacity = THREE.MathUtils.damp(mat.opacity, targetOpacity, 10, dt);
        }

        const targetEmissive = isSelectedLayer ? 0.08 : 0.0;
        mat.emissive.lerp(
          isSelectedLayer ? highlightColorRef.current : zeroEmissiveRef.current,
          colorLerp,
        );
        mat.emissiveIntensity = THREE.MathUtils.damp(mat.emissiveIntensity, targetEmissive, 6, dt);
      }
    });
  });

  return (
    <group ref={assemblyRef} name={`valencourt-${finishMeta.id}`}>
      <group ref={flipGroupRef}>
        <group ref={normalizedMountRef}>
          <primitive object={preparedWatch.container} />
        </group>
      </group>
    </group>
  );
};
