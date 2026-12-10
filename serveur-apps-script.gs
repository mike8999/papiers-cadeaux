// Serveur de données de « Papiers cadeaux » (So Caval) — version 1
// Les noms posés dans les cases sont partagés par toute l'équipe. Le cadenas (code) bloque toute modification.
// Mise à jour : coller ce fichier dans l'éditeur Apps Script, Enregistrer, puis
// Déployer > Gérer les déploiements > ✎ Modifier > Version : Nouvelle version > Déployer (l'adresse reste la même).
const P = PropertiesService.getScriptProperties();
const TAILLE = 8000;
const VERSION = 1;
const ESSAIS_MAX = 5, BLOCAGE_S = 600; // 5 codes faux → cadenas bloqué 10 min

function lire_() {
  const n = +(P.getProperty('n') || 0);
  if (!n) return null;
  let txt = '';
  for (let i = 0; i < n; i++) txt += P.getProperty('p' + i) || '';
  return JSON.parse(txt);
}
function ecrire_(obj) {
  const txt = JSON.stringify(obj), parts = {};
  let n = 0;
  for (let i = 0; i < txt.length; i += TAILLE) parts['p' + n++] = txt.slice(i, i + TAILLE);
  const ancien = +(P.getProperty('n') || 0);
  parts.n = String(n);
  P.setProperties(parts);
  for (let i = n; i < ancien; i++) P.deleteProperty('p' + i);
}
const etat_ = () => lire_() || { state: null, etag: null };
const nouvelEtag_ = () => Utilities.getUuid().slice(0, 8) + Date.now().toString(36);
const sortie_ = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);

function hash_(code) {
  let sel = P.getProperty('sel');
  if (!sel) { sel = nouvelEtag_(); P.setProperty('sel', sel); }
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, sel + String(code).trim())
    .map(b => ('0' + (b & 255).toString(16)).slice(-2)).join('');
}
function verifCode_(code) {
  if (!P.getProperty('codeHash')) return { code: 403, error: 'Aucun code défini : lance d’abord changerCode dans Apps Script.' };
  const C = CacheService.getScriptCache(), essais = +(C.get('essais') || 0);
  if (essais >= ESSAIS_MAX) return { code: 429, error: 'Trop de codes faux : réessaie dans 10 minutes.' };
  if (hash_(code) !== P.getProperty('codeHash')) { C.put('essais', String(essais + 1), BLOCAGE_S); return { code: 403, error: 'Code incorrect.' }; }
  C.remove('essais');
  return null;
}

function doGet() {
  return sortie_(Object.assign({ v: VERSION }, etat_()));
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const b = JSON.parse(e.postData.contents);
    const cur = etat_();

    // Cadenas : le code est vérifié ici, jamais dans la page
    if (b && b.action === 'lock') {
      if (!cur.state) return sortie_({ code: 400, error: 'Aucune donnée.' });
      const err = verifCode_(b.code); if (err) return sortie_(err);
      cur.state.locked = !!b.locked;
      cur.etag = nouvelEtag_();
      ecrire_(cur);
      return sortie_(cur);
    }

    if (!b || !b.state || !Array.isArray(b.state.days)) return sortie_({ code: 400, error: 'État invalide' });
    if (cur.state && cur.state.locked) return sortie_(Object.assign({ code: 423 }, cur)); // verrouillé
    if (cur.state && b.etag !== cur.etag) return sortie_(Object.assign({ code: 409 }, cur)); // modifié entre-temps
    b.state.locked = false; // seul le cadenas peut verrouiller
    const etag = nouvelEtag_();
    ecrire_({ state: b.state, etag });
    return sortie_({ etag });
  } finally { lock.releaseLock(); }
}

// Choisir le code du cadenas : remplacer 1234 par ton code (chiffres), ▶ Exécuter changerCode.
function changerCode() { P.setProperty('codeHash', hash_('1234')); Logger.log('Code enregistré.'); }

// Tout effacer (le tableau repart du modèle au prochain chargement de la page). Le code est gardé.
function effacerDonnees() { const n = +(P.getProperty('n') || 0); for (let i = 0; i < n; i++) P.deleteProperty('p' + i); P.deleteProperty('n'); Logger.log('Données effacées.'); }
