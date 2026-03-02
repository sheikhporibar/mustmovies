// ============================================================
// admin.js — Admin dashboard logic for Must Movies
// ============================================================

import { addMovie, updateMovie, deleteMovie, getAllMovies, seedSampleData } from "./movies.js";
import { showToast } from "./ui.js";

const GENRES = ["Action", "Adventure", "Comedy", "Drama", "Horror", "Sci-Fi", "Thriller", "Romance", "Animation", "Documentary"];

let editingId = null; // tracks which movie is being edited

// ── Initialize admin page ──
export async function initAdmin() {
  buildGenreOptions();
  await loadMovieTable();
  bindFormEvents();
  bindSeedButton();
}

// ── Populate genre <select> ──
function buildGenreOptions() {
  const sel = document.getElementById("field-genre");
  if (!sel) return;
  GENRES.forEach(g => {
    const opt = document.createElement("option");
    opt.value = g;
    opt.textContent = g;
    sel.appendChild(opt);
  });
}

// ── Load movies into admin table ──
export async function loadMovieTable() {
  const tbody = document.getElementById("movie-table-body");
  if (!tbody) return;
  tbody.innerHTML = `<tr><td colspan="5" class="table-loading">Loading…</td></tr>`;

  try {
    const movies = await getAllMovies();
    tbody.innerHTML = "";

    if (movies.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" class="table-empty">No movies yet. Add one or seed sample data.</td></tr>`;
      return;
    }

    movies.forEach(movie => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><img src="${movie.posterUrl}" alt="" class="table-thumb" onerror="this.style.display='none'"></td>
        <td>${movie.title}</td>
        <td>${movie.genre}</td>
        <td>${movie.rating}</td>
        <td class="table-actions">
          <button class="btn-edit" data-id="${movie.id}">Edit</button>
          <button class="btn-delete" data-id="${movie.id}">Delete</button>
        </td>
      `;
      tbody.appendChild(tr);
    });

    // Bind edit/delete buttons
    tbody.querySelectorAll(".btn-edit").forEach(btn =>
      btn.addEventListener("click", () => openEditForm(movies.find(m => m.id === btn.dataset.id)))
    );
    tbody.querySelectorAll(".btn-delete").forEach(btn =>
      btn.addEventListener("click", () => handleDelete(btn.dataset.id))
    );

  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="5" class="table-error">Error loading movies.</td></tr>`;
    console.error(err);
  }
}

// ── Open form pre-filled for editing ──
function openEditForm(movie) {
  if (!movie) return;
  editingId = movie.id;
  document.getElementById("form-title").textContent = "Edit Movie";
  document.getElementById("form-movie-id").value = movie.id;
  document.getElementById("field-title").value = movie.title || "";
  document.getElementById("field-genre").value = movie.genre || "";
  document.getElementById("field-rating").value = movie.rating || "";
  document.getElementById("field-year").value = movie.releaseYear || "";
  document.getElementById("field-description").value = movie.description || "";
  document.getElementById("field-poster").value = movie.posterUrl || "";
  document.getElementById("field-download").value = movie.downloadLink || "";
  document.getElementById("field-stream").value = movie.streamLink || "";
  document.getElementById("movie-form-panel").classList.add("panel--open");
  document.getElementById("field-title").focus();
}

// ── Delete a movie ──
async function handleDelete(id) {
  if (!confirm("Delete this movie? This cannot be undone.")) return;
  try {
    await deleteMovie(id);
    showToast("Movie deleted.", "success");
    await loadMovieTable();
  } catch (err) {
    showToast("Failed to delete movie.", "error");
    console.error(err);
  }
}

// ── Bind form submit / cancel / open-new ──
function bindFormEvents() {
  // Open new movie form
  document.getElementById("btn-add-movie")?.addEventListener("click", () => {
    resetForm();
    document.getElementById("movie-form-panel").classList.add("panel--open");
  });

  // Close panel
  document.getElementById("btn-cancel")?.addEventListener("click", () => {
    document.getElementById("movie-form-panel").classList.remove("panel--open");
    resetForm();
  });

  // Form submit
  document.getElementById("movie-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = collectFormData();
    if (!data) return;

    const btn = document.getElementById("btn-submit");
    btn.disabled = true;
    btn.textContent = "Saving…";

    try {
      if (editingId) {
        await updateMovie(editingId, data);
        showToast("Movie updated!", "success");
      } else {
        await addMovie(data);
        showToast("Movie added!", "success");
      }
      document.getElementById("movie-form-panel").classList.remove("panel--open");
      resetForm();
      await loadMovieTable();
    } catch (err) {
      showToast("Save failed. Check console.", "error");
      console.error(err);
    } finally {
      btn.disabled = false;
      btn.textContent = "Save Movie";
    }
  });
}

// ── Collect & validate form data ──
function collectFormData() {
  const title = document.getElementById("field-title").value.trim();
  const genre = document.getElementById("field-genre").value;
  const rating = parseFloat(document.getElementById("field-rating").value);
  const releaseYear = parseInt(document.getElementById("field-year").value);
  const description = document.getElementById("field-description").value.trim();
  const posterUrl = document.getElementById("field-poster").value.trim();
  const downloadLink = document.getElementById("field-download").value.trim();
  const streamLink = document.getElementById("field-stream").value.trim();

  if (!title) { showToast("Title is required.", "error"); return null; }
  if (!genre) { showToast("Genre is required.", "error"); return null; }
  if (isNaN(rating) || rating < 0 || rating > 10) { showToast("Rating must be 0–10.", "error"); return null; }

  return { title, genre, rating, releaseYear, description, posterUrl, downloadLink, streamLink };
}

// ── Reset form to blank state ──
function resetForm() {
  editingId = null;
  document.getElementById("form-title").textContent = "Add Movie";
  document.getElementById("movie-form")?.reset();
}

// ── Seed sample data button ──
function bindSeedButton() {
  document.getElementById("btn-seed")?.addEventListener("click", async () => {
    if (!confirm("This will add 54 sample movies to Firestore. Continue?")) return;
    const btn = document.getElementById("btn-seed");
    btn.disabled = true;
    btn.textContent = "Seeding…";
    try {
      await seedSampleData();
      showToast("Sample data seeded!", "success");
      await loadMovieTable();
    } catch (err) {
      showToast("Seeding failed.", "error");
      console.error(err);
    } finally {
      btn.disabled = false;
      btn.textContent = "Seed Sample Data";
    }
  });
}
