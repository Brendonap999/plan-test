<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Support\Collection;

class Analysis extends Model
{
    use HasFactory;

    protected $fillable = [
        'date_of_analysis',
        'total_neo_count',
        'avg_diameter_min',
        'avg_diameter_max',
        'max_velocity',
        'smallest_miss_distance',
    ];

    protected $casts = [
        'date_of_analysis'       => 'date',
        'total_neo_count'        => 'integer',
        'avg_diameter_min'       => 'float',
        'avg_diameter_max'       => 'float',
        'max_velocity'           => 'float',
        'smallest_miss_distance' => 'float',
    ];

    public static function fromParsed($neos, $date = null): self
    {
        $collection = $neos instanceof Collection ? $neos : collect($neos);

        if ($collection->isEmpty()) {
            throw new \InvalidArgumentException('No NEO data provided for analysis.');
        }

        $date = $date ? \Carbon\Carbon::parse($date)->toDateString() : now()->toDateString();
        $data = [
            'total_neo_count'        => $collection->count(),
            'avg_diameter_min'       => $collection->avg('estimated_diameter_min_m'),
            'avg_diameter_max'       => $collection->avg('estimated_diameter_max_m'),
            'max_velocity'           => $collection->max('relative_velocity_m_s'),
            'smallest_miss_distance' => $collection->min('miss_distance_m'),
        ];

        // Use updateOrCreate so that existing rows for the same date are updated
        return self::updateOrCreate(
            ['date_of_analysis' => $date],
            $data
        );
    }

    public function neos(): BelongsToMany
    {
        return $this->belongsToMany(Neo::class);
    }
}
