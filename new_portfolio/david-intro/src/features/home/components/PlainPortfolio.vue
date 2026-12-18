<script setup lang="ts">
import { onMounted } from "vue";
import Projects from "./Projects.vue";
import ContactLinks from "./ContactLinks.vue";

onMounted(() => {
  if (!location.hash) return;
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
});
</script>

<template>
  <header class="plain-header">
    <nav aria-label="Portfolio">
      <a href="#about">About</a>
      <a href="#experience">Experience</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>
  <main>
    <section class="plain-section" id="about">
      <p class="role">Software Engineer · 5+ years of experience · Bengaluru, India</p>
      <h1>Adarsh Srivastav</h1>
      <p>I build Python APIs, large-scale data pipelines, and tools for reviewing and approving machine learning models.</p>
      <p>My work includes exploratory analysis across 26M+ rows and governance workflows supporting 1,000+ models.</p>
      <a href="#projects">View projects ↓</a>
    </section>
    <Projects />
    <section class="plain-section" id="contact">
      <h2>Let’s work together</h2>
      <ContactLinks />
    </section>
  </main>
  <footer class="plain-section">3D scene by <a href="https://david-hckh.com/">David Heckhoff</a></footer>
</template>

<style scoped>
.plain-header, .plain-section { padding: clamp(22px, 5vw, 70px) max(6vw, calc((100% - 1250px) / 2)); }
.plain-header { padding-block: 20px; border-bottom: 1px solid var(--portfolio-rule); }
nav { display: flex; flex-wrap: wrap; gap: 12px 24px; }
.plain-section { display: grid; justify-items: start; gap: 16px; }
.plain-section p { max-width: 58ch; line-height: 1.5; }
.role { color: var(--portfolio-ink-accent); font-weight: 800; }
.plain-section h1 { font-size: clamp(2.8rem, 8vw, 6rem); line-height: .95; font-weight: 900; }
.plain-section h2 { font-size: clamp(2rem, 5vw, 4rem); font-weight: 900; }
.plain-header a, .plain-section > a { text-decoration: underline; text-underline-offset: 4px; }
footer.plain-section { display: block; padding-block: 20px; border-top: 1px solid var(--portfolio-rule); }
</style>
