"use client";

import PokemonItem from '@/components/PokemonItem';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { useFavorites } from "@/app/hooks/useFavorites";
import { FavoriteDetails } from "@/app/lib/database";


export default function PokemonList() {

    const favoritesQuery = useFavorites(); 
    const favorites = favoritesQuery.data;
    const isLoadingFav = favoritesQuery.isLoading;

    return (
        <div className="p-6">

            {/* Skeleton mientras carga los favoritos */}
            {isLoadingFav ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <Skeleton key={i} height={100} />
                    ))}
                </div>
            ) : (
                <>
                    {favorites && favorites.length > 0 ? (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {favorites.map((favorite: FavoriteDetails) => {
                                 
                                return (
                                    <PokemonItem 
                                        key={favorite.id}
                                        name={favorite.name} 
                                        url={favorite.url} 
                                        isFavorite={true} 
                                    />
                                );
                            })}
                        </div>
                    ) : (
                        // Sino tenes pokemons favoritos, mal ahi deberia ser psyduck
                        <div className="text-center text-gray-500 mt-10">
                            <p className="text-lg">No tienes ningún Pokémon favorito todavía.</p>
                            <p>Ve a la Pokédex y añade algunos con la estrella.</p>
                        </div>
                    )}
                </>
            )}

        </div>
    );
}