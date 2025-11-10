<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

/**
 * @OA\Info(
 *     title="Near Earth Objects API",
 *     version="1.0.0",
 *     description="Documentation for the Near Earth Objects API."
 * )
 */
class NeoController extends Controller
{
    /**
     * @OA\Get(
     *     path="/api/show",
     *     summary="Show a user",
     *     tags={"Neo"},
     *     @OA\Response(response=200, description="OK")
     * )
     */
    public function show(): string
    {
        return "This is some plain text returned from a Laravel controller.";
    }
}
