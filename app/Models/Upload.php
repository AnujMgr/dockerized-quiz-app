<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Upload extends Model
{
    protected $fillable = [
        'path',
        'uploadable_id',
        'uploadable_type',
        'type'
    ];

    public static function boot()
    {
        parent::boot();

        self::deleting(function ($item) {
            $upload_count = Upload::where('path', $item->path)->count();
            if ($upload_count == 1) {
                Storage::disk('public')->delete($item->path);
            }
        });
    }

    public function uploadable()
    {
        return $this->morphTo();
    }
}
