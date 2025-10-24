"use client";

import { useEffect, useState } from "react";
import PokemonItem from './PokemonItem';
import axios from "axios";
import PokemonSkeleton from './PokemonSkeleton'

type ApiPokemon = {
  name: string;
  url: string;
};

async function getFirstPokemons(limit : number, offSet : number) {
    try {
        let respuesta = await axios.get("https://pokeapi.co/api/v2/pokemon/?limit=" + limit + "&offset=" + offSet);
        return respuesta.data['results'] as ApiPokemon[];
    } catch(e) {
        console.error(e);
        return [];
    }
}

export default function PokemonList() {

    const [pokemons,setPokemons] = useState<ApiPokemon[]>([])
    const [loading, setLoading] = useState(true);
    
    // Montar
    useEffect(() => {

        const fetchData = async () => {
        setLoading(true); // mostrar skeleton
        const data = await getFirstPokemons(30,0);
        const pokemons = data.map((p) => ({name: p.name, url: p.url}));
        setPokemons(pokemons);
        setLoading(false); //ocultar skeleton
        };
        fetchData();
    }, []); // solo se ejecuta al montar

    const gridStyle: React.CSSProperties = {
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '1rem', // Espacio entre tarjetas
    };

      // Renderiza el Skeleton
    if (loading) {
        return (
        <div style={gridStyle}> 
            {Array.from({ length: 30 }).map((_, index) => (
            <PokemonSkeleton key={index} /> //Creo 30 skeletons
            ))}
        </div>
        );
    }

    return (
        <div style={gridStyle}>
        {pokemons.map((pokemon) => (
            <PokemonItem key={pokemon.name} name={pokemon.name} url={pokemon.url} />
        ))}
        </div>
    );
}
