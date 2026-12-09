<?php

use App\Models\Restaurant;
use Illuminate\Support\Facades\Route;

Route::get('/restaurants', function () {
    return Restaurant::query()
        ->with('dishes')
        ->orderBy('name')
        ->get();
});

Route::get('/restaurants/{restaurant}', function (Restaurant $restaurant) {
    return $restaurant->load('dishes');
});
