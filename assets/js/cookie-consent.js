// Cookie consent functionality
document.addEventListener('DOMContentLoaded', function() {
  // Check if user has already accepted cookies
  if (!localStorage.getItem('cookieConsent')) {
    // Create cookie banner
    showCookieBanner();
  }
});

// Banner text per language; the page language comes from <html lang="...">
const COOKIE_TEXT = {
  en: {
    message: "This website uses cookies to ensure you get the best experience on our website.",
    accept: "Accept all cookies",
    decline: "Only necessary cookies"
  },
  it: {
    message: "Questo sito utilizza i cookie per offrirti la migliore esperienza di navigazione.",
    accept: "Accetta tutti i cookie",
    decline: "Solo cookie necessari"
  }
};

function showCookieBanner() {
  const lang = (document.documentElement.lang || "en").slice(0, 2);
  const text = COOKIE_TEXT[lang] || COOKIE_TEXT.en;
  const cookieBanner = document.createElement('div');
  cookieBanner.id = 'cookie-banner';
  cookieBanner.className = 'cookie-banner';
  cookieBanner.innerHTML = `
    <div class="cookie-content">
      <p>${text.message}</p>
      <div class="cookie-buttons">
        <button id="cookie-accept" class="btn btn--primary">${text.accept}</button>
        <button id="cookie-decline" class="btn">${text.decline}</button>
      </div>
    </div>
  `;
  
  document.body.appendChild(cookieBanner);
  
  // Add event listeners for buttons
  document.getElementById('cookie-accept').addEventListener('click', function() {
    acceptCookies(true);
    hideCookieBanner();
  });
  
  document.getElementById('cookie-decline').addEventListener('click', function() {
    acceptCookies(false);
    hideCookieBanner();
  });
}

function hideCookieBanner() {
  const cookieBanner = document.getElementById('cookie-banner');
  if (cookieBanner) {
    cookieBanner.style.display = 'none';
    setTimeout(() => {
      cookieBanner.remove();
    }, 500);
  }
}

function acceptCookies(acceptAll) {
  // Save the user's preference
  localStorage.setItem('cookieConsent', 'true');
  localStorage.setItem('cookiePreference', acceptAll ? 'all' : 'necessary');
  
  // If only necessary cookies are accepted, you might want to disable certain tracking scripts
  if (!acceptAll) {
    // Code to disable non-essential cookies/tracking
    console.log('Only necessary cookies accepted');
  } else {
    console.log('All cookies accepted');
    // You can initialize additional analytics or tracking scripts here
  }
}
