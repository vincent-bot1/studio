
'use server';

import { db } from '@/lib/firebase';
import type { User } from '@/lib/types';
import { collection, getDocs, query,getCountFromServer } from 'firebase/firestore';

const usersCollection = collection(db, 'users');
const adsCollection = collection(db, 'ads');


export async function getAllUsers(): Promise<User[]> {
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
    const snapshot = await getCountFromServer(usersCollection);
    return snapshot.data().count;
}

export async function getAdsCount(): Promise<number> {
    const snapshot = await getCountFromServer(adsCollection);
    return snapshot.data().count;
}
