// Nội dung chính của trang Parallel, xuất hiện tại vị trí {children} trong layout
export default function ParallelPage() {
  return (
    <div style={{ marginBottom: '20px', color: 'var(--text-muted)' }}>
      Bản thân trang `/parallel` này có thể chứa nội dung riêng của nó, bên cạnh các slot song song khác.
    </div>
  );
}
