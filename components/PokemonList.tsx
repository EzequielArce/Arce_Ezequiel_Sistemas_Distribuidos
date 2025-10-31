"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import PokemonItem from './PokemonItem';
import axios from "axios";
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { useFavorites, useAddFavorite, useRemoveFavorite } from "@/app/hooks/useFavorites";
import { FavoriteDetails } from "@/app/lib/database";



interface ApiPokemon {
    name: string;
    url: string;
};

// Busco si esta en favoritos
function favIncludes(favorites : FavoriteDetails[] | undefined, name : string) : boolean {
    if(!favorites)
        return false;
    return favorites.some(favorite => favorite.name === name);
}

async function fetchPokemons(limit : number): Promise<ApiPokemon[]>{
    const res = await axios.get(`https://pokeapi.co/api/v2/pokemon/?limit=${limit}`);
    return res.data['results'] as ApiPokemon[];
}

export default function PokemonList() {
    // Obtengo pokemones
    const STRIDE = 20
    const [limit, setLimit] = useState(STRIDE);
    const { data, isLoading, isFetching} = useQuery<ApiPokemon[]>({
        queryKey: ["pokemons", limit], // clave del cache
        queryFn: () => fetchPokemons(limit),
    });

    // Obtengo favoritos (psyduck)
    const favoritesQuery = useFavorites(); 

    const favorites = favoritesQuery.data;
    const isLoadingFav = favoritesQuery.isLoading;

    return (
        <div className="p-6">

            {/* Skeleton mientras carga */}
            {isLoading || isLoadingFav ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {Array.from({ length: limit }).map((_, i) => (
                        <Skeleton key={i} height={100} />
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {data?.map((pokemon) => {
                        const isFavorite = favIncludes(favorites, pokemon.name);
                        return (
                            <PokemonItem 
                                key={pokemon.name} 
                                name={pokemon.name} 
                                url={pokemon.url}
                                isFavorite={isFavorite}  
                            />
                        );
                    })}
                </div>
            )}

            {/* Botón para cargar más */}
            <div className="flex justify-center mt-6">
                <button
                    onClick={() => setLimit((prev) => prev + STRIDE)}
                    disabled={isFetching}
                    className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 disabled:bg-gray-400"
                >
                    {isFetching ? "Cargando..." : "Cargar más"}
                </button>
            </div>
        </div>
    );
}