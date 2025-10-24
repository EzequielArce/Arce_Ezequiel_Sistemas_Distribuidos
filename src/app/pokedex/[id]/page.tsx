"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { useParams } from "next/navigation"; // Correcto

// Tu tipo está bien, pero 'name' viene de la ruta
type PageParams = {
  id: string;
};

type PokemonDetails = {
  id: number;
  name: string;
  front_default : string
  types: { type: { name: string } }[];
  height: number;
  weight: number;
};

export default function PokemonDetailPage() {
  
  const params = useParams<PageParams>(); 
  const { id } = params;

  const [pokemon, setPokemon] = useState<PokemonDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return; 

    const fetchPokemon = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `https://pokeapi.co/api/v2/pokemon/${id}`
        );
        setPokemon(res.data);
      } catch (e) {
        console.error("Error cargando detalle del Pokémon:", e);
        setPokemon(null);
      } finally {
        setLoading(false);
      }
    };
    fetchPokemon();
  }, [id]); 

  if (loading) {
    return <p style={{ textAlign: "center" }}>Cargando...</p>;
  }

  if (!pokemon) {
    return (
      <div style={{ textAlign: "center" }}>
        <h1>Pokémon no encontrado</h1>
        <Link href="/pokedex">Volver a la lista</Link>
      </div>
    );
  }
  
  // Usar el 'official-artwork' si existe, si no, el 'front_default'
  const image = pokemon.front_default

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