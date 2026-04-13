export default function NestedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ padding: '20px', border: '2px solid var(--accent-primary)', borderRadius: '20px' }}>
      <div style={{ marginBottom: '20px', color: 'var(--accent-primary)', fontWeight: 'bold' }}>
        [NESTED LAYOUT] - Shared across all children in /nested
      </div>
      <nav style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <a href="/nested" className="btn btn-primary" style={{ fontSize: '0.8rem' }}>Nested Home</a>
        <a href="/nested/sub" className="btn btn-primary" style={{ fontSize: '0.8rem' }}>Sub Route</a>
      </nav>
      {children}
    </div>
  );
}
