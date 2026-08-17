/**
 * The Psychology of Consistency - Interactive Scripts
 * Features: Reading progress, TOC Scrollspy, Search & Category Filter,
 * Interactive Dissonance Simulator, Accordion System, Theme Toggle, and Citations.
 */

document.addEventListener('DOMContentLoaded', () => {
  initReadingProgress();
  initThemeToggle();
  initTableOfContents();
  initTheoryExplorer();
  initDissonanceSimulator();
  initBackToTop();
  initCitationCopy();
});

/* ==========================================================================
   1. Reading Progress Bar
   ========================================================================== */
function initReadingProgress() {
  const progressBar = document.getElementById('reading-progress-bar');
  if (!progressBar) return;

  const updateProgress = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  };

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}

/* ==========================================================================
   2. Theme Toggle (Light / Dark Mode)
   ========================================================================== */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeIconSun = document.getElementById('theme-icon-sun');
  const themeIconMoon = document.getElementById('theme-icon-moon');
  if (!themeToggleBtn) return;

  // Retrieve stored preference or default to light
  const storedTheme = localStorage.getItem('theme-preference') || 
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme-preference', theme);

    if (themeIconSun && themeIconMoon) {
      if (theme === 'dark') {
        themeIconSun.classList.remove('hidden');
        themeIconMoon.classList.add('hidden');
      } else {
        themeIconSun.classList.add('hidden');
        themeIconMoon.classList.remove('hidden');
      }
    }
  };

  applyTheme(storedTheme);

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  });
}

/* ==========================================================================
   3. Table of Contents & Scrollspy
   ========================================================================== */
function initTableOfContents() {
  const sections = document.querySelectorAll('section[id], article[id]');
  const tocLinks = document.querySelectorAll('.toc-link');
  if (!tocLinks.length || !sections.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '-10% 0px -70% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        tocLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(sec => observer.observe(sec));
}

/* ==========================================================================
   4. Theory Explorer: Search, Category Filters, & Accordion
   ========================================================================== */
function initTheoryExplorer() {
  const searchInput = document.getElementById('theory-search-input');
  const filterPills = document.querySelectorAll('.category-filter-btn');
  const theoryCards = document.querySelectorAll('.theory-card');
  const resultCount = document.getElementById('theory-results-count');
  const expandAllBtn = document.getElementById('expand-all-theories');
  const collapseAllBtn = document.getElementById('collapse-all-theories');

  let activeCategory = 'all';
  let searchQuery = '';

  const filterCards = () => {
    let visibleCount = 0;

    theoryCards.forEach(card => {
      const category = card.getAttribute('data-category');
      const textContent = (card.innerText || card.textContent).toLowerCase();
      const matchesCategory = activeCategory === 'all' || category === activeCategory;
      const matchesSearch = searchQuery === '' || textContent.includes(searchQuery);

      if (matchesCategory && matchesSearch) {
        card.classList.remove('hidden');
        visibleCount++;
      } else {
        card.classList.add('hidden');
      }
    });

    if (resultCount) {
      resultCount.textContent = `Showing ${visibleCount} of ${theoryCards.length} topics`;
    }
  };

  // Search input handler
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      filterCards();
    });
  }

  // Category filter click handler
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => {
        p.classList.remove('bg-blue-600', 'text-white', 'border-blue-600');
        p.classList.add('bg-slate-100', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');
      });

      pill.classList.remove('bg-slate-100', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');
      pill.classList.add('bg-blue-600', 'text-white', 'border-blue-600');

      activeCategory = pill.getAttribute('data-category');
      filterCards();
    });
  });

  // Accordion toggle per card
  theoryCards.forEach(card => {
    const trigger = card.querySelector('.theory-accordion-trigger');
    if (trigger) {
      trigger.addEventListener('click', () => {
        const isOpen = card.classList.contains('is-open');
        card.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
      });
    }
  });

  // Expand / Collapse all buttons
  if (expandAllBtn) {
    expandAllBtn.addEventListener('click', () => {
      theoryCards.forEach(card => {
        if (!card.classList.contains('hidden')) {
          card.classList.add('is-open');
          const trigger = card.querySelector('.theory-accordion-trigger');
          if (trigger) trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  if (collapseAllBtn) {
    collapseAllBtn.addEventListener('click', () => {
      theoryCards.forEach(card => {
        card.classList.remove('is-open');
        const trigger = card.querySelector('.theory-accordion-trigger');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

/* ==========================================================================
   5. Interactive Cognitive Dissonance Simulator
   ========================================================================== */
function initDissonanceSimulator() {
  const presetSelect = document.getElementById('sim-preset');
  const beliefStrengthInput = document.getElementById('sim-belief-strength');
  const behaviorFreqInput = document.getElementById('sim-behavior-freq');
  const justificationInput = document.getElementById('sim-justification');

  const beliefValueDisplay = document.getElementById('sim-belief-val');
  const behaviorValueDisplay = document.getElementById('sim-behavior-val');
  const justificationValueDisplay = document.getElementById('sim-justification-val');

  const tensionGauge = document.getElementById('sim-tension-gauge');
  const tensionScore = document.getElementById('sim-tension-score');
  const stateLabel = document.getElementById('sim-state-label');
  const stateDesc = document.getElementById('sim-state-desc');

  const pathBehaviorBtn = document.getElementById('sim-path-behavior');
  const pathBeliefBtn = document.getElementById('sim-path-belief');
  const pathRationalizeBtn = document.getElementById('sim-path-rationalize');

  if (!beliefStrengthInput || !behaviorFreqInput) return;

  const presets = {
    smoking: {
      belief: 90,
      behavior: 80,
      justification: 20,
      beliefLabel: 'Belief: "Smoking severely ruins long-term health."',
      behaviorLabel: 'Action: Smokes 1 pack of cigarettes daily.'
    },
    study: {
      belief: 85,
      behavior: 25,
      justification: 30,
      beliefLabel: 'Belief: "I need consistent daily study to master my exams."',
      behaviorLabel: 'Action: Only studies the night before deadlines.'
    },
    fitness: {
      belief: 95,
      behavior: 15,
      justification: 40,
      beliefLabel: 'Belief: "Regular exercise and clean diet are vital for vitality."',
      behaviorLabel: 'Action: Skips gym and orders fast food daily.'
    },
    spending: {
      belief: 80,
      behavior: 75,
      justification: 50,
      beliefLabel: 'Belief: "Saving money is essential for financial stability."',
      behaviorLabel: 'Action: Impulse buys luxury items constantly.'
    }
  };

  const calculateDissonance = () => {
    const belief = parseInt(beliefStrengthInput.value, 10);
    const behavior = parseInt(behaviorFreqInput.value, 10);
    const justification = parseInt(justificationInput.value, 10);

    if (beliefValueDisplay) beliefValueDisplay.textContent = `${belief}%`;
    if (behaviorValueDisplay) behaviorValueDisplay.textContent = `${behavior}%`;
    if (justificationValueDisplay) justificationValueDisplay.textContent = `${justification}%`;

    // Mathematical tension calculation
    // Conflict magnitude = (Belief * Behavior) / 100 - (Justification * 0.6)
    const rawConflict = Math.abs(belief * (behavior / 100));
    const mitigatedTension = Math.max(0, Math.min(100, Math.round(rawConflict - (justification * 0.45))));

    if (tensionGauge) {
      tensionGauge.style.width = `${mitigatedTension}%`;
      if (mitigatedTension > 65) {
        tensionGauge.className = 'meter-gauge h-full rounded-full bg-rose-500';
      } else if (mitigatedTension > 35) {
        tensionGauge.className = 'meter-gauge h-full rounded-full bg-amber-500';
      } else {
        tensionGauge.className = 'meter-gauge h-full rounded-full bg-emerald-500';
      }
    }

    if (tensionScore) {
      tensionScore.textContent = `${mitigatedTension} / 100`;
    }

    if (stateLabel && stateDesc) {
      if (mitigatedTension > 65) {
        stateLabel.textContent = 'Acute Cognitive Dissonance (High Distress)';
        stateLabel.className = 'font-bold text-rose-600 dark:text-rose-400';
        stateDesc.textContent = 'Severe internal contradiction between deeply held convictions and actual actions. The mind experiences urgent psychological discomfort demanding rapid resolution.';
      } else if (mitigatedTension > 35) {
        stateLabel.textContent = 'Moderate Psychological Tension';
        stateLabel.className = 'font-bold text-amber-600 dark:text-amber-400';
        stateDesc.textContent = 'Noticeable contradiction mitigated by minor rationalizations. Cognitive dissonance is active and prone to defensive reasoning.';
      } else {
        stateLabel.textContent = 'Cognitive Equilibrium (Consonance)';
        stateLabel.className = 'font-bold text-emerald-600 dark:text-emerald-400';
        stateDesc.textContent = 'High alignment between values, beliefs, and behavior. Psychological stability and mental peace are maintained.';
      }
    }
  };

  // Event listeners for inputs
  beliefStrengthInput.addEventListener('input', calculateDissonance);
  behaviorFreqInput.addEventListener('input', calculateDissonance);
  justificationInput.addEventListener('input', calculateDissonance);

  // Preset selector
  if (presetSelect) {
    presetSelect.addEventListener('change', (e) => {
      const presetKey = e.target.value;
      if (presets[presetKey]) {
        const p = presets[presetKey];
        beliefStrengthInput.value = p.belief;
        behaviorFreqInput.value = p.behavior;
        justificationInput.value = p.justification;

        const presetBeliefLabel = document.getElementById('sim-preset-belief-label');
        const presetBehaviorLabel = document.getElementById('sim-preset-behavior-label');
        if (presetBeliefLabel) presetBeliefLabel.textContent = p.beliefLabel;
        if (presetBehaviorLabel) presetBehaviorLabel.textContent = p.behaviorLabel;

        calculateDissonance();
      }
    });
  }

  // Interactive Resolution Buttons
  if (pathBehaviorBtn) {
    pathBehaviorBtn.addEventListener('click', () => {
      behaviorFreqInput.value = 10;
      justificationInput.value = 10;
      calculateDissonance();
      highlightButtonFeedback(pathBehaviorBtn);
    });
  }

  if (pathBeliefBtn) {
    pathBeliefBtn.addEventListener('click', () => {
      beliefStrengthInput.value = 20;
      justificationInput.value = 10;
      calculateDissonance();
      highlightButtonFeedback(pathBeliefBtn);
    });
  }

  if (pathRationalizeBtn) {
    pathRationalizeBtn.addEventListener('click', () => {
      justificationInput.value = 95;
      calculateDissonance();
      highlightButtonFeedback(pathRationalizeBtn);
    });
  }

  function highlightButtonFeedback(btn) {
    const originalText = btn.innerHTML;
    btn.classList.add('ring-2', 'ring-blue-500');
    setTimeout(() => {
      btn.classList.remove('ring-2', 'ring-blue-500');
    }, 600);
  }

  // Initial calculation
  calculateDissonance();
}

/* ==========================================================================
   6. Back to Top Smooth Scroll
   ========================================================================== */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  const toggleVisibility = () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', toggleVisibility, { passive: true });
  toggleVisibility();

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ==========================================================================
   7. Academic Citation Copy Tool
   ========================================================================== */
function initCitationCopy() {
  const copyBtn = document.getElementById('copy-citation-btn');
  const citationText = document.getElementById('citation-text');
  const toast = document.getElementById('copy-toast');
  if (!copyBtn || !citationText) return;

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(citationText.innerText.trim());
      if (toast) {
        toast.classList.remove('opacity-0', 'pointer-events-none');
        toast.classList.add('opacity-100');
        setTimeout(() => {
          toast.classList.remove('opacity-100');
          toast.classList.add('opacity-0', 'pointer-events-none');
        }, 2200);
      }
    } catch (err) {
      console.error('Failed to copy citation: ', err);
    }
  });
}