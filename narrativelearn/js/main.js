/* =========================================================
   NarrativeLearn — main.js
   Shared logic used across all pages
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  highlightActiveNav();
  renderPathStepper();
  initNavbarCollapseOnClick();
});

/**
 * Highlights the nav link matching the current page (data-page on <body>)
 */
function highlightActiveNav() {
  const currentPage = document.body.getAttribute('data-page');
  document.querySelectorAll('.navlearn .nav-link[data-nav]').forEach(link => {
    if (link.getAttribute('data-nav') === currentPage) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });
}

/**
 * Closes the mobile navbar collapse automatically after a link is tapped
 */
function initNavbarCollapseOnClick() {
  const navCollapse = document.getElementById('mainNav');
  if (!navCollapse) return;
  navCollapse.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (navCollapse.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    });
  });
}

/**
 * Renders the "Learning Path" stepper found on every content page.
 * Reads data-step (1-5) from the container to know current progress.
 */
function renderPathStepper() {
  const container = document.querySelector('.path-stepper');
  if (!container) return;

  const steps = [
    { key: 'material', label: 'Material', icon: '1' },
    { key: 'story', label: 'Story', icon: '2' },
    { key: 'vocabulary', label: 'Vocabulary', icon: '3' },
    { key: 'quiz', label: 'Quiz', icon: '4' },
    { key: 'result', label: 'Result', icon: '5' }
  ];

  const currentKey = container.getAttribute('data-current');
  const currentIndex = steps.findIndex(s => s.key === currentKey);

  let html = '';
  steps.forEach((step, i) => {
    let stateClass = '';
    if (i < currentIndex) stateClass = 'done';
    else if (i === currentIndex) stateClass = 'current';

    const nodeContent = i < currentIndex
      ? '<i class="bi bi-check-lg"></i>'
      : step.icon;

    html += `
      <a href="${step.key}.html" class="path-step ${stateClass}" style="text-decoration:none;">
        <div class="node">${nodeContent}</div>
        <div class="label">${step.label}</div>
      </a>`;

    if (i < steps.length - 1) {
      html += `<div class="path-line ${i < currentIndex ? 'done' : ''}"></div>`;
    }
  });

  container.innerHTML = html;
}

/**
 * Small helper: scroll a material section into view when sidebar link clicked
 */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    const offset = 95;
    const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}
