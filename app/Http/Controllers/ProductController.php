<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Illuminate\Support\Str;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
    */
    public function index()
    {
        // todos os produtos na loja
        $products = Product::query()
            ->where('is_active', true)
            ->latest()
            ->get()
            ->map(fn (Product $product) => [
                'id' => $product->id,
                'name' => $product->name,
                'slug' => $product->slug,
                'price' => $product->price,
                'image' => $product->image
            ]);


        /* Inertia::render(
        'Nome/caminho da página do react em resources/js/pages',
        [Dados a serem enviados]
        );*/
        // Retorna uma página do react e atribui os produtos como Props
        return Inertia::render('products/index', [
            'products' => $products
        ]);

    }



    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render("products/create");
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'description' => 'nullable|string',
            'stock' => 'required|integer|min:0',
            'is_active' => 'required|boolean',
        ]);

        // Gerar o slug automaticamente
        $slug = Str::slug($validated['name']);

        $originalSlug = $slug;
        $counter = 2;

        // verificar se o slug é único
        while (Product::where('slug', $slug)->exists()) {
            $slug = $originalSlug . '-' . $counter;
            $counter++;
        }

        // Criar o produto na base de dados
        Product::create([
            ...$validated,
            'slug' => $slug,
        ]);

        // Redirecionar para a listagem
        return redirect()->route('products.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $product = Product::findOrFail($id);

        return Inertia::render('products/edit', [
            'product' => $product
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $product = Product::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'description' => 'nullable|string',
            'stock' => 'required|integer|min:0',
            'is_active' => 'required|boolean',
        ]);

        $slug = Str::slug($validated['name']);

        $originalSlug = $slug;
        $counter = 2;

        while (
            Product::where('slug', $slug)
                ->where('id', '!=', $product->id)
                ->exists()
        ) {
            $slug = $originalSlug . '-' . $counter;
            $counter++;
        }

        $product->update([
            ...$validated,
            'slug' => $slug,
        ]);

        return redirect()->route('products.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $product = Product::findOrFail($id);
        $product->delete();

        return redirect()->route('products.index');
    }
}
