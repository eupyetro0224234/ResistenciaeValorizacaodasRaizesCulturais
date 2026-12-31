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
  13: {
    title: "Cocar dos ventos",
    sections: [
      {
        text: "Mais do que um adorno, ele é um elo entre a terra e o céu, criado para ser vestido exclusivamente pelas mulheres. Cada pena carrega a história de um voo e é recolhida com respeito daquilo que os próprios pássaros soltam pelo caminho, sem ferir a natureza. Assim como o vento sopra para limpar, guiar e renovar, este cocar honra o ciclo da vida e a força feminina: o que se desprende de uma asa ganha um novo propósito sobre aquelas que guardam e transmitem a memória de seus ancestrais."
      }
    ]
  },
  12: {
    title: "Identidade Afro-Indígena",
    sections: [
      {
        text: "A identidade do povo brasileiro é afro-indígena: ela nasce do encontro, da resistência e da memória de duas forças que moldaram quem somos. Nesta imagem, a transição acontece no próprio corpo, quando o volume do black power — expressão de potência e herança africana — dialoga diretamente com os brincos de inspiração indígena e os grafismos no rosto, criando uma ponte viva entre ancestralidades. Mais do que uma mistura, esse retrato mostra um Brasil que se reconhece inteiro, onde o passado segue florescendo no presente."
      }
    ]
  },
  1: {
    title: "Black Power",
    sections: [
      {
        text: "O cabelo black power vai muito além do volume: ele é identidade, presença e orgulho de quem se é. Nessa imagem, o sol dourado funciona como uma coroa que ilumina a potência e a história de quem carrega essa força no próprio corpo, enquanto as flores mostram que a resistência também floresce, cresce e ocupa espaço com beleza. É o retrato de uma ancestralidade viva, quente e impossível de apagar, que brilha hoje e continua abrindo caminhos para o futuro."
      }
    ]
  },
  2: {
    title: "Tranças",
    sections: [
      {
        text: "As tranças vão muito além de simples tranças: elas misturam identidade, memória e são um símbolo de força. Na época da escravidão, os povos escravizados usavam as tranças como rotas de fuga para chegar aos quilombos, que eram espaços de liberdade, cultura, união e proteção onde podiam recomeçar. Dentro dessas tranças, eles também escondiam sementes para fazer o plantio assim que chegassem ao quilombo, garantindo alimento e futuro para o grupo. Cada desenho e formato também carregava histórias de família, origem e cuidado coletivo, passando de geração em geração. Hoje em dia, muitas pessoas usam miçangas, contas e búzios no cabelo para fazer referência a essas sementes de antigamente e manter viva essa memória. No fim de tudo, a trança é um símbolo de resistência."
      }
    ]
  },
  3: {
    title: "Colagem",
    sections: [
      {
        text: "Esta colagem cruza recortes, grafismos, símbolos naturais e palavras que questionam a história oficial ao afirmar que a nossa memória começou antes de 1500. Ao entrelaçar camadas densas de referências indígenas e afro-brasileiras, a obra recusa o apagamento histórico e transforma a urgência antirracista numa presença viva no presente."
      }
    ]
  },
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

function enableSwipe(element) {
  let startX = 0;
  let startY = 0;
  let tracking = false;
  let horizontal = false;
  let track = null;
  let shown = null;
  let parent = null;
  let parentPosition = "";
  let width = 0;
  let settling = false;

  const clean = () => {
    if (track) track.remove();
    if (shown) shown.style.visibility = "";
    if (parent) parent.style.position = parentPosition;
    track = shown = parent = null;
    horizontal = false;
    settling = false;
    lightboxDots.classList.remove("settling");
  };

  element.addEventListener("pointerdown", (event) => {
    if (settling || event.pointerType === "mouse" || event.button !== 0 || !current || current.images.length < 2) return;
    startX = event.clientX;
    startY = event.clientY;
    tracking = true;
    horizontal = false;
  }, { passive: true });

  element.addEventListener("pointermove", (event) => {
    if (!tracking) return;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    if (!horizontal && Math.abs(dx) > 7 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      horizontal = true;
      shown = element === lightboxMedia ? lightboxImage : viewerImage;
      parent = shown.parentElement;
      width = parent.getBoundingClientRect().width;
      parentPosition = parent.style.position;
      if (getComputedStyle(parent).position === "static") parent.style.position = "relative";
      const total = current.images.length;
      const prev = (currentIndex - 1 + total) % total;
      const next = (currentIndex + 1) % total;
      const makeSlide = (index) => {
        const img = document.createElement("img");
        img.src = imageUrl(current.images[index]);
        img.alt = `${titleFor(index)} — foto ${index + 1} de ${total}`;
        img.draggable = false;
        img.style.cssText = `width:33.333333%;height:100%;flex:0 0 33.333333%;object-fit:${getComputedStyle(shown).objectFit || "cover"};`;
        return img;
      };
      track = document.createElement("div");
      track.style.cssText = "position:absolute;inset:0 auto 0 0;width:300%;height:100%;display:flex;z-index:5;pointer-events:none;will-change:transform;transform:translate3d(-33.333333%,0,0);";
      track.append(makeSlide(prev), makeSlide(currentIndex), makeSlide(next));
      parent.appendChild(track);
      shown.style.visibility = "hidden";
    }
    if (horizontal && track) {
      event.preventDefault();
      const offset = Math.max(-width, Math.min(width, dx));
      track.style.transform = `translate3d(calc(-33.333333% + ${offset}px),0,0)`;
      const progress = Math.min(1, Math.abs(offset) / width);
      const direction = offset < 0 ? 1 : -1;
      const total = current.images.length;
      const neighbor = (currentIndex + direction + total) % total;
      lightboxDots.style.setProperty("--dot-position", currentIndex + (neighbor - currentIndex) * progress);
    }
  }, { passive: false });

  element.addEventListener("pointerup", async (event) => {
    if (!tracking) return;
    tracking = false;
    if (!horizontal || !track) return;
    const dx = event.clientX - startX;
    const threshold = Math.min(70, width * 0.18);
    const direction = Math.abs(dx) > threshold ? (dx < 0 ? 1 : -1) : 0;
    const target = direction ? (currentIndex + direction + current.images.length) % current.images.length : currentIndex;
    const destination = direction < 0 ? "0%" : direction > 0 ? "-66.666667%" : "-33.333333%";
    settling = true;
    lightboxDots.classList.add("settling");
    lightboxDots.style.setProperty("--dot-position", target);
    await track.animate(
      [{ transform: track.style.transform }, { transform: `translate3d(${destination},0,0)` }],
      { duration: duration(direction ? 180 : 140), easing: "cubic-bezier(.2,.75,.25,1)", fill: "forwards" }
    ).finished.catch(() => {});
    if (direction && current) {
      const src = setSlide(target);
      lightboxImage.src = src;
      viewerImage.src = src;
      viewerImage.alt = lightboxImage.alt;
      await Promise.all([lightboxImage, viewerImage].map((img) => img.decode().catch(() => {})));
    }
    lightboxDots.style.setProperty("--dot-position", currentIndex);
    clean();
  });

  element.addEventListener("pointercancel", () => {
    tracking = false;
    if (horizontal && track) {
      track.animate(
        [{ transform: track.style.transform }, { transform: "translate3d(-33.333333%,0,0)" }],
        { duration: duration(140), easing: "ease-out", fill: "forwards" }
      ).finished.catch(() => {}).then(() => {
        lightboxDots.style.setProperty("--dot-position", currentIndex);
        clean();
      });
    }
  });
}

function titleFor(index) {
  const number = current.images[index];
  return (current.photoTitles && current.photoTitles[number]) || current.title;
}

function updateDots() {
  lightboxDots.style.setProperty("--dot-position", currentIndex);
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
  const nextSrc = imageUrl(current.images[target]);
  const preload = new Image();
  preload.src = nextSrc;
  if (preload.decode) await preload.decode().catch(() => {});
  else await new Promise((resolve) => { preload.onload = resolve; preload.onerror = resolve; });
  if (token !== slideToken) return;

  const parent = shown.parentElement;
  const oldSrc = shown.currentSrc || shown.src;
  const track = document.createElement("div");
  track.style.position = "absolute";
  track.style.inset = "0 auto 0 0";
  track.style.width = "200%";
  track.style.height = "100%";
  track.style.display = "flex";
  track.style.zIndex = "2";
  track.style.pointerEvents = "none";
  track.style.willChange = "transform";

  const makeSlide = (src, alt) => {
    const image = document.createElement("img");
    image.src = src;
    image.alt = alt;
    image.draggable = false;
    image.style.width = "50%";
    image.style.height = "100%";
    image.style.flex = "0 0 50%";
    image.style.objectFit = getComputedStyle(shown).objectFit || "cover";
    return image;
  };

  const oldSlide = makeSlide(oldSrc, shown.alt);
  const nextTitle = titleFor(target);
  const nextSlide = makeSlide(nextSrc, `${nextTitle} — foto ${target + 1} de ${total}`);
  if (direction > 0) {
    track.append(oldSlide, nextSlide);
    track.style.transform = "translateX(0)";
  } else {
    track.append(nextSlide, oldSlide);
    track.style.transform = "translateX(-50%)";
  }
  parent.appendChild(track);
  shown.style.visibility = "hidden";

  const src = setSlide(target);
  lightboxImage.src = src;
  if (inViewer || viewer.classList.contains("warm")) viewerImage.src = src;

  const durationMs = duration(260);
  const from = direction > 0 ? "translateX(0)" : "translateX(-50%)";
  const to = direction > 0 ? "translateX(-50%)" : "translateX(0)";
  const animations = [track.animate(
    [{ transform: from }, { transform: to }],
    { duration: durationMs, easing: "cubic-bezier(.22, .7, .2, 1)", fill: "forwards" }
  )];
  if (titleChanges) {
    animations.push(animate(lightboxTitle, [
      { opacity: 0, transform: "translateY(5px)" },
      { opacity: 1, transform: "translateY(0)" }
    ], { duration: 180, easing: "ease-out" }));
  }
  await Promise.all(animations.map((animation) => animation.finished.catch(() => {})));
  track.remove();
  shown.style.visibility = "";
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
  lightbox.style.setProperty("--last", order - 1);
  lightbox.classList.remove("closing");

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
  const fitted = fitMedia(item);
  lightboxImage.src = setSlide(startIndex);
  lightboxDescription.parentElement.scrollTop = 0;
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  lightbox.getBoundingClientRect();
  const token = slideToken;
  const prepared = Promise.all([fitted, lightboxImage.decode().catch(() => {})]);
  Promise.race([prepared, new Promise((resolve) => setTimeout(resolve, 300))]).then(() => {
    requestAnimationFrame(() => {
      if (token === slideToken) lightbox.classList.add("open");
    });
  });
  clearTimeout(readyTimer);
  readyTimer = setTimeout(() => {
    lightbox.classList.add("ready");
    warmViewer();
  }, duration(350));
  lightboxClose.focus({ preventScroll: true });
}

function closeLightbox() {
  if (!viewer.hidden) return;
  slideToken++;
  [lightboxImage, lightboxTitle].forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
  clearTimeout(readyTimer);
  lightbox.classList.remove("ready");
  lightbox.classList.add("closing");
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
  closeTimer = setTimeout(() => {
    lightbox.hidden = true;
    lightbox.classList.remove("closing");
    lightboxImage.src = "";
    viewer.classList.remove("warm");
    viewerImage.removeAttribute("src");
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
  const box = lightboxImage.parentElement.getBoundingClientRect();
  const radius = parseFloat(getComputedStyle(lightboxImage.parentElement).borderTopLeftRadius) || 0;
  const top = (box.top - y) / scale;
  const left = (box.left - x) / scale;
  const right = window.innerWidth - (box.right - x) / scale;
  const bottom = window.innerHeight - (box.bottom - y) / scale;
  return {
    transform: `translate(${x}px, ${y}px) scale(${scale})`,
    clipPath: `inset(${top}px ${right}px ${bottom}px ${left}px round ${radius / scale}px)`
  };
}

let viewerBusy = false;
viewer.inert = true;

const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));

function syncViewerImage() {
  if (viewerImage.src !== lightboxImage.src) viewerImage.src = lightboxImage.src;
  viewerImage.alt = lightboxImage.alt;
}

function warmViewer() {
  if (!viewer.hidden || viewerBusy) return;
  syncViewerImage();
  viewer.classList.add("warm");
}

async function openViewer() {
  if (viewerBusy || !viewer.hidden) return;
  viewerBusy = true;
  viewerImage.getAnimations().forEach((a) => a.cancel());
  syncViewerImage();
  await viewerImage.decode().catch(() => {});
  if (!lightbox.classList.contains("open")) {
    viewerBusy = false;
    return;
  }
  const start = flipTransform();
  viewerImage.style.transform = start.transform;
  viewerImage.style.clipPath = start.clipPath;
  viewer.hidden = false;
  viewer.inert = false;
  await nextFrame();
  await nextFrame();
  viewer.classList.add("open");
  lightboxImage.style.visibility = "hidden";
  const opening = animate(viewerImage, [
    start,
    { transform: "translate(0, 0) scale(1)", clipPath: "inset(0px 0px 0px 0px round 0px)" }
  ], { duration: 450, easing: "cubic-bezier(.2, .8, .2, 1)" });
  viewerImage.style.transform = "";
  viewerImage.style.clipPath = "";
  await opening;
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
    { transform: "translate(0, 0) scale(1)", clipPath: "inset(0px 0px 0px 0px round 0px)", opacity: 1 },
    { ...end, opacity: 1 }
  ], { duration: 380, easing: "cubic-bezier(.4, 0, .2, 1)" });
  lightboxImage.style.visibility = "";
  viewer.classList.add("warm");
  viewer.hidden = true;
  viewer.inert = true;
  viewerImage.getAnimations().forEach((a) => a.cancel());
  viewerBusy = false;
}

enableSwipe(lightboxMedia);
enableSwipe(viewerImage);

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

const summaryLinks = [...document.querySelectorAll(".summary-list a")];
const summarySections = summaryLinks.map((link) => document.querySelector(link.getAttribute("href")));
let summaryLocked = false;
let summaryQueued = false;

function markSummary(index) {
  summaryLinks.forEach((link, i) => {
    link.classList.toggle("active", i === index);
    if (i === index) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

function updateSummary() {
  summaryQueued = false;
  if (summaryLocked) return;
  const line = Math.min(200, window.innerHeight / 4);
  let index = 0;
  summarySections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= line) index = i;
  });
  markSummary(index);
}

function queueSummary() {
  if (summaryQueued) return;
  summaryQueued = true;
  requestAnimationFrame(updateSummary);
}

summaryLinks.forEach((link, i) => {
  link.addEventListener("click", () => {
    summaryLocked = true;
    markSummary(i);
  });
});

["wheel", "touchmove", "keydown", "pointerdown"].forEach((type) => {
  window.addEventListener(type, () => {
    summaryLocked = false;
  }, { passive: true });
});

window.addEventListener("scroll", queueSummary, { passive: true });
window.addEventListener("resize", queueSummary);
updateSummary();
