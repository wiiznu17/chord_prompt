// //import { initDatabase } from '@/lib/init-db';
// import { NextResponse } from 'next/server';
// import { User } from '@/lib/models/user';
// import { sequelize } from '@/lib/db';

// export async function PUT(req: Request, { params }: { params: { id: string } }) {
//   //await initDatabase();
//   await sequelize.sync();
//   const body = await req.json();
//   const user = await User.findByPk(params.id);
//   if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

//   await user.update(body);
//   return NextResponse.json(user);
// }

// export async function DELETE(_: Request, { params }: { params: { id: string } }) {
//   await sequelize.sync();
//   const user = await User.findByPk(params.id);
//   if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

//   await user.destroy();
//   return NextResponse.json({ success: true });
// }
