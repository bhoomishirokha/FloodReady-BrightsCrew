// app.js - common logic used by every page

// Load data.json into localStorage (runs when online, cached after)
function loadFloodData() {
  return fetch('data.json')
    .then(res => res.json())
    .then(data => {
      localStorage.setItem('floodData', JSON.stringify(data));
      return data;
    })
    .catch(() => {
      // offline or fetch failed -> use whatever is already saved
      const cached = localStorage.getItem('floodData');
      return cached ? JSON.parse(cached) : null;
    });
}

// Get data synchronously from localStorage (use after loadFloodData has run once)
function getFloodData() {
  const cached = localStorage.getItem('floodData');
  return cached ? JSON.parse(cached) : null;
}

// Show offline banner if navigator says offline
function updateOfflineBanner() {
  const banner = document.getElementById('offlineBanner');
  if (!banner) return;
  if (!navigator.onLine) {
    banner.classList.add('show');
    banner.textContent = '⚠️ You are offline — showing last saved data';
  } else {
    banner.classList.remove('show');
  }
}

window.addEventListener('online', updateOfflineBanner);
window.addEventListener('offline', updateOfflineBanner);

// Register service worker for offline caching
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('service-worker.js')
      .then(() => console.log('Service worker registered'))
      .catch(err => console.log('SW registration failed', err));
  });
}

// Run on every page load
document.addEventListener('DOMContentLoaded', () => {
  updateOfflineBanner();
  loadFloodData();
});
