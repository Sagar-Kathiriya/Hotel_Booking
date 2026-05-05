const styles = {
    field: { display: 'flex', flexDirection: 'column', gap: '0.3rem', flex: 1 },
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
};

export default function FormField({ label, id, ...inputProps }) {
    return (
        <div style={styles.field}>
            <label htmlFor={id} style={styles.label}>{label}</label>
            <input id={id} style={styles.input} {...inputProps} />
        </div>
    );
}