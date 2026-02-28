<?php

use App\Http\Controllers\MovieController;
use Illuminate\Support\Facades\Route;

Route::get('/', [MovieController::class, 'index'])->name('movies.index');
Route::get('/favorites', [MovieController::class, 'favorites'])->name('movies.favorites');
Route::get('/movies/{movie}', [MovieController::class, 'show'])->name('movies.show');
Route::patch('/movies/{movie}/favorite', [MovieController::class, 'toggleFavorite'])->name('movies.favorite');