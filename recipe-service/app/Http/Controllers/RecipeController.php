<?php

namespace App\Http\Controllers;

use App\Models\Recipe;
use Illuminate\Http\Request;
use Exception;

class RecipeController extends Controller
{
    public function index()
    {
        try {
            $recipes = Recipe::all();
            return response()->json($recipes, 200);
        } catch (Exception $e) {
            return response()->json([
                'error' => 'Gagal mengambil data resep',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    public function store(Request $request)
    {
        try {
            $this->validate($request, [
                'name' => 'required|string',
                'ingredients' => 'required|array'
            ]);

            $recipe = Recipe::create([
                'judul' => $request->name,
                'tanggal' => date('Y-m-d'),
                'isi_resep' => json_encode($request->ingredients)
            ]);

            return response()->json([
                'message' => 'Recipe created successfully',
                'data' => $recipe
            ], 201);

        } catch (Exception $e) {
            return response()->json([
                'error' => 'Gagal menyimpan resep',
                'message' => $e->getMessage()
            ], 500);
        }
    }
}