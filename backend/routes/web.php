<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\NeoController;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/show', [NeoController::class, "show"]);
