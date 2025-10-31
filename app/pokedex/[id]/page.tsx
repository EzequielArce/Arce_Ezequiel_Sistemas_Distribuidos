import Link from "next/link";
import { notFound } from "next/navigation";


type PokemonDetails = {
  id: number;
  name: string;
  sprites: {
    front_default: string;
  };
  types: { type: { name: string } }[];
  height: number;
  weight: number;
};

async function getPokemonDetails(id: string): Promise<PokemonDetails | null> {
  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}` , {
      cache: "no-store",
    });

    if (!res.ok) return null;
    return await res.json();
  } catch (e) {
    console.error("Error al obtener Pokémon:", e);
    return null;
  }
}

export default async function PokemonDetailPage({params,} : {params : Promise<{ id: string }>}) {
  const { id } = await params;
  const pokemon= await getPokemonDetails(id);

  if (!pokemon) {
    notFound();
  }
  
  const image = pokemon.sprites.front_default;

  return (
    <div
      style={{
        textAlign: "center",
        maxWidth: "400px",
        margin: "2rem auto",
        padding: "2rem",
        border: "1px solid #ddd",
        borderRadius: "12px",
        backgroundColor: "#fafafa",
      }}
    >
      <h1 style={{ textTransform: "capitalize", fontSize: "2rem" }}>
        {pokemon.name}
      </h1>

      {image ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "220px", 
            margin: "1rem 0",
          }}
        >
          <img
            src={image}
            alt={pokemon.name}
            style={{
              width: "200px",
              height: "200px",
              objectFit: "contain",
            }}
          />
        </div>
      ) : (
        <p>No hay imagen disponible</p>
      )}

      <p><strong>ID:</strong> {pokemon.id}</p>
      <p><strong>Altura:</strong> {pokemon.height}</p>
      <p><strong>Peso:</strong> {pokemon.weight}</p>

      <h3>Tipos:</h3>
      <ul style={{ listStyle: 'none', padding: 0, display: 'flex', justifyContent: 'center', gap: '0.5rem' }}>
        {pokemon.types.map((t) => (
          <li key={t.type.name} style={{ textTransform: "capitalize", backgroundColor: '#eee', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>
            {t.type.name}
          </li>
        ))}
      </ul>

      <Link
        href="/pokedex"
        style={{
          display: "inline-block",
          marginTop: "1.5rem",
          padding: "0.5rem 1rem",
          backgroundColor: "#E3350D",
          color: "white",
          borderRadius: "6px",
          textDecoration: "none",
        }}
      >
        Volver a la lista
      </Link>
    </div>
  );
}