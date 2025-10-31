import { FavoriteDetails } from "@/app/lib/database";

export const favoritesService = {
  getAll: async (): Promise<FavoriteDetails[]> => {
    const res = await fetch("/api/favorites");
    if (!res.ok) throw new Error("Error al obtener pokemones favoritos");
    return res.json();
  },

  add: async (favorite: {
    id: number;
    name: string;
    url: string;
  }): Promise<FavoriteDetails> => {
    const res = await fetch("/api/favorites", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(favorite),
    });
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.error || "Error al añadir el pokemon a favoritos");
    }
    return res.json();
  },

  remove: async (id: number): Promise<void> => {
    const res = await fetch(`/api/favorites/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Error al eliminar el pokemon de favoritos (es el todopoderoso psyduck)");
  },
};