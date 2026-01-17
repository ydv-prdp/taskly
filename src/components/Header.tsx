import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/config';
import { ChevronDown, LogOut, User } from 'lucide-react';

interface HeaderProps {
    displayName: string | null;
}

export default function Header({ displayName }: HeaderProps) {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const navigate = useNavigate();
    const handleSignOut = () => signOut(auth);

    return (
        <header style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '2rem 1rem',
            maxWidth: '1000px',
            margin: '0 auto',
            position: 'relative',
            zIndex: 100
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                    background: 'var(--primary)',
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <span style={{ color: 'white', fontWeight: 'bold' }}>✓</span>
                </div>
                <h1 style={{ fontSize: '1.25rem', fontWeight: '700' }}>Taskly</h1>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    {format(new Date(), 'EEEE, MMM d')}
                </span>

                <div style={{ position: 'relative' }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        cursor: 'pointer',
                    }} onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
                        <div style={{
                            background: '#f97316',
                            color: 'white',
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '0.75rem',
                            fontWeight: '700'
                        }}>
                            {displayName?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
                        </div>
                        <span style={{ fontWeight: '700', fontSize: '0.875rem', textTransform: 'uppercase' }}>
                            {displayName || 'User'}
                        </span>
                        <ChevronDown size={16} style={{
                            transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.2s'
                        }} />
                    </div>

                    {isDropdownOpen && (
                        <>
                            <div
                                style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: -1 }}
                                onClick={() => setIsDropdownOpen(false)}
                            />
                            <div className="card" style={{
                                position: 'absolute',
                                top: '100%',
                                right: 0,
                                marginTop: '0.75rem',
                                width: '180px',
                                padding: '0.5rem',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '0.25rem',
                                boxShadow: 'var(--shadow-lg)',
                                border: '1px solid #e5e7eb',
                                background: 'white',
                                zIndex: 10
                            }}>
                                <button style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    padding: '0.75rem',
                                    borderRadius: '8px',
                                    fontSize: '0.875rem',
                                    fontWeight: '500',
                                    color: 'var(--text-main)',
                                    textAlign: 'left',
                                    width: '100%',
                                    transition: 'background 0.2s'
                                }} onMouseEnter={(e) => (e.currentTarget.style.background = '#f9fafb')}
                                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                                    onClick={() => {
                                        setIsDropdownOpen(false);
                                        navigate('/profile');
                                    }}>
                                    <User size={16} color="var(--text-secondary)" />
                                    View Profile
                                </button>
                                <button style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    padding: '0.75rem',
                                    borderRadius: '8px',
                                    fontSize: '0.875rem',
                                    fontWeight: '500',
                                    color: '#ef4444',
                                    textAlign: 'left',
                                    width: '100%',
                                    transition: 'background 0.2s'
                                }} onMouseEnter={(e) => (e.currentTarget.style.background = '#fef2f2')}
                                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                                    onClick={handleSignOut}>
                                    <LogOut size={16} color="#ef4444" />
                                    Logout
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}
