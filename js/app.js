/* Clé de Lecture – squelette (étape 1) */
const PRENOM = 'Binta';

// --- Voix (voix du navigateur pour l'instant ; on mettra de vrais audios plus tard)
function speak(text, rate = 0.85) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'fr-FR';
  u.rate = rate;
  const fr = speechSynthesis.getVoices().find(v => v.lang.startsWith('fr'));
  if (fr) u.voice = fr;
  speechSynthesis.speak(u);
}

// --- Écrans
const card = (go, cls, ico, title, text, say) => `
  <a class="card" href="#${go}" data-say="${say}">
    <div class="ico ${cls}">${ico}</div>
    <div class="txt"><strong>${title}</strong><span>${text}</span></div>
  </a>`;

const soon = (ico, title, say) => `
  <h1>${title}</h1>
  <div class="soon"><div class="big">${ico}</div>
    <p class="lead">On construit cet écran bientôt.</p></div>
  <button class="btn" data-say="${say}">🔊 Écouter</button>`;

const SCREENS = {
  accueil: () => `
    <h1>Bonjour ${PRENOM} !</h1>
    <button class="btn" data-say="Bonjour ${PRENOM} ! Aujourd’hui, on apprend un petit peu, pas à pas.">🔊 Écouter</button>
    <h2>Mon parcours</h2>
    ${card('ecrire','write','✏️','Écrire','Dessine les lettres au doigt','Écrire. Dessine les lettres au doigt.')}
    ${card('lire','read','📖','Lire','Boulangerie, métro, rendez-vous','Lire. Les mots de tous les jours.')}
    ${card('parler','talk','🗣️','Parler','Dis bonjour, demande ton chemin','Parler. Dis bonjour, demande ton chemin.')}
    ${card('compter','count','💶','Chiffres et argent','Pièces, prix, numéro d’urgence','Chiffres et argent.')}
    <h2>Mots utiles du jour</h2>
    <div class="words">
      <button class="word" data-say="Bonjour">Bonjour</button>
      <button class="word" data-say="Merci">Merci</button>
      <button class="word" data-say="Docteur">Docteur</button>
      <button class="word" data-say="Ticket">Ticket</button>
    </div>`,
  ecrire:  () => soon('✏️','Écrire','Écrire. Bientôt.'),
  lire:    () => soon('📖','Lire','Lire. Bientôt.'),
  parler:  () => soon('🗣️','Parler','Parler. Bientôt.'),
  compter: () => soon('💶','Chiffres et argent','Chiffres et argent. Bientôt.'),
};

// --- Navigation simple par #
function render() {
  const route = location.hash.slice(1) || 'accueil';
  document.getElementById('screen').innerHTML = (SCREENS[route] || SCREENS.accueil)();
  document.querySelectorAll('.bottom a').forEach(a =>
    a.toggleAttribute('aria-current', a.dataset.nav === route) ||
    a.removeAttribute('aria-current'));
  document.querySelectorAll('.bottom a[aria-current]').forEach(a => a.setAttribute('aria-current','page'));
  window.scrollTo(0, 0);
}

// Un clic sur tout élément « data-say » lit le texte à voix haute
document.addEventListener('click', e => {
  const el = e.target.closest('[data-say]');
  if (el) speak(el.dataset.say);
});
window.addEventListener('hashchange', render);
render();
