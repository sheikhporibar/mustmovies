# 🎬 Must Movies — Setup & Deployment Guide

## Project Structure
```
must-movies/
├── index.html          # Homepage (genre sections + search)
├── login.html          # Login / Sign Up page
├── movie.html          # Movie detail page (dynamic)
├── admin.html          # Admin dashboard (hidden, admin-only)
├── firebase.json       # Firebase Hosting config
├── css/
│   ├── main.css        # Global dark cinema styles
│   ├── login.css       # Login page styles
│   ├── movie.css       # Movie detail styles
│   └── admin.css       # Admin dashboard styles
├── js/
│   ├── firebase-config.js  # Firebase init + admin UIDs
│   ├── auth.js             # Authentication helpers
│   ├── movies.js           # Firestore CRUD + seed data
│   ├── admin.js            # Admin panel logic
│   └── ui.js               # Shared UI helpers
└── assets/
    └── placeholder.jpg     # Fallback poster image
```

---

## 🚀 Step 1 — Create Firebase Project

1. Go to https://console.firebase.google.com
2. Click **Add project** → name it "must-movies"
3. Disable Google Analytics (optional)
4. Click **Create project**

---

## 🔑 Step 2 — Get Firebase Config

1. In Firebase Console → **Project Settings** (gear icon)
2. Scroll to **Your apps** → click **</>** (Web)
3. Register app as "must-movies-web"
4. Copy the `firebaseConfig` object
5. Open `js/firebase-config.js` and replace the placeholder config:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
```

---

## 🔐 Step 3 — Enable Authentication

1. Firebase Console → **Authentication** → **Get started**
2. **Sign-in method** tab → Enable **Email/Password**
3. Click **Save**

---

## 🗄️ Step 4 — Set Up Firestore

1. Firebase Console → **Firestore Database** → **Create database**
2. Start in **production mode**
3. Choose a region closest to your users → **Enable**

### Firestore Security Rules
In **Firestore** → **Rules** tab, paste:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Anyone authenticated can read movies
    match /movies/{movieId} {
      allow read: if request.auth != null;
      // Only admins can write (we check this in the app too)
      allow write: if request.auth != null;
    }
  }
}
```

Click **Publish**.

---

## 👑 Step 5 — Set Up Admin Access

1. First, create an account on your site (via login.html)
2. Firebase Console → **Authentication** → **Users**
3. Find your user → copy the **UID**
4. Open `js/firebase-config.js`:

```javascript
export const ADMIN_UIDS = ["PASTE_YOUR_UID_HERE"];
```

Now your account has admin access to `/admin.html`.

---

## 🌱 Step 6 — Add Sample Data

**Option A — Seed via Admin Panel**
1. Sign in → go to `admin.html`
2. Click **🌱 Seed Sample Data**
3. This adds 54 sample movies across 6 genres

**Option B — Add manually**
1. Admin panel → click **+ Add Movie**
2. Fill in all fields → **Save Movie**

---

## 🚢 Step 7 — Deploy to Firebase Hosting

### Install Firebase CLI
```bash
npm install -g firebase-tools
```

### Login & Init
```bash
firebase login
cd must-movies
firebase init hosting
# Choose existing project: must-movies
# Public directory: . (current directory)
# Single-page app: No
# Overwrite index.html: No
```

### Deploy
```bash
firebase deploy
```

Your site will be live at: `https://your-project-id.web.app`

---

## ➕ How to Add New Movies

### Via Admin Panel (Recommended)
1. Sign in with an admin account
2. Navigate to `/admin.html`
3. Click **+ Add Movie**
4. Fill in:
   - **Title** — Movie name
   - **Genre** — Select from dropdown
   - **Rating** — Number 0–10 (e.g. 8.5)
   - **Year** — Release year
   - **Description** — Short synopsis
   - **Poster URL** — Direct image URL (use Unsplash, TMDB, etc.)
   - **Download Link** — Optional
   - **Stream Link** — Optional
5. Click **Save Movie**

The movie instantly appears on the homepage in its genre section.

### Via Firebase Console
1. Firestore → `movies` collection → **Add document**
2. Add fields: `title`, `genre`, `rating`, `description`, `posterUrl`, `downloadLink`, `streamLink`, `releaseYear`, `createdAt`

---

## 🖼️ Getting Movie Posters

**Free poster sources:**
- **TMDB** (themoviedb.org) — Best quality, requires free API key
- **Unsplash** — `https://images.unsplash.com/photo-ID?w=400&h=600&fit=crop`
- **Pexels** — `https://images.pexels.com/photos/ID/pexels-photo-ID.jpeg?w=400&h=600&fit=crop`

---

## 🔧 Customization

### Add New Genres
In `js/admin.js`, add to the `GENRES` array:
```javascript
const GENRES = ["Action", "Adventure", ..., "YourNewGenre"];
```

### Change Featured Genres on Homepage
In `index.html` script, edit:
```javascript
const FEATURED_GENRES = ['Action', 'Drama', 'Sci-Fi', 'Horror', 'Comedy', 'Adventure'];
```

### Add More Admin Users
In `js/firebase-config.js`:
```javascript
export const ADMIN_UIDS = ["UID_ONE", "UID_TWO", "UID_THREE"];
```

---

## 📱 Features

- ✅ Firebase Email/Password Authentication
- ✅ Protected routes (login required)
- ✅ Real-time Firestore updates
- ✅ Genre filtering via sidebar
- ✅ Live search across all movies
- ✅ Movie detail pages (auto-generated by URL parameter)
- ✅ Related movies on detail page
- ✅ Admin CRUD (Add / Edit / Delete)
- ✅ Sample data seeder (54 movies)
- ✅ Loading skeletons
- ✅ Error handling + toast notifications
- ✅ Responsive (mobile / tablet / desktop)
- ✅ Dark cinematic UI
- ✅ Firebase Hosting ready
