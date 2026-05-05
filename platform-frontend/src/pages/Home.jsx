import { useState } from 'react';
import { useNavigate } from 'react-router';

const styles = {
    page: {
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
    },
    hero: {
        textAlign: 'center',
        marginBottom: '2.5rem',
    },
    title: {
        fontSize: '2.8rem',
        fontWeight: '700',
        color: '#2c3e50',
        margin: '0 0 0.5rem',
    },
    subtitle: {
        fontSize: '1.1rem',
        color: '#555',
        margin: 0,
    },
    card: {
        background: 'white',
        borderRadius: '12px',
        padding: '2rem 2.5rem',
        boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.2rem',
        minWidth: '340px',
    },
    row: {
        display: 'flex',
        gap: '1rem',
    },
    field: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.3rem',
        flex: 1,
    },
    label: {
        fontSize: '0.8rem',
        fontWeight: '600',
        color: '#888',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
    },
    input: {
        padding: '0.6rem 0.8rem',
        border: '1.5px solid #ddd',
        borderRadius: '6px',
        fontSize: '1rem',
        outline: 'none',
        width: '100%',
        boxSizing: 'border-box',
    },
    button: {
        padding: '0.8rem',
        background: '#2c3e50',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '1rem',
        fontWeight: '600',
        cursor: 'pointer',
        width: '100%',
    },
    error: {
        color: '#e74c3c',
        fontSize: '0.9rem',
        textAlign: 'center',
    },
};

export default function Home() {
    const today = new Date().toISOString().split('T')[0];
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSearch = () => {
        if (!checkIn || !checkOut) {
            setError('Please select both check-in and check-out dates.');
            return;
        }
        if (checkOut <= checkIn) {
            setError('Check-out must be after check-in.');
            return;
        }
        setError('');
        navigate(`/rooms?checkIn=${checkIn}&checkOut=${checkOut}`);
    };

    return (
        <div style={styles.page}>
            <div style={styles.hero}>
                <h1 style={styles.title}>HSLU City Hotel</h1>
                <p style={styles.subtitle}>Your home away from home — book your stay today.</p>
            </div>

            <div style={styles.card}>
                <div style={styles.row}>
                    <div style={styles.field}>
                        <label style={styles.label}>Check-in</label>
                        <input
                            type="date"
                            style={styles.input}
                            min={today}
                            value={checkIn}
                            onChange={e => setCheckIn(e.target.value)}
                        />
                    </div>
                    <div style={styles.field}>
                        <label style={styles.label}>Check-out</label>
                        <input
                            type="date"
                            style={styles.input}
                            min={checkIn || today}
                            value={checkOut}
                            onChange={e => setCheckOut(e.target.value)}
                        />
                    </div>
                </div>

                {error && <p style={styles.error}>{error}</p>}

                <button style={styles.button} onClick={handleSearch}>
                    Search Rooms
                </button>
            </div>
        </div>
    );
}
