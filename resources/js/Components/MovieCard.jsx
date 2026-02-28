import { useForm, Link } from '@inertiajs/react';

export default function MovieCard({ movie }) {
    const { patch, processing } = useForm();

    const handleFavorite = (e) => {
        e.preventDefault();
        patch(`/movies/${movie.id}/favorite`);
    };

    return (
        <div className="bg-zinc-900 border border-zinc-800 rounded overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1">

            <div className="w-full aspect-[2/3] bg-zinc-800 overflow-hidden relative">
                <Link href={`/movies/${movie.id}`}>
                    {movie.poster_path ? (
                        <img
                            src={movie.poster_path}
                            alt={movie.title}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center">
                            <span className="text-zinc-600 text-xs text-center px-2" style={{ fontFamily: 'Arial, sans-serif' }}>
                                No Poster
                            </span>
                        </div>
                    )}
                </Link>


                <button
                    onClick={handleFavorite}
                    disabled={processing}
                    className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-full bg-black/60 hover:bg-black/80 transition-colors"
                >
                    <span className={`text-base ${movie.is_favorite ? 'text-red-500' : 'text-zinc-400'}`}>
                        {movie.is_favorite ? '❤︎' : '♡'}
                    </span>
                </button>
            </div>

    
            <div className="p-3 flex flex-col gap-1 flex-1">
                <Link href={`/movies/${movie.id}`}>
                    <h3
                        className="text-white text-sm font-semibold leading-snug hover:text-red-400 transition-colors"
                        style={{ fontFamily: 'Times New Roman, serif' }}
                    >
                        {movie.title}
                    </h3>
                </Link>

                <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-zinc-400 text-xs" style={{ fontFamily: 'Arial, sans-serif' }}>
                        {movie.release_year}
                    </span>
                    <span className="text-red-500 text-xs font-semibold" style={{ fontFamily: 'Arial, sans-serif' }}>
                        ★ {movie.rating}
                    </span>
                </div>

                <p className="text-zinc-500 text-xs leading-relaxed line-clamp-3 mt-1" style={{ fontFamily: 'Arial, sans-serif' }}>
                    {movie.description}
                </p>

            </div>
        </div>
    );
}