const gallery = document.querySelector("#gallery-grid");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxMedia = document.querySelector(".lightbox-media");
const lightboxTitle = document.querySelector("#lightbox-title");
const lightboxDescription = document.querySelector("#lightbox-description");
const lightboxClose = document.querySelector("#lightbox-close");
const lightboxDots = document.querySelector("#lightbox-dots");
const viewer = document.querySelector("#viewer");
const viewerImage = document.querySelector("#viewer-image");
const viewerClose = document.querySelector("#viewer-close");
const imageBaseUrl = "https://raw.githubusercontent.com/eupyetro0224234/Resist-nciaeValoriza-odasRa-zesCulturais/f1c0a1b30bd206261324b13487d153595b71e5ab/Assets/";

const galleryOrder = [1, 2, 3, [4, 8], [9, 5], [6, 7], [10, 11], 12, [13, 14]];

const placeholderText = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

const galleryInfo = {
  4: {
    title: "O Significado do Cocar",
    sections: [
      {
        heading: "Significado cultural",
        text: "O cocar não é apenas um enfeite ou acessório. Ele carrega significados culturais, históricos e espirituais, representando a identidade, a tradição e a história dos povos indígenas. Geralmente, é confeccionado à mão, utilizando penas, sementes, fibras naturais e outros materiais, seguindo os costumes de cada comunidade. Seu uso pode representar liderança, respeito, sabedoria, força e conexão com a natureza, dependendo do povo e de suas tradições."
      },
      {
        heading: "Respeito às tradições",
        text: "É importante compreender que o cocar não é uma fantasia ou um simples acessório. Seu uso possui significados especiais e deve respeitar a cultura indígena. Por isso, não deve ser utilizado de qualquer maneira, como fantasia ou brincadeira. Em muitas comunidades, seu uso é reservado a pessoas que possuem determinadas funções ou reconhecimento dentro do povo. Respeitar o cocar é também respeitar a história, a identidade e a ancestralidade indígena."
      }
    ]
  },
  10: {
    title: "Black Power",
    sections: [
      {
        heading: "Origem e significado",
        text: 'Black Power ("poder negro") é um movimento político e cultural surgido nos Estados Unidos nos anos 1960 em defesa da autodeterminação e do orgulho racial da população negra, e também o nome do corte afro volumoso e arredondado que virou símbolo dessa afirmação identitária.'
      },
      {
        heading: "Afirmação da identidade",
        text: "O Black Power tornou-se um símbolo de valorização da identidade negra, do orgulho racial e da afirmação cultural. O penteado também expressa resistência e reconhecimento da beleza natural dos cabelos crespos."
      }
    ]
  },
  9: {
    title: "Instrumentos de Percussão",
    photoTitles: {
      9: "Instrumentos de Percussão",
      5: "Instrumentos de Sopro"
    },
    sections: [
      {
        heading: "Importância cultural",
        text: "Esses instrumentos fazem parte da história e da cultura de diferentes povos, principalmente de comunidades indígenas. Eles podem ser utilizados em festas, danças, celebrações e momentos tradicionais. Mais do que produzir sons, representam conhecimentos, costumes e tradições que passam de geração em geração."
      },
      {
        heading: "Conclusão",
        text: "O mais interessante é perceber que algo tão simples, como um pedaço de bambu, pode se transformar em um instrumento musical. Isso mostra a criatividade dos povos tradicionais e a maneira como eles utilizam os recursos da natureza para expressar seus sentimentos, contar suas histórias e preservar sua cultura. Valorizar esses instrumentos também é valorizar a história e a identidade desses povos."
      }
    ]
  },
  6: {
    title: "Animais de Madeira de Queima",
    sections: [
      {
        heading: "Importância cultural",
        text: "Esses animais são produzidos artesanalmente a partir de madeira reciclada de queimadas, dando um novo significado a um material que seria descartado. Além de valorizar o reaproveitamento e mostrar a criatividade dos artesãos, as peças representam a relação entre os povos tradicionais e a natureza. Os animais fazem parte de muitas histórias, crenças e manifestações culturais indígenas, e sua representação ajuda a manter essas tradições vivas."
      },
      {
        heading: "Conclusão",
        text: "O que mais chama a atenção nessas peças é a capacidade de transformar madeira reaproveitada em verdadeiras obras de arte. Cada animal carrega o trabalho, a criatividade e a dedicação de quem o produz. Mais do que artesanato, essas criações mostram que até mesmo materiais que seriam descartados podem ganhar uma nova vida. Valorizar esse trabalho é reconhecer a importância da sustentabilidade, da arte e da cultura dos povos tradicionais."
      }
    ]
  }
};

const imageUrl = (number) => `${imageBaseUrl}${number}.png`;

let current = null;
let currentIndex = 0;
let lastFocused = null;
let slideToken = 0;
let closeTimer = null;
let readyTimer = null;

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const duration = (ms) => (reduceMotion ? 1 : ms);

function animate(element, frames, options) {
  return element.animate(frames, { fill: "forwards", ...options, duration: duration(options.duration) }).finished.catch(() => {});
}

function loadImage(image, src) {
  image.src = src;
  return image.decode ? image.decode().catch(() => {}) : Promise.resolve();
}

function titleFor(index) {
  const number = current.images[index];
  return (current.photoTitles && current.photoTitles[number]) || current.title;
}

function updateDots() {
  lightboxDots.querySelectorAll("button").forEach((dot, i) => {
    dot.classList.toggle("active", i === currentIndex);
  });
}

function setSlide(index) {
  const images = current.images;
  currentIndex = (index + images.length) % images.length;
  const title = titleFor(currentIndex);
  lightboxTitle.textContent = title;
  lightboxImage.alt = `${title} — foto ${currentIndex + 1} de ${images.length}`;
  updateDots();
  return imageUrl(images[currentIndex]);
}

async function changeSlide(index) {
  if (!current || current.images.length < 2) return;
  const total = current.images.length;
  const target = (index + total) % total;
  if (target === currentIndex) return;
  const direction = index > currentIndex ? 1 : -1;
  const token = ++slideToken;
  const titleChanges = titleFor(target) !== titleFor(currentIndex);
  const inViewer = !viewer.hidden;
  const shown = inViewer ? viewerImage : lightboxImage;

  const outs = [animate(shown, [
    { opacity: 1, transform: "translateX(0) scale(1)" },
    { opacity: 0, transform: `translateX(${-direction * 60}px) scale(.97)` }
  ], { duration: 220, easing: "ease-in" })];
  if (titleChanges) {
    outs.push(animate(lightboxTitle, [
      { opacity: 1, transform: "translateY(0)" },
      { opacity: 0, transform: "translateY(-10px)" }
    ], { duration: 180, easing: "ease-in" }));
  }
  await Promise.all(outs);
  if (token !== slideToken) return;

  const src = setSlide(target);
  await Promise.all([loadImage(lightboxImage, src), inViewer ? loadImage(viewerImage, src) : null]);
  if (token !== slideToken) return;

  animate(shown, [
    { opacity: 0, transform: `translateX(${direction * 60}px) scale(.97)` },
    { opacity: 1, transform: "translateX(0) scale(1)" }
  ], { duration: 320, easing: "cubic-bezier(.2, .8, .2, 1)" });
  if (inViewer) lightboxImage.getAnimations().forEach((a) => a.cancel());
  if (titleChanges) {
    animate(lightboxTitle, [
      { opacity: 0, transform: "translateY(10px)" },
      { opacity: 1, transform: "translateY(0)" }
    ], { duration: 300, easing: "ease-out" });
  }
}

const imageSizes = {};

function measure(number) {
  if (imageSizes[number]) return Promise.resolve(imageSizes[number]);
  return new Promise((resolve) => {
    const probe = new Image();
    probe.onload = () => {
      imageSizes[number] = { width: probe.naturalWidth, height: probe.naturalHeight };
      resolve(imageSizes[number]);
    };
    probe.onerror = () => resolve(null);
    probe.src = imageUrl(number);
  });
}

async function fitMedia(item) {
  const sizes = (await Promise.all(item.images.map(measure))).filter(Boolean);
  if (current !== item || !sizes.length) return;
  const largest = sizes.reduce((a, b) => (b.width * b.height > a.width * a.height ? b : a));
  lightboxMedia.style.setProperty("--media-ratio", `${largest.width} / ${largest.height}`);
}

function openLightbox(item, startIndex) {
  clearTimeout(closeTimer);
  slideToken++;
  current = item;
  currentIndex = startIndex;
  lastFocused = document.activeElement;
  [lightboxImage, lightboxTitle].forEach((el) => el.getAnimations().forEach((a) => a.cancel()));

  lightboxDescription.innerHTML = "";
  let order = 1;
  for (const section of item.sections) {
    if (section.heading) {
      const heading = document.createElement("h4");
      heading.textContent = section.heading;
      heading.style.setProperty("--i", order++);
      lightboxDescription.appendChild(heading);
    }
    const paragraph = document.createElement("p");
    paragraph.textContent = section.text;
    paragraph.style.setProperty("--i", order++);
    lightboxDescription.appendChild(paragraph);
  }
  lightboxTitle.style.setProperty("--i", 0);

  const multiple = item.images.length > 1;
  lightboxDots.hidden = !multiple;
  lightboxDots.innerHTML = "";
  if (multiple) {
    item.images.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Ver foto ${i + 1}`);
      dot.addEventListener("click", () => changeSlide(i));
      lightboxDots.appendChild(dot);
    });
  }

  const known = item.images.map((n) => imageSizes[n]).filter(Boolean);
  if (known.length === item.images.length) {
    const largest = known.reduce((a, b) => (b.width * b.height > a.width * a.height ? b : a));
    lightboxMedia.style.setProperty("--media-ratio", `${largest.width} / ${largest.height}`);
  }
  fitMedia(item);
  lightboxImage.src = setSlide(startIndex);
  lightboxDescription.parentElement.scrollTop = 0;
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  lightbox.getBoundingClientRect();
  requestAnimationFrame(() => lightbox.classList.add("open"));
  clearTimeout(readyTimer);
  readyTimer = setTimeout(() => lightbox.classList.add("ready"), duration(1100));
  lightboxClose.focus({ preventScroll: true });
}

function closeLightbox() {
  if (!viewer.hidden) return;
  slideToken++;
  [lightboxImage, lightboxTitle].forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
  clearTimeout(readyTimer);
  lightbox.classList.remove("ready");
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
  closeTimer = setTimeout(() => {
    lightbox.hidden = true;
    lightboxImage.src = "";
    [lightboxImage, lightboxTitle].forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
  }, duration(380));
  if (lastFocused) lastFocused.focus({ preventScroll: true });
}

function containedRect(box, naturalWidth, naturalHeight) {
  const scale = Math.min(box.width / naturalWidth, box.height / naturalHeight);
  const width = naturalWidth * scale;
  const height = naturalHeight * scale;
  return {
    left: box.left + (box.width - width) / 2,
    top: box.top + (box.height - height) / 2,
    width,
    height
  };
}

function coverRect(box, naturalWidth, naturalHeight) {
  const scale = Math.max(box.width / naturalWidth, box.height / naturalHeight);
  const width = naturalWidth * scale;
  const height = naturalHeight * scale;
  return {
    left: box.left + (box.width - width) / 2,
    top: box.top + (box.height - height) / 2,
    width,
    height
  };
}

function flipTransform() {
  const nw = lightboxImage.naturalWidth || 1;
  const nh = lightboxImage.naturalHeight || 1;
  const fit = getComputedStyle(lightboxImage).objectFit === "cover" ? coverRect : containedRect;
  const from = fit(lightboxImage.getBoundingClientRect(), nw, nh);
  const to = containedRect({ left: 0, top: 0, width: window.innerWidth, height: window.innerHeight }, nw, nh);
  const scale = from.width / to.width;
  const x = from.left - to.left * scale;
  const y = from.top - to.top * scale;
  return `translate(${x}px, ${y}px) scale(${scale})`;
}

let viewerBusy = false;

async function openViewer() {
  if (viewerBusy || !viewer.hidden) return;
  viewerBusy = true;
  viewerImage.getAnimations().forEach((a) => a.cancel());
  viewerImage.src = lightboxImage.src;
  viewerImage.alt = lightboxImage.alt;
  const start = flipTransform();
  viewer.hidden = false;
  viewer.getBoundingClientRect();
  viewer.classList.add("open");
  lightboxImage.style.visibility = "hidden";
  await animate(viewerImage, [
    { transform: start },
    { transform: "translate(0, 0) scale(1)" }
  ], { duration: 450, easing: "cubic-bezier(.2, .8, .2, 1)" });
  viewerBusy = false;
}

async function closeViewer() {
  if (viewerBusy || viewer.hidden) return;
  viewerBusy = true;
  viewerImage.getAnimations().forEach((a) => a.cancel());
  lightboxImage.getAnimations().forEach((a) => a.cancel());
  const end = flipTransform();
  viewer.classList.remove("open");
  await animate(viewerImage, [
    { transform: "translate(0, 0) scale(1)", opacity: 1 },
    { transform: end, opacity: 1 }
  ], { duration: 380, easing: "cubic-bezier(.4, 0, .2, 1)" });
  lightboxImage.style.visibility = "";
  viewer.hidden = true;
  viewerImage.getAnimations().forEach((a) => a.cancel());
  viewerImage.src = "";
  viewerBusy = false;
}

lightboxClose.addEventListener("click", closeLightbox);
lightboxImage.addEventListener("click", openViewer);
viewer.addEventListener("click", closeViewer);
viewerClose.addEventListener("click", (event) => {
  event.stopPropagation();
  closeViewer();
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (lightbox.hidden) return;
  if (event.key === "Escape") {
    if (!viewer.hidden) closeViewer();
    else closeLightbox();
  }
  if (event.key === "ArrowLeft") changeSlide(currentIndex - 1);
  if (event.key === "ArrowRight") changeSlide(currentIndex + 1);
});

for (const entry of galleryOrder) {
  const images = Array.isArray(entry) ? entry : [entry];
  const info = galleryInfo[images[0]];
  const item = {
    images,
    title: info ? info.title : `Imagem ${images.join(" e ")}`,
    photoTitles: info ? info.photoTitles : null,
    sections: info ? info.sections : [{ text: placeholderText }]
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
