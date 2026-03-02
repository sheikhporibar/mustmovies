// ============================================================
// ui.js — Reusable UI helpers for Must Movies
// ============================================================

// ── Show a toast notification ──
export function showToast(message, type = "info") {
  const existing = document.querySelector(".mm-toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.className = `mm-toast mm-toast--${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => toast.classList.add("mm-toast--visible"));

  // Auto-remove
  setTimeout(() => {
    toast.classList.remove("mm-toast--visible");
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

// ── Render a movie card element ──
export function createMovieCard(movie) {
  const card = document.createElement("article");
  card.className = "movie-card";
  card.setAttribute("data-id", movie.id);

  const stars = renderStars(movie.rating);

  card.innerHTML = `
    <a href="movie.html?id=${movie.id}" class="movie-card__link">
      <div class="movie-card__poster-wrap">
        <img
          class="movie-card__poster"
          src="${movie.posterUrl || 'assets/placeholder.jpg'}"
          alt="${movie.title}"
          loading="lazy"
          onerror="this.src='assets/placeholder.jpg'"
        />
        <div class="movie-card__overlay">
          <span class="movie-card__play">▶</span>
        </div>
      </div>
      <div class="movie-card__info">
        <h3 class="movie-card__title">${movie.title}</h3>
        <div class="movie-card__meta">
          <span class="movie-card__genre">${movie.genre}</span>
          <div class="movie-card__stars">${stars}</div>
          <span class="movie-card__rating">${movie.rating?.toFixed(1) ?? "—"}</span>
        </div>
      </div>
    </a>
  `;

  return card;
}

// ── Render skeleton loading cards ──
export function renderSkeletons(container, count = 9) {
  container.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const sk = document.createElement("div");
    sk.className = "movie-card movie-card--skeleton";
    sk.innerHTML = `
      <div class="skeleton-poster"></div>
      <div class="movie-card__info">
        <div class="skeleton-line skeleton-title"></div>
        <div class="skeleton-line skeleton-sub"></div>
      </div>
    `;
    container.appendChild(sk);
  }
}

// ── Render star rating ──
export function renderStars(rating) {
  const full = Math.floor(rating / 2);
  const half = (rating / 2 - full) >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return (
    "★".repeat(full) +
    (half ? "½" : "") +
    "☆".repeat(empty)
  );
}

// ── Show / hide loading overlay ──
export function setLoading(show) {
  let overlay = document.querySelector(".mm-loading-overlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.className = "mm-loading-overlay";
    overlay.innerHTML = `<div class="mm-spinner"></div>`;
    document.body.appendChild(overlay);
  }
  overlay.style.display = show ? "flex" : "none";
}

// ── Safely get URL query param ──
export function getParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}
