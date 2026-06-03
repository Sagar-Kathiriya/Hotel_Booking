import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router';
import { getBookingByConfirmation, cancelBooking } from '../api/bookingService.js';
import { jsPDF } from 'jspdf';

// ─── Styles ──────────────────────────────────────────────────────────────────

const s = {
    page: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f0fdf4 0%, #e8f5e9 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '2.5rem 1rem 4rem',
    },
    card: {
        background: 'white',
        borderRadius: '16px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.10)',
        maxWidth: '600px',
        width: '100%',
        overflow: 'hidden',
    },

    // Hero section (green header)
    hero: {
        background: 'linear-gradient(135deg, #27ae60 0%, #2ecc71 100%)',
        padding: '2.5rem 2rem 2rem',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.8rem',
    },
    heroTitle: { fontSize: '1.5rem', fontWeight: '800', color: 'white', margin: 0 },
    heroSub: { fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)', margin: 0 },
    confNumLabel: { fontSize: '0.75rem', color: 'rgba(255,255,255,0.75)', letterSpacing: '1px', margin: 0 },
    confNum: {
        fontSize: '1.8rem',
        fontWeight: '800',
        color: 'white',
        letterSpacing: '3px',
        background: 'rgba(255,255,255,0.15)',
        borderRadius: '8px',
        padding: '0.4rem 1.2rem',
        margin: 0,
    },

    // Body
    body: { padding: '2rem' },

    // Detail sections
    section: { marginBottom: '1.5rem' },
    sectionTitle: {
        fontSize: '0.75rem',
        fontWeight: '700',
        color: '#888',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        marginBottom: '0.75rem',
        paddingBottom: '0.5rem',
        borderBottom: '1px solid #f0f0f0',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '0.75rem 1.5rem',
    },
    gridFull: {
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '0.75rem',
    },
    detail: { display: 'flex', flexDirection: 'column', gap: '0.15rem' },
    detailLabel: { fontSize: '0.75rem', color: '#aaa', fontWeight: '600', textTransform: 'uppercase' },
    detailValue: { fontSize: '0.95rem', color: '#2c3e50', fontWeight: '500' },
    detailHighlight: { fontSize: '1rem', color: '#27ae60', fontWeight: '700' },

    // Date range pill
    dateRange: {
        background: '#f0fdf4',
        border: '1.5px solid #a7f3d0',
        borderRadius: '8px',
        padding: '0.75rem 1rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '0.5rem',
        flexWrap: 'wrap',
    },
    dateBlock: { display: 'flex', flexDirection: 'column', gap: '0.1rem' },
    dateLabel: { fontSize: '0.7rem', color: '#888', fontWeight: '600', textTransform: 'uppercase' },
    dateValue: { fontSize: '1rem', fontWeight: '700', color: '#2c3e50' },
    dateDivider: { fontSize: '1.2rem', color: '#a7f3d0' },
    nightsBadge: {
        background: '#27ae60',
        color: 'white',
        borderRadius: '20px',
        padding: '0.2rem 0.7rem',
        fontSize: '0.8rem',
        fontWeight: '700',
        whiteSpace: 'nowrap',
    },

    // Special requests
    requestsBox: {
        background: '#fffbeb',
        border: '1.5px solid #fde68a',
        borderRadius: '8px',
        padding: '0.75rem 1rem',
        fontSize: '0.9rem',
        color: '#92400e',
        lineHeight: '1.5',
    },

    // Total price
    totalRow: {
        background: '#f8fafc',
        borderRadius: '8px',
        padding: '0.9rem 1rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        border: '1.5px solid #e2e8f0',
    },
    totalLabel: { fontSize: '0.9rem', color: '#64748b', fontWeight: '600' },
    totalAmount: { fontSize: '1.3rem', fontWeight: '800', color: '#2c3e50' },

    // Divider
    divider: { border: 'none', borderTop: '1px solid #f0f0f0', margin: '0 0 1.5rem' },

    // Action buttons
    actions: {
        display: 'flex',
        gap: '0.75rem',
        flexWrap: 'wrap',
        marginTop: '0.5rem',
    },
    btnPrimary: {
        flex: 1,
        minWidth: '130px',
        padding: '0.75rem 1rem',
        background: '#2c3e50',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '0.9rem',
        fontWeight: '600',
        cursor: 'pointer',
    },
    btnSecondary: {
        flex: 1,
        minWidth: '130px',
        padding: '0.75rem 1rem',
        background: 'white',
        color: '#2c3e50',
        border: '1.5px solid #cbd5e1',
        borderRadius: '8px',
        fontSize: '0.9rem',
        fontWeight: '600',
        cursor: 'pointer',
    },
    btnGreen: {
        flex: 1,
        minWidth: '130px',
        padding: '0.75rem 1rem',
        background: '#27ae60',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '0.9rem',
        fontWeight: '600',
        cursor: 'pointer',
    },
    btnDanger: {
        flex: 1,
        minWidth: '130px',
        padding: '0.75rem 1rem',
        background: 'white',
        color: '#e74c3c',
        border: '1.5px solid #e74c3c',
        borderRadius: '8px',
        fontSize: '0.9rem',
        fontWeight: '600',
        cursor: 'pointer',
    },

    // Cancelled hero
    cancelledHero: {
        background: 'linear-gradient(135deg, #c0392b 0%, #e74c3c 100%)',
        padding: '2.5rem 2rem 2rem',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.8rem',
    },
    cancelledNote: {
        background: '#fff5f5',
        border: '1.5px solid #fed7d7',
        borderRadius: '8px',
        padding: '1rem 1.2rem',
        color: '#c53030',
        fontSize: '0.9rem',
        lineHeight: '1.5',
        marginBottom: '1.5rem',
        textAlign: 'center',
    },

    // Confirm-cancel dialog
    overlay: {
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.45)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
        padding: '1rem',
    },
    dialog: {
        background: 'white',
        borderRadius: '14px',
        padding: '2rem',
        maxWidth: '380px',
        width: '100%',
        boxShadow: '0 16px 48px rgba(0,0,0,0.2)',
        textAlign: 'center',
    },
    dialogIcon: { fontSize: '2.5rem', marginBottom: '0.75rem' },
    dialogTitle: { fontSize: '1.1rem', fontWeight: '700', color: '#2c3e50', margin: '0 0 0.5rem' },
    dialogMsg: { fontSize: '0.88rem', color: '#666', margin: '0 0 1.5rem', lineHeight: '1.6' },
    dialogActions: { display: 'flex', gap: '0.75rem' },
    dialogKeep: {
        flex: 1, padding: '0.7rem', background: 'white', color: '#2c3e50',
        border: '1.5px solid #cbd5e1', borderRadius: '8px', fontWeight: '600',
        cursor: 'pointer', fontSize: '0.9rem',
    },
    dialogConfirm: {
        flex: 1, padding: '0.7rem', background: '#e74c3c', color: 'white',
        border: 'none', borderRadius: '8px', fontWeight: '600',
        cursor: 'pointer', fontSize: '0.9rem',
    },

    // States
    center: { textAlign: 'center', padding: '4rem 2rem', color: '#888' },
    errorCard: {
        background: 'white',
        borderRadius: '16px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.10)',
        maxWidth: '480px',
        width: '100%',
        padding: '3rem 2rem',
        textAlign: 'center',
    },
    errorIcon: { fontSize: '3rem', marginBottom: '1rem' },
    errorTitle: { fontSize: '1.2rem', fontWeight: '700', color: '#2c3e50', marginBottom: '0.5rem' },
    errorMsg: { color: '#888', fontSize: '0.95rem', marginBottom: '1.5rem' },
    homeBtn: {
        padding: '0.7rem 1.8rem',
        background: '#2c3e50',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: '600',
    },
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

function formatDate(dateStr) {
    if (!dateStr) return '—';
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-GB', {
        weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
    });
}

function formatDateShort(dateStr) {
    if (!dateStr) return '—';
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-GB', {
        day: 'numeric', month: 'short', year: 'numeric',
    });
}

// ─── PDF Generator ───────────────────────────────────────────────────────────

function downloadPDF(booking) {
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const margin = 20;
    let y = 20;

    const line = (text, x, fontSize = 11, style = 'normal', color = [44, 62, 80]) => {
        doc.setFontSize(fontSize);
        doc.setFont('helvetica', style);
        doc.setTextColor(...color);
        doc.text(text, x, y);
    };

    const nextLine = (gap = 7) => { y += gap; };

    // Header bar
    doc.setFillColor(39, 174, 96);
    doc.rect(0, 0, 210, 28, 'F');
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(255, 255, 255);
    doc.text('HSLU City Hotel', margin, 12);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Booking Confirmation', margin, 20);

    y = 40;

    // Confirmation number
    doc.setFillColor(240, 253, 244);
    doc.roundedRect(margin, y - 6, 170, 14, 3, 3, 'F');
    line('Confirmation Number', margin + 4, 9, 'normal', [100, 116, 139]);
    nextLine(5);
    line(booking.confirmationNumber, margin + 4, 16, 'bold', [39, 174, 96]);
    y += 16;

    // Divider
    doc.setDrawColor(230, 230, 230);
    doc.line(margin, y, 210 - margin, y);
    nextLine(8);

    // Stay details
    line('STAY DETAILS', margin, 8, 'bold', [100, 116, 139]);
    nextLine(6);
    line(`Room: ${booking.roomDisplayName}`, margin, 11, 'normal');
    nextLine(6);
    line(`Check-in:  ${formatDate(booking.checkInDate)}`, margin, 11, 'normal');
    nextLine(6);
    line(`Check-out: ${formatDate(booking.checkOutDate)}`, margin, 11, 'normal');
    nextLine(6);
    line(`Duration:  ${booking.nights} night${booking.nights !== 1 ? 's' : ''}`, margin, 11, 'normal');
    nextLine(10);

    // Guest details
    doc.line(margin, y, 210 - margin, y);
    nextLine(8);
    line('GUEST INFORMATION', margin, 8, 'bold', [100, 116, 139]);
    nextLine(6);
    line(`Name:   ${booking.guestFirstName} ${booking.guestLastName}`, margin, 11, 'normal');
    nextLine(6);
    line(`Guests: ${booking.numberOfGuests}`, margin, 11, 'normal');
    nextLine(6);

    if (booking.specialRequests) {
        line(`Special Requests: ${booking.specialRequests}`, margin, 11, 'normal');
        nextLine(6);
    }

    // Total
    nextLine(4);
    doc.line(margin, y, 210 - margin, y);
    nextLine(8);
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(margin, y - 4, 170, 12, 3, 3, 'F');
    line('Total Amount Paid', margin + 4, 9, 'normal', [100, 116, 139]);
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(44, 62, 80);
    doc.text(`CHF ${Number(booking.totalPrice).toFixed(2)}`, 210 - margin - 4, y + 5, { align: 'right' });
    y += 16;

    // Footer
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(150, 150, 150);
    doc.text('Thank you for choosing HSLU City Hotel. We look forward to welcoming you.', margin, 280);

    doc.save(`Booking_${booking.confirmationNumber}.pdf`);
}

// ─── Animated Checkmark ──────────────────────────────────────────────────────

function CheckmarkIcon() {
    return (
        <>
            <style>{`
                @keyframes checkCircle {
                    0%   { transform: scale(0.5); opacity: 0; }
                    60%  { transform: scale(1.1); opacity: 1; }
                    100% { transform: scale(1);   opacity: 1; }
                }
                @keyframes checkDraw {
                    0%   { stroke-dashoffset: 48; }
                    100% { stroke-dashoffset: 0; }
                }
                .check-circle {
                    animation: checkCircle 0.5s cubic-bezier(0.22, 0.61, 0.36, 1) forwards;
                }
                .check-path {
                    stroke-dasharray: 48;
                    stroke-dashoffset: 48;
                    animation: checkDraw 0.4s 0.3s ease forwards;
                }
            `}</style>
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                <circle className="check-circle" cx="32" cy="32" r="30"
                    fill="rgba(255,255,255,0.2)" stroke="white" strokeWidth="2.5" />
                <polyline className="check-path" points="18,33 27,43 46,22"
                    stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </>
    );
}

// ─── Detail Row ──────────────────────────────────────────────────────────────

function Detail({ label, value, highlight }) {
    return (
        <div style={s.detail}>
            <span style={s.detailLabel}>{label}</span>
            <span style={highlight ? s.detailHighlight : s.detailValue}>{value ?? '—'}</span>
        </div>
    );
}

// ─── Main Component ──────────────────────────────────────────────────────────

/**
 * BookingConfirmation
 *
 * Data source priority:
 *  1. router state  (set by Booking.jsx immediately after POST)
 *  2. API re-fetch  (if user refreshes or lands directly via ?ref=CONFIRM_NUM)
 *  3. Error fallback
 */
export default function BookingConfirmation() {
    const location     = useLocation();
    const navigate     = useNavigate();
    const [searchParams] = useSearchParams();

    const [booking,  setBooking]  = useState(location.state?.booking ?? null);
    const [loading,  setLoading]  = useState(!location.state?.booking);
    const [fetchErr, setFetchErr] = useState(null);
    const [cancelled,        setCancelled]        = useState(false);
    const [showCancelDialog, setShowCancelDialog] = useState(false);
    const [cancelling,       setCancelling]       = useState(false);
    const [cancelError,      setCancelError]      = useState(null);

    // Ref-based fallback — recover via ?ref=HSLU-CH-XXXX in URL
    const refParam = searchParams.get('ref');

    useEffect(() => {
        if (booking) return; // already have data from router state

        const ref = refParam || null;
        if (!ref) {
            setLoading(false);
            return;
        }

        getBookingByConfirmation(ref)
            .then(data => { setBooking(data); setLoading(false); })
            .catch(() => { setFetchErr('Could not retrieve booking details.'); setLoading(false); });
    }, [booking, refParam]);

    // ── Loading ──────────────────────────────────────────────────────────────
    if (loading) {
        return (
            <div style={s.page}>
                <p style={s.center}>Loading your confirmation…</p>
            </div>
        );
    }

    // ── Error / missing data ─────────────────────────────────────────────────
    if (!booking) {
        return (
            <div style={s.page}>
                <div style={s.errorCard}>
                    <div style={s.errorIcon}>&#x26A0;&#xFE0F;</div>
                    <p style={s.errorTitle}>Booking details not found</p>
                    <p style={s.errorMsg}>
                        {fetchErr
                            ? fetchErr
                            : 'We couldn\'t find your booking information. If you have a confirmation number, please contact the hotel.'}
                    </p>
                    <button style={s.homeBtn} onClick={() => navigate('/')}>Go to Home</button>
                </div>
            </div>
        );
    }

    const nights = Number(booking.nights);

    // ── Confirmation card ────────────────────────────────────────────────────
    return (
        <div style={s.page}>
            <div style={s.card}>

                {/* ── Hero header — green when confirmed, red when cancelled ── */}
                {cancelled ? (
                    <div style={s.cancelledHero}>
                        <span style={{ fontSize: '3rem' }}>✕</span>
                        <h1 style={s.heroTitle}>Booking Cancelled</h1>
                        <p style={s.heroSub}>
                            Your booking <strong>{booking.confirmationNumber}</strong> has been cancelled.
                        </p>
                    </div>
                ) : (
                    <div style={s.hero}>
                        <CheckmarkIcon />
                        <h1 style={s.heroTitle}>Your booking is confirmed!</h1>
                        <p style={s.heroSub}>
                            A summary of your stay is shown below. Keep your booking ID safe.
                        </p>
                        <p style={s.confNumLabel}>BOOKING ID</p>
                        <p style={s.confNum}>{booking.confirmationNumber}</p>
                    </div>
                )}

                {/* ── Body ── */}
                <div style={s.body}>

                    {/* Stay dates */}
                    <div style={s.section}>
                        <p style={s.sectionTitle}>Stay Details</p>
                        <div style={s.dateRange}>
                            <div style={s.dateBlock}>
                                <span style={s.dateLabel}>Check-in</span>
                                <span style={s.dateValue}>{formatDateShort(booking.checkInDate)}</span>
                            </div>
                            <span style={s.dateDivider}>→</span>
                            <div style={s.dateBlock}>
                                <span style={s.dateLabel}>Check-out</span>
                                <span style={s.dateValue}>{formatDateShort(booking.checkOutDate)}</span>
                            </div>
                            <span style={s.nightsBadge}>
                                {nights} night{nights !== 1 ? 's' : ''}
                            </span>
                        </div>
                    </div>

                    {/* Room & price */}
                    <div style={s.section}>
                        <div style={s.grid}>
                            <Detail label="Room Type" value={booking.roomDisplayName} />
                            <Detail
                                label="Total Price"
                                value={`CHF ${Number(booking.totalPrice).toFixed(2)}`}
                                highlight
                            />
                        </div>
                    </div>

                    <hr style={s.divider} />

                    {/* Guest info */}
                    <div style={s.section}>
                        <p style={s.sectionTitle}>Guest Information</p>
                        <div style={s.grid}>
                            <Detail
                                label="Guest Name"
                                value={`${booking.guestFirstName} ${booking.guestLastName}`}
                            />
                            <Detail
                                label="Number of Guests"
                                value={`${booking.numberOfGuests} guest${booking.numberOfGuests !== 1 ? 's' : ''}`}
                            />
                        </div>
                    </div>

                    {/* Special requests — only shown when present */}
                    {booking.specialRequests && (
                        <div style={s.section}>
                            <p style={s.sectionTitle}>Special Requests</p>
                            <div style={s.requestsBox}>{booking.specialRequests}</div>
                        </div>
                    )}

                    {/* Total */}
                    <div style={s.totalRow}>
                        <span style={s.totalLabel}>Total Amount</span>
                        <span style={s.totalAmount}>CHF {Number(booking.totalPrice).toFixed(2)}</span>
                    </div>

                    {/* Cancellation note — only shown after cancel */}
                    {cancelled && (
                        <div style={s.cancelledNote}>
                            Your booking has been successfully cancelled. No charges have been applied.
                            If you need assistance, please contact us at hotel@hslu.ch.
                        </div>
                    )}

                    {/* Actions */}
                    <div style={s.actions}>
                        <button
                            style={s.btnPrimary}
                            onClick={() => navigate('/')}
                        >
                            Go to Home
                        </button>
                        {!cancelled && (
                            <>
                                <button
                                    style={s.btnSecondary}
                                    onClick={() => {
                                        const url = `${window.location.origin}/booking/confirmation?ref=${booking.confirmationNumber}`;
                                        navigator.clipboard?.writeText(url);
                                        navigate(
                                            `/booking/confirmation?ref=${booking.confirmationNumber}`,
                                            { state: { booking }, replace: true }
                                        );
                                    }}
                                >
                                    View / Share
                                </button>
                                <button
                                    style={s.btnGreen}
                                    onClick={() => downloadPDF(booking)}
                                >
                                    Download PDF
                                </button>
                                <button
                                    style={s.btnDanger}
                                    onClick={() => setShowCancelDialog(true)}
                                >
                                    Cancel Booking
                                </button>
                            </>
                        )}
                    </div>

                    {/* ── Confirm-cancel dialog ── */}
                    {showCancelDialog && (
                        <div style={s.overlay} onClick={() => setShowCancelDialog(false)}>
                            <div style={s.dialog} onClick={e => e.stopPropagation()}>
                                <div style={s.dialogIcon}>🗑️</div>
                                <p style={s.dialogTitle}>Cancel this booking?</p>
                                <p style={s.dialogMsg}>
                                    You're about to cancel booking <strong>{booking.confirmationNumber}</strong>.
                                    This action cannot be undone.
                                </p>
                                {cancelError && (
                                    <p style={{ color: '#e74c3c', fontSize: '0.85rem', margin: '0 0 1rem' }}>
                                        {cancelError}
                                    </p>
                                )}
                                <div style={s.dialogActions}>
                                    <button
                                        style={s.dialogKeep}
                                        onClick={() => setShowCancelDialog(false)}
                                    >
                                        Keep Booking
                                    </button>
                                    <button
                                        style={{ ...s.dialogConfirm, opacity: cancelling ? 0.6 : 1 }}
                                        disabled={cancelling}
                                        onClick={async () => {
                                            setCancelling(true);
                                            setCancelError(null);
                                            try {
                                                await cancelBooking(booking.confirmationNumber, booking.guestEmail);
                                                setShowCancelDialog(false);
                                                setCancelled(true);
                                            } catch {
                                                setCancelError('Cancellation failed. Please try again.');
                                            } finally {
                                                setCancelling(false);
                                            }
                                        }}
                                    >
                                        {cancelling ? 'Cancelling…' : 'Yes, Cancel'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}