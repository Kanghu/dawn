# Test A/B: pagina de produs pe mobil (pregătit 11.12.2026, pornire în ianuarie 2027, după aprobare)

**Nimic din ce e aici nu e live.** Variantele sunt pe tema nepublicată
„PDP mobil A/B – ianuarie 2027 (NEPUBLICAT)” (`gid://shopify/OnlineStoreTheme/182937190667`),
o copie făcută pe 11.12.2026 din tema live `dawn/aless` (`…/158031413515`). Tema live nu a fost atinsă.

## Ce conține copia

| Fișier (în copie) | Schimbare |
|---|---|
| `snippets/alc-pdp-ab.liquid` | fișier nou, toate cele 4 variante (este și în acest branch) |
| `sections/main-product.liquid` | 4 inserări: render `rating` după titlu, `trust` după preț, `styles` + `sticky` la finalul secțiunii, 7 setări noi la începutul `settings` din schema (blocurile exacte sunt mai jos) |
| `templates/product.json` | cele 4 variante pornite în `sections.main.settings` (doar în copie) |

Setările noi sunt **oprite implicit** (`default: false`), deci pe orice altă temă/șablon pagina rămâne identică cu azi.
Totul e doar pentru ecrane sub 750 px.

| Setare | Variantă |
|---|---|
| `pdp_ab_trust_line` + `pdp_ab_delivery_days` | rândul „Plata la livrare · Retur gratuit 14 zile · Livrare în 2–4 zile lucrătoare” imediat sub preț. Termenul vine pe țară din setare (`RO=2-4` …); azi toate piețele au 2–4, ca în cardul de livrare și în schema produsului. Textele există în RO, HU, PL, BG, EL (+ EN pentru restul). |
| `pdp_ab_rating` (+ valoare 4.9, număr 250) | ★★★★★ 4,9 (250 recenzii) sub titlu; click → derulează la secțiunea „Ce spun clienții noștri”. Aceleași cifre ca secțiunea `alc_reviews` de pe șablon (rating_value 4.9, rating_count 250). |
| `pdp_ab_sticky_atc` | bară fixă jos (preț + „Adaugă în coș”) care apare doar după ce butonul real a ieșit din ecran în sus; apasă butonul real, deci varianta, cantitatea și sertarul de coș rămân cele de azi. |
| `pdp_ab_first_screen` | ascunde codul produsului din breadcrumbs și taie titlul la 2 rânduri (cu „…”); atingerea titlului îl afișează complet. H1 rămâne întreg în HTML (SEO neschimbat). |

### Blocurile inserate în `sections/main-product.liquid` (față de versiunea live din 11.12.2026)

După `</a>` din blocul `title`:
```liquid
{%- if section.settings.pdp_ab_rating -%}
  {% render 'alc-pdp-ab', part: 'rating', section: section, product: product %}
{%- endif -%}
```
După `</div>` care închide `#price-{{ section.id }}` (blocul `alc_price`):
```liquid
{%- if section.settings.pdp_ab_trust_line -%}
  {% render 'alc-pdp-ab', part: 'trust', section: section, product: product %}
{%- endif -%}
```
După `{% render 'alc-product-schema', product: product %}`:
```liquid
{%- if section.settings.pdp_ab_trust_line or section.settings.pdp_ab_rating or section.settings.pdp_ab_sticky_atc or section.settings.pdp_ab_first_screen -%}
  {% render 'alc-pdp-ab', part: 'styles', section: section, product: product %}
{%- endif -%}
{%- if section.settings.pdp_ab_sticky_atc -%}
  {% render 'alc-pdp-ab', part: 'sticky', section: section, product: product, product_form_id: product_form_id %}
{%- endif -%}
```
Plus 7 setări (header „Test A/B pagina de produs (mobil)”) la începutul `"settings": [` din schema.

Notă: branch-ul `aless` din git e în urma temei live la `main-product.liquid` (live randează `alc-pdp-price`,
git încă `alc-price`), de aceea în branch e doar snippet-ul, iar inserările sunt descrise aici.

## Capturi (390 px, `theme_screenshot`, produs Nova Rotonda RGB 82W Alb, piața RO)

- `capturi/inainte-dupa-390px.png` – primul 1.300 px: înainte | după | după cu bara fixă
- `capturi/inainte-pagina-completa-390px.png`, `capturi/dupa-pagina-completa-390px.png`, `capturi/dupa-cu-bara-fixa-390px.png`

Ce se vede:
- Înainte: SKU `AT1CT-IM1P-HT2L-LT073/4WH` în breadcrumbs, titlul pe 5 rânduri, „14 zile drept de retur” abia sub buton,
  ratingul 4,9 / 250 doar în secțiunea de jos a paginii; începutul butonului „Adaugă în coș” la ~1.154 px de sus.
- După: fără SKU, titlu pe 2 rânduri, rating sub titlu, rândul de încredere sub preț. Butonul din pagină începe la ~1.208 px,
  dar copia afișează în plus banda „Reduceri de iarnă” de ~30 px (secțiunea `alc-ws-band`, pe date calendaristice, nu face
  parte din test), deci câștigul de spațiu din titlu e consumat de rating + rândul nou: butonul din pagină rămâne cam la
  aceeași înălțime. De aceea bara fixă e varianta care rezolvă „butonul e departe”.
- Captura „pagină completă” prinde bara fixă la poziția ecranului în momentul capturii (de aceea apare peste titlu în a treia
  coloană); în browser apare doar jos, după ce butonul real iese din ecran.

## Comparație HU vs RO, aceleași produse (Shopify Analytics, 12.09–10.12.2026)

Sesiuni cu pagina de aterizare a unui produs Nova Rotonda RGB 82W (toate cele 3 culori), mobil:

| | Sesiuni | Adăugări în coș | Au ajuns la checkout | Comenzi | Conversie |
|---|---|---|---|---|---|
| HU mobil | 1.364 | 68 (5,0%) | 47 | 33 | 2,42% |
| RO mobil | 1.118 | 55 (4,9%) | 21 | 10 | 0,89% |

Toate dispozitivele: HU 1.397 sesiuni / 2,36%, RO 1.128 / 0,89% (definiția Shopify „conversion rate” pe pagina de aterizare;
cifrele din brief, 2,61% vs 0,72%, folosesc probabil altă definiție/atribuire).

**Concluzie importantă:** pe mobil, rata de adăugare în coș e practic egală (5,0% vs 4,9%). Diferența apare după coș:
coș → checkout 69% în HU vs 38% în RO, checkout → comandă 70% vs 48%. Pagina de produs explică puțin din decalaj;
cauza e în coș/checkout (subiectul testului de taxă de livrare în coș din 9 decembrie, unde RO/HU sunt grupul de comparație).

Diferențe de pagină găsite (aceeași temă, același layout):
1. **Traficul RO aterizează pe alt produs**: 976 din 1.118 sesiuni RO mobil intră pe varianta Negru
   (`…-dimabila-negru-crom`), 93 pe Alb; în HU traficul e împărțit (Negru 600, Alb 577, Crom 187).
2. **Titlu**: Alb RO are 163 de caractere („… Material Metal, Acril, 50x35 cm (L×l), Înălțime 12 cm”) – 5 rânduri pe mobil;
   HU are 125 („LED mennyezeti lámpa … fehér”). La Negru sunt similare (RO 108, HU 117).
3. **Descrierea**: în RO începe cu un banner foto (`LT073-4WH_14_BANNER.jpg` / `LT073-4BK_14_BANNER.jpg`); în HU bannerul
   lipsește, iar traducerile HU ale titlului și descrierii la Alb și ale descrierii la Negru sunt marcate „outdated”.
4. **Tip produs**: RO „Plafonieră” în titlu dar tip „Lustre LED cu Telecomanda”; HU „mennyezeti lámpa” (Alb) vs „csillár” (Negru).
5. **Preț**: 359,99 RON / 29.100 HUF; în ambele piețe prețul de comparație (339,99 RON / 27.500 HUF) e **mai mic** decât
   prețul, deci nu apare reducere – de verificat în datele produsului (nu am modificat, ar atinge RO/HU).
6. Livrare gratuită: tema arată „Livrare GRATUITĂ” doar pentru limba RO și preț ≥ 400 RON; produsul (359,99) nu intră, în HU
   mesajul nu apare niciodată.

## Propunere de plan pentru ianuarie

- Piețe: BG, GR, PL (unde avem voie să lucrăm) și, după aprobare, RO. HU rămâne referință.
- Nu porniți testul de PDP peste testul de coș din 9 decembrie fără să-l separați (aceleași piețe = rezultate amestecate).
- Despărțirea vizitatorilor: tema Shopify nu are A/B nativ; e nevoie de o aplicație de test de temă (sau Shopify Rollouts, dacă e
  disponibil pe planul Advanced) care să servească copia la 50% din vizitatori pe mobil. Variantele pot fi pornite pe rând
  (o setare = un test) sau toate împreună (test „pachet”).
- Metrici: adăugări în coș / sesiune pe mobil (principal), conversie, scroll până la buton, clicuri pe bara fixă.
- Înainte de pornire: confirmați plata la livrare pe fiecare piață (BG, GR, PL, RO) și termenele reale de livrare pe țară
  (setarea `pdp_ab_delivery_days`), și activați setările și pe șabloanele `product.marcello*`, `product.oglinzi-led`,
  `product.campaign` dacă vreți testul și acolo (acum e doar `product.json`).
