import PokemonList from '@/components/PokemonList';

// Esta página es un Server Component por defecto, lo cual está bien.
// Simplemente renderiza el componente cliente que manejará el estado.
export default function PokedexPage() {
  return (
    <div>
      <PokemonList />
    </div>
  );
}
