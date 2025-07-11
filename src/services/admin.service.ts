
'use server';

import { db } from '@/lib/firebase';
import type { User } from '@/lib/types';
import { collection, getDocs, query,getCountFromServer } from 'firebase/firestore';

const usersCollection = collection(db, 'users');
const adsCollection = collection(db, 'ads');

// Helper to check if Firebase is configured
function isFirebaseConfigured() {
  return !!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID && process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID !== 'your-project-id';
}

export async function getAllUsers(): Promise<User[]> {
    if (!isFirebaseConfigured()) {
        console.warn("Firebase is not configured. Returning empty users list.");
        return [];
    }
    const q = query(usersCollection);
    const querySnapshot = await getDocs(q);
    const users: User[] = [];
    querySnapshot.forEach((doc) => {
        const data = doc.data();
        users.push({ 
            id: doc.id, 
            ...data,
            createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : new Date(),
        } as User);
    });
    // Sort by most recent first
    return users.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export async function getUsersCount(): Promise<number> {
    if (!isFirebaseConfigured()) {
        console.warn("Firebase is not configured. Returning 0 for user count.");
        return 0;
    }
    const snapshot = await getCountFromServer(usersCollection);
    return snapshot.data().count;
}

export async function getAdsCount(): Promise<number> {
    if (!isFirebaseConfigured()) {
        console.warn("Firebase is not configured. Returning 0 for ads count.");
        return 0;
    }
    const snapshot = await getCountFromServer(adsCollection);
    return snapshot.data().count;
}
