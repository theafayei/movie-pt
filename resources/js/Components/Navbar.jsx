import { Link, usePage } from '@inertiajs/react';

export default function Navbar() {
    const { url } = usePage();

const linkClass = (path) => {
    const isActive = path === '/' ? url === '/' : url.startsWith(path);
    return `text-sm tracking-widest uppercase transition-colors duration-200 ${
        isActive
            ? 'text-red-500 border-b border-red-500 pb-0.5'
            : 'text-gray-400 hover:text-white'
    }`;
};

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-zinc-800 px-8 py-4 flex items-center justify-between">
            <Link href="/" className="text-white font-bold text-xl" style={{ fontFamily: 'Times New Roman, serif' }}>
                Drama<span className="text-red-600">Hao</span>
            </Link>
            <div className="flex gap-8">
                <Link href="/" className={linkClass('/')} style={{ fontFamily: 'Arial, sans-serif' }}>
                    All Dramas
                </Link>
                <Link href="/favorites" className={linkClass('/favorites')} style={{ fontFamily: 'Arial, sans-serif' }}>
                    Favorites
                </Link>
            </div>
        </nav>
    );
}