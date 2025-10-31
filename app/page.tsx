import Link from 'next/link';
import Image from 'next/image'; 

export default function SelectionPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-4xl font-bold text-gray-800 mb-10">Bienvenido</h1>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Enlace para la página de los favoritos */}
        <Link 
          href="/favorites"
          className="flex flex-col items-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1"
        >
          <Image 
            src="/images/star-icon.png"
            alt="Ir a Favoritos"
            width={150} 
            height={150}
            className="mb-4"
          />
          <span className="text-xl font-semibold text-gray-700">Mis Favoritos</span>
        </Link>

        {/* Enlace para la página de la Pokedex */}
        <Link 
          href="/pokedex"
          className="flex flex-col items-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1"
        >
          <Image 
            src="/images/pokedex-icon.png" 
            alt="Ir a Pokedex"
            width={150} 
            height={150} 
            className="mb-4 rounded-full"
          />
          <span className="text-xl font-semibold text-gray-700">Pokédex</span>
        </Link>
      </div>
    </div>
  );
}
