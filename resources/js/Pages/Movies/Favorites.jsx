import Navbar from '../../Components/Navbar';
import MovieCard from '../../Components/MovieCard';

export default function Favorites({ grouped }) {
    const categories = Object.keys(grouped);

    return (
        <div className="min-h-screen bg-black text-white">
            <Navbar />
      
            <main className="pt-24 pb-16 px-6 md:px-16 max-w-7xl mx-auto w-full text-center">
                <div className="mb-10">
                    <h1
                        className="text-4xl md:text-5xl text-white mb-2"
                        style={{ fontFamily: 'Times New Roman, serif' }}
                    >
                        My <span className="text-red-600">Favorites</span>
                    </h1>
                    <p className="text-zinc-500 text-sm" style={{ fontFamily: 'Arial, sans-serif' }}>
                        Dramas you have saved to your collection.
                    </p>
                </div>
         
                {categories.length === 0 ? (
                    <p className="text-zinc-500 text-sm text-center" style={{ fontFamily: 'Arial, sans-serif' }}>
                        You haven't favorited any dramas yet.
                    </p>
                    
                ) : (
                    categories.map(category => (
                        <section key={category} className="mb-12">
                            <h2
                                className="text-white text-xl mb-5 border-l-4 border-red-600 pl-3"
                                style={{ fontFamily: 'Times New Roman, serif' }}
                            >
                                {category}
                            </h2>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                                {grouped[category].map(movie => (
                                    <MovieCard key={movie.id} movie={movie} />
                                ))}
                            </div>
                        </section>
                    ))
                )}
            </main>
        </div>
    );
}