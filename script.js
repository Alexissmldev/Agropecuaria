tailwind.config = {
  theme: {
    extend: {
      colors: {
        "agro-green": "#166534",
        "fresh-green": "#22c55e",
        "earth-dark": "#292524",
        "earth-light": "#f5f5f4",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        serif: ["Lora", "serif"],
      },
    },
  },
};
// En lugar de inicializar directo, espera al evento load
window.addEventListener("load", () => {
  AOS.init({
    once: true, // Ayuda al rendimiento
    duration: 800,
  });
});
function toggleMenu() {
  const menu = document.getElementById("mobileMenu");
  const icon = document.getElementById("menuIcon");
  const isHidden = menu.classList.contains("hidden");

  if (isHidden) {
    menu.classList.remove("hidden");
    icon.innerHTML =
      '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>';
  } else {
    menu.classList.add("hidden");
    icon.innerHTML =
      '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>';
  }
}
document.addEventListener("DOMContentLoaded", () => {
  let currentSlide = 0;
  const totalSlides = 3;
  let autoPlayInterval;

  function showSlide(index) {
    for (let i = 0; i < totalSlides; i++) {
      const slide = document.getElementById(`slide-${i}`);
      const dot = document.getElementById(`dot-${i}`);

      if (!slide || !dot) continue;

      if (i === index) {
        slide.classList.remove(
          "opacity-0",
          "translate-x-12",
          "pointer-events-none",
        );
        slide.classList.add("opacity-100", "translate-x-0");
        slide.setAttribute("aria-hidden", "false");

        dot.classList.remove("bg-stone-300");
        dot.classList.add("bg-agro-green");
        dot.setAttribute("aria-selected", "true");
      } else {
        slide.classList.add(
          "opacity-0",
          "translate-x-12",
          "pointer-events-none",
        );
        slide.classList.remove("opacity-100", "translate-x-0");
        slide.setAttribute("aria-hidden", "true");

        dot.classList.add("bg-stone-300");
        dot.classList.remove("bg-agro-green");
        dot.setAttribute("aria-selected", "false");
      }
    }
    currentSlide = index;
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoPlayInterval = setInterval(() => {
      currentSlide = (currentSlide + 1) % totalSlides;
      showSlide(currentSlide);
    }, 5000);
  }

  function stopAutoPlay() {
    if (autoPlayInterval) clearInterval(autoPlayInterval);
  }

  for (let i = 0; i < totalSlides; i++) {
    const dot = document.getElementById(`dot-${i}`);
    if (dot) {
      dot.addEventListener("click", () => {
        showSlide(i);
        startAutoPlay();
      });
    }
  }

  startAutoPlay();
});
