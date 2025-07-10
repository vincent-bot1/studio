
import { db } from '@/lib/firebase';
import type { Review } from '@/lib/types';
import { collection, addDoc, getDocs, query, where, serverTimestamp } from 'firebase/firestore';
import { analyzeReviewSentiment } from '@/ai/flows/analyze-review-flow';

const reviewsCollection = collection(db, 'reviews');

type CreateReviewInput = Omit<Review, 'id' | 'createdAt' | 'sentiment'>;

export async function createReview(reviewData: CreateReviewInput): Promise<string> {
    const sentimentResult = await analyzeReviewSentiment(reviewData.comment);

    const docRef = await addDoc(reviewsCollection, { 
        ...reviewData, 
        sentiment: sentimentResult.sentiment,
        createdAt: serverTimestamp() 
    });
    return docRef.id;
}

export async function getReviewsByUser(email: string): Promise<Review[]> {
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
