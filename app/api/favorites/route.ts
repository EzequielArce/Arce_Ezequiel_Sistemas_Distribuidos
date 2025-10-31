import { NextResponse } from "next/server";
import { db } from '@/app/lib/database';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validación
    if (!body.id) {
      return NextResponse.json(
        { error: "Faltan campos obligatorios: id" },
        { status: 400 }
      );
    }

    if (typeof body.id !== "number" ) {
      return NextResponse.json(
        { error: "Valores incorrectos en id" },
        { status: 400 }
      );
    }

    //creacion del nuevo pokemon en la pseudo base de datos
    const newPokemon = await db.create({
      id: body.id,
      name: body.name,
      url: body.url,
    });
    
    //respuesta
    return NextResponse.json(
      { message: "Pokemon favorito creado exitosamente", data: body },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Error al procesar la solicitud" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const pokemonsFavorities = await db.getAll();
    return NextResponse.json(pokemonsFavorities, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Error al obtener pokemones favoritos" },
      { status: 500 }
    );
  }
}