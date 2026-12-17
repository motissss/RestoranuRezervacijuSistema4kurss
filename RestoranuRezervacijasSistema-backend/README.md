# Restorānu rezervāciju sistēma — aizmugursistēma

Šī Laravel 13 lietotne nodrošina tikai lasāmu JSON API restorāniem un to ēdieniem. Pēc noklusējuma tiek izmantota SQLite datubāze.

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

Piemēram, pieprasījums `GET http://127.0.0.1:8000/api/restaurants` atgriež restorānu sarakstu. API pašlaik neizveido un nesaglabā rezervācijas.

## Datubāze un sākotnējie dati

Migrācijas izveido restorānu un ēdienu tabulas. Sākotnējo datu ievietotājs izveido piecus restorānus ar sešiem ēdieniem katrā. Lai no jauna izveidotu datubāzi un ievietotu sākotnējos datus, izpildi `php artisan migrate:fresh --seed`. Šī komanda izdzēš esošos datubāzes datus.

## Testi

Laravel testu kopu palaiž ar:

```bash
php artisan test
```
