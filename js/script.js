// Script simple para interacción
document.addEventListener("DOMContentLoaded", () => {
  console.log("Página cargada correctamente 🚀");

  // --- Botones básicos ---
  const btns = document.querySelectorAll(".btn");
  btns.forEach(btn => {
    btn.addEventListener("click", () => {
      alert("Función en construcción 🛠️");
    });
  });

  // --- Carrusel ---
  const track = document.querySelector('.carousel-track');
  if (track) { // Validación para que no dé error si el carrusel no existe
    const slides = Array.from(track.children);
    const nextButton = document.querySelector('.carousel-btn.next');
    const prevButton = document.querySelector('.carousel-btn.prev');
    let currentIndex = 0;

    function updateSlide(position) {
      track.style.transform = `translateX(-${position * 100}%)`;
    }

    nextButton.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateSlide(currentIndex);
    });

    prevButton.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      updateSlide(currentIndex);
    });

    // Carrusel automático cada 5 segundos
    setInterval(() => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateSlide(currentIndex);
    }, 5000);
  }
  
});
