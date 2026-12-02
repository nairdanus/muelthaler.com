(function () {
  "use strict";

  const wrapper = document.querySelector(".projects-wrapper");
  const section = document.querySelector(".projects-section");
  const track   = document.querySelector(".projects-track");
  const cards   = document.querySelectorAll(".project-card");

  if (!wrapper || !section || !track) return;

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    cards.forEach((c) => observer.observe(c));
  } else {
    cards.forEach((c) => c.classList.add("is-visible"));
  }

  function isMobile() {
    return window.innerWidth <= 768;
  }

  const abstracts = document.querySelectorAll(".project-card__abstract");

  function maxScroll() {
    return Math.max(track.scrollWidth - track.clientWidth, 0);
  }

  function setScrollLength() {
    if (isMobile()) {
      wrapper.style.height = "";
      track.classList.remove("is-static");
      return;
    }

    // If every card fits on screen, centre them and skip the sideways scroll.
    track.classList.remove("is-static");
    const distance = maxScroll();
    track.classList.toggle("is-static", distance === 0);

    const multiplier = 1.5;
    wrapper.style.height = `calc(100vh + ${distance * multiplier}px)`;
  }

  function markClamped() {
    abstracts.forEach((el) => {
      el.classList.toggle("is-clamped", el.scrollHeight > el.clientHeight + 1);
    });
  }

  function update() {
    if (isMobile()) {
      track.scrollLeft = 0;
      return;
    }

    const distance = maxScroll();
    const total = wrapper.offsetHeight - window.innerHeight;
    if (distance === 0 || total <= 0) {
      track.scrollLeft = 0;
      return;
    }

    const scrolled = -wrapper.getBoundingClientRect().top;
    const progress = Math.min(Math.max(scrolled / total, 0), 1);

    track.scrollLeft = progress * distance;
  }

  function init() {
    setScrollLength();
    markClamped();
    update();
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", init);
  window.addEventListener("load", init);   // fonts & images can change sizes

  init();

})();