// Count Up Numbers In The Stats

function countUp(element) {
  const target = Number(element.dataset.count);
  const suffix = element.dataset.suffix || "";
  const duration = 900;
  const startTime = performance.now();

  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);

    element.textContent = Math.round(target * eased) + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

// Fade In Elements When They Come Into View

const fadeObserver = new IntersectionObserver(function (entries, observer) {
  entries.forEach(function (entry) {
    if (!entry.isIntersecting) return;

    entry.target.classList.add("visible");

    const number = entry.target.querySelector("[data-count]");
    if (number) {
      countUp(number);
    }

    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 });

document.querySelectorAll(".fade-in").forEach(function (element) {
  fadeObserver.observe(element);
});
