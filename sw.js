/* ==========================================================================
   Mutiara ChemLab — Service Worker PWA Luar Talian (GitHub Pages /ChemLab/ Safe)
   Versi: v88
   - Semua laluan relatif (./) agar serasi sublaluan /ChemLab/
   - Pengecualian mutlak Network-Only: Google Apps Script (PBD Sync), POST, PhET
   - Strategi: Network-First untuk navigasi HTML (kekal sokong ?school=WEE1015),
     Stale-While-Revalidate untuk skrip/CSS/aset tempatan (termasuk 42 Lab 3D & Bank Soalan)
   ========================================================================== */

const CACHE_NAME = "mutiara-chemlab-v88";

const CORE_PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest?v=88",
  "./styles.css?v=88",
  "./mobile-ux.css?v=88",
  "./bilingual.js?v=88",
  "./data.js?v=88",
  "./notes-t4.js?v=88",
  "./notes-t5.js?v=88",
  "./spm-guides.js?v=88",
  "./diagrams.js?v=88",
  "./spm-bank.js?v=88",
  "./quizzes-bank.js?v=88",
  "./simulations.js?v=88",
  "./qr-svg.js?v=88",
  "./clinic-basic.js?v=88",
  "./curriculum-kssm.js?v=88",
  "./spm-pro.js?v=88",
  "./modul-smkm/modul-smkm-renderer.js?v=88",
  "./app.js?v=88",
  "./mobile-ux.js?v=88",
  "./assets/icon-192.png"
];

function isNetworkOnlyUrl(url) {
  const host = url.hostname.toLowerCase();
  return (
    host.endsWith("script.google.com") ||
    host.endsWith("script.googleusercontent.com") ||
    host.endsWith("phet.colorado.edu") ||
    host.endsWith("docs.google.com") ||
    host.endsWith("drive.google.com")
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        CORE_PRECACHE_ASSETS.map((assetUrl) =>
          cache.add(new Request(assetUrl, { cache: "reload" }))
        )
      )
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith("mutiara-chemlab-") && k !== CACHE_NAME)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (!req || req.method !== "GET") return;

  let url;
  try {
    url = new URL(req.url);
  } catch (_) {
    return;
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") return;
  if (isNetworkOnlyUrl(url)) return;

  // Jangan simpan PDF/DOCX besar dalam cache SW secara automatik agar kuota telefon selamat
  if (/\.(pdf|docx)$/i.test(url.pathname)) return;

  // Navigasi halaman: Network-First (kekalkan ?school=WEE1015 & versi terkini), jatuh balik ke ./index.html jika luar talian
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((netRes) => {
          if (netRes && netRes.ok && url.origin === self.location.origin) {
            const copy = netRes.clone();
            caches.open(CACHE_NAME).then((c) => c.put("./index.html", copy)).catch(() => {});
          }
          return netRes;
        })
        .catch(() =>
          caches.match("./index.html").then((cached) => cached || caches.match("./"))
        )
    );
    return;
  }

  // Aset same-origin (JS, CSS, Lab 3D, ChemQuest, MIP, Modul SMKM, imej): Stale-While-Revalidate
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(req, { ignoreSearch: false }).then((cached) => {
          const networkFetch = fetch(req)
            .then((netRes) => {
              if (netRes && netRes.ok && netRes.type === "basic") {
                cache.put(req, netRes.clone()).catch(() => {});
              }
              return netRes;
            })
            .catch(() => null);

          if (cached) {
            event.waitUntil(networkFetch);
            return cached;
          }
          return networkFetch.then((netRes) =>
            netRes || cache.match(req, { ignoreSearch: true })
          );
        })
      )
    );
  }
});
