import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import type { Priority } from '../types';

interface AddTaskProps {
    onAdd: (text: string, priority: Priority) => void;
}

export default function AddTask({ onAdd }: AddTaskProps) {
    const [text, setText] = useState('');
    const [priority, setPriority] = useState<Priority>('Medium');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!text.trim()) return;
        onAdd(text, priority);
        setText('');
    };

    const priorities: Priority[] = ['Low', 'Medium', 'High'];

    return (
        <div className="card" style={{ marginBottom: '2rem' }}>
            <form onSubmit={handleSubmit}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <input
                        type="text"
                        placeholder="Add a new task..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        style={{
                            flex: 1,
                            padding: '0.75rem 1rem',
                            borderRadius: '8px',
                            border: '1px solid #e5e7eb',
                            fontSize: '1rem'
                        }}
                    />
                    <button
                        type="submit"
                        style={{
                            background: 'var(--primary)',
                            color: 'white',
                            padding: '0.75rem 1.5rem',
                            borderRadius: '8px',
                            fontWeight: '600',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}
                    >
                        <Plus size={18} /> Add
                    </button>
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <span style={{ fontWeight: 500 }}>Priority:</span>
                    </span>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        {priorities.map((p) => (
                            <button
                                key={p}
                                type="button"
                                onClick={() => setPriority(p)}
                                style={{
                                    padding: '0.4rem 1rem',
                                    borderRadius: '20px',
                                    fontSize: '0.875rem',
                                    fontWeight: '500',
                                    background: priority === p ? `var(--priority-${p.toLowerCase()})` : 'transparent',
                                    color: priority === p ? `var(--priority-${p.toLowerCase()}-text)` : 'var(--text-secondary)',
                                    border: priority === p ? 'none' : '1px solid #e5e7eb'
                                }}
                            >
                                {p}
                            </button>
                        ))}
                    </div>
                </div>
            </form>
        </div>
    );
}
