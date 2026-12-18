<script setup lang="ts">
import { social } from "../../../content/social";
</script>

<template>
  <div class="contact-links">
    <a class="email-link" :href="social[0].url">Email me <span aria-hidden="true">↗</span></a>
    <p>{{ social[0].url.slice("mailto:".length) }}</p>
    <ul>
      <li><a :href="social[1].url">GitHub <span aria-hidden="true">↗</span></a></li>
      <li><a :href="social[2].url">LinkedIn <span aria-hidden="true">↗</span></a></li>
    </ul>
  </div>
</template>

<style scoped>
.contact-links { display: grid; justify-items: start; gap: 10px; max-width: 100%; }
.contact-links p { overflow-wrap: anywhere; }
.email-link { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 8px 14px; border-radius: 6px; background: var(--portfolio-ink-accent); color: white; font-weight: 800; }
.contact-links ul { display: flex; flex-wrap: wrap; gap: 12px 18px; list-style: none; padding: 0; }
.contact-links li a { text-decoration: underline; text-underline-offset: 3px; }
.contact-links a:focus-visible { outline: 2px solid var(--portfolio-ink-accent); outline-offset: 3px; }
</style>
