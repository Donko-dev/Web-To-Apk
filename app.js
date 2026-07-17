(() => {
  'use strict';

  /* ============================================================
     0. i18n — dictionnaires FR / EN
     ============================================================ */
  const DICT = {
    fr: {
      install_btn: "Installer Web2Apk",
      install_btn_hero: "Installer Web2Apk sur cet appareil",
      install_btn_ios: "Ajouter à l'écran d'accueil",
      ios_eyebrow: "INSTALLATION SUR IPHONE / IPAD",
      ios_title: "Ajoutez Web2Apk à votre écran d'accueil",
      ios_step1: "1. Appuyez sur le bouton Partager en bas de Safari.",
      ios_step2: "2. Faites défiler et appuyez sur « Sur l'écran d'accueil ».",
      ios_step3: "3. Appuyez sur « Ajouter ». L'icône Web2Apk apparaît sur votre écran d'accueil, comme une vraie app.",
      eyebrow: "Atelier d'empaquetage local — 100% hors ligne",
      headline: "Transformez une adresse web en colis d'application",
      lede: "Entrez une URL, un nom, un logo. Web2Apk imprime l'étiquette, scelle le manifeste et vous remet le paquet PWA — manifest.json + service worker — prêt à expédier sur votre hébergement.",
      quota_left: "génération(s) gratuite(s) restante(s)",
      lbl_url: "URL du site web",
      lbl_name: "Nom de l'application",
      lbl_short: "Nom court",
      lbl_theme_color: "Couleur du thème",
      lbl_bg_color: "Couleur de fond",
      lbl_logo: "Logo de l'application (PNG/JPG, carré recommandé)",
      dropzone_text: "Cliquez ou déposez une image ici",
      generate_btn: "Générer le colis .zip",
      ticket_eyebrow: "COLIS NUMÉRIQUE",
      ticket_placeholder_name: "Mon Application",
      ticket_manifest: "CONTENU",
      ticket_status_free: "GRATUIT",
      ticket_status_paid: "PAYÉ",
      guide_title: "Guide d'utilisation — de l'URL au paquet installé",
      guide_intro: "Suivez ces étapes pour activer votre PWA sur votre propre hébergement, une fois le fichier .zip téléchargé.",
      guide_1_title: "Téléchargez votre colis",
      guide_1_text: "Remplissez le formulaire ci-dessus et cliquez sur « Générer ». Un fichier .zip contenant sw.js, pwa-loader.js, manifest.json et votre logo est téléchargé instantanément sur votre appareil.",
      guide_2_title: "Décompressez l'archive",
      guide_2_text: "Extrayez le contenu du .zip. Vous obtenez trois fichiers : sw.js et pwa-loader.js (à installer), et manifest.json (fourni en référence, pas obligatoire).",
      guide_3_title: "Placez 2 fichiers sur votre hébergement",
      guide_3_text: "Copiez sw.js et pwa-loader.js à la racine du site déjà en ligne, dans le même dossier que votre page d'accueil (via FTP, cPanel, ou l'outil de fichiers de votre hébergeur).",
      guide_4_title: "Ajoutez UNE SEULE ligne de code",
      guide_4_text: 'Collez cette ligne n\'importe où sur votre page : <script src="pwa-loader.js"></script>. Sur WordPress, Wix ou Blogger, utilisez la zone « code personnalisé » du site. Pas besoin de toucher au <head> ni au <body> : le script s\'occupe de tout, automatiquement.',
      guide_5_title: "Installez sur votre écran d'accueil",
      guide_5_text: "Ouvrez votre site sur mobile : une invite « Ajouter à l'écran d'accueil » apparaît. Votre application est prête, comme une app native.",
      powered_by: "Powered by <strong>EMPIRE CODE</strong>",
      shop_btn: "BOUTIQUE DE EMPIRE CODE",
      contact_text: "Vous souhaitez des outils personnalisés, hors serveur, hors base de données et fonctionnant hors connexion ? Veuillez nous contacter.",
      legal_text: "© 2026 Web2Apk — Empire Code. Tous droits réservés. Aucune donnée n'est envoyée à un serveur : tout se passe sur votre appareil.",
      paywall_eyebrow: "QUOTA GRATUIT ÉPUISÉ",
      paywall_title: "Débloquez cette génération",
      paywall_text: "Vos 5 générations gratuites sont utilisées. Chaque génération supplémentaire est facturée pour continuer à empaqueter vos sites.",
      paywall_pay_btn: "Payer et débloquer",
      paywall_note: "Paiement sécurisé via Kkiapay (Mobile Money / Carte bancaire).",
      err_fields: "Merci de remplir tous les champs obligatoires (URL, nom, nom court).",
      err_url: "Veuillez saisir une URL valide, ex : https://exemple.com",
      err_zip: "Une erreur est survenue lors de la génération du fichier .zip. Réessayez.",
      err_payment: "Le paiement a échoué ou a été annulé. Le téléchargement reste bloqué.",
      toast_success: "Colis généré et téléchargé avec succès !",
      toast_payment_success: "Paiement confirmé — génération débloquée.",
      toast_installed: "Application installée avec succès !"
    },
    en: {
      install_btn: "Install Web2Apk",
      install_btn_hero: "Install Web2Apk on this device",
      install_btn_ios: "Add to Home Screen",
      ios_eyebrow: "INSTALL ON IPHONE / IPAD",
      ios_title: "Add Web2Apk to your Home Screen",
      ios_step1: "1. Tap the Share button at the bottom of Safari.",
      ios_step2: "2. Scroll down and tap \"Add to Home Screen\".",
      ios_step3: "3. Tap \"Add\". The Web2Apk icon appears on your home screen, just like a real app.",
      eyebrow: "Local packaging workshop — 100% offline",
      headline: "Turn any website address into an app package",
      lede: "Enter a URL, a name, a logo. Web2Apk prints the label, seals the manifest and hands you the PWA parcel — manifest.json + service worker — ready to ship on your hosting.",
      quota_left: "free generation(s) left",
      lbl_url: "Website URL",
      lbl_name: "Application name",
      lbl_short: "Short name",
      lbl_theme_color: "Theme color",
      lbl_bg_color: "Background color",
      lbl_logo: "Application logo (PNG/JPG, square recommended)",
      dropzone_text: "Click or drop an image here",
      generate_btn: "Generate .zip package",
      ticket_eyebrow: "DIGITAL PARCEL",
      ticket_placeholder_name: "My Application",
      ticket_manifest: "CONTENTS",
      ticket_status_free: "FREE",
      ticket_status_paid: "PAID",
      guide_title: "User guide — from URL to installed package",
      guide_intro: "Follow these steps to activate your PWA on your own hosting once the .zip file is downloaded.",
      guide_1_title: "Download your parcel",
      guide_1_text: "Fill in the form above and click \"Generate\". A .zip file containing sw.js, pwa-loader.js, manifest.json and your logo is downloaded instantly to your device.",
      guide_2_title: "Unzip the archive",
      guide_2_text: "Extract the contents of the .zip. You get three files: sw.js and pwa-loader.js (to install), plus manifest.json (included for reference, not required).",
      guide_3_title: "Place 2 files on your hosting",
      guide_3_text: "Copy sw.js and pwa-loader.js to the root of your live site, in the same folder as your homepage (via FTP, cPanel, or your host's file manager).",
      guide_4_title: "Add ONE single line of code",
      guide_4_text: 'Paste this line anywhere on your page: <script src="pwa-loader.js"></script>. On WordPress, Wix or Blogger, use the site\'s "custom code" area. No need to touch the <head> or <body>: the script handles everything automatically.',
      guide_5_title: "Install on your home screen",
      guide_5_text: "Open your site on mobile: an \"Add to Home Screen\" prompt appears. Your application is ready, just like a native app.",
      powered_by: "Powered by <strong>EMPIRE CODE</strong>",
      shop_btn: "EMPIRE CODE STORE",
      contact_text: "Looking for custom tools, serverless, database-free and fully offline? Please get in touch.",
      legal_text: "© 2026 Web2Apk — Empire Code. All rights reserved. No data is ever sent to a server: everything happens on your device.",
      paywall_eyebrow: "FREE QUOTA REACHED",
      paywall_title: "Unlock this generation",
      paywall_text: "Your 5 free generations have been used. Every additional generation is billed to keep packaging your sites.",
      paywall_pay_btn: "Pay and unlock",
      paywall_note: "Secure payment via Kkiapay (Mobile Money / Card).",
      err_fields: "Please fill in all required fields (URL, name, short name).",
      err_url: "Please enter a valid URL, e.g. https://example.com",
      err_zip: "An error occurred while generating the .zip file. Please try again.",
      err_payment: "Payment failed or was cancelled. Download remains locked.",
      toast_success: "Package generated and downloaded successfully!",
      toast_payment_success: "Payment confirmed — generation unlocked.",
      toast_installed: "App installed successfully!"
    }
  };

  const FREE_QUOTA = 5;
  const PRICE_XOF = 1000;
  const CURRENCY_RATES = { XOF: 1, EUR: 0.00152, USD: 0.00165 };
  const CURRENCY_SYMBOL = { XOF: 'FCFA', EUR: '€', USD: '$' };
  const KKIAPAY_PUBLIC_KEY = "5a2223a51cff4ee0029821e143a207f473f6f7f4";
  const LS_KEYS = { count: 'w2a_generation_count', lang: 'w2a_lang', theme: 'w2a_theme', currency: 'w2a_currency' };

  const state = {
    lang: localStorage.getItem(LS_KEYS.lang) || 'fr',
    theme: localStorage.getItem(LS_KEYS.theme) || 'light',
    currency: localStorage.getItem(LS_KEYS.currency) || 'XOF',
    logoDataUrl: null,
    logoBlob: null,
    deferredPrompt: null,
    paymentUnlocked: false
  };

  /* ============================================================
     1. i18n application
     ============================================================ */
  function t(key){
    return (DICT[state.lang] && DICT[state.lang][key]) || DICT.fr[key] || key;
  }

  function applyLanguage(){
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const value = t(key);
      // Allow a small, fixed set of inline tags authored by us (not user input) for these specific keys
      if (key === 'powered_by') {
        el.innerHTML = value;
      } else {
        el.textContent = value;
      }
    });
    document.getElementById('langSelect').value = state.lang;
    updateQuotaPill();
    updateTicket();
    updatePaywallPrice();
  }

  /* ============================================================
     2. Thème clair / sombre
     ============================================================ */
  function applyTheme(){
    document.documentElement.setAttribute('data-theme', state.theme);
    document.getElementById('themeToggle').setAttribute('aria-pressed', state.theme === 'dark');
  }

  /* ============================================================
     3. Devise
     ============================================================ */
  function formatPrice(amountXof){
    const rate = CURRENCY_RATES[state.currency] || 1;
    const symbol = CURRENCY_SYMBOL[state.currency] || 'FCFA';
    if (state.currency === 'XOF') {
      return `${amountXof.toLocaleString('fr-FR')} ${symbol}`;
    }
    const converted = (amountXof * rate).toFixed(2);
    return `~${converted} ${symbol}`;
  }

  function updatePaywallPrice(){
    document.getElementById('paywallPrice').textContent = formatPrice(PRICE_XOF);
  }

  /* ============================================================
     4. Étiquette / ticket — aperçu en direct (élément signature)
     ============================================================ */
  function slugTrackingId(str){
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
    }
    return '#WA-' + String(hash).slice(0, 6).padStart(6, '0');
  }

  function buildBarcode(seed){
    const bars = [];
    let h = 7;
    const source = seed || 'web2apk';
    for (let i = 0; i < 40; i++) {
      const c = source.charCodeAt(i % source.length) || 42;
      h = (h * 33 + c) % 97;
      bars.push(2 + (h % 5));
    }
    return bars;
  }

  function updateTicket(){
    const url = document.getElementById('siteUrl').value.trim();
    const name = document.getElementById('appName').value.trim();

    document.getElementById('ticketName').textContent = name || t('ticket_placeholder_name');
    document.getElementById('ticketUrl').textContent = url ? url.replace(/^https?:\/\//, '') : (state.lang === 'fr' ? 'votre-site.com' : 'your-site.com');
    document.getElementById('ticketId').textContent = slugTrackingId(url || name || 'web2apk');

    const bars = buildBarcode(url || name || 'web2apk');
    document.getElementById('ticketBarcode').style.backgroundImage =
      'repeating-linear-gradient(90deg, var(--ink) 0, ' +
      'var(--ink) ' + bars[0] + 'px, transparent ' + bars[0] + 'px, transparent ' + (bars[0] + 3) + 'px)';

    const priceEl = document.getElementById('ticketPrice');
    const remaining = getRemainingFree();
    if (remaining > 0 && !state.paymentUnlocked) {
      priceEl.innerHTML = `<span class="ticket__label">${t('ticket_status_free')}</span>`;
      priceEl.classList.remove('is-paid');
    } else {
      priceEl.innerHTML = `<span class="ticket__label">${t('ticket_status_paid')}</span><span>${formatPrice(PRICE_XOF)}</span>`;
      priceEl.classList.add('is-paid');
    }
  }

  /* ============================================================
     5. Quota localStorage
     ============================================================ */
  function getGenerationCount(){
    const raw = localStorage.getItem(LS_KEYS.count);
    const n = parseInt(raw, 10);
    return Number.isFinite(n) ? n : 0;
  }
  function getRemainingFree(){
    return Math.max(0, FREE_QUOTA - getGenerationCount());
  }
  function incrementGenerationCount(){
    localStorage.setItem(LS_KEYS.count, String(getGenerationCount() + 1));
  }
  function updateQuotaPill(){
    const pill = document.getElementById('quotaPill');
    const remaining = getRemainingFree();
    document.getElementById('quotaCount').textContent = Math.max(0, remaining);
    pill.style.display = remaining > 0 ? 'inline-flex' : 'none';
  }

  /* ============================================================
     6. Toast
     ============================================================ */
  let toastTimer = null;
  function showToast(message, type){
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = 'toast is-visible' + (type ? ' is-' + type : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.classList.remove('is-visible'); }, 3800);
  }

  /* ============================================================
     7. Installation PWA native (beforeinstallprompt) + repli iOS
     ============================================================ */
  const installBtn = document.getElementById('installBtn');
  const installBtnHero = document.getElementById('installBtnHero');
  const iosInstallBtn = document.getElementById('iosInstallBtn');
  const iosModal = document.getElementById('iosModal');
  const iosModalClose = document.getElementById('iosModalClose');
  const installButtons = [installBtn, installBtnHero];

  function showInstallButtons(){
    installButtons.forEach(b => b.classList.remove('is-hidden'));
  }
  function hideInstallButtons(){
    installButtons.forEach(b => b.classList.add('is-hidden'));
  }
  function isStandalone(){
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  }
  function isIos(){
    return /iphone|ipad|ipod/i.test(window.navigator.userAgent) &&
      !window.MSStream;
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    state.deferredPrompt = e;
    if (!isStandalone()) showInstallButtons();
  });

  async function triggerInstall(){
    if (!state.deferredPrompt) return;
    state.deferredPrompt.prompt();
    const choice = await state.deferredPrompt.userChoice;
    if (choice && choice.outcome === 'accepted') {
      showToast(t('toast_installed'), 'success');
    }
    state.deferredPrompt = null;
    hideInstallButtons();
  }
  installBtn.addEventListener('click', triggerInstall);
  installBtnHero.addEventListener('click', triggerInstall);

  window.addEventListener('appinstalled', () => {
    hideInstallButtons();
    showToast(t('toast_installed'), 'success');
  });

  // iOS Safari ne déclenche jamais beforeinstallprompt : on propose un bouton
  // dédié qui explique la procédure manuelle "Partager > Sur l'écran d'accueil".
  if (isIos() && !isStandalone()) {
    iosInstallBtn.classList.remove('is-hidden');
  }
  iosInstallBtn.addEventListener('click', () => { iosModal.hidden = false; });
  iosModalClose.addEventListener('click', () => { iosModal.hidden = true; });
  iosModal.addEventListener('click', (e) => { if (e.target === iosModal) iosModal.hidden = true; });

  if (isStandalone()) {
    hideInstallButtons();
  }

  // Enregistrement du service worker DU SITE WEB2APK lui-même
  // (rend l'outil installable et utilisable hors-ligne).
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }

  /* ============================================================
     8. Upload du logo (drag & drop + click)
     ============================================================ */
  const dropzone = document.getElementById('dropzone');
  const dropzoneText = document.getElementById('dropzoneText');
  const logoFile = document.getElementById('logoFile');

  function handleLogoFile(file){
    if (!file || !file.type.startsWith('image/')) return;
    state.logoBlob = file;
    const reader = new FileReader();
    reader.onload = (ev) => {
      state.logoDataUrl = ev.target.result;
      dropzone.classList.add('has-file');
      dropzoneText.textContent = file.name;
      const iconEl = document.getElementById('ticketIcon');
      iconEl.innerHTML = `<img src="${state.logoDataUrl}" alt="">`;
    };
    reader.readAsDataURL(file);
  }

  logoFile.addEventListener('change', () => handleLogoFile(logoFile.files[0]));
  ['dragover','dragenter'].forEach(evt => {
    dropzone.addEventListener(evt, (e) => { e.preventDefault(); dropzone.classList.add('is-dragover'); });
  });
  ['dragleave','drop'].forEach(evt => {
    dropzone.addEventListener(evt, (e) => { e.preventDefault(); dropzone.classList.remove('is-dragover'); });
  });
  dropzone.addEventListener('drop', (e) => {
    const file = e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) handleLogoFile(file);
  });

  /* ============================================================
     9. Génération du .zip (manifest.json + sw.js + icône)
     ============================================================ */
  function isValidUrl(value){
    try {
      const u = new URL(value);
      return u.protocol === 'http:' || u.protocol === 'https:';
    } catch (_) {
      return false;
    }
  }

  async function buildAndDownloadZip(){
    const url = document.getElementById('siteUrl').value.trim();
    const appName = document.getElementById('appName').value.trim();
    const shortName = document.getElementById('shortName').value.trim();
    const themeColor = document.getElementById('themeColor').value;
    const bgColor = document.getElementById('bgColor').value;

    const manifest = {
      name: appName,
      short_name: shortName,
      start_url: url,
      scope: "/",
      display: "standalone",
      background_color: bgColor,
      theme_color: themeColor,
      description: `${appName} — application générée avec Web2Apk`,
      icons: state.logoBlob ? [
        { src: "icon-192.png", sizes: "192x192", type: state.logoBlob.type || "image/png", purpose: "any maskable" },
        { src: "icon-512.png", sizes: "512x512", type: state.logoBlob.type || "image/png", purpose: "any maskable" }
      ] : []
    };

    const swContent = `// sw.js — Service Worker généré par Web2Apk
// Mise en cache de l'application pour un fonctionnement hors-ligne.
const CACHE_NAME = "web2apk-cache-v1";
const APP_SHELL = [
  "${url}",
  "/manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return (
        cached ||
        fetch(event.request)
          .then((response) => {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
            return response;
          })
          .catch(() => cached)
      );
    })
  );
});
`;

    // pwa-loader.js — UN SEUL fichier à inclure via une UNE seule ligne de code.
    // Il fait tout le travail à la place de l'utilisateur :
    // 1) il crée et attache lui-même le lien vers le manifeste (pas besoin d'éditer le <head>),
    // 2) il enregistre le service worker (pas besoin d'éditer avant le </body>).
    const loaderContent = `// pwa-loader.js — généré par Web2Apk
// Une seule ligne à ajouter sur votre site, n'importe où sur la page :
//   <script src="pwa-loader.js"></script>
// Ce script s'occupe de tout : manifeste + service worker.
(function () {
  var manifest = ${JSON.stringify(manifest)};

  try {
    var blob = new Blob([JSON.stringify(manifest)], { type: "application/json" });
    var link = document.createElement("link");
    link.rel = "manifest";
    link.href = URL.createObjectURL(blob);
    document.head.appendChild(link);
  } catch (e) {
    // Repli : si les Blob/URL ne sont pas disponibles, on pointe vers manifest.json
    // (doit alors être présent au même endroit que ce script).
    var fallbackLink = document.createElement("link");
    fallbackLink.rel = "manifest";
    fallbackLink.href = "manifest.json";
    document.head.appendChild(fallbackLink);
  }

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function (err) {
        console.warn("Web2Apk: échec de l'enregistrement du service worker", err);
      });
    });
  }
})();
`;

    const readme = state.lang === 'fr'
      ? `WEB2APK — Instructions rapides (sans code)\n\n1. Copiez sw.js et pwa-loader.js (et les icônes) à la racine de ${url} — même dossier que votre page d'accueil.\n2. Ajoutez UNE SEULE ligne n'importe où sur votre page :\n   <script src="pwa-loader.js"></script>\n   (sur WordPress, Wix, Blogger... collez-la dans la zone « code personnalisé » / « scripts » du site.)\n3. Ouvrez le site sur mobile : une invite « Ajouter à l'écran d'accueil » apparaît. C'est prêt.\n\nAucune autre modification n'est nécessaire : ce script gère seul le manifeste et le service worker.\nmanifest.json est fourni en plus à titre de référence, mais n'est pas obligatoire.\n\nGénéré hors-ligne par Web2Apk — Powered by EMPIRE CODE.`
      : `WEB2APK — Quick instructions (no coding required)\n\n1. Copy sw.js and pwa-loader.js (and the icons) to the root of ${url} — same folder as your homepage.\n2. Add ONE SINGLE line anywhere on your page:\n   <script src="pwa-loader.js"></script>\n   (on WordPress, Wix, Blogger... paste it in the "custom code" / "scripts" area.)\n3. Open the site on mobile: an "Add to Home Screen" prompt appears. Done.\n\nNo other changes are needed: this script handles the manifest and the service worker on its own.\nmanifest.json is also included for reference, but is not required.\n\nGenerated offline by Web2Apk — Powered by EMPIRE CODE.`;

    const zip = new JSZip();
    zip.file("manifest.json", JSON.stringify(manifest, null, 2));
    zip.file("sw.js", swContent);
    zip.file("pwa-loader.js", loaderContent);
    zip.file("README.txt", readme);

    if (state.logoBlob) {
      zip.file("icon-192.png", state.logoBlob);
      zip.file("icon-512.png", state.logoBlob);
    }

    const blob = await zip.generateAsync({ type: "blob" });
    const dlUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = dlUrl;
    a.download = `${(shortName || 'web2apk').replace(/\s+/g, '-').toLowerCase()}-pwa.zip`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(dlUrl), 4000);
  }

  /* ============================================================
     10. Paywall Kkiapay
     ============================================================ */
  const paywall = document.getElementById('paywall');
  const payBtn = document.getElementById('payBtn');
  const paywallClose = document.getElementById('paywallClose');
  let pendingGeneration = false;

  function openPaywall(){
    updatePaywallPrice();
    paywall.hidden = false;
  }
  function closePaywall(){
    paywall.hidden = true;
    pendingGeneration = false;
  }
  paywallClose.addEventListener('click', closePaywall);
  paywall.addEventListener('click', (e) => { if (e.target === paywall) closePaywall(); });

  payBtn.addEventListener('click', () => {
    if (typeof openKkiapayWidget !== 'function') {
      showToast(t('err_payment'), 'error');
      return;
    }
    pendingGeneration = true;
    openKkiapayWidget({
      amount: PRICE_XOF,
      key: KKIAPAY_PUBLIC_KEY,
      api_key: KKIAPAY_PUBLIC_KEY,
      sandbox: false,
      position: "center",
      data: JSON.stringify({ product: "web2apk-generation" })
    });
  });

  // Le SDK Kkiapay expose addSuccessListener / addFailedListener une fois k.js chargé.
  function wireKkiapayListeners(){
    if (typeof addSuccessListener === 'function') {
      addSuccessListener(async (response) => {
        const success = response && (response.status === "SUCCESS" || response.transactionId || response.transaction_id);
        if (success && pendingGeneration) {
          state.paymentUnlocked = true;
          closePaywall();
          showToast(t('toast_payment_success'), 'success');
          await finalizeGeneration();
        } else if (pendingGeneration) {
          showToast(t('err_payment'), 'error');
        }
      });
    }
    if (typeof addFailedListener === 'function') {
      addFailedListener(() => {
        if (pendingGeneration) {
          showToast(t('err_payment'), 'error');
          pendingGeneration = false;
        }
      });
    }
  }
  // k.js peut se charger de façon asynchrone : on tente immédiatement puis on réessaie.
  wireKkiapayListeners();
  window.addEventListener('load', wireKkiapayListeners);

  /* ============================================================
     11. Soumission du formulaire
     ============================================================ */
  const genForm = document.getElementById('genForm');
  const generateBtn = document.getElementById('generateBtn');
  const formError = document.getElementById('formError');

  function validateForm(){
    const url = document.getElementById('siteUrl').value.trim();
    const appName = document.getElementById('appName').value.trim();
    const shortName = document.getElementById('shortName').value.trim();

    if (!url || !appName || !shortName) {
      return t('err_fields');
    }
    if (!isValidUrl(url)) {
      return t('err_url');
    }
    return null;
  }

  async function finalizeGeneration(){
    generateBtn.disabled = true;
    try {
      await buildAndDownloadZip();
      incrementGenerationCount();
      state.paymentUnlocked = false;
      updateQuotaPill();
      updateTicket();
      showToast(t('toast_success'), 'success');
    } catch (err) {
      console.error(err);
      showToast(t('err_zip'), 'error');
    } finally {
      generateBtn.disabled = false;
    }
  }

  genForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    formError.textContent = '';

    const error = validateForm();
    if (error) {
      formError.textContent = error;
      return;
    }

    const remaining = getRemainingFree();
    if (remaining <= 0 && !state.paymentUnlocked) {
      openPaywall();
      return;
    }

    await finalizeGeneration();
  });

  ['siteUrl','appName','shortName'].forEach(id => {
    document.getElementById(id).addEventListener('input', updateTicket);
  });

  /* ============================================================
     12. Contrôles globaux (langue / thème / devise)
     ============================================================ */
  document.getElementById('langSelect').addEventListener('change', (e) => {
    state.lang = e.target.value;
    localStorage.setItem(LS_KEYS.lang, state.lang);
    applyLanguage();
  });

  document.getElementById('themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem(LS_KEYS.theme, state.theme);
    applyTheme();
  });

  document.getElementById('currencySelect').addEventListener('change', (e) => {
    state.currency = e.target.value;
    localStorage.setItem(LS_KEYS.currency, state.currency);
    updatePaywallPrice();
    updateTicket();
  });

  /* ============================================================
     13. Initialisation
     ============================================================ */
  document.getElementById('currencySelect').value = state.currency;
  applyTheme();
  applyLanguage();
  updateQuotaPill();
  updateTicket();
})();
