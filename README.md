# Restorānu rezervāciju sistēma

Projekts sastāv no React priekšējās daļas un Laravel aizmugursistēmas. Vietne demonstrē galdiņa rezervācijas procesu un ēdienkarti. Aizmugursistēma nodrošina restorānu un ēdienu API, kā arī vienkāršu rezervāciju saglabāšanu SQLite datubāzē.

## Projekta struktūra

- `RestoranuRezervacijasSistema-frontend/` — React, TypeScript un Vite vietne.
- `RestoranuRezervacijasSistema-backend/` — Laravel API, kurā pēc noklusējuma tiek izmantota SQLite datubāze.

Galdiņi, to pieejamība un ēdienkartes saturs ir demonstrācijas dati. Rezervācijas forma nosūta izvēlēto galdiņu un kontaktinformāciju uz aizmugursistēmu, kur rezervācija tiek saglabāta datubāzē.

## Priekšējās daļas palaišana

```powershell
cd RestoranuRezervacijasSistema-frontend
npm install
npm run dev
```

Atver Vite norādīto vietējo adresi. Ražošanas būvējumu izveido ar `npm run build`, bet koda stila pārbaudi veic ar `npm run lint`.

Lai rezervācijas forma varētu saglabāt datus, aizmugursistēmai jādarbojas atsevišķā terminālī uz noklusējuma adreses `http://127.0.0.1:8000`.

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

API būs pieejams adresē `http://127.0.0.1:8000/api`. Palaižot seederi ar `php artisan migrate --seed`, tas izveido piecus restorānus ar sešiem ēdieniem katrā un trīs piemēra rezervācijas. Ja datubāze jau ir migrēta, seederi var palaist atsevišķi ar `php artisan db:seed`.

## API galapunkti

- `GET /api/restaurants` — atgriež restorānus alfabētiskā secībā un katra restorāna ēdienus.
- `GET /api/restaurants/{restaurant}` — atgriež vienu restorānu kopā ar tā ēdieniem.
- `GET /api/reservations` — atgriež saglabāto rezervāciju sarakstu, sākot ar jaunāko.
- `POST /api/reservations` — pārbauda un saglabā jaunu rezervāciju.

Rezervācijas pieprasījuma JSON piemērs:

```json
{
  "name": "Anna Bērziņa",
  "phone": "+371 20000000",
  "reservation_date": "2099-12-20",
  "reservation_time": "19:00",
  "guest_count": 2,
  "table_number": 1
}
```

Rezervācijas datums nedrīkst būt pagātnē, laiks jānorāda formātā `HH:MM`, viesu skaitam jābūt no 1 līdz 6, un galdiņa numuram jābūt no 1 līdz 6.
