<?php
namespace App\Http\Controllers;

use App\Services\NeoService;
use Illuminate\Http\Client\RequestException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class NeoController extends Controller
{
    public function __construct(private readonly NeoService $neoService)
    {
    }

    public function ingest(Request $request): JsonResponse
    {
        $date = $request->query('date');

        try {
            $this->neoService->ingestFeed($date, $date);
            return response()->json(['message' => 'Data ingested successfully']);
        } catch (RequestException $exception) {
            return response()->json(
                data: ['message' => 'Unable to reach the NASA Near Earth Object API'],
                status: $exception->response?->status() ?? Response::HTTP_BAD_GATEWAY
            );
        }
    }

    public function getAnalysis(Request $request): JsonResponse
    {
        $startDate = $request->query('start_date');
        $endDate   = $request->query('end_date');
        $perPage   = $request->query('perPage', 15);

        try {
            $analyses = $this->neoService->getAnalyses($startDate, $endDate, $perPage);
            return response()->json($analyses);
        } catch (RequestException $exception) {
            return response()->json(
                data: ['message' => 'Unable to fetch analysis'],
                status: $exception->response?->status() ?? Response::HTTP_BAD_GATEWAY
            );
        }
    }
}
