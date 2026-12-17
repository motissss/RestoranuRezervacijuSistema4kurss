# Restorānu rezervāciju sistēma — aizmugursistēma

Šī Laravel 13 lietotne nodrošina JSON API restorāniem, to ēdieniem un rezervācijām. Pēc noklusējuma tiek izmantota SQLite datubāze.

## Prasības

- PHP 8.3 vai jaunāks ar ieslēgtu `pdo_sqlite` paplašinājumu
- Composer

## Uzstādīšana

Šajā mapē izpildi:

```bash
composer install
```

Izveido lokālo vides konfigurācijas failu no `.env.example` un ģenerē lietotnes atslēgu:

```bash
cp .env.example .env
php artisan key:generate
```

Pārliecinies, ka SQLite datubāzes fails ir izveidots, tad izveido tabulas un sākotnējos datus:

```bash
touch database/database.sqlite
php artisan migrate --seed
```

Windows PowerShell vidē lieto `Copy-Item .env.example .env`, lai izveidotu vides konfigurācijas failu, un `New-Item -ItemType File -Force database/database.sqlite`, lai izveidotu SQLite failu.

Palaid API serveri:

```bash
php artisan serve
```

Pēc noklusējuma serveris ir pieejams adresē `http://127.0.0.1:8000`.

## API

Visi galapunkti atgriež JSON datus.

| Metode | Ceļš | Apraksts |
| --- | --- | --- |
| `GET` | `/api/restaurants` | Atgriež restorānus alfabētiskā secībā un katra restorāna ēdienus. |
| `GET` | `/api/restaurants/{restaurant}` | Atgriež vienu restorānu pēc tā identifikatora kopā ar tā ēdieniem. |
| `GET` | `/api/reservations` | Atgriež saglabāto rezervāciju sarakstu, sākot ar jaunāko. |
| `POST` | `/api/reservations` | Pārbauda un saglabā jaunu rezervāciju. |

Jaunas rezervācijas pieprasījuma piemērs:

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

Pieprasījumam izmanto `Content-Type: application/json`. Ja dati ir derīgi un galdiņš šajā laikā ir brīvs, API atgriež izveidoto rezervāciju un HTTP statusu `201`. Ja galdiņš jau ir rezervēts šajā datumā un laikā, API atgriež `409 Conflict`; nederīgu datu gadījumā Laravel atgriež validācijas kļūdas.

## Datubāze un sākotnējie dati

Migrācijas izveido restorānu, ēdienu un rezervāciju tabulas, bet pašas neaizpilda tās ar paraugiem. Seederis, ko palaiž ar `php artisan db:seed`, izveido piecus restorānus ar sešiem ēdieniem katrā un trīs piemēra rezervācijas. Lai no jauna izveidotu datubāzi un ievietotu sākotnējos datus, izpildi `php artisan migrate:fresh --seed`. Šī komanda izdzēš esošos datubāzes datus.

## Testi

Laravel testu kopu palaiž ar:

```bash
php artisan test
```
