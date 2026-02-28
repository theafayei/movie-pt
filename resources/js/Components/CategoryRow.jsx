import MovieCard from './MovieCard';

export default function CategoryRow({ category, movies }) {
    return (
        <section className="mb-10">
            <h2
                className="text-white text-xl mb-4 border-l-4 border-red-600 pl-3"
                style={{ fontFamily: 'Times New Roman, serif' }}
            >
                {category}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {movies.map(movie => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </section>
    );
}