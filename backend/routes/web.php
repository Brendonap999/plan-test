<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\NeoController;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/api/show', [NeoController::class, "show"]);
