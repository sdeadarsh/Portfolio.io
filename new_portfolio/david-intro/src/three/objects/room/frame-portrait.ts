import { Mesh, PlaneGeometry, ShaderMaterial, Vector2 } from "three";
import { resources } from "../../../utils/resources";

export function mountFramePortrait(frame: Mesh) {
  // Dimensions and location of the recessed opening in the room model.
  const width = 1.178;
  const height = 1.018;
  const material = new ShaderMaterial({
    uniforms: {
      uPortrait: { value: resources.items["frame-portrait"] },
      uCrop: { value: new Vector2(0.59, 0.59 * height / width) },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D uPortrait;
      uniform vec2 uCrop;
      varying vec2 vUv;
      void main() {
        vec2 corner = abs(vUv - 0.5) - vec2(0.431, 0.420);
        float insetDistance = length(max(corner, 0.0)) + min(max(corner.x, corner.y), 0.0);
        if (insetDistance > 0.069) discard;
        vec3 photo = texture2D(uPortrait, (vUv - 0.5) * uCrop + vec2(0.50, 0.60)).rgb;
        float edgeShade = mix(0.68, 1.0, 1.0 - smoothstep(0.027, 0.069, insetDistance));
        gl_FragColor = vec4(photo * vec3(0.94, 0.93, 0.92) * edgeShade, 1.0);
        #include <colorspace_fragment>
      }
    `,
  });
  const portrait = new Mesh(new PlaneGeometry(width, height), material);
  portrait.name = "framed-portrait";
  // The print sits in front of the relief artwork and behind the blue rim.
  portrait.position.set(-2.599, 3.265, -0.660);
  portrait.rotation.y = Math.PI / 2;
  frame.add(portrait);
}
