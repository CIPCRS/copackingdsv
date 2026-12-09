// ============================================================
//  PV Copacking - configurare (proiect Firebase: copackingdsv)
// ============================================================
window.PV_CONFIG = {
  firebase: {
    apiKey: "AIzaSyBSjiGI9GRmho-nX_v82Ju5-d5VhSg_r1g",
    authDomain: "copackingdsv.firebaseapp.com",
    projectId: "copackingdsv",
    storageBucket: "copackingdsv.firebasestorage.app",
    messagingSenderId: "132691854075",
    appId: "1:132691854075:web:4fd831a6907b5eaf28665e"
  },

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
