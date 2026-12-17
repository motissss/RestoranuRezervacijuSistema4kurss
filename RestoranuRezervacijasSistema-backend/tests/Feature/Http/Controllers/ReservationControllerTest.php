<?php

namespace Tests\Feature\Http\Controllers;

use App\Models\Reservation;
use Illuminate\Foundation\Testing\LazilyRefreshDatabase;
use Illuminate\Support\Carbon;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class ReservationControllerTest extends TestCase
{
    use LazilyRefreshDatabase;

    public function test_creates_reservation_and_returns_201(): void
    {
        $this->travelTo(Carbon::parse('2025-01-01 12:00:00'));
        $payload = $this->reservationPayload();

        $response = $this->postJson('/api/reservations', $payload);

        $response
            ->assertCreated()
            ->assertJsonPath('name', 'Anna Bērziņa')
            ->assertJsonPath('reservation_date', '2025-01-02')
            ->assertJsonPath('guest_count', 2);
        $this->assertDatabaseHas('reservations', [
            'name' => 'Anna Bērziņa',
            'phone' => '+371 20000000',
            'reservation_date' => '2025-01-02',
            'guest_count' => 2,
            'table_number' => 1,
        ]);
    }

    public function test_returns_422_with_required_errors_for_empty_payload(): void
    {
        $response = $this->postJson('/api/reservations', []);

        $response
            ->assertUnprocessable()
            ->assertInvalid([
                'name' => 'required',
                'phone' => 'required',
                'reservation_date' => 'required',
                'reservation_time' => 'required',
                'guest_count' => 'required',
                'table_number' => 'required',
            ]);
        $this->assertDatabaseCount('reservations', 0);
    }

    #[DataProvider('invalidReservationValues')]
    public function test_returns_422_and_does_not_save_invalid_values(
        array $invalidValues,
        string $field,
        string $message,
    ): void {
        $this->travelTo(Carbon::parse('2025-01-01 12:00:00'));
        $payload = array_merge($this->reservationPayload(), $invalidValues);

        $response = $this->postJson('/api/reservations', $payload);

        $response
            ->assertUnprocessable()
            ->assertInvalid([$field => $message]);
        $this->assertDatabaseCount('reservations', 0);
    }

    public static function invalidReservationValues(): array
    {
        return [
            'past date' => [['reservation_date' => '2024-12-31'], 'reservation_date', 'after or equal to today'],
            'invalid time' => [['reservation_time' => '25:70'], 'reservation_time', 'format'],
            'too few guests' => [['guest_count' => 0], 'guest_count', 'between 1 and 6'],
            'too many guests' => [['guest_count' => 7], 'guest_count', 'between 1 and 6'],
            'table number out of range' => [['table_number' => 7], 'table_number', 'between 1 and 6'],
        ];
    }

    public function test_returns_reservations_with_the_latest_first(): void
    {
        Reservation::factory()->create([
            'name' => 'Vecākā rezervācija',
            'created_at' => Carbon::parse('2025-01-01 10:00:00'),
        ]);
        $latestReservation = Reservation::factory()->create([
            'name' => 'Jaunākā rezervācija',
            'created_at' => Carbon::parse('2025-01-01 11:00:00'),
        ]);

        $response = $this->getJson('/api/reservations');

        $response
            ->assertOk()
            ->assertJsonPath('0.id', $latestReservation->id)
            ->assertJsonPath('0.name', 'Jaunākā rezervācija');
    }

    public function test_rejects_reservation_when_table_is_already_booked_for_same_date_and_time(): void
    {
        $this->travelTo(Carbon::parse('2025-01-01 12:00:00'));
        $payload = $this->reservationPayload();
        Reservation::factory()->create([
            'reservation_date' => $payload['reservation_date'],
            'reservation_time' => $payload['reservation_time'],
            'table_number' => $payload['table_number'],
        ]);

        $response = $this->postJson('/api/reservations', $payload);

        $response
            ->assertConflict()
            ->assertJsonPath('message', 'Šis galdiņš šajā laikā jau ir rezervēts.');
        $this->assertDatabaseCount('reservations', 1);
    }

    public function test_allows_same_table_when_reservation_time_is_different(): void
    {
        $this->travelTo(Carbon::parse('2025-01-01 12:00:00'));
        $payload = $this->reservationPayload();
        Reservation::factory()->create([
            'reservation_date' => $payload['reservation_date'],
            'reservation_time' => '18:00',
            'table_number' => $payload['table_number'],
        ]);

        $response = $this->postJson('/api/reservations', $payload);

        $response->assertCreated();
        $this->assertDatabaseCount('reservations', 2);
    }

    /** @return array<string, mixed> */
    private function reservationPayload(): array
    {
        return [
            'name' => 'Anna Bērziņa',
            'phone' => '+371 20000000',
            'reservation_date' => '2025-01-02',
            'reservation_time' => '19:00',
            'guest_count' => 2,
            'table_number' => 1,
        ];
    }
}
