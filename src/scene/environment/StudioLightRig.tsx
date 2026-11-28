import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { HDRLoader } from "three/addons/loaders/HDRLoader.js";
import { stageScrollTelemetry } from "@/core/stageScrollTelemetry";
import { useMaisonState } from "@/core/useMaisonState";

const smoothRange = (value: number, edge0: number, edge1: number): number => {
  const t = THREE.MathUtils.clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};

/**
 * Loads the real photographed Poly Haven studio HDRI (/hdr/poly_haven_studio_1k.hdr)
 * with PMREM reflection prefiltering and grazing rim lights so Satin Black DLC
 * chamfers, rose-gold pushers, and bevels catch crisp luxury specular glints.
 */
export const StudioLightRig = () => {
  const getThree = useThree((state) => state.get);
  const { modelReady, hdrReady, setHdrReady, setSceneCompiled } = useMaisonState();

  const hemiLightRef = useRef<THREE.HemisphereLight>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const coolRimRef = useRef<THREE.DirectionalLight>(null);
  const goldRimRef = useRef<THREE.DirectionalLight>(null);
  const frontFillRef = useRef<THREE.DirectionalLight>(null);

  useEffect(() => {
    let active = true;
    const { gl, scene } = getThree();
    let pmremTarget: THREE.WebGLRenderTarget | null = null;

    const loadStudioHdr = async () => {
      try {
        const hdrTexture = await new HDRLoader().loadAsync("/hdr/poly_haven_studio_1k.hdr");
        if (!active) {
          hdrTexture.dispose();
          return;
        }

        hdrTexture.mapping = THREE.EquirectangularReflectionMapping;
        const pmremGenerator = new THREE.PMREMGenerator(gl);
        pmremGenerator.compileEquirectangularShader();

        pmremTarget = pmremGenerator.fromEquirectangular(hdrTexture);
        hdrTexture.dispose();
        pmremGenerator.dispose();

        scene.environment = pmremTarget.texture;
        scene.environmentIntensity = 1.1;
        setHdrReady(true);
      } catch (error) {
        console.error("Failed to load Poly Haven studio HDRI:", error);
        if (active) {
          setHdrReady(true);
        }
      }
    };

    void loadStudioHdr();

    return () => {
      active = false;
      if (pmremTarget) {
        if (scene.environment === pmremTarget.texture) {
          scene.environment = null;
        }
        pmremTarget.dispose();
      }
    };
  }, [getThree, setHdrReady]);

  // Compile GPU shaders as soon as both HDRI and GLB geometry are mounted
  useEffect(() => {
    if (!modelReady || !hdrReady) return;
    const { gl, scene, camera } = getThree();
    if (!scene.environment) return;

    gl.compile(scene, camera);
    setSceneCompiled(true);
  }, [getThree, modelReady, hdrReady, setSceneCompiled]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const currentScene = state.scene;

    const enterMaterials = smoothRange(stageScrollTelemetry.materialsProgress, 0.02, 0.25);
    const exitToAtelier = smoothRange(stageScrollTelemetry.atelierProgress, 0.0, 0.22);
    const alabasterFactor = enterMaterials * (1 - exitToAtelier);

    // Deep obsidian richness (1.10) vs crisp daylight contrast (1.42) so black DLC stays velvet-black while chamfers shine
    const targetEnvIntensity = THREE.MathUtils.lerp(1.1, 1.42, alabasterFactor);
    currentScene.environmentIntensity = THREE.MathUtils.damp(
      currentScene.environmentIntensity,
      targetEnvIntensity,
      10,
      dt,
    );

    if (hemiLightRef.current) {
      hemiLightRef.current.intensity = THREE.MathUtils.damp(
        hemiLightRef.current.intensity,
        THREE.MathUtils.lerp(0.16, 0.36, alabasterFactor),
        10,
        dt,
      );
    }

    if (keyLightRef.current) {
      keyLightRef.current.intensity = THREE.MathUtils.damp(
        keyLightRef.current.intensity,
        THREE.MathUtils.lerp(1.45, 1.65, alabasterFactor),
        10,
        dt,
      );
    }

    if (coolRimRef.current) {
      coolRimRef.current.intensity = THREE.MathUtils.damp(
        coolRimRef.current.intensity,
        THREE.MathUtils.lerp(2.05, 1.35, alabasterFactor),
        10,
        dt,
      );
    }

    if (goldRimRef.current) {
      goldRimRef.current.intensity = THREE.MathUtils.damp(
        goldRimRef.current.intensity,
        THREE.MathUtils.lerp(1.55, 1.05, alabasterFactor),
        10,
        dt,
      );
    }

    if (frontFillRef.current) {
      frontFillRef.current.intensity = THREE.MathUtils.damp(
        frontFillRef.current.intensity,
        THREE.MathUtils.lerp(0.42, 0.78, alabasterFactor),
        10,
        dt,
      );
    }
  });

  return (
    <>
      <hemisphereLight ref={hemiLightRef} args={["#ffffff", "#252932", 0.16]} />
      {/* Primary studio soft key */}
      <directionalLight
        ref={keyLightRef}
        position={[4.5, 6.0, 5.5]}
        intensity={1.45}
        color="#fff8ef"
      />
      {/* Cool silver grazing rim slicing sharp silhouette off obsidian background */}
      <directionalLight
        ref={coolRimRef}
        position={[-6.0, 3.6, -4.0]}
        intensity={2.05}
        color="#e2ecff"
      />
      {/* Warm 5N rose-gold grazing rim highlighting pushers, crown flutes & stitched leather */}
      <directionalLight
        ref={goldRimRef}
        position={[5.8, -2.2, -3.8]}
        intensity={1.55}
        color="#f5c799"
      />
      {/* Restrained frontal dial clarity light without washing out black DLC bezel */}
      <directionalLight
        ref={frontFillRef}
        position={[0.0, 3.2, 6.2]}
        intensity={0.42}
        color="#eef3fa"
      />
      {/* Top-edge contour rim separating upper lug shoulders */}
      <directionalLight position={[0.0, 6.2, -2.8]} intensity={0.95} color="#ffffff" />
    </>
  );
};
