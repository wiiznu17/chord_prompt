import { NextRequest, NextResponse } from 'next/server';
import { User } from '@/lib/models/user';
import { sequelize } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    await sequelize.authenticate(); // Ensure the database connection is valid
    await sequelize.sync({alter: true}); // Sync models with the database
    const body = await req.json();
    const user = await User.create(body);
    return NextResponse.json(user);
  } catch (error) {
    console.error('Error creating user:', error);
    return NextResponse.json({ error: 'Failed to create user' }, { status: 500 });
  }
}