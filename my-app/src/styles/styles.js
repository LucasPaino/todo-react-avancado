const styles = {
    app: { minHeight: '100vh', display: 'flex', justifyContent: 'center', padding: 20, background: '#eef2ff' },
    container: { width: '100%', maxWidth: 600, background: '#fff', padding: 16, borderRadius: 8 },
    form: { display: 'flex', gap: 8, marginBottom: 12 },
    input: { flex: 1, padding: 8 },
    addButton: { padding: '8px 12px' },
    filters: { display: 'flex', gap: 8, marginBottom: 12 },
    list: { listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 8 },
    todoItem: { border: '1px solid #ddd', padding: 8, borderRadius: 4, display: 'flex', justifyContent: 'space-between' },
    empty: { opacity: 0.6 }
};
export default styles;