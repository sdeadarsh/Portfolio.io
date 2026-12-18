import { ref, watch, onMounted, onUnmounted } from "vue";
import { resources } from "../utils/resources";
import gsap from "gsap";

export const preloaderVisible = ref(true);

export const usePreloader = () => {
  const progress = ref(0);
  const resourcesProgress = ref(0);
  const handleProgress = (value: number) => {
    resourcesProgress.value = value;
  };

  onMounted(() => {
    if (resources.isReady) {
      resourcesProgress.value = 1;
      return;
    }
    resources.on("progress", handleProgress);
  });
  onUnmounted(() => resources.off("progress", handleProgress));

  watch(
    resourcesProgress,
    (newProgress) => {
      progress.value = 0.25 + newProgress * 0.75;
    },
    { immediate: true },
  );

  watch(
    progress,
    (newProgress, _previous, onCleanup) => {
      const fill = document.querySelector<HTMLElement>(".preloader-fill");
      const preloader = document.querySelector<HTMLElement>(".preloader");
      if (newProgress === 1) {
        const reveal = gsap.delayedCall(0.2, () => {
          document.body.classList.remove("is-loading");
          preloader?.classList.add("preloader-hidden");
          preloader?.setAttribute("aria-hidden", "true");
          preloaderVisible.value = false;
        });
        onCleanup(() => reveal.kill());
      }

      if (fill) fill.style.transform = `scaleX(${newProgress})`;
    },
    { immediate: true },
  );
};
