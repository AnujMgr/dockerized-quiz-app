<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Question extends Model
{
    protected $fillable = ['round_id', 'question', 'options', 'answer', 'image'];

    protected $casts = [
        'options' => 'array', // Cast options from JSON to array
    ];

    public function round()
    {
        return $this->belongsTo(Round::class);
    }
}
