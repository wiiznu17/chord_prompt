import { NextRequest, NextResponse } from 'next/server';
import { User } from '@/lib/models/user';
import { sequelize } from '@/lib/db';
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  try {
  await sequelize.authenticate(); // Ensure the database connection is valid
  await sequelize.sync();
  const body = await req.json();
  const { email } = body;
  const existing = await User.findOne({ where: { email } });
  if (existing) {
    return new NextResponse(JSON.stringify({ error: "Email already used" }), { status: 400 });
  }
  const hashedPassword = await bcrypt.hash(body.password, 10);
  body.password = hashedPassword
  const newUser = await User.create(body);
    return NextResponse.json(newUser);
  } catch (error) {
    console.error('Error creating user:', error);
    return NextResponse.json({ error: 'Failed to create user' }, { status: 500 });
  }
}
