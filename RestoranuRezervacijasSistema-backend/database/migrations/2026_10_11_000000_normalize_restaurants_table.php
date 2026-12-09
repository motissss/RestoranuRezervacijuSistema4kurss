<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('restarants') && ! Schema::hasTable('restaurants')) {
            Schema::rename('restarants', 'restaurants');
        }

        if (Schema::hasTable('restaurants')
            && Schema::hasColumn('restaurants', 'adress')
            && ! Schema::hasColumn('restaurants', 'address')) {
            Schema::table('restaurants', function (Blueprint $table): void {
                $table->renameColumn('adress', 'address');
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('restaurants')
            && Schema::hasColumn('restaurants', 'address')
            && ! Schema::hasColumn('restaurants', 'adress')) {
            Schema::table('restaurants', function (Blueprint $table): void {
                $table->renameColumn('address', 'adress');
            });
        }

        if (Schema::hasTable('restaurants') && ! Schema::hasTable('restarants')) {
            Schema::rename('restaurants', 'restarants');
        }
    }
};
