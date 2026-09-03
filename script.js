const menu = document.querySelector(".menu");
const nav = document.querySelector(".nav");
const progress = document.querySelector(".progress");
const links = document.querySelectorAll(".nav a");

menu.addEventListener("click", () => {
  const open = nav.classList.toggle("mobile-open");
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "CLOSE" : "MENU";
});

links.forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("mobile-open");
  menu.setAttribute("aria-expanded", "false");
  menu.textContent = "MENU";
}));

window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${(window.scrollY / scrollable) * 100}%`;

  let current = "home";
  document.querySelectorAll("main section[id]").forEach(section => {
    if (window.scrollY >= section.offsetTop - 180) current = section.id;
  });

  links.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
});

const imgs = document.querySelectorAll(".project-visual img");
imgs.forEach(img => {
  img.addEventListener("error", () => {
    const wrap = document.createElement("div");
    wrap.className = "screen-empty mono";
    wrap.style.flex = "1";
    wrap.style.width = "100%";
    wrap.textContent = "IMAGE PENDING";
    img.replaceWith(wrap);
  }, { once: true });
});

document.getElementById("year").textContent = new Date().getFullYear();

const slider = document.getElementById("projectSlider");
if (slider) {
  const track = slider.querySelector(".slider-track");
  const slides = slider.querySelectorAll(".project");
  const prevBtn = document.getElementById("sliderPrev");
  const nextBtn = document.getElementById("sliderNext");
  const dotsWrap = document.getElementById("sliderDots");
  let index = 0;

  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", `Go to project ${i + 1}`);
    dot.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(dot);
  });
  const dots = dotsWrap.querySelectorAll("button");

  function update() {
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle("active", i === index));
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === slides.length - 1;
  }

  function goTo(i) {
    index = Math.max(0, Math.min(slides.length - 1, i));
    update();
  }

  prevBtn.addEventListener("click", () => goTo(index - 1));
  nextBtn.addEventListener("click", () => goTo(index + 1));

  let startX = 0;
  track.addEventListener("touchstart", e => startX = e.touches[0].clientX, { passive: true });
  track.addEventListener("touchend", e => {
    const diff = e.changedTouches[0].clientX - startX;
    if (diff > 50) goTo(index - 1);
    else if (diff < -50) goTo(index + 1);
  }, { passive: true });

  update();
}
