<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

// Arbitrary choice to run NEO analysis daily at 11:30 PM
Schedule::command('analyse:neo')->dailyAt('23:30');
