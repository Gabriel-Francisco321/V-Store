<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Override;

class Product extends Model
{
    protected $fillable = [
        "name",
        "slug",
        "description",
        "price",
        "stock",
        "image",
        "is_active"
    ];

    protected function casts()
    {
        return [
            "price" => "decimal:2",
            "is_active" => "boolean",
            "stock" => "integer"
        ];     
    }
}
