import fs from "fs/promises";
import path from "path";

const DB_PATH = path.join(process.cwd(), "database.json");

export interface FavoriteDetails {
  id: number;
  name: string;
  url: string;
}

class Database {
  private async readDB(): Promise<FavoriteDetails[]> {
    try {
      const data = await fs.readFile(DB_PATH, "utf-8");
      return JSON.parse(data);
    } catch (error) {
      // Si el archivo no existe, devolver array vacío
      return [];
    }
  }

  private async writeDB(data: FavoriteDetails[]): Promise<void> {
    await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2));
  }

  async getAll(): Promise<FavoriteDetails[]> {
    return await this.readDB();
  }

  async getById(id: number): Promise<FavoriteDetails | undefined> {
    const data = await this.readDB();
    return data.find((favorite) => favorite.id === id);
  }

    async create(pokemonData: FavoriteDetails): Promise<FavoriteDetails> {
    const data: FavoriteDetails[] = await this.readDB();

    const newPokemon: FavoriteDetails = {
        ...pokemonData // Todos los datos (id, name, url)
    };

    data.push(newPokemon);

    await this.writeDB(data);

    return newPokemon;
    }

  async delete(id: number): Promise<boolean> {
    const data = await this.readDB();
    const initialLength = data.length;
    const filtered = data.filter((favorite) => favorite.id !== id);
    
    if (filtered.length === initialLength) {
      return false; // No se encontró el elemento
    }
    
    await this.writeDB(filtered);
    return true;
  }
}

export const db = new Database();