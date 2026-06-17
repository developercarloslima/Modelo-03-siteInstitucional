const menuButton = document.querySelector(".menu-button");
const menu = document.querySelector(".menu");

menuButton.addEventListener("click", () => {
  const opened = menu.classList.toggle("open");
  menuButton.classList.toggle("active", opened);
  menuButton.setAttribute("aria-expanded", String(opened));
  document.body.classList.toggle("menu-open", opened);
});

document.querySelectorAll(".menu a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    menuButton.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  });
});

const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".hero-dot");
const prev = document.querySelector(".hero-prev");
const next = document.querySelector(".hero-next");
let activeSlide = 0;

function setSlide(index) {
  activeSlide = (index + slides.length) % slides.length;

  slides.forEach((slide) => slide.classList.remove("active"));
  dots.forEach((dot) => dot.classList.remove("active"));

  slides[activeSlide].classList.add("active");
  dots[activeSlide].classList.add("active");
}

prev.addEventListener("click", () => setSlide(activeSlide - 1));
next.addEventListener("click", () => setSlide(activeSlide + 1));

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => setSlide(index));
});

setInterval(() => {
  setSlide(activeSlide + 1);
}, 5500);

const productCarousel = document.querySelector(".product-carousel");
const productPrev = document.querySelector(".product-prev");
const productNext = document.querySelector(".product-next");

productPrev.addEventListener("click", () => {
  productCarousel.scrollBy({ left: -370, behavior: "smooth" });
});

productNext.addEventListener("click", () => {
  productCarousel.scrollBy({ left: 370, behavior: "smooth" });
});

const leadForm = document.querySelector("#leadForm");
const formMessage = document.querySelector("#formMessage");

leadForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(leadForm);
  const nome = String(data.get("nome")).trim();

  formMessage.textContent = `${nome}, seu cadastro foi recebido com sucesso.`;
  leadForm.reset();
});

const revealItems = document.querySelectorAll(
  ".section-title, .luxury-pillars article, .service-feature, .service-list article, .product-card, .experience-steps article, .team-grid article, .testimonial-card"
);

revealItems.forEach((item) => item.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

revealItems.forEach((item) => observer.observe(item));
