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

public function edit(string $id)
{
    $category = Category::findOrFail($id);

    return Inertia::render('categories/edit', [
        'category' => $category,
    ]);
}

public function update(Request $request, string $id)
{
    $category = Category::findOrFail($id);

    $validated = $request->validate([
        'name' => 'required|string|max:255|unique:categories,name,' . $category->id,
        'description' => 'nullable|string',
    ]);

    $slug = Str::slug($validated['name']);

    $originalSlug = $slug;
    $counter = 2;

    while (
        Category::where('slug', $slug)
            ->where('id', '!=', $category->id)
            ->exists()
    ) {
        $slug = $originalSlug . '-' . $counter;
        $counter++;
    }

    $category->update([
        ...$validated,
        'slug' => $slug,
    ]);

    return redirect()->route('categories.index');
}

public function destroy(string $id)
{
    $category = Category::findOrFail($id);

    $category->delete();

    return redirect()->route('categories.index');
}

}
