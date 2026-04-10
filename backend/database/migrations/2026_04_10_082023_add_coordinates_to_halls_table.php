<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::table('halls', function (Blueprint $table) {
            $table->decimal('latitude', 10, 7)->nullable()->after('images');
            $table->decimal('longitude', 10, 7)->nullable()->after('latitude');
            $table->string('city')->nullable()->after('longitude');
            $table->text('description')->nullable()->after('city');
            $table->string('phone')->nullable()->after('description');
            $table->decimal('rating', 2, 1)->default(4.0)->after('phone');
        });
    }

    public function down()
    {
        Schema::table('halls', function (Blueprint $table) {
            $table->dropColumn(['latitude', 'longitude', 'city', 'description', 'phone', 'rating']);
        });
    }
};
