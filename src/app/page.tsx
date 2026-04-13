// Trang chủ của ứng dụng Routing Lab
export default function Home() {
  return (
    <div className="card">
      <h1>Next.js Routing Analysis</h1>
      <p>
        Chào mừng bạn đến với **Routing Lab**. Đây là một ứng dụng minh họa và phân tích chi tiết các cơ chế Routing trong Next.js (App Router).
      </p>
      
      {/* Grid hiển thị các khối thông tin cơ bản */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="slot" style={{ borderStyle: 'solid' }}>
          <h3>Khái niệm</h3>
          <p>Next.js sử dụng một file-system based router nơi các thư mục được sử dụng để định nghĩa routes.</p>
        </div>
        <div className="slot" style={{ borderStyle: 'solid' }}>
          <h3>Mục tiêu</h3>
          <p>Phân biệt giữa các loại Routing: Parallel, Imperative, Redirecting, Shallow, Nested và Dynamic.</p>
        </div>
      </div>

      {/* Hiển thị cấu trúc thư mục mẫu */}
      <div className="code-block">
        // Next.js Routing Structure
        src/app/
        ├── layout.tsx
        ├── page.tsx
        ├── @parallel/
        ├── [id]/
        └── nested/
      </div>
    </div>
  );
}
