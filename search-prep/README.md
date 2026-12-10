# Căutarea pe site: coduri de model, sinonime, redirecturi

Status: **PREGĂTIT, NEAPLICAT.** Setările de căutare, etichetele produselor și tema sunt comune tuturor piețelor (RO, HU, PL, BG, GR), deci așteaptă aprobare.

## Date (Shopify Analytics, `search_queries`, 12.09–10.12.2026)

- 42.566 de căutări, dintre care 18.796 cu clic pe un rezultat (44,2%).
- Cuvinte generale cu clic slab: „lustra led” 1.323 (586 cu clic, 44%), „lustre led” 739 (327), „oglinda baie” 469 (206), „plafoniera” 421 (151, 36%), „candelabru” 396 (183), „aplica led” 361 (114, 32%), „oglinda led” 253 (87, 34%).
- Coduri de model fără niciun clic: „lb00c” 114, „bbsd19” 10, „pl100/27wh” 8, „ll648/300r” 7, „ll735” 7, „6008bk/b” 7, „llc135/2gd” 6, „e22s/60x80” 6 și încă ~30 de coduri cu 4–5 căutări. „bbsd17”: 33 de căutări, 3 cu clic. „ll360”: 1.
- Din codurile date ca exemplu, „lt100”, „lt5005”, „ac900” și „lc648wh” nu apar ca termen de căutare în această perioadă; „ll360” apare o dată.

## Cauza găsită

Toate codurile căutate (în afară de LC648WH, care nu există) **sunt produse în magazin**, iar SKU-ul conține codul, dar cu un prefix intern: `AT1CT-IM1P-HT2L-LT922GD`, `AT1CT-IM1P-RS1S-LB00C`, `AT1CT-IM1P-BR1D-BBSD19`. Clientul caută `lt922gd`, nu prefixul. Excepții de verificat pe site-ul live: LB00C, LLC135/2GD și CC900/600X1800 au codul chiar în titlu și tot au 0 clicuri. Nu am putut testa căutarea live (domeniul magazinului e blocat în rețeaua acestei sesiuni). Ipoteze: căutarea nu găsește tokenul, sau căutările vin din caseta de căutare Google (tema publică `SearchAction` în `alc-header.liquid`).

## Ce e pregătit

1. `etichete-coduri-model.csv`: 51 de produse (50 active, 1 arhivat) cu etichetele de adăugat: codul complet, codul fără „/”, cu „-”, și codul de bază (ex. `LL648/300R, LL648300R, LL648-300R, LL648`). Doar se adaugă etichete; nimic nu se șterge.
2. `generate_code_tags.py`: aceeași regulă pentru tot catalogul (7.183 de produse), pornind de la exportul standard de produse din Shopify. Rezultatul se importă cu Matrixify sau cu editorul în masă.
3. `sinonime-search-discovery.csv`: 31 de grupuri de sinonime (ro, hu, pl, bg, el) pentru aplicația Search & Discovery, inclusiv greșelile de scriere reale („plofoniere” 18, „menyezeti lámpa” 39, „kinkiety” 10). Rândurile marcate „de verificat” trebuie citite de un vorbitor nativ.
4. Redirecturi pentru cuvintele generale: `snippets/search-redirect.liquid` + o linie în `sections/main-search.liquid`. Doar fraza exactă trimite la colecție, iar URL-ul ține prefixul de limbă și handle-ul tradus. Un redirect din Admin (Navigation > URL redirects) **nu merge**: Shopify aplică redirecturile doar pe adrese care dau 404, iar /search nu dă 404.

| Fraza (exemple) | Colecție |
|---|---|
| lustra led, lustre led · led csillár · żyrandol led · led полилей · πολυέλαιος led | `lustre-led` (1.681 produse) |
| lustra, lustre · csillár · żyrandol · полилей · πολυέλαιος | `lustre-cu-bec` (2.669) |
| oglinda baie, oglinda led · led tükör · lustro łazienkowe · огледало за баня · καθρέφτης μπάνιου | `oglinzi-led` (361) |
| plafoniera, plafoniere · mennyezeti lámpa · plafon · плафон · πλαφονιέρα | `plafoniere-led-1` (386) |
| candelabru, candelabre | `candelabre` (977) |
| candelabru cristal · kristály csillár · żyrandol kryształowy | `candelabre-cristal` (797) |
| aplica, aplica led · fali lámpa · kinkiet · аплик · φωτιστικά τοίχου | `aplice` (765) |
| pendul · пендел · κρεμαστό φωτιστικό | `pendule` (122) |
| lustra led cu telecomanda | `lustre-led-cu-telecomanda` (928) |

## Pași de aplicare (după aprobare)

1. Etichete: import CSV (doar adăugare). Ca să poată fi refăcut: înainte de import, export de produse cu coloana Tags (asta e valoarea veche).
2. Sinonime: Search & Discovery > Synonyms. Valoarea veche: lista de sinonime existentă (exportată/notată înainte).
3. Tema: duplicat nepublicat al temei live, cu commit-ul de pe acest branch, test pe preview cu `?noredirect=1` și fără, în fiecare limbă. Apoi publicare de către proprietar.
4. Filtre: de verificat în Search & Discovery > Filters că pe colecțiile de mai sus sunt active filtrele pentru cameră, diametru, putere și culoare.
5. Măsurare: procentul de căutări cu clic (acum 44,2%) și vizitele cu `from_search=` pe colecții, la 2 și la 4 săptămâni.
