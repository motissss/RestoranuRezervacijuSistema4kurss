<?php

namespace Database\Seeders;

use App\Models\Dish;
use App\Models\Restaurant;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $restaurants = Restaurant::factory(5)->create();

        foreach ($restaurants as $restaurant) {
            Dish::factory(6)->for($restaurant)->create();
        }
    }
}
