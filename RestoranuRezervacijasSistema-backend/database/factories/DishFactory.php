<?php

namespace Database\Factories;

use App\Models\Dish;
use App\Models\Restaurant;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Dish>
 */
class DishFactory extends Factory
{
    public function definition(): array
    {
        return [
            'restaurant_id' => Restaurant::factory(),
            'name' => fake()->randomElement([
                'Zivju zupa',
                'Cepti kartupeļi',
                'Cēzara salāti',
                'Rupjmaizes kārtojums',
                'Steiks',
            ]),
            'description' => fake()->sentence(6),
            'price' => fake()->randomFloat(2, 3, 25),
            'category' => fake()->randomElement([
                'Zupas',
                'Galvenie ēdieni',
                'Salāti',
                'Deserti',
            ]),
        ];
    }
}
