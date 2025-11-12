<?php
namespace App\Console\Commands;

use App\Services\NeoService;
use Illuminate\Console\Command;

class AnalyseNeo extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'analyse:neo';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Run analysis on Near Earth Objects data';

    /**
     * Execute the console command.
     */
    public function handle(NeoService $neoService): void
    {
        $date = date('Y-m-d');
        $neoService->ingestFeed($date, $date);
        $this->info('NEO analysis completed successfully.');
    }
}
