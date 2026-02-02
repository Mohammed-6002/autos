import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
      try {
            const posts = await db.post.findMany();
            return NextResponse.json(posts);  
            } catch (error) {
            console.error(error);
            const message = "Fout bij het ophalen van auto's";
            return NextResponse.json({ message }, { status: 500 });
          }
        }