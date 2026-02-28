<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Movie extends Model
{
    protected $fillable = [
        'title',
        'category',
        'poster_path',
        'release_year',
        'rating',
        'description',
        'is_favorite',
    ];

    protected $casts = [
        'is_favorite' => 'boolean',
        'rating' => 'float',
    ];
}
