# Restorānu rezervāciju sistēma — priekšējā daļa

Priekšējā daļa ir React 19 un TypeScript vienas lapas lietotnes demonstrācija, kas veidota ar Vite. Tajā ir redzama restorāna galdiņa rezervācijas plūsma un ēdienkartes piemērs latviešu valodā.

## Iespējas

- Izvēlēties apmeklējuma datumu, laiku un viesu skaitu.
- Izvēlēties galdiņu; aizņemtie un viesu skaitam par mazu galdiņi nav pieejami.
- Ievadīt vārdu un tālruņa numuru, lai izveidotu rezervāciju aizmugursistēmā.
- Apskatīt saglabāto rezervāciju sarakstu; pēc veiksmīgas izveides tas atjaunojas uzreiz.
- Pārlūkot ēdienkartes piemērus pēc kategorijas.

Galdiņu pieejamība un ēdienkartes saturs ir demonstrācijas dati pašā priekšējā daļā. Rezervācijas forma nosūta datus uz `POST /api/reservations`. Lai tā darbotos, palaid arī Laravel aizmugursistēmu uz `http://127.0.0.1:8000`; Vite izstrādes serveris automātiski pāradresē API pieprasījumus.

## Prasības

- Node.js un npm

## Izstrādes režīms

```bash
npm install
npm run dev
```

Pēc palaišanas Vite parādīs vietējās izstrādes adresi.

## Citas komandas

```bash
npm run build
npm run lint
npm run preview
```

`build` pārbauda TypeScript tipus un izveido ražošanas failus mapē `dist/`. `lint` palaiž ESLint. Pēc būvējuma izveides komanda `preview` ļauj to apskatīt lokāli.
