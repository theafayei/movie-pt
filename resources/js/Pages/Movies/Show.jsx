import { useForm, Link } from '@inertiajs/react';
import Navbar from '../../Components/Navbar';

export default function Show({ movie }) {
    const { patch, processing } = useForm();

    const handleFavorite = () => {
        patch(`/movies/${movie.id}/favorite`);
    };

    return (
        <div className="min-h-screen bg-black text-white">
            <Navbar />

            <main className="pt-24 px-6 md:px-12 max-w-4xl mx-auto pb-16">
                <Link
                    href="/"
                    className="text-zinc-500 hover:text-red-400 text-sm mb-8 inline-block transition-colors"
                    style={{ fontFamily: 'Arial, sans-serif' }}
                >
                    ← Back to All Dramas
                </Link>

                <div className="flex flex-col md:flex-row gap-10 mt-4">
                    {/* Poster */}
                    <div className="w-full md:w-64 flex-shrink-0">
                        <div className="w-full aspect-[2/3] bg-zinc-800 rounded overflow-hidden">
                            {movie.poster_path ? (
                                <img
                                    src={movie.poster_path}
                                    alt={movie.title}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                    <span className="text-zinc-600 text-xs" style={{ fontFamily: 'Arial, sans-serif' }}>
                                        No Poster
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Details */}
                    <div className="flex flex-col gap-4">
                        <span
                            className="text-xs text-red-500 uppercase tracking-widest"
                            style={{ fontFamily: 'Arial, sans-serif' }}
                        >
                            {movie.category}
                        </span>

                        <h1
                            className="text-3xl text-white leading-snug"
                            style={{ fontFamily: 'Times New Roman, serif' }}
                        >
                            {movie.title}
                        </h1>

                        <div className="flex gap-4 text-sm text-zinc-400" style={{ fontFamily: 'Arial, sans-serif' }}>
                            <span>{movie.release_year}</span>
                            <span className="text-red-500">★ {movie.rating}</span>
                        </div>

                        <p
                            className="text-zinc-400 text-sm leading-relaxed max-w-prose"
                            style={{ fontFamily: 'Arial, sans-serif' }}
                        >
                            {movie.description}
                        </p>

                        <button
                            onClick={handleFavorite}
                            disabled={processing}
                            className={`mt-2 w-fit px-6 py-2 rounded text-sm uppercase tracking-widest font-semibold border transition-colors ${
                                movie.is_favorite
                                    ? 'border-red-600 text-red-500 hover:bg-red-600 hover:text-white'
                                    : 'border-zinc-600 text-zinc-400 hover:border-red-600 hover:text-red-400'
                            }`}
                            style={{ fontFamily: 'Arial, sans-serif' }}
                        >
                            {movie.is_favorite ? '♥ Remove from Favorites' : '♡ Add to Favorites'}
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}