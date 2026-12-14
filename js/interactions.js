/**
 * Interactive Mechanics:
 * - Profile Photo Slot Fallback (assets/images/nadin-profile.jpg -> explicit placeholder)
 * - 3D Tilt Cards (re-initializable for dynamic GitHub cards)
 * - Magnetic Buttons & Mouse Parallax
 * - Touch/Click Ripple Feedback
 * - Profile Card Flip
 * - Interactive Skill Modal (#skill-modal)
 * - 5-Click Brand Logo Easter Egg
 */
(function () {
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // 1. Profile Photo Slot Handler (never show broken img or fake photo)
  document.querySelectorAll("[data-photo-slot]").forEach((img) => {
    const showPlaceholder = () => {
      img.hidden = true;
      const placeholder = img.parentElement && img.parentElement.querySelector(".photo-placeholder");
      if (placeholder) placeholder.hidden = false;
    };

    const showPhoto = () => {
      img.hidden = false;
      const placeholder = img.parentElement && img.parentElement.querySelector(".photo-placeholder");
      if (placeholder) placeholder.hidden = true;
    };

    img.addEventListener("error", showPlaceholder);
    img.addEventListener("load", () => {
      if (img.naturalWidth > 0) showPhoto();
      else showPlaceholder();
    });

    if (img.complete) {
      if (img.naturalWidth > 0) showPhoto();
      else showPlaceholder();
    }
  });

  // 2. Ripple Effect (Desktop & Mobile Touch)
  document.addEventListener("pointerdown", (e) => {
    const target = e.target.closest(".ripple-target");
    if (!target) return;

    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 0.9;
    const ripple = document.createElement("span");
    ripple.className = "ripple-wave";
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

    target.appendChild(ripple);
    ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
  });

  // 3. 3D Tilt Cards (Desktop Fine Pointer)
  window.initTiltCards = function () {
    if (!isFinePointer) return;
    document.querySelectorAll(".tilt-card").forEach((card) => {
      if (card.dataset.tiltBound === "true") return;
      card.dataset.tiltBound = "true";

      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const rotateX = (-y * 14).toFixed(2);
        const rotateY = (x * 14).toFixed(2);
        card.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  };
  window.initTiltCards();

  // 4. Magnetic Buttons & Mouse Parallax
  if (isFinePointer) {
    document.querySelectorAll(".magnetic").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.24;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.24;
        el.style.transform = `translate(${dx}px, ${dy}px)`;
      });

      el.addEventListener("mouseleave", () => {
        el.style.transform = "";
      });
    });

    const parallaxEls = document.querySelectorAll("[data-parallax]");
    window.addEventListener("mousemove", (e) => {
      const cx = e.clientX - window.innerWidth / 2;
      const cy = e.clientY - window.innerHeight / 2;
      parallaxEls.forEach((el) => {
        const factor = parseFloat(el.getAttribute("data-parallax")) || 0.03;
        el.style.transform = `translate3d(${cx * factor}px, ${cy * factor}px, 0)`;
      });
    }, { passive: true });
  }

  // 5. Interactive 3D Profile Card Flip
  const profileCard = document.getElementById("profile-card-wrapper");
  if (profileCard) {
    const toggleFlip = (e) => {
      if (e.target.closest(".mini-connect-link")) return;
      const flipped = profileCard.classList.toggle("is-flipped");
      profileCard.setAttribute("aria-pressed", String(flipped));
    };

    profileCard.addEventListener("click", toggleFlip);
    profileCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFlip(e);
      }
    });
  }

  // 6. Interactive Skill Modal
  const skillModal = document.getElementById("skill-modal");
  const skillBackdrop = document.getElementById("skill-modal-backdrop");
  const skillClose = document.getElementById("skill-modal-close");
  const skillDone = document.getElementById("skill-modal-done");

  const sTag = document.getElementById("skill-modal-tag");
  const sTitle = document.getElementById("skill-modal-title");
  const sSubtitle = document.getElementById("skill-modal-subtitle");
  const sDesc = document.getElementById("skill-modal-description");
  const sApps = document.getElementById("skill-modal-apps");
  const sConcepts = document.getElementById("skill-modal-concepts");
  const sExample = document.getElementById("skill-modal-example");
  const sUsage = document.getElementById("skill-modal-usage");
  const sImpact = document.getElementById("skill-modal-impact");

  let lastSkillFocus = null;

  function openSkillModal(key) {
    const skills = window.NADIN_SKILLS || {};
    const data = skills[key];
    if (!data || !skillModal) return;

    lastSkillFocus = document.activeElement;
    sTag.textContent = data.tag;
    sTitle.textContent = data.title;
    sSubtitle.textContent = data.subtitle;
    sDesc.textContent = data.description;

    sApps.innerHTML = "";
    data.applications.forEach((app) => {
      const li = document.createElement("li");
      li.textContent = app;
      sApps.appendChild(li);
    });

    sConcepts.innerHTML = "";
    data.concepts.forEach((concept) => {
      const span = document.createElement("span");
      span.textContent = concept;
      sConcepts.appendChild(span);
    });

    sExample.textContent = data.example;
    sUsage.textContent = data.usage;
    sImpact.textContent = data.impact;

    skillModal.hidden = false;
    document.body.style.overflow = "hidden";
    skillClose.focus();
  }

  function closeSkillModal() {
    if (!skillModal || skillModal.hidden) return;
    skillModal.hidden = true;
    document.body.style.overflow = "";
    if (lastSkillFocus && typeof lastSkillFocus.focus === "function") {
      lastSkillFocus.focus();
    }
  }

  document.querySelectorAll(".skill-card[data-skill]").forEach((card) => {
    const key = card.getAttribute("data-skill");
    card.addEventListener("click", () => openSkillModal(key));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openSkillModal(key);
      }
    });
  });

  if (skillBackdrop) skillBackdrop.addEventListener("click", closeSkillModal);
  if (skillClose) skillClose.addEventListener("click", closeSkillModal);
  if (skillDone) skillDone.addEventListener("click", closeSkillModal);

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSkillModal();
  });

  // 7. Easter Egg: Click NADIN logo 5 times
  const brandLogo = document.getElementById("brand-logo");
  const overdriveToast = document.getElementById("overdrive-toast");
  let logoClicks = 0;
  let clickResetTimer = null;
  let overdriveActive = false;

  if (brandLogo) {
    brandLogo.addEventListener("click", () => {
      logoClicks += 1;
      clearTimeout(clickResetTimer);
      clickResetTimer = setTimeout(() => { logoClicks = 0; }, 2200);

      if (logoClicks >= 5) {
        logoClicks = 0;
        overdriveActive = !overdriveActive;
        document.body.classList.toggle("overdrive", overdriveActive);
        window.dispatchEvent(new CustomEvent("nadin:overdrive", { detail: { active: overdriveActive } }));

        if (overdriveToast) {
          overdriveToast.classList.add("show");
          setTimeout(() => overdriveToast.classList.remove("show"), 3600);
        }
      }
    });
  }
})();
