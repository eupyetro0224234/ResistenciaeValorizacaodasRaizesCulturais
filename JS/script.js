const gallery = document.querySelector("#gallery-grid");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxTitle = document.querySelector("#lightbox-title");
const lightboxDescription = document.querySelector("#lightbox-description");
const lightboxClose = document.querySelector("#lightbox-close");
const lightboxPrev = document.querySelector("#lightbox-prev");
const lightboxNext = document.querySelector("#lightbox-next");
const lightboxDots = document.querySelector("#lightbox-dots");
const imageBaseUrl = "https://raw.githubusercontent.com/eupyetro0224234/Resist-nciaeValoriza-odasRa-zesCulturais/f1c0a1b30bd206261324b13487d153595b71e5ab/Assets/";

const galleryOrder = [1, 2, 3, [4, 8], 5, [6, 7], [10, 11], 12, [13, 14], 9];

const placeholderText = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

const imageUrl = (number) => `${imageBaseUrl}${number}.png`;

let current = null;
let currentIndex = 0;
let lastFocused = null;

function showSlide(index) {
  const images = current.images;
  currentIndex = (index + images.length) % images.length;
  lightboxImage.src = imageUrl(images[currentIndex]);
  lightboxImage.alt = `${current.title} — foto ${currentIndex + 1} de ${images.length}`;
  lightboxDots.querySelectorAll("button").forEach((dot, i) => {
    dot.classList.toggle("active", i === currentIndex);
  });
}

function openLightbox(item, startIndex) {
  current = item;
  lastFocused = document.activeElement;
  lightboxTitle.textContent = item.title;
  lightboxDescription.textContent = item.text;

  const multiple = item.images.length > 1;
  lightboxPrev.hidden = !multiple;
  lightboxNext.hidden = !multiple;
  lightboxDots.hidden = !multiple;
  lightboxDots.innerHTML = "";
  if (multiple) {
    item.images.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Ver foto ${i + 1}`);
      dot.addEventListener("click", () => showSlide(i));
      lightboxDots.appendChild(dot);
    });
  }

  showSlide(startIndex);
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => lightbox.classList.add("open"));
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
  setTimeout(() => {
    lightbox.hidden = true;
    lightboxImage.src = "";
  }, 250);
  if (lastFocused) lastFocused.focus();
}

lightboxClose.addEventListener("click", closeLightbox);
lightboxPrev.addEventListener("click", () => showSlide(currentIndex - 1));
lightboxNext.addEventListener("click", () => showSlide(currentIndex + 1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (lightbox.hidden) return;
  if (event.key === "Escape") closeLightbox();
  if (current && current.images.length > 1) {
    if (event.key === "ArrowLeft") showSlide(currentIndex - 1);
    if (event.key === "ArrowRight") showSlide(currentIndex + 1);
  }
});

for (const entry of galleryOrder) {
  const images = Array.isArray(entry) ? entry : [entry];
  const item = {
    images,
    title: `Imagem ${images.join(" e ")}`,
    text: placeholderText
  };

  const button = document.createElement("button");
  button.className = "gallery-item";
  button.type = "button";
  button.setAttribute("aria-label", `Abrir ${item.title}`);

  const frame = document.createElement("span");
  frame.className = images.length > 1 ? "gallery-frame gallery-stack" : "gallery-frame";

  images.forEach((number, i) => {
    const image = document.createElement("img");
    image.src = imageUrl(number);
    image.alt = `Imagem ${number} da galeria sobre raízes culturais`;
    image.loading = "lazy";
    image.decoding = "async";
    if (i === 0) image.classList.add("active");
    frame.appendChild(image);
  });

  let shown = 0;
  if (images.length > 1) {
    const badge = document.createElement("span");
    badge.className = "gallery-badge";
    badge.textContent = `1/${images.length}`;
    frame.appendChild(badge);

    const imgs = frame.querySelectorAll("img");
    setInterval(() => {
      imgs[shown].classList.remove("active");
      shown = (shown + 1) % imgs.length;
      imgs[shown].classList.add("active");
      badge.textContent = `${shown + 1}/${images.length}`;
    }, 3000);
  }

  button.appendChild(frame);
  button.addEventListener("click", () => openLightbox(item, shown));
  gallery.appendChild(button);
}
