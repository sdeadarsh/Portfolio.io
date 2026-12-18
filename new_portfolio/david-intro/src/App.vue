<script setup lang="ts">
import { defineAsyncComponent, onMounted, onUnmounted, ref, watch } from "vue";
import PlainPortfolio from "./features/home/components/PlainPortfolio.vue";
import { sceneFailed } from "./utils/scene-status";

function supportsWebGL() {
  try {
    const context = document.createElement("canvas").getContext("webgl2");
    context?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(context);
  } catch {
    return false;
  }
}

const plainView = ref(new URLSearchParams(location.search).get("view") === "plain"
  || matchMedia("(prefers-reduced-motion: reduce)").matches
  || !supportsWebGL());
const ImmersivePortfolio = defineAsyncComponent({
  loader: () => import("./ImmersivePortfolio.vue"),
  onError: (_error, _retry, fail) => {
    sceneFailed.value = true;
    fail();
  },
});

const showPlainPortfolio = () => {
  plainView.value = true;
  document.body.classList.remove("is-loading");
  document.querySelector(".preloader")?.remove();
};

watch(sceneFailed, (failed) => {
  if (failed) showPlainPortfolio();
});

if (plainView.value) showPlainPortfolio();

let loadingTimeout: number | undefined;
onMounted(() => {
  if (plainView.value) {
    showPlainPortfolio();
    return;
  }
  loadingTimeout = window.setTimeout(() => {
    if (document.body.classList.contains("is-loading")) showPlainPortfolio();
  }, 18000);
});
onUnmounted(() => window.clearTimeout(loadingTimeout));
</script>

<template>
  <PlainPortfolio v-if="plainView" />
  <ImmersivePortfolio v-else />
</template>
