<?php

use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::get("/produtos", [ProductController::class, "index"])
    ->name("products.index");
