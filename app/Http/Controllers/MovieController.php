<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Movie;
use Inertia\Inertia;

class MovieController extends Controller
{
 public function index(Request $request)
    {
        $search = $request->input('search', '');

        $movies = Movie::when($search, function ($query, $search) {
                $query->where('title', 'like', '%' . $search . '%');
            })
            ->orderBy('category')
            ->orderBy('title')
            ->get();

        $grouped = $movies->groupBy('category');

        return Inertia::render('Movies/Index', [
            'grouped' => $grouped,
            'search' => $search,
        ]);
    }

    public function favorites()
    {
        $favorites = Movie::where('is_favorite', true)
            ->orderBy('category')
            ->orderBy('title')
            ->get();

        $grouped = $favorites->groupBy('category');

        return Inertia::render('Movies/Favorites', [
            'grouped' => $grouped,
        ]);
    }

    public function show(Movie $movie)
    {
        return Inertia::render('Movies/Show', [
            'movie' => $movie,
        ]);
    }

    public function toggleFavorite(Movie $movie)
    {
        $movie->update([
            'is_favorite' => !$movie->is_favorite,
        ]);

        return back();
    }
}
