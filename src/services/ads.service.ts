
import { db } from '@/lib/firebase';
import { Ad } from '@/lib/types';
import { collection, addDoc, getDocs, doc, getDoc, query } from 'firebase/firestore';

const adsCollection = collection(db, 'ads');

export async function createAd(adData: Omit<Ad, 'id'>): Promise<string> {
  const docRef = await addDoc(adsCollection, adData);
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

export async function getAdById(id: string): Promise<Ad | null> {
    const docRef = doc(db, 'ads', id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as Ad;
    } else {
        return null;
    }
}
