import { CheckCircle, Circle, Trash2 } from 'lucide-react';
import type { Todo } from '../types';

interface TodoItemProps {
    todo: Todo;
    onToggle: (id: string, completed: boolean) => void;
    onDelete: (id: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
    const priorityStyles = {
        Low: { bg: 'var(--priority-low)', text: 'var(--priority-low-text)' },
        Medium: { bg: 'var(--priority-medium)', text: 'var(--priority-medium-text)' },
        High: { bg: 'var(--priority-high)', text: 'var(--priority-high-text)' },
    };

    return (
        <div className="card" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '1rem',
            padding: '1rem 1.5rem',
            opacity: todo.completed ? 0.6 : 1
        }}>
            <button onClick={() => onToggle(todo.id, todo.completed)} style={{ color: todo.completed ? 'var(--primary)' : 'var(--text-muted)' }}>
                {todo.completed ? <CheckCircle size={24} fill="var(--primary-light)" /> : <Circle size={24} />}
            </button>

            <span style={{
                flex: 1,
                fontSize: '1rem',
                fontWeight: '500',
                textDecoration: todo.completed ? 'line-through' : 'none',
                color: todo.completed ? 'var(--text-muted)' : 'var(--text-main)'
            }}>
                {todo.title}
            </span>

            <span style={{
                padding: '0.25rem 0.75rem',
                borderRadius: '12px',
                fontSize: '0.75rem',
                fontWeight: '600',
                ...priorityStyles[todo.priority]
            }}>
                {todo.priority}
            </span>

            <button
                onClick={() => onDelete(todo.id)}
                style={{ color: 'var(--text-muted)', marginLeft: '0.5rem' }}
                className="delete-btn"
            >
                <Trash2 size={18} />
            </button>
        </div>
    );
}
