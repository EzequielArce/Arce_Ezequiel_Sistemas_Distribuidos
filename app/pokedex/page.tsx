import PokemonList from '@/components/PokemonList';
import Link from 'next/link';

// Simplemente renderiza el componente cliente que manejará el estado.
export default function PokedexPage() {
  return (
    <div className="p-6">
      <Link 
        href="/" 
        className="mb-6 inline-block px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
      >
        &larr; Volver
      </Link>
      
      <PokemonList />
    </div>
  );
}
