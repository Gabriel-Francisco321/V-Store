<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class CategoryController extends Controller
{
    public function index()
    {
       $categories = Category::query()
           ->withCount('products')
           ->latest()
           ->get();

       return Inertia::render('categories/index', [
          'categories' => $categories,
       ]);
     }

    public function create()
    {
        return Inertia::render('categories/create');
    }

public function store(Request $request)
{
    $validated = $request->validate([
        'name' => 'required|string|max:255|unique:categories,name',
        'description' => 'nullable|string',
    ]);

    $slug = Str::slug($validated['name']);

    $originalSlug = $slug;
    $counter = 2;

    while (Category::where('slug', $slug)->exists()) {
        $slug = $originalSlug . '-' . $counter;
        $counter++;
    }

    Category::create([
        ...$validated,
        'slug' => $slug,
    ]);

    return redirect()->route('categories.index');
}
}
