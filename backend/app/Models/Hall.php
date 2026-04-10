<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Hall extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'location',
        'capacity',
        'base_price',
        'status',
        'images',
        'latitude',
        'longitude',
        'city',
        'description',
        'phone',
        'rating',
        'silver_decor_price',
        'gold_decor_price',
        'vip_decor_price',
        'catering_per_head',
        'lighting_price',
    ];

    protected $casts = [
        'images' => 'array',
        'capacity' => 'integer',
        'base_price' => 'decimal:2',
        'latitude' => 'decimal:7',
        'longitude' => 'decimal:7',
        'rating' => 'decimal:1',
    ];

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }
}
