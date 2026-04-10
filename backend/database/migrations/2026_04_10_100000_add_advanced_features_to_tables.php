<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        // Update Halls table for pricing logic
        Schema::table('halls', function (Blueprint $table) {
            if (!Schema::hasColumn('halls', 'silver_decor_price')) {
                $table->decimal('silver_decor_price', 10, 2)->default(50000);
                $table->decimal('gold_decor_price', 10, 2)->default(100000);
                $table->decimal('vip_decor_price', 10, 2)->default(200000);
                $table->decimal('catering_per_head', 10, 2)->default(1500);
                $table->decimal('lighting_price', 10, 2)->default(20000);
            }
        });

        // Update Bookings table for packages, themes, balances
        Schema::table('bookings', function (Blueprint $table) {
            if (!Schema::hasColumn('bookings', 'decoration_package')) {
                $table->string('decoration_package')->nullable(); // Silver, Gold, VIP
                $table->boolean('has_catering')->default(false);
                $table->boolean('has_lighting')->default(false);
                $table->string('theme_name')->nullable(); // Mehndi, Barat, Walima
                $table->string('time_duration')->nullable(); // Morning, Evening, Full Day
                $table->decimal('discount_amount', 10, 2)->default(0);
                $table->decimal('remaining_balance', 10, 2)->default(0);
            }
        });

        // Update Customers for VIP status
        Schema::table('customers', function (Blueprint $table) {
            if (!Schema::hasColumn('customers', 'is_vip')) {
                $table->boolean('is_vip')->default(false);
            }
        });
    }

    public function down()
    {
        Schema::table('halls', function (Blueprint $table) {
            $table->dropColumn(['silver_decor_price', 'gold_decor_price', 'vip_decor_price', 'catering_per_head', 'lighting_price']);
        });
        Schema::table('bookings', function (Blueprint $table) {
            $table->dropColumn(['decoration_package', 'has_catering', 'has_lighting', 'theme_name', 'time_duration', 'discount_amount', 'remaining_balance']);
        });
        Schema::table('customers', function (Blueprint $table) {
            $table->dropColumn('is_vip');
        });
    }
};
