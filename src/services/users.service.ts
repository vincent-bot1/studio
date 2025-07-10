
import { db } from '@/lib/firebase';
import type { User } from '@/lib/types';
import { collection, addDoc, getDocs, query, where, serverTimestamp, updateDoc, doc } from 'firebase/firestore';

const usersCollection = collection(db, 'users');

export async function findOrCreateUser(email: string): Promise<User> {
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
    const userDocRef = doc(db, 'users', userId);
    await updateDoc(userDocRef, {
        status: 'inactive'
    });
    // Note: In a real app, you might also want to sign the user out here.
}
