<?php

use App\Http\Controllers\ProductController;
use App\Http\Controllers\CategoryController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

// Rotas de produtos
Route::resource('products', ProductController::class);

// Rotas das categorias 
Route::resource('categories', CategoryController::class);
