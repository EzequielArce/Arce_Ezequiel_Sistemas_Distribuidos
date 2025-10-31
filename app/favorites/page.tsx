import FavoriteList from '@/components/FavoriteList';
import Link from 'next/link';

export default function FavoritesPage() {
  return (
    <div className="p-6">
      <Link 
        href="/" 
        className="mb-6 inline-block px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
      >
        &larr; Volver
      </Link>

      <h1 className="text-3xl font-bold mb-4">Mis Favoritos</h1>
      
      <FavoriteList />
    </div>
  );
}