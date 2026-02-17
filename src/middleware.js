// middleware.js - Supabase Auth middleware
import { NextResponse } from 'next/server';

export async function middleware(request) {
    return NextResponse.next();
}

export const config = {
    matcher: [
        '/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
    ],
};
