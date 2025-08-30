// Small interactive effect: highlight sections on scroll

window.addEventListener("scroll", () => {

  const sections = document.querySelectorAll("section");

  sections.forEach(sec => {

    const rect = sec.getBoundingClientRect();

    if (rect.top >= 0 && rect.top < window.innerHeight - 100) {

      sec.style.borderLeft = "6px solid #3498db";

    } else {

      sec.style.borderLeft = "none";

    }

  });

});