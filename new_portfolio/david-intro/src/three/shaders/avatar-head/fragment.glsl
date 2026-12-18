#include ../includes/avatar-progress/fragment.glsl;
#include ../includes/about-ambient.glsl;

uniform sampler2D uHeadTexture;
uniform vec2 uHeadTextureSize;

varying vec2 vUv;

void main() {
    vec4 tex = texture2D(uHeadTexture, vUv);

    float progress = getProgress();

    float skin = smoothstep(0.57, 0.79, tex.r) * smoothstep(0.34, 0.58, tex.g);
    float hairLight = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
    vec3 darkHair = hairLight * vec3(0.34, 0.37, 0.41);
    vec3 warmSkin = tex.rgb * vec3(0.89, 0.77, 0.70);
    gl_FragColor = vec4(applyAmbient(mix(darkHair, warmSkin, skin)), progress);
}
