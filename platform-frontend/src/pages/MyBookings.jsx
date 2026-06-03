import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
import { getMyBookings, cancelBooking } from '../api/bookingService.js';

// ─── Styles ───────────────────────────────────────────────────────────────────

const s = {
    page: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f8fafc 0%, #e8f0fe 100%)',
        padding: '2.5rem 1rem 4rem',
    },
    inner: { maxWidth: '720px', margin: '0 auto' },
    heading: { fontSize: '1.6rem', fontWeight: '800', color: '#2c3e50', margin: '0 0 0.25rem' },
    subheading: { fontSize: '0.95rem', color: '#64748b', margin: '0 0 2rem' },

    // Cards
    card: {
        background: 'white',
        borderRadius: '14px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.07)',
        marginBottom: '1.25rem',
        overflow: 'hidden',
    },
    cardHeader: {
        background: 'linear-gradient(135deg, #2c3e50 0%, #3d5168 100%)',
        padding: '1rem 1.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '0.5rem',
    },
    confNum: { fontSize: '1rem', fontWeight: '700', color: 'white', letterSpacing: '1px' },
    roomBadge: {
        fontSize: '0.78rem',
        fontWeight: '600',
        color: 'rgba(255,255,255,0.85)',
        background: 'rgba(255,255,255,0.15)',
        borderRadius: '20px',
        padding: '0.2rem 0.75rem',
    },
    cardBody: { padding: '1.25rem 1.5rem' },
    detailGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
        gap: '0.75rem 1.5rem',
        marginBottom: '1.25rem',
    },
    detail: { display: 'flex', flexDirection: 'column', gap: '0.1rem' },
    detailLabel: { fontSize: '0.7rem', color: '#aaa', fontWeight: '600', textTransform: 'uppercase' },
    detailValue: { fontSize: '0.93rem', color: '#2c3e50', fontWeight: '500' },
    detailGreen: { fontSize: '0.93rem', color: '#27ae60', fontWeight: '700' },

    dateRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        background: '#f0fdf4',
        border: '1.5px solid #a7f3d0',
        borderRadius: '8px',
        padding: '0.6rem 1rem',
        marginBottom: '1rem',
        flexWrap: 'wrap',
    },
    dateBlock: { display: 'flex', flexDirection: 'column', gap: '0.1rem' },
    dateLabel: { fontSize: '0.68rem', color: '#888', fontWeight: '600', textTransform: 'uppercase' },
    dateValue: { fontSize: '0.95rem', fontWeight: '700', color: '#2c3e50' },
    nightsBadge: {
        marginLeft: 'auto',
        background: '#27ae60',
        color: 'white',
        borderRadius: '20px',
        padding: '0.2rem 0.75rem',
        fontSize: '0.78rem',
        fontWeight: '700',
        whiteSpace: 'nowrap',
    },

    cardActions: { display: 'flex', gap: '0.75rem', flexWrap: 'wrap' },
    btnView: {
        flex: 1, minWidth: '120px',
        padding: '0.6rem 1rem',
        background: '#2c3e50', color: 'white',
        border: 'none', borderRadius: '8px',
        fontSize: '0.88rem', fontWeight: '600', cursor: 'pointer',
    },
    btnCancel: {
        flex: 1, minWidth: '120px',
        padding: '0.6rem 1rem',
        background: 'white', color: '#e74c3c',
        border: '1.5px solid #e74c3c', borderRadius: '8px',
        fontSize: '0.88rem', fontWeight: '600', cursor: 'pointer',
    },

    // Empty / error states
    empty: {
        textAlign: 'center', padding: '4rem 2rem',
        background: 'white', borderRadius: '14px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.07)',
    },
    emptyIcon: { fontSize: '3rem', marginBottom: '1rem' },
    emptyTitle: { fontSize: '1.1rem', fontWeight: '700', color: '#2c3e50', marginBottom: '0.5rem' },
    emptyMsg: { color: '#888', fontSize: '0.92rem', marginBottom: '1.5rem' },
    btnPrimary: {
        padding: '0.7rem 1.8rem',
        background: '#27ae60', color: 'white',
        border: 'none', borderRadius: '8px',
        cursor: 'pointer', fontWeight: '600', fontSize: '0.95rem',
    },

    // Cancel dialog overlay
    overlay: {
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.45)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 100, padding: '1rem',
    },
    dialog: {
        background: 'white', borderRadius: '14px',
        padding: '2rem', maxWidth: '380px', width: '100%',
        boxShadow: '0 16px 48px rgba(0,0,0,0.2)',
        textAlign: 'center',
    },
    dialogIcon: { fontSize: '2.5rem', marginBottom: '0.75rem' },
    dialogTitle: { fontSize: '1.1rem', fontWeight: '700', color: '#2c3e50', margin: '0 0 0.5rem' },
    dialogMsg: { fontSize: '0.88rem', color: '#666', margin: '0 0 1.5rem', lineHeight: '1.6' },
    dialogActions: { display: 'flex', gap: '0.75rem' },
    dialogKeep: {
        flex: 1, padding: '0.7rem',
        background: 'white', color: '#2c3e50',
        border: '1.5px solid #cbd5e1', borderRadius: '8px',
        fontWeight: '600', cursor: 'pointer', fontSize: '0.9rem',
    },
    dialogConfirm: {
        flex: 1, padding: '0.7rem',
        background: '#e74c3c', color: 'white',
        border: 'none', borderRadius: '8px',
        fontWeight: '600', cursor: 'pointer', fontSize: '0.9rem',
    },
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatDateShort(dateStr) {
    if (!dateStr) return '—';
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-GB', {
        day: 'numeric', month: 'short', year: 'numeric',
    });
}

// ─── Booking Card ─────────────────────────────────────────────────────────────

function BookingCard({ booking, onCancelRequest }) {
    const navigate = useNavigate();
    const nights = Number(booking.nights);

    return (
        <div style={s.card}>
            <div style={s.cardHeader}>
                <span style={s.confNum}>{booking.confirmationNumber}</span>
                <span style={s.roomBadge}>{booking.roomDisplayName}</span>
            </div>
            <div style={s.cardBody}>
                <div style={s.dateRow}>
                    <div style={s.dateBlock}>
                        <span style={s.dateLabel}>Check-in</span>
                        <span style={s.dateValue}>{formatDateShort(booking.checkInDate)}</span>
                    </div>
                    <span style={{ color: '#a7f3d0', fontSize: '1.1rem' }}>→</span>
                    <div style={s.dateBlock}>
                        <span style={s.dateLabel}>Check-out</span>
                        <span style={s.dateValue}>{formatDateShort(booking.checkOutDate)}</span>
                    </div>
                    <span style={s.nightsBadge}>{nights} night{nights !== 1 ? 's' : ''}</span>
                </div>

                <div style={s.detailGrid}>
                    <div style={s.detail}>
                        <span style={s.detailLabel}>Guest</span>
                        <span style={s.detailValue}>{booking.guestFirstName} {booking.guestLastName}</span>
                    </div>
                    <div style={s.detail}>
                        <span style={s.detailLabel}>Guests</span>
                        <span style={s.detailValue}>{booking.numberOfGuests}</span>
                    </div>
                    <div style={s.detail}>
                        <span style={s.detailLabel}>Total</span>
                        <span style={s.detailGreen}>CHF {Number(booking.totalPrice).toFixed(2)}</span>
                    </div>
                </div>

                <div style={s.cardActions}>
                    <button
                        style={s.btnView}
                        onClick={() => navigate(
                            `/booking/confirmation?ref=${booking.confirmationNumber}`,
                            { state: { booking } }
                        )}
                    >
                        View Details
                    </button>
                    <button style={s.btnCancel} onClick={() => onCancelRequest(booking)}>
                        Cancel Booking
                    </button>
                </div>
            </div>
        </div>
    );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function MyBookings() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [bookings,   setBookings]   = useState([]);
    const [loading,    setLoading]    = useState(true);
    const [fetchError, setFetchError] = useState(null);

    const [dialogBooking, setDialogBooking] = useState(null);
    const [cancelling,    setCancelling]    = useState(false);
    const [cancelError,   setCancelError]   = useState(null);

    useEffect(() => {
        if (!user) {
            navigate('/login', { replace: true });
            return;
        }
        getMyBookings(user.email)
            .then(data => { setBookings(data); setLoading(false); })
            .catch(() => { setFetchError('Could not load your bookings.'); setLoading(false); });
    }, [user, navigate]);

    const handleCancelConfirm = async () => {
        if (!dialogBooking) return;
        setCancelling(true);
        setCancelError(null);
        try {
            await cancelBooking(dialogBooking.confirmationNumber, user.email);
            setBookings(prev => prev.filter(b => b.confirmationNumber !== dialogBooking.confirmationNumber));
            setDialogBooking(null);
        } catch {
            setCancelError('Cancellation failed. Please try again.');
        } finally {
            setCancelling(false);
        }
    };

    if (loading) {
        return (
            <div style={s.page}>
                <div style={s.inner}>
                    <p style={{ color: '#888', textAlign: 'center', paddingTop: '4rem' }}>
                        Loading your bookings…
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div style={s.page}>
            <div style={s.inner}>
                <h1 style={s.heading}>My Bookings</h1>
                <p style={s.subheading}>
                    Showing all bookings for <strong>{user?.email}</strong>
                </p>

                {fetchError && (
                    <div style={{ ...s.empty }}>
                        <div style={s.emptyIcon}>⚠️</div>
                        <p style={s.emptyTitle}>Something went wrong</p>
                        <p style={s.emptyMsg}>{fetchError}</p>
                    </div>
                )}

                {!fetchError && bookings.length === 0 && (
                    <div style={s.empty}>
                        <div style={s.emptyIcon}>🛏️</div>
                        <p style={s.emptyTitle}>No bookings yet</p>
                        <p style={s.emptyMsg}>You haven't made any reservations. Browse our rooms to get started.</p>
                        <button style={s.btnPrimary} onClick={() => navigate('/')}>
                            Browse Rooms
                        </button>
                    </div>
                )}

                {bookings.map(booking => (
                    <BookingCard
                        key={booking.confirmationNumber}
                        booking={booking}
                        onCancelRequest={setDialogBooking}
                    />
                ))}
            </div>

            {/* Cancel confirmation dialog */}
            {dialogBooking && (
                <div style={s.overlay} onClick={() => !cancelling && setDialogBooking(null)}>
                    <div style={s.dialog} onClick={e => e.stopPropagation()}>
                        <div style={s.dialogIcon}>🗑️</div>
                        <p style={s.dialogTitle}>Cancel this booking?</p>
                        <p style={s.dialogMsg}>
                            You're about to cancel booking{' '}
                            <strong>{dialogBooking.confirmationNumber}</strong>.
                            This action cannot be undone.
                        </p>
                        {cancelError && (
                            <p style={{ color: '#e74c3c', fontSize: '0.85rem', margin: '-0.5rem 0 1rem' }}>
                                {cancelError}
                            </p>
                        )}
                        <div style={s.dialogActions}>
                            <button
                                style={s.dialogKeep}
                                onClick={() => setDialogBooking(null)}
                                disabled={cancelling}
                            >
                                Keep Booking
                            </button>
                            <button
                                style={{ ...s.dialogConfirm, opacity: cancelling ? 0.6 : 1 }}
                                onClick={handleCancelConfirm}
                                disabled={cancelling}
                            >
                                {cancelling ? 'Cancelling…' : 'Yes, Cancel'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
