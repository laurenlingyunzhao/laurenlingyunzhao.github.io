/**
 * Big & Spaced 3D Carousel
 * - Bigger cards (controlled via CSS vars)
 * - More distance between cards by using a larger radius
 * - Auto builds all your events and positions them evenly
 * - Pause rotation on hover (handled in CSS)
 */

const EVENTS = [
  {
    title: "Community Event: Thai Tailor",
    link: "https://www.yelp.com/biz/community-event-thai-tail-houston?hrid=WsLMvDGGC8pmYE7PDDLzxA",
    img: "https://s3-media0.fl.yelpcdn.com/bphoto/vH4AHBobVdypPXgNi1sdMQ/l.jpg",
  },
  {
    title: "Elite on Fire Event: Echoes Cafe",
    link: "https://www.yelp.com/biz/elite-on-fire-event-echoes-cafe-houston",
    img: "https://s3-media0.fl.yelpcdn.com/bphoto/a61xvIEfR-rzMa87_86izQ/348s.jpg",
  },
  {
    title: "Elite Event: Rhay's Restaurant",
    link: "https://www.yelp.com/biz/elite-event-rhays-restaurant-houston",
    img: "https://s3-media0.fl.yelpcdn.com/bphoto/BJIee5vAb4pFMqQ4vDhgGA/348s.jpg",
  },
  {
    title: "Elite Event: Rado Market",
    link: "https://www.yelp.com/biz/elite-event-bhm-market-at-the-rado-market-houston",
    img: "https://s3-media0.fl.yelpcdn.com/bphoto/Niymm68V9tcthtLQ3sMSNg/348s.jpg",
  },
  {
    title: "Elite Event: Post Script",
    link: "https://www.yelp.com/biz/elite-event-pink-party-at-postscript-houston",
    img: "https://s3-media0.fl.yelpcdn.com/bphoto/aGdwh2FzZer5y-eWKXr0zw/o.jpg",
  },
  {
    title: "Elite Event: HUP Noodle Bar",
    link: "https://www.yelp.com/biz/elite-event-phobruary-at-hup-noodle-bar-houston",
    img: "https://s3-media0.fl.yelpcdn.com/bphoto/dzvdRFhi_0hiuoQdJKKiGQ/348s.jpg",
  },
  {
    title: "Badge Day at Ion",
    link: "https://www.yelp.com/biz/elite-event-badge-day-2025-at-the-ion-houston",
    img: "https://s3-media0.fl.yelpcdn.com/bphoto/ehPtGcaOy7rnvvcJAqi35A/348s.jpg",
  },
  {
    title: "Elite Event: Sunday Social",
    link: "https://www.yelp.com/biz/elite-on-fire-event-sunday-social-houston",
    img: "https://s3-media0.fl.yelpcdn.com/bphoto/3bawg1GVPOf4BffYju4qhQ/348s.jpg",
  },
  {
    title: "Elite Event: Saigon Hustle",
    link: "https://www.yelp.com/biz/elite-event-saigon-hustle-spring-branch-houston",
    img: "https://s3-media0.fl.yelpcdn.com/bphoto/FavwrJHGjOKyRk0--ut3pA/348s.jpg",
  },
  {
    title: "Elites on Fire Event: Karne Steakhouse",
    link: "https://www.yelp.com/biz/elite-on-fire-event-karne-steakhouse-houston",
    img: "https://s3-media0.fl.yelpcdn.com/bphoto/2QnDhMTC24oIPhm-X_P2fg/348s.jpg",
  },
  {
    title: "Yelper Party: Autumn's Up",
    link: "https://www.yelp.com/biz/yelps-autumns-up-at-stest%C3%AD-food-hall-and-beer-garden-houston",
    img: "https://s3-media0.fl.yelpcdn.com/bphoto/FtrQB95Gulu4DCOcQ_LbIw/348s.jpg",
  },
  {
    title: "Elite Event: Nando's Peri Peri",
    link: "https://www.yelp.com/biz/elite-event-nandos-peri-peri-post-oak-houston",
    img: "https://s3-media0.fl.yelpcdn.com/bphoto/G8eO2M9lWUhPRmD_pMvnMQ/348s.jpg",
  },
];

const ring = document.getElementById("card3d");

// Build a horizontal, draggable carousel (track + cards + dots)
ring.innerHTML = `<div class="track" aria-hidden="false"></div><div class="carousel-dots" aria-hidden="true"></div>`;
const track = ring.querySelector('.track');
const dotsContainer = ring.querySelector('.carousel-dots');

// make carousel container focusable for keyboard navigation
ring.tabIndex = 0;
// make track focusable and labelled for better trackpad/wheel behavior
track.tabIndex = 0;
track.setAttribute('role', 'region');
track.setAttribute('aria-label', 'Events carousel');
// ensure track keeps the scroll inside itself
// allow vertical scroll to bubble to the page; only contain horizontal overscroll
track.style.overscrollBehavior = 'auto';

// Create left/right nav buttons and wire them
const navWrap = document.createElement('div');
navWrap.className = 'carousel-nav';

const leftBtn = document.createElement('button');
leftBtn.className = 'nav-btn left';
leftBtn.innerText = '‹';
leftBtn.setAttribute('aria-label', 'Previous page');
leftBtn.tabIndex = 0;

const rightBtn = document.createElement('button');
rightBtn.className = 'nav-btn right';
rightBtn.innerText = '›';
rightBtn.setAttribute('aria-label', 'Next page');
rightBtn.tabIndex = 0;

navWrap.appendChild(leftBtn);
navWrap.appendChild(rightBtn);
ring.appendChild(navWrap);

function updateNavButtons() {
  const totalPages = Math.ceil(EVENTS.length / cardsPerView);
  if (totalPages <= 1) {
    leftBtn.style.display = 'none';
    rightBtn.style.display = 'none';
    return;
  }
  leftBtn.style.display = '';
  rightBtn.style.display = '';
  leftBtn.disabled = currentPage <= 0;
  rightBtn.disabled = currentPage >= totalPages - 1;
}

leftBtn.addEventListener('click', () => goToPage(currentPage - 1));
rightBtn.addEventListener('click', () => goToPage(currentPage + 1));

// keyboard activation
leftBtn.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goToPage(currentPage - 1); } });
rightBtn.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goToPage(currentPage + 1); } });

EVENTS.forEach((e) => {
  const card = document.createElement('div');
  card.className = 'card';

  const a = document.createElement('a');
  a.href = e.link;
  a.target = '_blank';
  a.rel = 'noopener';

  const img = document.createElement('img');
  img.src = e.img;
  // performance & accessibility
  img.loading = 'lazy';
  img.decoding = 'async';
  img.alt = e.title;

  a.appendChild(img);
  card.appendChild(a);

  const title = document.createElement('div');
  title.className = 'title';
  title.textContent = e.title;
  card.appendChild(title);

  // accessibility: make each card focusable and describeable
  card.tabIndex = 0;
  card.setAttribute('role', 'group');
  card.setAttribute('aria-label', `${e.title}`);

  track.appendChild(card);
});

// Slider state
let cardsPerView = getCardsPerView();
let currentPage = 0;
let isDragging = false;
let startX = 0;
let currentTranslate = 0;
let prevTranslate = 0;
let animationID = null;

function getCardsPerView() {
  const w = window.innerWidth;
  if (w >= 1000) return 3;
  if (w >= 700) return 2;
  return 1;
}

function updateLayout() {
  cardsPerView = getCardsPerView();
  buildDots();
  goToPage(currentPage);
  updateNavButtons && updateNavButtons();
}

function buildDots() {
  const count = Math.ceil(EVENTS.length / cardsPerView);
  dotsContainer.innerHTML = '';
  dotsContainer.setAttribute('role', 'tablist');
  dotsContainer.setAttribute('aria-label', 'Carousel pages');
  for (let i = 0; i < count; i++) {
    const d = document.createElement('div');
    d.className = 'dot' + (i === currentPage ? ' active' : '');
    d.dataset.index = i;
    d.setAttribute('role', 'button');
    d.setAttribute('aria-label', `Go to page ${i + 1} of ${count}`);
    d.tabIndex = 0;
    d.addEventListener('click', () => goToPage(i));
    d.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        goToPage(i);
      }
    });
    dotsContainer.appendChild(d);
  }
}

function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

function getPageWidth() {
  const cardEl = track.querySelector('.card');
  if (!cardEl) return 0;
  const cardRect = cardEl.getBoundingClientRect();
  const cardW = cardRect.width;
  const gap = parseFloat(getComputedStyle(track).gap) || 20;
  return (cardW + gap) * cardsPerView;
}

function goToPage(page) {
  const totalPages = Math.ceil(EVENTS.length / cardsPerView);
  currentPage = clamp(page, 0, totalPages - 1);
  const pageWidth = getPageWidth();
  const left = currentPage * pageWidth;
  // scroll the track so native touch/scroll works well
  track.scrollTo({ left, behavior: 'smooth' });

  // update dots
  Array.from(dotsContainer.children).forEach((d, idx) => {
    d.classList.toggle('active', idx === currentPage);
    if (idx === currentPage) {
      d.setAttribute('aria-current', 'true');
    } else {
      d.removeAttribute('aria-current');
    }
  });
  // update nav buttons state
  updateNavButtons && updateNavButtons();
  // update center/large card state quickly when programmatic page change occurs
  setTimeout(updateCenterCard, 40);
}

// Native scroll handling + wheel support for horizontal scroll only
// Let vertical scroll events propagate to the page so users can scroll up/down normally.
track.addEventListener('wheel', (e) => {
  const absX = Math.abs(e.deltaX);
  const absY = Math.abs(e.deltaY);
  // If horizontal movement dominates (or user holds Shift), handle horizontal scroll here
  if (absX > absY || e.shiftKey) {
    const delta = e.deltaX || e.deltaY;
    track.scrollLeft += delta;
    e.preventDefault(); // prevent page scroll when intentionally scrolling horizontally
  } else {
    // Let the event bubble so the page can scroll vertically
  }
}, { passive: false });

// When scrolling stops, snap to nearest page
let scrollTimeout = null;
track.addEventListener('scroll', () => {
  clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => {
    const pageWidth = getPageWidth();
    if (!pageWidth) return;
    const page = Math.round(track.scrollLeft / pageWidth);
    if (page !== currentPage) goToPage(page);
    else {
      // ensure a tidy snap even if same page
      goToPage(page);
    }
    // update which card is centered / large on small screens
    updateCenterCard();
  }, 120);
});

// Mark the centered card (or the visible card on the last page) so CSS can enlarge it on mobile
function updateCenterCard() {
  const cards = Array.from(track.querySelectorAll('.card'));
  if (!cards.length) return;
  // remove any previous markers
  cards.forEach(c => c.classList.remove('is-large'));

  // compute the index of the first card visible in current page
  const visibleStartIndex = currentPage * cardsPerView;

  // choose the middle card in the page (for cardsPerView>1) or the single card
  const middleOffset = Math.floor(cardsPerView / 2);
  let centerIndex = visibleStartIndex + middleOffset;

  // clamp
  centerIndex = Math.max(0, Math.min(cards.length - 1, centerIndex));

  // On small screens (1 card per view), make the centered card 'is-large'
  if (cardsPerView === 1) {
    const c = cards[centerIndex];
    c && c.classList.add('is-large');
  } else {
    // if last page and fewer cards, emphasize the last visible card optionally
    const totalPages = Math.ceil(EVENTS.length / cardsPerView);
    if (currentPage === totalPages - 1) {
      const lastIndex = Math.min(cards.length - 1, visibleStartIndex + cardsPerView - 1);
      cards[lastIndex] && cards[lastIndex].classList.add('is-large');
    }
  }
}

// Keyboard navigation when carousel has focus
ring.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') {
    e.preventDefault();
    goToPage(currentPage - 1);
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    goToPage(currentPage + 1);
  }
});

// also handle cancel/out
track.addEventListener('pointercancel', () => { isDragging = false; goToPage(currentPage); });

// init
window.addEventListener('resize', updateLayout);
updateLayout();



const indicator = document.querySelector('.nav-indicator');
const items = document.querySelectorAll('.nav-item');

function handleIndicator(el) {
  items.forEach(item => {
    item.classList.remove('is-active');
    item.removeAttribute('style');
  });
  
  // Horizontal indicator for all screen sizes
  indicator.style.width = `${el.offsetWidth}px`;
  indicator.style.height = '5px';
  indicator.style.left = `${el.offsetLeft}px`;
  indicator.style.top = 'auto';
  indicator.style.bottom = '0px';
  
  indicator.style.backgroundColor = el.getAttribute('active-color');
  el.classList.add('is-active');
  el.style.color = el.getAttribute('active-color');
}

// Smooth scroll navigation
items.forEach((item) => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    handleIndicator(e.target);
    
    const targetId = e.target.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
  
  item.classList.contains('is-active') && handleIndicator(item);
});

// Update active nav item on scroll
function updateActiveNav() {
  const sections = document.querySelectorAll('.page-section');
  const scrollPos = window.scrollY + 100;
  
  sections.forEach((section) => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');
    const navItem = document.querySelector(`a[href="#${id}"]`);
    
    if (scrollPos >= top && scrollPos < bottom) {
      if (navItem && !navItem.classList.contains('is-active')) {
        handleIndicator(navItem);
      }
    }
  });
}

window.addEventListener('scroll', () => {
  // Update active navigation
  updateActiveNav();
  
  // Handle navigation hide/show
  const isMobile = window.innerWidth <= 580;
  
  if (isMobile) {
    // Hide/show nav on mobile
    if (window.scrollY > lastScrollY) {
      nav.style.transform = 'translateX(-50%) translateY(-100%)';
    } else {
      nav.style.transform = 'translateX(-50%) translateY(0)';
    }
  } else {
    // Hide/show nav on desktop (top-left)
    if (window.scrollY > lastScrollY) {
      nav.style.transform = 'translateY(-100%)';
    } else {
      nav.style.transform = 'translateY(0)';
    }
  }
  
  lastScrollY = window.scrollY;
});

// Navigation scroll behavior variables
let lastScrollY = window.scrollY;
const nav = document.querySelector('.nav');

// Handle window resize for navigation indicator
window.addEventListener('resize', () => {
  const activeItem = document.querySelector('.nav-item.is-active');
  if (activeItem) {
    handleIndicator(activeItem);
  }
});



const bubbles = [
  {
    label: "GT",
    title: "Georgia Institute of Technology",
    description: "Master of Science in Analytics\n2025 - 2027",
    size: 120,
    colors: ["#67e8f9", "#4f46e5"]
  },
  {
    label: "UH",
    title: "University of Houston",
    description: "Bachelor of Business Administration in Management, Marketing (Cum Laude)\n2023 - 2024",
    size: 90,
    colors: ["#c084fc", "#6366f1"]
  },
  {
    label: "AT&T",
    title: "AT&T",
    description: "<b>B2B Sales Intern\nMay 2025– July 2025</b>\nAs a B2B Sales Intern, I targeted SMBs, made 65+ daily cold calls, secured client meetings, and used Salesforce, Gong, and Tableau to drive sales strategy.",
    size: 100,
    colors: ["#60a5fa", "#1e40af"]
  },
  {
    label: "Yelp",
    title: "Yelp",
    description: "<b>Community Intern\nOct 2024– Apr 2025</b>\nDuring my Yelp Community Internship, I planned events, created digital content, analyzed CRM data, and boosted campaign engagement by 10%.",
    size: 130,
    colors: ["#f472b6", "#db2777"]
  },
  {
    label: "Amazon",
    title: "Amazon",
    description: "<b>Area Manager Intern\nMay 2024– July 2024</b>\nDuring my Area Manager Internship at Amazon, I supervised 1,000+ associates, drove process improvements, and partnered with teams to boost efficiency.",
    size: 110,
    colors: ["#fde047", "#f97316"]
  }
];

const wrapper = document.getElementById("bubble-wrapper");

bubbles.forEach((b, i) => {
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.style.width = b.size + "px";
  bubble.style.height = b.size + "px";
  bubble.style.background = `radial-gradient(circle at 75% 30%, ${b.colors[0]} 20%, ${b.colors[1]})`;
  bubble.style.top = `${i < 2 ? 20 : 55}%`;
  bubble.style.left = `${10 + i * 17 + Math.random() * 5}%`;
  bubble.style.animationDelay = `${Math.random() * 3}s`;

  const text = document.createElement("div");
  text.textContent = b.label;

  const tooltip = document.createElement("div");
  tooltip.className = "tooltip";
  tooltip.innerHTML = `<strong>${b.title}</strong><br>${b.description.replace(/\n/g, "<br>")}`;

  bubble.appendChild(text);
  bubble.appendChild(tooltip);
  wrapper.appendChild(bubble);
});


// Optimize carousel performance
let isCarouselVisible = false;

function handleCarouselVisibility() {
  const carousel = document.getElementById('card3d');
  if (!carousel) return;
  
  const rect = carousel.getBoundingClientRect();
  const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
  
  if (isVisible && !isCarouselVisible) {
    carousel.style.animationPlayState = 'running';
    isCarouselVisible = true;
  } else if (!isVisible && isCarouselVisible) {
    carousel.style.animationPlayState = 'paused';
    isCarouselVisible = false;
  }
}

// Add intersection observer for better performance
const observerOptions = {
  root: null,
  rootMargin: '100px',
  threshold: 0.1
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.target.id === 'events') {
      handleCarouselVisibility();
    }
  });
}, observerOptions);

// Observe sections
document.querySelectorAll('.page-section').forEach(section => {
  sectionObserver.observe(section);
});
