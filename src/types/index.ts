export type Priority = 'Low' | 'Medium' | 'High';

export interface Todo {
    id: string;
    title: string;
    description: string;
    completed: boolean;
    createdAt: any;
    ownerId: string; // references users/$uid
    priority: Priority; // Keeping priority as it was in original requirement
}

export interface UserProfile {
    uid: string;
    email: string | null;
    name: string | null;
}
