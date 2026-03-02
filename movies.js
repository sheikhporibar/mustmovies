// ============================================================
// movies.js — Firestore movie CRUD + seed data
// ============================================================

import { db } from "./firebase-config.js";
import {
  collection, doc, addDoc, getDoc, getDocs,
  updateDoc, deleteDoc, query, where, orderBy,
  serverTimestamp, onSnapshot
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const MOVIES_COL = "movies";

// ── Fetch all movies ──
export async function getAllMovies() {
  const snap = await getDocs(query(collection(db, MOVIES_COL), orderBy("createdAt", "desc")));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// ── Fetch movies by genre ──
export async function getMoviesByGenre(genre) {
  const snap = await getDocs(query(collection(db, MOVIES_COL), where("genre", "==", genre)));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// ── Fetch single movie ──
export async function getMovie(id) {
  const snap = await getDoc(doc(db, MOVIES_COL, id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
}

// ── Add movie ──
export async function addMovie(data) {
  return await addDoc(collection(db, MOVIES_COL), {
    ...data,
    createdAt: serverTimestamp()
  });
}

// ── Update movie ──
export async function updateMovie(id, data) {
  await updateDoc(doc(db, MOVIES_COL, id), data);
}

// ── Delete movie ──
export async function deleteMovie(id) {
  await deleteDoc(doc(db, MOVIES_COL, id));
}

// ── Real-time listener for all movies ──
export function subscribeMovies(callback) {
  return onSnapshot(
    query(collection(db, MOVIES_COL), orderBy("createdAt", "desc")),
    snap => callback(snap.docs.map(d => ({ id: d.id, ...d.data() })))
  );
}

// ── Distinct genres from movie list ──
export function extractGenres(movies) {
  return [...new Set(movies.map(m => m.genre).filter(Boolean))].sort();
}

// ── Sample seed data — call seedSampleData() once from admin panel ──
export const SAMPLE_MOVIES = [
  // Action
  { title: "Thunder Protocol", genre: "Action", rating: 8.2, releaseYear: 2023, description: "An elite operative must stop a rogue AI from launching a global cyberattack. Non-stop thrills and jaw-dropping set pieces.", posterUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Iron Vanguard", genre: "Action", rating: 7.9, releaseYear: 2022, description: "A decorated soldier assembles a ragtag team to reclaim a stolen nuclear device before time runs out.", posterUrl: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Blood Summit", genre: "Action", rating: 7.5, releaseYear: 2023, description: "When a peace summit is taken hostage, one bodyguard must take on an entire mercenary army.", posterUrl: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Dark Meridian", genre: "Action", rating: 8.0, releaseYear: 2024, description: "A vigilante detective uncovers a conspiracy that runs deeper than any criminal organization.", posterUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Velocity", genre: "Action", rating: 7.7, releaseYear: 2022, description: "Street racer turned federal agent must infiltrate the world's most dangerous underground circuit.", posterUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Collateral Storm", genre: "Action", rating: 8.4, releaseYear: 2024, description: "Two rival assassins are forced to work together to survive a night of relentless pursuit in a neon-soaked city.", posterUrl: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Zero Hour", genre: "Action", rating: 7.3, releaseYear: 2023, description: "A bomb disposal expert has 60 minutes to defuse a weapon hidden beneath a packed stadium.", posterUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Final Breach", genre: "Action", rating: 7.8, releaseYear: 2024, description: "A cyber-security expert goes rogue when her agency is compromised from within.", posterUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Reckoning Point", genre: "Action", rating: 8.1, releaseYear: 2023, description: "After being framed for treason, a general must clear his name while evading capture on two continents.", posterUrl: "https://images.unsplash.com/photo-1518791841217-8f162f1912da?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  // Drama
  { title: "The Quiet Garden", genre: "Drama", rating: 9.0, releaseYear: 2023, description: "A grieving pianist finds unexpected healing through an unlikely friendship in a small coastal town.", posterUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Paper Walls", genre: "Drama", rating: 8.6, releaseYear: 2022, description: "A family's carefully maintained facade crumbles during one tense Thanksgiving dinner.", posterUrl: "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "The Last Letter", genre: "Drama", rating: 8.8, releaseYear: 2024, description: "An estranged son inherits his father's bookshop and discovers a lifetime of unsent letters.", posterUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Ember Light", genre: "Drama", rating: 8.3, releaseYear: 2023, description: "A burnt-out surgeon volunteers in a remote village and rediscovers her passion for life.", posterUrl: "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "The Weight of Rain", genre: "Drama", rating: 8.9, releaseYear: 2022, description: "Two strangers meet in a support group and form a bond that challenges everything they believe about love.", posterUrl: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Golden Hours", genre: "Drama", rating: 8.5, releaseYear: 2024, description: "A retired photographer spends one summer documenting the lives of migrant workers.", posterUrl: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Still Water", genre: "Drama", rating: 8.2, releaseYear: 2023, description: "A deaf swimmer chases her Olympic dream against the backdrop of family conflict.", posterUrl: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Meridian Blue", genre: "Drama", rating: 8.7, releaseYear: 2022, description: "A climate scientist races to publish her findings before corporate interests silence her forever.", posterUrl: "https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Homebound", genre: "Drama", rating: 8.4, releaseYear: 2024, description: "After 30 years, a woman returns to her hometown and confronts the choices that defined her life.", posterUrl: "https://images.unsplash.com/photo-1499092346302-2b4bd42e2a25?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  // Sci-Fi
  { title: "Event Omega", genre: "Sci-Fi", rating: 8.5, releaseYear: 2024, description: "Humanity's last colony ship nears its destination — only to find they are not the first to arrive.", posterUrl: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Neon Cortex", genre: "Sci-Fi", rating: 8.0, releaseYear: 2023, description: "A hacker discovers she can upload human consciousness — and that someone is already selling it.", posterUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "The Archive", genre: "Sci-Fi", rating: 8.3, releaseYear: 2022, description: "An archivist for humanity's collective memory discovers millions of records have been deliberately erased.", posterUrl: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Gravity's End", genre: "Sci-Fi", rating: 7.9, releaseYear: 2024, description: "Scientists aboard a dying space station must choose: save themselves or broadcast a discovery that changes history.", posterUrl: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Pale Signal", genre: "Sci-Fi", rating: 8.6, releaseYear: 2023, description: "First contact goes wrong when scientists realize the alien signal is a countdown.", posterUrl: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Synthetic Dawn", genre: "Sci-Fi", rating: 7.8, releaseYear: 2023, description: "An android philosopher challenges humanity's definition of consciousness — and wins.", posterUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Terra Nullius", genre: "Sci-Fi", rating: 8.1, releaseYear: 2022, description: "The first Martian-born generation struggles for political independence from Earth.", posterUrl: "https://images.unsplash.com/photo-1454789548928-9efd52dc4031?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "The Fold", genre: "Sci-Fi", rating: 8.4, releaseYear: 2024, description: "A physicist accidentally opens a portal to every parallel timeline where she made a different choice.", posterUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Xenosphere", genre: "Sci-Fi", rating: 7.7, releaseYear: 2024, description: "An exo-biologist is stranded on an alien world where every organism is part of one vast mind.", posterUrl: "https://images.unsplash.com/photo-1464802686167-b939a6910659?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  // Horror
  { title: "The Hollow Season", genre: "Horror", rating: 7.8, releaseYear: 2023, description: "A family inherits a farmhouse and discovers the land has been waiting for them for decades.", posterUrl: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Night Protocol", genre: "Horror", rating: 7.5, releaseYear: 2022, description: "A security guard's routine shift turns into survival horror when the building locks itself at midnight.", posterUrl: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Veil of Silence", genre: "Horror", rating: 8.0, releaseYear: 2024, description: "A deaf woman realizes the creature hunting her can only detect sound — and her family can't stop screaming.", posterUrl: "https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "The Mirror Cult", genre: "Horror", rating: 7.3, releaseYear: 2023, description: "An investigative journalist infiltrates a commune where members claim their reflections have gained sentience.", posterUrl: "https://images.unsplash.com/photo-1537420327992-d6e192287183?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Cold Parish", genre: "Horror", rating: 7.9, releaseYear: 2022, description: "A priest sent to investigate a dying church town finds the congregation has made a terrible bargain.", posterUrl: "https://images.unsplash.com/photo-1520637836993-a45d185fa46e?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Subsurface", genre: "Horror", rating: 8.2, releaseYear: 2024, description: "Cave divers exploring a newly-discovered system realize the cave is alive and actively herding them.", posterUrl: "https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "The Sixth Ward", genre: "Horror", rating: 7.6, releaseYear: 2023, description: "A hospital's newly opened sixth ward begins to exhibit impossible architecture that shifts with every visit.", posterUrl: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Pale Tide", genre: "Horror", rating: 7.4, releaseYear: 2023, description: "Coastal fishermen are haunted by a creature that emerges only during the spring tide.", posterUrl: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "The Staircase Below", genre: "Horror", rating: 8.1, releaseYear: 2024, description: "A woman discovers a staircase in her apartment that descends impossibly far — and something climbs up.", posterUrl: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  // Comedy
  { title: "Ctrl Alt Defeat", genre: "Comedy", rating: 7.6, releaseYear: 2023, description: "A startup founder's pitch to Silicon Valley VCs goes hilariously off the rails — live on national TV.", posterUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Reunited and It Feels So Weird", genre: "Comedy", rating: 7.8, releaseYear: 2022, description: "Five high-school enemies are trapped at their 20-year reunion during a blizzard.", posterUrl: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Chef's Chaos", genre: "Comedy", rating: 7.5, releaseYear: 2024, description: "A Michelin-starred chef loses her restaurant and must win it back by running a food truck at her arch rival's wedding.", posterUrl: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "The Perfect Alibi", genre: "Comedy", rating: 7.3, releaseYear: 2023, description: "A mild-mannered accountant accidentally becomes the prime suspect in a jewel heist he didn't commit.", posterUrl: "https://images.unsplash.com/photo-1587135941948-670b381f08ce?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Grandpa's App", genre: "Comedy", rating: 8.0, releaseYear: 2024, description: "A 78-year-old accidentally creates the world's most downloaded social media app and has no idea what to do with it.", posterUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Love in the Bug Lane", genre: "Comedy", rating: 7.7, releaseYear: 2022, description: "Two entomologists fall in love while competing to discover the same rare beetle species.", posterUrl: "https://images.unsplash.com/photo-1520637836993-a45d185fa46e?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Misdiagnosed", genre: "Comedy", rating: 7.4, releaseYear: 2023, description: "A hypochondriac who has convinced everyone she's dying must deal with her family planning her legacy — while perfectly healthy.", posterUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Wedding Adjacent", genre: "Comedy", rating: 7.9, releaseYear: 2024, description: "The best man and maid of honor have one chaotic week to plan a wedding after the original coordinators elope.", posterUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Deadline Impossible", genre: "Comedy", rating: 7.2, releaseYear: 2023, description: "A journalist has 24 hours to write the most important story of her career while every source calls in sick.", posterUrl: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  // Adventure
  { title: "The Forgotten Coast", genre: "Adventure", rating: 8.1, releaseYear: 2024, description: "A marine archaeologist discovers a submerged city that rewrites the history of an entire civilization.", posterUrl: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Iron Compass", genre: "Adventure", rating: 7.9, releaseYear: 2023, description: "Three friends follow a century-old map through uncharted jungle to find a legendary lost expedition.", posterUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Summit Protocol", genre: "Adventure", rating: 8.3, releaseYear: 2022, description: "A mountaineer finds evidence of a classified experiment buried in the ice of the world's deadliest peak.", posterUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Desert Oracle", genre: "Adventure", rating: 7.7, releaseYear: 2024, description: "Two rival treasure hunters must cooperate to survive the Sahara's most treacherous uncharted region.", posterUrl: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Stormchaser", genre: "Adventure", rating: 8.0, releaseYear: 2023, description: "A rogue meteorologist tracks the most powerful storm ever recorded to prove her revolutionary theory.", posterUrl: "https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "The Long Crossing", genre: "Adventure", rating: 8.4, releaseYear: 2024, description: "A solo sailor attempts to circumnavigate the globe in 70 days while pursued by a mysterious vessel.", posterUrl: "https://images.unsplash.com/photo-1500514966906-fe245eea9344?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Ghost Meridian", genre: "Adventure", rating: 7.6, releaseYear: 2022, description: "A young explorer finds a village that doesn't appear on any map — and its inhabitants have never aged.", posterUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Burning Longitude", genre: "Adventure", rating: 7.8, releaseYear: 2023, description: "A geographer retraces the route of a doomed 19th-century expedition through volcanic Iceland.", posterUrl: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" },
  { title: "Polar Circuit", genre: "Adventure", rating: 8.2, releaseYear: 2024, description: "A research team at the South Pole discovers an ancient structure buried a mile beneath the ice.", posterUrl: "https://images.unsplash.com/photo-1434394354979-a235cd36269d?w=400&h=600&fit=crop", downloadLink: "#", streamLink: "#" }
];

// ── Seed sample data into Firestore ──
export async function seedSampleData() {
  for (const movie of SAMPLE_MOVIES) {
    await addMovie(movie);
  }
  console.log(`Seeded ${SAMPLE_MOVIES.length} sample movies.`);
}
