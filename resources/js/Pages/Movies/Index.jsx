import { useState } from 'react';
import { Link, useForm } from '@inertiajs/react';
import Navbar from '../../Components/Navbar';
import MovieCard from '../../Components/MovieCard';

export default function Index({ grouped }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [minRating, setMinRating] = useState(0);

    // Flatten all movies from grouped object into one array for searching
    const allMovies = Object.values(grouped).flat();

    const filteredMovies = allMovies.filter(movie =>
        movie.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
        parseFloat(movie.rating) >= minRating
    );

    // If searching, show flat results; if not, show grouped by category
    const isSearching = searchTerm.trim() !== '';

    return (
        <div className="min-h-screen bg-black text-white">
            <Navbar />

            <main className="pt-24 pb-16 px-6 md:px-16 max-w-screen-2xl mx-auto">

           
                <div className="mb-8">
                    <h1
                        className="text-4xl md:text-5xl text-white mb-2 text-center"
                        style={{ fontFamily: 'Times New Roman, serif' }}
                    >
                        Welcome to <span className="text-red-600">DramaHao</span>
                    </h1>
                    <p className="text-zinc-500 text-sm text-center" style={{ fontFamily: 'Arial, sans-serif' }}>
                        Watch your favorite romantic chinese dramas here!
                    </p>
                </div>

                {/* Search */}
                <div className="mb-10 w-full max-w-lg mx-auto flex gap-2">
                    <input
                    type="text"
                    placeholder="Search dramas..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-1 bg-zinc-900 border border-zinc-700 text-white text-sm px-4 py-2.5 rounded focus:outline-none focus:border-red-600 transition-colors"
                    style={{ fontFamily: 'Arial, sans-serif' }}
                    />
                   <select
                    value={minRating}
                    onChange={(e) => setMinRating(Number(e.target.value))}
                    className="bg-zinc-900 border border-zinc-700 text-zinc-400 text-sm px-3 py-2.5 rounded focus:outline-none focus:border-red-600 transition-colors"
                    style={{ fontFamily: 'Arial, sans-serif' }}
                    >
                    <option value={0}>All Ratings</option>
                    <option value={7}>★ 7+</option>
                    <option value={8}>★ 8+</option>
                    <option value={9}>★ 9+</option>
                </select>
            </div>

       
                {isSearching && (
                    <>
                        <h2
                            className="text-white text-xl mb-4 border-l-4 border-red-600 pl-3"
                            style={{ fontFamily: 'Times New Roman, serif' }}
                        >
                            Results for "{searchTerm}"
                        </h2>
                        {filteredMovies.length === 0 ? (
                            <p className="text-zinc-500 text-sm" style={{ fontFamily: 'Arial, sans-serif' }}>
                                No dramas found matching "{searchTerm}".
                            </p>
                        ) : (
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                                {filteredMovies.map(movie => (
                                    <MovieCard key={movie.id} movie={movie} />
                                ))}
                            </div>
                        )}
                    </>
                )}

        
                {!isSearching && Object.entries(grouped).map(([category, movies]) => {
                    const filteredByRating = movies.filter(movie => parseFloat(movie.rating) >= minRating);
                    if (filteredByRating.length === 0) return null;
                    return (
                        <section key={category} className="mb-12">
                            <h2
                                className="text-white text-xl mb-5 border-l-4 border-red-600 pl-3"
                                style={{ fontFamily: 'Times New Roman, serif' }}
                            >
                                {category}
                            </h2>

                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                                {filteredByRating.map(movie => (
                                    <MovieCard key={movie.id} movie={movie} />
                                ))}
                            </div>
                        </section>
                    );
                })}

            </main>
        </div>
    );
}