import { cookies } from 'next/headers';

export async function createSession(userId: string) {
    cookies().set('session', userId, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24 * 7, // 1 week
        path: '/',
    });
}

export async function deleteSession() {
    cookies().delete('session');
}

export async function getSession() {
    const session = cookies().get('session');
    return session?.value;
}
