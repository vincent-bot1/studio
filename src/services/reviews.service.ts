
'use server';

import { db } from '@/lib/firebase';
import type { Review } from '@/lib/types';
import { collection, addDoc, getDocs, query, where, serverTimestamp } from 'firebase/firestore';
import { analyzeReviewSentiment } from '@/ai/flows/analyze-review-flow';

const reviewsCollection = collection(db, 'reviews');

type CreateReviewInput = Omit<Review, 'id' | 'createdAt' | 'sentiment'>;

// Helper to check if Firebase is configured
function isFirebaseConfigured() {
  return !!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID && process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID !== 'your-project-id';
}

export async function createReview(reviewData: CreateReviewInput): Promise<string> {
    if (!isFirebaseConfigured()) {
        console.warn("Firebase is not configured. Skipping review creation.");
        return new Date().getTime().toString();
    }
    const sentimentResult = await analyzeReviewSentiment(reviewData.comment);

    const docRef = await addDoc(reviewsCollection, { 
        ...reviewData, 
        sentiment: sentimentResult.sentiment,
        createdAt: serverTimestamp() 
    });
    return docRef.id;
}

export async function getReviewsByUser(email: string): Promise<Review[]> {
    if (!isFirebaseConfigured()) {
        console.warn("Firebase is not configured. Returning empty reviews list.");
        return [];
    }
    const q = query(reviewsCollection, where("reviewedUserEmail", "==", email));
    const querySnapshot = await getDocs(q);
    const reviews: Review[] = [];
    querySnapshot.forEach((doc) => {
        const data = doc.data();
        reviews.push({ 
            id: doc.id, 
            ...data,
            // Convert Firestore Timestamp to JS Date
            createdAt: data.createdAt.toDate(),
        } as Review);
    });
    // Sort by most recent first
    return reviews.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}
