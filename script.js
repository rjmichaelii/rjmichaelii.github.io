const year = document.querySelector("#year");

document.querySelectorAll("[data-project-header]").forEach((header) => {
  header.innerHTML = `
    <a class="wordmark" href="index.html#top">RJ Michael</a>
    <nav class="site-nav" aria-label="Primary">
      <a href="index.html#about">About</a>
      <a href="index.html#profile">Profile</a>
      <a href="index.html#projects">Projects</a>
      <a href="index.html#articles">Articles</a>
      <a href="index.html#experience">Timeline</a>
      <a href="index.html#contact">Contact</a>
      <div class="nav-social-links" aria-label="Social links">
        <a href="https://www.linkedin.com/in/rjmichaelii" target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.2 3.5A1.7 1.7 0 1 1 5.2 7a1.7 1.7 0 0 1 0-3.5ZM3.7 8.6h3v11.7h-3V8.6Zm4.9 0h2.9v1.6h.1c.4-.8 1.4-2 3.5-2 3.7 0 4.4 2.5 4.4 5.7v6.5h-3v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1v5.9h-3V8.6Z" /></svg></a>
        <a href="https://github.com/rjmichaelii" target="_blank" rel="noreferrer" aria-label="GitHub profile"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5a9.7 9.7 0 0 0-3.1 18.9c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .9.1-.6.4-1.1.7-1.3-2.3-.3-4.7-1.1-4.7-5a3.9 3.9 0 0 1 1-2.7c-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.1 9.1 0 0 1 4.9 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.7 5 .4.3.7.9.7 1.8V21c0 .3.2.6.7.5A9.7 9.7 0 0 0 12 2.5Z" /></svg></a>
        <a href="mailto:rjmichaelii@alaska.edu" aria-label="Email RJ Michael"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 5.5h17a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 17V7a1.5 1.5 0 0 1 1.5-1.5Zm0 2v.3l8.5 5.6 8.5-5.6v-.3h-17Zm17 9.5V9.6l-8.1 5.3a.8.8 0 0 1-.8 0L3.5 9.6V17h17Z" /></svg></a>
      </div>
    </nav>`;
});

if (year) {
  year.textContent = new Date().getFullYear();
}

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16,
    rootMargin: "0px 0px -48px 0px",
  }
);

reveals.forEach((element) => observer.observe(element));

document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const slides = Array.from(carousel.querySelectorAll("[data-carousel-slide]"));
  const dots = Array.from(carousel.querySelectorAll("[data-carousel-dot]"));
  const controls = carousel.querySelector("[data-carousel-controls]");
  const position = carousel.querySelector("[data-carousel-position]");
  const previous = carousel.querySelector("[data-carousel-prev]");
  const next = carousel.querySelector("[data-carousel-next]");
  if (!slides.length || slides.length !== dots.length || !controls || !position || !previous || !next) return;

  let activeIndex = 0;

  const renderSlide = (index) => {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === activeIndex;
      slide.classList.toggle("is-active", active);
      slide.inert = !active;
    });
    dots.forEach((dot, i) => {
      const active = i === activeIndex;
      dot.classList.toggle("is-active", active);
      if (active) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
    position.textContent = `${activeIndex + 1} / ${slides.length}`;
  };

  previous.addEventListener("click", () => renderSlide(activeIndex - 1));
  next.addEventListener("click", () => renderSlide(activeIndex + 1));
  dots.forEach((dot, i) => dot.addEventListener("click", () => renderSlide(i)));

  controls.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    renderSlide(activeIndex + (event.key === "ArrowLeft" ? -1 : 1));
  });

  renderSlide(0);
  carousel.classList.add("is-enhanced");
  position.hidden = false;
  controls.hidden = false;
});

const articleTrack = document.querySelector("[data-article-track]");
const articleCards = articleTrack ? Array.from(articleTrack.querySelectorAll(".article-card")) : [];
const articleNextButton = document.querySelector("[data-articles-next]");
const articlePrevButton = document.querySelector("[data-articles-prev]");

if (articleTrack && articleCards.length && articleNextButton && articlePrevButton) {
  let activeArticleIndex = 0;

  const getArticlesPerPage = () => {
    if (window.innerWidth <= 780) {
      return 1;
    }

    if (window.innerWidth <= 1024) {
      return 2;
    }

    return 3;
  };

  const renderArticles = () => {
    const articlesPerPage = getArticlesPerPage();
    const maxIndex = Math.max(0, articleCards.length - articlesPerPage);
    const clampedIndex = Math.min(activeArticleIndex, maxIndex);
    const cardWidth = articleCards[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(articleTrack).columnGap);

    articleTrack.style.transform = `translateX(-${clampedIndex * (cardWidth + gap)}px)`;
    articlePrevButton.disabled = clampedIndex === 0;
    articleNextButton.disabled = clampedIndex === maxIndex;
    articleCards.forEach((card, index) => {
      card.inert = index < clampedIndex || index >= clampedIndex + articlesPerPage;
    });
    activeArticleIndex = clampedIndex;
  };

  articleNextButton.addEventListener("click", () => {
    activeArticleIndex += 1;
    renderArticles();
  });

  articlePrevButton.addEventListener("click", () => {
    activeArticleIndex -= 1;
    renderArticles();
  });

  window.addEventListener("resize", renderArticles);
  renderArticles();
}

document.querySelectorAll("[data-slide-preview]").forEach((preview) => {
  preview.addEventListener("toggle", () => {
    if (!preview.open) return;
    const template = preview.querySelector("template");
    if (template) template.replaceWith(template.content);
  });
});
