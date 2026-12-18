import { Mesh } from "three";
import type { Object3D } from "three";

const customizedMeshes = new WeakSet<Mesh>();

export function personalizeAvatarHead(model: Object3D) {
  model.traverse((node) => {
    if (!(node instanceof Mesh) || (node.name !== "head" && node.name !== "face") || customizedMeshes.has(node)) return;

    // Use the shared bind-pose coordinates so the face and both render passes stay aligned.
    const geometry = node.geometry.clone();
    geometry.translate(-0.507, -5.05, 0);
    geometry.scale(0.91, 1.06, 1);
    geometry.translate(0.507, 5.05, 0);
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();
    node.geometry = geometry;
    customizedMeshes.add(node);
  });
}
