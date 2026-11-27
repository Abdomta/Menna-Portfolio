//  """/**
//  * MENNA ABDELSAMIE — JUNIOR ARCHITECT PORTFOLIO
//  * Clean, modular ES6+ vanilla JavaScript architecture
//  */

// 'use strict';

const PORTFOLIO_PROJECTS = {
  "featured-complex": {
    title: "Architectural Complex — Spatial & Lighting Study",
    category: "Featured Architectural Monograph",
    description:
      "A three-perspective architectural presentation examining overall massing under natural daylight, exterior illumination dynamics at night, and the formal proportions of the main entrance approach.",
    highlights: [
      "Image 01 — Daytime Aerial View: Primary cover perspective illustrating spatial massing and daytime site organization.",
      "Image 02 — Nighttime Aerial View: Supporting perspective evaluating architectural lighting hierarchy and evening atmosphere.",
      "Image 03 — Main Entrance: Dedicated architectural study of entrance geometry, human scale, and facade articulation.",
    ],
    images: [
      {
        src: "assets/images/project-aerial-day.jpg",
        alt: "Daytime aerial view showing overall architectural massing, circulation paths, and landscape integration",
        caption:
          "Image 01 — Daytime Aerial View: Overall architectural massing and daytime site integration.",
      },
      {
        src: "assets/images/project-aerial-night.jpg",
        alt: "Nighttime aerial view highlighting exterior architectural lighting and illuminated circulation zones",
        caption:
          "Image 02 — Nighttime Aerial View: Exterior lighting hierarchy and nighttime architectural atmosphere.",
      },
      {
        src: "assets/images/project-main-entrance.jpg",
        alt: "Main entrance architectural view detailing entrance canopy proportions, glazing, and pedestrian arrival",
        caption:
          "Image 03 — Main Entrance: Entrance architectural composition and approach detailing.",
      },
    ],
  },
  "industrial-interior": {
    title: "Industrial Interior Design",
    category: "Industrial Interior Design",
    description:
      "Interior architectural design pairing exposed structural materiality, warm accent lighting, and custom furniture composition alongside a technical spatial layout plan.",
    highlights: [
      "Interior 3D visualization showcasing raw finishes, lighting contrast, and spatial depth.",
      "Material palette balancing warm timber tones, dark metal accents, and textured surfaces.",
      "Coordinated furniture composition and functional floor plan layout.",
    ],
    images: [
      {
        src: "assets/images/project-industrial-interior.jpg",
        alt: "Industrial interior design visualization highlighting raw textures, lighting, and furniture layout",
        caption:
          "Industrial Interior Design — Main Interior Visualization & Lighting Study.",
      },
      {
        src: "assets/images/project-industrial-plan.jpg",
        alt: "Industrial interior floor plan showing furniture placement and spatial circulation",
        caption:
          "Industrial Interior Design — Architectural Floor Plan & Furniture Layout.",
      },
    ],
  },
  "modern-interior": {
    title: "Modern Interior Design",
    category: "Modern Interior Design",
    description:
      "Contemporary residential interior visualizations for living and bedroom spaces, emphasizing clean architectural lines, layered ambient lighting, and refined material transitions.",
    highlights: [
      "Living room visualization focused on open spatial flow and neutral material harmony.",
      "Bedroom visualization integrating custom millwork, soft indirect lighting, and balanced proportions.",
      "Cohesive material selection and interior lighting design.",
    ],
    images: [
      {
        src: "assets/images/project-modern-living.jpg",
        alt: "Modern living room visualization with contemporary furniture and warm lighting design",
        caption: "Modern Interior Design — Living Room Visualization.",
      },
      {
        src: "assets/images/project-modern-bedroom.jpg",
        alt: "Modern bedroom suite visualization with integrated joinery and ambient lighting",
        caption:
          "Modern Interior Design — Bedroom Visualization & Material Palette.",
      },
    ],
  },
  "modern-classic": {
    title: "Modern Classic Interior Design",
    category: "Modern Classic Interior Design",
    description:
      "Dining room interior visualization blending classical wall paneling and decorative proportions with understated contemporary furniture and warm chandelier illumination.",
    highlights: [
      "Dining room spatial layout organized around symmetry and visual balance.",
      "Refined decorative wall moldings paired with restrained modern seating.",
      "Warm layered lighting and tactile surface finishes.",
    ],
    images: [
      {
        src: "assets/images/project-modern-classic.jpg",
        alt: "Modern classic dining room visualization with refined wall moldings and warm material palette",
        caption: "Modern Classic Interior Design — Dining Room Visualization.",
      },
    ],
  },
  "residential-interior": {
    title: "Residential Interior Design",
    category: "Residential Interior Design",
    description:
      "Detailed kitchen and bathroom interior visualizations prioritizing ergonomic workflow, durable stone and ceramic finishes, and integrated task and ambient lighting.",
    highlights: [
      "Kitchen visualization addressing cabinetry ergonomics, work-triangle efficiency, and clean joinery.",
      "Bathroom visualization showcasing stone textures, vanity detailing, and moisture-appropriate finishes.",
      "Integrated lighting and material coordination across wet areas.",
    ],
    images: [
      {
        src: "assets/images/project-residential-kitchen-bath.jpg",
        alt: "Residential kitchen and bathroom interior visualization showcasing stone finishes and spatial ergonomics",
        caption:
          "Residential Interior Design — Kitchen & Bathroom Visualization.",
      },
    ],
  },
  "technical-drawings": {
    title: "Architectural Technical Drawings",
    category: "Architectural Technical Drawings",
    description:
      "Comprehensive architectural working drawings including dimensioned floor plans, building elevations, cross-sections, and construction details prepared for execution.",
    highlights: [
      "Annotated architectural floor plans and structural grid coordination.",
      "Detailed building elevations and vertical cross-sections.",
      "Construction assembly details drafted using AutoCAD and Revit.",
    ],
    images: [
      {
        src: "assets/images/project-technical-drawings.jpg",
        alt: "Architectural working drawings showing building plans, elevations, and construction section details",
        caption:
          "Architectural Technical Drawings — Plans, Elevations & Construction Details.",
      },
    ],
  },
  "ministry-information": {
    title: "Ministry of Information Building",
    category: "Ministry of Information Building",
    description:
      "Institutional architectural presentation board and technical drawing package exploring civic massing, facade rhythm, and formal public circulation.",
    highlights: [
      "Architectural presentation board integrating plans, elevations, and 3D views.",
      "Facade articulation responding to institutional identity and solar orientation.",
      "Structured spatial zoning for administrative and public functions.",
    ],
    images: [
      {
        src: "assets/images/project-ministry-information.jpg",
        alt: "Ministry of Information Building architectural presentation board and facade elevation",
        caption:
          "Ministry of Information Building — Architectural Presentation Board.",
      },
    ],
  },
  "marine-research": {
    title: "Marine Science Research Center",
    category: "Marine Science Research Center",
    description:
      "Architectural presentation board and visualization for a specialized marine research facility balancing laboratory functionality with coastal site responsiveness.",
    highlights: [
      "Architectural visualization demonstrating coastal massing and environmental integration.",
      "Functional zoning separating research laboratories, educational spaces, and support zones.",
      "Comprehensive presentation board combining technical drawings and 3D renders.",
    ],
    images: [
      {
        src: "assets/images/project-marine-research.jpg",
        alt: "Marine Science Research Center architectural presentation board and coastal visualization",
        caption:
          "Marine Science Research Center — Presentation Board & Visualization.",
      },
    ],
  },
  "urban-masterplan": {
    title: "Urban Planning and Master Planning",
    category: "Urban Planning and Master Planning",
    description:
      "Site-scale urban design and master planning study establishing clear vehicular and pedestrian networks, land-use distribution, and landscaped public spaces.",
    highlights: [
      "Hierarchical circulation network separating pedestrian promenades and vehicular access.",
      "Balanced land-use zoning and open green space connectivity.",
      "Site orientation and urban massing strategy.",
    ],
    images: [
      {
        src: "assets/images/project-urban-masterplan.jpg",
        alt: "Urban planning and master planning site layout showing circulation networks and open spaces",
        caption:
          "Urban Planning and Master Planning — Site Layout & Zoning Strategy.",
      },
    ],
  },
};

/* ==========================================================================
   2. THEME SYSTEM (LIGHT & DARK MODE WITH PERSISTENCE)
   ========================================================================== */
const ThemeController = (() => {
  const STORAGE_KEY = "ma-portfolio-theme";
  const root = document.documentElement;
  const toggleBtn = document.getElementById("themeToggle");
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme, persist = false) {
    root.setAttribute("data-theme", theme);
    if (toggleBtn) {
      const nextLabel =
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
      toggleBtn.setAttribute("aria-label", nextLabel);
    }
    if (metaThemeColor) {
      metaThemeColor.setAttribute(
        "content",
        theme === "dark" ? "#171514" : "#F7F4EF",
      );
    }
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch (e) {
        // Ignore storage restrictions in private browsing
      }
    }
  }

  function init() {
    const currentTheme = root.getAttribute("data-theme") || "light";
    applyTheme(currentTheme, false);

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const active =
          root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(active, true);
      });
    }

    // Listen to OS theme changes if the user hasn't manually overridden it
    if (window.matchMedia) {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      mediaQuery.addEventListener("change", (event) => {
        try {
          if (!localStorage.getItem(STORAGE_KEY)) {
            applyTheme(event.matches ? "dark" : "light", false);
          }
        } catch (e) {
          applyTheme(event.matches ? "dark" : "light", false);
        }
      });
    }
  }

  return { init };
})();

/* ==========================================================================
   3. NAVIGATION, MOBILE MENU, SCROLL PROGRESS & ACTIVE SECTION TRACKING
   ========================================================================== */
const NavigationController = (() => {
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");
  const navLinks = document.querySelectorAll(".nav-link");
  const scrollProgress = document.getElementById("scrollProgress");
  const backToTopBtn = document.getElementById("backToTopBtn");
  const sections = document.querySelectorAll("main section[id]");

  function closeMobileMenu() {
    if (!menuToggle || !primaryNav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    primaryNav.classList.remove("is-open");
  }

  function toggleMobileMenu() {
    if (!menuToggle || !primaryNav) return;
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    const nextState = !isExpanded;
    menuToggle.setAttribute("aria-expanded", String(nextState));
    menuToggle.setAttribute(
      "aria-label",
      nextState ? "Close navigation menu" : "Open navigation menu",
    );
    primaryNav.classList.toggle("is-open", nextState);
  }

  function updateScrollProgress() {
    if (!scrollProgress) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  }

  function initActiveObserver() {
    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle(
                "active",
                link.getAttribute("data-section") === id,
              );
            });
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));
  }

  function init() {
    if (menuToggle) {
      menuToggle.addEventListener("click", toggleMobileMenu);
    }

    navLinks.forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    const mobileContactCta = document.querySelector(".mobile-contact-cta");
    if (mobileContactCta) {
      mobileContactCta.addEventListener("click", closeMobileMenu);
    }

    document.addEventListener("click", (event) => {
      if (
        primaryNav &&
        primaryNav.classList.contains("is-open") &&
        !primaryNav.contains(event.target) &&
        menuToggle &&
        !menuToggle.contains(event.target)
      ) {
        closeMobileMenu();
      }
    });

    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    updateScrollProgress();
    initActiveObserver();

    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  return { init, closeMobileMenu };
})();

/* ==========================================================================
   4. FULLSCREEN LIGHTBOX VIEWER
   ========================================================================== */
const LightboxController = (() => {
  const overlay = document.getElementById("lightboxOverlay");
  const imgEl = document.getElementById("lightboxImg");
  const titleEl = document.getElementById("lightboxTitle");
  const captionEl = document.getElementById("lightboxCaption");
  const counterEl = document.getElementById("lightboxCounter");
  const closeBtn = document.getElementById("lightboxCloseBtn");
  const prevBtn = document.getElementById("lightboxPrevBtn");
  const nextBtn = document.getElementById("lightboxNextBtn");
  const stageEl = document.getElementById("lightboxStage");

  let items = [];
  let currentIndex = 0;
  let currentTitle = "";
  let lastFocusedElement = null;
  let touchStartX = 0;

  function render() {
    if (!items.length || !imgEl) return;
    const current = items[currentIndex];
    imgEl.src = current.src;
    imgEl.alt = current.alt || currentTitle;
    if (titleEl) titleEl.textContent = currentTitle;
    if (captionEl) captionEl.textContent = current.caption || "";
    if (counterEl) {
      const idx = String(currentIndex + 1).padStart(2, "0");
      const total = String(items.length).padStart(2, "0");
      counterEl.textContent = `${idx} / ${total}`;
    }

    const showArrows = items.length > 1;
    if (prevBtn) prevBtn.style.display = showArrows ? "grid" : "none";
    if (nextBtn) nextBtn.style.display = showArrows ? "grid" : "none";
  }

  function open(imageList, startIndex = 0, title = "Architectural View") {
    if (!overlay || !imageList || !imageList.length) return;
    lastFocusedElement = document.activeElement;
    items = imageList;
    currentIndex = Math.max(0, Math.min(startIndex, imageList.length - 1));
    currentTitle = title;
    render();
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  }

  function close() {
    if (!overlay || overlay.hidden) return;
    overlay.hidden = true;
    // Restore body scroll only if project modal isn't open
    const projectModal = document.getElementById("projectModal");
    if (!projectModal || projectModal.hidden) {
      document.body.style.overflow = "";
    }
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  function next() {
    if (items.length <= 1) return;
    currentIndex = (currentIndex + 1) % items.length;
    render();
  }

  function prev() {
    if (items.length <= 1) return;
    currentIndex = (currentIndex - 1 + items.length) % items.length;
    render();
  }

  function isOpen() {
    return overlay && !overlay.hidden;
  }

  function init() {
    if (!overlay) return;
    if (closeBtn) closeBtn.addEventListener("click", close);
    if (prevBtn) prevBtn.addEventListener("click", prev);
    if (nextBtn) nextBtn.addEventListener("click", next);

    if (stageEl) {
      stageEl.addEventListener("click", (event) => {
        if (event.target === stageEl) {
          close();
        }
      });

      stageEl.addEventListener(
        "touchstart",
        (event) => {
          touchStartX = event.changedTouches[0].screenX;
        },
        { passive: true },
      );

      stageEl.addEventListener(
        "touchend",
        (event) => {
          const deltaX = event.changedTouches[0].screenX - touchStartX;
          if (Math.abs(deltaX) > 45) {
            if (deltaX < 0) next();
            else prev();
          }
        },
        { passive: true },
      );
    }
  }

  return { init, open, close, next, prev, isOpen };
})();

/* ==========================================================================
   5. SPECIAL FEATURED PROJECT — THREE IMAGE GALLERY (EXACT ORDER 01 -> 02 -> 03)
   ========================================================================== */
const FeaturedGalleryController = (() => {
  const projectData = PORTFOLIO_PROJECTS["featured-complex"];
  const mainImg = document.getElementById("featuredMainImg");
  const counterEl = document.getElementById("featuredCounter");
  const captionEl = document.getElementById("featuredCaption");
  const prevBtn = document.getElementById("featuredPrevBtn");
  const nextBtn = document.getElementById("featuredNextBtn");
  const expandBtn = document.getElementById("featuredExpandBtn");
  const thumbButtons = document.querySelectorAll(
    ".monograph-thumbs .thumb-card",
  );

  let activeIndex = 0;
  let touchStartX = 0;

  function setSlide(index) {
    if (!projectData || !mainImg) return;
    const total = projectData.images.length;
    activeIndex = ((index % total) + total) % total;
    const slide = projectData.images[activeIndex];

    mainImg.classList.add("is-fading");
    window.setTimeout(() => {
      mainImg.src = slide.src;
      mainImg.alt = slide.alt;
      mainImg.classList.remove("is-fading");
    }, 120);

    if (counterEl) {
      counterEl.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    }
    if (captionEl) {
      captionEl.textContent = slide.caption;
    }

    thumbButtons.forEach((btn, idx) => {
      const isSelected = idx === activeIndex;
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-selected", String(isSelected));
    });
  }

  function init() {
    if (!mainImg || !projectData) return;

    if (prevBtn)
      prevBtn.addEventListener("click", () => setSlide(activeIndex - 1));
    if (nextBtn)
      nextBtn.addEventListener("click", () => setSlide(activeIndex + 1));

    thumbButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-gallery-index"));
        if (!Number.isNaN(idx)) setSlide(idx);
      });
    });

    if (expandBtn) {
      expandBtn.addEventListener("click", () => {
        LightboxController.open(
          projectData.images,
          activeIndex,
          projectData.title,
        );
      });
    }

    mainImg.addEventListener("click", () => {
      LightboxController.open(
        projectData.images,
        activeIndex,
        projectData.title,
      );
    });
    mainImg.style.cursor = "zoom-in";

    // Touch swipe support on mobile
    mainImg.addEventListener(
      "touchstart",
      (event) => {
        touchStartX = event.changedTouches[0].screenX;
      },
      { passive: true },
    );

    mainImg.addEventListener(
      "touchend",
      (event) => {
        const deltaX = event.changedTouches[0].screenX - touchStartX;
        if (Math.abs(deltaX) > 45) {
          if (deltaX < 0) setSlide(activeIndex + 1);
          else setSlide(activeIndex - 1);
        }
      },
      { passive: true },
    );
  }

  return { init };
})();

/* ==========================================================================
   6. PROJECT DETAILS MODAL & CATEGORY FILTERING
   ========================================================================== */
const ProjectsModalController = (() => {
  const modal = document.getElementById("projectModal");
  const closeBtn = document.getElementById("modalCloseBtn");
  const printBtn = document.getElementById("modalPrintBtn");
  const fullscreenBtn = document.getElementById("modalFullscreenBtn");
  const prevBtn = document.getElementById("modalPrevBtn");
  const nextBtn = document.getElementById("modalNextBtn");
  const navGroup = document.getElementById("modalNavGroup");

  const badgeEl = document.getElementById("modalProjectCategory");
  const titleEl = document.getElementById("modalProjectTitle");
  const descEl = document.getElementById("modalProjectDescription");
  const highlightsEl = document.getElementById("modalProjectHighlights");
  const mainImgEl = document.getElementById("modalMainImg");
  const captionEl = document.getElementById("modalImgCaption");
  const counterEl = document.getElementById("modalCounter");
  const thumbsEl = document.getElementById("modalThumbs");

  let currentProject = null;
  let currentSlideIndex = 0;
  let lastTriggerBtn = null;

  function renderSlide(index) {
    if (!currentProject || !mainImgEl) return;
    const total = currentProject.images.length;
    currentSlideIndex = ((index % total) + total) % total;
    const slide = currentProject.images[currentSlideIndex];

    mainImgEl.src = slide.src;
    mainImgEl.alt = slide.alt;
    if (captionEl) captionEl.textContent = slide.caption;
    if (counterEl) {
      counterEl.textContent = `${String(currentSlideIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    }

    if (navGroup) {
      navGroup.style.display = total > 1 ? "flex" : "none";
    }

    if (thumbsEl) {
      const thumbBtns = thumbsEl.querySelectorAll(".modal-thumb-btn");
      thumbBtns.forEach((btn, idx) => {
        btn.classList.toggle("active", idx === currentSlideIndex);
      });
    }
  }

  function openProject(projectId, triggerElement = null) {
    const project = PORTFOLIO_PROJECTS[projectId];
    if (!project || !modal) return;

    currentProject = project;
    currentSlideIndex = 0;
    lastTriggerBtn = triggerElement;

    if (badgeEl) badgeEl.textContent = project.category;
    if (titleEl) titleEl.textContent = project.title;
    if (descEl) descEl.textContent = project.description;

    if (highlightsEl) {
      highlightsEl.innerHTML = "";
      project.highlights.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        highlightsEl.appendChild(li);
      });
    }

    if (thumbsEl) {
      thumbsEl.innerHTML = "";
      if (project.images.length > 1) {
        project.images.forEach((imgObj, idx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "modal-thumb-btn";
          btn.setAttribute("aria-label", `View image ${idx + 1}`);
          const thumbImg = document.createElement("img");
          thumbImg.src = imgObj.src;
          thumbImg.alt = imgObj.alt;
          btn.appendChild(thumbImg);
          btn.addEventListener("click", () => renderSlide(idx));
          thumbsEl.appendChild(btn);
        });
      }
    }

    renderSlide(0);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  }

  function closeProject() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTriggerBtn && typeof lastTriggerBtn.focus === "function") {
      lastTriggerBtn.focus();
    }
  }

  function isOpen() {
    return modal && !modal.hidden;
  }

  function initFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectEntries = document.querySelectorAll(".project-entry");

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");

        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });

        projectEntries.forEach((entry) => {
          const category = entry.getAttribute("data-category");
          const matches = filter === "all" || category === filter;
          entry.classList.toggle("is-hidden", !matches);
        });
      });
    });
  }

  function init() {
    document.addEventListener("click", (event) => {
      const trigger = event.target.closest(".open-project-modal");
      if (trigger) {
        const projectId = trigger.getAttribute("data-project-id");
        openProject(projectId, trigger);
      }
    });

    if (closeBtn) closeBtn.addEventListener("click", closeProject);
    if (prevBtn)
      prevBtn.addEventListener("click", () =>
        renderSlide(currentSlideIndex - 1),
      );
    if (nextBtn)
      nextBtn.addEventListener("click", () =>
        renderSlide(currentSlideIndex + 1),
      );

    if (fullscreenBtn) {
      fullscreenBtn.addEventListener("click", () => {
        if (currentProject) {
          LightboxController.open(
            currentProject.images,
            currentSlideIndex,
            currentProject.title,
          );
        }
      });
    }

    if (mainImgEl) {
      mainImgEl.style.cursor = "zoom-in";
      mainImgEl.addEventListener("click", () => {
        if (currentProject) {
          LightboxController.open(
            currentProject.images,
            currentSlideIndex,
            currentProject.title,
          );
        }
      });
    }

    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    if (modal) {
      modal.addEventListener("click", (event) => {
        if (event.target === modal) {
          closeProject();
        }
      });
    }

    // Global Keyboard Controls (Escape, ArrowLeft, ArrowRight)
    document.addEventListener("keydown", (event) => {
      if (LightboxController.isOpen()) {
        if (event.key === "Escape") LightboxController.close();
        else if (event.key === "ArrowRight") LightboxController.next();
        else if (event.key === "ArrowLeft") LightboxController.prev();
        return;
      }

      if (isOpen()) {
        if (event.key === "Escape") closeProject();
        else if (
          event.key === "ArrowRight" &&
          currentProject &&
          currentProject.images.length > 1
        ) {
          renderSlide(currentSlideIndex + 1);
        } else if (
          event.key === "ArrowLeft" &&
          currentProject &&
          currentProject.images.length > 1
        ) {
          renderSlide(currentSlideIndex - 1);
        }
      }
    });

    initFilters();
  }

  return { init };
})();

/* ==========================================================================
   7. CONTACT FORM VALIDATION (HONEST CLIENT-SIDE VALIDATION + MAILTO OPTION)
   ========================================================================== */
const ContactFormController = (() => {
  const form = document.getElementById("contactForm");
  const nameInput = document.getElementById("contactName");
  const emailInput = document.getElementById("contactEmail");
  const subjectInput = document.getElementById("contactSubject");
  const messageInput = document.getElementById("contactMessage");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const subjectError = document.getElementById("subjectError");
  const messageError = document.getElementById("messageError");
  const feedbackEl = document.getElementById("formFeedback");

  function setFieldError(input, errorEl, message) {
    if (!input || !errorEl) return;
    errorEl.textContent = message;
    input.classList.toggle("has-error", Boolean(message));
    input.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function validateEmail(email) {
    return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
  }

  function validateAll() {
    let valid = true;

    const nameVal = nameInput ? nameInput.value.trim() : "";
    if (nameVal.length < 2) {
      setFieldError(
        nameInput,
        nameError,
        "Please enter your name (at least 2 characters).",
      );
      valid = false;
    } else {
      setFieldError(nameInput, nameError, "");
    }

    const emailVal = emailInput ? emailInput.value.trim() : "";
    if (!validateEmail(emailVal)) {
      setFieldError(
        emailInput,
        emailError,
        "Please enter a valid email address.",
      );
      valid = false;
    } else {
      setFieldError(emailInput, emailError, "");
    }

    const subjectVal = subjectInput ? subjectInput.value.trim() : "";
    if (subjectVal.length < 3) {
      setFieldError(
        subjectInput,
        subjectError,
        "Please enter a brief subject.",
      );
      valid = false;
    } else {
      setFieldError(subjectInput, subjectError, "");
    }

    const messageVal = messageInput ? messageInput.value.trim() : "";
    if (messageVal.length < 10) {
      setFieldError(
        messageInput,
        messageError,
        "Please write a message of at least 10 characters.",
      );
      valid = false;
    } else {
      setFieldError(messageInput, messageError, "");
    }

    return valid;
  }

  function init() {
    if (!form) return;

    [nameInput, emailInput, subjectInput, messageInput].forEach((field) => {
      if (!field) return;
      field.addEventListener("input", () => {
        if (field.classList.contains("has-error")) {
          validateAll();
        }
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!feedbackEl) return;

      feedbackEl.className = "form-feedback";
      feedbackEl.innerHTML = "";

      if (!validateAll()) {
        feedbackEl.classList.add("is-error");
        feedbackEl.textContent =
          "Please review and correct the highlighted fields above.";
        return;
      }

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const subjectVal = subjectInput.value.trim();
      const messageVal = messageInput.value.trim();

      const mailtoBody = `Name: ${nameVal}\\nEmail: ${emailVal}\\n\\n${messageVal}`;
      const mailtoHref = `mailto:mennatawfeek2001@gmail.com?subject=${encodeURIComponent(
        subjectVal,
      )}&body=${encodeURIComponent(mailtoBody)}`;

      feedbackEl.classList.add("is-success");
      feedbackEl.innerHTML = `
        <strong>Inquiry validated.</strong> Because this portfolio runs on static hosting without a server backend, click below to open your pre-filled email client directly:<br />
        <a href="${mailtoHref}" class="btn-link" style="margin-top:0.65rem; display:inline-flex;">Open in Email Client &rarr;</a>
      `;
    });
  }

  return { init };
})();

/* ==========================================================================
   8. SCROLL REVEAL & LOADER INITIALIZATION
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  // Set footer year dynamically
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Initialize modules
  ThemeController.init();
  NavigationController.init();
  LightboxController.init();
  FeaturedGalleryController.init();
  ProjectsModalController.init();
  ContactFormController.init();

  // Scroll Reveal via IntersectionObserver
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  // Dismiss architectural page loader smoothly
  const loader = document.getElementById("pageLoader");
  if (loader) {
    window.setTimeout(() => {
      loader.classList.add("is-hidden");
    }, 550);
  }
});

// with open("portfolio/script.js", "w", encoding="utf-8") as f:
//     f.write(script_js)
// print("script.js written.")
