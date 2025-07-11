
'use server';

import { db } from '@/lib/firebase';
import type { Ad } from '@/lib/types';
import { collection, addDoc, getDocs, doc, getDoc, query, updateDoc, increment, where, deleteDoc } from 'firebase/firestore';

const adsCollection = collection(db, 'ads');

// Helper to check if Firebase is configured
function isFirebaseConfigured() {
  return !!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID && process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID !== 'your-project-id';
}

export async function createAd(adData: Omit<Ad, 'id' | 'views'>): Promise<string> {
  if (!isFirebaseConfigured()) {
    console.warn("Firebase is not configured. Skipping ad creation.");
    // Return a mock ID for UI testing purposes
    return new Date().getTime().toString();
  }
  const docRef = await addDoc(adsCollection, { ...adData, views: 0 });
  return docRef.id;
}

export async function getAds(): Promise<Ad[]> {
    if (!isFirebaseConfigured()) {
      console.warn("Firebase is not configured. Returning empty ads list.");
      return []; // Return empty array to prevent crashing
    }
    const q = query(adsCollection);
    const querySnapshot = await getDocs(q);
    const ads: Ad[] = [];
    querySnapshot.forEach((doc) => {
        ads.push({ id: doc.id, ...doc.data() } as Ad);
    });
    return ads;
}

export async function getAdsByUser(email: string): Promise<Ad[]> {
    if (!isFirebaseConfigured()) {
      console.warn("Firebase is not configured. Returning empty ads list.");
      return [];
    }
    const q = query(adsCollection, where("sellerEmail", "==", email));
    const querySnapshot = await getDocs(q);
    const ads: Ad[] = [];
    querySnapshot.forEach((doc) => {
        ads.push({ id: doc.id, ...doc.data() } as Ad);
    });
    return ads;
}


export async function getAdById(id: string): Promise<Ad | null> {
    if (!isFirebaseConfigured()) {
      console.warn("Firebase is not configured. Returning null for ad.");
      // Find a mock ad for local development
      return {
        id: '1',
        title: 'Mock Ad: Please configure Firebase',
        description: 'This is a mock ad because your Firebase project is not configured. Please add your credentials to the .env file.',
        price: 100,
        category: 'Electronics',
        location: 'Nairobi',
        images: ['https://placehold.co/600x400.png'],
        sellerEmail: 'mock@test.com',
        sellerPhone: '0712345678',
        views: 0,
      };
    }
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
    if (!isFirebaseConfigured()) {
      console.warn("Firebase is not configured. Skipping ad deletion.");
      return;
    }
    const adDocRef = doc(db, 'ads', adId);
    await deleteDoc(adDocRef);
}
