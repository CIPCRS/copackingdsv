# PV Copacking – ghid de instalare

Aplicație pentru procesul verbal de constatare la produsul final de copacking: alegi produsul final, scrii cantitatea, se încarcă rețeta, completezi loturile pe articole și iese procesul verbal + anexa cu loturi.

## Ce e în pachet

| Fișier | Rol |
|---|---|
| `index.html` | aplicația |
| `config.js` | setările de conectare (aici lipești configul Firebase) |
| `nomenclator.js` | nomenclatorul MDLZ (5.170 articole, din Nomenclator_MDLZ.xls) |
| `logo.png` | sigla din antetul procesului verbal |
| `firestore.rules` | regulile de securitate pentru Firestore (se lipesc în Firebase, nu se urcă pe GitHub) |

## Probă rapidă, fără instalare

Deschide `index.html` cu dublu-click (Chrome / Edge). Cât timp `config.js` are `firebase: null`, aplicația merge în **mod local**: datele rămân doar în browserul acelui calculator. Intri cu `admin` / `1234`.

## Instalare online (GitHub Pages + Firebase)

### 1. Firebase
1. [console.firebase.google.com](https://console.firebase.google.com) → **Add project** → nume, de exemplu `pv-copacking` (fără Google Analytics).
2. **Build → Authentication → Get started → Sign-in method → Email/Password → Enable**.
3. **Build → Firestore Database → Create database** → locație `europe-west` → **Production mode**.
4. În Firestore → tabul **Rules** → șterge tot, lipește conținutul din `firestore.rules` → **Publish**.
5. **Project settings (rotița) → Your apps → Web (`</>`)** → înregistrează aplicația → copiază obiectul `firebaseConfig`.
6. Deschide `config.js` și înlocuiește `firebase: null` cu `firebase: { ...ce ai copiat... }`.

### 2. GitHub Pages
1. Repo nou, de exemplu `CIPCRS/pv-copacking` (public).
2. Urcă `index.html`, `config.js`, `nomenclator.js`, `logo.png` (verifică să fie repo-ul corect).
3. **Settings → Pages → Branch: main / root → Save**. Adresa va fi `https://cipcrs.github.io/pv-copacking/`.
4. În Firebase → **Authentication → Settings → Authorized domains → Add domain** → `cipcrs.github.io`.

### 3. Prima pornire
1. Deschide adresa și intră cu **admin / 1234**. La prima intrare aplicația creează singură contul de admin, setările și rețeta Milka 300 g display (4324892). Fă pasul acesta imediat după publicarea regulilor.
2. **Schimbă PIN** (sus, dreapta) – `1234` e doar PIN-ul de pornire.
3. **Utilizatori → Modifică** pe admin: pune-ți numele și prenumele (apare la „Recepție efectuată de”).
4. **Setări → Următorul număr de PV** (de exemplu 372, dacă ultimul pe hârtie a fost 371).
5. **Utilizatori → Utilizator nou** pentru fiecare coleg (utilizator, nume și prenume, PIN de 4–8 cifre, rol).

## Cum se folosește

- **PV nou**: produs final → cantitate → se încarcă rețeta cu cantitățile calculate (bucăți și bax) → scrii sau scanezi lotul la fiecare articol (Enter trece la următorul) → lotul și data de expirare ale produsului final se scriu manual → **Salvează**. Numărul de PV se dă automat.
- **Mai multe loturi la același articol**: „+ alt lot” și scrii bucățile pe fiecare; un singur lot poate rămâne fără cantitate și primește restul.
- **Document**: pagina 1 este procesul verbal (un rând, produsul final), pagina 2 este Anexa 1 cu articolele și loturile. „Tipărește / PDF” deschide tipărirea browserului.
- **Istoric PV**: căutare după număr, SKU, lot, dată, utilizator; „Caută lotul în toată arhiva” găsește orice PV în care a intrat un lot; export CSV pentru Excel.
- **Corectează** (autorul sau adminul) păstrează numărul PV-ului. **Anulează** (doar admin) marchează PV-ul „ANULAT”; PV-urile nu se șterg.
- **Rețete** (admin): rețetă nouă, modificare, copiere, ștergere. Articolele se caută în nomenclator după SKU, EAN sau denumire; „Cere lot” se bifează pe fiecare linie. Schimbarea unei rețete nu modifică PV-urile deja emise.
- **Setări** (admin): număr PV, depozit, firma din antet, siglă, ambalaje în anexă, nomenclator nou (.xls/.xlsx din WMS).

## Roluri

| | Operator | Admin |
|---|---|---|
| Face PV-uri, vede istoricul și rețetele | da | da |
| Își corectează propriile PV-uri | da | da (toate) |
| Rețete, utilizatori, setări, nomenclator, anulare PV | nu | da |

Dacă un coleg își uită PIN-ul: **Utilizatori → Resetează PIN**.

## Limitele planului gratuit (Firebase Spark)

| Resursă | Limită gratuită | Consum estimat |
|---|---|---|
| Citiri Firestore | 50.000 / zi | ~150 la o deschidere a aplicației (rețete + ultimele 100 de PV-uri) |
| Scrieri Firestore | 20.000 / zi | 2 la fiecare PV salvat |
| Spațiu Firestore | 1 GB | ~4 KB / PV, adică peste 200.000 de PV-uri |
| GitHub Pages | 100 GB trafic / lună | sub 0,5 MB la o încărcare |

La 30 de deschideri și 20 de PV-uri pe zi se consumă în jur de 5.000 de citiri (10% din limită). Spre deosebire de aplicațiile cu scanare bucată cu bucată, aici nu se citește nimic din baza de date la fiecare lot scanat. Dacă limita zilnică de citiri ar fi totuși atinsă, aplicația nu pierde date, dar nu mai încarcă nimic până a doua zi (ora Pacificului).

## De știut

- Un PIN de 4 cifre e comod, dar slab pentru o adresă publică. Pentru admin folosește 6–8 cifre.
- Sesiunea ține cât e deschis tabul (`staySignedIn: false` în `config.js`), ca pe un calculator comun să nu rămână logat altcineva.
- Tipărirea folosește fontul Calibri dacă există pe calculator; altfel Arial.
