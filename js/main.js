/**
 * Main Orchestrator:
 * - Preloader ("INITIALIZING NADIN.EXE..." -> "CREATIVE SYSTEM ONLINE")
 * - Lucide Icons Initialization
 * - GSAP + ScrollTrigger Choreography
 * - Scroll Progress Bar, Active Nav, Back-to-Top
 * - Mobile Drawer & Keyboard Navigation
 * - Footer Live Clock
 */
(function () {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  const clockEl = document.getElementById("footer-clock");
  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  if (clockEl) {
    const updateClock = () => {
      clockEl.textContent = new Date().toLocaleTimeString([], { hour12: false });
    };
    updateClock();
    setInterval(updateClock, 1000);
  }

  const preloader = document.getElementById("preloader");
  const preloaderBar = document.getElementById("preloader-bar");
  const preloaderPct = document.getElementById("preloader-percent");
  const preloaderStatus = document.getElementById("preloader-status");

  function runHeroIntro() {
    if (typeof gsap === "undefined") return;

    gsap.from(".hero-telemetry .telemetry-badge", {
      y: 18,
      opacity: 0,
      duration: 0.7,
      stagger: 0.12,
      ease: "power3.out"
    });

    gsap.from(".hero-word .char", {
      y: 60,
      opacity: 0,
      rotateX: -45,
      duration: 0.85,
      stagger: 0.05,
      ease: "expo.out",
      delay: 0.1
    });

    gsap.from(".hero-subtitle, .hero-cta-row, .hero-scroll-indicator, .hero-portrait-col", {
      y: 24,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
      delay: 0.3
    });
  }

  function finishPreloader() {
    if (!preloader) {
      document.body.classList.remove("loading");
      runHeroIntro();
      return;
    }
    if (preloaderStatus) preloaderStatus.textContent = "CREATIVE SYSTEM ONLINE";
    setTimeout(() => {
      preloader.classList.add("is-done");
      document.body.classList.remove("loading");
      runHeroIntro();
    }, 320);
  }

  let progress = 0;
  const loaderInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 18) + 12;
    if (progress >= 100) {
      progress = 100;
      clearInterval(loaderInterval);
      if (preloaderBar) preloaderBar.style.width = "100%";
      if (preloaderPct) preloaderPct.textContent = "100%";
      finishPreloader();
      return;
    }
    if (preloaderBar) preloaderBar.style.width = `${progress}%`;
    if (preloaderPct) preloaderPct.textContent = `${String(progress).padStart(2, "0")}%`;
  }, 85);

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    const timelineProgress = document.getElementById("timeline-progress");
    if (timelineProgress) {
      gsap.to(timelineProgress, {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: ".timeline-wrap",
          start: "top 75%",
          end: "bottom 65%",
          scrub: true
        }
      });
    }

    gsap.utils.toArray(".timeline-item").forEach((item) => {
      gsap.from(item, {
        x: 32,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: {
          trigger: item,
          start: "top 85%",
          once: true
        }
      });
    });

    gsap.from(".skill-card", {
      y: 36,
      opacity: 0,
      duration: 0.65,
      stagger: 0.08,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#skills-grid",
        start: "top 82%",
        once: true
      }
    });
  }

  const scrollBar = document.getElementById("scroll-progress");
  const header = document.getElementById("site-header");
  const backToTop = document.getElementById("back-to-top");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (scrollBar) scrollBar.style.width = `${pct}%`;
    if (header) header.classList.toggle("scrolled", scrollTop > 30);
    if (backToTop) backToTop.classList.toggle("visible", scrollTop > 420);

    let currentId = "";
    sections.forEach((sec) => {
      if (scrollTop >= sec.offsetTop - 180) {
        currentId = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${currentId}`);
    });
  }, { passive: true });

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const transitionCurtain = document.getElementById("page-transition");
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      closeMobileDrawer();

      if (transitionCurtain) {
        transitionCurtain.classList.add("active");
        setTimeout(() => {
          targetEl.scrollIntoView({ behavior: "smooth" });
          setTimeout(() => transitionCurtain.classList.remove("active"), 240);
        }, 160);
      } else {
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const drawerClose = document.getElementById("drawer-close");

  function openMobileDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add("open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeMobileDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove("open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (menuToggle) menuToggle.addEventListener("click", openMobileDrawer);
  if (drawerClose) drawerClose.addEventListener("click", closeMobileDrawer);

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMobileDrawer();

    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    const sectionMap = {
      "1": "#hero",
      "2": "#profile",
      "3": "#about",
      "4": "#skills",
      "5": "#projects",
      "6": "#social",
      "7": "#contact"
    };
    if (sectionMap[e.key]) {
      const el = document.querySelector(sectionMap[e.key]);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  });
})();
