import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const currentUser = request.cookies.get('session')?.value;

    if (request.nextUrl.pathname.startsWith('/admin') && !currentUser) {
        // If not logged in and accessing admin, redirect to login
        if (request.nextUrl.pathname === '/admin/login') {
            return NextResponse.next();
        }
        return NextResponse.redirect(new URL('/admin/login', request.url));
    }

    if (request.nextUrl.pathname === '/admin/login' && currentUser) {
        // If logged in and accessing login, redirect to dashboard
        return NextResponse.redirect(new URL('/admin', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*'],
};
