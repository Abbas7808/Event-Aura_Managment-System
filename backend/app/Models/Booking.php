<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Booking extends Model
{
    use HasFactory;

    protected $fillable = [
        'customer_id',
        'hall_id',
        'event_type',
        'event_date',
        'guest_count',
        'total_price',
        'advance_paid',
        'status',
        'decoration_package',
        'has_catering',
        'has_lighting',
        'theme_name',
        'time_duration',
        'discount_amount',
        'remaining_balance',
    ];

    protected $casts = [
        'event_date' => 'date',
        'total_price' => 'decimal:2',
        'advance_paid' => 'decimal:2',
    ];

    public function customer()
    {
        return $this->belongsTo(Customer::class);
    }

    public function hall()
    {
        return $this->belongsTo(Hall::class);
    }

    public function payments()
    {
        return $this->hasMany(Payment::class);
    }
}
