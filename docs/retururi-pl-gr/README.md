# Retururi PL și GR: confirmare WhatsApp și motivele retururilor

Perioada datelor: 12 septembrie – 10 decembrie 2026 (Shopify Analytics / Admin API, citite pe 10.12.2026).
Starea: **nimic nu e pornit**. Totul de mai jos așteaptă aprobare (motive mai jos).

## (c) Retururile din PL și GR, pe categorii și produse

Cifrele confirmă documentul de bază: PL 103.118,75 RON retururi la 629.689,44 RON vânzări brute (16,4%),
GR 48.630,53 RON la 360.069,21 RON (13,5%); împreună 151.749,28 RON.

### Concluzia principală: „retururile” din PL și GR sunt aproape toate anulări, nu colete trimise înapoi

Shopify Analytics înregistrează o comandă anulată ca „retur” în ziua anulării. Comparația:

| | „Retururi” în Analytics | Comenzi anulate (valoare totală) | Anulări / total comenzi |
|---|---:|---:|---:|
| Polonia | 103.119 RON | 101.947 RON (84 comenzi) | 84 / 1.080 ≈ 7,8% |
| Grecia | 48.631 RON | 47.896 RON (84 comenzi) | 84 / 771 ≈ 10,9% |
| (reper) RO / HU / BG | — | — | ≈ 5,6% / 4,7% / 5,0% |

Toate cele 168 de anulări din PL și GR sunt neexpediate (fără livrare), 163 cu plata anulată (voided).
Sumele nu se potrivesc la leu (valoarea anulării include livrarea; datele vin din surse diferite),
dar ordinul de mărime arată că rata de 16,4% / 13,5% e în cea mai mare parte comenzi care n-au plecat.
În tot magazinul, în 90 de zile, 0 comenzi au un retur înregistrat (`return_status:returned` = 0) și doar
89 au rambursări (49 integral, 40 parțial). Deci problema din PL și GR e, înainte de toate, de **anulare
înainte de expediere**, nu de produse trimise înapoi.

Anulările din PL și GR, pe metoda de plată:

| | Ramburs | Transfer bancar | Card (Viva / Netopia) |
|---|---|---|---|
| Polonia (84) | 44 · 71.934 RON | 37 · 27.696 RON | 3 · 2.318 RON |
| Grecia (84) | 32 · 12.021 RON | 50 · 34.794 RON | 2 · 1.081 RON |

- **PL:** din cele 71.934 RON ramburs anulat, 42.633 RON sunt două comenzi BLOSSOM Supremo de câte
  21.316,49 RON, cel mai probabil dublură (aceeași comandă plasată de două ori). Fără ele, PL ar avea
  ≈ 59.300 RON anulați în 82 de comenzi.
- **GR:** transferul bancar neplătit e cauza nr. 1 (50 din 84 de anulări, 34.794 RON). Confirmarea
  WhatsApp a rambursului ajută doar la cele 32 de ramburs; pentru transfer, mesajul automat după 24 de
  ore (din documentul de bază) e mai important.
- 4 comenzi plătite cu cardul (2 PL, 2 GR, Viva.com) sunt anulate dar apar încă „Paid” — de verificat
  de echipă că banii au fost returnați clienților.

Tabelele de mai jos (pe categorii și produse) folosesc tot „returns” din Analytics, deci amestecă
anulările cu puținele rambursări reale.

### Pe categorii (tipul produsului)

| PL — categorie | Vânzări brute | Retururi | % | Buc. returnate |
|---|---:|---:|---:|---:|
| Candelabre Cristal | 202.801 | 59.267 | 29,2% | 31 |
| Lustre LED cu Telecomandă | 233.001 | 15.488 | 6,6% | 49 |
| Candelabre Moderne | 11.153 | 5.176 | 46,4% | 5 |
| fără tip (taxe/livrare) | 923 | 3.584 | — | 0 |
| Oglinzi LED | 35.611 | 2.657 | 7,5% | 5 |
| Lustre LED + Lustra LED (tip duplicat) | 19.598 | 4.359 | 22,2% | 10 |
| Lustre Moderne | 31.296 | 2.155 | 6,9% | 5 |
| Lustre LED Cristal | 27.076 | 1.809 | 6,7% | 4 |
| restul categoriilor | — | 8.624 | — | — |

| GR — categorie | Vânzări brute | Retururi | % | Buc. returnate |
|---|---:|---:|---:|---:|
| Lustre LED cu Telecomandă | 150.989 | 18.994 | 12,6% | 62 |
| Candelabre Cristal | 47.959 | 6.925 | 14,4% | 14 |
| Oglinzi LED | 27.412 | 4.818 | 17,6% | 8 |
| Lustre Moderne | 22.954 | 3.502 | 15,3% | 13 |
| Lustre LED Cristal | 12.963 | 3.174 | 24,5% | 8 |
| Veioze & Lampadare | 9.126 | 2.334 | 25,6% | 13 |
| Lustre LED + Lustra LED | 16.879 | 1.960 | 11,6% | 12 |
| Candelabre Clasice | 8.493 | 1.502 | 17,7% | 3 |
| Aplice de Interior | 12.866 | 1.459 | 11,3% | 13 |
| restul categoriilor | — | 3.962 | — | — |

### Pe produse (cele mai mari sume returnate)

**Polonia** — un singur produs face 41% din retururi:

| Produs | Vânzări brute | Retururi | Buc. |
|---|---:|---:|---:|
| Candelabru Cristal BLOSSOM Supremo 48xE14, Ø150 cm | 42.633 | 42.633 | 2 din 2 |
| Candelabru Cristal LED Nomiki Auriu | 3.471 | 3.471 | 1 din 1 |
| Candelabru Cristal LED IMPERIALE 70W, Ø50, H200 | 3.215 | 3.215 | 1 din 1 |
| Lustră LED LYRA 220W, 4 cercuri | 2.027 | 2.027 | 3 din 3 |
| Candelabru Cristal MURANO Magno 7xE14, Ø60 | 3.800 | 1.897 | 1 din 2 |
| Candelabru Cristal MILLE 13xG9, Ø60 × H180 | 3.498 | 1.752 | 1 din 2 |
| Lustră LED LV911 6W, Ø40 | 3.412 | 1.705 | 4 din 8 |
| Lustră LED NARSAQ 222W | 4.795 | 1.605 | 1 din 3 |
| Candelabru Cristal VERSAILLES Magno 8xE14, Ø60 | 2.674 | 1.531 | 4 din 7 |
| Candelabru Cristal WINDSOR Regalis 10xE14 | 2.455 | 1.228 | 1 din 2 |
| Candelabru Cristal CHAMBORD Eleganza 8xE14, Ø48 | 1.529 | 1.148 | 3 din 4 |
| Candelabru Cristal VERSAILLES Nobile 5xE14, Ø40 | 1.035 | 1.035 | 4 din 4 |

Cele 2 bucăți BLOSSOM sunt două comenzi ramburs anulate, neexpediate, de câte 21.316,49 RON
(cel mai probabil comandă dublă). Fără ele, „retururile” din PL ar fi 60.486 RON din 587.056 RON (10,3%).

**Grecia** — retururile sunt răspândite, fără un produs dominant:

| Produs | Vânzări brute | Retururi | Buc. |
|---|---:|---:|---:|
| Oglindă LED Vérité Royale Gold MotionGlow 100x80 | 2.330 | 2.330 | 2 din 2 |
| Candelabru Cristal REINA Regalis 8xE14, Ø80 | 2.308 | 2.308 | 2 din 2 |
| Lustră LED SAKURA 62W, 5 petale | 2.429 | 2.051 | 6 din 8 |
| Lustră LED cu cristal VERTUS 18W, Ø29 | 2.203 | 1.465 | 4 din 6 |
| Veioză VZ213WH | 1.568 | 1.411 | 9 din 10 |
| Lustră LED KARINA 65W | 4.065 | 1.293 | 2 din 7 |
| Lustră LED ZOE 60W, 3 pătrate | 8.891 | 1.074 | 6 din 48 |
| Lustră LED NIVALIS 126W | 994 | 994 | 1 din 1 |
| Candelabru Cristal PSE Regalis 8xE14, Ø76 | 3.395 | 849 | 1 din 4 |
| Candelabru Cristal VECTORIA Eleganza 8xE14, Ø48 | 786 | 786 | 1 din 1 |
| Lustră LV210/3L, 3xE27 | 1.084 | 772 | 5 din 7 |

Semnale: veioza VZ213WH (9 din 10 returnate) și SAKURA (6 din 8) arată a problemă de produs
(defect sau „arată altfel”), nu de mărime — de verificat fizic 2–3 bucăți returnate.

## (a) Confirmarea comenzilor ramburs pe WhatsApp (PL și GR)

### De ce nu e pornită

1. **N-am acces la WATI.** WATI e instalat în Shopify („WATI: Whatsapp Chat”), dar sesiunea nu are
   conexiune la contul WATI (nici API, nici panou). Nu am ocolit.
2. **Șabloanele trebuie aprobate de Meta** (categoria „Utility”) înainte de prima trimitere.
3. **Cost nou:** fiecare conversație „utility” inițiată de magazin se plătește la Meta, prin WATI,
   pe tariful țării destinatarului (Polonia, Grecia). Tariful exact se vede în WATI › Billing.
4. **Automatizarea e la nivel de magazin.** Fie regula din aplicația WATI, fie un task în Mechanic
   rulează pe toate comenzile; filtrul pe țară o limitează la PL/GR, dar instalarea ei e o schimbare
   la nivel de magazin → aprobare separată (regula 3).

### Problema găsită: produsele din comenzi au titlul în română

Și comenzile din PL/GR au în Shopify titlul românesc al produsului (ex. „Lustra LED cu telecomanda ELLA
120W…”). Dacă WATI trimite variabila standard „product name”, clientul polonez/grec primește româna.
Traducerile există (pl și el sunt publicate; ex. ELLA: „Żyrandol LED z pilotem ELLA 120W…”,
„Πολυέλαιος LED με τηλεχειριστήριο ELLA 120W…”), dar traducerea poloneză nu păstrează dimensiunea.
De aceea recomand trimiterea printr-un task Mechanic (deja instalat), care ia titlul tradus și
dimensiunea din titlul românesc: `mechanic-task-confirmare-ramburs-pl-gr.liquid`.

### Șabloanele (de creat în WATI › Template Messages, categoria Utility)

Variabile: `{{name}}`, `{{order}}`, `{{product}}`, `{{size}}`, `{{total}}`, `{{address}}`.

**`cod_confirmare_pl`** — limba: polish

> Dzień dobry {{name}}! Dziękujemy za zamówienie {{order}} w Alessandro Design.
> Przed wysyłką prosimy o potwierdzenie:
> • Produkt: {{product}}
> • Wymiary: {{size}}
> • Do zapłaty przy odbiorze: {{total}}
> • Adres dostawy: {{address}}
> Czy wszystko się zgadza? Wyślemy paczkę zaraz po potwierdzeniu.

Butoane (quick reply): **Potwierdzam** · **Chcę coś zmienić** · **Anuluj zamówienie**

**`cod_confirmare_gr`** — limba: greek

> Γεια σας {{name}}! Ευχαριστούμε για την παραγγελία {{order}} από την Alessandro Design.
> Πριν την αποστολή, παρακαλούμε επιβεβαιώστε:
> • Προϊόν: {{product}}
> • Διαστάσεις: {{size}}
> • Πληρωμή με αντικαταβολή: {{total}}
> • Διεύθυνση παράδοσης: {{address}}
> Είναι όλα σωστά; Θα στείλουμε το δέμα αμέσως μετά την επιβεβαίωση.

Butoane: **Επιβεβαιώνω** · **Θέλω αλλαγή** · **Ακύρωση παραγγελίας**

Exemple de valori pentru aprobarea Meta: name „Anna” / „Μαρία”, order „#123456”, product „1 × Żyrandol LED z pilotem ELLA 120W” / „1 × Πολυέλαιος LED με τηλεχειριστήριο ELLA 120W”,
size „80x60x16 cm (L×l×H)”, total „459.00 PLN” / „99.90 EUR”, address „ul. Przykładowa 1, 00-001 Warszawa” / „Οδός Παράδειγμα 1, 10431 Αθήνα”.

### Răspunsurile automate (WATI › Chatbots, câte unul pe limbă)

| Buton | PL | GR | Acțiune internă |
|---|---|---|---|
| Confirm | „Dziękujemy! Paczka wyjdzie w ciągu 24 h.” | „Ευχαριστούμε! Το δέμα θα σταλεί εντός 24 ωρών.” | etichetă `WA-confirmat` |
| Schimbare | „Napisz, co mamy zmienić (adres, model, rozmiar) — odpowiemy dziś.” | „Γράψτε μας τι να αλλάξουμε (διεύθυνση, μοντέλο, μέγεθος) — θα απαντήσουμε σήμερα.” | se alocă operatorului; comanda nu pleacă |
| Anulare | „Rozumiemy. Napisz krótko dlaczego — to nam pomoże.” | „Κατανοούμε. Πείτε μας σύντομα γιατί — μας βοηθά.” | anulare cu motiv (lista de mai jos), etichetă `WA-anulat` |

### Regula de expediere

- Comenzile ramburs PL/GR pleacă doar cu eticheta `WA-confirmat`.
- Fără răspuns după 12 ore: o reamintire (tot șablonul, o singură dată).
- Fără răspuns după 24 de ore: comanda intră pe lista de sunat (eticheta `WA-de-sunat`); dacă nici la
  telefon nu răspunde, se expediază doar dacă valoarea e sub un prag stabilit de echipă.
- BG, RO și HU nu primesc nimic (nu fac parte din test). BG rămâne grup de comparație pentru retururi.

### Cum măsurăm

Rata de retur și de anulare în PL și GR, lunar, față de BG (fără confirmare) și față de perioada
12.09–10.12.2026 (PL 16,4%, GR 13,5%). Ținta din documentul de bază: sub 11% / 9%.

### Pașii de pornire, după aprobare

1. WATI › Template Messages: creez cele 2 șabloane, le trimit la aprobare (de obicei câteva ore – 1 zi).
2. WATI › API Docs: copiez endpoint-ul și tokenul în opțiunile taskului din Mechanic (nu în cod).
3. Mechanic: import task-ul, îl testez pe o comandă de test PL și una GR (telefon intern), verific că
   o comandă RO/HU/BG nu declanșează nimic.
4. WATI › Chatbots: cele 3 răspunsuri pe fiecare limbă.
5. Depozitul / Baselinker: filtrul „nu expedia PL/GR ramburs fără `WA-confirmat`”.

## (b) Motivele de retur și de anulare

### Lista

| Cod intern | Motiv (RO) | Când se folosește | În Shopify — anulare | În Shopify — retur |
|---|---|---|---|---|
| REFUZ | Refuzat la livrare | Colet ramburs refuzat sau neridicat | `cancelReason: DECLINED` + etichetă `motiv-refuz` | — |
| MARIME | Mărime nepotrivită | Prea mare / prea mic pentru cameră | `CUSTOMER` + `motiv-marime` | „Too big” / „Too small” |
| ARATA_ALTFEL | Arată altfel decât în poze | Culoare, finisaj, aspect | `CUSTOMER` + `motiv-arata-altfel` | „Item not as described” / „Color” / „Style” |
| DEFECT | Defect sau deteriorat | Spart în transport, nu funcționează | `CUSTOMER` + `motiv-defect` | „Damaged or defective” |
| DUBLA | Comandă dublă | Același client a comandat de două ori | `OTHER` + `motiv-dubla` | — |
| RAZGANDIT | S-a răzgândit | Fără alt motiv | `CUSTOMER` + `motiv-razgandit` | „Changed my mind” |
| GRESIT | Produs greșit trimis | Eroare de depozit | `STAFF` + `motiv-gresit` | „Received the wrong item” |
| STOC | Lipsă stoc | Nu putem livra | `INVENTORY` | — |
| NEPLATIT | Transfer bancar neplătit | Bank Deposit neplătit | `OTHER` + `motiv-neplatit` | — |

Motivele de retur există deja în Shopify (Settings › Returns: „Too big”, „Too small”,
„Item not as described”, „Damaged or defective”, „Changed my mind”, „Received the wrong item”, „Color”,
„Style”, „Other”). Motivele de anulare din Shopify sunt doar 6 (Customer, Declined, Fraud, Inventory,
Staff, Other), de aceea eticheta `motiv-…` dă detaliul.

### Cum se înregistrează

**Retur (produs trimis înapoi):** în comandă › **Return** (nu „Refund” direct) › bifezi produsul ›
alegi motivul din listă › la primirea coletului **Restock** și apoi **Refund**. Așa rata de retur pe
motiv apare în Analytics › Reports (raportul de retururi pe motiv) și se poate filtra pe țară.
Azi se face „Refund” direct, de aceea nu există niciun motiv.

**Anulare:** comandă › More actions › **Cancel order** › Reason (din tabel) › în câmpul „Staff note”
codul intern › apoi eticheta `motiv-…`. La colet refuzat după expediere: tot anulare cu `DECLINED` +
`motiv-refuz` (+ restock la primirea coletului înapoi).

**Obligatoriu de la 1 ianuarie:** nicio anulare cu „Other” fără etichetă `motiv-…`. Verificare
săptămânală: căutarea `status:cancelled -tag:motiv-*` în Comenzi trebuie să dea 0 rezultate.

Notă: regula e pentru echipa de procesare și se aplică tuturor țărilor (motivele nu schimbă nimic din ce
vede clientul), dar fiindcă e un proces la nivel de magazin, se aprobă înainte.
