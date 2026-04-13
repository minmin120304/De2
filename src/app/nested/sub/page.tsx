// Trang con cấp 2 bên trong Nested Routing
export default function SubPage() {
  return (
    <div className="card">
      <h2>Nested Sub-Page</h2>
      <p>
        Đây là route `/nested/sub`. Lưu ý rằng "Shared Layout" ở phía trên vẫn được giữ nguyên.
      </p>
      <div className="code-block">
        URL hiện tại: /nested/sub
      </div>
    </div>
  );
}
