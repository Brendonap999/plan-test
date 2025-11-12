<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Neo extends Model
{
    use HasFactory;

    protected $fillable = [
        'neo_reference_id',
        'name',
        'date',
        'estimated_diameter_min_m',
        'estimated_diameter_max_m',
        'is_potentially_hazardous',
        'absolute_magnitude_h',
        'miss_distance_m',
        'relative_velocity_m_s',
    ];

    protected $casts = [
        'date' => 'date',
        'estimated_diameter_min_m' => 'float',
        'estimated_diameter_max_m' => 'float',
        'is_potentially_hazardous' => 'boolean',
        'absolute_magnitude_h' => 'float',
        'miss_distance_m' => 'float',
        'relative_velocity_m_s' => 'float',
    ];

    public function analyses()
    {
        return $this->belongsToMany(Analysis::class);
    }
}
