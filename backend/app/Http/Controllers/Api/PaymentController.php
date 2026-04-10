<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PaymentController extends Controller
{
    public function getTransactions()
    {
        return response()->json(Payment::with('booking')->latest()->get());
    }

    public function getStats()
    {
        $totalRevenue = Payment::where('status', 'completed')->sum('amount');
        $transactions = Payment::count();
        
        return response()->json([
            'totalRevenue' => $totalRevenue,
            'transactionsCount' => $transactions,
        ]);
    }

    public function store(Request $request)
    {
        $payment = Payment::create($request->all());
        return response()->json($payment, 201);
    }
}
