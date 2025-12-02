const root = document.documentElement;
const toggleBtn = document.getElementById("theme-toggle");
const yearSpan = document.getElementById("year");
const contactForm = document.getElementById("contact-form");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");
const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalDates = document.getElementById("modal-dates");
const modalSummary = document.getElementById("modal-summary");
const modalTech = document.getElementById("modal-tech");
const modalLearning = document.getElementById("modal-learning");
const modalLive = document.getElementById("modal-live");
const modalCode = document.getElementById("modal-code");
const projectButtons = document.querySelectorAll(".view-project");
const animatedSections = document.querySelectorAll("[data-animate]");

const setTheme = (mode) => {
  root.classList.toggle("dark", mode === "dark");
  localStorage.setItem("theme", mode);
  toggleBtn.textContent = mode === "dark" ? "☀" : "☾";
};

const storedTheme = localStorage.getItem("theme");
if (storedTheme) {
  setTheme(storedTheme);
} else if (prefersDark.matches) {
  setTheme("dark");
}

toggleBtn.addEventListener("click", () => {
  const isDark = root.classList.toggle("dark");
  const mode = isDark ? "dark" : "light";
  localStorage.setItem("theme", mode);
  toggleBtn.textContent = isDark ? "☀" : "☾";
});

prefersDark.addEventListener("change", (event) => {
  if (!localStorage.getItem("theme")) {
    setTheme(event.matches ? "dark" : "light");
  }
});

yearSpan.textContent = new Date().getFullYear();

if (contactForm && window.location.protocol === "file:") {
  const fallbackNotice = document.getElementById("form-note");
  if (fallbackNotice) {
    fallbackNotice.textContent =
      "Local preview detected — your email client will open to finish sending.";
  }

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get("name") || "Someone";
    const email = formData.get("email") || "unknown email";
    const message = formData.get("message") || "";

    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}
Email: ${email}

Message:
${message}`);

    window.location.href = `mailto:smritishet04@gmail.com?subject=${subject}&body=${body}`;
    contactForm.reset();
  });
}

const openModal = (button) => {
  if (!modal) return;
  const card = button.closest(".project-card");
  const title = button.dataset.title;
  const start = button.dataset.start;
  const end = button.dataset.end;
  const tech = button.dataset.tech;
  const summary = button.dataset.summary;
  const learning = button.dataset.learning;
  const live = button.dataset.live;
  const codeLink = card.querySelector(".project-links a")?.href;

  modalTitle.textContent = title;
  modalDates.textContent = `${start} – ${end}`;
  modalSummary.textContent = summary;
  modalTech.textContent = tech;
  modalLearning.textContent = learning;
  modalLive.href = live !== "#" ? live : "#";
  modalLive.style.display = live ? "inline-flex" : "none";
  if (codeLink) {
    modalCode.href = codeLink;
    modalCode.style.display = "inline-flex";
  } else {
    modalCode.style.display = "none";
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
};

const closeModal = () => {
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
};

projectButtons.forEach((button) => {
  button.addEventListener("click", () => openModal(button));
});

if (modal) {
  modal.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-close-modal")) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });
}

// Scroll reveal animations
if ("IntersectionObserver" in window && animatedSections.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  animatedSections.forEach((el) => observer.observe(el));
}


// Projects slider
(() => {
  const slider = document.querySelector('.projects-slider');
  if (!slider) return;

  const track = slider.querySelector('.projects-track');
  const slides = Array.from(track.children);
  const prevBtn = slider.querySelector('.slider-btn--prev');
  const nextBtn = slider.querySelector('.slider-btn--next');
  const dotsContainer = slider.querySelector('.slider-dots');
  let index = 0;
  let autoplayId = null;

  const updateTrack = () => {
    if (!slides.length) return;
    const slideWidth = slides[0].getBoundingClientRect().width + (parseFloat(getComputedStyle(track).gap) || 0);
    track.style.transform = `translateX(-${index * slideWidth}px)`;
    Array.from(dotsContainer.children).forEach((btn, i) => btn.setAttribute('aria-selected', String(i === index)));
  };

  const createDots = () => {
    dotsContainer.innerHTML = '';
    slides.forEach((_, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      btn.addEventListener('click', () => {
        index = i;
        updateTrack();
        restartAutoplay();
      });
      dotsContainer.appendChild(btn);
    });
  };

  const goPrev = () => {
    index = (index - 1 + slides.length) % slides.length;
    updateTrack();
    restartAutoplay();
  };

  const goNext = () => {
    index = (index + 1) % slides.length;
    updateTrack();
    restartAutoplay();
  };

  const startAutoplay = () => {
    stopAutoplay();
    autoplayId = setInterval(() => goNext(), 6000);
  };

  const stopAutoplay = () => {
    if (autoplayId) {
      clearInterval(autoplayId);
      autoplayId = null;
    }
  };

  const restartAutoplay = () => {
    stopAutoplay();
    startAutoplay();
  };

  // init
  if (slides.length <= 1) {
    prevBtn?.setAttribute('hidden', '');
    nextBtn?.setAttribute('hidden', '');
    dotsContainer?.setAttribute('hidden', '');
  } else {
    createDots();
    prevBtn?.addEventListener('click', goPrev);
    nextBtn?.addEventListener('click', goNext);
    slider.addEventListener('mouseenter', stopAutoplay);
    slider.addEventListener('mouseleave', startAutoplay);
    window.addEventListener('resize', updateTrack);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    });
    // pause autoplay when modal opens
    const observerModal = new MutationObserver(() => {
      if (modal && modal.classList.contains('open')) stopAutoplay();
      else startAutoplay();
    });
    if (modal) observerModal.observe(modal, { attributes: true, attributeFilter: ['class'] });

    // start
    updateTrack();
    startAutoplay();
  }

})();

/* Certifications slider + link editor */
(function () {
  const certSection = document.getElementById('certifications');
  if (!certSection) return;

  const slider = certSection.querySelector('.certs-slider');
  const track = slider.querySelector('.certs-track');
  const slides = Array.from(track.querySelectorAll('.cert-card'));
  const prev = slider.querySelector('.cert-btn--prev');
  const next = slider.querySelector('.cert-btn--next');
  const dots = slider.querySelector('.cert-dots');

  const form = document.getElementById('cert-link-form');
  const select = document.getElementById('cert-select');
  const input = document.getElementById('cert-link');
  const saveBtn = document.getElementById('cert-save');
  const clearBtn = document.getElementById('cert-clear');

  let idx = 0;

  const getKey = (id) => `cert-drive-${id}`;

  // load stored links into dataset
  slides.forEach((s) => {
    const id = s.dataset.certId;
    const stored = localStorage.getItem(getKey(id));
    if (stored) s.dataset.drive = stored;
  });

  const update = () => {
    if (!slides.length) return;
    const slideWidth = slides[0].getBoundingClientRect().width + (parseFloat(getComputedStyle(track).gap) || 0);
    track.style.transform = `translateX(-${idx * slideWidth}px)`;
    Array.from(dots.children).forEach((b, i) => b.setAttribute('aria-selected', String(i === idx)));
  };

  const makeDots = () => {
    dots.innerHTML = '';
    slides.forEach((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      b.addEventListener('click', () => { idx = i; update(); });
      dots.appendChild(b);
    });
  };

  const prevSlide = () => { idx = (idx - 1 + slides.length) % slides.length; update(); };
  const nextSlide = () => { idx = (idx + 1) % slides.length; update(); };

  makeDots();
  update();

  prev.addEventListener('click', prevSlide);
  next.addEventListener('click', nextSlide);

  window.addEventListener('resize', update);

  // open drive link when clicking a certificate
  // slides.forEach((s) => {
  //   s.style.cursor = 'pointer';
  //   s.addEventListener('click', (e) => {
  //     // ignore clicks if interacting with form elements
  //     if (e.target.closest('.cert-link-form')) return;
  //     const id = s.dataset.certId;
  //     const drive = s.dataset.drive || localStorage.getItem(getKey(id));
  //     if (drive) window.open(drive, '_blank', 'noopener');
  //     else alert('No Drive link provided yet. Use the editor below to add one.');
  //   });
  // });

  // form behaviour: load selected cert link
  const loadSelected = () => {
    const id = select.value;
    input.value = localStorage.getItem(getKey(id)) || '';
  };

  select.addEventListener('change', loadSelected);
  loadSelected();

  saveBtn.addEventListener('click', () => {
    const id = select.value;
    const url = input.value.trim();
    if (!url) {
      alert('Enter a valid Drive URL to save.');
      return;
    }
    localStorage.setItem(getKey(id), url);
    // update slide dataset if present
    const slide = slides.find(s => s.dataset.certId === id);
    if (slide) slide.dataset.drive = url;
    alert('Link saved locally. Click the certificate to open it.');
  });

  clearBtn.addEventListener('click', () => {
    const id = select.value;
    localStorage.removeItem(getKey(id));
    const slide = slides.find(s => s.dataset.certId === id);
    if (slide) delete slide.dataset.drive;
    input.value = '';
  });

  // keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (document.activeElement && ['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)) return;
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
  });

})();


