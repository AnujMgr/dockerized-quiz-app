<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Round extends Model
{
    protected $fillable = ['name', 'description', 'type'];

    public function quizzes()
    {
        return $this->belongsToMany(Quiz::class);
    }

    public function questions()
    {
        return $this->hasMany(Question::class);
    }
}
