import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router';
import { getRoomById } from '../api/roomService.js';
import { createBooking } from '../api/bookingService.js';
import FormField from '../components/FormField.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const styles = {
    page: { padding: '2rem', maxWidth: '680px', margin: '0 auto' },
    backButton: {
        marginBottom: '1.5rem',
        padding: '0.5rem 1rem',
        background: 'none',
        border: '1.5px solid #ccc',
        borderRadius: '6px',
        cursor: 'pointer',
        color: '#555',
    },
    section: { marginBottom: '2rem' },
    sectionTitle: { fontSize: '1.1rem', fontWeight: '700', color: '#2c3e50', marginBottom: '0.8rem' },
    summaryCard: {
        border: '1.5px solid #e0e0e0',
        borderRadius: '10px',
        padding: '1.2rem 1.5rem',
        background: '#fafafa',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.4rem',
    },
    roomName: { fontSize: '1.15rem', fontWeight: '700', color: '#2c3e50', margin: 0 },
    meta: { fontSize: '0.9rem', color: '#666', margin: 0 },
    price: { fontSize: '1rem', fontWeight: '600', color: '#27ae60', margin: '0.2rem 0 0' },
    form: { display: 'flex', flexDirection: 'column', gap: '1rem' },
    row: { display: 'flex', gap: '1rem', flexWrap: 'wrap' },
    field: { display: 'flex', flexDirection: 'column', gap: '0.3rem', flex: 1, minWidth: '140px' },
    label: {
        fontSize: '0.8rem',
        fontWeight: '600',
        color: '#888',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
    },
    select: {
        padding: '0.6rem 0.8rem',
        border: '1.5px solid #ddd',
        borderRadius: '6px',
        fontSize: '1rem',
        background: 'white',
        cursor: 'pointer',
    },
    textarea: {
        padding: '0.6rem 0.8rem',
        border: '1.5px solid #ddd',
        borderRadius: '6px',
        fontSize: '0.95rem',
        resize: 'vertical',
        minHeight: '80px',
        fontFamily: 'inherit',
    },
    submitButton: {
        padding: '0.8rem',
        background: '#2c3e50',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '1rem',
        fontWeight: '600',
        cursor: 'pointer',
        marginTop: '0.5rem',
        transition: 'opacity 0.2s',
    },
    error: { color: '#e74c3c', fontSize: '0.9rem' },
    status: { color: '#888' },
};

function formatDate(dateStr) {
    if (!dateStr) return '';
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-GB', {
        day: 'numeric', month: 'short', year: 'numeric',
    });
}

function nightsBetween(checkIn, checkOut) {
    return Math.round((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24));
}

export default function Booking() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const roomId   = searchParams.get('roomId');
    const checkIn  = searchParams.get('checkIn');
    const checkOut = searchParams.get('checkOut');

    const [room, setRoom]           = useState(null);
    const [loadError, setLoadError] = useState(null);
    const [form, setForm]           = useState({
        guestFirstName: '',
        guestLastName: '',
        numberOfGuests: 1,
        specialRequests: '',
    });
    const [submitting, setSubmitting] = useState(false);
    const [formError, setFormError]   = useState(null);

    useEffect(() => {
        if (!roomId) return;
        getRoomById(roomId)
            .then(setRoom)
            .catch(() => setLoadError('Could not load room details. Please go back and try again.'));
    }, [roomId]);

    if (!roomId || !checkIn || !checkOut) {
        return (
            <div style={styles.page}>
                <p>Invalid booking link.{' '}
                    <button style={styles.backButton} onClick={() => navigate('/')}>Go home</button>
                </p>
            </div>
        );
    }

    const nights = nightsBetween(checkIn, checkOut);

    const handleChange = e => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: name === 'numberOfGuests' ? Number(value) : value }));
    };

    const handleSubmit = async e => {
        e.preventDefault();
        if (!form.guestFirstName.trim() || !form.guestLastName.trim()) {
            setFormError('Please enter your first and last name.');
            return;
        }
        setFormError(null);
        setSubmitting(true);
        try {
            const result = await createBooking({
                roomId: Number(roomId),
                checkInDate: checkIn,
                checkOutDate: checkOut,
                guestFirstName: form.guestFirstName.trim(),
                guestLastName: form.guestLastName.trim(),
                guestEmail: user?.email ?? '',
                numberOfGuests: form.numberOfGuests,
                specialRequests: form.specialRequests.trim() || null,
            });
            // Pass booking data via router state so the confirmation page has it instantly
            navigate('/booking/confirmation', { state: { booking: result } });
        } catch {
            setFormError('Booking failed. The room may no longer be available.');
            setSubmitting(false);
        }
    };

    return (
        <div style={styles.page}>
            <button style={styles.backButton} onClick={() => navigate(-1)}>← Back to rooms</button>

            {loadError && <p style={styles.error}>{loadError}</p>}
            {!room && !loadError && <p style={styles.status}>Loading room details...</p>}

            {room && (
                <>
                    <div style={styles.section}>
                        <h2 style={styles.sectionTitle}>Your Selection</h2>
                        <div style={styles.summaryCard}>
                            <p style={styles.roomName}>{room.displayName}</p>
                            <p style={styles.meta}>{room.description}</p>
                            <p style={styles.meta}>
                                {formatDate(checkIn)} → {formatDate(checkOut)}
                                &nbsp;·&nbsp; {nights} night{nights !== 1 ? 's' : ''}
                            </p>
                            <p style={styles.price}>
                                CHF {room.pricePerNight} / night
                                &nbsp;·&nbsp; Total: CHF {(room.pricePerNight * nights).toFixed(2)}
                            </p>
                        </div>
                    </div>

                    <div style={styles.section}>
                        <h2 style={styles.sectionTitle}>Guest Details</h2>
                        <form style={styles.form} onSubmit={handleSubmit} noValidate>
                            <div style={styles.row}>
                                <FormField
                                    label="First Name"
                                    id="guestFirstName"
                                    name="guestFirstName"
                                    type="text"
                                    placeholder="Jane"
                                    value={form.guestFirstName}
                                    onChange={handleChange}
                                    autoComplete="given-name"
                                />
                                <FormField
                                    label="Last Name"
                                    id="guestLastName"
                                    name="guestLastName"
                                    type="text"
                                    placeholder="Doe"
                                    value={form.guestLastName}
                                    onChange={handleChange}
                                    autoComplete="family-name"
                                />
                            </div>

                            <div style={styles.field}>
                                <label htmlFor="numberOfGuests" style={styles.label}>Number of Guests</label>
                                <select
                                    id="numberOfGuests"
                                    name="numberOfGuests"
                                    value={form.numberOfGuests}
                                    onChange={handleChange}
                                    style={styles.select}
                                >
                                    {[1, 2, 3, 4].map(n => (
                                        <option key={n} value={n}>{n} guest{n !== 1 ? 's' : ''}</option>
                                    ))}
                                </select>
                            </div>

                            <div style={styles.field}>
                                <label htmlFor="specialRequests" style={styles.label}>
                                    Special Requests <span style={{ fontWeight: 400, textTransform: 'none' }}>(optional)</span>
                                </label>
                                <textarea
                                    id="specialRequests"
                                    name="specialRequests"
                                    placeholder="E.g. late check-in, extra pillows, high floor..."
                                    value={form.specialRequests}
                                    onChange={handleChange}
                                    style={styles.textarea}
                                    maxLength={500}
                                />
                            </div>

                            {formError && <p style={styles.error}>{formError}</p>}

                            <button
                                type="submit"
                                style={{ ...styles.submitButton, opacity: submitting ? 0.6 : 1, cursor: submitting ? 'not-allowed' : 'pointer' }}
                                disabled={submitting}
                            >
                                {submitting ? 'Booking...' : 'Confirm Booking'}
                            </button>
                        </form>
                    </div>
                </>
            )}
        </div>
    );
}