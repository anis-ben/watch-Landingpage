import { Suspense, useEffect, useRef, useSyncExternalStore, type MutableRefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { stageScrollTelemetry } from "@/core/stageScrollTelemetry";
import { useMaisonState } from "@/core/useMaisonState";
import { StudioLightRig } from "./environment/StudioLightRig";
import { evaluateScrollStagePose } from "./stagePresets";
import { RealTimepiece } from "./watch/RealTimepiece";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const subscribeReducedMotion = (callback: () => void) => {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
};

const getReducedMotionSnapshot = () => window.matchMedia(REDUCED_MOTION_QUERY).matches;
const getReducedMotionServerSnapshot = () => false;

const CameraRigController = ({
  reducedMotion,
  orbitEngagedRef,
}: {
  reducedMotion: boolean;
  orbitEngagedRef: MutableRefObject<boolean>;
}) => {
  const lookAtVecRef = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state, delta) => {
    const pose = evaluateScrollStagePose(stageScrollTelemetry);
    if (pose.interactiveOrbit && orbitEngagedRef.current) return;

    const dt = Math.min(delta, 0.05);
    const speed = reducedMotion ? 20 : 9.5;
    const cam = state.camera as THREE.PerspectiveCamera;
    const portraitZBoost = cam.aspect < 1 ? (1 - cam.aspect) * 3.1 : 0;

    cam.position.x = THREE.MathUtils.damp(cam.position.x, pose.cameraPosition[0], speed, dt);
    cam.position.y = THREE.MathUtils.damp(cam.position.y, pose.cameraPosition[1], speed, dt);
    cam.position.z = THREE.MathUtils.damp(
      cam.position.z,
      pose.cameraPosition[2] + portraitZBoost,
      speed,
      dt,
    );

    if (Math.abs(cam.fov - pose.fov) > 0.02) {
      cam.fov = THREE.MathUtils.damp(cam.fov, pose.fov, speed, dt);
      cam.updateProjectionMatrix();
    }

    lookAtVecRef.current.x = THREE.MathUtils.damp(
      lookAtVecRef.current.x,
      pose.lookAtTarget[0],
      speed,
      dt,
    );
    lookAtVecRef.current.y = THREE.MathUtils.damp(
      lookAtVecRef.current.y,
      pose.lookAtTarget[1],
      speed,
      dt,
    );
    lookAtVecRef.current.z = THREE.MathUtils.damp(
      lookAtVecRef.current.z,
      pose.lookAtTarget[2],
      speed,
      dt,
    );

    cam.lookAt(lookAtVecRef.current);
  });

  return null;
};

export const PersistentWatchStage = () => {
  const { activeChapterId, activeTheme, activeFinish, selectedLayerId, orbitResetToken } =
    useMaisonState();
  const orbitEngagedRef = useRef(false);
  const orbitControlsRef = useRef<OrbitControlsImpl | null>(null);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const isAtelier = activeChapterId === "atelier";

  useEffect(() => {
    if (!isAtelier) {
      orbitEngagedRef.current = false;
    }
  }, [isAtelier]);

  useEffect(() => {
    if (orbitResetToken === 0) return;
    orbitEngagedRef.current = false;
    orbitControlsRef.current?.reset();
  }, [orbitResetToken]);

  return (
    <div
      id="persistent-webgl-stage"
      data-stage-chapter={activeChapterId}
      data-stage-theme={activeTheme}
      className="fixed inset-0 z-20"
      style={{ pointerEvents: isAtelier ? "auto" : "none" }}
      aria-hidden="true"
    >
      <Canvas
        shadows="percentage"
        dpr={[1, 2]}
        camera={{ position: [0, 0.14, 6.3], fov: 36, near: 0.1, far: 100 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          gl.domElement.setAttribute("data-persistent-canvas", "valencourt-v01");
        }}
      >
        <StudioLightRig />
        <CameraRigController reducedMotion={reducedMotion} orbitEngagedRef={orbitEngagedRef} />

        <Suspense fallback={null}>
          <RealTimepiece
            activeFinish={activeFinish}
            selectedLayerId={selectedLayerId}
            reducedMotion={reducedMotion}
          />
        </Suspense>

        {isAtelier && (
          <OrbitControls
            ref={orbitControlsRef}
            makeDefault
            target={[0, 0.03, 0]}
            enablePan={false}
            enableZoom={false}
            enableDamping
            dampingFactor={0.07}
            rotateSpeed={0.65}
            onStart={() => {
              orbitEngagedRef.current = true;
            }}
          />
        )}
      </Canvas>
    </div>
  );
};
