
'use server';

import { db } from '@/lib/firebase';
import type { User } from '@/lib/types';
import { collection, addDoc, getDocs, query, where, serverTimestamp, updateDoc, doc } from 'firebase/firestore';

const usersCollection = collection(db, 'users');

// Helper to check if Firebase is configured
function isFirebaseConfigured() {
  return !!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID && process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID !== 'your-project-id';
}

export async function findOrCreateUser(email: string): Promise<User> {
    if (!isFirebaseConfigured()) {
        console.warn("Firebase is not configured. Creating a mock user for UI testing.");
        // Return a mock user object to allow UI to function
        const mockUser: User = {
            id: 'mock-user-id',
            email,
            isVerified: false,
            status: 'active',
            createdAt: new Date(),
        };
        return mockUser;
    }

    const q = query(usersCollection, where("email", "==", email));
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
        // User exists
        const userDoc = querySnapshot.docs[0];
        const userData = { id: userDoc.id, ...userDoc.data() } as User;
        // Ensure status is active on login
        if (userData.status !== 'active') {
            await updateDoc(doc(db, 'users', userData.id), { status: 'active' });
            userData.status = 'active';
        }
        return userData;
    } else {
        // User does not exist, create new one
        const newUser: Omit<User, 'id'> = {
            email,
            isVerified: false,
            status: 'active',
            createdAt: new Date(),
        };
        const docRef = await addDoc(usersCollection, {
            ...newUser,
            createdAt: serverTimestamp(),
        });
        return { ...newUser, id: docRef.id };
    }
}

/**
 * Performs a soft delete on a user by setting their status to 'inactive'.
 * Their data is maintained for integrity.
 * @param userId The ID of the user to soft-delete.
 */
export async function deleteUser(userId: string): Promise<void> {
    if (!isFirebaseConfigured()) {
        console.warn("Firebase is not configured. Skipping user deletion.");
        return;
    }
    const userDocRef = doc(db, 'users', userId);
    await updateDoc(userDocRef, {
        status: 'inactive'
    });
    // Note: In a real app, you might also want to sign the user out here.
}
