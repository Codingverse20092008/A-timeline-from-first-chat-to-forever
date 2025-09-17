// Love Story Timeline - script.js
const milestones = [
  {
    icon: '🌸',
    title: 'First Meeting',
    description: 'The day our paths first crossed, and the world felt a little brighter.'
  },
  {
    icon: '💬',
    title: 'First Chat',
    description: 'Our first conversation, filled with shy smiles and endless curiosity.'
  },
  {
    icon: '☕',
    title: 'First Date',
    description: 'A cup of coffee, laughter, and the first spark of something beautiful.'
  },
  {
    icon: '❤️',
    title: 'Confession',
    description: 'Hearts on sleeves, feelings revealed, and love blossomed.'
  },
  {
    icon: '💍',
    title: 'Proposal',
    description: 'A promise for forever, sealed with a ring and happy tears.'
  },
  {
    icon: '✨',
    title: 'Forever Together',
    description: 'Our journey continues, hand in hand, hearts aglow.'
  }
];

function createCard(milestone, i) {
  const card = document.createElement('div');
  card.className = 'timeline-card';
  if (i === milestones.length - 1) card.classList.add('final');

  const icon = document.createElement('div');
  icon.className = 'timeline-icon';
  icon.textContent = milestone.icon;
  card.appendChild(icon);

  const title = document.createElement('div');
  title.className = 'timeline-title';
  card.appendChild(title);

  const desc = document.createElement('div');
  desc.className = 'timeline-description';
  desc.textContent = milestone.description;
  card.appendChild(desc);

  // Store for animation refs
  card._icon = icon;
  card._title = title;
  card._desc = desc;
  card._titleText = milestone.title;

  return card;
}

function typewriterEffect(element, text, delay = 60) {
  element.textContent = '';
  let i = 0;
  function type() {
    if (i < text.length) {
      element.textContent += text[i];
      i++;
      setTimeout(type, delay);
    }
  }
  type();
}

// Animate the vertical timeline connecting line as a separate element
function setupTimelineLine() {
  let line = document.querySelector('.timeline-line');
  if (!line) {
    line = document.createElement('div');
    line.className = 'timeline-line';
    document.querySelector('.timeline').appendChild(line);
  }
}

function animateTimeline() {
  const cards = Array.from(document.querySelectorAll('.timeline-card'));
  const timeline = document.querySelector('.timeline');
  const line = document.querySelector('.timeline-line');

  function revealCards() {
    let maxVisibleIdx = -1;
    cards.forEach((card, idx) => {
      const rect = card.getBoundingClientRect();
      const inView = rect.top < window.innerHeight - 80;
      if (inView && !card.classList.contains('active')) {
        card.classList.add('active');
        // Fade + slide in
        anime({
          targets: card,
          opacity: [0, 1],
          translateY: [40, 0],
          easing: 'easeOutCubic',
          duration: 650 + idx * 100
        });
        // Bounce icon
        anime({
          targets: card._icon,
          scale: [0.7, 1.2, 1],
          easing: 'easeOutElastic(1, .7)',
          duration: 800
        });
        // Typewriter for title
        setTimeout(() => typewriterEffect(card._title, card._titleText, 55), 350);
        // Description fade in
        setTimeout(() => {
          anime({
            targets: card._desc,
            opacity: [0, 1],
            easing: 'easeOutCubic',
            duration: 650
          });
        }, 700);
      }
      if (inView) maxVisibleIdx = idx;
    });
    // Animate timeline line height
    if (line && cards.length) {
      let top = cards[0].offsetTop + cards[0].offsetHeight / 2;
      let bottom = top;
      if (maxVisibleIdx >= 0) {
        bottom = cards[maxVisibleIdx].offsetTop + cards[maxVisibleIdx].offsetHeight / 2;
      }
      anime({
        targets: line,
        height: Math.max(0, bottom - top) + 'px',
        top: top + 'px',
        easing: 'easeInOutCubic',
        duration: 500
      });
    }
  }
  revealCards();
  window.addEventListener('scroll', revealCards);
  window.addEventListener('resize', revealCards);
}

document.addEventListener('DOMContentLoaded', () => {
  const introOverlay = document.getElementById('introOverlay');
  const seeJourneyBtn = document.getElementById('seeJourneyBtn');
  const mainContent = document.getElementById('mainContent');
  let timelineInitialized = false;

  function revealTimeline() {
    introOverlay.classList.add('fade-out');
    setTimeout(() => {
      introOverlay.style.display = 'none';
      mainContent.style.display = '';
      if (!timelineInitialized) {
        const timeline = document.getElementById('timeline');
        milestones.forEach((m, i) => {
          timeline.appendChild(createCard(m, i));
        });
        setupTimelineLine();
        animateTimeline();
        timelineInitialized = true;
      }
    }, 700);
  }

  seeJourneyBtn.addEventListener('click', revealTimeline);
});
