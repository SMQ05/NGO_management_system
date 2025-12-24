'use server';

import { db } from '@/lib/db';
import { createSession } from '@/lib/auth';

export async function verifyLogin(email: string, password: string) {
    // In a real app, hash and compare password.
    // For demo, we just check email and direct match "secret" (from db seed)
    const user = db.getUserByEmail(email);

    if (user && user.passwordHash === password) {
        await createSession(user.id);
        return { success: true };
    }

    return { success: false, error: 'Invalid credentials. Try admin@alqaim.org / secret' };
}
