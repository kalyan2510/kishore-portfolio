/* ==========================================================================
   Kishore N — Portfolio interactions
   Vanilla JavaScript only. Every feature is guarded so a failure in one
   module never breaks the rest of the page.
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var prefersReducedMotion = reduceMotionQuery.matches;

  /* Enable JS-only styles (reveal animations) only once the script runs. */
  root.classList.add("js");

  /* Small helper: run a feature in isolation. */
  function init(feature) {
    try {
      feature();
    } catch (error) {
      console.error("[Kishore Portfolio] Feature failed to initialise:", error);
    }
  }

  var prefersReducedMotionNow = function () {
    return reduceMotionQuery.matches;
  };

  /* ------------------------------------------------------------------
     1. Hero typing animation
     ------------------------------------------------------------------ */
  function initTyping() {
    var output = document.getElementById("typing-text");
    if (!output) return;

    var roles = [
      "Front-End Developer",
      "Python Programmer",
      "Java Developer",
      "IoT Enthusiast",
      "CS Student"
    ];
    var TYPE_DELAY = 72;
    var DELETE_DELAY = 36;
    var HOLD_DELAY = 1600;
    var NEXT_ROLE_DELAY = 320;

    if (prefersReducedMotionNow()) {
      output.textContent = roles[0];
      return;
    }

    var roleIndex = 0;
    var charIndex = 0;
    var deleting = false;

    function tick() {
      var role = roles[roleIndex];

      if (!deleting) {
        charIndex += 1;
        output.textContent = role.slice(0, charIndex);

        if (charIndex === role.length) {
          deleting = true;
          window.setTimeout(tick, HOLD_DELAY);
          return;
        }
        window.setTimeout(tick, TYPE_DELAY + Math.random() * 45);
        return;
      }

      charIndex -= 1;
      output.textContent = role.slice(0, charIndex);

      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        window.setTimeout(tick, NEXT_ROLE_DELAY);
        return;
      }
      window.setTimeout(tick, DELETE_DELAY);
    }

    output.textContent = "";
    window.setTimeout(tick, 500);
  }

  /* ------------------------------------------------------------------
     2. Scroll reveal animations
     ------------------------------------------------------------------ */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    var showAll = function () {
      Array.prototype.forEach.call(items, function (item) {
        item.classList.add("is-visible");
      });
    };

    if (prefersReducedMotionNow() || !("IntersectionObserver" in window)) {
      showAll();
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    Array.prototype.forEach.call(items, function (item) {
      observer.observe(item);
    });
  }

  /* ------------------------------------------------------------------
     3. Animated stat counters (values come from data attributes)
     ------------------------------------------------------------------ */
  function initCounters() {
    var values = document.querySelectorAll("[data-count]");
    if (!values.length) return;

    var setFinal = function (el) {
      var target = parseFloat(el.getAttribute("data-count")) || 0;
      var suffix = el.getAttribute("data-suffix") || "";
      el.textContent = target + suffix;
    };

    if (prefersReducedMotionNow() || !("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(values, setFinal);
      return;
    }

    function animate(el) {
      var target = parseFloat(el.getAttribute("data-count")) || 0;
      var suffix = el.getAttribute("data-suffix") || "";
      var duration = 1400;
      var startTime = null;

      function step(timestamp) {
        if (startTime === null) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (progress < 1) window.requestAnimationFrame(step);
      }

      window.requestAnimationFrame(step);
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          animate(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.5 }
    );

    Array.prototype.forEach.call(values, function (el) {
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------
     4. Profile photo fallback (KN initials stay if no photo is present)
     ------------------------------------------------------------------ */
  function initProfilePhoto() {
    var image = document.getElementById("profile-image");
    var fallback = document.getElementById("profile-fallback");
    if (!image || !fallback) return;

    function showImage() {
      if (!image.naturalWidth) return;
      image.classList.add("is-loaded");
      fallback.classList.add("is-hidden");
      fallback.setAttribute("aria-hidden", "true");
    }

    function showFallback() {
      image.classList.remove("is-loaded");
      fallback.classList.remove("is-hidden");
    }

    image.addEventListener("load", showImage);
    image.addEventListener("error", showFallback);

    /* Cached images may finish before the listeners are attached. */
    if (image.complete) {
      if (image.naturalWidth) showImage();
      else showFallback();
    }
  }

  /* ------------------------------------------------------------------
     5. 3D tilt + mouse-following glare on project cards
     ------------------------------------------------------------------ */
  function initCardEffects() {
    var cards = document.querySelectorAll("[data-tilt]");
    var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!cards.length || !canHover || prefersReducedMotionNow()) return;

    var MAX_TILT = 6;

    Array.prototype.forEach.call(cards, function (card) {
      var glare = card.querySelector(".project-card__glare");
      var frame = null;

      function handleMove(event) {
        var rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        var x = (event.clientX - rect.left) / rect.width;
        var y = (event.clientY - rect.top) / rect.height;

        if (glare) {
          glare.style.setProperty("--mx", (x * 100).toFixed(2) + "%");
          glare.style.setProperty("--my", (y * 100).toFixed(2) + "%");
        }

        if (frame) window.cancelAnimationFrame(frame);
        frame = window.requestAnimationFrame(function () {
          var rotateX = ((0.5 - y) * MAX_TILT * 2).toFixed(2);
          var rotateY = ((x - 0.5) * MAX_TILT * 2).toFixed(2);
          card.style.transform =
            "rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg)";
        });
      }

      function reset() {
        if (frame) window.cancelAnimationFrame(frame);
        card.style.transform = "";
        if (glare) {
          glare.style.removeProperty("--mx");
          glare.style.removeProperty("--my");
        }
      }

      card.addEventListener("pointermove", handleMove);
      card.addEventListener("pointerleave", reset);
      card.addEventListener("pointercancel", reset);
    });
  }

  /* ------------------------------------------------------------------
     6. Smooth anchor scrolling
     ------------------------------------------------------------------ */
  function initSmoothScroll() {
    document.addEventListener("click", function (event) {
      var link = event.target.closest('a[href^="#"]');
      if (!link) return;

      var hash = link.getAttribute("href");
      if (!hash || hash === "#") return;

      var target;
      try {
        target = document.querySelector(hash);
      } catch (error) {
        return;
      }
      if (!target) return;

      event.preventDefault();

      if ("scrollBehavior" in document.documentElement.style) {
        target.scrollIntoView({
          behavior: prefersReducedMotionNow() ? "auto" : "smooth",
          block: "start"
        });
      } else {
        target.scrollIntoView(true);
      }

      if (window.history && window.history.pushState) {
        try {
          window.history.pushState(null, "", hash);
        } catch (error) {
          /* Some browsers block pushState on file:// — ignore safely. */
        }
      }
    });
  }

  /* ------------------------------------------------------------------
     7. Header state, scroll progress, active nav and back-to-top
     ------------------------------------------------------------------ */
  function initScrollUI() {
    var header = document.getElementById("site-header");
    var progress = document.getElementById("scroll-progress");
    var toTop = document.getElementById("to-top");

    var navLinks = Array.prototype.slice.call(
      document.querySelectorAll(".nav__link")
    );

    var sections = navLinks
      .map(function (link) {
        var id = link.getAttribute("href").replace("#", "");
        var section = document.getElementById(id);
        return section ? { id: id, el: section, link: link } : null;
      })
      .filter(Boolean);

    var framePending = false;

    function update() {
      var scrollY = window.scrollY || window.pageYOffset;
      var viewport = window.innerHeight;
      var docHeight = document.documentElement.scrollHeight;

      if (header) header.classList.toggle("is-scrolled", scrollY > 12);

      if (progress) {
        var maxScroll = docHeight - viewport;
        var percent = maxScroll > 0 ? (scrollY / maxScroll) * 100 : 0;
        progress.style.width = Math.min(Math.max(percent, 0), 100) + "%";
      }

      if (toTop) toTop.classList.toggle("is-visible", scrollY > 520);

      /* Scroll spy */
      if (sections.length) {
        var probe = scrollY + (header ? header.offsetHeight : 76) + viewport * 0.22;
        var activeId = "";

        sections.forEach(function (item) {
          if (item.el.offsetTop <= probe) activeId = item.id;
        });

        if (scrollY + viewport >= docHeight - 8) {
          activeId = sections[sections.length - 1].id;
        }

        sections.forEach(function (item) {
          var isActive = item.id === activeId;
          item.link.classList.toggle("is-active", isActive);
          if (isActive) {
            item.link.setAttribute("aria-current", "true");
          } else {
            item.link.removeAttribute("aria-current");
          }
        });
      }

      framePending = false;
    }

    function requestUpdate() {
      if (framePending) return;
      framePending = true;
      window.requestAnimationFrame(update);
    }

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    if (toTop) {
      toTop.addEventListener("click", function () {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotionNow() ? "auto" : "smooth"
        });
      });
    }

    update();
  }

  /* ------------------------------------------------------------------
     8. Mobile navigation toggle
     ------------------------------------------------------------------ */
  function initNavigation() {
    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("primary-nav");
    if (!toggle || !nav) return;

    var mobileQuery = window.matchMedia("(max-width: 960px)");

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute(
        "aria-label",
        open ? "Close navigation menu" : "Open navigation menu"
      );
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);

      /* Move keyboard focus into the menu when it opens. */
      if (open) {
        window.requestAnimationFrame(function () {
          var firstLink = nav.querySelector("a");
          if (firstLink) firstLink.focus({ preventScroll: true });
        });
      }
    }

    function isOpen() {
      return toggle.getAttribute("aria-expanded") === "true";
    }

    toggle.addEventListener("click", function () {
      setOpen(!isOpen());
    });

    /* Close after choosing a destination. */
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    /* Close on Escape and return focus to the toggle. */
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });

    /* Close when clicking outside the menu. */
    document.addEventListener("click", function (event) {
      if (!isOpen()) return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      setOpen(false);
    });

    /* Never leave the menu open when switching to desktop. */
    function handleViewportChange() {
      if (!mobileQuery.matches) setOpen(false);
    }

    if (mobileQuery.addEventListener) {
      mobileQuery.addEventListener("change", handleViewportChange);
    } else if (mobileQuery.addListener) {
      mobileQuery.addListener(handleViewportChange);
    }
  }

  /* ------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------ */
  init(initTyping);
  init(initReveal);
  init(initCounters);
  init(initProfilePhoto);
  init(initCardEffects);
  init(initSmoothScroll);
  init(initScrollUI);
  init(initNavigation);
})();
