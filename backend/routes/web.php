<?php

use App\Http\Controllers\NeoController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::prefix('api')
    ->controller(NeoController::class)
    ->group(function (): void {
        Route::get('/ingest', 'ingest');
        Route::get('/analysis', 'getAnalysis');
    });
