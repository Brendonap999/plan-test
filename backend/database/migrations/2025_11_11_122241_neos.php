<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;


return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('neos', function (Blueprint $table) {
            $table->id();
            $table->string('neo_reference_id')->unique();
            $table->string('name');
            $table->date('date');
            $table->float('estimated_diameter_min_m');
            $table->float('estimated_diameter_max_m');
            $table->boolean('is_potentially_hazardous');
            $table->float('absolute_magnitude_h');
            $table->float('miss_distance_m');
            $table->float('relative_velocity_m_s');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::drop('neos');
    }
};
