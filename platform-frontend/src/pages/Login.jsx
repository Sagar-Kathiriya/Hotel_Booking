import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { login } from '../api/authService.js';
import { useAuth } from '../context/AuthContext.jsx';

const styles = {
    page: { padding: '2rem', maxWidth: '440px', margin: '0 auto' },
    title: { fontSize: '1.6rem', fontWeight: '700', color: '#2c3e50', marginBottom: '0.25rem' },
    subtitle: { fontSize: '0.95rem', color: '#888', marginBottom: '1.8rem' },
    form: { display: 'flex', flexDirection: 'column', gap: '1rem' },
    field: { display: 'flex', flexDirection: 'column', gap: '0.3rem' },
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

export default function Login() {
    const navigate = useNavigate();
    const { signIn } = useAuth();
    const [form, setForm] = useState({ email: '', password: '' });
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = async e => {
        e.preventDefault();
        if (!form.email.trim() || !form.password) {
            setError('Please enter your email and password.');
            return;
        }
        setError(null);
        setSubmitting(true);
        try {
            const auth = await login({ email: form.email.trim(), password: form.password });
            signIn(auth);
            navigate('/');
        } catch (err) {
            const msg = err.response?.data?.detail;
            setError(msg || 'Invalid email or password.');
            setSubmitting(false);
        }
    };

    return (
        <div style={styles.page}>
            <h1 style={styles.title}>Welcome back</h1>
            <p style={styles.subtitle}>Sign in to your account</p>

            <form style={styles.form} onSubmit={handleSubmit} noValidate>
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
                        placeholder="Your password"
                        value={form.password} onChange={handleChange}
                        style={styles.input} autoComplete="current-password"
                    />
                </div>

                {error && <p style={styles.error}>{error}</p>}

                <button
                    type="submit"
                    style={{ ...styles.button, opacity: submitting ? 0.6 : 1, cursor: submitting ? 'not-allowed' : 'pointer' }}
                    disabled={submitting}
                >
                    {submitting ? 'Signing in...' : 'Sign In'}
                </button>
            </form>

            <p style={styles.footer}>
                Don't have an account?{' '}
                <Link to="/register" style={styles.link}>Create one</Link>
            </p>
        </div>
    );
}
