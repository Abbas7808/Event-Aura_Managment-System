<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\HallController;
use App\Http\Controllers\Api\BookingController;
use App\Http\Controllers\Api\PaymentController;
use App\Http\Controllers\Api\CustomerController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

// Halls
Route::get('/halls', [HallController::class, 'index']);
Route::get('/halls/{id}', [HallController::class, 'show']);
Route::post('/halls', [HallController::class, 'store']);
Route::put('/halls/{id}', [HallController::class, 'update']);
Route::delete('/halls/{id}', [HallController::class, 'destroy']);

// Bookings
Route::get('/bookings', [BookingController::class, 'index']);
Route::post('/bookings', [BookingController::class, 'store']);
Route::patch('/bookings/{id}/status', [BookingController::class, 'updateStatus']);

// Payments
Route::get('/payments/stats', [PaymentController::class, 'getStats']);
Route::get('/payments/transactions', [PaymentController::class, 'getTransactions']);
Route::post('/payments', [PaymentController::class, 'store']);

// Customers
Route::get('/customers', [CustomerController::class, 'index']);
Route::get('/customers/{id}', [CustomerController::class, 'show']);
Route::post('/customers', [CustomerController::class, 'store']);
Route::put('/customers/{id}', [CustomerController::class, 'update']);
Route::delete('/customers/{id}', [CustomerController::class, 'destroy']);

// Dashboard stats
Route::get('/dashboard/stats', function () {
    $totalRevenue = \App\Models\Payment::where('status', 'completed')->sum('amount');
    $totalHalls = \App\Models\Hall::count();
    $activeBookings = \App\Models\Booking::where('status', '!=', 'cancelled')->count();
    $totalCustomers = \App\Models\Customer::count();

    return response()->json([
        'totalRevenue' => (float)$totalRevenue,
        'totalHalls' => $totalHalls,
        'activeBookings' => $activeBookings,
        'totalCustomers' => $totalCustomers,
    ]);
});

Route::get('/dashboard/revenue', function () {
    $months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    $data = [];
    
    $currentYear = date('Y');
    
    foreach ($months as $index => $month) {
        $revenue = \App\Models\Payment::where('status', 'completed')
            ->whereYear('created_at', $currentYear)
            ->whereMonth('created_at', $index + 1)
            ->sum('amount');
            
        $data[] = [
            'name' => $month,
            'revenue' => (float)$revenue
        ];
    }
    
    return response()->json($data);
});

Route::get('/dashboard/reports', function () {
    $eventDistribution = \App\Models\Booking::select('event_type as name', \DB::raw('count(*) as value'))
        ->groupBy('event_type')
        ->get()
        ->map(function($item) {
            $colors = [
                'Mehndi' => '#d4af37',
                'Barat' => '#064e3b',
                'Walima' => '#065f46',
                'Engagement' => '#0f766e',
                'Nikah' => '#115e59'
            ];
            $item->color = $colors[$item->name] ?? '#94a3b8';
            return $item;
        });

    $peakHall = \App\Models\Hall::withCount('bookings')
        ->orderBy('bookings_count', 'desc')
        ->first();

    $avgGuests = \App\Models\Booking::avg('guest_count');

    return response()->json([
        'eventDistribution' => $eventDistribution,
        'peakHall' => $peakHall ? $peakHall->name : 'N/A',
        'avgGuests' => round($avgGuests),
    ]);
});
