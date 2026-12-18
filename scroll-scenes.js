// Project road: each build is a chapter in the page, not a carousel.
const projectSection = document.getElementById('projects');
const projectOrder = ['selftext', 'naya', 'airnaxis', 'watch', 'daira', 'crm', 'blood', 'evm', 'edu'];
const projectCards = projectOrder.map(key => projectSection.querySelector(`[data-project="${key}"]`)).filter(Boolean);
const road = document.createElement('div');
road.className = 'project-scenes project-road';
road.setAttribute('aria-label', 'Project road — scroll to explore each build');
const track = document.createElement('div');
track.className = 'scene-panels project-road-track';
track.id = 'project-road-track';
road.append(track);
projectSection.insertBefore(road, projectSection.querySelector('.feature-grid'));
projectCards.forEach((card, index) => {
  card.classList.remove('reveal');
  card.classList.add('scene-panel', 'road-chapter');
  card.dataset.projectNumber = String(index + 1).padStart(2, '0');
  card.style.setProperty('--chapter-index', index);
  track.append(card);
});
projectSection.querySelector('.feature-grid')?.remove();
projectSection.querySelector('.small-grid')?.remove();

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const updateChapterMotion = () => {
  if (reduced.matches) return;
  document.querySelectorAll('.road-chapter').forEach(chapter => {
    const rect = chapter.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, 1 - Math.abs(rect.top + rect.height / 2 - innerHeight / 2) / (innerHeight * .9)));
    chapter.style.setProperty('--chapter-focus', progress.toFixed(3));
    chapter.classList.toggle('is-focused', progress > .38);
  });
};
let motionFrame = 0;
addEventListener('scroll', () => {
  if (motionFrame) return;
  motionFrame = requestAnimationFrame(() => { updateChapterMotion(); motionFrame = 0; });
}, { passive: true });
addEventListener('resize', updateChapterMotion);
updateChapterMotion();
