<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Hall;
use App\Models\Customer;
use App\Models\Booking;
use App\Models\Payment;

class DatabaseSeeder extends Seeder
{
    public function run()
    {
        // ========= REAL WEDDING HALLS - PESHAWAR =========
        $halls = [
            [
                'name' => 'Pearl Continental Marquee',
                'location' => 'Khyber Road, Peshawar Cantt',
                'capacity' => 1200,
                'base_price' => 550000,
                'status' => 'active',
                'images' => json_encode([]),
                'latitude' => 34.0123,
                'longitude' => 71.5785,
                'city' => 'Peshawar',
                'description' => 'Peshawar\'s most prestigious wedding venue with world-class banquet halls, crystal chandeliers, and 5-star catering. The gold-standard for Pashtun weddings.',
                'phone' => '+92-91-2765432',
                'rating' => 4.8,
            ],
            [
                'name' => 'Nishtar Hall',
                'location' => 'Nishtar Abad, University Road, Peshawar',
                'capacity' => 2000,
                'base_price' => 350000,
                'status' => 'active',
                'images' => json_encode([]),
                'latitude' => 34.0082,
                'longitude' => 71.5786,
                'city' => 'Peshawar',
                'description' => 'Iconic government-owned convention hall and one of the largest indoor venues in KPK. Ideal for grand Pashtun wedding celebrations with massive capacity.',
                'phone' => '+92-91-9216789',
                'rating' => 4.2,
            ],
            [
                'name' => 'Rose Palace Marquee',
                'location' => 'GT Road, Hayatabad Phase 7, Peshawar',
                'capacity' => 800,
                'base_price' => 280000,
                'status' => 'active',
                'images' => json_encode([]),
                'latitude' => 33.9950,
                'longitude' => 71.4920,
                'city' => 'Peshawar',
                'description' => 'A beautifully decorated marquee in heart of Hayatabad known for elegant floral arrangements, premium sound system, and traditional Pashtun hospitality.',
                'phone' => '+92-91-5821234',
                'rating' => 4.5,
            ],
            [
                'name' => 'Marhaba Banquet Hall',
                'location' => 'Ring Road, Near Chamkani, Peshawar',
                'capacity' => 600,
                'base_price' => 200000,
                'status' => 'active',
                'images' => json_encode([]),
                'latitude' => 34.0165,
                'longitude' => 71.6520,
                'city' => 'Peshawar',
                'description' => 'Modern banquet hall with affordable pricing and quality catering. Popular choice for middle-class families seeking elegance on a budget.',
                'phone' => '+92-91-2561890',
                'rating' => 4.0,
            ],
            [
                'name' => 'Grand Taj Marquee',
                'location' => 'Warsak Road, Peshawar',
                'capacity' => 1000,
                'base_price' => 400000,
                'status' => 'active',
                'images' => json_encode([]),
                'latitude' => 34.0310,
                'longitude' => 71.5480,
                'city' => 'Peshawar',
                'description' => 'Premium wedding venue with Mughal-inspired architecture, garden area for outdoor events, and a dedicated bridal suite. Expert in handling Barat and Walima.',
                'phone' => '+92-91-2891567',
                'rating' => 4.6,
            ],

            // ========= REAL WEDDING HALLS - KOHAT =========
            [
                'name' => 'Royal Palace Marquee',
                'location' => 'Hangu Road, Kohat City',
                'capacity' => 700,
                'base_price' => 180000,
                'status' => 'active',
                'images' => json_encode([]),
                'latitude' => 33.5890,
                'longitude' => 71.4426,
                'city' => 'Kohat',
                'description' => 'Kohat\'s top wedding venue with royal-themed decor, spacious parking, and traditional Pashtun food. Perfect for grand family celebrations.',
                'phone' => '+92-922-5129876',
                'rating' => 4.4,
            ],
            [
                'name' => 'Grand Marquee Kohat',
                'location' => 'KDA Scheme, Main Kohat Road',
                'capacity' => 500,
                'base_price' => 150000,
                'status' => 'active',
                'images' => json_encode([]),
                'latitude' => 33.5850,
                'longitude' => 71.4390,
                'city' => 'Kohat',
                'description' => 'Affordable yet elegant wedding hall with modern lighting, sound system, and in-house catering specializing in Chapli Kebab and local delicacies.',
                'phone' => '+92-922-5143210',
                'rating' => 4.1,
            ],
            [
                'name' => 'Al-Noor Banquet Hall',
                'location' => 'Rawalpindi Road, Kohat',
                'capacity' => 400,
                'base_price' => 120000,
                'status' => 'active',
                'images' => json_encode([]),
                'latitude' => 33.5870,
                'longitude' => 71.4500,
                'city' => 'Kohat',
                'description' => 'Beautiful banquet hall with Islamic-themed decor and separate arrangements for men and women. Known for excellent service and traditional hospitality.',
                'phone' => '+92-922-5198765',
                'rating' => 4.3,
            ],
            [
                'name' => 'Kohat Continental',
                'location' => 'Jarma Road, Kohat Cantt',
                'capacity' => 600,
                'base_price' => 220000,
                'status' => 'active',
                'images' => json_encode([]),
                'latitude' => 33.5910,
                'longitude' => 71.4480,
                'city' => 'Kohat',
                'description' => 'Premium venue near the Cantonment area offering a mix of modern and traditional ambiance. Features outdoor lawn and indoor climate-controlled hall.',
                'phone' => '+92-922-5156789',
                'rating' => 4.5,
            ],
            [
                'name' => 'Diamond Marquee',
                'location' => 'Bannu Road, Kohat',
                'capacity' => 350,
                'base_price' => 100000,
                'status' => 'active',
                'images' => json_encode([]),
                'latitude' => 33.5830,
                'longitude' => 71.4350,
                'city' => 'Kohat',
                'description' => 'Budget-friendly wedding hall with clean facilities and good food. Ideal for small to medium-sized family gatherings and Mehndi events.',
                'phone' => '+92-922-5187654',
                'rating' => 3.9,
            ],
        ];

        foreach ($halls as $hall) {
            Hall::create($hall);
        }

        // Seed Customers
        $customers = [
            ['name' => 'Khan Wali Muhammad', 'phone' => '+923001234567', 'cnic' => '42201-1234567-1', 'email' => 'wali.khan@example.com'],
            ['name' => 'Sara Afridi', 'phone' => '+923217654321', 'cnic' => '35201-7654321-2', 'email' => 'sara.afridi@example.com'],
            ['name' => 'Zaid Khattak', 'phone' => '+923339988776', 'cnic' => '17301-9988776-3', 'email' => 'zaid.khattak@example.com'],
            ['name' => 'Ayesha Bangash', 'phone' => '+923455544332', 'cnic' => '61101-5544332-4', 'email' => 'ayesha.bangash@example.com'],
            ['name' => 'Pashtun Khan', 'phone' => '+923009876543', 'cnic' => '42201-9876543-5', 'email' => 'pashtun.khan@example.com'],
            ['name' => 'Fatima Yousafzai', 'phone' => '+923121234567', 'cnic' => '35201-1234567-6', 'email' => 'fatima.y@example.com'],
        ];

        foreach ($customers as $customer) {
            Customer::create($customer);
        }

        // Seed Bookings
        $bookings = [
            ['customer_id' => 1, 'hall_id' => 1, 'event_type' => 'Barat', 'event_date' => '2026-05-12', 'guest_count' => 800, 'total_price' => 550000, 'advance_paid' => 250000, 'status' => 'confirmed'],
            ['customer_id' => 2, 'hall_id' => 6, 'event_type' => 'Walima', 'event_date' => '2026-05-15', 'guest_count' => 500, 'total_price' => 180000, 'advance_paid' => 50000, 'status' => 'pending'],
            ['customer_id' => 3, 'hall_id' => 3, 'event_type' => 'Mehndi', 'event_date' => '2026-05-18', 'guest_count' => 300, 'total_price' => 150000, 'advance_paid' => 80000, 'status' => 'confirmed'],
            ['customer_id' => 4, 'hall_id' => 8, 'event_type' => 'Barat', 'event_date' => '2026-06-20', 'guest_count' => 350, 'total_price' => 120000, 'advance_paid' => 30000, 'status' => 'pending'],
            ['customer_id' => 5, 'hall_id' => 5, 'event_type' => 'Walima', 'event_date' => '2026-06-25', 'guest_count' => 700, 'total_price' => 400000, 'advance_paid' => 200000, 'status' => 'confirmed'],
            ['customer_id' => 6, 'hall_id' => 9, 'event_type' => 'Mehndi', 'event_date' => '2026-07-01', 'guest_count' => 400, 'total_price' => 220000, 'advance_paid' => 100000, 'status' => 'confirmed'],
        ];

        foreach ($bookings as $booking) {
            Booking::create($booking);
        }

        // Seed Payments
        $payments = [
            ['booking_id' => 1, 'amount' => 250000, 'payment_method' => 'Bank Transfer', 'type' => 'advance', 'status' => 'completed'],
            ['booking_id' => 2, 'amount' => 50000, 'payment_method' => 'Cash', 'type' => 'advance', 'status' => 'completed'],
            ['booking_id' => 3, 'amount' => 80000, 'payment_method' => 'JazzCash', 'type' => 'advance', 'status' => 'completed'],
            ['booking_id' => 4, 'amount' => 30000, 'payment_method' => 'Easypaisa', 'type' => 'advance', 'status' => 'completed'],
            ['booking_id' => 5, 'amount' => 200000, 'payment_method' => 'Bank Transfer', 'type' => 'advance', 'status' => 'completed'],
            ['booking_id' => 6, 'amount' => 100000, 'payment_method' => 'Cash', 'type' => 'advance', 'status' => 'completed'],
        ];

        foreach ($payments as $payment) {
            Payment::create($payment);
        }
    }
}
