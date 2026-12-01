document.querySelectorAll(".mySwiper").forEach((el) => {
  new Swiper(el, {
    loop: true,
    navigation: {
      nextEl: el.querySelector(".swiper-button-next"),
      prevEl: el.querySelector(".swiper-button-prev")
    },
    pagination: {
      el: el.querySelector(".swiper-pagination"),
      clickable: true
    },
    spaceBetween: 16,
    threshold: 8,
    grabCursor: true,
    watchOverflow: true
  });
});

const tapToFlip = window.matchMedia("(hover: none), (pointer: coarse)").matches;

document.querySelectorAll(".flip-card").forEach((card) => {
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.setAttribute("aria-expanded", "false");

  const toggle = () => {
    const open = card.classList.toggle("is-flipped");
    card.setAttribute("aria-expanded", open ? "true" : "false");
  };

  if (tapToFlip) {
    card.addEventListener("click", (event) => {
      // Tapping a defined term (e.g. "insulin") shows its tooltip instead of flipping the card back.
      if (event.target.closest("[title]") && event.target.closest("[title]") !== card) return;
      toggle();
    });
  }

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggle();
    }
  });
});
