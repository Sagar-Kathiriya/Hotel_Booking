import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { register } from '../api/authService.js';
import { useAuth } from '../context/AuthContext.jsx';

const styles = {
    page: { padding: '2rem', maxWidth: '440px', margin: '0 auto' },
    title: { fontSize: '1.6rem', fontWeight: '700', color: '#2c3e50', marginBottom: '0.25rem' },
    subtitle: { fontSize: '0.95rem', color: '#888', marginBottom: '1.8rem' },
    form: { display: 'flex', flexDirection: 'column', gap: '1rem' },
    row: { display: 'flex', gap: '1rem', flexWrap: 'wrap' },
    field: { display: 'flex', flexDirection: 'column', gap: '0.3rem', flex: 1, minWidth: '140px' },
    label: {
        fontSize: '0.8rem', fontWeight: '600', color: '#888',
        textTransform: 'uppercase', letterSpacing: '0.5px',
    },
    input: {
        padding: '0.65rem 0.9rem', border: '1.5px solid #ddd',
        borderRadius: '6px', fontSize: '1rem', background: 'white',
    },
    button: {
        padding: '0.8rem', background: '#2c3e50', color: 'white',
        border: 'none', borderRadius: '8px', fontSize: '1rem',
        fontWeight: '600', cursor: 'pointer', marginTop: '0.25rem',
        transition: 'opacity 0.2s',
    },
    error: { color: '#e74c3c', fontSize: '0.9rem' },
    footer: { marginTop: '1.5rem', fontSize: '0.9rem', color: '#888', textAlign: 'center' },
    link: { color: '#2c3e50', fontWeight: '600' },
};

export default function Register() {
    const navigate = useNavigate();
    const { signIn } = useAuth();
    const [form, setForm] = useState({
        firstName: '', lastName: '', email: '', password: '', confirmPassword: '',
    });
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = async e => {
        e.preventDefault();
        if (!form.firstName.trim() || !form.lastName.trim()) {
            setError('Please enter your first and last name.');
            return;
        }
        if (!form.email.trim()) {
            setError('Please enter your email address.');
            return;
        }
        if (form.password.length < 8) {
            setError('Password must be at least 8 characters.');
            return;
        }
        if (form.password !== form.confirmPassword) {
            setError('Passwords do not match.');
            return;
        }
        setError(null);
        setSubmitting(true);
        try {
            const auth = await register({
                firstName: form.firstName.trim(),
                lastName: form.lastName.trim(),
                email: form.email.trim(),
                password: form.password,
            });
            signIn(auth);
            navigate('/');
        } catch (err) {
            const msg = err.response?.data?.detail;
            setError(msg || 'Registration failed. Please try again.');
            setSubmitting(false);
        }
    };

    return (
        <div style={styles.page}>
            <h1 style={styles.title}>Create account</h1>
            <p style={styles.subtitle}>Register to manage your bookings</p>

            <form style={styles.form} onSubmit={handleSubmit} noValidate>
                <div style={styles.row}>
                    <div style={styles.field}>
                        <label htmlFor="firstName" style={styles.label}>First Name</label>
                        <input
                            id="firstName" name="firstName" type="text"
                            placeholder="Jane"
                            value={form.firstName} onChange={handleChange}
                            style={styles.input} autoComplete="given-name"
                        />
                    </div>
                    <div style={styles.field}>
                        <label htmlFor="lastName" style={styles.label}>Last Name</label>
                        <input
                            id="lastName" name="lastName" type="text"
                            placeholder="Doe"
                            value={form.lastName} onChange={handleChange}
                            style={styles.input} autoComplete="family-name"
                        />
                    </div>
                </div>

                <div style={styles.field}>
                    <label htmlFor="email" style={styles.label}>Email</label>
                    <input
                        id="email" name="email" type="email"
                        placeholder="you@example.com"
                        value={form.email} onChange={handleChange}
                        style={styles.input} autoComplete="email"
                    />
                </div>

                <div style={styles.field}>
                    <label htmlFor="password" style={styles.label}>Password</label>
                    <input
                        id="password" name="password" type="password"
                        placeholder="Min. 8 characters"
                        value={form.password} onChange={handleChange}
                        style={styles.input} autoComplete="new-password"
                    />
                </div>

                <div style={styles.field}>
                    <label htmlFor="confirmPassword" style={styles.label}>Confirm Password</label>
                    <input
                        id="confirmPassword" name="confirmPassword" type="password"
                        placeholder="Repeat your password"
                        value={form.confirmPassword} onChange={handleChange}
                        style={styles.input} autoComplete="new-password"
                    />
                </div>

                {error && <p style={styles.error}>{error}</p>}

                <button
                    type="submit"
                    style={{ ...styles.button, opacity: submitting ? 0.6 : 1, cursor: submitting ? 'not-allowed' : 'pointer' }}
                    disabled={submitting}
                >
                    {submitting ? 'Creating account...' : 'Create Account'}
                </button>
            </form>

            <p style={styles.footer}>
                Already have an account?{' '}
                <Link to="/login" style={styles.link}>Sign in</Link>
            </p>
        </div>
    );
}
