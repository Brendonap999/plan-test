<?php
namespace App\Services;

use App\Models\Analysis;
use App\Models\Neo;
use Illuminate\Http\Client\RequestException;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Http;

class NeoService
{
    private string $baseUrl;
    private string $apiKey;

    public function __construct()
    {
        $this->baseUrl = rtrim((string) config('services.nasa.base_url'), '/');
        $this->apiKey  = (string) config('services.nasa.api_key', 'DEMO_KEY');
    }

    public function ingestFeed(?string $startDate, ?string $endDate = null): void
    {
        $neos = $this->fetchFeed($startDate, $endDate);
        foreach ($neos as $neoData) {
            Neo::updateOrCreate(
                ['neo_reference_id' => $neoData['neo_reference_id']],
                $neoData
            );
        }

        $this->performAnalysis($neos);
    }

    /**
     * Fetch the near-earth objects feed for the provided range (defaults to today).
     *
     * @throws RequestException
     */
    private function fetchFeed(?string $startDate = null, ?string $endDate = null): array
    {
        $response = Http::baseUrl($this->baseUrl)
            ->acceptJson()
            ->get('/neo/rest/v1/feed', [
                'start_date' => $startDate,
                'end_date'   => $endDate,
                'api_key'    => $this->apiKey,
            ]);

        $data = $response->json();

        return $this->parseFeed($data);
    }

    private function parseFeed(array $payload): array
    {
        $parsed  = [];
        $objects = $payload['near_earth_objects'] ?? [];
        foreach ($objects as $date => $neos) {
            foreach ($neos as $neo) {
                $parsed[] = [
                    'neo_reference_id'         => $neo['neo_reference_id'],
                    'name'                     => $neo['name'],
                    'estimated_diameter_min_m' => $neo['estimated_diameter']['meters']['estimated_diameter_min'],
                    'estimated_diameter_max_m' => $neo['estimated_diameter']['meters']['estimated_diameter_max'],
                    'is_potentially_hazardous' => $neo['is_potentially_hazardous_asteroid'],
                    'absolute_magnitude_h'     => $neo['absolute_magnitude_h'],
                    'date'                     => $date,
                    'miss_distance_m'          => $neo['close_approach_data'][0]['miss_distance']['kilometers'] * 1000,
                    'relative_velocity_m_s'    => $neo['close_approach_data'][0]['relative_velocity']['kilometers_per_second'] * 1000,
                ];
            }
        }
        return $parsed;
    }

    /**
     * @param array<int, array<string, mixed>> $neos
     *
     * @return Collection<int, Analysis>
     */
    private function performAnalysis(array $neos): Collection
    {
        $neosCollection = collect($neos);

        if ($neosCollection->isEmpty()) {
            throw new \RuntimeException('No NEO data available for analysis.');
        }

        return $neosCollection
            ->groupBy(fn(array $neo): string => $neo['date'] ?? now()->toDateString())
            ->map(function (Collection $group, string $date): Analysis {
                $analysis = Analysis::fromParsed($group, $date);

                $neoIds = Neo::query()
                    ->whereIn(
                        'neo_reference_id',
                        $group->pluck('neo_reference_id')->filter()->unique()
                    )
                    ->pluck('id')
                    ->all();

                if (! empty($neoIds)) {
                    $analysis->neos()->sync($neoIds);
                }

                return $analysis;
            })
            ->values();
    }

    /**
     * Fetch paginated analyses optionally filtered by date range.
     */
    public function getAnalyses(?string $startDate = null, ?string $endDate = null, int $perPage = 15): LengthAwarePaginator
    {
        $query = Analysis::query()
            ->with('neos')
            ->orderByDesc('date_of_analysis');

        if ($startDate) {
            $query->whereDate('date_of_analysis', '>=', $startDate);
        }

        if ($endDate) {
            $query->whereDate('date_of_analysis', '<=', $endDate);
        }

        return $query->paginate($perPage);
    }
}
