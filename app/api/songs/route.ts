import { NextRequest, NextResponse } from 'next/server';
import { Song } from '@/lib/models/song';
import { sequelize } from '@/lib/db';

export async function GET() {
  try {
    await sequelize.authenticate(); // Ensure the database connection is valid
    await sequelize.sync(); // Sync models with the database
    console.log('get songs voiiii');
    const songs = await Song.findAll();
    return NextResponse.json(songs);
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json({ error: 'Failed to fetch songs' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const song = await Song.create(body);
    return NextResponse.json(song);
  } catch (error) {
    console.error('Error creating user:', error);
    return NextResponse.json({ error: 'Failed to create user' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, ...updateData } = body;

    if (!id) {
      return NextResponse.json({ error: 'User ID is required for update' }, { status: 400 });
    }

    const song = await Song.findByPk(id);
    if (!song) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    await song.update(updateData);
    return NextResponse.json(song);
  } catch (error) {
    console.error('Error updating user:', error);
    return NextResponse.json({ error: 'Failed to update user' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'User ID is required for deletion' }, { status: 400 });
    }

    const song = await Song.findByPk(id);
    if (!song) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    await song.destroy();
    return NextResponse.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    return NextResponse.json({ error: 'Failed to delete user' }, { status: 500 });
  }
}   