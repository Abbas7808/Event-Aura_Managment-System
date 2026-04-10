<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Customer extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'phone',
        'cnic',
        'email',
        'is_vip',
    ];

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }
}
