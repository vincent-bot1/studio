

import { db } from '@/lib/firebase';
import { Ad } from '@/lib/types';
import { collection, addDoc, getDocs, doc, getDoc, query, updateDoc, increment, where, deleteDoc } from 'firebase/firestore';

const adsCollection = collection(db, 'ads');

export async function createAd(adData: Omit<Ad, 'id' | 'views'>): Promise<string> {
  const docRef = await addDoc(adsCollection, { ...adData, views: 0 });
  return docRef.id;
}

export async function getAds(): Promise<Ad[]> {
    const q = query(adsCollection);
    const querySnapshot = await getDocs(q);
    const ads: Ad[] = [];
    querySnapshot.forEach((doc) => {
        ads.push({ id: doc.id, ...doc.data() } as Ad);
    });
    return ads;
}

export async function getAdsByUser(email: string): Promise<Ad[]> {
    const q = query(adsCollection, where("sellerEmail", "==", email));
    const querySnapshot = await getDocs(q);
    const ads: Ad[] = [];
    querySnapshot.forEach((doc) => {
        ads.push({ id: doc.id, ...doc.data() } as Ad);
    });
    return ads;
}


export async function getAdById(id: string): Promise<Ad | null> {
    const docRef = doc(db, 'ads', id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        // Atomically increment the view count
        try {
           await updateDoc(docRef, {
                views: increment(1)
            });
        } catch(err) {
            // Log the error but don't block the user from seeing the ad
            console.error("Failed to increment view count:", err);
        }
        
        const adData = { id: docSnap.id, ...docSnap.data() } as Ad;
        // If views field doesn't exist, initialize it to 1 for the current view
        if (!adData.views) {
            adData.views = 1;
        } else {
            // The view count from the server will be lagging by 1, so we add it here for immediate UI update.
            adData.views += 1;
        }
        return adData;
    } else {
        return null;
    }
}

export async function deleteAd(adId: string): Promise<void> {
    const adDocRef = doc(db, 'ads', adId);
    await deleteDoc(adDocRef);
}
