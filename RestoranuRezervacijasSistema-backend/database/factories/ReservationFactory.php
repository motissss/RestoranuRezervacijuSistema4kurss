<?php

namespace Database\Factories;

use App\Models\Reservation;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Reservation>
 */
class ReservationFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'phone' => fake()->phoneNumber(),
            'reservation_date' => fake()->dateTimeBetween('tomorrow', '+30 days')->format('Y-m-d'),
            'reservation_time' => fake()->randomElement(['17:30', '18:00', '18:30', '19:00', '19:30', '20:00']),
            'guest_count' => fake()->numberBetween(1, 6),
            'table_number' => fake()->numberBetween(1, 6),
        ];
    }
}
