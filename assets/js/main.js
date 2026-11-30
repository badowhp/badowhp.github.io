(function () {
  "use strict";

  const header = document.getElementById("site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const desktopMedia = window.matchMedia("(min-width: 901px)");

  if (header && menuToggle && mobileMenu) {
    const openLabel = menuToggle.dataset.openLabel || "Open navigation";
    const closeLabel = menuToggle.dataset.closeLabel || "Close navigation";

    function isOpen() {
      return menuToggle.getAttribute("aria-expanded") === "true";
    }

    function openMenu() {
      mobileMenu.hidden = false;
      menuToggle.setAttribute("aria-expanded", "true");
      menuToggle.setAttribute("aria-label", closeLabel);
      document.body.classList.add("menu-open");
    }

    function closeMenu(options = {}) {
      if (!isOpen() && mobileMenu.hidden) return;
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", openLabel);
      mobileMenu.hidden = true;
      document.body.classList.remove("menu-open");
      if (options.restoreFocus) menuToggle.focus();
    }

    menuToggle.addEventListener("click", function () {
      if (isOpen()) closeMenu();
      else openMenu();
    });

    mobileMenu.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("click", function (event) {
      if (isOpen() && !header.contains(event.target)) closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isOpen()) {
        event.preventDefault();
        closeMenu({ restoreFocus: true });
      }
    });

    desktopMedia.addEventListener("change", function (event) {
      if (event.matches) closeMenu();
    });
  }

  const observedSections = Array.from(document.querySelectorAll("main section[id]"));
  const sectionLinks = Array.from(document.querySelectorAll(".site-nav-link[data-section-link]"));

  if (observedSections.length && sectionLinks.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      const visible = entries
        .filter(function (entry) { return entry.isIntersecting; })
        .sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; });

      if (!visible.length) return;
      const activeId = visible[0].target.id;
      sectionLinks.forEach(function (link) {
        link.classList.toggle("is-active", link.dataset.sectionLink === activeId);
      });
    }, {
      rootMargin: "-30% 0px -60% 0px",
      threshold: [0, .2, .5]
    });

    observedSections.forEach(function (section) { observer.observe(section); });
  }
})();

(function () {
  "use strict";

  const stage = document.querySelector("[data-construction-stage]");
  const canvas = document.getElementById("construction-sparks");
  if (!stage || !canvas) return;

  const context = canvas.getContext("2d");
  if (!context) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const scene = stage.querySelector(".construction-scene");
  const colors = ["#ffe14d", "#ff4d9d", "#36f1df", "#f7f4e8"];
  let width = 0;
  let height = 0;
  let particles = [];
  let frameId = 0;

  function resize() {
    const bounds = stage.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = bounds.width;
    height = bounds.height;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function resetTilt() {
    if (!scene) return;
    scene.style.setProperty("--tilt-x", "0px");
    scene.style.setProperty("--tilt-y", "0px");
    scene.style.setProperty("--tilt-rot", "0deg");
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    particles = particles.filter(function (particle) { return particle.life > 0; });

    particles.forEach(function (particle) {
      particle.vy += 0.13;
      particle.vx *= 0.99;
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.rotation += particle.spin;
      particle.life -= 1;

      context.save();
      context.translate(particle.x, particle.y);
      context.rotate(particle.rotation);
      context.globalAlpha = Math.max(0, particle.life / particle.maxLife);
      context.fillStyle = particle.color;
      context.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size * 0.55);
      context.restore();
    });

    if (particles.length) frameId = window.requestAnimationFrame(draw);
    else frameId = 0;
  }

  function burst(event) {
    if (reducedMotion.matches) return;
    const bounds = stage.getBoundingClientRect();
    const originX = event.clientX - bounds.left;
    const originY = event.clientY - bounds.top;

    for (let index = 0; index < 24; index += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.4 + Math.random() * 4.6;
      const maxLife = 38 + Math.random() * 26;
      particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.2,
        size: 4 + Math.random() * 7,
        color: colors[index % colors.length],
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.28,
        life: maxLife,
        maxLife: maxLife
      });
    }

    if (!frameId) frameId = window.requestAnimationFrame(draw);
  }

  function followPointer(event) {
    if (reducedMotion.matches || !scene) return;
    const bounds = scene.getBoundingClientRect();
    const offsetX = (event.clientX - (bounds.left + bounds.width / 2)) / Math.max(bounds.width, 1);
    const offsetY = (event.clientY - (bounds.top + bounds.height / 2)) / Math.max(bounds.height, 1);
    scene.style.setProperty("--tilt-x", `${(offsetX * 10).toFixed(2)}px`);
    scene.style.setProperty("--tilt-y", `${(offsetY * 8).toFixed(2)}px`);
    scene.style.setProperty("--tilt-rot", `${(offsetX * 2).toFixed(2)}deg`);
  }

  function stopMotion() {
    particles = [];
    if (frameId) window.cancelAnimationFrame(frameId);
    frameId = 0;
    context.clearRect(0, 0, width, height);
    resetTilt();
  }

  resize();
  stage.addEventListener("pointerdown", burst);
  stage.addEventListener("pointermove", followPointer);
  stage.addEventListener("pointerleave", resetTilt);
  window.addEventListener("resize", resize);
  reducedMotion.addEventListener("change", function (event) {
    if (event.matches) stopMotion();
  });
})();
