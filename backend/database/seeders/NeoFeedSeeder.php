<?php

namespace Database\Seeders;

use App\Services\NeoService;
use Carbon\CarbonImmutable;
use Illuminate\Database\Seeder;

class NeoFeedSeeder extends Seeder
{
    /**
     * Seed the database with near-earth objects retrieved from NASA's feed.
     */
    public function run(): void
    {
        $neoService = app(NeoService::class);

        $endDate   = CarbonImmutable::today();
        $startDate = $endDate->subDays(7);

        $neoService->ingestFeed(
            $startDate->format('Y-m-d'),
            $endDate->format('Y-m-d')
        );
    }
}
