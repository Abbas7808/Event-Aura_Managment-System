<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Hall;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class BookingController extends Controller
{
    public function index()
    {
        return response()->json(Booking::with(['customer', 'hall'])->get());
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'customer_id' => 'required|exists:customers,id',
            'hall_id' => 'required|exists:halls,id',
            'event_type' => 'required|string',
            'event_date' => 'required|date',
            'guest_count' => 'required|integer',
            'advance_paid' => 'nullable|numeric',
            'decoration_package' => 'nullable|string',
            'has_catering' => 'nullable|boolean',
            'has_lighting' => 'nullable|boolean',
            'theme_name' => 'nullable|string',
            'time_duration' => 'nullable|string',
            'discount_amount' => 'nullable|numeric',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        // Strict validation: Prevent double booking for the same hall and date
        $isBooked = Booking::where('hall_id', $request->hall_id)
            ->where('event_date', $request->event_date)
            ->where('status', '!=', 'cancelled')
            ->exists();

        if ($isBooked) {
            return response()->json([
                'message' => 'This hall is already booked for the selected date.'
            ], 400);
        }

        // Calculate Dynamic Price
        $hall = Hall::findOrFail($request->hall_id);
        $totalPrice = $hall->base_price;

        // Decoration Package
        if ($request->decoration_package === 'Silver') $totalPrice += $hall->silver_decor_price;
        elseif ($request->decoration_package === 'Gold') $totalPrice += $hall->gold_decor_price;
        elseif ($request->decoration_package === 'VIP') $totalPrice += $hall->vip_decor_price;

        // Catering
        if ($request->has_catering) {
            $totalPrice += ($request->guest_count * $hall->catering_per_head);
        }

        // Lighting
        if ($request->has_lighting) {
            $totalPrice += $hall->lighting_price;
        }

        // Discount
        $discount = $request->discount_amount ?? 0;
        $totalPrice -= $discount;

        // Balance
        $advance = $request->advance_paid ?? 0;
        $balance = $totalPrice - $advance;

        $data = $request->all();
        $data['total_price'] = $totalPrice;
        $data['remaining_balance'] = $balance;

        $booking = Booking::create($data);

        return response()->json([
            'message' => 'Booking created successfully',
            'booking' => $booking->load(['customer', 'hall'])
        ], 201);
    }

    public function updateStatus(Request $request, $id)
    {
        $booking = Booking::findOrFail($id);
        $booking->update(['status' => $request->status]);

        return response()->json([
            'message' => 'Booking status updated',
            'booking' => $booking
        ]);
    }
}
