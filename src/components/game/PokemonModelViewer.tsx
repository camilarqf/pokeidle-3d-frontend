import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { cn } from "@/lib/utils";

export type ModelLoadState = "loading" | "ready" | "error";

export function PokemonModelViewer({
  model3dRef,
  flipped = false,
  yaw = 0,
  cameraZoom = 1,
  modelScale = 2.1,
  className,
  onStateChange,
}: {
  model3dRef: string;
  flipped?: boolean;
  yaw?: number;
  cameraZoom?: number;
  modelScale?: number;
  className?: string;
  onStateChange?: (state: ModelLoadState) => void;
}) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState<ModelLoadState>("loading");

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let disposed = false;
    let frameId = 0;
    let mixer: THREE.AnimationMixer | null = null;
    const clock = new THREE.Clock();
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0.8, 4);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    mount.appendChild(renderer.domElement);

    const ambient = new THREE.HemisphereLight(0xffffff, 0x6b7280, 2.8);
    const key = new THREE.DirectionalLight(0xffffff, 3.2);
    const fill = new THREE.DirectionalLight(0xbdd7ff, 1.4);
    key.position.set(3, 5, 5);
    fill.position.set(-3, 2, -2);
    scene.add(ambient, key, fill);

    const root = new THREE.Group();
    scene.add(root);

    const setViewerState = (next: ModelLoadState) => {
      setState(next);
      onStateChange?.(next);
    };

    const resize = () => {
      const width = Math.max(1, mount.clientWidth);
      const height = Math.max(1, mount.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("/draco/");
    dracoLoader.setDecoderConfig({ type: "wasm" });

    const loader = new GLTFLoader();
    loader.setDRACOLoader(dracoLoader);
    loader.setCrossOrigin("anonymous");
    setViewerState("loading");
    loader.load(
      model3dRef,
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;
        model.traverse((object) => {
          object.frustumCulled = false;
          if ("isMesh" in object && object.isMesh) {
            const mesh = object as THREE.Mesh;
            mesh.castShadow = false;
            mesh.receiveShadow = false;
          }
        });

        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());
        const maxAxis = Math.max(size.x, size.y, size.z) || 1;
        const radius = Math.max(1, maxAxis * 0.65);

        model.position.sub(center);
        model.scale.setScalar(modelScale / maxAxis);
        root.scale.x = flipped ? -1 : 1;
        root.rotation.y = yaw;
        root.add(model);

        if (gltf.animations.length) {
          mixer = new THREE.AnimationMixer(model);
          mixer.clipAction(gltf.animations[0]).play();
        }

        camera.position.set(0, radius * 0.35, radius * 3.4 * cameraZoom);
        camera.near = radius / 100;
        camera.far = radius * 100;
        camera.lookAt(0, 0, 0);
        camera.updateProjectionMatrix();

        setViewerState("ready");
      },
      undefined,
      (error) => {
        console.error("Failed to load Pokemon 3D model", { model3dRef, error });
        if (!disposed) setViewerState("error");
      },
    );

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      mixer?.update(clock.getDelta());
      renderer.render(scene, camera);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    resize();
    animate();

    return () => {
      disposed = true;
      observer.disconnect();
      window.cancelAnimationFrame(frameId);
      scene.traverse((object) => {
        if ("geometry" in object) (object as { geometry?: { dispose?: () => void } }).geometry?.dispose?.();
        if ("material" in object) {
          const material = object.material as THREE.Material | THREE.Material[] | undefined;
          if (Array.isArray(material)) material.forEach((item) => item.dispose());
          else material?.dispose();
        }
      });
      renderer.dispose();
      dracoLoader.dispose();
      renderer.domElement.remove();
    };
  }, [cameraZoom, flipped, model3dRef, modelScale, onStateChange, yaw]);

  return (
    <div
      ref={mountRef}
      className={cn("relative h-full min-h-[300px] w-full", className)}
      data-model-state={state}
    >
      {state === "loading" && (
        <div className="absolute inset-0 grid place-items-center text-xs font-bold uppercase text-muted-foreground">
          Loading 3D model
        </div>
      )}
    </div>
  );
}

export default PokemonModelViewer;
