// Click-through slideshow for the 30-Second Success Coaching: Build Your 10-Key Action Agenda deck (14 slides).
// Separate from webinar-slides.js: it only touches #success-coaching-slideshow, so the two slideshows run independently.
// The counter, dots, and slide count come from the markup, so adding slides only needs academy.html.
(function () {
  var root = document.getElementById("success-coaching-slideshow");
  if (!root) return;

  var slides = Array.prototype.slice.call(root.querySelectorAll(".slideshow-slide"));
  var prevBtn = root.querySelector(".slideshow-prev");
  var nextBtn = root.querySelector(".slideshow-next");
  var counter = root.querySelector(".slideshow-current");
  var dots = Array.prototype.slice.call(root.querySelectorAll(".slideshow-dot"));
  var total = slides.length;
  if (!total) return;

  var index = 0;

  function show(next, opts) {
    opts = opts || {};
    if (next < 0) next = 0;
    if (next > total - 1) next = total - 1;
    slides.forEach(function (slide, i) {
      var on = i === next;
      slide.classList.toggle("is-active", on);
      slide.setAttribute("aria-hidden", on ? "false" : "true");
    });
    dots.forEach(function (dot, i) {
      var on = i === next;
      dot.classList.toggle("is-active", on);
      if (on) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
    if (counter) counter.textContent = String(next + 1);
    if (prevBtn) prevBtn.disabled = next === 0;
    if (nextBtn) nextBtn.disabled = next === total - 1;
    index = next;
    if (opts.focus && slides[index]) {
      var img = slides[index].querySelector("img");
      if (img) img.focus({ preventScroll: true });
    }
  }

  root.classList.add("is-ready");
  show(0);

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      show(index - 1);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      show(index + 1);
    });
  }
  dots.forEach(function (dot, i) {
    dot.addEventListener("click", function () {
      show(i);
    });
  });

  root.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      show(index - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      show(index + 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      show(0);
    } else if (e.key === "End") {
      e.preventDefault();
      show(total - 1);
    }
  });
})();
