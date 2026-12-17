<?php

namespace App\Http\Controllers;

use App\Models\Reservation;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ReservationController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(Reservation::query()->latest()->get());
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'phone' => ['required', 'string', 'max:30'],
            'reservation_date' => ['required', 'date', 'after_or_equal:today'],
            'reservation_time' => ['required', 'date_format:H:i'],
            'guest_count' => ['required', 'integer', 'between:1,6'],
            'table_number' => ['required', 'integer', 'between:1,6'],
        ]);

        $tableIsReserved = Reservation::query()
            ->where('reservation_date', $validated['reservation_date'])
            ->where('reservation_time', $validated['reservation_time'])
            ->where('table_number', $validated['table_number'])
            ->exists();

        if ($tableIsReserved) {
            return response()->json([
                'message' => 'Šis galdiņš šajā laikā jau ir rezervēts.',
            ], 409);
        }

        $reservation = Reservation::create($validated);

        return response()->json($reservation, 201);
    }
}
