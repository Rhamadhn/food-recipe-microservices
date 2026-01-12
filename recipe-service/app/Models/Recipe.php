<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Recipe extends Model
{
    protected $fillable = ['judul', 'tanggal', 'isi_resep'];

    protected $casts = [
    'isi_resep' => 'array',
];
}