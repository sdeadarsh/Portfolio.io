#include ../includes/avatar-progress/fragment.glsl;

varying vec2 vUv;
uniform sampler2D uTexture;
uniform float uFrame;

#define ROWS 4.
#define COLUMNS 4.

float frameEdge(vec2 position, vec2 halfSize, float radius) {
  vec2 edge = abs(position) - halfSize + radius;
  return length(max(edge, 0.0)) + min(max(edge.x, edge.y), 0.0) - radius;
}

void main() {
  // Calculate tile position
  float column = mod(uFrame, COLUMNS);
  float row = floor(uFrame / COLUMNS);

  // Flip Y because texture atlases often start from top-left
  row = (ROWS - 1.0) - row;

  // Scale UVs to a single tile
  vec2 uv = vUv;
  vec2 eyeCenter = vec2(vUv.x < 0.5 ? 0.30 : 0.70, 0.60);
  vec2 eyeOffset = vUv - eyeCenter;
  float eyeArea = 1.0 - smoothstep(0.095, 0.15, length(eyeOffset));
  uv += eyeOffset * vec2(0.08, 0.31) * eyeArea;
  uv.x = (uv.x + column) / COLUMNS;
  uv.y = (uv.y + row) / ROWS;

  vec4 textureColor = texture2D(uTexture, uv);

  // Thin, softly squared champagne frames follow the face as it animates.
  vec2 glassesUv = vec2(abs(vUv.x - 0.5), vUv.y - 0.594);
  vec2 lens = glassesUv - vec2(0.201, 0.0);
  lens.y -= lens.x * 0.10;
  float edge = frameEdge(lens, vec2(0.151, 0.112), 0.070);
  float rim = 1.0 - smoothstep(0.005, 0.011, abs(edge));
  float bridge = (1.0 - smoothstep(0.004, 0.010, abs(glassesUv.y - 0.029))) *
                 (1.0 - smoothstep(0.050, 0.060, glassesUv.x));
  float arms = (1.0 - smoothstep(0.004, 0.011, abs(glassesUv.y - 0.052))) *
    smoothstep(0.340, 0.350, glassesUv.x) * (1.0 - smoothstep(0.395, 0.408, glassesUv.x));
  float frames = max(max(rim, bridge), arms) * 0.88;
  vec3 frameColor = mix(vec3(0.37, 0.25, 0.19), vec3(0.76, 0.60, 0.48), smoothstep(-0.09, 0.10, lens.y));

  // The seated and standing idle frames have no mouth in the source atlas.
  float smileX = vUv.x - 0.5;
  float smileY = 0.291 + 3.2 * smileX * smileX;
  float smile = (1.0 - smoothstep(0.004, 0.009, abs(vUv.y - smileY))) *
    (1.0 - smoothstep(0.07, 0.099, abs(smileX))) * (1.0 - step(4.0, uFrame));
  textureColor = mix(textureColor, vec4(0.30, 0.14, 0.12, 1.0), smile * 0.73);
  float frameAlpha = frames + textureColor.a * (1.0 - frames);
  textureColor.rgb = (frameColor * frames + textureColor.rgb * textureColor.a * (1.0 - frames)) /
    max(frameAlpha, 0.0001);
  textureColor.a = frameAlpha;
  float progress = getProgress();

  gl_FragColor = vec4(textureColor.rgb, progress * textureColor.a);
}
