# Mărime: poze la scară + tabel de dimensiuni — pentru APROBARE

Nimic din acest folder nu a fost încărcat în Shopify și nicio dată de produs nu a fost modificată (datele produselor sunt comune RO/HU/BG/GR/PL). Tema live nu a fost atinsă. Reclamele RO nu au fost atinse.

Selecție: cele mai vândute 13 candelabre (tipurile „Candelabre Cristal” / „Candelabre Moderne”) + 7 lustre LED mari (≥ 60 cm), după vânzări 12.09–10.12.2026 (cifrele sunt doar pe pagina de aprobare privată).

## Fișiere
- `out/overlay/<rang>-<id>.png` – strat transparent 1200×1200 cu cotele (se pune peste poza principală de designer)
- `out/table/<rang>-<id>.png` – card „Dimensiuni” (imagine de galerie / pentru reclame BG/GR/PL)
- `make_images.py compose <folder_poze>` – compune automat poza finală: detectează marginile produsului pe fundal alb și trage cotele exact pe produs (lanțul e exclus din înălțimea corpului). Nu a putut rula aici: cdn.shopify.com e blocat în rețeaua sesiunii.
- `../snippets/alc-size-guide.liquid` – tabel de dimensiuni pe pagina de produs (nerandat; se aplică doar pe o copie nepublicată a temei după aprobare)

## Produse

| # | Produs | Dimensiuni folosite | Sursa | Stare |
|---|---|---|---|---|
| 1 | VERSAILLES Petito 3xE14 Auriu/Negru (`9760217989387`) | Ø30, H 28, lanț 63, max 91 cm | titlu (Ø30) + descriere (corp 30×28 cm, lanț 63 cm) | OK – gata de aprobare |
| 2 | Fiamma 6xE14 Auriu (`10192596009227`) | Ø45 cm | titlu + descriere + metafield dimensiune_cm (Ø45) | Doar diametru – lipsește înălțimea |
| 3 | MARTINEZ Linear Luxe 4xE14 Auriu (`9760425935115`) | Ø35 cm | titlu + descriere + dimensiune_cm (Ø35) | DATE CONTRADICTORII – de verificat înainte – Varianta Crom are în descriere „structură pătrată 25x25x20 cm”, iar codul foto e 6016-250 (posibil 25 cm). De confirmat Ø35 vs 25 cm. |
| 4 | VERSAILLES Eleganza 8xE14 Negru/Auriu (`9757626564875`) | Ø50, H 38, lanț 35, max 73 cm | titlu + descriere (Ø50 × 38 cm, lanț 35, max 73) | OK – gata de aprobare |
| 5 | BLOIS Petito 3xE14 Negru (`9760511459595`) | Ø30, max 77 cm | titlu + descriere (Ø30, înălțime totală max 77 cu lanț) | Diametru + înălțime max – lipsește înălțimea corpului |
| 6 | REGALITE Petito 3xE14 Auriu (`10173536239883`) | Ø26 cm | titlu + dimensiune_cm (Ø26) | Doar diametru – lipsește înălțimea – Handle-ul URL conține „diametru-25cm”, titlul spune 26 cm. |
| 7 | VERSAILLES Regalis 10xE14 Auriu (78 cm) (`10257255268619`) | L 78, l 28, H 32, lanț 35, max 67 cm | descriere (L78 × l28 × H32 cm, lanț 35 cm) | OK – gata de aprobare |
| 8 | VERSAILLES Regalis 10xE14 Auriu/Negru (75 cm) (`9759915311371`) | L 75, l 30, H 33, max 68 cm | titlu (L75 × l30, înălțime reglabilă 33–68 cm) | OK – gata de aprobare |
| 9 | VERSAILLES Petito 3xE14 Auriu/Alb (`9760729497867`) | Ø30 cm | titlu + dimensiune_cm (Ø30) | Doar diametru – lipsește înălțimea – Probabil identic cu varianta Negru (corp 28 cm, lanț 63 cm), dar descrierea nu o spune. |
| 10 | WINDSOR Petito 3xE14 Crom (`9760554549515`) | Ø29, max 73 cm | titlu + descriere (Ø29, înălțime ajustabilă până la 73 cm) | Diametru + înălțime max – lipsește înălțimea corpului |
| 11 | MARTINEZ Linear Luxe 4xE14 Crom (`9760398573835`) | Ø35 cm | titlu + dimensiune_cm spun Ø35; descrierea spune 25×25×20 cm | DATE CONTRADICTORII – de verificat înainte – Titlu Ø35 vs descriere „structură pătrată 25x25x20 cm”. |
| 12 | WALTZ Rhapsody 9xG9 Auriu (`9760866533643`) | Ø80 cm | titlu + descriere (Ø80) | Doar diametru – lipsește înălțimea |
| 13 | Braylen 8xE14 Auriu (`9760368722187`) | Ø60 cm | titlu + descriere (Ø60) | Doar diametru – lipsește înălțimea |
| 14 | ZOE 138W 8 Pătrate Alb (`9757504602379`) | L 60, l 60, H 8 cm | metafield-uri lungime/lățime/înălțime (60×60×8) | DATE CONTRADICTORII – de verificat înainte – dimensiune_cm = 40; câmpul „descriere” spune 200W și diametru 85 cm (alt produs?). |
| 15 | BETTY 127W 8 Cercuri Alb (`9757486514443`) | L 97, l 75, H 12 cm | metafield-uri 97×75×12 + dimensiune_cm 97 | OK – gata de aprobare – Câmpul „descriere” spune 264W / diametru 90 cm (învechit); de curățat. |
| 16 | ELLA 186W 8 Pătrate Negru (`9759841648907`) | — cm | dimensiune_cm 111 vs „descriere” 120 cm (și 154W) | BLOCAT – fără dimensiuni sigure, nu s-a generat imagine – Fără dimensiuni sigure: 111 vs 120 cm, putere 154W vs 186W în titlu. |
| 17 | BETTY 127W 8 Cercuri Negru (`9760414761227`) | L 97, l 75, H 12 cm | metafield-uri 97×75×12 + dimensiune_cm 97 | OK – gata de aprobare |
| 18 | ELLA 120W 6 Pătrate Negru (`9757881008395`) | L 80, l 60, H 16 cm | titlu (80×60×16 cm) | OK – gata de aprobare |
| 19 | ELLA 187W 8 Pătrate Alb (`9759841583371`) | — cm | dimensiune_cm 111 vs „descriere” 120 cm (și 154W) | BLOCAT – fără dimensiuni sigure, nu s-a generat imagine – La fel ca ELLA 186W Negru. |
| 20 | QUADRIS RGB 177W 6 Pătrate Negru (`9757797056779`) | L 90, l 70, H 12 cm | metafield-uri 90×70×12 (dimensiune_cm 91) | OK – gata de aprobare |

## Modificări exacte propuse pe date (NEAPLICATE – afectează toate piețele)

1. Definiții metafield noi (namespace `custom`, tip `number_integer`, unitate cm): `inaltime_corp_cm`, `lungime_lant_cm`, `inaltime_max_cm`; plus `forma_rotunda` (`boolean`).
2. Valori de scris (doar unde sursa e sigură):
   - `9760217989387` VERSAILLES Petito 3xE14 Auriu/Negru: inaltime_corp_cm=28, lungime_lant_cm=63, inaltime_max_cm=91, forma_rotunda=true
   - `10192596009227` Fiamma 6xE14 Auriu: forma_rotunda=true
   - `9757626564875` VERSAILLES Eleganza 8xE14 Negru/Auriu: inaltime_corp_cm=38, lungime_lant_cm=35, inaltime_max_cm=73, forma_rotunda=true
   - `9760511459595` BLOIS Petito 3xE14 Negru: inaltime_max_cm=77, forma_rotunda=true
   - `10173536239883` REGALITE Petito 3xE14 Auriu: forma_rotunda=true
   - `10257255268619` VERSAILLES Regalis 10xE14 Auriu (78 cm): inaltime_corp_cm=32, lungime_lant_cm=35, inaltime_max_cm=67, forma_rotunda=false
   - `9759915311371` VERSAILLES Regalis 10xE14 Auriu/Negru (75 cm): inaltime_corp_cm=33, inaltime_max_cm=68, forma_rotunda=false
   - `9760729497867` VERSAILLES Petito 3xE14 Auriu/Alb: forma_rotunda=true
   - `9760554549515` WINDSOR Petito 3xE14 Crom: inaltime_max_cm=73, forma_rotunda=true
   - `9760866533643` WALTZ Rhapsody 9xG9 Auriu: forma_rotunda=true
   - `9760368722187` Braylen 8xE14 Auriu: forma_rotunda=true
   - `9757486514443` BETTY 127W 8 Cercuri Alb: inaltime_corp_cm=12, forma_rotunda=false
   - `9760414761227` BETTY 127W 8 Cercuri Negru: inaltime_corp_cm=12, forma_rotunda=false
   - `9757881008395` ELLA 120W 6 Pătrate Negru: inaltime_corp_cm=16, forma_rotunda=false
   - `9757797056779` QUADRIS RGB 177W 6 Pătrate Negru: inaltime_corp_cm=12, forma_rotunda=false
3. Imagini: după compunere, poza „la scară” se adaugă ca **a doua** imagine în galerie (nu înlocuiește poza principală – nu resetează reclamele/catalogul RO, care folosesc imaginea principală).
4. Curățenie date (de verificat cu furnizorul, apoi corectat):
   - ZOE 138W Alb `9757504602379`: lungime/lățime 60×60, dimensiune_cm 40, „descriere” 200W / Ø85 cm → trei valori diferite.
   - BETTY 127W Alb `9757486514443`: câmpul „descriere” spune 264W / Ø90 cm, restul datelor 127W / 97×75 cm.
   - ELLA 186W Negru `9759841648907` și ELLA 187W Alb `9759841583371`: dimensiune_cm 111 vs „descriere” Ø120 cm și 154W.
   - MARTINEZ Linear Luxe Auriu `9760425935115` / Crom `9760398573835`: titlu Ø35 vs descriere „25x25x20 cm”.
   - REGALITE Petito `10173536239883`: titlu 26 cm, handle „diametru-25cm”.
   - Lipsesc înălțimile pentru: Fiamma, BLOIS Petito, REGALITE Petito, VERSAILLES Petito Auriu/Alb, WINDSOR Petito, WALTZ Rhapsody, Braylen (în imagine apare doar diametrul).

## Piețele BG/GR/PL
Cardurile din `out/table` pot fi adăugate ca variante noi de reclamă în conturile BG/GR/PL (fără editarea reclamelor existente). Textul e în română: pentru BG/GR/PL trebuie traduse etichetele („Dimensiuni”, „Diametru”, „Înălțime”, „lanț”) – scriptul are etichetele într-un singur loc.
