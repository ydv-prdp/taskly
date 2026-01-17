import { useState, useEffect } from 'react';
import { collection, query, where, onSnapshot, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase/config';
import type { Todo, Priority } from '../types';

export function useTodos(userId: string | undefined) {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!userId) {
            setTodos([]);
            setLoading(false);
            return;
        }

        const q = query(
            collection(db, 'todos'),
            where('ownerId', '==', userId)
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const todoData: Todo[] = [];
            snapshot.forEach((doc) => {
                todoData.push({ id: doc.id, ...doc.data() } as Todo);
            });
            setTodos(todoData);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [userId]);

    const addTodo = async (title: string, priority: Priority) => {
        if (!userId) {
            console.error("No userId found in addTodo");
            return;
        }
        try {
            await addDoc(collection(db, 'todos'), {
                title,
                description: '', // Adding empty description as per schema
                completed: false,
                ownerId: userId,
                createdAt: serverTimestamp(),
                priority,
            });
            console.log("Task added successfully");
        } catch (err: any) {
            console.error("Firestore Add Error:", err.code, err.message);
            alert("Error adding task: " + err.message);
        }
    };

    const toggleTodo = async (id: string, completed: boolean) => {
        try {
            const todoRef = doc(db, 'todos', id);
            await updateDoc(todoRef, { completed: !completed });
        } catch (err: any) {
            console.error("Firestore Update Error:", err.code, err.message);
        }
    };

    const deleteTodo = async (id: string) => {
        try {
            const todoRef = doc(db, 'todos', id);
            await deleteDoc(todoRef);
        } catch (err: any) {
            console.error("Firestore Delete Error:", err.code, err.message);
        }
    };

    return { todos, loading, addTodo, toggleTodo, deleteTodo };
}
