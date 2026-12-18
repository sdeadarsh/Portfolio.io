<script setup lang="ts">
import { onMounted } from "vue";

const media = import.meta.env.BASE_URL + "media/";
const moreProjects = [
  {
    title: "Agri-Bot",
    image: "portfolio/agribot/portfolio-2.jpg",
    description: "A multilingual farming assistant that answers questions by text or voice and suggests relevant videos.",
    tools: ["Flask", "MongoDB", "Solr"],
    source: "https://github.com/sdeadarsh/Agri-Bot",
  },
  {
    title: "Let’s Quiz",
    image: "portfolio/letsquiz/board.png",
    description: "A Django quiz platform with sign-in, randomized questions, and immediate feedback.",
    tools: ["Django", "MySQL", "JavaScript"],
    source: "https://github.com/sdeadarsh/lets_quiz",
  },
  {
    title: "The Midnight Times",
    image: "portfolio/tmnn/user_after_search_result.png",
    description: "A searchable news aggregator with scheduled refreshes and admin tools for quotas and trending keywords.",
    tools: ["Django", "PostgreSQL", "Swagger"],
    source: "https://github.com/sdeadarsh/the_midnight_times",
  },
];

const caseStudyByTool: Record<string, string> = {
  PySpark: "./case-studies/analytics.html",
  RBAC: "./case-studies/model-governance.html",
};

const toolkit = [
  { title: "Backend & APIs", tools: ["Python", "Django", "Flask", "FastAPI", "REST", "SQLAlchemy"] },
  { title: "Data & Search", tools: ["PySpark", "PostgreSQL", "MySQL", "MongoDB", "Solr", "Tableau"] },
  { title: "Engineering", tools: ["Docker", "Git", "Async processing", "Multiprocessing", "RBAC"] },
];

const emit = defineEmits<{ loaded: [] }>();
onMounted(() => emit("loaded"));
</script>

<template>
  <div class="portfolio-content">
    <section class="experience section" id="experience" aria-labelledby="experience-heading">
      <div class="experience-heading">
        <div>
          <h2 id="experience-heading">Where I’ve worked</h2>
          <p class="experience-tenure">5+ years of experience</p>
        </div>
        <a class="experience-resume" href="https://drive.google.com/uc?export=download&amp;id=1HM_DuJbk0VqULfHWxfLZmTCnq0-YZDxd">Resume <span aria-hidden="true">↗</span></a>
      </div>
      <article class="job">
        <div>
          <p class="eyebrow">MAY 2026 – PRESENT</p>
          <h3>Solytics Partners</h3>
          <p>Software Engineer</p>
        </div>
        <div class="job-details">
          <a class="company-video" href="https://www.youtube.com/watch?v=KK-L9HJYb08" target="_blank" rel="noopener noreferrer" aria-label="Watch the Solytics Partners video on YouTube">Watch video <span aria-hidden="true">↗</span></a>
        </div>
      </article>
      <article class="job">
        <div>
          <p class="eyebrow">SEP 2024 – MAR 2026</p>
          <h3>ITuring.ai <small>(CyborgIntell)</small></h3>
          <p>Software Engineer</p>
        </div>
        <div class="job-details">
          <p>I led development of a PySpark pipeline for exploratory data analysis across <strong>26M+ rows</strong> and built the Flask APIs that connect it to the product interface.</p>
          <a class="company-video" href="https://www.youtube.com/watch?v=3lKJM8F-33c" target="_blank" rel="noopener noreferrer" aria-label="Watch the ITuring.ai video on YouTube">Watch video <span aria-hidden="true">↗</span></a>
        </div>
      </article>
      <article class="job" id="absolute">
        <div>
          <p class="eyebrow">DEC 2021 – SEP 2024</p>
          <h3>Absolute <small>(ECSO Global Private Limited)</small></h3>
          <p>Software Engineer</p>
        </div>
        <div class="job-details">
          <p>I led development of a soil-testing machine that gives farmers nutrient reports. The device generated <strong>5,000+ reports</strong> and sold <strong>600+ units</strong> in two months.</p>
          <a class="company-video" href="https://www.youtube.com/watch?v=kkBMZqvDXDo" target="_blank" rel="noopener noreferrer" aria-label="Watch the Absolute video on YouTube">Watch video <span aria-hidden="true">↗</span></a>
        </div>
      </article>
    </section>
    <section class="work section" id="projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading">Selected projects</h2>
        <div class="work-list">
          <article class="work-card work-card-featured">
            <div class="work-copy">
              <p class="eyebrow">DATA ENGINEERING</p>
              <h3>Exploratory data analysis</h3>
              <p>I led the PySpark pipeline and built its Flask APIs. It computes overall statistics across 25+ features in 1.5 minutes.</p>
              <a class="work-link" href="./case-studies/analytics.html" aria-label="Read the exploratory data analysis case study">Read case study <span aria-hidden="true">↗</span></a>
            </div>
            <dl class="work-metric">
              <div><dt>Rows processed</dt><dd>26M+</dd></div>
            </dl>
          </article>
          <article class="work-card">
            <div class="work-copy">
              <p class="eyebrow">ML GOVERNANCE</p>
              <h3>Model governance</h3>
              <p>I built role-based approvals and model documentation for a platform spanning 10+ use cases.</p>
            </div>
            <dl class="work-metric">
              <div><dt>Models tracked</dt><dd>1,000+</dd></div>
            </dl>
            <a class="work-link" href="./case-studies/model-governance.html" aria-label="Read the model governance case study">Read case study <span aria-hidden="true">↗</span></a>
          </article>
          <article class="work-card">
            <div class="work-copy">
              <p class="eyebrow">AGRICULTURAL TECHNOLOGY</p>
              <h3>Soil testing at Absolute</h3>
              <p>I led development of a soil-testing device that gives farmers nutrient reports for their fields.</p>
            </div>
            <dl class="work-metric">
              <div><dt>Reports generated</dt><dd>5,000+</dd></div>
            </dl>
            <a class="work-link" href="./case-studies/soil-testing.html">Read case study <span aria-hidden="true">↗</span></a>
          </article>
        </div>
      <div class="more-projects" aria-labelledby="more-projects-heading">
        <h3 class="more-title" id="more-projects-heading">More projects</h3>
        <div class="projects">
          <article v-for="project in moreProjects" :key="project.title" class="project">
            <a class="project-image" :href="media + project.image" :aria-label="'Open screenshot of ' + project.title">
              <img :src="media + project.image" :alt="'Screenshot of ' + project.title" loading="lazy">
            </a>
            <div class="project-body">
              <h4>{{ project.title }}</h4>
              <p>{{ project.description }}</p>
              <ul class="tool-tags" aria-label="Technologies">
                <li v-for="tool in project.tools" :key="tool">{{ tool }}</li>
              </ul>
              <a class="project-source" :href="project.source" :aria-label="'View source code for ' + project.title">
                Source code <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
    <section class="toolkit section" id="toolkit" aria-labelledby="toolkit-heading">
      <div class="toolkit-heading">
        <p class="eyebrow">TOOLKIT</p>
        <h2 id="toolkit-heading">What I build with.</h2>
      </div>
      <div class="tool-grid">
        <article v-for="group in toolkit" :key="group.title" class="tool-group">
          <h3>{{ group.title }}</h3>
          <ul class="tool-tags">
            <li v-for="tool in group.tools" :key="tool">
              <a v-if="caseStudyByTool[tool]" :href="caseStudyByTool[tool]">{{ tool }} <span aria-hidden="true">↗</span></a>
              <template v-else>{{ tool }}</template>
            </li>
          </ul>
        </article>
      </div>
      <div class="learning">
        <section aria-labelledby="education-heading">
          <h3 id="education-heading">Education</h3>
          <ol class="degree-timeline">
            <li>
              <div class="degree-title"><span class="learning-mark mark-degree" aria-hidden="true"></span><h4>MCA</h4><span class="degree-date">2018–2021</span></div>
              <p>Bundelkhand University</p>
            </li>
            <li>
              <div class="degree-title"><span class="learning-mark mark-degree" aria-hidden="true"></span><h4>BCA</h4><span class="degree-date">2015–2018</span></div>
              <p>Dr. Ram Manohar Lohia Avadh University</p>
            </li>
          </ol>
        </section>
        <section aria-labelledby="certificates-heading">
          <h3 id="certificates-heading">Certificates</h3>
          <ul class="certificate-links">
            <li><a :href="media + 'certificate/language/python.jpeg'"><span class="learning-label"><span class="learning-mark mark-python" aria-hidden="true"></span>Python certificate</span><span aria-hidden="true">↗</span></a></li>
            <li><a :href="media + 'certificate/database/sql_basic.png'"><span class="learning-label"><span class="learning-mark mark-sql" aria-hidden="true"></span>SQL certificate</span><span aria-hidden="true">↗</span></a></li>
            <li><a :href="media + 'certificate/database/mongo.png'"><span class="learning-label"><span class="learning-mark mark-mongodb" aria-hidden="true"></span>MongoDB certificate</span><span aria-hidden="true">↗</span></a></li>
          </ul>
        </section>
        <section class="coding" aria-labelledby="coding-heading">
          <h3 id="coding-heading">Coding profiles</h3>
          <div class="coding-profiles">
            <a href="https://leetcode.com/u/sdeadarsh/">
              <span class="learning-label"><span class="learning-mark mark-leetcode" aria-hidden="true"></span>LeetCode <span aria-hidden="true">↗</span></span>
              <strong>200+</strong>
              <span>problems solved</span>
            </a>
            <a href="https://www.hackerrank.com/profile/sdeadarsh">
              <span class="learning-label"><span class="learning-mark mark-hackerrank" aria-hidden="true"></span>HackerRank <span aria-hidden="true">↗</span></span>
              <strong>100+</strong>
              <span>problems solved</span>
            </a>
          </div>
        </section>
      </div>
    </section>
  </div>
</template>

<style scoped>
.portfolio-content { background: var(--color-beige-400); color: var(--color-text-400); }
.section { padding: clamp(45px, 7vw, 105px) max(6vw, calc((100% - 1250px) / 2)); }
.section h2 { font-size: clamp(2.4rem, 5vw, 5.2rem); font-weight: 900; line-height: 1; margin-bottom: 30px; }
.eyebrow, .stack { font-family: monospace; }
.job { border-top: 1px solid var(--portfolio-rule); padding: 22px 0; }
.portfolio-content a { color: var(--portfolio-ink-accent); text-decoration: underline; text-underline-offset: 3px; }
.work-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.work-card {
  --work-accent: var(--portfolio-ink-accent);
  --work-muted: var(--color-text-300);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
  padding: clamp(20px, 3.4vw, 42px);
  border: 1px solid var(--portfolio-rule);
  border-radius: 16px;
  background: var(--portfolio-paper-raised);
}
.work-card-featured {
  --work-accent: #ffd3a0;
  --work-muted: #d6e0eb;
  --portfolio-glow: #ffd3a0;
  --portfolio-glow-shadow: rgb(255 211 160 / 20%);
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: minmax(0, 1.75fr) minmax(0, 1fr);
  align-items: center;
  gap: 24px 48px;
  border-color: transparent;
  background: radial-gradient(ellipse at right, #234362, transparent 70%), var(--portfolio-navy);
  color: var(--portfolio-on-navy);
}
.work-copy h3 { margin: 8px 0 12px; font-size: clamp(1.75rem, 3.6vw, 3.45rem); line-height: 1.03; font-weight: 900; }
.work-copy .eyebrow { color: var(--work-accent); font-size: .8rem; font-weight: 700; }
.work-copy > p:last-of-type { max-width: 48ch; color: var(--work-muted); line-height: 1.45; }
.work-metric { margin-top: auto; }
.work-card-featured .work-metric { margin: 0; padding: 12px 0 12px clamp(18px, 3vw, 40px); border-left: 1px solid #62788f; }
.work-metric div { display: flex; flex-direction: column-reverse; gap: 5px; }
.work-metric dd { color: var(--work-accent); font-size: clamp(2.65rem, 6vw, 5.65rem); font-weight: 900; line-height: .9; letter-spacing: -.035em; }
.work-metric dt { color: var(--work-muted); font-size: .94rem; }
.work .work-link { display: inline-flex; align-items: center; gap: 10px; min-height: 42px; padding: 6px 13px; border: 1px solid currentColor; border-radius: 6px; color: var(--work-accent); text-decoration: none; font-weight: 800; }
.work-copy .work-link { margin-top: 20px; }
.work-link:hover { background: color-mix(in srgb, var(--work-accent) 11%, transparent); }
.work-link:focus-visible { outline: 2px solid var(--work-accent); outline-offset: 3px; }
@media (max-width: 680px) {
  .work-list, .work-card-featured { grid-template-columns: 1fr; }
  .work-card-featured .work-metric { padding: 16px 0 0; border-top: 1px solid #62788f; border-left: 0; }
}
.work { padding-bottom: clamp(26px, 3vw, 46px); }
.more-projects { margin-top: clamp(30px, 4.5vw, 58px); }
.more-title { margin-bottom: 18px; font-size: clamp(1.65rem, 3vw, 2.5rem); font-weight: 850; line-height: 1.1; }
.projects, .tool-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.project { display: flex; flex-direction: column; overflow: hidden; background: var(--portfolio-paper-raised); border: 1px solid var(--portfolio-rule); border-radius: 14px; }
.project-image { display: block; padding: 10px; background: var(--color-beige-600); }
.project-image img { display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; object-position: top; border-radius: 7px; border: 1px solid #2d2a2422; }
.project-body { display: flex; flex-direction: column; align-items: flex-start; flex: 1; gap: 12px; padding: clamp(16px, 2vw, 24px); }
.project-body h4, .tool-group h3 { font-size: clamp(1.28rem, 2vw, 1.7rem); font-weight: 850; line-height: 1.15; }
.project-body p { color: var(--color-text-300); line-height: 1.45; }
.tool-tags { display: flex; flex-wrap: wrap; gap: 6px; list-style: none; padding: 0; }
.tool-tags li { padding: 4px 8px; border: 1px solid var(--portfolio-rule); border-radius: 5px; font: 700 .78rem/1.25 monospace; }
.project-body .tool-tags { margin-top: auto; }
.project-body .tool-tags li { background: var(--color-beige-400); }
.project .project-source { display: inline-flex; align-items: center; gap: 8px; min-height: 36px; font-weight: 800; }
.project-source:hover { text-decoration-thickness: 2px; }
.project a:focus-visible { outline: 2px solid var(--portfolio-ink-accent); outline-offset: -2px; }
.toolkit { padding-top: 0; }
.toolkit-heading { display: grid; gap: 6px; border-top: 1px solid var(--portfolio-rule); padding-top: clamp(26px, 3vw, 46px); margin-bottom: 20px; }
.toolkit-heading .eyebrow { color: var(--portfolio-ink-accent); font-weight: 700; }
.toolkit-heading h2 { margin: 0; font-size: clamp(2rem, 4.5vw, 4rem); }
.tool-grid { background: var(--color-beige-600); padding: 12px; border: 1px solid var(--portfolio-rule); border-radius: 16px; gap: 12px; }
.tool-group { display: grid; align-content: start; gap: 14px; padding: clamp(14px, 2vw, 23px); background: var(--portfolio-paper-raised); border-radius: 9px; }
.tool-group .tool-tags li { color: var(--portfolio-ink-accent); background: var(--color-beige-400); }
@media (max-width: 940px) {
  .projects, .tool-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 600px) {
  .projects, .tool-grid { grid-template-columns: 1fr; }
}
.experience { background: var(--portfolio-navy); color: var(--portfolio-on-navy); --portfolio-glow: #ffd3a0; --portfolio-glow-shadow: rgb(255 211 160 / 20%); }
.experience-heading { display: flex; align-items: center; justify-content: space-between; gap: 16px 24px; margin-bottom: 30px; }
.experience-heading h2 { margin-bottom: 0; }
.experience-tenure { margin-top: 8px; color: #ffd3a0; font-weight: 700; }
.experience .experience-resume { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 7px 14px; border: 1px solid #708297; border-radius: 6px; color: var(--portfolio-on-navy); text-decoration: none; font-weight: 800; }
.experience .experience-resume:hover { color: var(--portfolio-glow); border-color: currentColor; }
.experience-resume:focus-visible { outline: 2px solid var(--portfolio-glow); outline-offset: 3px; }
.job-details { display: grid; justify-items: start; align-content: start; gap: 8px; }
.experience .company-video { display: inline-flex; align-items: center; gap: 5px; min-height: 32px; color: var(--portfolio-glow); font-size: .91rem; font-weight: 750; white-space: nowrap; }
.company-video:focus-visible { outline: 2px solid var(--portfolio-glow); outline-offset: 3px; }
@media (max-width: 640px) {
  .experience-heading { flex-direction: column; align-items: flex-start; }
}
.experience .job { border-color: #526477; }
.experience .eyebrow { color: #ffd3a0; }
.experience .job > div:first-child > p:last-child { color: #c9d6e6; }
.job h3, .learning h3 { font-size: clamp(1.5rem, 3vw, 2.6rem); font-weight: 850; }
.job h3 small { display: block; font-size: .56em; font-weight: 700; line-height: 1.35; margin: 2px 0 5px; }
.job { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 14px; }
.learning { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 28px clamp(24px, 5vw, 65px); margin-top: clamp(42px, 6vw, 76px); padding-top: 28px; border-top: 1px solid var(--portfolio-rule); }
.learning h3 { line-height: 1.1; margin-bottom: 18px; }
.degree-timeline { margin-left: 6px; padding-left: 20px; border-left: 1px solid var(--portfolio-rule); list-style: none; }
.degree-timeline li { position: relative; padding-bottom: 20px; }
.degree-timeline li:last-child { padding-bottom: 0; }
.degree-timeline li::before { content: ""; position: absolute; top: .52em; left: -25px; width: 9px; height: 9px; border-radius: 50%; background: var(--portfolio-ink-accent); }
.degree-title { display: flex; align-items: center; flex-wrap: wrap; gap: 2px 12px; }
.degree-title h4 { font-size: 1.25rem; font-weight: 850; }
.degree-date { color: var(--portfolio-ink-accent); font: 700 .85rem monospace; }
.learning-label { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 7px; }
.learning-mark { display: inline-block; width: 1em; height: 1em; flex: 0 0 auto; color: var(--portfolio-ink-accent); background: currentColor; mask: var(--mark-image) center / contain no-repeat; opacity: .82; }
.mark-degree { --mark-image: url("../../../assets/marks/graduation-cap.svg"); }
.mark-python { --mark-image: url("../../../assets/marks/python.svg"); }
.mark-sql { --mark-image: url("../../../assets/marks/database.svg"); }
.mark-mongodb { --mark-image: url("../../../assets/marks/mongodb.svg"); }
.mark-leetcode { --mark-image: url("../../../assets/marks/leetcode.svg"); }
.mark-hackerrank { --mark-image: url("../../../assets/marks/hackerrank.svg"); }
.degree-timeline p { margin-top: 4px; color: var(--color-text-300); }
.certificate-links { list-style: none; padding: 0; }
.certificate-links a { display: flex; justify-content: space-between; align-items: center; gap: 10px; min-height: 44px; padding: 8px 2px; border-bottom: 1px solid var(--portfolio-rule); text-decoration: none; font-weight: 750; }
.certificate-links a:hover { background: var(--portfolio-paper-raised); }
.coding { grid-column: 1 / -1; }
.coding-profiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.coding-profiles a { display: flex; flex-direction: column; padding: clamp(12px, 2.5vw, 24px); background: var(--portfolio-paper-raised); border: 1px solid var(--portfolio-rule); border-radius: 10px; color: var(--color-text-400); text-decoration: none; }
.coding-profiles a:hover { border-color: var(--portfolio-ink-accent); }
.coding-profiles a > span:first-child { font-weight: 800; }
.coding-profiles strong { margin-top: 8px; color: var(--portfolio-ink-accent); font-size: clamp(1.4rem, 3vw, 2.25rem); line-height: 1; }
.coding-profiles a > span:last-child { margin-top: 5px; color: var(--color-text-300); }
.learning a:focus-visible { outline: 2px solid var(--portfolio-ink-accent); outline-offset: 3px; }
@media (max-width: 650px) {
  .learning { grid-template-columns: 1fr; }
}
</style>
