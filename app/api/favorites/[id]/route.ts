import { NextResponse } from "next/server";
import { db } from "@/app/lib/database";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params; 
    const idInt = parseInt(id, 10);

    if (isNaN(idInt)) {
      return NextResponse.json(
        { error: "ID inválido" },
        { status: 400 }
      );
    }

    const deleted = await db.delete(idInt);

    if (!deleted) {
      return NextResponse.json(
        { error: "Pokemon favorito no encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Pokemon eliminado de favoritos correctamente" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Error al eliminar el pokemon de favoritos (es psyduck)" },
      { status: 500 }
    );
  }
}