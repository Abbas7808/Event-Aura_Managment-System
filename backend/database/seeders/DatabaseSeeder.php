<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Hall;
use App\Models\Customer;
use App\Models\Booking;
use App\Models\Payment;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;

class DatabaseSeeder extends Seeder
{
    public function run()
    {
        // 1. Create Admin User
        User::updateOrCreate(
            ['email' => 'admin@eventaura.com'],
            [
                'name' => 'System Admin',
                'password' => Hash::make('admin123'),
            ]
        );

        // 2. ========= REAL WEDDING HALLS - KPK, ISLAMABAD & PUNJAB =========
        $halls = [
            // Peshawar
            [
                'name' => 'Pearl Continental Marquee',
                'location' => 'Khyber Road, Peshawar Cantt',
                'city' => 'Peshawar',
                'latitude' => 34.012,
                'longitude' => 71.558,
                'capacity' => 1200,
                'base_price' => 550000,
                'status' => 'active',
                'description' => 'Peshawar\'s most prestigious wedding venue with world-class banquet halls.',
                'phone' => '+92-91-2765432',
                'rating' => 4.8,
                'silver_decor_price' => 70000,
                'gold_decor_price' => 150000,
                'vip_decor_price' => 300000,
                'catering_per_head' => 2500,
                'lighting_price' => 40000,
            ],
            [
                'name' => 'Nishtar Hall',
                'location' => 'University Road, Peshawar',
                'city' => 'Peshawar',
                'latitude' => 34.018,
                'longitude' => 71.562,
                'capacity' => 2000,
                'base_price' => 350000,
                'status' => 'active',
                'description' => 'Iconic convention hall and one of the largest indoor venues in KPK.',
                'phone' => '+92-91-9216789',
                'rating' => 4.2,
                'silver_decor_price' => 50000,
                'gold_decor_price' => 100000,
                'vip_decor_price' => 200000,
                'catering_per_head' => 1200,
                'lighting_price' => 30000,
            ],
            [
                'name' => 'Rose Palace Marquee',
                'location' => 'Hayatabad, Peshawar',
                'city' => 'Peshawar',
                'latitude' => 33.982,
                'longitude' => 71.442,
                'capacity' => 800,
                'base_price' => 450000,
                'status' => 'active',
                'description' => 'Elegant floral setups and modern marquee vibes.',
                'phone' => '+92-91-5821234',
                'rating' => 4.5,
                'silver_decor_price' => 60000,
                'gold_decor_price' => 120000,
                'vip_decor_price' => 250000,
                'catering_per_head' => 1800,
                'lighting_price' => 50000,
            ],
            // Islamabad
            [
                'name' => 'Aura Grande Complex',
                'location' => 'E-11/4, Islamabad',
                'city' => 'Islamabad',
                'latitude' => 33.705,
                'longitude' => 72.978,
                'capacity' => 1500,
                'base_price' => 800000,
                'status' => 'active',
                'description' => 'Luxury wedding complex in the heart of Islamabad.',
                'phone' => '+92-51-2223344',
                'rating' => 4.9,
                'silver_decor_price' => 100000,
                'gold_decor_price' => 250000,
                'vip_decor_price' => 500000,
                'catering_per_head' => 3500,
                'lighting_price' => 100000,
            ],
            [
                'name' => 'Serena Marquee',
                'location' => 'G-5, Islamabad',
                'city' => 'Islamabad',
                'latitude' => 33.725,
                'longitude' => 73.098,
                'capacity' => 1000,
                'base_price' => 1200000,
                'status' => 'active',
                'description' => 'The peak of luxury in the capital.',
                'phone' => '+92-51-111133133',
                'rating' => 5.0,
                'silver_decor_price' => 150000,
                'gold_decor_price' => 350000,
                'vip_decor_price' => 700000,
                'catering_per_head' => 4500,
                'lighting_price' => 150000,
            ],
            // Lahore
            [
                'name' => 'Royal Palm Golf & Country Club',
                'location' => 'Canal Bank Road, Lahore',
                'city' => 'Lahore',
                'latitude' => 31.565,
                'longitude' => 74.378,
                'capacity' => 1500,
                'base_price' => 1500000,
                'status' => 'active',
                'description' => 'Exclusive venue with stunning views.',
                'phone' => '+92-42-111602602',
                'rating' => 4.9,
                'silver_decor_price' => 200000,
                'gold_decor_price' => 400000,
                'vip_decor_price' => 800000,
                'catering_per_head' => 5000,
                'lighting_price' => 200000,
            ],
            [
                'name' => 'PC Hotel - Crystal Hall',
                'location' => 'Mall Road, Lahore',
                'city' => 'Lahore',
                'latitude' => 31.554,
                'longitude' => 74.331,
                'capacity' => 800,
                'base_price' => 900000,
                'status' => 'active',
                'description' => 'Classic elegance for grand weddings.',
                'phone' => '+92-42-36360210',
                'rating' => 4.7,
                'silver_decor_price' => 100000,
                'gold_decor_price' => 250000,
                'vip_decor_price' => 450000,
                'catering_per_head' => 3800,
                'lighting_price' => 80000,
            ]
        ];

        foreach ($halls as $hallData) {
            Hall::updateOrCreate(['name' => $hallData['name']], $hallData);
        }

        // 3. Seed Customers
        $customerNames = [
            'Waqas Khan', 'Asad Ali', 'Zaid Afridi', 'Hamza Abbasi', 'Bilal Shah', 
            'Ayesha Khan', 'Fatima Bibi', 'Saima Jan', 'Irfan Khattak', 'Salman Khan',
            'Nadia Ahmed', 'Omar Farooq', 'Sami Ullah', 'Rizwan Ahmed', 'Usman Ghani',
            'Faisal Javed', 'Zubair Mallick', 'Hassan Raza', 'Mehak Ali', 'Kiran Sheikh'
        ];

        foreach ($customerNames as $name) {
            Customer::updateOrCreate(
                ['email' => strtolower(str_replace(' ', '.', $name)) . '@example.com'],
                [
                    'name' => $name,
                    'phone' => '+923' . rand(0, 4) . rand(1000000, 9999999),
                    'cnic' => '42201-' . rand(1000000, 9999999) . '-' . rand(1, 9),
                    'is_vip' => (rand(1, 5) == 1),
                ]
            );
        }

        // 4. Seed Bookings (Strategic Distribution for Better Dashboard Charts)
        $halls_db = Hall::all();
        $customers_db = Customer::all();
        $eventTypes = ['Barat', 'Walima', 'Mehndi', 'Nikah', 'Engagement'];
        $packages = ['Silver', 'Gold', 'VIP'];
        $durations = ['Morning', 'Evening', 'Full Day'];

        // Add 100 bookings across current year to make charts look great
        // We ensure more bookings in recent months for "Active" feeling
        for ($i = 0; $i < 100; $i++) {
            $hall = $halls_db->random();
            $customer = $customers_db->random();
            
            // Random date between 9 months ago and 3 months from now
            $date = Carbon::now()->subMonths(9)->addDays(rand(0, 360));
            $isPast = $date < Carbon::now();
            
            // Booking logic
            if ($isPast) {
                $status = (rand(1, 10) > 2) ? 'completed' : 'cancelled';
            } else {
                $status = (rand(1, 3) == 1) ? 'pending' : (rand(1, 4) == 1 ? 'cancelled' : 'confirmed');
            }

            $guests = rand(100, (int)$hall->capacity);
            $package = $packages[array_rand($packages)];
            
            $decorPrice = 0;
            if ($package == 'Silver') $decorPrice = $hall->silver_decor_price ?? 50000;
            if ($package == 'Gold') $decorPrice = $hall->gold_decor_price ?? 100000;
            if ($package == 'VIP') $decorPrice = $hall->vip_decor_price ?? 200000;

            $hasCatering = (rand(1, 5) > 1); // 80% have catering
            $cateringPrice = $hasCatering ? ($guests * ($hall->catering_per_head ?? 1500)) : 0;
            
            $total = (float)$hall->base_price + $decorPrice + $cateringPrice;
            
            // Advance/Balance logic
            if ($status == 'completed') {
                $advance = $total;
                $balance = 0;
            } elseif ($status == 'cancelled') {
                $advance = (float)$total * 0.1; // 10% non-refundable
                $balance = 0;
            } else {
                $advance = (float)$total * (rand(10, 40) / 100);
                $balance = $total - $advance;
            }

            $booking = Booking::create([
                'customer_id' => $customer->id,
                'hall_id' => $hall->id,
                'event_type' => $eventTypes[array_rand($eventTypes)],
                'event_date' => $date->format('Y-m-d'),
                'guest_count' => $guests,
                'total_price' => $total,
                'advance_paid' => $advance,
                'status' => $status,
                'decoration_package' => $package,
                'has_catering' => $hasCatering,
                'has_lighting' => true,
                'theme_name' => 'Premium Theme',
                'time_duration' => $durations[array_rand($durations)],
                'discount_amount' => (rand(1, 5) == 1) ? rand(5000, 20000) : 0,
                'remaining_balance' => $balance,
            ]);

            // Seed Payments
            if ($advance > 0) {
                Payment::create([
                    'booking_id' => $booking->id,
                    'amount' => $advance,
                    'payment_method' => ['Cash', 'Bank Transfer', 'JazzCash', 'Easypaisa'][rand(0, 3)],
                    'type' => 'advance',
                    'status' => 'completed',
                    'created_at' => $date->copy()->subDays(rand(10, 30)), // Paid before event
                ]);
            }

            if ($status == 'completed' && $balance > 0) {
                Payment::create([
                    'booking_id' => $booking->id,
                    'amount' => $balance,
                    'payment_method' => ['Cash', 'Bank Transfer'][rand(0, 1)],
                    'type' => 'remaining',
                    'status' => 'completed',
                    'created_at' => $date, // Paid on event day
                ]);
            }
        }
    }

}
