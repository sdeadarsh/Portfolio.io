<script setup>
import Banner from "../../../components/Banner.vue";
import { preloaderVisible } from "../../../composables/usePreloader";
import { t } from "../../../i18n/utils/translate";
</script>

<template>
  <div class="hero">
    <div class="hero-content grid">
      <div class="hero-content-inner" id="hero-content-inner">
        <div class="hero-content-copys">
          <h1 class="hero-title">Adarsh<br />Srivastav</h1>
          <Banner class="hero-banner" :copy="t('job-title')" v-if="!preloaderVisible" animated>
            <p class="hero-tenure"><span aria-hidden="true"></span>5+ years of experience</p>
          </Banner>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.hero {
  max-height: calc(var(--lvh) * 100);
  height: calc(var(--lvh) * 100);
  width: 100%;
  display: flex;
  position: relative;
  overflow: hidden;

  &-content {
    align-items: center;
    justify-content: center;
    height: 46%;

    @include mixins.landscape {
      height: 100%;

      @include mixins.mq("md") {
        padding-bottom: 30%;
      }

      @include mixins.mq("lg") {
        padding-bottom: 5%;
      }
    }

    &-inner {
      transform-origin: center center;
      grid-column: 1 / 13;
      gap: var(--space-xxl);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: fit-content;
      position: relative;
      left: 50%;
      transform: translateX(-50%);

      @include mixins.landscape {
        left: 0;
        transform: translateX(0);
        grid-column: 2 / 13;
        width: fit-content;
      }
    }

    &-copys {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: clamp(10px, 1.15vw, 18px);
    }
  }

  &-title {
    font-weight: 900;
    letter-spacing: 0.02em;
    line-height: 1.02;
    font-size: var(--font-size-title-lg);

    @include mixins.landscape {
      font-size: var(--font-size-title-lg);
    }

    @include mixins.landscape-large {
      @include mixins.mq("sm") {
        font-size: var(--font-size-title-xl);
      }

      @include mixins.mq("xl") {
        font-size: var(--font-size-title-xxl);
      }
    }
  }

  &-tenure {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: .55em;
    margin-top: .2em;
    color: #e5cfaf;
    font-size: max(.625rem, .48em);
    line-height: 1.35;
    letter-spacing: .095em;
    white-space: nowrap;

    span {
      width: 2em;
      height: 1px;
      background: currentColor;
      opacity: .65;
    }
  }

  &-banner {
    --banner-outline: none;
    --banner-texture:
      repeating-radial-gradient(ellipse at 16% -85%, transparent 0 6px, rgb(10 26 61 / 30%) 7px 8px, transparent 10px 13px),
      repeating-radial-gradient(ellipse at 85% 160%, transparent 0 8px, rgb(91 121 176 / 25%) 9px 10px, transparent 12px 16px),
      repeating-linear-gradient(2deg, transparent 0 4px, rgb(14 31 69 / 20%) 5px 6px, transparent 7px 11px);
    align-self: flex-end;
    transform: translateY(clamp(-32px, -3vw, -25px)) rotate(-8deg);
    transform-origin: right center;

    :deep(.banner-background) {
      border-radius: 2px;
      box-shadow:
        inset 0 1px 0 1px rgb(132 155 194 / 30%),
        inset 0 -2px 2px rgb(9 22 51 / 54%),
        0 2px 0 #203460,
        0 4px 0 #17294f,
        0 7px 9px rgb(12 24 48 / 24%);
    }

    :deep(.banner-copy) {
      text-shadow: 0 1px 1px rgb(9 22 51 / 60%);
    }

    @include mixins.landscape {
      margin-right: -16px;

      @include mixins.mq("lg") {
        margin-right: -32px;
      }
    }
  }

}
</style>
