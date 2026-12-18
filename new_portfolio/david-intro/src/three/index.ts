import { camera } from "./core/camera";
import { renderer } from "./core/renderer";
import { objects } from "./objects";
import { renderTarget } from "./core/renderTarget";
import { threeSizes } from "./utils/sizes";
import { resources } from "../utils/resources";
import { raycast } from "./utils/raycast";
import { sceneFailed } from "../utils/scene-status";

let initialized = false;
let pendingSetup: (() => void) | null = null;

const init = (canvas: HTMLCanvasElement) => {
  const setup = () => {
    resources.off("ready", setup);
    pendingSetup = null;
    try {
      threeSizes.init(canvas);
      camera.init();
      renderTarget.init();
      renderer.init(canvas);
      objects.init();
      raycast.init();
      initialized = true;
    } catch (error) {
      console.error("Could not start the 3D scene", error);
      sceneFailed.value = true;
    }
  };

  if (resources.isReady) setup();
  else {
    pendingSetup = setup;
    resources.on("ready", setup);
  }
};

const destroy = () => {
  if (pendingSetup) resources.off("ready", pendingSetup);
  pendingSetup = null;
  if (!initialized) return;
  threeSizes.destroy();
  renderTarget.destroy();
  renderer.destroy();
  objects.destroy();
  camera.destroy();
  initialized = false;
};

export const three = { init, destroy };
