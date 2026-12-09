<?php

use App\Models\Restaurant;
use Illuminate\Support\Facades\Route;

Route::get('/restaurants', function () {
    return Restaurant::query()
        ->orderBy('name')
        ->get();
});
