import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
// app/api/toggleBookmark/route.js
import { toggleBookmark } from '@/utils/bookmark';
import { NextResponse } from 'next/server';


export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const { poemId, stanzaId } = await request.json();
    const userId = session.user.id;
    const result = await toggleBookmark({ userId, poemId, stanzaId });
    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 500 });
    }
    return NextResponse.json({ message: result.message, data: result.data });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
