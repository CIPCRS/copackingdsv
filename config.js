// ============================================================
//  PV Copacking - configurare
// ============================================================
//  firebase: null  -> MOD LOCAL: datele se tin doar in browserul
//                     acestui calculator (bun pentru proba).
//  firebase: {...} -> MOD ONLINE: date comune pe toate dispozitivele.
//                     Lipeste aici obiectul firebaseConfig din
//                     Firebase Console > Project settings > Your apps.
// ============================================================
window.PV_CONFIG = {
  firebase: null,
  /* exemplu:
  firebase: {
    apiKey: "AIza...",
    authDomain: "pv-copacking.firebaseapp.com",
    projectId: "pv-copacking",
    storageBucket: "pv-copacking.firebasestorage.app",
    messagingSenderId: "000000000000",
    appId: "1:000000000000:web:xxxxxxxxxxxxxxxx"
  },
  */

  // Domeniul intern folosit pentru conturi (utilizator@domeniu). Nu trebuie sa existe ca adresa reala.
  loginDomain: "pv-copacking.app",

  // PIN-ul cu care se creeaza contul "admin" la prima pornire.
  adminPin: "1234",

  // Sigla din antetul procesului verbal (fisier din acelasi folder). "" = se scrie numele firmei ca text.
  logo: "logo.png",

  // false = utilizatorul ramane logat doar cat e deschis tabul (recomandat pe dispozitive comune).
  // true  = ramane logat pe dispozitiv pana apasa "Iesire".
  staySignedIn: false
};
