# Restaurant Reservation System

The frontend is a small restaurant table-selection demo. Visitors can choose a date, time, number of guests, and an available table. The selection is shown on screen but is not saved as a reservation.

The Laravel backend currently provides a read-only `GET /api/restaurants` endpoint.

## Run the frontend

```bash
cd RestoranuRezervacijasSistema-frontend
npm install
npm run dev
```

## Run the backend

```bash
cd RestoranuRezervacijasSistema-backend
composer install
php artisan serve
```

The backend uses SQLite. Make sure PHP has the `pdo_sqlite` extension enabled.
