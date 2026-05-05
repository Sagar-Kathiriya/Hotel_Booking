import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router';
import { getRooms } from '../api/roomService.js';

const styles = {
    page: { padding: '2rem', maxWidth: '900px', margin: '0 auto' },
    header: { marginBottom: '1.5rem' },
    title: { fontSize: '1.8rem', fontWeight: '700', color: '#2c3e50', margin: '0 0 0.3rem' },
    dates: { color: '#888', fontSize: '0.95rem' },
    grid: { display: 'flex', gap: '1.5rem', flexWrap: 'wrap' },
    card: {
        border: '1.5px solid #e0e0e0',
        borderRadius: '10px',
        padding: '1.5rem',
        width: '260px',
        background: 'white',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
    },
    roomType: { fontSize: '1.2rem', fontWeight: '700', color: '#2c3e50', margin: 0 },
    description: { fontSize: '0.9rem', color: '#555', margin: 0 },
    amenities: { fontSize: '0.85rem', color: '#888', fontStyle: 'italic', margin: 0 },
    price: { fontSize: '1.1rem', fontWeight: '600', color: '#27ae60', margin: '0.3rem 0 0' },
    available: { fontSize: '0.85rem', color: '#555' },
    button: {
        marginTop: '0.5rem',
        padding: '0.6rem',
        background: '#2c3e50',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
        fontWeight: '600',
    },
    backButton: {
        marginBottom: '1.5rem',
        padding: '0.5rem 1rem',
        background: 'none',
        border: '1.5px solid #ccc',
        borderRadius: '6px',
        cursor: 'pointer',
        color: '#555',
    },
    status: { color: '#888', marginTop: '2rem' },
    error: { color: '#e74c3c' },
};

function formatDate(dateStr) {
    if (!dateStr) return '';
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function nightsBetween(checkIn, checkOut) {
    const msPerDay = 1000 * 60 * 60 * 24;
    return Math.round((new Date(checkOut) - new Date(checkIn)) / msPerDay);
}

export default function Rooms() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const checkIn = searchParams.get('checkIn');
    const checkOut = searchParams.get('checkOut');

    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!checkIn || !checkOut) return;
        setLoading(true);
        setError(null);
        getRooms(checkIn, checkOut)
            .then(data => {
                setRooms(data);
                setLoading(false);
            })
            .catch(() => {
                setError('Could not load rooms. Make sure the backend is running on port 8080.');
                setLoading(false);
            });
    }, [checkIn, checkOut]);

    if (!checkIn || !checkOut) {
        return (
            <div style={styles.page}>
                <p>No dates selected. <button style={styles.backButton} onClick={() => navigate('/')}>Back to search</button></p>
            </div>
        );
    }

    const nights = nightsBetween(checkIn, checkOut);

    return (
        <div style={styles.page}>
            <button style={styles.backButton} onClick={() => navigate('/')}>← Back to search</button>

            <div style={styles.header}>
                <h2 style={styles.title}>Available Rooms</h2>
                <p style={styles.dates}>
                    {formatDate(checkIn)} → {formatDate(checkOut)} &nbsp;·&nbsp; {nights} night{nights !== 1 ? 's' : ''}
                </p>
            </div>

            {loading && <p style={styles.status}>Loading rooms...</p>}
            {error && <p style={{ ...styles.status, ...styles.error }}>{error}</p>}

            {!loading && !error && rooms.length === 0 && (
                <p style={styles.status}>No rooms available for the selected dates.</p>
            )}

            {!loading && !error && rooms.length > 0 && (
                <div style={styles.grid}>
                    {rooms.map(room => (
                        <div key={room.id} style={styles.card}>
                            <p style={styles.roomType}>{room.displayName}</p>
                            <p style={styles.description}>{room.description}</p>
                            <p style={styles.amenities}>{room.amenities}</p>
                            <p style={styles.price}>CHF {room.pricePerNight} / night</p>
                            <p style={styles.price}>
                                Total: CHF {(room.pricePerNight * nights).toFixed(2)}
                            </p>
                            <p style={styles.available}>{room.availableRooms} room{room.availableRooms !== 1 ? 's' : ''} available</p>
                            <button
                                style={styles.button}
                                onClick={() => navigate(`/booking?roomId=${room.id}&checkIn=${checkIn}&checkOut=${checkOut}`)}
                            >
                                Book Now
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
