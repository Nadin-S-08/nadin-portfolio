/**
 * Custom Interactive Cursor
 * - Smooth spring-like following on desktop fine pointers
 * - Dynamic states: button (expand), view (VIEW), explore (EXPLORE), text (caret)
 * - Automatically disabled on touch / coarse pointer devices
 */
(function () {
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  const label = document.getElementById("cursor-label");

  if (!isFinePointer || !dot || !ring || !label) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  }, { passive: true });

  function loop() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    requestAnimationFrame(loop);
  }
  loop();

  function setCursorState(type) {
    ring.classList.remove("is-button", "is-text", "is-badge");
    dot.classList.remove("is-hidden");
    label.textContent = "";

    if (type === "button") {
      ring.classList.add("is-button");
    } else if (type === "text") {
      ring.classList.add("is-text");
      dot.classList.add("is-hidden");
    } else if (type === "view") {
      ring.classList.add("is-badge");
      dot.classList.add("is-hidden");
      label.textContent = "VIEW";
    } else if (type === "explore") {
      ring.classList.add("is-badge");
      dot.classList.add("is-hidden");
      label.textContent = "EXPLORE";
    }
  }

  document.addEventListener("mouseover", (e) => {
    const target = e.target.closest("[data-cursor]");
    if (target) {
      setCursorState(target.getAttribute("data-cursor"));
    } else if (e.target.closest("a, button, input, textarea")) {
      setCursorState("button");
    } else {
      setCursorState("default");
    }
  });

  document.addEventListener("mouseleave", () => {
    dot.style.opacity = "0";
    ring.style.opacity = "0";
  });

  document.addEventListener("mouseenter", () => {
    dot.style.opacity = "1";
    ring.style.opacity = "1";
  });
})();
