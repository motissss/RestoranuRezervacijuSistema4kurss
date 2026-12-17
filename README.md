# Restorānu rezervāciju sistēma

Projekts sastāv no divām daļām. React vietne demonstrē galdiņa rezervācijas procesu un ēdienkarti. Laravel aizmugursistēma nodrošina tikai lasāmu API restorānu un to ēdienu datu iegūšanai.

## Projekta struktūra

- `RestoranuRezervacijasSistema-frontend/` — React, TypeScript un Vite vietne.
- `RestoranuRezervacijasSistema-backend/` — Laravel API, kurā pēc noklusējuma tiek izmantota SQLite datubāze.

Priekšējā daļā galdiņi, to pieejamība un ēdienkartes saturs ir demonstrācijas dati. Rezervācijas netiek saglabātas, un vietne pašlaik neiegūst datus no API.

## Priekšējās daļas palaišana

```powershell
cd RestoranuRezervacijasSistema-frontend
npm install
npm run dev
```

Atver Vite norādīto vietējo adresi. Ražošanas būvējumu izveido ar `npm run build`, bet koda stila pārbaudi veic ar `npm run lint`.

## Aizmugursistēmas palaišana

Nepieciešams PHP 8.3 vai jaunāks, Composer un ieslēgts PHP paplašinājums `pdo_sqlite`.

```powershell
cd RestoranuRezervacijasSistema-backend
composer install
Copy-Item .env.example .env
php artisan key:generate
New-Item -ItemType File -Force database/database.sqlite
php artisan migrate --seed
php artisan serve
```

API būs pieejams adresē `http://127.0.0.1:8000/api`. Sākotnējie dati ietver piecus restorānus ar sešiem ēdieniem katrā.

## API galapunkti

- `GET /api/restaurants` — atgriež restorānus alfabētiskā secībā un katra restorāna ēdienus.
- `GET /api/restaurants/{restaurant}` — atgriež vienu restorānu kopā ar tā ēdieniem.

Abi galapunkti atgriež JSON datus. Rezervāciju izveide API pašlaik nav ieviesta.
