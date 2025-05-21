import { sequelize } from "@/lib/db";
import { ReqSong } from "@/lib/models/reqSong";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await sequelize.authenticate(); // Ensure the database connection is valid
    await sequelize.sync(); // Sync models with the database
    const body = await req.json();
    const songReq = await ReqSong.create(body);
    return NextResponse.json(songReq);
  } catch (error) {
    console.error('Error creating request:', error);
    return NextResponse.json({ error: 'Failed to create request' }, { status: 500 });
  }
}