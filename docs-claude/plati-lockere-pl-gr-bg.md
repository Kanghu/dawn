# Plată online și lockere în PL, GR, BG: ce am găsit și ce trebuie decis

Data: 10.12.2026. Sursa cifrelor: Shopify (ShopifyQL, schema `payments`, după țara de facturare, perioada 12.09–10.12.2026) și setările de livrare citite prin Admin API. Rata checkout → comandă (PL 47%, GR 43%, BG 55,5%) vine din brief-ul sarcinii; n-am recalculat-o.

## 1. Ce e deja instalat (premisa „doar ramburs” nu e exactă)

Plata online există deja în toate cele trei piețe: **Viva.com Smart Checkout** și **NETOPIA Payments**. Puțini clienți o folosesc însă.

| Țară | Ramburs | Viva | NETOPIA | Transfer bancar | Online, % din tranzacții |
|---|---|---|---|---|---|
| PL | 790 | 31 | 35 | 38 | 7,4% |
| GR | 414 | 65 | 19 | 54 | 15,2% |
| BG | 606 | 9 | 11 | 6 | 3,2% |
| RO (comparație) | 3.773 | 109 | 1.327 | 13 | 27,5% |
| HU (comparație) | 2.267 | 86 | 197 | 29 | 11,0% |

**Transferul bancar** aduce aproape zero bani: în PL, 38 de tranzacții au adus 247,66 RON net; în BG, 6 tranzacții au adus 0 RON; în GR, 54 de tranzacții au adus 4.128,54 RON. O tranzacție plătită ramburs în GR aduce în medie aproximativ 362 RON. Asta confirmă că transferurile se termină de obicei cu anulare.

**Livrare:** în PL, GR și BG există o singură metodă de livrare, DPD la adresă: PL 21,99 PLN, GR 6,75 EUR, BG 9,99. Nu există servicii de transport cu tarif calculat de curier și nicio opțiune de locker. Magazinul e pe planul **Advanced**, deci tarifele calculate de curier sunt incluse, iar aplicațiile de lockere care le cer pot funcționa.

## 2. Ce am activat direct: nimic. Motivele:

- Metodele de plată din Shopify (Viva, NETOPIA, Bank Deposit, ramburs) sunt setări ale întregului magazin. Le văd și clienții din RO/HU. Ascunderea, reordonarea sau o taxă pe țară cer o aplicație nouă (Payment Customization). Instalarea unei aplicații e o schimbare la nivel de magazin, deci am pregătit-o doar pentru aprobare (regula 3).
- Accesul Shopify primit nu are permisiunile `read_payment_customizations`, `read_shopify_payments` și `read_delivery_customizations`. Nu pot vedea dacă există deja reguli de plată sau de livrare.
- Nu am acces la contul Viva.com și nici la NETOPIA. Nu pot vedea sau porni BLIK, Przelewy24 sau IRIS.
- Lockerele cer, în toate cele trei țări, un contract cu curierul (InPost, BOX NOW, Econt/Speedy). Fără contract, o metodă „locker” în Shopify n-ar avea cum să trimită coletul.
- **Testul de coș pornit pe 9.12.** BG, GR și PL sunt grupul în care se testează afișarea taxei de livrare în coș. Orice schimbare de livrare sau de plată în aceste țări, făcută acum, ar amesteca rezultatul testului. Recomand să fie programată după ce testul se încheie, sau aplicată odată, cu acordul celui care conduce testul.

## 3. Decizii propuse (în ordinea recomandării)

### A. Activarea BLIK, Przelewy24 și IRIS pe contul Viva.com existent (recomandat, primul pas)
- **Ce:** Viva Smart Checkout acceptă BLIK și P24 (PL), IRIS (GR) și card. Contul există deja și are tranzacții în toate cele trei țări. Viva spune că BLIK e pornit automat pentru comercianții din Polonia. Pentru un cont românesc trebuie confirmat cu Viva dacă metodele locale apar și dacă plata se face în PLN sau EUR, nu convertită în RON.
- **Aplicație:** cea existentă, „Viva.com | Smart Checkout”.
- **Cost:** comisioanele din contractul Viva actual; nu se plătește abonament în plus.
- **Contract:** nu e nevoie de unul nou, doar de o cerere către Viva sau o setare în contul Viva.
- **Durată:** câteva zile.
- **De ce cere aprobare:** e setarea unui gateway folosit în tot magazinul, deși metodele locale apar doar pentru moneda sau țara lor.

### B. Reguli de plată pe țară (aplicație Payment Customization)
- **Ce:** în PL, GR și BG, ascunde transferul bancar și pune Viva (card, BLIK, IRIS) deasupra rambursului. Opțional, o mică taxă pe ramburs sau o reducere la plata online.
- **Aplicații:** Vayu Hide Payment Methods (are plan gratuit), Concord Payment Rules (de la 3 USD/lună), Payflow (4,99 USD/lună, include taxă pe ramburs), Releasit COD (gratuit până la 60 de comenzi ramburs pe lună, apoi 9,99 sau 29,99 USD).
- **Contract:** nu.
- **Durată:** o zi.
- **Notă:** ascunderea și reordonarea merg pe orice plan. Redenumirea metodelor (de exemplu „NETOPIA Payments” → „Karta / BLIK”) cred că e doar pe Shopify Plus; de verificat în aplicație.
- **De ce cere aprobare:** e o aplicație nouă la nivel de magazin.

### C. Lockere și puncte de ridicare (fiecare cere contract cu curierul)

| Țară | Rețea | Aplicații Shopify (preț din listare) | Contract | Durată estimată |
|---|---|---|---|---|
| PL | **InPost Paczkomaty** (preferat) | Paczkomaty InPost by Tale Commerce, 19 USD/lună (alegere în checkout, cere tarife calculate de curier, OK pe Advanced); Codie Pro 15 USD/lună; Progus gratuit până la 5 comenzi/lună, apoi 9,99 sau 19,99 USD; aplicația oficială InPost, gratuită (rating 2,7) | Cont business InPost (API ShipX) | Contract 1–2 săpt. + 1–3 zile configurare |
| PL | DPD Pickup | DPD Polska, Octolize Pickup Points PRO | Probabil anexă la contractul DPD actual | De confirmat cu DPD |
| GR | **BOX NOW** | BOX NOW oficial (Think Plus), gratuit, locker din coș sau checkout (pe unele planuri arată cele mai apropiate 3 lockere, nu harta); LockerWise, 5 USD/lună (BOX NOW + ACS + Skroutz) | Contract eshop BOX NOW | 1–2 săpt. |
| GR | DPD Greece | — | DPD Greece e filiala Speedy și are în jur de 520 de puncte prin parteneri, nu o rețea proprie de lockere | — |
| BG | **Econt / Speedy** | Pratka (gratuit sau 5 USD; alegerea în checkout doar pe Plus, altfel din coș), CourierHub 13,99 USD, TochkaBG 8,29 USD, Sendway 21,99 USD, Dostavi.bg | Contract Econt și/sau Speedy | 1–2 săpt. |
| BG | DPD = Speedy (același grup Geopost) | aceleași aplicații pentru Speedy | Poate fi extins din relația DPD actuală | De confirmat |

**Recomandarea mea:**
1. Pornește A acum (fără contract nou) și B după testul de coș.
2. Pentru lockere, întreabă întâi DPD dacă contractul actual poate fi extins la DPD Pickup în PL și la Speedy (birouri și lockere) în BG. Ar fi o anexă, nu un contract nou.
3. Pentru PL, InPost rămâne cea mai bună soluție, pentru că acolo e rețeaua preferată. Merită semnat contractul, cu aplicația Tale Commerce sau Codie Pro.
4. Pentru GR, BOX NOW cu aplicația oficială gratuită.
5. De verificat la fiecare curier: dacă acceptă ramburs la locker. Majoritatea comenzilor sunt ramburs.

## 4. Observație în afara sarcinii (n-am schimbat)
Tariful DPD pentru BG e definit în **BGN** (9,99 BGN, iar varianta gratuită 0 BGN). Piața Bulgaria are însă moneda de bază **EUR**. De verificat cum se afișează acum în checkout. Nu l-am atins, pentru că BG e în testul de coș.

## 5. Accese care lipsesc
- Shopify: permisiunile `read_payment_customizations`, `read_shopify_payments`, `read_delivery_customizations`.
- Conturile Viva.com și NETOPIA.
- Conturile de business InPost, BOX NOW, Econt, Speedy și DPD (contracte și tarife).

## Surse
- https://developer.viva.com/plugins/shopify/ · https://euhelp.viva.com/en/articles/6596065-blik · https://developer.viva.com/smart-checkout/
- https://apps.shopify.com/paczkomaty-inpost · https://apps.shopify.com/inpost-paczkomaty-1 · https://apps.shopify.com/inpost-4 · https://apps.shopify.com/inpost-oficjalna-aplikacja
- https://apps.shopify.com/box-now · https://boxnow.gr/en/diy/eshops/plugins/shopify · https://apps.shopify.com/lockerwise
- https://apps.shopify.com/pratka · https://apps.shopify.com/courierhub · https://apps.shopify.com/sendway · https://apps.shopify.com/dostavi-bg
- https://apps.shopify.com/dpd-polska · https://apps.shopify.com/pickup-points-pro · https://www.geopost.com/en/about-us/our-companies-and-partners/dpd-greece/
- https://apps.shopify.com/vayu-hide-payment-methods · https://apps.shopify.com/concord-payment-rules · https://apps.shopify.com/payflow
