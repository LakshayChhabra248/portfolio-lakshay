import { useState, useEffect, useCallback } from 'react';
import {
    collection,
    getDocs,
    addDoc,
    deleteDoc,
    updateDoc,
    doc,
    query,
    orderBy,
    Timestamp
} from 'firebase/firestore';
import { db } from '../firebase';

export const useFirestore = (collectionName: string) => {
    const [data, setData] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Fetch all documents
    const getAll = useCallback(async () => {
        setLoading(true);
        try {
            const q = query(collection(db, collectionName), orderBy('createdAt', 'desc'));
            const querySnapshot = await getDocs(q);
            const documents = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setData(documents);
            setError(null);
        } catch (err: any) {
            console.error("Error fetching docs:", err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [collectionName]);

    // Add a document
    const add = async (docData: any) => {
        setLoading(true);
        try {
            // Add server timestamp
            const newDoc = {
                ...docData,
                createdAt: Timestamp.now()
            };
            await addDoc(collection(db, collectionName), newDoc);
            await getAll(); // Refresh list
            return true;
        } catch (err: any) {
            console.error("Error adding doc:", err);
            setError(err.message);
            return false;
        } finally {
            setLoading(false);
        }
    };

    // Delete a document
    const remove = async (id: string) => {
        setLoading(true);
        try {
            await deleteDoc(doc(db, collectionName, id));
            setData(prev => prev.filter(item => item.id !== id));
            return true;
        } catch (err: any) {
            console.error("Error deleting doc:", err);
            setError(err.message);
            return false;
        } finally {
            setLoading(false);
        }
    };

    // Update a document
    const update = async (id: string, docData: any) => {
        setLoading(true);
        try {
            const docRef = doc(db, collectionName, id);
            await updateDoc(docRef, docData);
            await getAll(); // Refresh list
            return true;
        } catch (err: any) {
            console.error("Error updating doc:", err);
            setError(err.message);
            return false;
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getAll();
    }, [getAll]);

    return { data, loading, error, add, remove, update, refresh: getAll };
};
