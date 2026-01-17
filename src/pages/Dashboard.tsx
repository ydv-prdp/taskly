import { useState } from 'react';
import Header from '../components/Header';
import AddTask from '../components/AddTask';
import TodoItem from '../components/TodoItem';
import { useTodos } from '../hooks/useTodos';
import { auth } from '../firebase/config';
import { Circle, CheckCircle, TrendingUp } from 'lucide-react';

export default function Dashboard() {
    const user = auth.currentUser;
    const { todos, addTodo, toggleTodo, deleteTodo } = useTodos(user?.uid);
    const [filter, setFilter] = useState<'All' | 'Pending' | 'Completed'>('All');

    const filteredTodos = todos.filter(t => {
        if (filter === 'Pending') return !t.completed;
        if (filter === 'Completed') return t.completed;
        return true;
    });

    const stats = {
        total: todos.length,
        completed: todos.filter(t => t.completed).length,
        progress: todos.length > 0 ? Math.round((todos.filter(t => t.completed).length / todos.length) * 100) : 0
    };

    const getTimeGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good morning';
        if (hour < 18) return 'Good afternoon';
        return 'Good evening';
    };

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-app)' }}>
            <Header displayName={user?.displayName || 'User'} />

            <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 1rem 4rem' }}>
                <section style={{ margin: '2rem 0' }}>
                    <h2 style={{ fontSize: '2rem', fontWeight: '800' }}>
                        {getTimeGreeting()}, {user?.displayName?.split(' ')[0].toUpperCase() || 'USER'}!
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                        What would you like to accomplish today?
                    </p>
                </section>

                <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                    <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ background: '#fff7ed', padding: '0.75rem', borderRadius: '12px' }}>
                            <Circle color="#f97316" size={24} />
                        </div>
                        <div>
                            <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>{stats.total}</div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Total Tasks</div>
                        </div>
                    </div>
                    <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ background: '#f0fdf4', padding: '0.75rem', borderRadius: '12px' }}>
                            <CheckCircle color="#22c55e" size={24} />
                        </div>
                        <div>
                            <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>{stats.completed}</div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Completed</div>
                        </div>
                    </div>
                    <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ background: '#fff7ed', padding: '0.75rem', borderRadius: '12px' }}>
                            <TrendingUp color="#f97316" size={24} />
                        </div>
                        <div>
                            <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>{stats.progress}%</div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Progress</div>
                        </div>
                    </div>
                </section>

                <AddTask onAdd={addTodo} />

                <section>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>Your Tasks</h3>
                        <div style={{ background: '#f3f4f6', padding: '0.25rem', borderRadius: '12px', display: 'flex', gap: '0.25rem' }}>
                            {(['All', 'Pending', 'Completed'] as const).map((f) => (
                                <button
                                    key={f}
                                    onClick={() => setFilter(f)}
                                    style={{
                                        padding: '0.4rem 1rem',
                                        borderRadius: '10px',
                                        fontSize: '0.875rem',
                                        fontWeight: '600',
                                        background: filter === f ? 'white' : 'transparent',
                                        boxShadow: filter === f ? 'var(--shadow-sm)' : 'none',
                                        color: filter === f ? 'var(--text-main)' : 'var(--text-secondary)'
                                    }}
                                >
                                    {f} Tasks <span style={{ marginLeft: '0.5rem', opacity: 0.5 }}>
                                        {f === 'All' ? stats.total : f === 'Pending' ? stats.total - stats.completed : stats.completed}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {filteredTodos.map(todo => (
                            <TodoItem
                                key={todo.id}
                                todo={todo}
                                onToggle={toggleTodo}
                                onDelete={deleteTodo}
                            />
                        ))}
                        {filteredTodos.length === 0 && (
                            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                                No tasks found in this category.
                            </div>
                        )}
                    </div>
                </section>
            </main>
        </div>
    );
}
