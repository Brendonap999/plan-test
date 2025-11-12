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
        Schema::create('analyses', function (Blueprint $table) {
            $table->id();
            $table->date('date_of_analysis')->unique();
            $table->integer('total_neo_count');
            $table->float('avg_diameter_min');
            $table->float('avg_diameter_max');
            $table->float('max_velocity');
            $table->float('smallest_miss_distance');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::drop('analyses');
    }
};
